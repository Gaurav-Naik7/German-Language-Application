/* Uploads the Pro content (pro-content/) to Firestore, collection "proContent",
   one document per file: { data: "<JSON string>", updated }. Documents of files that
   no longer exist are deleted. The app reads this collection after sign-in; the
   Firestore rules let only signed-in users read it and nobody write it from the app.

   Needs the environment variable FIREBASE_SERVICE_ACCOUNT: the JSON key of a Google
   service account with the role "Cloud Datastore User" (in GitHub: a repository secret;
   the deploy workflow runs this script). Plain Node 20+, no packages needed.

     node scripts/upload-pro-content.js            upload
     node scripts/upload-pro-content.js --dry-run  only list what would be uploaded */
'use strict';
const crypto = require('node:crypto');
const { readProFiles } = require('./pro-content');

const COLLECTION = 'proContent';
const MAX_BYTES = 900 * 1024; // Firestore allows ~1 MiB per document

function fail(msg) { console.error('::error::' + msg); process.exit(1); }

async function accessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({
    iss: sa.client_email, scope: 'https://www.googleapis.com/auth/datastore',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600
  });
  const jwt = unsigned + '.' + crypto.sign('RSA-SHA256', Buffer.from(unsigned), sa.private_key).toString('base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt })
  });
  const j = await r.json();
  if (!r.ok || !j.access_token) fail('Could not get a Google access token: ' + (j.error_description || j.error || r.status));
  return j.access_token;
}

async function main() {
  const docs = readProFiles().map(f => ({ id: f.id, json: JSON.stringify(f.data) }));
  docs.forEach(d => {
    console.log(`${d.id.padEnd(12)} ${(Buffer.byteLength(d.json) / 1024).toFixed(1)} KB`);
    if (Buffer.byteLength(d.json) > MAX_BYTES) fail(`pro-content/${d.id}.js is too large for one Firestore document: split the file`);
  });
  if (process.argv.includes('--dry-run')) return console.log(`${docs.length} documents (dry run, nothing uploaded)`);

  if (!process.env.FIREBASE_SERVICE_ACCOUNT) fail('Repository secret FIREBASE_SERVICE_ACCOUNT is not set');
  let sa;
  try { sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT); } catch (e) { fail('FIREBASE_SERVICE_ACCOUNT is not valid JSON'); }
  if (!sa.client_email || !sa.private_key || !sa.project_id) fail('FIREBASE_SERVICE_ACCOUNT is not a service account key');

  const token = await accessToken(sa);
  const dbPath = `projects/${sa.project_id}/databases/(default)/documents`;
  const api = `https://firestore.googleapis.com/v1/${dbPath}`;
  const call = async (url, opts = {}) => {
    const r = await fetch(url, Object.assign({}, opts, { headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' } }));
    const j = await r.json().catch(() => ({}));
    if (!r.ok) fail(`Firestore request failed (${r.status}): ${(j.error && j.error.message) || ''}`);
    return j;
  };

  const listed = await call(`${api}/${COLLECTION}?pageSize=300&mask.fieldPaths=updated`);
  const keep = new Set(docs.map(d => `${dbPath}/${COLLECTION}/${d.id}`));
  const stale = (listed.documents || []).map(d => d.name).filter(n => !keep.has(n));
  const updated = new Date().toISOString();
  await call(`${api}:commit`, {
    method: 'POST',
    body: JSON.stringify({
      writes: docs.map(d => ({ update: { name: `${dbPath}/${COLLECTION}/${d.id}`, fields: { data: { stringValue: d.json }, updated: { timestampValue: updated } } } }))
        .concat(stale.map(name => ({ delete: name })))
    })
  });
  console.log(`Uploaded ${docs.length} documents to ${COLLECTION}` + (stale.length ? `, deleted ${stale.length} old ones` : ''));
}

main().catch(e => fail(e.message));
