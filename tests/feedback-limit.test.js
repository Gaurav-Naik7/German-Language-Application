/* Schreiben feedback, per-user limit: the sign-in check (server/auth.js), the counter
   (server/quota.js) and the endpoint that combines them (server/feedback-endpoint.js).
   Sign-in tokens are made here with a test key, the way Google makes them. */
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { verifyIdToken, AuthError } = require('../server/auth');
const { createQuota, memoryStore, fileStore, QuotaError } = require('../server/quota');
const { handleFeedback } = require('../server/feedback-endpoint');
const { FeedbackError } = require('../server/schreiben');

const PROJECT = 'demo-project';
const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const other = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const getKeys = async () => ({ k1: publicKey });
const NOW = 1_800_000_000;
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
function token(claims = {}, { kid = 'k1', alg = 'RS256', key = privateKey } = {}) {
  const head = b64({ alg, kid, typ: 'JWT' });
  const body = b64(Object.assign({ iss: 'https://securetoken.google.com/' + PROJECT, aud: PROJECT, sub: 'user-1', iat: NOW - 10, auth_time: NOW - 100, exp: NOW + 3000 }, claims));
  return head + '.' + body + '.' + crypto.sign('RSA-SHA256', Buffer.from(head + '.' + body), key).toString('base64url');
}
const verify = t => verifyIdToken(t, { projectId: PROJECT, getKeys, now: () => NOW });

describe('sign-in check (server/auth.js)', () => {
  test('accepts a valid token and returns the user and claims', async () => {
    const u = await verify(token({ sub: 'abc', pro: true }));
    assert.equal(u.uid, 'abc');
    assert.equal(u.claims.pro, true);
  });

  test('rejects forged, expired or foreign tokens', async () => {
    const bad = {
      'signed with another key': token({}, { key: other.privateKey }),
      'unknown key id': token({}, { kid: 'k2' }),
      'algorithm none': token({}, { alg: 'none' }),
      'other project (aud)': token({ aud: 'other' }),
      'other issuer': token({ iss: 'https://securetoken.google.com/other' }),
      expired: token({ exp: NOW - 120 }),
      'issued in the future': token({ iat: NOW + 600 }),
      'no user': token({ sub: '' }),
      'changed claims': (() => { const p = token().split('.'); p[1] = b64({ iss: 'https://securetoken.google.com/' + PROJECT, aud: PROJECT, sub: 'admin', iat: NOW, auth_time: NOW, exp: NOW + 3000 }); return p.join('.'); })(),
      malformed: 'abc.def',
      empty: ''
    };
    for (const [why, t] of Object.entries(bad)) await assert.rejects(verify(t), AuthError, why);
    await assert.rejects(verifyIdToken(token(), { projectId: '', getKeys, now: () => NOW }), AuthError, 'no project configured');
  });
});

describe('counter (server/quota.js)', () => {
  test('one evaluation per user by default: the second is refused', async () => {
    const q = createQuota({ store: memoryStore(), limits: { free: 1 } });
    await q.reserve('u1', {});
    assert.deepEqual(await q.commit('u1', {}, { exam: 'A1', part: 1 }), { used: 1, limit: 1, left: 0 });
    await assert.rejects(q.reserve('u1', {}), e => e instanceof QuotaError && e.used === 1 && e.limit === 1);
    await q.reserve('u2', {}); // other users are not affected
  });

  test('a failed attempt is given back', async () => {
    const q = createQuota({ store: memoryStore(), limits: { free: 1 } });
    await q.reserve('u1', {});
    await q.release('u1');
    await q.reserve('u1', {});
    assert.deepEqual(await q.status('u1', {}), { used: 0, limit: 1, left: 1 });
  });

  test('two requests at the same time cannot both use the last evaluation', async () => {
    const q = createQuota({ store: fileStore(path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'quota-')), 'u.json')), limits: { free: 1 } });
    const results = await Promise.allSettled([q.reserve('u1', {}), q.reserve('u1', {}), q.reserve('u1', {})]);
    assert.equal(results.filter(r => r.status === 'fulfilled').length, 1);
  });

  test('the limit can be raised, set apart for paid accounts, or set to 0', async () => {
    const q = createQuota({ store: memoryStore(), limits: { free: 3, pro: 10 } });
    assert.equal(q.limitFor({}), 3);
    assert.equal(q.limitFor({ pro: true }), 10);
    assert.equal(q.limitFor({ pro: 'true' }), 3, 'only the real claim');
    for (let i = 0; i < 3; i++) { await q.reserve('u1', {}); await q.commit('u1', {}); }
    await assert.rejects(q.reserve('u1', {}), QuotaError);
    await q.reserve('u1', { pro: true }); // after paying: the higher limit applies
    assert.equal(createQuota({ store: memoryStore(), limits: { free: 2 } }).limitFor({ pro: true }), 2, 'no pro limit: same as free');
    await assert.rejects(createQuota({ store: memoryStore(), limits: { free: 0 } }).reserve('u1', {}), QuotaError);
  });

  test('local file: counts survive a restart, unfinished reservations do not', async () => {
    const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'quota-')), 'u.json');
    const q1 = createQuota({ store: fileStore(file), limits: { free: 2 } });
    await q1.reserve('u1', {}); await q1.commit('u1', {}, { exam: 'A1', part: 1 });
    await q1.reserve('u1', {}); // server stops before this one finishes
    const q2 = createQuota({ store: fileStore(file), limits: { free: 2 } });
    assert.deepEqual(await q2.status('u1', {}), { used: 1, limit: 2, left: 1 });
    await q2.reserve('u1', {});
    assert.equal(JSON.parse(fs.readFileSync(file, 'utf8')).u1.log[0].exam, 'A1');
  });
});

