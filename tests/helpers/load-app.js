/* Loads the app's scripts into a fresh browser-like window (jsdom), the same
   way index.html does, and returns that window. Each call gives a clean app
   with empty localStorage, so tests do not affect each other.

   Usage:
     const { loadApp } = require('./helpers/load-app');
     const win = loadApp();          // win.DL is the app
     const win = loadApp({ storage: { 'deutschLernen.v2': '{"xp":5}' } });
     const win = loadApp({ pro: false });   // signed out: Pro catalog only

   By default the Pro content (pro-content/) is filled in with DL.applyProContent,
   the way js/pro.js does after sign-in, so the tests see all content.

   Only the content and logic scripts are loaded. js/pro.js (Firebase) and
   js/app.js (router, renders the page on load) are left out. */
const fs = require('node:fs');
const path = require('node:path');
const { after } = require('node:test');
const { JSDOM } = require('jsdom');
const { readProFiles } = require('../../scripts/pro-content');

/* close every window when a test file is done, so open timers
   (e.g. the XP toast) do not keep the test run waiting */
const open = [];
after(() => open.splice(0).forEach(w => w.close()));

const ROOT = path.join(__dirname, '..', '..');
const LEAVE_OUT = new Set(['js/pro.js', 'js/app.js', 'js/firebase-config.js']);

/* local <script src> files in the order index.html loads them */
function scriptList() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  return [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)]
    .map(m => m[1])
    .filter(src => !/^https?:/.test(src));
}

const cache = new Map();
function source(rel) {
  if (!cache.has(rel)) cache.set(rel, fs.readFileSync(path.join(ROOT, rel), 'utf8'));
  return cache.get(rel);
}

let proJSON = null;
function loadApp({ storage = {}, pro = true } = {}) {
  const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {
    url: 'http://localhost/',
    runScripts: 'outside-only'
  });
  const win = dom.window;
  open.push(win);
  Object.entries(storage).forEach(([k, v]) => win.localStorage.setItem(k, v));
  for (const rel of scriptList()) {
    if (LEAVE_OUT.has(rel)) continue;
    win.eval(source(rel) + '\n//# sourceURL=' + rel);
  }
  if (pro) {
    proJSON = proJSON || JSON.stringify(readProFiles().map(f => f.data));
    win.DL.applyProContent(win.JSON.parse(proJSON));
  }
  return win;
}

/* plain copy of a value from the jsdom window, so deepStrictEqual compares
   values and not objects from another realm */
const plain = v => JSON.parse(JSON.stringify(v));

module.exports = { loadApp, scriptList, plain, ROOT };
