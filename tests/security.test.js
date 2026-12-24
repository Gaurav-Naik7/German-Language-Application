/* Security checks that must hold for every change:
   - no keys, tokens or service-account files in the repository (they come from GitHub secrets
     at deploy, see .github/workflows/deploy-pages.yml);
   - the pages keep a strict Content-Security-Policy, load third-party scripts only with
     integrity hashes, and run no inline scripts;
   - the app code never builds code from strings, and links that open a new tab cannot reach back;
   - Pro content is never part of the site (it is served from Firestore after sign-in);
   - the GitHub workflows run with minimal permissions and test before they deploy. */
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const stripComments = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"\\])\/\/[^\n]*/g, '$1');

/* every file git would commit: tracked plus new files that are not ignored */
function repoFiles() {
  try {
    return execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'], { cwd: ROOT, encoding: 'utf8' })
      .split('\0').filter(Boolean).filter(f => fs.existsSync(path.join(ROOT, f)));
  } catch (e) {
    return null; // no git (e.g. a downloaded zip): the scan below is skipped
  }
}

describe('no secrets in the repository', () => {
  const SECRETS = [
    ['Google / Firebase API key', /AIza[0-9A-Za-z_-]{35}/],
    ['private key', /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----/],
    ['service-account JSON', /"type"\s*:\s*"service_account"/],
    ['GitHub token', /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36}\b|\bgithub_pat_[A-Za-z0-9_]{60,}/],
    ['Razorpay key', /\brzp_(?:live|test)_[A-Za-z0-9]{10,}/],
    ['Stripe key', /\b[sr]k_(?:live|test)_[A-Za-z0-9]{16,}/],
    ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/],
    ['Slack token', /\bxox[abposr]-[A-Za-z0-9-]{10,}/]
  ];
  const files = repoFiles();

  test('no file contains a key or token', { skip: !files && 'git is not available' }, () => {
    const found = [];
    for (const f of files) {
      if (/\.(png|jpe?g|gif|ico|pdf|woff2?|zip)$/i.test(f)) continue;
      const text = fs.readFileSync(path.join(ROOT, f), 'utf8');
      for (const [what, re] of SECRETS) if (re.test(text)) found.push(`${f}: ${what}`);
    }
    assert.deepEqual(found, [], 'move these to GitHub repository secrets');
  });

  test('config and key files are never committed', { skip: !files && 'git is not available' }, () => {
    const bad = files.filter(f => /(^|\/)\.env(\.|$)|(^|\/)js\/firebase-config\.js$|service-account.*\.json$|firebase-adminsdk.*\.json$|\.(pem|key|p12|pfx)$/i.test(f));
    assert.deepEqual(bad, []);
  });

  test('.gitignore keeps the local secrets out', () => {
    const gi = read('.gitignore').split(/\r?\n/).map(l => l.trim());
    for (const entry of ['.env', 'js/firebase-config.js', '*service-account*.json', '*firebase-adminsdk*.json', 'node_modules/']) {
      assert.ok(gi.includes(entry), `.gitignore is missing ${entry}`);
    }
  });

  test('the repository only has placeholders where deploy fills in keys', () => {
    const html = read('index.html');
    assert.match(html, /__CF_ANALYTICS_TOKEN__/);
    assert.match(html, /__WEB3FORMS_KEY__/);
    assert.doesNotMatch(read('js/firebase-config.example.js'), /AIza/);
  });
});

