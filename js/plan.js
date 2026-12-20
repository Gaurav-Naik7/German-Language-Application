/* =========================================================
   Deutsch Unlocked – exam plan: goal & exam date, readiness per skill,
   today's plan, home page, exam strategies and phrase toolkit
   State: DL.state.plan = { level, date ('YYYY-MM-DD' | ''), mins, since }
   ========================================================= */
(function () {
  'use strict';
  const DL = window.DL;
  const { $, $$, esc } = DL;

  const MINS = [[15, 60], [30, 100], [45, 150], [60, 250]]; // minutes a day → daily XP goal

  const daysLeft = date => date ? Math.round((Date.parse(date) - Date.parse(DL.today())) / 864e5) : null;
  const fmtDate = d => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  DL.planLevel = () => (DL.state.plan && DL.state.plan.level) || DL.state.settings.level || 'A1';
  DL.planDaysLeft = () => DL.state.plan ? daysLeft(DL.state.plan.date) : null;

  /* the study phase follows the time left until the exam */
  function phase(d) {
    if (d == null) return { id: 'open', t: 'Steady progress', tip: 'Build your grammar and vocabulary step by step, and try a mock exam to see where you stand.' };
    if (d < 0) return { id: 'done', t: 'Exam date passed', tip: 'Hope it went well! Set your next goal to keep going.' };
    if (d === 0) return { id: 'day', t: 'Exam day', tip: 'Viel Erfolg!' };
    if (d <= 14) return { id: 'final', t: 'Final sprint', tip: 'Full mock modules under exam conditions, review mistakes, learn the phrase toolkit by heart.' };
    if (d <= 56) return { id: 'technique', t: 'Exam technique', tip: 'Train single exam parts every day, focus on your weakest skill, keep grammar and vocabulary going.' };
    return { id: 'foundation', t: 'Foundation', tip: 'Grammar and vocabulary of your level first, with one exam part a few times a week.' };
  }

  /* ---------------- readiness ---------------- */
  DL.readiness = lvl => {
    const skills = DL.EXAM_MODS.map(m => {
      const mock = DL.examModBest(lvl, m.id), part = DL.examPartAvg(lvl, m.id);
      return { m, v: mock != null ? mock : part, src: mock != null ? 'mock exam' : part != null ? 'part training' : null };
    });
    const grammar = DL.levelScore(lvl);
    const vocab = DL.pctOf(DL.learnedCount(lvl), DL.wordCount(lvl));
    const base = Math.round(0.6 * grammar + 0.4 * vocab);
    const measured = skills.filter(s => s.v != null);
    const overall = Math.round(0.75 * skills.reduce((a, s) => a + (s.v || 0), 0) / skills.length + 0.25 * base);
    const weakest = measured.length ? measured.slice().sort((a, b) => a.v - b.v)[0] : null;
    const untested = skills.find(s => s.v == null);
    return { skills, grammar, vocab, base, overall, measured: measured.length, weakest, untested };
  };

  /* the next exam part to train for a module: never-trained first, then the lowest score */
  function nextPart(lvl, modId) {
    let best = null;
    DL.examSets(lvl).forEach(k => {
      const mod = DL.EXAMS[k].modules[modId];
      if (!mod) return;
      mod.parts.forEach((p, i) => {
        const v = (DL.state.parts[k] || {})[modId + '.' + (i + 1)];
        const score = v == null ? -1 : v;
        if (!best || score < best.score) best = { k, i, p, score };
      });
    });
    return best;
  }

  /* ---------------- today's plan ---------------- */
  DL.todayPlan = () => {
    const plan = DL.state.plan || {};
    const lvl = DL.planLevel(), t = DL.today(), act = DL.state.act || {};
    const ph = phase(daysLeft(plan.date));
    const R = DL.readiness(lvl);
    const tasks = [];
    // 1. vocabulary (spaced repetition)
    const due = DL.dueWords().length;
    if (due) tasks.push({ icon: '🃏', t: `Review ${due} due flashcard${due === 1 ? '' : 's'}`, s: 'spaced repetition · ~5 min', href: '#/vocab', done: false });
    else tasks.push({ icon: '🃏', t: act.vocab === t ? 'Flashcards done' : `Learn new ${lvl} words`, s: 'vocabulary · ~5 min', href: '#/vocab/' + lvl, done: act.vocab === t });
    // 2. grammar (foundation) or mixed review (later phases)
    const topic = DL.TOPICS.find(x => x.level === lvl && !DL.isMastered(x.id));
    if (topic && (ph.id === 'foundation' || ph.id === 'open' || R.grammar < 60))
      tasks.push({ icon: '📚', t: 'Grammar: ' + topic.title, s: 'learn + exercises · ~10 min', href: '#/topic/' + topic.id, done: act.topics === t });
    else tasks.push({ icon: '⚡', t: 'Daily Mix', s: 'mixed review of grammar & words · ~5 min', href: '#/daily', done: DL.state.lastDaily === t });
    // 3. the exam task
    const first = DL.examSets(lvl)[0];
    if (first) {
      if (!R.measured) {
        tasks.push({ icon: '🎯', t: 'Diagnostic: Lesen of ' + DL.examLabel(first), s: 'find your starting point · ~' + DL.EXAMS[first].modules.lesen.time + ' min', href: `#/exam/${first}/lesen`, done: act.exam === t });
      } else if (ph.id === 'final') {
        const skill = R.untested || R.weakest;
        const key = DL.examSets(lvl).find(k => (DL.state.exams[k] || {})[skill.m.id] == null) || DL.examSets(lvl).slice(-1)[0];
        tasks.push({ icon: '⏱️', t: `Timed mock: ${skill.m.de} (${DL.examLabel(key)})`, s: 'under exam conditions · ' + DL.EXAMS[key].modules[skill.m.id].time + ' min', href: `#/exam/${key}/${skill.m.id}`, done: act.exam === t });
      } else {
        const skill = R.untested || R.weakest;
        const np = nextPart(lvl, skill.m.id);
        if (np) tasks.push({ icon: '🎯', t: `${skill.m.de}: ${(np.p.title || 'Teil ' + (np.i + 1)).replace(/\s*·\s*/, ' – ')}`, s: `${R.untested ? 'not trained yet' : 'your weakest skill'} · ~${DL.partMinutes(DL.EXAMS[np.k].modules[skill.m.id], np.i)} min`, href: `#/exam/${np.k}/${skill.m.id}/${np.i + 1}`, done: act.exam === t });
      }
    }
    // 4. listening or speaking routine (the skills apps rarely train for exams)
    const weakOral = R.skills.filter(s => s.m.id === 'hoeren' || s.m.id === 'sprechen').sort((a, b) => (a.v || 0) - (b.v || 0))[0];
    if (weakOral.m.id === 'hoeren') tasks.push({ icon: '🎧', t: 'Listening: dictation & numbers', s: 'train your ear · ~5 min', href: '#/listen/' + lvl, done: act.listen === t });
    else tasks.push({ icon: '🎤', t: 'Speaking: shadowing & questions', s: 'speak out loud · ~5 min', href: '#/speak/' + lvl, done: act.speak === t });
    return { tasks, phase: ph, R };
  };

  /* ---------------- set / change / remove the exam goal ---------------- */
  function planForm(isNew, preLvl) {
    const P = DL.state.plan || { level: DL.state.settings.level || 'A1', date: '', mins: 30 };
    const lvl = preLvl || P.level;
    return `<form class="plan-form" id="planForm">
      <div class="pf-step"><div class="pf-n">1</div><div class="pf-body"><h3>Which level?</h3>
        <div class="seg" id="lvlSeg">${DL.LEVELS.map(L => `<label><input type="radio" name="level" value="${L.id}" ${L.id === lvl ? 'checked' : ''}><span style="--lc:${L.color}">${L.id}<small>${L.en}</small></span></label>`).join('')}</div></div></div>
      <div class="pf-step"><div class="pf-n">2</div><div class="pf-body"><h3>Do you have an exam date?</h3>
        <div class="pf-row"><input type="date" name="date" value="${P.date || ''}" min="${DL.today()}"><span class="muted small">Optional. Leave empty if you are learning without an exam or have not booked one yet.</span></div></div></div>
      <div class="pf-step"><div class="pf-n">3</div><div class="pf-body"><h3>How much time per day?</h3>
        <div class="seg">${MINS.map(([m]) => `<label><input type="radio" name="mins" value="${m}" ${m === (P.mins || 30) ? 'checked' : ''}><span>${m}<small>min</small></span></label>`).join('')}</div></div></div>
      <div class="actions"><button class="btn primary big" type="submit">${isNew ? 'Create my plan' : 'Save plan'}</button>
        <a class="btn ghost" href="${isNew ? '#/' : '#/today'}">Cancel</a>
        ${isNew ? '' : '<button class="btn ghost danger" type="button" id="clearPlan">Remove goal</button>'}</div>
      ${isNew ? '' : '<p class="muted small">Removing the goal keeps all your scores and progress. You can set a new goal at any time.</p>'}
    </form>`;
  }
  function wirePlanForm() {
    const f = $('#planForm');
    f.onsubmit = e => {
      e.preventDefault();
      const mins = +f.mins.value || 30;
      DL.state.plan = { level: f.level.value, date: f.date.value || '', mins, since: (DL.state.plan && DL.state.plan.since) || DL.today() };
      DL.state.settings.level = f.level.value;
      DL.state.settings.goal = (MINS.find(x => x[0] === mins) || MINS[1])[1];
      DL.save();
      if (location.hash === '#/today') DL.route(); else location.hash = '#/today';
    };
    const clear = $('#clearPlan');
    if (clear) clear.onclick = () => {
      if (!confirm('Remove your exam goal? Your scores and progress stay.')) return;
      DL.state.plan = null;
      DL.save();
      location.hash = '#/';
    };
  }
  DL.showPlanEdit = preLvl => {
    const isNew = !DL.state.plan || DL.state.plan.skipped;
    $('#main').innerHTML = DL.pageHead('🎯', isNew ? 'Set your level and goal' : 'My goal',
      'Your level, your exam date if you have one, and how much time per day. Your daily plan adapts to it.', '',
      'Goal') + `<div class="card">${planForm(isNew, preLvl)}</div>`;
    wirePlanForm();
  };

  /* ---------------- overview: the universal start page ---------------- */
  const CAN = {
    A1: ['Introduce yourself and others', 'Ask and answer simple personal questions', 'Understand prices, times and short forms'],
    A2: ['Talk about your day, work and family', 'Handle shopping, appointments and directions', 'Write short messages and notes'],
    B1: ['Manage most situations at work and on the road', 'Describe experiences, plans and opinions', 'Write personal and formal e-mails'],
    B2: ['Follow complex texts and discussions', 'Speak fluently and spontaneously', 'Argue for and against a position in writing']
  };
  /* an example of the Today screen, drawn in HTML: shows the idea at a glance */
  const preview = () => `
    <div class="ov-preview" aria-hidden="true">
      <div class="pv-card">
        <div class="pv-top"><span class="pv-lvl">B1</span><span><b>42</b> days to go</span><span class="pv-tag">Example</span></div>
        <div class="pv-mid"><div class="ring pv-ring" style="--p:64"><span>64%</span></div>
          <div class="pv-bars">${[['📰 Lesen', 78], ['🎧 Hören', 66], ['✍️ Schreiben', 58], ['🗣️ Sprechen', 55]].map(([l, v]) =>
            `<div class="pv-bar"><span>${l}</span><i><b style="width:${v}%" class="${v >= 60 ? 'ok' : 'warn'}"></b></i></div>`).join('')}</div></div>
        <div class="pv-tasks">
          <div class="done"><s>✓</s>Review 12 flashcards</div>
          <div class="done"><s>✓</s>Grammar: Relative clauses</div>
          <div><s></s>Hören – Teil 3 · 12 min</div>
        </div>
      </div>
      <div class="pv-float f1">✔ Lesen passed · 78%</div>
      <div class="pv-float f2">🔥 7 days in a row</div>
    </div>`;
  DL.showStart = () => {
    const P = DL.state.plan && !DL.state.plan.skipped ? DL.state.plan : null;
    const main = $('#main');
    main.innerHTML = `
    <section class="ov-hero">
      <div class="ov-text">
        ${DL.isPro() ? `<p class="ov-welcome">👋 Welcome, <b>${esc(DL.proName())}</b> <span class="ov-welcome-s">· Pro sections unlocked</span></p>` : ''}
        <span class="ov-chip"><span class="flag"><i></i><i></i><i></i></span>German A1 – B2 · with exam preparation</span>
        <h1>Learn German step by step, <span class="ov-hl">and feel ready for any exam.</span></h1>
        <p class="ov-lead">Grammar that finally makes sense, words that stick, stories, listening and speaking. A little every day, in a clear plan. Have an exam coming up? Add the date and the plan prepares you for it.</p>
        <div class="ov-cta">${P
          ? `<a class="btn primary big" href="#/today">▶ Continue my ${P.level} plan</a><a class="btn big ghost" href="#/plan">Change goal</a>`
          : `<a class="btn primary big" href="#/plan">Start learning →</a><span class="ov-note">Choose your level · 30 seconds</span>`}</div>
      </div>
      ${preview()}
    </section>

    <div class="ov-sec-h"><h2>Everything you need to learn German</h2><p>And when an exam comes up, you are already prepared for it.</p></div>
    <section class="ov-feats">
      <a class="ov-go" href="#/grammar"><span class="ov-ico c4">📚</span><b>Grammar that makes sense</b><small>Clear rules, tables, audio examples, exercises in three levels and hints when you are stuck.</small></a>
      <a class="ov-go" href="#/vocab"><span class="ov-ico c1">🃏</span><b>Words that stick</b><small>Flashcards with spaced repetition, a word of the day and illustrated stories read aloud.</small></a>
      <a class="ov-go" href="#/stories"><span class="ov-ico c3">🎧</span><b>Listen and speak</b><small>Dictation, numbers and times, shadowing and question drills to train your ear and voice.</small></a>
      <a class="ov-go" href="#/prep/${DL.planLevel()}"><span class="ov-ico c2">🎓</span><b>Exam ready</b><small>Original mock exams A1–B2 in the real format, single exam parts and readiness per skill.</small></a>
    </section>

    <div class="ov-sec-h"><h2>Where are you heading?</h2><p>Pick your level. Each one has its grammar, words, stories and two full mock exams.</p></div>
    <div class="ov-path" aria-hidden="true">${DL.LEVELS.map(L => `<span class="ov-stop ${P && P.level === L.id ? 'on' : ''}" style="--lc:${L.color}">${L.id}</span>`).join('<i></i>')}</div>
    <section class="ov-levels">${DL.LEVELS.map(L => {
      const isGoal = P && P.level === L.id;
      const sets = DL.examSets(L.id);
      const nParts = sets.reduce((a, k) => a + Object.values(DL.EXAMS[k].modules).reduce((b, m) => b + m.parts.length, 0), 0);
      const R = DL.readiness(L.id);
      const started = R.measured || R.grammar || R.vocab;
      return `<div class="ov-lvl ${isGoal ? 'goal' : ''}" style="--lc:${L.color}">
        ${isGoal ? '<span class="ov-badge">Your goal</span>' : ''}
        <div class="ov-lvl-h"><span class="ov-lvl-id">${L.id}</span><span>${L.en}</span>${DL.proPill ? DL.proPill(DL.isProLevel(L.id)) : ''}</div>
        <div class="ov-can-h">You will be able to</div>
        <ul class="ov-can">${CAN[L.id].map(c => `<li>${c}</li>`).join('')}</ul>
        <div class="ov-stats"><span><b>${DL.TOPICS.filter(t => t.level === L.id).length}</b> topics</span><span><b>${DL.wordCount(L.id)}</b> words</span><span><b>${sets.length}</b> mock exams</span><span><b>${nParts}</b> exam parts</span></div>
        ${started ? `<div class="ov-prog"><span class="mini-bar"><span style="width:${R.overall}%;background:${L.color}"></span></span><small>${R.overall}% ready</small></div>` : ''}
        <div class="ov-lvl-a">${isGoal
          ? `<a class="btn primary" href="#/today">Open my plan</a><a class="ov-link" href="#/prep/${L.id}">Exam Center ›</a>`
          : `<a class="btn primary" href="#/plan/${L.id}">${P ? 'Switch to ' + L.id : 'Start ' + L.id}</a><a class="ov-link" href="#/prep/${L.id}">Look inside ›</a>`}</div>
      </div>`;
    }).join('')}</section>

    <section class="ov-steps">
      <a class="ov-go" href="#/plan"><span class="ov-ico c1">🎯</span><b>Choose your level</b><small>From your first words (A1) to confident German (B2). Add an exam date if you have one.</small></a>
      <a class="ov-go" href="#/challenges"><span class="ov-ico c2">🗓️</span><b>Learn a little every day</b><small>Short daily tasks: grammar, words, listening and speaking, aimed at your weak spots.</small></a>
      <a class="ov-go" href="#/progress"><span class="ov-ico c3">🏁</span><b>See how far you have come</b><small>Test yourself with full mock exams and single exam parts with real timing.</small></a>
    </section>

    <section class="ov-contact card" id="ovContact">
      <div class="oc-head">
        <span class="ov-ico c4">✉️</span>
        <div><h2>Questions, feedback or found a mistake?</h2>
          <p>Use this to send feedback, point out an error in the theory or in the app so it can be corrected, make a complaint, or ask for help if you are stuck.</p></div>
        <button type="button" class="btn primary" id="ocOpen" aria-expanded="false" aria-controls="ocForm">Write a message</button>
      </div>
      <form id="ocForm" class="oc-form" hidden novalidate>
        <label>Your email <small class="muted">(so we can reply)</small>
          <input id="ocEmail" type="email" autocomplete="email" maxlength="200" required placeholder="you@example.com"></label>
        <label>Your message
          <textarea id="ocMsg" rows="6" maxlength="5000" required placeholder="Describe your feedback, the mistake you found (which page or exercise), or what you need help with."></textarea></label>
        <input type="checkbox" name="botcheck" id="ocBot" class="oc-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="oc-status" id="ocStatus" role="status" aria-live="polite"></p>
        <div class="oc-actions"><button type="submit" class="btn primary" id="ocSend">Send message</button>
          <button type="button" class="btn" id="ocCancel">Cancel</button></div>
      </form>
    </section>

    <section class="ov-close">
      <div><h2>Every day of practice counts.</h2><p>Start with 15 minutes today. Your future self will thank you. Viel Erfolg! 🍀</p></div>
      ${P ? `<a class="btn primary big" href="#/today">▶ Continue my plan</a>` : `<a class="btn primary big" href="#/plan">Start learning →</a>`}
    </section>`;
    wireContact();
  };

  /* ---------------- contact form (overview) ----------------
     Messages go through Web3Forms, which forwards them by email. The page only holds the
     access key (from the WEB3FORMS_KEY secret, see index.html); the inbox address stays private. */
  const contactKey = () => {
    const m = document.querySelector('meta[name="contact-key"]');
    const k = m ? m.content.trim() : '';
    return k && !k.startsWith('__') ? k : '';
  };
  function wireContact() {
    const form = $('#ocForm'), open = $('#ocOpen');
    if (!form || !open) return;
    const status = (t, cls) => { const s = $('#ocStatus'); s.textContent = t; s.className = 'oc-status' + (cls ? ' ' + cls : ''); };
    const toggle = on => {
      form.hidden = !on;
      open.hidden = on;
      open.setAttribute('aria-expanded', String(on));
      if (on) { status(''); $('#ocEmail').focus(); }
    };
    open.onclick = () => toggle(true);
    $('#ocCancel').onclick = () => toggle(false);
    form.onsubmit = async e => {
      e.preventDefault();
      const email = $('#ocEmail').value.trim(), message = $('#ocMsg').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return status('Please enter a valid email address.', 'err');
      if (message.length < 10) return status('Please write a few more words so the message is clear.', 'err');
      const key = contactKey();
      if (!key) return status('Sending messages is not available right now. Please try again later.', 'err');
      const btn = $('#ocSend');
      btn.disabled = true;
      status('Sending…');
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 15000);
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST', signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: key,
            subject: 'Deutsch Unlocked: new message',
            from_name: 'Deutsch Unlocked contact form',
            email, message,
            page: location.href,
            botcheck: $('#ocBot').checked
          })
        });
        clearTimeout(t);
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) throw new Error(data.message || 'HTTP ' + res.status);
        form.reset();
        status('Thank you! Your message has been sent.', 'ok');
      } catch (err) {
        status('Your message could not be sent. Please check your connection and try again.', 'err');
      } finally {
        btn.disabled = false;
      }
    };
  }

  /* ---------------- home ---------------- */
  const ringStyle = v => `--p:${v}`;
  DL.showHome = () => {
    const main = $('#main');
    if (!DL.state.plan || DL.state.plan.skipped) return DL.showStart();
    if (DL.proLevelGate(DL.planLevel(), DL.showHome)) return;
    const P = DL.state.plan, lvl = DL.planLevel(), Lv = DL.LEVELS.find(L => L.id === lvl);
    const d = daysLeft(P.date);
    const { tasks, phase: ph, R } = DL.todayPlan();
    const next = tasks.find(t => !t.done);
    const doneN = tasks.filter(t => t.done).length;
    const bar = (label, v, sub, href) => `<a class="rd-row" href="${href}"><span class="rd-l">${label}</span>
      <span class="rd-bar"><span class="rd-fill ${v == null ? '' : v >= 60 ? 'ok' : 'warn'}" style="width:${v || 0}%"></span><i class="rd-pass" title="pass line 60%"></i></span>
      <span class="rd-v">${v == null ? '–' : v + '%'}</span><span class="rd-s muted">${sub}</span></a>`;
    main.innerHTML = `
    <section class="hero2" style="--lc:${Lv.color}">
      <div class="h2-main">
        <div class="eyebrow">🎯 Your goal · <a href="#/plan">edit</a></div>
        <h1>Goal: German ${lvl}</h1><div class="h2-sub">${P.date ? `Preparing for the Goethe-Zertifikat ${lvl}` : `Learning German at level ${lvl}`}</div>
        <div class="countdown">${d == null ? '<span>Learning at your own pace · <a href="#/plan">add an exam date</a></span>'
          : d < 0 ? `<span>exam was on ${fmtDate(P.date)} · <a href="#/plan">new goal</a></span>`
          : `<span class="cd-n">${d}</span><span>day${d === 1 ? '' : 's'} to go · ${fmtDate(P.date)}</span>`}</div>
        <div class="phase"><b>${ph.t}.</b> ${ph.tip}</div>
        <div class="hero-actions">${next ? `<a class="btn primary big" href="${next.href}">▶ ${esc(next.t)}</a>` : '<a class="btn primary big" href="#/prep/' + lvl + '">🎓 Open the Exam Center</a>'}
          <a class="btn big hero-2" href="#/plan">🎯 Change goal</a><a class="btn big hero-2" href="#/">🧭 Overview</a></div>
      </div>
      <div class="h2-ring"><div class="ring big" style="${ringStyle(R.overall)}"><span>${R.overall}%<small>readiness</small></span></div>
        <div class="muted-l">${R.measured < 4 ? `${R.measured} of 4 skills measured` : R.overall >= 60 ? 'on pass level' : 'below pass level'}</div></div>
    </section>

    <div class="home-grid">
      <section class="panel">
        <div class="panel-h"><h2>Today's plan</h2><span class="muted small">${doneN} / ${tasks.length} done · ~${P.mins || 30} min</span></div>
        <ol class="tasks">${tasks.map(t => `<li><a class="task ${t.done ? 'done' : ''}" href="${t.href}"><span class="tk-check">${t.done ? '✓' : ''}</span><span class="tk-ico">${t.icon}</span>
          <span class="tk-t"><b>${esc(t.t)}</b><small>${t.s}</small></span><span class="go">›</span></a></li>`).join('')}</ol>
        ${doneN === tasks.length ? '<p class="ok-note">🎉 All done for today. Bis morgen!</p>' : ''}
      </section>
      <section class="panel">
        <div class="panel-h"><h2>Exam readiness ${lvl}</h2><a class="small" href="#/prep/${lvl}">Exam Center ›</a></div>
        <div class="rd-list">${R.skills.map(s => bar(`${s.m.icon} ${s.m.de}`, s.v, s.src || 'not measured', s.v == null ? (DL.examSets(lvl)[0] ? `#/exam/${DL.examSets(lvl)[0]}/${s.m.id}` : '#/prep/' + lvl) : '#/prep/' + lvl)).join('')}
          <div class="rd-sep">Foundation</div>
          ${bar('📚 Grammar', R.grammar, 'topics of ' + lvl, '#/grammar/' + lvl)}
          ${bar('🃏 Words', R.vocab, 'learned (box 3+)', '#/vocab/' + lvl)}</div>
        <p class="muted small">The line marks the 60% pass mark. Readiness = 75% exam skills + 25% foundation.</p>
      </section>
    </div>
    <nav class="home-links">
      <a href="#/prep/${lvl}"><span>🎓</span><b>Mock exams</b><small>${DL.examSets(lvl).length} full tests · part training</small></a>
      <a href="#/strategy/${lvl}"><span>📋</span><b>Strategies & phrases</b><small>format, tips, Redemittel</small></a>
      <a href="#/mistakes"><span>📒</span><b>Mistake notebook</b><small>${DL.state.mistakes.length} to review</small></a>
      <a href="#/progress"><span>📈</span><b>Progress & practice</b><small>streak, path, activity</small></a>
    </nav>
    ${DL.wodHTML(lvl, true)}`;
    DL.wireSay(main);
  };

  /* ---------------- strategies and phrases ---------------- */
  const STRAT = {
    lesen: ['Read the task and the items first, then the text, so you read with a purpose.',
      'Underline key words and look for <b>synonyms</b> in the text. The exact same word is often a trap.',
      'Wrong answers cost no points: never leave an item empty.',
      'In matching tasks with <b>x / 0</b>, one or more situations have no fitting text. Do not force a match.'],
    hoeren: ['Use the pause before each recording to read the items and guess what you will hear.',
      'Listen for corrections (<i>„Nein, nicht um acht, um halb neun.“</i>): the last information counts.',
      'Note numbers, times, prices and names while you listen.',
      'Some parts are played only once: decide straight away and move on.'],
    schreiben: ['Cover <b>every</b> content point. A missing point costs more than a small grammar mistake.',
      'Structure: greeting → why you write → the points in order → closing sentence → regards.',
      'Choose <b>du</b> or <b>Sie</b> from the task and stay with it.',
      'Keep 5 minutes to check verb position, endings and capital letters on nouns.'],
    sprechen: ['Learn the phrases below by heart. They give you time to think and sound fluent.',
      'It is a conversation: react, ask back, agree or disagree. Not two monologues.',
      'Did not understand? Ask: <i>„Können Sie das bitte wiederholen?“</i> That is perfectly fine.',
      'Practise out loud with a timer, ideally recording yourself (🎤 in the app).']
  };
  const STRAT_LVL = {
    A1: { lesen: 'Short texts: about 8 minutes per part. Focus on times, prices and places.', schreiben: 'The form: copy names and numbers exactly from the text.', sprechen: 'Spell your name and say your phone number fluently.' },
    A2: { lesen: 'About 7 minutes per part. In the ads part read the situations first.', schreiben: 'Two short messages: stay near 20–30 and 30–40 words.', sprechen: 'Planning an appointment: always propose a time and react to your partner’s calendar.' },
    B1: { lesen: '65 minutes for 5 parts, about 13 minutes per part. Do not get stuck on Teil 2.', schreiben: 'Task 1 is informal (du), task 3 is formal (Sie). Check the register before you start.', sprechen: 'Presentation: introduction, own experience, situation in your country, pros & cons, conclusion.' },
    B2: { lesen: 'Long texts: skim for structure first, then read the relevant paragraphs closely.', schreiben: 'Forum post: an argument needs a claim, a reason and an example.', sprechen: 'Discussion: weigh both sides and come to a conclusion together.' }
  };
  const PHR = {
    'Writing · informal (du)': { lv: ['A1', 'A2', 'B1', 'B2'], p: ['Liebe Anna, / Lieber Tom,', 'vielen Dank für deine Nachricht.', 'Leider kann ich am Samstag nicht kommen, weil ich arbeiten muss.', 'Hast du nächste Woche Zeit?', 'Ich freue mich auf deine Antwort.', 'Viele Grüße / Liebe Grüße'] },
    'Writing · formal (Sie)': { lv: ['A1', 'A2', 'B1', 'B2'], p: ['Sehr geehrte Damen und Herren,', 'Sehr geehrte Frau Weber, / Sehr geehrter Herr Kaya,', 'ich schreibe Ihnen, weil ich eine Frage zu Ihrem Kurs habe.', 'Könnten Sie mir bitte mitteilen, ob es noch freie Plätze gibt?', 'Leider muss ich den Termin am Montag absagen.', 'Vielen Dank im Voraus.', 'Mit freundlichen Grüßen'] },
    'Writing · opinion': { lv: ['B1', 'B2'], p: ['Meiner Meinung nach ist das eine gute Idee, weil …', 'Ich bin der Ansicht, dass …', 'Einerseits …, andererseits …', 'Ein wichtiges Argument dafür ist, dass …', 'Dagegen spricht, dass …', 'In meinem Heimatland ist es üblich, dass …', 'Zusammenfassend lässt sich sagen, dass …'] },
    'Writing · argue (B2)': { lv: ['B2'], p: ['Es lässt sich nicht bestreiten, dass …', 'Kritiker wenden ein, dass …', 'Dieses Argument überzeugt mich nur teilweise, denn …', 'Ein Beispiel dafür ist …', 'Abschließend möchte ich betonen, dass …'] },
    'Speaking · about yourself & requests': { lv: ['A1', 'A2'], p: ['Ich heiße … und komme aus …', 'Ich wohne seit zwei Jahren in …', 'Mein Name wird so geschrieben: …', 'Können Sie das bitte wiederholen?', 'Können Sie bitte langsamer sprechen?', 'Könnten Sie mir bitte helfen?'] },
    'Speaking · making plans': { lv: ['A2', 'B1'], p: ['Hast du am Freitag Zeit?', 'Wie wäre es mit Samstagvormittag?', 'Da kann ich leider nicht, da habe ich einen Termin.', 'Um wie viel Uhr passt es dir?', 'Ich schlage vor, dass wir zuerst … und dann …', 'Was hältst du davon, wenn wir …?', 'Gut, dann machen wir es so.'] },
    'Speaking · presentation': { lv: ['B1', 'B2'], p: ['Ich möchte über das Thema … sprechen.', 'Zuerst erzähle ich von meinen Erfahrungen, dann …', 'In meinem Heimatland ist das so: …', 'Ein Vorteil ist …, ein Nachteil ist …', 'Ich komme jetzt zum Schluss.', 'Vielen Dank fürs Zuhören.'] },
    'Speaking · discussion': { lv: ['B1', 'B2'], p: ['Da bin ich ganz deiner Meinung.', 'Das sehe ich anders, weil …', 'Ich verstehe deinen Standpunkt, trotzdem …', 'Kannst du das genauer erklären?', 'Lass mich das an einem Beispiel zeigen.', 'Wir sind uns also einig, dass …'] },
    'Gaining time (all levels)': { lv: ['A2', 'B1', 'B2'], p: ['Das ist eine gute Frage.', 'Moment, lassen Sie mich kurz überlegen.', 'Wie soll ich sagen …', 'Ich meine damit, dass …'] }
  };
  DL.showStrategy = lvlArg => {
    const lvl = lvlArg || DL.planLevel();
    if (DL.proLevelGate(lvl, () => DL.showStrategy(lvlArg))) return;
    const fmt = DL.examFormat(lvl);
    $('#main').innerHTML = DL.pageHead('📋', 'Strategies & phrases', `Everything about the ${lvl} exam on one page: format, how to approach each module and phrases to learn by heart.`, '', `<a href="#/prep/${lvl}">Exam Center</a> › Strategies`) +
      DL.levelTabs(lvl, '#/strategy') +
      `<section class="panel"><div class="panel-h"><h2>Format & scoring</h2></div>
        <table class="mini-table fmt"><tr><th>Module</th><th>Parts</th><th>Items per part</th><th>Time</th><th></th></tr>
        ${fmt.map(f => `<tr><td>${f.m.icon} ${f.m.de}</td><td>${f.parts}</td><td>${f.items}</td><td>${f.time} min</td><td><a href="#/prep/${lvl}">train ›</a></td></tr>`).join('')}</table>
        <p class="muted small">The mock exams in this app count a module as passed from 60%. For the official exam rules, see the exam provider’s website.</p></section>
      <section class="strat-grid">${DL.EXAM_MODS.map(m => `<div class="panel"><h3>${m.icon} ${m.de} <span class="muted">· ${m.en}</span></h3>
        <ul class="tight">${STRAT[m.id].map(s => `<li>${s}</li>`).join('')}${STRAT_LVL[lvl] && STRAT_LVL[lvl][m.id] ? `<li><b>${lvl}:</b> ${STRAT_LVL[lvl][m.id]}</li>` : ''}</ul></div>`).join('')}</section>
      <section class="panel"><div class="panel-h"><h2>Phrase toolkit · Redemittel</h2><span class="muted small">tap a phrase to hear it</span></div>
        ${Object.keys(PHR).filter(k => PHR[k].lv.includes(lvl)).map((k, i) => `<details class="part-acc" ${i === 0 ? 'open' : ''}><summary><b>${k}</b><span class="muted small">${PHR[k].p.length}</span></summary>
          <div class="phrases">${PHR[k].p.map(p => `<button class="phrase" data-say="${esc(p)}">🔊 ${esc(p)}</button>`).join('')}</div></details>`).join('')}</section>`;
    $$('.phrase').forEach(b => b.onclick = () => DL.speak(b.dataset.say.replace(/\s*\/.*$/, '').replace(/…/g, '')));
  };
})();
