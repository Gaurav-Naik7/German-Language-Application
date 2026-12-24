/* POST /api/schreiben: sign-in check → per-user limit → examiner feedback.
   Independent of the server it runs on (scripts/dev-server.js now; later a Cloudflare Worker or
   Firebase Function): it gets the Authorization header and the parsed body, and returns
   { status, body }. */
'use strict';
const { AuthError } = require('./auth');
const { QuotaError } = require('./quota');
const { FeedbackError } = require('./schreiben');

const plural = n => n === 1 ? 'examiner evaluation' : `${n} examiner evaluations`;

/* deps: { verify(token) → { uid, claims }, quota (server/quota.js), evaluate(body) → feedback, log? } */
async function handleFeedback({ authorization, body }, { verify, quota, evaluate, log = () => {} }) {
  const m = /^Bearer ([\w.-]+)$/.exec(authorization || '');
  if (!m) return { status: 401, body: { code: 'signin', error: 'Sign in to get examiner feedback.' } };
  let user;
  try {
    user = await verify(m[1]);
  } catch (e) {
    log(`sign-in rejected: ${e instanceof AuthError ? e.message : 'error'}`);
    return { status: 401, body: { code: 'signin', error: 'Please sign in again to get examiner feedback.' } };
  }

  try {
    await quota.reserve(user.uid, user.claims);
  } catch (e) {
    if (!(e instanceof QuotaError)) throw e;
    return {
      status: 403,
      body: {
        code: 'limit', used: e.used, limit: e.limit,
        error: e.limit === 0 ? 'Examiner feedback is not available for your account.' : `You have already used your ${plural(e.limit)}.`
      }
    };
  }

  try {
    const out = await evaluate(body);
    const quotaNow = await quota.commit(user.uid, user.claims, { exam: body && body.exam, part: body && body.part });
    log(`feedback for ${user.uid.slice(0, 6)}…: ${quotaNow.used} of ${quotaNow.limit} used`);
    return { status: 200, body: Object.assign(out, { quota: quotaNow }) };
  } catch (e) {
    await quota.release(user.uid); // a failed attempt does not count
    if (e instanceof FeedbackError) return { status: e.status, body: { error: e.message } };
    throw e;
  }
}

module.exports = { handleFeedback };
