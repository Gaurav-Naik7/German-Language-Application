/* How many examiner feedbacks (Schreiben) each user may get, counted on the server per account.

   limits: { free, pro }  free: every signed-in account; pro: accounts with the claim pro == true
   (set later by the payment server, see README "Paid Pro later"). Change the numbers to allow more
   (FEEDBACK_LIMIT and FEEDBACK_LIMIT_PRO in .env); 0 switches feedback off.

   Counting: reserve() before the model is called (so two requests at the same time cannot both
   use the last feedback), commit() when the learner got the feedback, release() when it failed:
   a failed attempt does not count.

   The store keeps one record per user: { used, pending, log: [{ at, exam, part }] }.
   Here: a JSON file for local testing. On a real server use a database with transactions
   (e.g. a Firestore document feedbackUsage/{uid}, written only by the server). */
'use strict';
const fs = require('node:fs');
const path = require('node:path');

class QuotaError extends Error {
  constructor(used, limit) { super('limit reached'); this.used = used; this.limit = limit; }
}

const blank = () => ({ used: 0, pending: 0, log: [] });

/* one change at a time (in this process), each written to disk before the next starts */
function fileStore(file) {
  let data = {};
  try { data = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { /* new file */ }
  for (const r of Object.values(data)) r.pending = 0; // reservations do not survive a restart
  let chain = Promise.resolve();
  const save = () => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file + '.tmp', JSON.stringify(data, null, 1));
    fs.renameSync(file + '.tmp', file);
  };
  return {
    get: async uid => Object.assign(blank(), Object.prototype.hasOwnProperty.call(data, uid) ? data[uid] : {}),
    update: (uid, fn) => {
      const run = chain.then(() => {
        const rec = Object.assign(blank(), Object.prototype.hasOwnProperty.call(data, uid) ? data[uid] : {});
        const out = fn(rec);
        data[uid] = rec;
        save();
        return out;
      });
      chain = run.catch(() => {});
      return run;
    }
  };
}

/* for tests */
function memoryStore() {
  const data = new Map();
  return {
    get: async uid => Object.assign(blank(), data.get(uid) || {}),
    update: async (uid, fn) => { const rec = Object.assign(blank(), data.get(uid) || {}); const out = fn(rec); data.set(uid, rec); return out; }
  };
}

function createQuota({ store, limits }) {
  const n = v => Math.max(0, Math.floor(Number(v)) || 0);
  const limitFor = claims => claims && claims.pro === true ? n(limits.pro != null ? limits.pro : limits.free) : n(limits.free);
  return {
    limitFor,
    /* { used, limit, left } */
    async status(uid, claims) {
      const r = await store.get(uid), limit = limitFor(claims);
      return { used: r.used, limit, left: Math.max(0, limit - r.used) };
    },
    /* takes one feedback for this request, or throws QuotaError */
    reserve(uid, claims) {
      const limit = limitFor(claims);
      return store.update(uid, r => {
        if (r.used + r.pending >= limit) throw new QuotaError(r.used, limit);
        r.pending++;
      });
    },
    /* the learner got the feedback: it counts */
    commit(uid, claims, info = {}) {
      const limit = limitFor(claims);
      return store.update(uid, r => {
        r.pending = Math.max(0, r.pending - 1);
        r.used++;
        r.log = r.log.concat({ at: new Date().toISOString(), exam: String(info.exam || ''), part: info.part }).slice(-50);
        return { used: r.used, limit, left: Math.max(0, limit - r.used) };
      });
    },
    /* the request failed: the reserved feedback is given back */
    release(uid) {
      return store.update(uid, r => { r.pending = Math.max(0, r.pending - 1); });
    }
  };
}

module.exports = { createQuota, fileStore, memoryStore, QuotaError };
