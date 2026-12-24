/* Privacy Policy and account deletion:
   - privacy.html exists, runs no scripts, has what Indian law requires, and is deployed with the
     operator details filled in;
   - sign-up, the account page, the contact form and the sidebar link to it;
   - "Delete my account" asks for the password, then deletes the profile document and the sign-in;
   (what the Firestore rules allow, e.g. deleting only your own profile: tests/rules.test.js) */
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadApp, ROOT } = require('./helpers/load-app');
const { inject, check, KEYS, FILES } = require('../scripts/inject-legal');

const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');

describe('Privacy Policy page', () => {
  const html = read('privacy.html');

  test('exists, runs no scripts and has every operator placeholder', () => {
    assert.match(html, /<!DOCTYPE html>/i);
    assert.match(html, /script-src 'none'/);
    assert.doesNotMatch(html, /<script/i);
    for (const k of KEYS) assert.ok(html.includes(`__${k}__`), `privacy.html misses __${k}__`);
    assert.match(html, /href="css\/style\.css"/);
  });

  test('has the items Indian law requires', () => {
    for (const re of [/What we collect and why/, /Your rights/, /Delete my account/, /Nominate/,
      /Data Protection Board of India/, /within 30 days/, /Security/, /Grievance Officer/, /mailto:__CONTACT_EMAIL__/])
      assert.match(html, re);
  });

  test('the legal notice page is gone (not required in India)', () => {
    assert.equal(fs.existsSync(path.join(ROOT, 'legal.html')), false);
  });
});

describe('operator details at deploy (scripts/inject-legal.js)', () => {
  const values = { OPERATOR_NAME: 'A & B <Learning>', OPERATOR_ADDRESS: 'Pune, Maharashtra 411001, India', CONTACT_EMAIL: 'hello@example.com' };

  test('fills in every placeholder, HTML-escaped', () => {
    for (const f of FILES) {
      const out = inject(read(f), values);
      assert.doesNotMatch(out, /__[A-Z_]+__/, f);
      assert.ok(out.includes('A &amp; B &lt;Learning&gt;'), f);
      assert.ok(!out.includes('<Learning>'), f);
    }
  });

  test('refuses missing values and an invalid email', () => {
    assert.equal(check(values), '');
    for (const k of KEYS) assert.match(check({ ...values, [k]: ' ' }), new RegExp(k));
    assert.notEqual(check({ ...values, CONTACT_EMAIL: 'not-an-email' }), '');
  });

  test('the deploy workflow copies the pages and fills them in from repository variables', () => {
    const wf = read('.github/workflows/deploy-pages.yml');
    assert.match(wf, /cp privacy\.html _site\//);
    assert.match(wf, /node scripts\/inject-legal\.js _site/);
    for (const k of KEYS) assert.ok(wf.includes(`${k}: \${{ vars.${k} }}`), `workflow misses ${k}`);
  });
});

describe('links to the Privacy Policy in the app', () => {
  test('contact form and sidebar', () => {
    assert.match(read('js/plan.js'), /oc-privacy[^\n]*href="privacy\.html"/);
    assert.match(read('js/app.js'), /<p class="nav-legal"><a href="privacy\.html">Privacy Policy<\/a><\/p>/);
  });
});

/* js/pro.js with a fake Firebase: records what is called, so the delete flow can be checked
   without a network. */
function loadPro({ reauthError = null } = {}) {
  const win = loadApp({ pro: false });
  win.document.body.innerHTML = '<main id="main"></main>';
  const calls = [];
  let authCb = null;
  const user = {
    uid: 'u1', email: 'learner@example.com', displayName: 'Asha Rao',
    reauthenticateWithCredential: async cred => { calls.push(['reauth', cred.email, cred.pass]); if (reauthError) throw reauthError; },
    delete: async () => { calls.push(['deleteUser']); }
  };
  const authObj = { currentUser: user, onAuthStateChanged: cb => { authCb = cb; }, signOut: async () => {} };
  const auth = () => authObj;
  auth.EmailAuthProvider = { credential: (email, pass) => ({ email, pass }) };
  const db = {
    collection: name => ({
      get: () => new Promise(() => {}), // Pro content: stays "loading" in these tests
      doc: id => ({ delete: async () => { calls.push(['deleteDoc', name, id]); } })
    })
  };
  win.firebase = { initializeApp: () => {}, auth, firestore: () => db };
  win.FIREBASE_CONFIG = { apiKey: 'test' };
  win.DL.route = () => {};
  win.eval(read('js/pro.js'));
  return { win, calls, signIn: () => authCb(user), signOut: () => authCb(null) };
}
const tick = () => new Promise(r => setTimeout(r, 0));
async function submitDelete(win, pass) {
  const $ = s => win.document.querySelector(s);
  $('#proDelOpen').click();
  $('#pDelPass').value = pass;
  $('#pDelForm').dispatchEvent(new win.Event('submit', { cancelable: true }));
  for (let i = 0; i < 5; i++) await tick();
}

describe('account deletion (js/pro.js)', () => {
  test('sign-up asks to confirm 18+ and links the Privacy Policy', () => {
    const { win, signOut } = loadPro();
    signOut();
    win.DL.showPro();
    const consent = win.document.querySelector('.pro-consent');
    assert.ok(consent, 'consent checkbox is shown');
    assert.match(consent.textContent, /18 or older/);
    assert.ok(consent.querySelector('a[href="privacy.html"]'), 'consent links the Privacy Policy');
  });

  test('the account page offers "Delete my account"', () => {
    const { win, signIn } = loadPro();
    signIn();
    win.DL.showPro();
    assert.ok(win.document.querySelector('#proDelOpen'));
    assert.ok(win.document.querySelector('#proDel a[href="privacy.html"]'));
  });

  test('with the password: re-authenticates, deletes the profile document, then the sign-in', async () => {
    const { win, calls, signIn } = loadPro();
    signIn();
    win.DL.showPro();
    await submitDelete(win, 'secret1');
    assert.deepEqual(JSON.parse(JSON.stringify(calls)), [
      ['reauth', 'learner@example.com', 'secret1'],
      ['deleteDoc', 'users', 'u1'],
      ['deleteUser']
    ]);
    assert.match(win.document.querySelector('#main').textContent, /Account deleted/);
    assert.equal(win.DL.isPro(), false);
  });

  test('without a password nothing is deleted', async () => {
    const { win, calls, signIn } = loadPro();
    signIn();
    win.DL.showPro();
    await submitDelete(win, '');
    assert.equal(calls.length, 0);
    assert.match(win.document.querySelector('#pMsg').textContent, /password/);
  });

  test('with a wrong password nothing is deleted and the account stays', async () => {
    const { win, calls, signIn } = loadPro({ reauthError: Object.assign(new Error('wrong'), { code: 'auth/wrong-password' }) });
    signIn();
    win.DL.showPro();
    await submitDelete(win, 'nope');
    assert.deepEqual(calls.map(c => c[0]), ['reauth']);
    assert.match(win.document.querySelector('#pMsg').textContent, /Email or password is wrong/);
    assert.equal(win.DL.isPro(), true);
  });
});
