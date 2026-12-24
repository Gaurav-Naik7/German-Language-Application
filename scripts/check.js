/* All checks a change must pass, in one command:   npm run check
   1. syntax: every JavaScript file parses (app, data, Pro content, scripts, tests);
   2. tests: the whole test suite (tests/*.test.js), which also covers the security checks
      (tests/security.test.js), the Firestore rules (tests/rules.test.js), content and logic.
   It runs before every commit (git hook, see scripts/setup-hooks.js), on every pull request
   and before every deploy (.github/workflows/test.yml). Exit code 0 only if everything passes. */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const SKIP = new Set(['node_modules', '.git', '_site', 'Model Tests', 'backup', '.venv', 'venv']);

function jsFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    if (SKIP.has(e.name)) return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? jsFiles(p) : e.name.endsWith('.js') ? [p] : [];
  });
}

const run = args => spawnSync(process.execPath, args, { cwd: ROOT, stdio: 'inherit', env: process.env }).status;

// 1. syntax
const files = jsFiles(ROOT);
const broken = files.filter(f => spawnSync(process.execPath, ['--check', f], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'], env: process.env }).status !== 0);
if (broken.length) {
  console.error(`\n✖ Syntax errors in ${broken.length} file(s):\n  ` + broken.map(f => path.relative(ROOT, f)).join('\n  '));
  process.exit(1);
}
console.log(`✔ Syntax: ${files.length} JavaScript files parse`);

// 2. tests (explicit list: works the same on every Node version and shell)
const tests = fs.readdirSync(path.join(ROOT, 'tests')).filter(f => f.endsWith('.test.js')).sort().map(f => path.join('tests', f));
const status = run(['--test', `--test-reporter=${process.env.CI ? 'spec' : 'dot'}`, ...tests]);
if (status !== 0) {
  console.error('\n✖ Tests failed. Fix them before committing; run "npm test" for the full report.');
  process.exit(1);
}
console.log(`✔ Tests: ${tests.length} test files pass`);
