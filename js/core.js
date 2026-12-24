/* =========================================================
   Schnell Deutsch – core: state, helpers, speech, grading, XP
   Plain JavaScript, no build step. Everything is shared
   through the global object window.DL.
   ========================================================= */
(function () {
  'use strict';
  const DL = window.DL = {};

  DL.TOPICS = window.TOPICS || [];
  DL.VOCAB = window.VOCAB || [];
  DL.STORIES = window.STORIES || [];
  DL.EXAMS = window.EXAMS || {};

  /* B1 and B2 are Pro levels: all their content and pages need a (free) account.
     A2 mock exams are Pro too (js/pro.js). */
  DL.PRO_LEVELS = ['B1', 'B2'];
  DL.isProLevel = lvl => DL.PRO_LEVELS.includes(lvl);
  /* js/pro.js replaces this: returns true (and shows the sign-in or loading page)
     when a page of a Pro level is opened without the Pro content */
  DL.proLevelGate = () => false;

  DL.LEVELS = [
    { id: 'A1', name: 'A1 · Anfänger', en: 'Beginner', color: '#1f9d55' },
    { id: 'A2', name: 'A2 · Grundlagen', en: 'Elementary', color: '#3d68a8' },
    { id: 'B1', name: 'B1 · Mittelstufe', en: 'Intermediate', color: '#e08a00' },
    { id: 'B2', name: 'B2 · Gute Mittelstufe', en: 'Upper intermediate', color: '#c92a2a' }
  ];
  DL.levelColor = id => (DL.LEVELS.find(L => L.id === id) || {}).color || '';
  DL.DIFFS = [
    { d: 1, key: 'easy', de: 'Leicht', en: 'Easy', icon: 'level-1', xp: 5 },
    { d: 2, key: 'medium', de: 'Mittel', en: 'Medium', icon: 'level-2', xp: 10 },
    { d: 3, key: 'hard', de: 'Schwer', en: 'Hard', icon: 'level-3', xp: 15 }
  ];
  DL.MASTERED_AT = 80;

  /* ---------------- DOM helpers ---------------- */
  DL.$ = (s, r = document) => r.querySelector(s);
  DL.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  DL.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  DL.h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  DL.button = (label, cls, onClick) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn ' + (cls || '');
    b.innerHTML = label;
    if (onClick) b.onclick = onClick;
    return b;
  };
  DL.linkBtn = (label, href, cls) => {
    const a = document.createElement('a');
    a.className = 'btn ' + (cls || '');
    a.href = href;
    a.innerHTML = label;
    return a;
  };
  DL.shuffle = a => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  DL.pick = (a, n) => DL.shuffle(a).slice(0, n);
  DL.flash = (node, cls) => { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); };
  DL.fmtGap = s => DL.esc(s).replace(/___/g, '<span class="gap">___</span>');
  DL.stripHints = s => String(s).replace(/\s*\([^)]*\)/g, '').trim();
  DL.pctOf = (a, b) => b ? Math.round(a / b * 100) : 0;

  /* Normalise an answer for comparison: case, ß/ss, umlaut spellings,
     punctuation and spaces do not matter. */
  DL.norm = s => String(s == null ? '' : s).toLowerCase()
    .replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
    .replace(/[’‘`´]/g, "'").replace(/[.,!?;:„“"«»–-]/g, ' ')
    .replace(/\s+/g, ' ').trim();
  DL.words = s => DL.norm(s).split(' ').filter(Boolean);

  /* timers that are cleared on every page change */
  let timers = [];
  DL.later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
  DL.every = (fn, ms) => { const id = setInterval(fn, ms); timers.push(id); return id; };
  DL.clearTimers = () => { timers.forEach(id => { clearTimeout(id); clearInterval(id); }); timers = []; };
  /* page cleanup hooks (stop recordings, audio …) */
  let cleanups = [];
  DL.onLeave = fn => cleanups.push(fn);
  DL.runCleanups = () => { cleanups.forEach(fn => { try { fn(); } catch (e) { /* ignore */ } }); cleanups = []; };
  /* one global key handler per page */
  DL.keyHandler = null;

  DL.today = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  DL.addDays = (iso, n) => {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d + n);
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  };

  /* ---------------- storage ---------------- */
  const KEY = 'deutschLernen.v2';
  const OLD_KEY = 'deutschLernen.progress.v1';
  function freshState() {
    return {
      topics: {}, stories: {}, exams: {}, boss: {}, listen: {}, speak: {},
      srs: {}, mistakes: [], xp: 0, parts: {}, act: {}, plan: null, days: {}, streak: { n: 0, last: null, best: 0 },
      settings: { rate: 0.9, goal: 60, level: 'A1' }
    };
  }
  function load() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* ignore */ }
    if (!s || typeof s !== 'object') {
      s = freshState();
      // carry over game scores from the first version of the app
      try {
        const old = JSON.parse(localStorage.getItem(OLD_KEY));
        if (old && old.topics) {
          Object.keys(old.topics).forEach(id => {
            if (old.topics[id].game != null) s.topics[id] = { game: old.topics[id].game };
          });
        }
      } catch (e) { /* ignore */ }
    }
    const f = freshState();
    Object.keys(f).forEach(k => { if (s[k] == null) s[k] = f[k]; });
    s.settings = Object.assign(f.settings, s.settings);
    return clean(s, freshState());
  }
  /* Saved progress can come from an imported backup file, so values that are shown on the page
     are checked here: a manipulated file must not be able to inject HTML or script. */
  function clean(s, f) {
    const lv = x => DL.LEVELS.some(L => L.id === x);
    const day = x => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x);
    const num = (x, d) => Number.isFinite(+x) && +x > 0 ? +x : d;
    Object.keys(f).forEach(k => {
      if (Array.isArray(f[k]) !== Array.isArray(s[k]) || (f[k] && typeof f[k] === 'object' && typeof s[k] !== 'object')) s[k] = f[k];
    });
    if (!lv(s.settings.level)) s.settings.level = f.settings.level;
    s.settings.goal = num(s.settings.goal, f.settings.goal);
    s.settings.rate = num(s.settings.rate, f.settings.rate);
    s.xp = num(s.xp, 0);
    const P = s.plan;
    if (P != null && typeof P !== 'object') s.plan = null;
    else if (P) {
      if (!lv(P.level)) P.level = s.settings.level;
      if (P.since != null && !day(P.since)) P.since = DL.today ? DL.today() : '';
      delete P.date; // exam date and daily minutes are no longer used
      delete P.mins;
    }
    return s;
  }
  DL.state = load();
  DL.save = () => { try { localStorage.setItem(KEY, JSON.stringify(DL.state)); } catch (e) { /* ignore */ } };
  DL.resetAll = () => { DL.state = freshState(); DL.save(); };

  /* store a best score; returns {best, prev} */
  DL.recordBest = (bucket, id, key, pct) => {
    const B = DL.state[bucket];
    let prev;
    if (key == null) {
      prev = B[id];
      if (prev == null || pct > prev) B[id] = pct;
    } else {
      const o = B[id] = B[id] || {};
      prev = o[key];
      if (prev == null || pct > prev) o[key] = pct;
    }
    DL.state.act[bucket] = DL.today(); // what was practised today (for the daily plan)
    DL.save();
    if (DL.onProgress) DL.onProgress();
    return { best: prev == null || pct > prev, prev };
  };

  /* ---------------- XP, streak, daily goal ---------------- */
  DL.addXP = n => {
    if (!n) return;
    const s = DL.state, t = DL.today();
    s.xp += n;
    s.days[t] = (s.days[t] || 0) + n;
    if (s.streak.last !== t) {
      s.streak.n = s.streak.last === DL.addDays(t, -1) ? s.streak.n + 1 : 1;
      s.streak.last = t;
      s.streak.best = Math.max(s.streak.best || 0, s.streak.n);
    }
    // keep the day log small
    const keys = Object.keys(s.days).sort();
    while (keys.length > 120) delete s.days[keys.shift()];
    DL.save();
    DL.xpToast(n);
    if (DL.onProgress) DL.onProgress();
  };
  DL.todayXP = () => DL.state.days[DL.today()] || 0;
  DL.currentStreak = () => {
    const s = DL.state.streak, t = DL.today();
    return s.last === t || s.last === DL.addDays(t, -1) ? s.n : 0;
  };
  /* player level from total XP: every level needs a bit more */
  DL.playerLevel = () => {
    let xp = DL.state.xp, lvl = 1, need = 100;
    while (xp >= need) { xp -= need; lvl++; need = Math.round(need * 1.15); }
    return { lvl, into: xp, need };
  };
  let toastBox = null, toastSum = 0, toastTimer = null;
  DL.xpToast = n => {
    if (!toastBox) { toastBox = DL.h('<div class="xp-toast"></div>'); document.body.appendChild(toastBox); }
    toastSum += n;
    toastBox.textContent = '+' + toastSum + ' XP';
    DL.flash(toastBox, 'show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastSum = 0; toastBox.classList.remove('show'); }, 1400);
  };

  /* ---------------- mistake notebook ---------------- */
  // An item reference is a small object that lets us find the item again.
  DL.logMistake = ref => {
    if (!ref) return;
    const k = JSON.stringify(ref);
    const m = DL.state.mistakes.filter(x => JSON.stringify(x) !== k);
    m.unshift(ref);
    DL.state.mistakes = m.slice(0, 150);
    DL.save();
  };
  DL.clearMistake = ref => {
    if (!ref) return;
    const k = JSON.stringify(ref);
    const before = DL.state.mistakes.length;
    DL.state.mistakes = DL.state.mistakes.filter(x => JSON.stringify(x) !== k);
    if (before !== DL.state.mistakes.length) DL.save();
  };

  /* ---------------- speech output ---------------- */
  let voices = [];
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    voices = speechSynthesis.getVoices().filter(v => /^de(-|_|$)/i.test(v.lang));
    // prefer natural / online voices first
    voices.sort((a, b) => (/natural|online|neural/i.test(b.name) ? 1 : 0) - (/natural|online|neural/i.test(a.name) ? 1 : 0));
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }
  DL.hasSpeech = () => 'speechSynthesis' in window;
  DL.germanVoices = () => voices;
  DL.stopSpeech = () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); };
  /* speaker profiles used in dialogues: different voice and pitch */
  const SPEAKERS = {
    N: { v: 0, pitch: 1, rate: 1 },     // narrator / announcer
    F: { v: 1, pitch: 1.2, rate: 1 },   // woman
    M: { v: 2, pitch: 0.8, rate: 0.97 },// man
    K: { v: 1, pitch: 1.45, rate: 1.05 } // child
  };
  function makeUtterance(text, o) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    const sp = SPEAKERS[o.who || 'N'] || SPEAKERS.N;
    u.rate = (o.rate || DL.state.settings.rate || 0.9) * sp.rate;
    u.pitch = sp.pitch;
    if (voices.length) {
      // pick a different voice for different speakers when several exist
      let v = voices[0];
      if (voices.length > 1 && o.who && o.who !== 'N') {
        const wantFemale = o.who === 'F' || o.who === 'K';
        const f = voices.find(x => /female|frau|katja|hedda|amala|seraphina|marlene|vicki|petra|anna/i.test(x.name));
        const m = voices.find(x => /male|mann|conrad|stefan|killian|florian|hans|markus|yannick/i.test(x.name) && !/female/i.test(x.name));
        v = wantFemale ? (f || voices[1]) : (m || voices[Math.min(sp.v, voices.length - 1)]);
      }
      u.voice = v;
    }
    return u;
  }
  DL.speak = (text, o = {}) => {
    if (!DL.hasSpeech() || !text) { if (o.onend) o.onend(); return; }
    if (!o.queue) speechSynthesis.cancel();
    const u = makeUtterance(text, o);
    if (o.onend) u.onend = o.onend;
    if (o.onstart) u.onstart = o.onstart;
    u.onerror = () => { if (o.onend) o.onend(); };
    speechSynthesis.speak(u);
  };
  /* play a list of lines [{who, t}] one after another */
  DL.speakLines = (lines, o = {}) => {
    DL.stopSpeech();
    let i = 0, stopped = false;
    function next() {
      if (stopped) return;
      if (i >= lines.length) { if (o.onDone) o.onDone(); return; }
      const L = lines[i];
      if (o.onLine) o.onLine(i, L);
      DL.speak(L.t, { who: L.who, rate: o.rate, queue: true, onend: () => { i++; setTimeout(next, o.gap == null ? 350 : o.gap); } });
    }
    next();
    return { stop() { stopped = true; DL.stopSpeech(); } };
  };
  DL.speakBtn = (text, title) => {
    const b = DL.h(`<button class="speak" type="button" title="${DL.esc(title || 'Listen')}">${DL.icon('volume-2')}</button>`);
    b.onclick = e => { e.stopPropagation(); DL.speak(text); };
    return b;
  };

  /* ---------------- speech input (where the browser supports it) ---------------- */
  DL.hasRecognition = () => !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  DL.listen = (onResult, onError) => {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) { if (onError) onError('unsupported'); return null; }
    const r = new R();
    r.lang = 'de-DE';
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.onresult = e => {
      const alts = Array.from(e.results[0]).map(a => a.transcript);
      onResult(alts);
    };
    r.onerror = e => { if (onError) onError(e.error || 'error'); };
    try { r.start(); } catch (e) { if (onError) onError('error'); return null; }
    DL.onLeave(() => { try { r.abort(); } catch (e) { /* ignore */ } });
    return r;
  };
  /* compare spoken text with target, word by word: returns {pct, html} */
  DL.compareWords = (target, said) => {
    const t = target.split(/\s+/).filter(Boolean);
    const s = DL.words(said);
    let hits = 0;
    const used = new Array(s.length).fill(false);
    const html = t.map(w => {
      const n = DL.norm(w);
      if (!n) return DL.esc(w);
      const k = s.findIndex((x, i) => !used[i] && x === n);
      if (k >= 0) { used[k] = true; hits++; return `<span class="w-ok">${DL.esc(w)}</span>`; }
      return `<span class="w-bad">${DL.esc(w)}</span>`;
    }).join(' ');
    const total = t.filter(w => DL.norm(w)).length;
    return { pct: DL.pctOf(hits, total), html };
  };

  /* ---------------- audio recording (self-check) ---------------- */
  DL.recorder = () => {
    let rec = null, chunks = [], stream = null;
    return {
      supported: !!(navigator.mediaDevices && window.MediaRecorder),
      async start() {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        rec = new MediaRecorder(stream);
        chunks = [];
        rec.ondataavailable = e => chunks.push(e.data);
        rec.start();
        DL.onLeave(() => this.kill());
      },
      stop() {
        return new Promise(res => {
          if (!rec) return res(null);
          rec.onstop = () => {
            const url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
            this.kill();
            res(url);
          };
          rec.stop();
        });
      },
      kill() {
        if (stream) stream.getTracks().forEach(t => t.stop());
        stream = null;
      }
    };
  };

  /* ---------------- grading ---------------- */
  DL.GRADES = [
    { min: 92, n: 1, t: 'sehr gut', en: 'excellent', msg: 'Ausgezeichnet! Outstanding work.' },
    { min: 81, n: 2, t: 'gut', en: 'good', msg: 'Sehr schön! Just a few slips.' },
    { min: 67, n: 3, t: 'befriedigend', en: 'satisfactory', msg: 'Gut gemacht! Review the tricky points and try again.' },
    { min: 50, n: 4, t: 'ausreichend', en: 'sufficient', msg: 'Have another look at the explanations.' },
    { min: 30, n: 5, t: 'mangelhaft', en: 'poor', msg: 'Keep going! Re-read the rules, then retry.' },
    { min: 0, n: 6, t: 'ungenügend', en: 'insufficient', msg: 'Don\'t give up. Start with the easy level.' }
  ];
  DL.gradeOf = p => {
    if (p == null) return null;
    const g = DL.GRADES.find(x => p >= x.min);
    return Object.assign({ c: 'g' + g.n }, g);
  };
  DL.gradeBadge = (p, size) => {
    const g = DL.gradeOf(p);
    const cls = 'grade' + (size ? ' ' + size : '');
    if (!g) return `<span class="${cls} none" title="Not started">–</span>`;
    return `<span class="${cls} ${g.c}" title="Note ${g.n} – ${g.t} (${p}%)">${g.n}</span>`;
  };
  DL.resultHTML = (pct, info, detail) => {
    const g = DL.gradeOf(pct);
    let best = '';
    if (info && info.prev != null) {
      best = info.best && pct > info.prev
        ? `<div class="newbest">${DL.icon('trophy')} New personal best! (before: ${info.prev}%)</div>`
        : `<div class="muted">Your best score: ${Math.max(info.prev, pct)}%</div>`;
    }
    return `<div class="result ${g.c}">
      <div class="result-grade"><span>Note</span>${g.n}</div>
      <div class="result-body">
        <div class="result-pct">${pct}% <small>${g.t} · ${g.en}</small></div>
        <div class="result-msg">${g.msg}</div>
        ${detail ? `<div class="muted">${detail}</div>` : ''}
        ${best}
      </div></div>`;
  };

  /* ---------------- topic scores ---------------- */
  DL.findTopic = id => DL.TOPICS.find(t => t.id === id);
  DL.topicParts = t => {
    if (t._parts) return t._parts.slice(); // Pro catalog entry: content not loaded (see below)
    const parts = ['d1', 'd2', 'd3'].filter((k, i) => (t[DL.DIFFS[i].key] || []).length);
    if (t.game) parts.push('game');
    return parts;
  };
  DL.topicScore = id => {
    const t = DL.findTopic(id), p = DL.state.topics[id];
    if (!t || !p) return null;
    const parts = DL.topicParts(t);
    if (!parts.some(k => p[k] != null)) return null;
    return Math.round(parts.reduce((a, k) => a + (p[k] || 0), 0) / parts.length);
  };
  DL.isMastered = id => {
    const t = DL.findTopic(id), p = DL.state.topics[id];
    return !!(t && p) && DL.topicParts(t).every(k => (p[k] || 0) >= DL.MASTERED_AT);
  };
  DL.levelScore = lvl => {
    const ts = DL.TOPICS.filter(t => !lvl || t.level === lvl);
    if (!ts.length) return 0;
    return Math.round(ts.reduce((a, t) => a + (DL.topicScore(t.id) || 0), 0) / ts.length);
  };

  /* Turn a topic's raw exercise items into session items.
     Item formats (see js/data/a1.js):
       mcq:   { q, o: [correct, wrong, …], e }
       fill:  { q: "… ___ …", a: [gap1, gap2 …], e }   (a gap answer may be an array of alternatives)
       order: { order: "Correct sentence.", en, alt: [other accepted orders] }   */
  DL.itemsOf = (t, d) => {
    const key = DL.DIFFS[d - 1].key;
    return (t[key] || []).map((it, i) => Object.assign({}, it, { d, _topic: t, _ref: { t: t.id, d, i } }));
  };
  DL.itemByRef = ref => {
    const t = DL.findTopic(ref.t);
    if (!t) return null;
    const it = (t[DL.DIFFS[ref.d - 1].key] || [])[ref.i];
    return it ? Object.assign({}, it, { d: ref.d, _topic: t, _ref: ref }) : null;
  };

  /* ---------------- Pro content ----------------
     The site only ships a catalog of the Pro topics and exams (js/data/pro_catalog.js:
     marked _pro, no exercises or answers). After sign-in, js/pro.js loads the content
     from Firestore and applyProContent fills the catalog entries in place, so every list
     and reference keeps working. resetProContent puts the catalog back (sign-out).
     Only entries that are in the catalog can be filled: loaded data cannot add or
     replace anything else. */
  const proStubs = { topics: {}, exams: {}, decks: {}, stories: {} };
  const deckKey = d => d.level + '|' + d.theme;
  DL.TOPICS.forEach(t => { if (t._pro) proStubs.topics[t.id] = JSON.stringify(t); });
  DL.VOCAB.forEach(d => { if (d._pro) proStubs.decks[deckKey(d)] = JSON.stringify(d); });
  DL.STORIES.forEach(s => { if (s._pro) proStubs.stories[s.id] = JSON.stringify(s); });
  Object.keys(DL.EXAMS).forEach(k => { if (DL.EXAMS[k]._pro) proStubs.exams[k] = JSON.stringify(DL.EXAMS[k]); });
  const fill = (obj, src) => { Object.keys(obj).forEach(k => delete obj[k]); Object.assign(obj, src); };
  let proExplain = [];
  DL.applyProContent = list => {
    const X = window.EXPLAIN = window.EXPLAIN || {};
    list.forEach(d => {
      (d.topics || []).forEach(t => { const s = DL.findTopic(t.id); if (s && proStubs.topics[t.id]) fill(s, t); });
      Object.keys(d.exams || {}).forEach(k => { if (proStubs.exams[k]) fill(DL.EXAMS[k], d.exams[k]); });
      Object.keys(d.explain || {}).forEach(k => { if (proStubs.topics[k]) { X[k] = d.explain[k]; proExplain.push(k); } });
      (d.vocab || []).forEach(v => { const s = DL.VOCAB.find(x => x._pro && deckKey(x) === deckKey(v)); if (s) fill(s, v); });
      (d.stories || []).forEach(v => { const s = DL.STORIES.find(x => x.id === v.id); if (s && proStubs.stories[v.id]) fill(s, v); });
    });
    DL._words = null; // word list cache (features.js)
  };
  DL.resetProContent = () => {
    DL.TOPICS.forEach(t => { if (proStubs.topics[t.id]) fill(t, JSON.parse(proStubs.topics[t.id])); });
    Object.keys(proStubs.exams).forEach(k => fill(DL.EXAMS[k], JSON.parse(proStubs.exams[k])));
    DL.VOCAB.forEach(d => { const k = deckKey(d); if (proStubs.decks[k]) fill(d, JSON.parse(proStubs.decks[k])); });
    DL.STORIES.forEach(s => { if (proStubs.stories[s.id]) fill(s, JSON.parse(proStubs.stories[s.id])); });
    proExplain.forEach(k => { delete window.EXPLAIN[k]; });
    proExplain = [];
    DL._words = null;
  };

  /* ---------------- confetti ---------------- */
  DL.confetti = () => {
    const colors = ['#000000', '#dd0000', '#ffce00', '#2b6cb0', '#38a169'];
    const wrap = DL.h('<div class="confetti"></div>');
    for (let k = 0; k < 80; k++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[k % colors.length];
      p.style.animationDelay = Math.random() * 0.6 + 's';
      p.style.animationDuration = 1.8 + Math.random() * 1.4 + 's';
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 3800);
  };

  /* ---------------- illustrated scenes (emoji art) ----------------
     scene: { bg: 'day'|'evening'|'night'|'indoor'|'city'|'nature'|'snow'|'beach'|'cafe'|'office',
              items: [ [emoji, x%, y%, sizeRem, extraClass?], … ], caption } */
  DL.sceneHTML = (sc, cls) => {
    if (!sc) return '';
    const items = (sc.items || []).map(([e, x, y, s, c]) =>
      `<span class="sc-i ${c || ''}" style="left:${x}%;top:${y}%;font-size:${s || 2.6}rem">${e}</span>`).join('');
    return `<div class="scene bg-${sc.bg || 'day'} ${cls || ''}" role="img" aria-label="${DL.esc(sc.caption || 'illustration')}">
      <div class="sc-ground"></div>${items}${sc.caption ? `<div class="sc-cap">${DL.esc(sc.caption)}</div>` : ''}</div>`;
  };
})();
