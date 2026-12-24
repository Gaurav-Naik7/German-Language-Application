/* Checks a Firebase sign-in (ID token) on the server, without the Firebase Admin SDK.
   The app sends the token as "Authorization: Bearer <token>" (DL.authToken in js/pro.js).
   A token is accepted only if Google signed it for this Firebase project and it has not expired;
   the result is the user's id (uid) and claims (e.g. pro: true, set later after a payment).
   Rules: https://firebase.google.com/docs/auth/admin/verify-id-tokens#verify_id_tokens_using_a_third-party_jwt_library */
'use strict';
const crypto = require('node:crypto');

const CERTS_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

class AuthError extends Error {}

/* Google's current public keys { kid: KeyObject }, cached as long as Google allows (Cache-Control) */
function googleKeys({ fetchFn = fetch } = {}) {
  let keys = null, until = 0;
  return async () => {
    if (keys && Date.now() < until) return keys;
    const r = await fetchFn(CERTS_URL);
    if (!r.ok) throw new AuthError('could not load the sign-in keys');
    const certs = await r.json();
    keys = Object.fromEntries(Object.entries(certs).map(([kid, pem]) => [kid, new crypto.X509Certificate(pem).publicKey]));
    const maxAge = +((r.headers && r.headers.get && r.headers.get('cache-control') || '').match(/max-age=(\d+)/) || [])[1] || 3600;
    until = Date.now() + Math.min(maxAge, 6 * 3600) * 1000;
    return keys;
  };
}

const b64json = s => JSON.parse(Buffer.from(s, 'base64url').toString('utf8'));

/* token → { uid, claims }; throws AuthError when the token is not valid for this project */
async function verifyIdToken(token, { projectId, getKeys, now = () => Date.now() / 1000 }) {
  if (!projectId) throw new AuthError('no Firebase project configured');
  const parts = typeof token === 'string' ? token.split('.') : [];
  if (parts.length !== 3) throw new AuthError('malformed token');
  let header, claims;
  try { header = b64json(parts[0]); claims = b64json(parts[1]); } catch (e) { throw new AuthError('malformed token'); }
  if (header.alg !== 'RS256' || typeof header.kid !== 'string') throw new AuthError('wrong algorithm');
  const key = (await getKeys())[header.kid];
  if (!key) throw new AuthError('unknown signing key');
  const ok = crypto.verify('RSA-SHA256', Buffer.from(parts[0] + '.' + parts[1]), key, Buffer.from(parts[2], 'base64url'));
  if (!ok) throw new AuthError('bad signature');
  const t = now(), skew = 60;
  if (claims.aud !== projectId) throw new AuthError('token for another project');
  if (claims.iss !== 'https://securetoken.google.com/' + projectId) throw new AuthError('wrong issuer');
  if (!(claims.exp > t - skew)) throw new AuthError('token expired');
  if (!(claims.iat <= t + skew)) throw new AuthError('token issued in the future');
  if (!(claims.auth_time <= t + skew)) throw new AuthError('bad sign-in time');
  if (typeof claims.sub !== 'string' || !claims.sub || claims.sub.length > 128) throw new AuthError('no user');
  return { uid: claims.sub, claims };
}

module.exports = { verifyIdToken, googleKeys, AuthError, CERTS_URL };
