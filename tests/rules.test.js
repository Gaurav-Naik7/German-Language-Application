/* What firestore.rules allows and denies. These rules are what actually protects the
   accounts and the Pro content (the app's own checks can be bypassed), so every change
   to them must keep these answers. Evaluated with tests/helpers/rules.js.
   Remember: a changed firestore.rules only takes effect after it is published in the
   Firebase console. */
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { compile } = require('./helpers/rules');

const rules = compile(fs.readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8'));
const user = (uid, token = {}) => ({ uid, token: Object.assign({ email: uid + '@example.com' }, token) });
const A = user('alice'), B = user('bob');
const profile = (over = {}) => Object.assign({ name: 'Alice', email: 'alice@example.com', phone: '+91 98765 43210', consent: true, createdAt: 'NOW' }, over);
const can = (op, p, auth, extra = {}) => rules.allowed(Object.assign({ op, path: p, auth }, extra));

describe('profiles (users/{uid})', () => {
  test('only the owner can read their profile', () => {
    assert.equal(can('get', 'users/alice', A), true);
    assert.equal(can('get', 'users/alice', B), false);
    assert.equal(can('get', 'users/alice', null), false);
    assert.equal(can('list', 'users/alice', B), false);
  });

  test('the owner can create their profile once, with exactly the expected fields', () => {
    assert.equal(can('create', 'users/alice', A, { data: profile() }), true);
    assert.equal(can('create', 'users/alice', B, { data: profile() }), false, 'someone else');
    assert.equal(can('create', 'users/alice', null, { data: profile() }), false, 'signed out');
    assert.equal(can('create', 'users/alice', A, { data: profile({ plan: 'pro' }) }), false, 'extra field (e.g. a self-granted plan)');
    assert.equal(can('create', 'users/alice', A, { data: profile({ email: 'other@example.com' }) }), false, 'email not the account email');
    assert.equal(can('create', 'users/alice', A, { data: profile({ consent: false }) }), false, 'no consent');
    assert.equal(can('create', 'users/alice', A, { data: profile({ name: '' }) }), false, 'empty name');
    assert.equal(can('create', 'users/alice', A, { data: profile({ name: 'x'.repeat(101) }) }), false, 'name too long');
    assert.equal(can('create', 'users/alice', A, { data: profile({ phone: '123' }) }), false, 'phone too short');
    assert.equal(can('create', 'users/alice', A, { data: profile({ createdAt: '2020-01-01' }) }), false, 'client-chosen date');
  });

  test('nobody can change a profile; only the owner can delete it', () => {
    assert.equal(can('update', 'users/alice', A, { data: profile() }), false);
    assert.equal(can('delete', 'users/alice', A), true);
    assert.equal(can('delete', 'users/alice', B), false);
    assert.equal(can('delete', 'users/alice', null), false);
  });
});

describe('Pro content (proContent)', () => {
  test('free mode (today): any signed-in user can read, signed-out users cannot', () => {
    assert.equal(can('list', 'proContent/exam_b1', A), true);
    assert.equal(can('get', 'proContent/exam_b1', A), true);
    assert.equal(can('list', 'proContent/exam_b1', null), false);
  });

  test('paid mode (config/paidOnly exists): only users with the server-set claim pro == true', () => {
    const docs = ['config/paidOnly'];
    assert.equal(can('list', 'proContent/exam_b1', A, { docs }), false, 'free account');
    assert.equal(can('list', 'proContent/exam_b1', user('carol', { pro: true }), { docs }), true, 'paid account');
    assert.equal(can('list', 'proContent/exam_b1', user('dave', { pro: 'true' }), { docs }), false, 'claim must be the boolean true');
    assert.equal(can('list', 'proContent/exam_b1', null, { docs }), false, 'signed out');
  });

  test('nobody can write Pro content from the app, paid or not', () => {
    for (const op of ['create', 'update', 'delete']) {
      assert.equal(can(op, 'proContent/exam_b1', A, { data: { data: 'x' } }), false, op);
      assert.equal(can(op, 'proContent/exam_b1', user('carol', { pro: true }), { data: { data: 'x' } }), false, op + ' (paid)');
    }
  });
});

describe('everything else', () => {
  test('the switches in config cannot be read or set from the app', () => {
    for (const op of ['get', 'list', 'create', 'update', 'delete']) assert.equal(can(op, 'config/paidOnly', A, { data: {} }), false, op);
  });

  test('unknown collections and sub-collections are closed', () => {
    for (const p of ['payments/p1', 'users/alice/private/x', 'proContent/exam_b1/extra/x', 'anything']) {
      for (const op of ['get', 'list', 'create', 'update', 'delete']) assert.equal(can(op, p, A, { data: {} }), false, `${op} ${p}`);
    }
  });

  test('the rules end with a deny-all rule and never allow "if true"', () => {
    const src = fs.readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8').replace(/\/\/[^\n]*/g, '');
    assert.match(src, /match \/\{document=\*\*\} \{\s*allow read, write: if false;\s*\}\s*\}\s*\}\s*$/);
    assert.doesNotMatch(src, /if\s+true\b/);
  });
});

describe('the rules evaluator itself (tests/helpers/rules.js)', () => {
  test('finds the rules for each collection', () => {
    assert.ok(rules.rulesFor('users/alice').length >= 4);
    assert.ok(rules.rulesFor('proContent/x').length >= 2);
  });

  test('rejects rules it does not understand instead of guessing', () => {
    const wrap = body => `service cloud.firestore { match /databases/{database}/documents { ${body} } }`;
    assert.throws(() => compile(wrap('match /x/{id} { let y = 1; allow read: if true; }')), /unexpected text/);
    assert.throws(() => compile(wrap('match /x/{id} { allow read: if request.time < timestamp.value(1) ; allow write: if `x`; }')), /unsupported/);
    assert.throws(() => compile('service cloud.firestore { }'), /documents expected/);
  });

  test('an allow whose expression fails counts as deny', () => {
    const r = compile("service cloud.firestore { match /databases/{database}/documents { match /x/{id} { allow read: if request.auth.token.missing.deeper == 1; } } }");
    assert.equal(r.allowed({ op: 'get', path: 'x/1', auth: user('alice') }), false);
  });
});