describe('endpoint (server/feedback-endpoint.js)', () => {
  const FB = { score: 7, criteria: [], mistakes: [], recommendations: [], improved: 'x', summary: 's', model: 'm' };
  const setup = ({ limits = { free: 1 }, evaluate } = {}) => {
    const calls = [];
    const deps = {
      verify,
      quota: createQuota({ store: memoryStore(), limits }),
      evaluate: evaluate || (async b => { calls.push(b); return Object.assign({}, FB); })
    };
    const call = (auth = 'Bearer ' + token()) => handleFeedback({ authorization: auth, body: { exam: 'A1', part: 1, text: 't' } }, deps);
    return { call, calls };
  };

  test('without a valid sign-in: 401, the model is not called', async () => {
    const { call, calls } = setup();
    for (const auth of [null, '', 'Basic x', 'Bearer ' + token({ aud: 'other' }), 'Bearer ' + token({}, { key: other.privateKey })]) {
      const r = await call(auth);
      assert.equal(r.status, 401);
      assert.equal(r.body.code, 'signin');
    }
    assert.equal(calls.length, 0);
  });

  test('first request: feedback and the count; second: refused before the model is called', async () => {
    const { call, calls } = setup();
    const r1 = await call();
    assert.equal(r1.status, 200);
    assert.equal(r1.body.score, 7);
    assert.deepEqual(r1.body.quota, { used: 1, limit: 1, left: 0 });
    const r2 = await call();
    assert.equal(r2.status, 403);
    assert.equal(r2.body.code, 'limit');
    assert.match(r2.body.error, /already used your examiner evaluation\./);
    assert.equal(calls.length, 1);
  });

  test('the limit counts per account, not per sign-in token', async () => {
    const { call } = setup();
    assert.equal((await call('Bearer ' + token({ iat: NOW - 5 }))).status, 200);
    assert.equal((await call('Bearer ' + token({ iat: NOW - 1 }))).status, 403, 'same user, new token');
    assert.equal((await call('Bearer ' + token({ sub: 'user-2' }))).status, 200, 'another user');
  });

  test('a failed evaluation does not count', async () => {
    let n = 0;
    const { call } = setup({ evaluate: async () => { if (++n === 1) throw new FeedbackError(503, 'busy'); return Object.assign({}, FB); } });
    const r1 = await call();
    assert.equal(r1.status, 503);
    assert.equal(r1.body.error, 'busy');
    assert.equal((await call()).status, 200);
  });

  test('more evaluations when the limit is raised; paid accounts can get their own limit', async () => {
    const { call } = setup({ limits: { free: 2, pro: 5 } });
    assert.equal((await call()).status, 200);
    const r = await call();
    assert.deepEqual(r.body.quota, { used: 2, limit: 2, left: 0 });
    assert.match((await call()).body.error, /already used your 2 examiner evaluations/);
    assert.deepEqual((await call('Bearer ' + token({ pro: true }))).body.quota, { used: 3, limit: 5, left: 2 });
  });
});
