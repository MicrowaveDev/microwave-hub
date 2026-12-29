// Additional release checks. Keep dialogue-only consumers free of example installs.
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const examples = new URL('../app-master/examples/', import.meta.url)
function run(project, command, ...args) {
  const cwd = fileURLToPath(new URL(project + '/', examples))
  console.log(project, ...args)
  execFileSync(command, args, { cwd, stdio: 'inherit' })
}
run('compare', 'npm', 'run', 'check')
run('reference-app', 'npm', 'run', 'build')
run('reference-app', 'npm', 'run', 'test:studio')
run('reference-app', process.execPath, 'review-check.mjs')
run('reference-app', process.execPath, 'compare.mjs')
