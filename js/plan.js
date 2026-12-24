/* =========================================================
   Schnell Deutsch – level plan: readiness per skill, today's plan,
   overview and home page
   State: DL.state.plan = { level, since }
   ========================================================= */
(function () {
  'use strict';
  const DL = window.DL;
  const { $, $$, esc } = DL;

  DL.planLevel = () => (DL.state.plan && DL.state.plan.level) || DL.state.settings.level || 'A1';

  /* choosing a level on the overview starts its plan straight away */
  DL.startLevel = lvl => {
    DL.state.plan = { level: lvl, since: (DL.state.plan && DL.state.plan.since) || DL.today() };
    DL.state.settings.level = lvl;
    DL.save();
    location.replace('#/today');
  };

  /* ---------------- scores per skill (no pass/fail verdicts) ---------------- */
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
    const lvl = DL.planLevel(), t = DL.today(), act = DL.state.act || {};
    const R = DL.readiness(lvl);
    const tasks = [];
    // 1. vocabulary (spaced repetition)
    const due = DL.dueWords().length;
    if (due) tasks.push({ icon: 'layers', t: `Review ${due} due flashcard${due === 1 ? '' : 's'}`, s: 'spaced repetition · ~5 min', href: '#/vocab', done: false });
    else tasks.push({ icon: 'layers', t: act.vocab === t ? 'Flashcards done' : `Learn new ${lvl} words`, s: 'vocabulary · ~5 min', href: '#/vocab/' + lvl, done: act.vocab === t });
    // 2. the next grammar topic, or mixed review once all topics are mastered
    const topic = DL.TOPICS.find(x => x.level === lvl && !DL.isMastered(x.id));
    if (topic)
      tasks.push({ icon: 'book-open-text', t: 'Grammar: ' + topic.title, s: 'learn + exercises · ~10 min', href: '#/topic/' + topic.id, done: act.topics === t });
    else tasks.push({ icon: 'zap', t: 'Daily Mix', s: 'mixed review of grammar & words · ~5 min', href: '#/daily', done: DL.state.lastDaily === t });
    // 3. the exam task
    const first = DL.examSets(lvl)[0];
    if (first) {
      if (!R.measured) {
        tasks.push({ icon: 'target', t: 'Diagnostic: Lesen of ' + DL.examLabel(first), s: 'see your first score · ~' + DL.EXAMS[first].modules.lesen.time + ' min', href: `#/exam/${first}/lesen`, done: act.exam === t });
      } else {
        const skill = R.untested || R.weakest;
        const np = nextPart(lvl, skill.m.id);
        if (np) tasks.push({ icon: 'target', t: `${skill.m.de}: ${(np.p.title || 'Teil ' + (np.i + 1)).replace(/\s*·\s*/, ' – ')}`, s: `${R.untested ? 'not trained yet' : 'your weakest skill'} · ~${DL.partMinutes(DL.EXAMS[np.k].modules[skill.m.id], np.i)} min`, href: `#/exam/${np.k}/${skill.m.id}/${np.i + 1}`, done: act.exam === t });
      }
    }
    // 4. listening or speaking routine (the skills apps rarely train for exams)
    const weakOral = R.skills.filter(s => s.m.id === 'hoeren' || s.m.id === 'sprechen').sort((a, b) => (a.v || 0) - (b.v || 0))[0];
    if (weakOral.m.id === 'hoeren') tasks.push({ icon: 'headphones', t: 'Listening: dictation & numbers', s: 'train your ear · ~5 min', href: '#/listen/' + lvl, done: act.listen === t });
    else tasks.push({ icon: 'mic', t: 'Speaking: shadowing & questions', s: 'speak out loud · ~5 min', href: '#/speak/' + lvl, done: act.speak === t });
    return { tasks, R };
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
        <div class="pv-top"><span class="pv-lvl">B1</span><span>Today's plan</span><span class="pv-tag">Example</span></div>
        <div class="pv-mid"><div class="ring pv-ring" style="--p:64"><span>64%</span></div>
          <div class="pv-bars">${[[DL.icon('newspaper') + ' Lesen', 78], [DL.icon('headphones') + ' Hören', 66], [DL.icon('pen-line') + ' Schreiben', 58], [DL.icon('messages-square') + ' Sprechen', 55]].map(([l, v]) =>
            `<div class="pv-bar"><span>${l}</span><i><b style="width:${v}%"></b></i></div>`).join('')}</div></div>
        <div class="pv-tasks">
          <div class="done"><s>${DL.icon('check')}</s>Review 12 flashcards</div>
          <div class="done"><s>${DL.icon('check')}</s>Grammar: Relative clauses</div>
          <div><s></s>Hören – Teil 3 · 12 min</div>
        </div>
      </div>
      <div class="pv-float f1">${DL.icon('newspaper')} Lesen · 78%</div>
      <div class="pv-float f2">${DL.icon('flame')} 7 days in a row</div>
    </div>`;
  DL.showStart = () => {
    const P = DL.state.plan && !DL.state.plan.skipped ? DL.state.plan : null;
    const main = $('#main');
    main.innerHTML = `
    <section class="ov-hero">
      <div class="ov-text">
        ${DL.isPro() ? `<p class="ov-welcome">Welcome, <b>${esc(DL.proName())}</b> <span class="ov-welcome-s">· Pro sections unlocked</span></p>` : ''}
        <span class="ov-chip"><span class="flag"><i></i><i></i><i></i></span>Schnell Deutsch · German A1 – B2</span>
        <h1>Schnell Deutsch: German Exam Prep A1–B2<br><span class="ov-hl">Free Mock Tests</span></h1>
        <p class="ov-lead"><b>Practise for exams with timed tests.</b> Plus grammar that finally makes sense, words that stick, stories, listening and speaking. A little every day, in a clear plan. Each level has timed mock exams with a score for every module.</p>
        <div class="ov-cta">${P
          ? `<a class="btn primary big" href="#/today">${DL.icon('play')} Continue my ${P.level} plan</a><a class="btn big ghost" href="#/" data-levels>Change level</a>`
          : `<a class="btn primary big" href="#/" data-levels>Start learning →</a><span class="ov-note">Pick your level and start right away</span>`}</div>
      </div>
      ${preview()}
    </section>

    <div class="ov-sec-h"><h2>Everything you need to learn German</h2><p>Learn the language and practise exam-style tasks in one place.</p></div>
    <section class="ov-feats">
      <a class="ov-go" href="#/grammar"><span class="ov-ico c4">${DL.icon('book-open-text')}</span><b>Grammar that makes sense</b><small>Clear rules, tables, audio examples, exercises in three levels and hints when you are stuck.</small></a>
      <a class="ov-go" href="#/vocab"><span class="ov-ico c1">${DL.icon('layers')}</span><b>Words that stick</b><small>Flashcards with spaced repetition, a word of the day and illustrated stories read aloud.</small></a>
      <a class="ov-go" href="#/stories"><span class="ov-ico c3">${DL.icon('headphones')}</span><b>Listen and speak</b><small>Dictation, numbers and times, shadowing and question drills to train your ear and voice.</small></a>
      <a class="ov-go" href="#/prep/${DL.planLevel()}"><span class="ov-ico c2">${DL.icon('graduation-cap')}</span><b>Exam practice</b><small>Original mock exams A1–B2, single exam parts and a score per skill.</small></a>
    </section>

    <div class="ov-sec-h"><h2>Where are you heading?</h2><p>Pick your level to start right away. Each one has its grammar, words, stories and full mock exams.</p></div>
    <div class="ov-path" aria-hidden="true">${DL.LEVELS.map(L => `<span class="ov-stop ${P && P.level === L.id ? 'on' : ''}" style="--lc:${L.color}">${L.id}</span>`).join('<i></i>')}</div>
    <section class="ov-levels" id="ovLevels">${DL.LEVELS.map(L => {
      const isMine = P && P.level === L.id;
      const sets = DL.examSets(L.id);
      const nParts = sets.reduce((a, k) => a + Object.values(DL.EXAMS[k].modules).reduce((b, m) => b + m.parts.length, 0), 0);
      const R = DL.readiness(L.id);
      const started = R.measured || R.grammar || R.vocab;
      return `<div class="ov-lvl ${isMine ? 'goal' : ''}" style="--lc:${L.color}">
        ${isMine ? '<span class="ov-badge">Your level</span>' : ''}
        <div class="ov-lvl-h"><span class="ov-lvl-id">${L.id}</span><span>${L.en}</span>${DL.proPill ? DL.proPill(DL.isProLevel(L.id)) : ''}</div>
        <div class="ov-can-h">What this level covers</div>
        <ul class="ov-can">${CAN[L.id].map(c => `<li>${c}</li>`).join('')}</ul>
        <div class="ov-stats"><span><b>${DL.TOPICS.filter(t => t.level === L.id).length}</b> topics</span><span><b>${DL.wordCount(L.id)}</b> words</span><span><b>${sets.length}</b> mock exams</span><span><b>${nParts}</b> exam parts</span></div>
        ${started ? `<div class="ov-prog"><span class="mini-bar"><span style="width:${R.overall}%;background:${L.color}"></span></span><small>overall score ${R.overall}%</small></div>` : ''}
        <div class="ov-lvl-a">${isMine
          ? `<a class="btn primary" href="#/today">Open my plan</a><a class="ov-link" href="#/prep/${L.id}">Exam Center ›</a>`
          : `<a class="btn primary" href="#/level/${L.id}">${P ? 'Switch to ' + L.id : 'Start ' + L.id}</a><a class="ov-link" href="#/prep/${L.id}">Look inside ›</a>`}</div>
      </div>`;
    }).join('')}</section>

    <section class="ov-steps">
      <a class="ov-go" href="#/" data-levels><span class="ov-ico c1">${DL.icon('target')}</span><b>Choose your level</b><small>From your first words (A1) to confident German (B2). One click and your daily plan is ready.</small></a>
      <a class="ov-go" href="#/challenges"><span class="ov-ico c2">${DL.icon('calendar-days')}</span><b>Learn a little every day</b><small>Short daily tasks: grammar, words, listening and speaking, aimed at your weak spots.</small></a>
      <a class="ov-go" href="#/progress"><span class="ov-ico c3">${DL.icon('flag')}</span><b>See how far you have come</b><small>Test yourself with full mock exams and single exam parts with real timing.</small></a>
    </section>

    <section class="ov-contact card" id="ovContact">
      <div class="oc-head">
        <span class="ov-ico c4">${DL.icon('mail')}</span>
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
        <p class="muted oc-privacy"><a href="privacy.html">Privacy Policy</a></p>
        <p class="oc-status" id="ocStatus" role="status" aria-live="polite"></p>
        <div class="oc-actions"><button type="submit" class="btn primary" id="ocSend">Send message</button>
          <button type="button" class="btn" id="ocCancel">Cancel</button></div>
      </form>
    </section>

    <section class="ov-close">
      <div><h2>Every day of practice counts.</h2><p>Start with 15 minutes today. Your future self will thank you. Viel Erfolg!</p></div>
      ${P ? `<a class="btn primary big" href="#/today">${DL.icon('play')} Continue my plan</a>` : `<a class="btn primary big" href="#/" data-levels>Start learning →</a>`}
    </section>`;
    $$('[data-levels]', main).forEach(a => a.onclick = e => { e.preventDefault(); $('#ovLevels').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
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
            subject: 'Schnell Deutsch: new message',
            from_name: 'Schnell Deutsch contact form',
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
    const lvl = DL.planLevel(), Lv = DL.LEVELS.find(L => L.id === lvl);
    const { tasks, R } = DL.todayPlan();
    const next = tasks.find(t => !t.done);
    const doneN = tasks.filter(t => t.done).length;
    const bar = (label, v, sub, href) => `<a class="rd-row" href="${href}"><span class="rd-l">${label}</span>
      <span class="rd-bar"><span class="rd-fill" style="width:${v || 0}%"></span></span>
      <span class="rd-v">${v == null ? '–' : v + '%'}</span><span class="rd-s muted">${sub}</span></a>`;
    main.innerHTML = `
    <section class="hero2" style="--lc:${Lv.color}">
      <div class="h2-main">
        <div class="eyebrow">${DL.icon('target')} Your level · <a href="#/">change</a></div>
        <h1>German ${lvl}</h1><div class="h2-sub">Your daily plan and scores for ${lvl}</div>
        <div class="hero-actions">${next ? `<a class="btn primary big" href="${next.href}">${DL.icon('play')} ${esc(next.t)}</a>` : '<a class="btn primary big" href="#/prep/' + lvl + '">' + DL.icon('graduation-cap') + ' Open the Exam Center</a>'}
          <a class="btn big hero-2" href="#/">${DL.icon('compass')} Change level</a></div>
      </div>
      <div class="h2-ring"><div class="ring big" style="${ringStyle(R.overall)}"><span>${R.overall}%<small>overall score</small></span></div>
        <div class="muted-l">${R.measured} of 4 skills measured</div></div>
    </section>

    <div class="home-grid">
      <section class="panel">
        <div class="panel-h"><h2>Today's plan</h2><span class="muted small">${doneN} / ${tasks.length} done</span></div>
        <ol class="tasks">${tasks.map(t => `<li><a class="task ${t.done ? 'done' : ''}" href="${t.href}"><span class="tk-check">${t.done ? DL.icon('check') : ''}</span><span class="tk-ico">${DL.ico(t.icon)}</span>
          <span class="tk-t"><b>${esc(t.t)}</b><small>${t.s}</small></span><span class="go">›</span></a></li>`).join('')}</ol>
        ${doneN === tasks.length ? '<p class="ok-note">' + DL.icon('party-popper') + ' All done for today. Bis morgen!</p>' : ''}
      </section>
      <section class="panel">
        <div class="panel-h"><h2>Scores ${lvl}</h2><a class="small" href="#/prep/${lvl}">Exam Center ›</a></div>
        <div class="rd-list">${R.skills.map(s => bar(`${DL.ico(s.m.icon)} ${s.m.de}`, s.v, s.src || 'not measured', s.v == null ? (DL.examSets(lvl)[0] ? `#/exam/${DL.examSets(lvl)[0]}/${s.m.id}` : '#/prep/' + lvl) : '#/prep/' + lvl)).join('')}
          <div class="rd-sep">Foundation</div>
          ${bar(DL.icon('book-open-text') + ' Grammar', R.grammar, 'topics of ' + lvl, '#/grammar/' + lvl)}
          ${bar(DL.icon('layers') + ' Words', R.vocab, 'learned (box 3+)', '#/vocab/' + lvl)}</div>
        <p class="muted small">Overall score = 75% the four skills (best mock exam, or part training) + 25% foundation (grammar and words). Skills not measured yet count as 0.</p>
      </section>
    </div>
    <nav class="home-links">
      <a href="#/prep/${lvl}"><span>${DL.icon('graduation-cap')}</span><b>Mock exams</b><small>${DL.examSets(lvl).length} full tests · part training</small></a>
      <a href="#/mistakes"><span>${DL.icon('notebook-pen')}</span><b>Mistake notebook</b><small>${DL.state.mistakes.length} to review</small></a>
      <a href="#/progress"><span>${DL.icon('trending-up')}</span><b>Progress & practice</b><small>streak, path, activity</small></a>
    </nav>
    ${DL.wodHTML(lvl, true)}`;
    DL.wireSay(main);
  };

})();
