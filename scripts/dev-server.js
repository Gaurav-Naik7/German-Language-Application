/* Local test server for the Schreiben feedback (AI examiner). For testing on this computer only.

     node scripts/dev-server.js        then open http://localhost:8787

   - serves the app (index.html, privacy.html, css/, js/) like the published site;
   - answers POST /api/schreiben with feedback from server/schreiben.js, using GEMINI_API_KEY
     (and optional GEMINI_MODEL) from .env: the key stays on this computer, the browser never sees it;
   - only for signed-in users (Firebase sign-in, checked by server/auth.js), and only as often as
     FEEDBACK_LIMIT in .env allows per account (default 1; FEEDBACK_LIMIT_PRO for paid accounts
     later). The counts are kept in .data/feedback-usage.json (git-ignored); delete it to reset;
   - switches the feature on only here: it adds js/ai-config.js (window.AI_FEEDBACK) to the page.
     The published site (GitHub Pages) has no such file, so there the feature stays off.
   Listens on 127.0.0.1 only, so other devices in the network cannot use the key. */
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { evaluate, modelList } = require('../server/schreiben');
const { verifyIdToken, googleKeys } = require('../server/auth');
const { createQuota, fileStore } = require('../server/quota');
const { handleFeedback } = require('../server/feedback-endpoint');

const ROOT = path.join(__dirname, '..');
const PORT = +process.env.PORT || 8787;
const HOST = '127.0.0.1';
const PUBLIC = ['index.html', 'privacy.html', 'css', 'js'];
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json' };
const MAX_BODY = 32 * 1024;
const PER_MINUTE = 6; // the free tier has small limits; this also stops accidental loops

/* .env: KEY=value lines; values already in the environment win */
function readEnv() {
  const env = {};
  try {
    for (const line of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
      if (m) env[m[1]] = m[2].replace(/^(["'])(.*)\1$/, '$2');
    }
  } catch (e) { /* no .env */ }
  return Object.assign(env, Object.fromEntries(Object.entries(process.env).filter(([k]) => /^(GEMINI|FEEDBACK)_/.test(k))));
}
const ENV = readEnv();
const KEY = ENV.GEMINI_API_KEY || '';
const MODELS = modelList(ENV.GEMINI_MODEL);
const ORIGINS = [`http://localhost:${PORT}`, `http://127.0.0.1:${PORT}`];

/* the Firebase project whose sign-ins are accepted: from the local js/firebase-config.js */
function firebaseProject() {
  try {
    const sandbox = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js', 'firebase-config.js'), 'utf8'), sandbox, { timeout: 1000 });
    return (sandbox.window.FIREBASE_CONFIG || {}).projectId || '';
  } catch (e) { return ''; }
}
const PROJECT = firebaseProject();
const getKeys = googleKeys();
const limitNum = (v, d) => (v != null && v !== '' && /^\d+$/.test(String(v).trim()) ? +v : d);
const LIMITS = { free: limitNum(ENV.FEEDBACK_LIMIT, 1) };
LIMITS.pro = limitNum(ENV.FEEDBACK_LIMIT_PRO, LIMITS.free);
const quota = createQuota({ store: fileStore(path.join(ROOT, '.data', 'feedback-usage.json')), limits: LIMITS });

const send = (res, status, body, type = 'text/plain; charset=utf-8') => {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(body);
};
const json = (res, status, obj) => send(res, status, JSON.stringify(obj), 'application/json; charset=utf-8');

let recent = [];
async function feedback(req, res) {
  // only the app itself may call this: a page on another site has another Origin, and
  // application/json makes the browser ask first (preflight), which this server never allows
  if (!ORIGINS.includes(req.headers.origin) || !/^application\/json\b/.test(req.headers['content-type'] || '')) return json(res, 403, { error: 'Not allowed.' });
  const now = Date.now();
  recent = recent.filter(t => now - t < 60000);
  if (recent.length >= PER_MINUTE) return json(res, 429, { error: 'Too many requests. Please wait a minute.' });
  recent.push(now);
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > MAX_BODY) return json(res, 413, { error: 'The text is too long.' });
  }
  let data;
  try { data = JSON.parse(body); } catch (e) { return json(res, 400, { error: 'Invalid request.' }); }
  const t0 = Date.now();
  const out = await handleFeedback({ authorization: req.headers.authorization, body: data }, {
    verify: token => verifyIdToken(token, { projectId: PROJECT, getKeys }),
    quota,
    evaluate: b => evaluate(b, { apiKey: KEY, models: MODELS }),
    log: msg => console.log(msg)
  });
  console.log(`feedback ${data && data.exam} part ${data && data.part + 1}: ${out.status}` +
    (out.status === 200 ? `, ${out.body.model}, score ${out.body.score}/10, ${out.body.mistakes.length} mistakes` : ` ${out.body.error}`) +
    `, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  json(res, out.status, out.body);
}

function serveFile(req, res) {
  const url = new URL(req.url, 'http://localhost');
  let rel = decodeURIComponent(url.pathname).replace(/^\/+/, '') || 'index.html';
  if (rel === 'js/ai-config.js') {
    return send(res, 200, KEY ? 'window.AI_FEEDBACK = { url: "/api/schreiben" };\n' : '/* no GEMINI_API_KEY in .env: feedback off */\n', TYPES['.js']);
  }
  const file = path.resolve(ROOT, rel);
  const top = path.relative(ROOT, file).split(path.sep)[0];
  if (!file.startsWith(ROOT + path.sep) || !PUBLIC.includes(top) || /(^|[\\/])\./.test(path.relative(ROOT, file))) return send(res, 404, 'Not found');
  fs.readFile(file, (err, buf) => {
    if (err) return send(res, 404, 'Not found');
    if (rel === 'index.html') {
      // switch the feature on for this local copy only
      buf = Buffer.from(buf.toString('utf8').replace('<script src="js/pro.js"></script>', '<script src="js/ai-config.js"></script>\n  <script src="js/pro.js"></script>'));
    }
    send(res, 200, buf, TYPES[path.extname(file)] || 'application/octet-stream');
  });
}

const server = http.createServer((req, res) => {
  if (req.url === '/api/schreiben') {
    if (req.method !== 'POST') return json(res, 405, { error: 'POST only.' });
    return feedback(req, res).catch(() => json(res, 500, { error: 'Something went wrong.' }));
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
  serveFile(req, res);
});

server.listen(PORT, HOST, () => {
  console.log(`Schnell Deutsch (local test): http://localhost:${PORT}`);
  console.log(KEY ? `Schreiben feedback: on (models: ${MODELS.join(', ')}; per account: ${LIMITS.free}, paid accounts: ${LIMITS.pro})` : 'Schreiben feedback: off (add GEMINI_API_KEY to .env)');
  if (KEY && !PROJECT) console.log('  Note: js/firebase-config.js is missing, so sign-ins cannot be checked and feedback is refused.');
  console.log('Stop with Ctrl+C.');
});
