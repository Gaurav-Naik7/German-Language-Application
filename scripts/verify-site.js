/* Checks the built site folder (_site) right before it is published. The deploy workflow
   runs it after every key and detail has been filled in; if any check fails, nothing is
   published and no Pro content is uploaded.
     - only the public files are in it (index.html, privacy.html, css/, js/): no Pro content,
       no source maps, no config or key files;
     - every placeholder has been filled in (the contact-form key may stay empty: the form
       then says sending is unavailable);
     - js/firebase-config.js is a valid config;
     - every local script the pages load exists, and every page has a Content-Security-Policy;
     - no file contains a private key or a service account.
   Usage: node scripts/verify-site.js [siteDir]   (default: _site) */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ALLOWED_TOP = ['css', 'index.html', 'js', 'privacy.html'];
const REQUIRED = ['index.html', 'privacy.html', 'css/style.css', 'js/app.js', 'js/pro.js', 'js/firebase-config.js'];
const OPTIONAL_PLACEHOLDERS = ['__WEB3FORMS_KEY__'];
const FORBIDDEN_FILE = /\.(map|env|pem|key|p12|pfx|json)$|(^|\/)\.env|service-account|firebase-adminsdk|(^|\/)\.git(\/|$)/i;
const SECRET = /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----|"type"\s*:\s*"service_account"|"private_key"\s*:/;

function walk(dir, base = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const rel = base ? base + '/' + e.name : e.name;
    return e.isDirectory() ? walk(path.join(dir, e.name), rel) : [rel];
  });
}

function verify(siteDir, { proContentDir } = {}) {
  const errors = [];
  if (!fs.existsSync(siteDir)) return [`${siteDir} does not exist`];
  const files = walk(siteDir);
  const read = f => fs.readFileSync(path.join(siteDir, f), 'utf8');

  const top = fs.readdirSync(siteDir).filter(n => !ALLOWED_TOP.includes(n));
  if (top.length) errors.push(`unexpected files in the site: ${top.join(', ')}`);
  for (const f of REQUIRED) if (!files.includes(f)) errors.push(`missing ${f}`);
  for (const f of files) if (FORBIDDEN_FILE.test(f)) errors.push(`must not be published: ${f}`);

  // Pro content: no file of pro-content/ may be in the site, under any folder
  if (proContentDir && fs.existsSync(proContentDir)) {
    const pro = new Set(fs.readdirSync(proContentDir).filter(n => n.endsWith('.js')));
    for (const f of files) if (pro.has(path.basename(f)) || /(^|\/)pro-content\//.test(f)) errors.push(`Pro content must not be published: ${f}`);
  }

  for (const f of files.filter(f => /\.(html|js|css)$/.test(f))) {
    const text = read(f);
    const left = [...new Set(text.match(/__[A-Z][A-Z0-9_]+__/g) || [])].filter(p => !OPTIONAL_PLACEHOLDERS.includes(p));
    if (left.length) errors.push(`${f}: not filled in: ${left.join(', ')}`);
    if (SECRET.test(text)) errors.push(`${f}: contains a private key or service account`);
  }

  for (const f of files.filter(f => f.endsWith('.html'))) {
    const html = read(f);
    if (!/<meta http-equiv="Content-Security-Policy" content="[^"]*default-src 'self'/.test(html)) errors.push(`${f}: no Content-Security-Policy`);
    for (const m of html.matchAll(/<script[^>]*\ssrc="(?!https?:)([^"]+)"/g)) {
      if (!files.includes(m[1])) errors.push(`${f}: loads ${m[1]}, which is not in the site`);
    }
  }

  if (files.includes('js/firebase-config.js')) {
    try {
      const sandbox = { window: {} };
      vm.runInNewContext(read('js/firebase-config.js'), sandbox, { timeout: 1000 });
      const c = sandbox.window.FIREBASE_CONFIG;
      if (!c || typeof c.apiKey !== 'string' || !c.apiKey || typeof c.projectId !== 'string') errors.push('js/firebase-config.js: FIREBASE_CONFIG needs apiKey and projectId');
    } catch (e) {
      errors.push('js/firebase-config.js: ' + e.message);
    }
  }
  return errors;
}

module.exports = { verify };

if (require.main === module) {
  const siteDir = path.resolve(process.argv[2] || '_site');
  const errors = verify(siteDir, { proContentDir: path.join(__dirname, '..', 'pro-content') });
  if (errors.length) {
    for (const e of errors) console.error(process.env.GITHUB_ACTIONS ? `::error::${e}` : `✖ ${e}`);
    process.exit(1);
  }
  console.log(`Site check passed: ${siteDir}`);
}
