/* Turns on the git hooks in .githooks/ for this clone (pre-commit: runs scripts/check.js
   before every commit). Runs automatically on "npm install" / "npm ci" (the "prepare" script);
   run it by hand with:   node scripts/setup-hooks.js
   Changes only this repository's own git config (core.hooksPath), nothing global. */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
try {
  execFileSync('git', ['rev-parse', '--is-inside-work-tree'], { cwd: ROOT, stdio: 'ignore' });
} catch (e) {
  console.log('setup-hooks: not a git repository (or git not installed), nothing to do.');
  process.exit(0);
}
for (const f of fs.readdirSync(path.join(ROOT, '.githooks'))) {
  try { fs.chmodSync(path.join(ROOT, '.githooks', f), 0o755); } catch (e) { /* Windows: not needed */ }
}
execFileSync('git', ['config', 'core.hooksPath', '.githooks'], { cwd: ROOT });
console.log('setup-hooks: git hooks turned on (core.hooksPath = .githooks). Every commit now runs: node scripts/check.js');
