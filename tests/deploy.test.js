/* scripts/verify-site.js: the last check before the site is published. Builds a site folder
   the way the deploy workflow does, then makes sure the check passes for it and fails for each
   kind of mistake. */
const { test, describe, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { verify } = require('../scripts/verify-site');
const legal = require('../scripts/inject-legal');

const ROOT = path.join(__dirname, '..');
const PRO = path.join(ROOT, 'pro-content');
let site;

function build() {
  site = fs.mkdtempSync(path.join(os.tmpdir(), 'site-'));
  for (const f of ['index.html', 'privacy.html', 'css', 'js']) fs.cpSync(path.join(ROOT, f), path.join(site, f), { recursive: true });
  fs.rmSync(path.join(site, 'js', 'firebase-config.js'), { force: true }); // a local copy is never published as is
  const values = { OPERATOR_NAME: 'Example Operator', OPERATOR_ADDRESS: 'Pune, Maharashtra 411001, India', CONTACT_EMAIL: 'privacy@example.com' };
  const p = path.join(site, 'privacy.html');
  fs.writeFileSync(p, legal.inject(fs.readFileSync(p, 'utf8'), values));
  const i = path.join(site, 'index.html');
  fs.writeFileSync(i, fs.readFileSync(i, 'utf8').replace('__CF_ANALYTICS_TOKEN__', '0123456789abcdef'));
  fs.writeFileSync(path.join(site, 'js', 'firebase-config.js'), 'window.FIREBASE_CONFIG = {"apiKey":"test-key","projectId":"demo"};\n');
}
const put = (f, text) => { fs.mkdirSync(path.dirname(path.join(site, f)), { recursive: true }); fs.writeFileSync(path.join(site, f), text); };
const check = () => verify(site, { proContentDir: PRO });

describe('site check before publishing (scripts/verify-site.js)', () => {
  beforeEach(build);
  afterEach(() => fs.rmSync(site, { recursive: true, force: true }));

  test('passes for a correctly built site', () => {
    assert.deepEqual(check(), []);
  });

  test('fails when a placeholder was not filled in', () => {
    const i = path.join(site, 'index.html');
    fs.writeFileSync(i, fs.readFileSync(i, 'utf8').replace('0123456789abcdef', '__CF_ANALYTICS_TOKEN__'));
    assert.match(check().join('\n'), /index\.html: not filled in: __CF_ANALYTICS_TOKEN__/);
  });

  test('fails when Pro content got into the site', () => {
    const name = fs.readdirSync(PRO).find(n => n.endsWith('.js'));
    put('js/data/' + name, '/* pro */');
    assert.match(check().join('\n'), /Pro content must not be published/);
  });

  test('fails for unexpected, config or key files', () => {
    put('notes.txt', 'x');
    put('js/app.js.map', '{}');
    put('js/key.json', '{"type": "service' + '_account"}'); // split, so the repository scan does not flag this test
    const errors = check().join('\n');
    assert.match(errors, /unexpected files in the site: notes\.txt/);
    assert.match(errors, /must not be published: js\/app\.js\.map/);
    assert.match(errors, /must not be published: js\/key\.json/);
  });

  test('fails when a file contains a private key', () => {
    put('js/extra.js', '/* -----BEGIN ' + 'PRIVATE KEY----- */');
    assert.match(check().join('\n'), /js\/extra\.js: contains a private key/);
  });

  test('fails without a valid Firebase config', () => {
    put('js/firebase-config.js', 'window.FIREBASE_CONFIG = {};');
    assert.match(check().join('\n'), /needs apiKey and projectId/);
    fs.rmSync(path.join(site, 'js', 'firebase-config.js'));
    assert.match(check().join('\n'), /missing js\/firebase-config\.js/);
  });

  test('fails when a page loads a script that is not there, or lost its CSP', () => {
    fs.rmSync(path.join(site, 'js', 'icons.js'));
    const p = path.join(site, 'privacy.html');
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, ''));
    const errors = check().join('\n');
    assert.match(errors, /index\.html: loads js\/icons\.js/);
    assert.match(errors, /privacy\.html: no Content-Security-Policy/);
  });
});
