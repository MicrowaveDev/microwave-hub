import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const root = fileURLToPath(new URL('../', import.meta.url))
const json = path => JSON.parse(readFileSync(path, 'utf8'))
const name = '@microwavedev/app-master'
const core = join(root, 'app-master')
const repos = json(join(root, 'submodules.manifest.json')).submodules
const consumers = repos.find(item => item.name === 'app-master').downstreamConsumers
assert.deepEqual([...consumers].sort(), repos.filter(item => item.dependsOn.includes('app-master')).map(item => item.name).sort(), 'Check both directions of the manifest')
const git = (...args) => execFileSync('git', ['-C', core, ...args], { encoding: 'utf8' }).trim()
assert.equal(git('rev-parse', '--show-prefix'), '', 'Initialize app-master first')
assert.equal(git('status', '--porcelain', '--untracked-files=no'), '', 'Commit core changes before checking consumers')
const sha = git('rev-parse', 'HEAD')
const gitlink = execFileSync('git', ['-C', root, 'rev-parse', ':app-master'], {encoding: 'utf8'}).trim()
assert.equal(sha, gitlink, 'Stage the intended app-master pointer in the hub before verifying')
const url = 'https://codeload.github.com/MicrowaveDev/app-master/tar.gz/' + sha
assert.ok(consumers.length, 'No scenario consumers registered')
const previews = repos.filter(item => item.reactMock)
for (const item of previews) assert.ok(consumers.includes(item.name))
for (const project of [...consumers, ...previews.map(item => join(item.name, item.reactMock.directory))]) {
  const dir = join(root, project)
  const lock = json(join(dir, 'package-lock.json')).packages
  const dep = 'node_modules/' + name
  for (const spec of [json(join(dir, 'package.json')), lock['']]) {
    assert.equal(spec.devDependencies?.[name], url, project + ' must pin ' + sha)
  }
  assert.equal(lock[dep]?.resolved, url, project + ' lock drift')
  assert.match(lock[dep]?.integrity ?? '', /^sha512-/, project + ' lacks integrity')
  for (const file of ['package.json', ...json(join(core, 'package.json')).files]) {
    assert.ok(readFileSync(join(dir, dep, file)).equals(readFileSync(join(core, file))), project + ' installed file differs: ' + file)
  }
  const installed = json(join(dir, 'node_modules/.package-lock.json')).packages[dep]
  assert.equal(installed?.integrity, lock[dep].integrity, project + ' needs npm ci')
}
console.log('App Master', sha, consumers)
function run(project, ...args) {
  console.log('Checking', project)
  execFileSync('npm', args, { cwd: join(root, project), stdio: 'inherit' })
}
run('app-master', 'test')
for (const project of consumers) run(project, 'run', 'test:scenarios')

for (const { name, reactMock } of previews) run(join(name, reactMock.directory), 'run', 'build')
execFileSync(process.execPath, ['bash/check-react-mocks.mjs'], { cwd: root, stdio: 'inherit' })
execFileSync(process.execPath, ['--test', 'test/mock-mobile.mjs', 'test/mock-studio.mjs'], { cwd: join(root, 'beauty-bot'), stdio: 'inherit' })
execFileSync(process.execPath, ['check.mjs'], { cwd: join(root, 'geesome-locals/docs/redesign'), stdio: 'inherit' })
