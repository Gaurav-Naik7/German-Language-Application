/* Fills the operator details into the Privacy Policy of the built site (_site/privacy.html)
   at deploy time. The values come from GitHub repository variables
   (Settings → Secrets and variables → Actions → Variables):
     OPERATOR_NAME     name of the person or company running the site
     OPERATOR_ADDRESS  postal address (city, state, PIN code, country), one line
     CONTACT_EMAIL     email address for privacy requests and complaints
   They are shown on the public page, so they are variables, not secrets; they stay out of
   the repository. The deploy fails if one is missing, so the page never goes live with
   placeholders.
   Usage: node scripts/inject-legal.js [siteDir]   (default: _site) */
'use strict';
const fs = require('fs');
const path = require('path');

const FILES = ['privacy.html'];
const KEYS = ['OPERATOR_NAME', 'OPERATOR_ADDRESS', 'CONTACT_EMAIL'];

const escHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inject(html, values) {
  let out = html;
  for (const k of KEYS) out = out.split(`__${k}__`).join(escHtml(values[k]));
  return out;
}

function check(values) {
  const missing = KEYS.filter(k => !values[k] || !values[k].trim());
  if (missing.length) return `Repository variable(s) not set: ${missing.join(', ')}`;
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(values.CONTACT_EMAIL.trim())) return 'CONTACT_EMAIL is not a valid email address';
  return '';
}

function main() {
  const dir = process.argv[2] || '_site';
  const values = {};
  for (const k of KEYS) values[k] = (process.env[k] || '').trim();
  const err = check(values);
  if (err) {
    console.error(`::error::${err}. The Privacy Policy needs them.`);
    process.exit(1);
  }
  for (const f of FILES) {
    const p = path.join(dir, f);
    const out = inject(fs.readFileSync(p, 'utf8'), values);
    if (/__[A-Z_]+__/.test(out)) {
      console.error(`::error::${f} still contains a placeholder`);
      process.exit(1);
    }
    fs.writeFileSync(p, out);
    console.log(`Filled in operator details: ${f}`);
  }
}

if (require.main === module) main();
module.exports = { inject, check, KEYS, FILES };