describe('page security (index.html, privacy.html)', () => {
  const csp = f => {
    const m = read(f).match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/);
    assert.ok(m, `${f} has no Content-Security-Policy`);
    return Object.fromEntries(m[1].split(';').map(d => d.trim().split(/\s+/)).filter(d => d[0]).map(d => [d[0], d.slice(1)]));
  };

  for (const f of ['index.html', 'privacy.html']) {
    test(`${f}: strict Content-Security-Policy`, () => {
      const p = csp(f);
      assert.deepEqual(p['default-src'], ["'self'"]);
      assert.deepEqual(p['object-src'], ["'none'"]);
      assert.ok(p['base-uri'] && !p['base-uri'].includes('*'), 'base-uri');
      assert.ok(p['form-action'], 'form-action');
      assert.ok(p['script-src'], 'script-src');
      for (const bad of ["'unsafe-inline'", "'unsafe-eval'", '*', 'http:', 'https:', 'data:']) {
        assert.ok(!p['script-src'].includes(bad), `script-src must not allow ${bad}`);
      }
      for (const [k, v] of Object.entries(p)) {
        assert.ok(!v.some(s => s.startsWith('http://')), `${k} allows plain http`);
        assert.ok(!v.includes('*'), `${k} allows everything`);
      }
    });

    test(`${f}: no inline scripts or inline event handlers`, () => {
      const html = read(f).replace(/<!--[\s\S]*?-->/g, '');
      assert.doesNotMatch(html, /<script(?![^>]*\ssrc=)[^>]*>/, 'inline <script>');
      assert.doesNotMatch(html, /\son[a-z]+\s*=/i, 'inline on…= handler');
      assert.doesNotMatch(html, /javascript:/i);
    });
  }

  test('every third-party script has an integrity hash (except the analytics beacon, which changes)', () => {
    const tags = read('index.html').replace(/<!--[\s\S]*?-->/g, '').match(/<script[^>]*>/g);
    const external = tags.filter(t => /\ssrc="https?:/.test(t));
    assert.ok(external.length >= 4);
    for (const t of external) {
      if (/static\.cloudflareinsights\.com\/beacon\.min\.js/.test(t)) continue;
      assert.match(t, /\sintegrity="sha(256|384|512)-[A-Za-z0-9+/=]+"/, t);
      assert.match(t, /\scrossorigin="anonymous"/, t);
      assert.match(t, /src="https:\/\//, t);
    }
  });

  test('all Firebase scripts use the same version', () => {
    const versions = new Set([...read('index.html').matchAll(/firebasejs\/([\d.]+)\//g)].map(m => m[1]));
    assert.equal(versions.size, 1, [...versions].join(', '));
  });

  test('every local script the page loads exists (js/firebase-config.js is written at deploy)', () => {
    const missing = [...read('index.html').matchAll(/<script[^>]*\ssrc="(?!https?:)([^"]+)"/g)].map(m => m[1])
      .filter(s => s !== 'js/firebase-config.js' && !fs.existsSync(path.join(ROOT, s)));
    assert.deepEqual(missing, []);
  });
});

describe('app code (js/)', () => {
  const jsFiles = (function walk(dir) {
    return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap(e =>
      e.isDirectory() ? walk(dir + '/' + e.name) : e.name.endsWith('.js') ? [dir + '/' + e.name] : []);
  })('js');

  test('never builds code from strings', () => {
    const found = [];
    for (const f of jsFiles) {
      const src = stripComments(read(f));
      if (/\beval\s*\(|\bnew\s+Function\s*\(|\bdocument\.write(ln)?\s*\(|\bset(Timeout|Interval)\s*\(\s*['"`]|\.insertAdjacentHTML\s*\(\s*['"]beforebegin|\bouterHTML\s*=/.test(src)) found.push(f);
    }
    assert.deepEqual(found, []);
  });

  test('links that open a new tab use rel="noopener"', () => {
    const bad = [];
    for (const f of [...jsFiles, 'index.html', 'privacy.html']) {
      for (const m of read(f).matchAll(/<a\b[^>]*target=["']?_blank[^>]*>/g)) if (!/rel=["'][^"']*noopener/.test(m[0])) bad.push(`${f}: ${m[0]}`);
    }
    assert.deepEqual(bad, []);
  });

  test('no plain-http addresses', () => {
    const bad = [];
    for (const f of [...jsFiles, 'index.html', 'privacy.html', 'css/style.css']) {
      for (const m of stripComments(read(f)).matchAll(/http:\/\/(?!localhost|127\.0\.0\.1|www\.w3\.org\/)[^\s"'`)]+/g)) bad.push(`${f}: ${m[0]}`);
    }
    assert.deepEqual(bad, []);
  });

  test('Pro content is never part of the site', () => {
    const html = read('index.html').replace(/<!--[\s\S]*?-->/g, '');
    assert.doesNotMatch(html, /pro-content\//, 'index.html must not load pro-content/');
    assert.ok(!fs.existsSync(path.join(ROOT, 'js', 'pro-content')));
    for (const f of jsFiles) assert.doesNotMatch(read(f), /src\s*=\s*['"`][^'"`]*pro-content\//, f);
    const build = read('.github/workflows/deploy-pages.yml').match(/cp -r ([^\n]+) _site\//)[1].trim().split(/\s+/);
    assert.deepEqual(build.sort(), ['css', 'index.html', 'js']);
  });

  test('the Pro gate checks the sign-in, and the Firestore rules (not the app) guard the content', () => {
    const pro = read('js/pro.js');
    assert.match(pro, /collection\('proContent'\)/);
    assert.match(read('firestore.rules'), /match \/proContent\/\{doc\} \{\s*allow read: if hasProAccess\(\);\s*allow write: if false;/);
  });
});

describe('GitHub workflows', () => {
  const dir = path.join(ROOT, '.github', 'workflows');
  const workflows = fs.readdirSync(dir).filter(f => /\.ya?ml$/.test(f)).map(f => [f, fs.readFileSync(path.join(dir, f), 'utf8')]);

  for (const [name, yml] of workflows) {
    test(`${name}: least privilege and safe triggers`, () => {
      assert.match(yml, /^permissions:\s*\n\s+contents: read\s*$/m, 'top-level permissions must be contents: read only');
      assert.doesNotMatch(yml, /pull_request_target|workflow_run/, 'triggers that run with secrets on untrusted code');
      assert.doesNotMatch(yml, /permissions:\s*write-all|:\s*write-all/);
    });

    test(`${name}: secrets only reach steps through env, never straight into a command`, () => {
      const lines = yml.split(/\r?\n/);
      let inRun = false, runIndent = 0;
      const bad = [];
      for (const line of lines) {
        const indent = line.search(/\S/);
        if (inRun && indent !== -1 && indent <= runIndent) inRun = false;
        const m = line.match(/^(\s*)(?:- )?run:\s*(.*)$/);
        if (m) { inRun = true; runIndent = m[1].length; if (/\$\{\{\s*(secrets|vars|github\.event)\./.test(m[2])) bad.push(line.trim()); continue; }
        if (inRun && /\$\{\{\s*(secrets|vars|github\.event)\./.test(line)) bad.push(line.trim());
      }
      assert.deepEqual(bad, []);
    });

    test(`${name}: actions come from trusted owners with a fixed version`, () => {
      for (const m of yml.matchAll(/uses:\s*([^\s#]+)/g)) {
        const ref = m[1];
        if (ref.startsWith('./')) continue;
        assert.match(ref, /^(actions|github)\/[\w.-]+@(v\d+(\.\d+){0,2}|[0-9a-f]{40})$/, ref);
      }
    });

    test(`${name}: jobs have a time limit`, () => {
      const jobs = yml.split(/^jobs:\s*$/m)[1];
      const jobNames = [...jobs.matchAll(/^ {2}([\w-]+):\s*$/gm)].map(m => m[1]);
      for (const j of jobNames) {
        const body = jobs.split(new RegExp(`^ {2}${j}:\\s*$`, 'm'))[1].split(/^ {2}[\w-]+:\s*$/m)[0];
        if (/^\s+uses:\s*\.\//m.test(body)) continue; // a call to another workflow
        assert.match(body, /timeout-minutes:\s*\d+/, `${name} job ${j}`);
      }
    });
  }

  test('deploy runs only after the checks pass, and checks the built site before publishing', () => {
    const deploy = read('.github/workflows/deploy-pages.yml');
    assert.match(deploy, /^ {2}test:\s*\n\s+uses: \.\/\.github\/workflows\/test\.yml/m);
    assert.match(deploy, /needs: test/);
    assert.match(deploy, /node scripts\/verify-site\.js _site/);
    assert.ok(deploy.indexOf('verify-site.js') < deploy.indexOf('upload-pages-artifact'));
    assert.ok(deploy.indexOf('verify-site.js') < deploy.indexOf('upload-pro-content.js'), 'verify the site before uploading Pro content');
    assert.match(read('.github/workflows/test.yml'), /npm run check/);
  });
});
