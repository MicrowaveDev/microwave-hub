// Run from the hub. The two preview installs supply their own React.
import { createRequire } from 'node:module'
import { resolve, relative } from 'node:path'
import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'

const require = createRequire(resolve('geesome-locals/docs/redesign/package.json'))
const { build } = require('esbuild')
const { chromium } = require('@playwright/test')
const browser = await chromium.launch()
try {
  const { submodules } = JSON.parse(readFileSync('submodules.manifest.json'))
  for (const { path, reactMock } of submodules.filter(item => item.reactMock)) {
    const dir = resolve(path, reactMock.directory)
    const pkg = '@microwavedev/app-master'
    const { outputFiles } = await build({
      stdin: { resolveDir: dir, contents: `
        import React from 'react'
        import {createRoot} from 'react-dom/client'
        import {createMockReact} from '@microwavedev/app-master/react'
        const {usePreview,useNetwork,NetworkProvider,useRead,useSave,useAction}=createMockReact(React)
        const h=React.createElement
        function Form(){
          const read=useRead('record')
          const save=useSave()
          const action=useAction('failed')
          window.read=read
          window.save=save
          window.action=action
          return h('span',null,read.error?'failed':read.ready?'done':'wait')
        }
        function App(){
          const net=useNetwork({initialMode:'error'})
          const p=usePreview({ids:[0,1],initialId:0,seed:()=>({n:1})})
          window.p=p
          window.net=net
          return h(NetworkProvider,{request:net.request},h(Form,{key:p.revision}))
        }
        createRoot(document.body).render(h(React.StrictMode,null,h(App)))
      ` }, write: false, bundle: true, platform: 'browser', define: { 'process.env.NODE_ENV': '"development"' }
    })
    const page = await browser.newPage()
    page.setDefaultTimeout(5000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    await page.addScriptTag({ content: outputFiles[0].text })
    await page.waitForFunction(() => document.body.innerText === 'failed')
    await page.evaluate(() => window.read.retry())
    await page.waitForFunction(() => document.body.innerText === 'done')
    await page.evaluate(() => { window.p.setData({n:2}); window.p.select(1) })
    await page.waitForFunction(() => window.p.id === 1 && window.p.data.n === 2)
    await page.evaluate(() => {
      window.save(() => { window.stale = true })().catch(e => { if(e.name !== "AbortError") throw e })
      window.p.reset(0)
    })
    await page.waitForFunction(() => window.p.id === 0 && window.p.data.n === 1 && window.read.ready)
    assert.equal(await page.evaluate(() => Boolean(window.stale)), false)
    assert.deepEqual(errors, [])
    await page.close()
    console.log(path, 'StrictMode, retry, reset and cancellation passed')
    if (process.argv.includes('--hooks-only')) continue

    // Follow local imports including dynamic imports, with framework packages external.
    async function graph(entries) {
      const result = await build({
        entryPoints: entries, write: false, bundle: true, packages: 'external',
        alias: { '@ui': resolve(path, 'web/src/components') },
        external: ['*.css','*.scss','*.svg','*.jpg','*.png','*.woff2','*?raw'],
        metafile: true, logLevel: 'silent', outdir: 'out'
      })
      const inputs = result.metafile.inputs
      return {
        files: new Set(Object.keys(inputs).map(file => relative(path, file))),
        imports: Object.values(inputs).flatMap(input => input.imports.map(i => i.path))
      }
    }
    const prod = await graph([resolve(path, reactMock.appEntry)])
    const mock = await graph(reactMock.entries.map(file => resolve(dir, file)))
    assert.ok(mock.imports.includes(pkg + '/react'), path + ' needs preview runtime')
    assert.ok(mock.imports.includes(pkg + '/studio'), path + ' needs shared Review Studio')
    for (const file of prod.files)
      assert.ok(!file.startsWith(reactMock.directory + '/'), 'Preview leaks into application: ' + file)
    for (const dep of prod.imports)
      assert.ok(!dep.startsWith(pkg) || dep === pkg + '/action', 'Unexpected runtime: ' + dep)
    const shared = [...mock.files].filter(file => prod.files.has(file) && file.endsWith('.jsx'))
    for (const prefix of reactMock.shared)
      assert.ok(shared.some(file => file.startsWith(prefix)), path + ' missing shared JSX in ' + prefix)
    console.log(path, shared.length, 'shared JSX files')
  }
} finally {
  await browser.close()
}
