/* =========================================================
   Schnell Deutsch – app shell: navigation, router, dashboard,
   grammar topics, start here, study guide, settings
   ========================================================= */
(function () {
  'use strict';
  const DL = window.DL;
  const { $, $$, esc, h, button, linkBtn, shuffle } = DL;
  let currentTopic = null;

  /* ---------------- header + sidebar ---------------- */
  function renderHeader() {
    const pl = DL.playerLevel();
    const today = DL.todayXP(), goal = DL.state.settings.goal;
    const ring = Math.min(100, Math.round(today / goal * 100));
    const P = DL.state.plan;
    $('#overall').innerHTML = `
      ${DL.isPro()
        ? `<a class="hdr-acct in" href="#/pro" title="Signed in · Pro sections unlocked"><span class="hdr-av">${esc(DL.proName().charAt(0).toUpperCase())}</span><span class="hdr-acct-n">${esc(DL.proName())}</span><span class="hdr-pro">PRO</span></a>`
        : `<a class="hdr-acct" href="#/pro" title="Not signed in · sign in to open the Pro sections"><span class="hdr-out-ico" aria-hidden="true">${DL.icon('user')}</span><span class="hdr-acct-n">Sign in</span></a>`}
      ${P && !P.skipped ? `<a class="hdr-plan" href="#/today" title="Your plan for today">${DL.icon('target')} ${P.level}</a>` : ''}
      <span class="hdr-streak" title="Daily streak: days in a row with practice">${DL.icon('flame')} <b>${DL.currentStreak()}</b></span>
      <span class="hdr-goal" title="Today: ${today} / ${goal} XP"><span class="ring" style="--p:${ring}"><span>${ring >= 100 ? DL.icon('check') : ring + '%'}</span></span></span>
      <span class="hdr-lvl" title="${DL.state.xp} XP in total"><b>Lv ${pl.lvl}</b><span class="overall-bar"><span style="width:${Math.round(pl.into / pl.need * 100)}%"></span></span></span>`;
  }
  function renderSidebar() {
    const due = DL.dueWords().length;
    const mist = DL.state.mistakes.length;
    const pl = DL.planLevel();
    const link = (href, r, ico, title, extra) => `<a href="${href}" class="nav-link" data-r="${r}"><span class="nav-ico">${ico}</span><span class="nav-title">${title}</span>${extra || ''}</a>`;
    const html = `
      ${link('#/', 'start', DL.icon('compass'), 'Overview')}
      ${link('#/how', 'how', DL.icon('lightbulb'), 'Start here')}
      <div class="nav-level">Exam ${pl}</div>
      ${link('#/prep/' + pl, 'prep', DL.icon('graduation-cap'), 'Exam Center', DL.levelExamScore(pl) == null ? '' : `<span class="nav-sc">${DL.levelExamScore(pl)}%</span>`)}
      ${link('#/mistakes', 'mistakes', DL.icon('notebook-pen'), 'Mistake notebook', mist ? `<span class="count">${mist}</span>` : '')}
      <div class="nav-level">Learn</div>
      ${link('#/grammar', 'grammar', DL.icon('book-open-text'), 'Grammar')}
      ${link('#/vocab', 'vocab', DL.icon('layers'), 'Vocabulary', due ? `<span class="count">${due}</span>` : '')}
      ${link('#/stories', 'stories', DL.icon('book-open'), 'Stories')}
      <div class="nav-level">Practise</div>
      ${link('#/daily', 'daily', DL.icon('zap'), 'Daily Mix', DL.state.lastDaily === DL.today() ? '<span class="star">' + DL.icon('check') + '</span>' : '')}
      ${link('#/listen', 'listen', DL.icon('headphones'), 'Listening')}
      ${link('#/speak', 'speak', DL.icon('mic'), 'Speaking')}
      ${link('#/challenges', 'challenges', DL.icon('trophy'), 'Challenges')}
      <div class="nav-level">More</div>
      ${link('#/progress', 'progress', DL.icon('trending-up'), 'Progress')}
      ${link('#/guide', 'guide', DL.icon('map'), 'Study guide')}
      ${link('#/settings', 'settings', DL.icon('settings'), 'Settings')}
      <p class="nav-legal"><a href="privacy.html">Privacy Policy</a></p>`;
    $('#nav').innerHTML = html;
    setActiveNav();
    renderHeader();
  }
  function setActiveNav() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const map = { topic: 'grammar', story: 'stories', '': 'start', exam: 'prep' };
    const key = map[parts[0]] != null ? map[parts[0]] : parts[0];
    $$('#nav .nav-link').forEach(a => a.classList.toggle('active', a.dataset.r === key));
    const tab = { '': 'home', start: 'home', today: 'today', progress: 'today', prep: 'exam', exam: 'exam', mistakes: 'exam',
      grammar: 'learn', topic: 'learn', vocab: 'learn', stories: 'learn', story: 'learn',
      daily: 'practise', listen: 'practise', speak: 'practise', challenges: 'practise' }[parts[0]];
    $$('#tabbar a').forEach(a => a.classList.toggle('active', a.dataset.t === tab));
    const ex = $('#tabbar a[data-t=exam]');
    if (ex) ex.href = '#/prep/' + DL.planLevel();
  }
  let sideTimer = null;
  DL.onProgress = () => {
    renderHeader();
    clearTimeout(sideTimer);
    sideTimer = setTimeout(renderSidebar, 300);
    if (currentTopic) renderTopicHead(currentTopic);
  };

  /* ---------------- router ---------------- */
  function route() {
    DL.clearTimers();
    DL.runCleanups();
    DL.keyHandler = null;
    DL.afterGame = null;
    currentTopic = null;
    DL.stopSpeech();
    document.body.classList.remove('nav-open');
    const p = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    const lv = x => DL.LEVELS.some(L => L.id === x) ? x : null;
    switch (p[0]) {
      case 'topic': {
        const t = DL.findTopic(p[1]);
        if (!t) showGrammar();
        else if (DL.isProTopic(t)) DL.proGate(() => showTopic(t, p[2] || 'learn'));
        else showTopic(t, p[2] || 'learn');
        break;
      }
      case 'grammar': showGrammar(lv(p[1])); break;
      case 'daily': DL.showDaily(); break;
      case 'mistakes': DL.showMistakes(); break;
      case 'vocab': DL.showVocab(lv(p[1]), p[2]); break;
      case 'stories': DL.showStories(lv(p[1]) || 'all'); break;
      case 'story': DL.showStory(p[1]); break;
      case 'listen': DL.showListening(lv(p[1])); break;
      case 'speak': DL.showSpeaking(lv(p[1])); break;
      case 'challenges': DL.showChallenges(); break;
      case 'exam': {
        const show = () => p[2] ? DL.showExamModule(p[1], p[2], p[3]) : DL.showExamLevel(p[1]);
        if (!p[1]) DL.showExamHome();
        else if (DL.EXAMS[p[1]] && DL.isProExam(p[1])) DL.proGate(show);
        else show();
        break;
      }
      case 'prep': DL.showExamHome(lv(p[1])); break;
      case 'level': if (lv(p[1])) DL.startLevel(p[1]); else DL.showStart(); break;
      case 'start': DL.showStart(); break;
      case 'today': DL.showHome(); break;
      case 'progress': showDashboard(); break;
      case 'guide': showGuide(); break;
      case 'how': showHow(); break;
      case 'settings': showSettings(); break;
      case 'pro': DL.showPro(); break;
      default: DL.showStart();
    }
    renderSidebar();
    window.scrollTo(0, 0);
  }

  DL.route = route;

  /* ---------------- progress page (the former dashboard) ---------------- */
  const wordOfDay = () => DL.wordOfDay(DL.state.settings.level);
  function nextTopic() {
    const lvl = DL.state.settings.level;
    return DL.TOPICS.find(t => t.level === lvl && !DL.isMastered(t.id)) || DL.TOPICS.find(t => !DL.isMastered(t.id)) || DL.TOPICS[0];
  }
  function showDashboard() {
    const S = DL.state, lvl = S.settings.level;
    if (DL.proLevelGate(lvl, showDashboard)) return;
    const pl = DL.playerLevel();
    const today = DL.todayXP(), goal = S.settings.goal;
    const ring = Math.min(100, Math.round(today / goal * 100));
    const nt = nextTopic();
    const due = DL.dueWords().length;
    const wod = wordOfDay();
    const story = DL.STORIES.find(s => s.level === lvl && S.stories[s.id] == null) || DL.STORIES.find(s => s.level === lvl);
    const dailyDone = S.lastDaily === DL.today();
    // last 28 days activity
    const days = Array.from({ length: 28 }, (_, i) => DL.addDays(DL.today(), i - 27));
    const maxDay = Math.max(goal, ...days.map(d => S.days[d] || 0));

    $('#main').innerHTML = `
    <section class="hero">
      <div class="hero-text">
        <h1>${greeting()} <span class="h1-sub">Progress &amp; practice</span></h1>
        <p>Level: <select id="lvlSel" class="lvl-sel">${DL.LEVELS.map(L => `<option value="${L.id}" ${L.id === lvl ? 'selected' : ''}>${L.name}</option>`).join('')}</select>
           · Player level <b>${pl.lvl}</b> · ${S.xp} XP</p>
        <div class="hero-actions">
          <a class="btn primary big" href="#/daily">${dailyDone ? DL.icon('zap') + ' Another Daily Mix' : DL.icon('zap') + ' Start today\'s Daily Mix'}</a>
          <a class="btn big hero-2" href="#/topic/${nt.id}">${DL.icon('book-open-text')} Continue: ${DL.ico(nt.icon)} ${esc(nt.title)}</a>
        </div>
      </div>
      <div class="hero-goal">
        <div class="ring big" style="--p:${ring}"><span>${today}<small>/${goal} XP</small></span></div>
        <div class="muted-l">${ring >= 100 ? DL.icon('party-popper') + ' Daily goal reached!' : 'today\'s goal'}</div>
        <div class="hero-streak">${DL.icon('flame')} ${DL.currentStreak()} day streak <small>(best ${S.streak.best || 0})</small></div>
      </div>
    </section>

    <section class="quick-grid">
      <a class="quick" href="#/vocab"><span>${DL.icon('layers')}</span><b>Vocabulary</b><small>${due ? `<b class="due">${due} cards due</b>` : 'learn new words'}</small></a>
      <a class="quick" href="${story ? '#/story/' + story.id : '#/stories'}"><span>${DL.icon('book-open')}</span><b>Story time</b><small>${story ? esc(story.title) : 'illustrated stories'}</small></a>
      <a class="quick" href="#/listen"><span>${DL.icon('headphones')}</span><b>Listening</b><small>numbers, dictation</small></a>
      <a class="quick" href="#/speak"><span>${DL.icon('mic')}</span><b>Speaking</b><small>shadowing, questions</small></a>
      <a class="quick" href="#/challenges"><span>${DL.icon('trophy')}</span><b>Boss fight</b><small>${S.boss[lvl] == null ? 'beat the ' + lvl + ' boss' : 'best ' + S.boss[lvl] + '%'}</small></a>
      <a class="quick" href="#/exam"><span>${DL.icon('graduation-cap')}</span><b>${lvl} mock exams</b><small>${DL.levelExamScore(lvl) == null ? 'not started' : 'best ' + DL.levelExamScore(lvl) + '%'}</small></a>
    </section>

    <section class="dash-row">
      ${wod ? `<div class="card wod"><div class="wod-h">${DL.icon('sparkles')} Wort des Tages</div>
        <div class="wod-w">${esc(wod.de)} <button class="speak" id="wodSay">${DL.icon('volume-2')}</button></div>
        <div class="muted">${esc(wod.en)}</div>
        <div class="wod-ex">„${esc(wod.ex)}“<div class="muted small">${esc(wod.exEn)}</div></div></div>` : ''}
      <div class="card lvl-progress"><h3>Your path A1 → B2</h3>
        ${DL.LEVELS.map(L => {
          const g = DL.levelScore(L.id), e = DL.levelExamScore(L.id);
          return `<div class="lp-row"><span class="lp-l" style="--lc:${L.color}">${L.id}</span>
            <div class="lp-bars"><div class="tc-bar"><span class="tc-bar-l">${DL.icon('book-open-text')}</span><span class="mini-bar"><span style="width:${g}%;background:${L.color}"></span></span><span class="tc-bar-v">${g}%</span></div>
            <div class="tc-bar"><span class="tc-bar-l">${DL.icon('graduation-cap')}</span><span class="mini-bar"><span style="width:${e || 0}%;background:${L.color}"></span></span><span class="tc-bar-v">${e == null ? '–' : e + '%'}</span></div></div>
            ${S.boss[L.id] >= 70 ? '<span title="Boss defeated">' + DL.icon('trophy') + '</span>' : ''}</div>`;
        }).join('')}
        <div class="muted small">${DL.icon('book-open-text')} grammar topics · ${DL.icon('graduation-cap')} best mock exam</div></div>
      <div class="card activity"><h3>Last 4 weeks</h3>
        <div class="heat">${days.map(d => { const v = S.days[d] || 0; return `<i title="${d}: ${v} XP" style="--a:${v ? 0.25 + 0.75 * v / maxDay : 0}" class="${v >= goal ? 'goal' : ''}"></i>`; }).join('')}</div>
        <div class="muted small">Each square is a day. Gold = daily goal reached.</div></div>
    </section>

    <h2 class="level-h">${DL.LEVELS.find(L => L.id === lvl).name}: grammar topics <a class="small" href="#/grammar">all levels →</a></h2>
    <section class="topic-grid">${DL.TOPICS.filter(t => t.level === lvl).map(topicCard).join('')}</section>`;
    $('#lvlSel').onchange = e => { S.settings.level = e.target.value; if (S.plan) S.plan.level = e.target.value; DL.save(); showDashboard(); renderSidebar(); };
    const ws = $('#wodSay');
    if (ws) ws.onclick = () => { DL.speak(DL.bareWord(wod.de)); setTimeout(() => DL.speak(wod.ex, { queue: true }), 50); };
  }
  function greeting() {
    const hr = new Date().getHours();
    return hr < 11 ? 'Guten Morgen!' : hr < 18 ? 'Guten Tag!' : 'Guten Abend!';
  }
  function topicCard(t) {
    const p = DL.state.topics[t.id] || {};
    const s = DL.topicScore(t.id);
    return `<a class="topic-card${DL.isMastered(t.id) ? ' mastered' : ''}" href="#/topic/${t.id}">
      <div class="tc-top"><span class="tc-ico" style="--tc:${DL.levelColor(t.level)}">${DL.ico(t.icon)}</span>${DL.proPill(DL.isProTopic(t))}${DL.gradeBadge(s)}</div>
      <div class="tc-title">${esc(t.title)}</div>
      <div class="tc-sum">${esc(t.summary)}</div>
      <div class="tc-dots">${DL.DIFFS.map(D => `<span class="dot ${p['d' + D.d] == null ? '' : DL.gradeOf(p['d' + D.d]).c}" title="${D.de}: ${p['d' + D.d] == null ? '–' : p['d' + D.d] + '%'}">${DL.ico(D.icon)}</span>`).join('')}
        ${t.game ? `<span class="dot ${p.game == null ? '' : DL.gradeOf(p.game).c}" title="Game: ${p.game == null ? '–' : p.game + '%'}">${DL.icon('gamepad-2')}</span>` : ''}</div></a>`;
  }

  /* ---------------- grammar overview ---------------- */
  function showGrammar(lvl) {
    if (DL.proLevelGate(lvl, () => showGrammar(lvl))) return;
    const levels = lvl ? DL.LEVELS.filter(L => L.id === lvl) : DL.LEVELS;
    let html = DL.pageHead(DL.icon('book-open-text'), 'Grammatik · Grammar', 'Every topic has a clear explanation with tables and examples, three difficulty levels of exercises and a game. A topic is <b>mastered ' + DL.icon('star') + '</b> when every part reaches 80%.', '', 'Grammar') +
      DL.levelTabs(lvl || 'all', '#/grammar', true) + grammarOfDay(lvl || DL.planLevel());
    levels.forEach(L => {
      const ts = DL.TOPICS.filter(t => t.level === L.id);
      if (!ts.length) return;
      html += `<h2 class="level-h"><span class="lvl-badge" style="--lc:${L.color}">${L.id}</span> ${L.name.split('·')[1]} <small class="muted">${ts.filter(t => DL.isMastered(t.id)).length}/${ts.length} mastered</small></h2>
        <section class="topic-grid">${ts.map(topicCard).join('')}</section>`;
    });
    $('#main').innerHTML = html;
    DL.wireSay($('#main'));
  }
  /* two small daily cards from the topics' own examples and typical mistakes */
  function grammarOfDay(lvl) {
    const ts = DL.TOPICS.filter(t => t.level === lvl);
    const ex = DL.dayPick(ts.flatMap(t => (t.examples || []).map(e => ({ t, e }))), 'g');
    const ms = DL.dayPick(ts.flatMap(t => ((window.EXPLAIN || {})[t.id] || {}).mistakes || []).map(m => m), 'm');
    const mt = ms && ts.find(t => (((window.EXPLAIN || {})[t.id] || {}).mistakes || []).includes(ms));
    const plain = x => String(x).replace(/<[^>]+>/g, '');
    return `<div class="today-row">
      ${ex ? `<div class="card wod"><div class="day-h"><span>${DL.icon('sparkles')} Satz des Tages · ${lvl}</span><a href="#/topic/${ex.t.id}">${DL.ico(ex.t.icon)} ${esc(ex.t.title)} ›</a></div>
        <div class="day-de">${ex.e[0]} <button class="speak" data-say="${esc(plain(ex.e[0]))}" title="Listen">${DL.icon('volume-2')}</button></div>
        <div class="day-en">${esc(ex.e[1])}</div>${ex.e[2] ? `<div class="day-note">${DL.icon('lightbulb')} ${ex.e[2]}</div>` : ''}</div>` : ''}
      ${ms ? `<div class="card mistake-card"><div class="day-h"><span>${DL.icon('triangle-alert')} Typischer Fehler</span>${mt ? `<a href="#/topic/${mt.id}">${DL.ico(mt.icon)} ${esc(mt.title)} ›</a>` : ''}</div>
        <div class="day-de"><span class="mist-wrong">${ms[0]}</span></div>
        <div class="day-de"><span class="mist-right">${DL.icon('check')} ${ms[1]}</span> <button class="speak" data-say="${esc(plain(ms[1]))}" title="Listen">${DL.icon('volume-2')}</button></div>
        <div class="day-note">${ms[2]}</div></div>` : ''}
    </div>`;
  }

  /* ---------------- topic page ---------------- */
  const TABS = [
    { id: 'learn', label: 'Learn', icon: 'book-open' },
    { id: 'easy', label: 'Leicht', icon: 'level-1', d: 1 },
    { id: 'medium', label: 'Mittel', icon: 'level-2', d: 2 },
    { id: 'hard', label: 'Schwer', icon: 'level-3', d: 3 },
    { id: 'game', label: 'Game', icon: 'gamepad-2' }
  ];
  function showTopic(t, tab) {
    if (!TABS.some(x => x.id === tab)) tab = 'learn';
    currentTopic = t;
    t._tab = tab;
    $('#main').innerHTML = `<div id="topicHead"></div><div id="panel" class="card panel"></div><div id="topicNav" class="topic-nav"></div>`;
    renderTopicHead(t);
    const panel = $('#panel');
    const T = TABS.find(x => x.id === tab);
    if (tab === 'learn') renderLearn(t, panel);
    else if (tab === 'game') renderGame(t, panel);
    else renderPractice(t, panel, T.d);
    const i = DL.TOPICS.indexOf(t);
    const prev = DL.TOPICS[i - 1], next = DL.TOPICS[i + 1];
    $('#topicNav').innerHTML =
      (prev ? `<a href="#/topic/${prev.id}">← ${DL.ico(prev.icon)} ${esc(prev.title)}</a>` : '<span></span>') +
      (next ? `<a href="#/topic/${next.id}">${DL.ico(next.icon)} ${esc(next.title)} →</a>` : '<span></span>');
  }
  function renderTopicHead(t) {
    const box = $('#topicHead');
    if (!box) return;
    const p = DL.state.topics[t.id] || {};
    const s = DL.topicScore(t.id);
    const L = DL.LEVELS.find(x => x.id === t.level);
    box.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › <a href="#/grammar/${t.level}">Grammar ${t.level}</a></div>
      <div class="topic-title">
        <span class="topic-ico" style="--tc:${L.color}">${DL.ico(t.icon)}</span>
        <div class="topic-title-text"><h1>${esc(t.title)} <span class="lvl-badge" style="--lc:${L.color}">${t.level}</span></h1><p>${esc(t.summary)}</p></div>
        <div class="topic-grade">${DL.gradeBadge(s, 'big')}<small>${s == null ? 'not started' : 'topic score ' + s + '%'}${DL.isMastered(t.id) ? '<br>' + DL.icon('star') + ' mastered' : ''}</small></div>
      </div>
      <nav class="tabs">${TABS.filter(x => x.id !== 'game' || t.game).map(x => {
        const key = x.d ? 'd' + x.d : x.id;
        const scored = x.d || x.id === 'game';
        const n = x.d ? (t[x.id] || []).length : 0;
        return `<a href="#/topic/${t.id}/${x.id}" class="tab${x.id === t._tab ? ' active' : ''}">
          <span>${DL.ico(x.icon)}</span> ${x.label}${x.d ? ` <small class="muted">${n}</small>` : ''}
          ${scored ? `<span class="tab-score ${p[key] == null ? '' : DL.gradeOf(p[key]).c}">${p[key] == null ? '–' : p[key] + '%'}</span>` : ''}</a>`;
      }).join('')}</nav>`;
  }
  function nextLink(t, tab) {
    const order = TABS.filter(x => x.id !== 'game' || t.game).map(x => x.id);
    const i = order.indexOf(tab);
    if (i < order.length - 1) {
      const n = TABS.find(x => x.id === order[i + 1]);
      return linkBtn(`Next: ${DL.ico(n.icon)} ${n.label} →`, `#/topic/${t.id}/${n.id}`, 'primary');
    }
    const nt = DL.TOPICS[DL.TOPICS.indexOf(t) + 1];
    return nt ? linkBtn(`Next topic: ${DL.ico(nt.icon)} ${esc(nt.title)} →`, `#/topic/${nt.id}`, 'primary') : linkBtn(DL.icon('trophy') + ' Challenges →', '#/challenges', 'primary');
  }

  /* "Understand it first": plain-language explanation from js/data/explain_*.js
     { idea, when: [[heading, text, example]], lists: [{ title, items, note }], how: [steps], mistakes: [[wrong, right, why]] } */
  function explainHTML(X) {
    const ex = e => e ? `<div class="ex">${e}</div>` : '';
    return `<section class="explain">
      <h2>${DL.icon('compass')} Understand it first</h2>
      ${X.idea ? `<div class="x-idea">${X.idea}</div>` : ''}
      ${X.when ? `<h3>${DL.icon('pin')} ${X.whenTitle || 'When do you need it?'}</h3><ol class="x-when">${X.when.map(w => `<li><b>${w[0]}</b><div>${w[1] || ''}</div>${ex(w[2])}</li>`).join('')}</ol>` : ''}
      ${(X.lists || []).map(L => `<h3>${DL.icon('book-open-text')} ${L.title}</h3>${L.note ? `<p class="muted">${L.note}</p>` : ''}<div class="x-list">${L.items.map(i => `<span>${i}</span>`).join('')}</div>`).join('')}
      ${X.how ? `<h3>${DL.icon('wrench')} ${X.howTitle || 'How to build it – step by step'}</h3><ol class="x-how">${X.how.map(s => `<li>${s}</li>`).join('')}</ol>` : ''}
      ${X.mistakes ? `<h3>${DL.icon('triangle-alert')} Typical mistakes</h3><div class="x-mist">${X.mistakes.map(m => `<div class="x-m"><div class="x-wrong">${DL.icon('x')} ${m[0]}</div><div class="x-right">${DL.icon('check')} ${m[1]}</div><div class="x-why">${m[2] || ''}</div></div>`).join('')}</div>` : ''}
    </section>`;
  }

  function renderLearn(t, box) {
    const ex = t.examples || [];
    const X = (window.EXPLAIN || {})[t.id];
    box.innerHTML = `${X ? explainHTML(X) + '<h2 class="ref-head">' + DL.icon('table') + ' Tables and details</h2>' : ''}<div class="rules">${t.rules}</div>
      ${ex.length ? `<div class="examples"><h3>${DL.icon('messages-square')} Examples <button class="btn ghost small-btn" id="playAll">${DL.icon('play')} Listen to all</button>
        <label class="toggle small"><input type="checkbox" id="hideEn"> hide English (test yourself)</label></h3>
        <ul class="ex-list">${ex.map((x, i) => `<li data-i="${i}"><button class="speak">${DL.icon('volume-2')}</button><div><div class="ex-de">${x[0]}</div><div class="ex-en">${esc(x[1])}</div>${x[2] ? `<div class="ex-note">${DL.icon('lightbulb')} ${x[2]}</div>` : ''}</div></li>`).join('')}</ul></div>` : ''}`;
    const strip = s => s.replace(/<[^>]+>/g, '');
    $$('.ex-list li', box).forEach(li => {
      const x = ex[+li.dataset.i];
      $('.speak', li).onclick = () => DL.speak(strip(x[0]));
    });
    let player = null;
    const pa = $('#playAll', box);
    if (pa) pa.onclick = () => {
      if (player) { player.stop(); player = null; pa.innerHTML = DL.icon('play') + ' Listen to all'; return; }
      pa.innerHTML = DL.icon('square') + ' Stop';
      const lis = $$('.ex-list li', box);
      player = DL.speakLines(ex.map(x => ({ t: strip(x[0]) })), {
        gap: 700,
        onLine: i => lis.forEach((li, j) => li.classList.toggle('reading', i === j)),
        onDone: () => { player = null; pa.innerHTML = DL.icon('play') + ' Listen to all'; lis.forEach(li => li.classList.remove('reading')); }
      });
    };
    DL.onLeave(() => player && player.stop());
    const he = $('#hideEn', box);
    if (he) he.onchange = () => box.classList.toggle('hide-en', he.checked);
    $$('.explain .ex', box).forEach(x => {
      x.title = 'Click to listen';
      x.addEventListener('click', () => DL.speak(x.textContent.replace(/[\u2714\u2718→|]/g, ' ')));
    });
    $$('.rules td', box).forEach(td => {
      td.title = 'Click to listen';
      td.addEventListener('click', () => DL.speak(td.textContent.replace(/[*→/|]/g, ' ')));
    });
    const a = h('<div class="actions center learn-actions"></div>');
    DL.DIFFS.forEach(D => {
      if ((t[D.key] || []).length) a.appendChild(linkBtn(`${DL.ico(D.icon)} Practise: ${D.de}`, `#/topic/${t.id}/${D.key}`, D.d === 1 ? 'primary big' : 'big'));
    });
    box.appendChild(a);
  }

  function renderPractice(t, box, d) {
    const D = DL.DIFFS[d - 1];
    const items = DL.itemsOf(t, d);
    const best = (DL.state.topics[t.id] || {})['d' + d];
    const desc = {
      1: 'Recognise the forms: short sentences, one gap, clear hints.',
      2: 'Use the rules in everyday sentences: several gaps, fewer hints, word order.',
      3: 'Exam-level challenges: tricky exceptions, combined rules, transformations and sentence building.'
    }[d];
    if (!items.length) { box.innerHTML = '<p>No exercises at this level yet.</p>'; return; }
    const kinds = {};
    items.forEach(x => { const k = DL.kindOf(x); kinds[k] = (kinds[k] || 0) + 1; });
    const kindLabel = { mcq: 'multiple choice', fill: 'fill in', order: 'sentence building' };
    DL.runSession(box, shuffle(items), {
      title: `${DL.ico(D.icon)} ${D.de} · ${D.en}`, hints: true,
      intro: `<p>${desc}</p><p class="muted">${items.length} questions: ${Object.entries(kinds).map(([k, n]) => `${n} ${kindLabel[k] || k}`).join(', ')} · ${D.xp} XP per correct answer${best != null ? ` · your best: <b>${best}%</b>` : ''}</p>
        <p class="muted small">Tip: read the <b>Learn</b> tab first. Stuck? Use <b>${DL.icon('lightbulb')} Hint</b> (half XP for that question). After a wrong answer you can open the rule right there.</p>`,
      onFinish(pct, st, res) {
        const info = DL.recordBest('topics', t.id, 'd' + d, pct);
        res.innerHTML = DL.resultHTML(pct, info, `${st.correct} of ${st.total} correct`);
        const a = h('<div class="actions"></div>');
        a.appendChild(button(DL.icon('rotate-ccw') + ' Try again', '', () => renderPractice(t, box, d)));
        a.appendChild(nextLink(t, D.key));
        res.appendChild(a);
        if (DL.isMastered(t.id)) res.appendChild(h('<div class="fbbox ok">' + DL.icon('star') + ' Topic mastered! Every part is at 80% or more.</div>'));
      }
    });
  }

  function renderGame(t, box) {
    if (!t.game) { box.innerHTML = '<p>No game for this topic.</p>'; return; }
    DL.afterGame = a => a.appendChild(nextLink(t, 'game'));
    DL.playGame(box, t.game, pct => DL.recordBest('topics', t.id, 'game', pct), () => renderGame(t, box));
  }

  /* ---------------- start here: how to use the app well ----------------
     Method only: no time estimates, routines or official exam rules. */
  function showHow() {
    const lvl = DL.planLevel();
    const hasPlan = DL.state.plan && !DL.state.plan.skipped;
    const step = (n, ico, title, text, links) => `<div class="hw-step"><span class="hw-n">${n}</span><span class="hw-ico">${ico}</span>
      <b>${title}</b><p>${text}</p><div class="hw-links">${links.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div></div>`;
    const need = (feel, todo, href, where) => `<a class="hw-need" href="${href}"><span class="hw-feel">${feel}</span><span class="hw-todo">${todo}</span><span class="hw-where">${where} ›</span></a>`;
    $('#main').innerHTML = DL.pageHead(DL.icon('lightbulb'), 'Start here', 'How to get the most out of Schnell Deutsch, explained the way a good teacher would.', '', 'Start here') + `
    <div class="card hw-idea">
      <h2>The whole idea in one sentence</h2>
      <p class="hw-big">Learn a little, practise it straight away, test it the way the exam does, and fix what went wrong. Then repeat.</p>
      <div class="hw-loop">
        ${step(1, DL.icon('book-open-text'), 'Learn', 'One grammar topic or a few new words at a time. Small pieces stick, big piles don\'t.', [['#/grammar', 'Grammar'], ['#/vocab', 'Vocabulary'], ['#/stories', 'Stories']])}
        ${step(2, DL.icon('zap'), 'Practise', 'Use it at once: answer, listen, say it out loud. Understanding is not the same as being able to do it.', [['#/daily', 'Daily Mix'], ['#/listen', 'Listening'], ['#/speak', 'Speaking']])}
        ${step(3, DL.icon('target'), 'Test', 'Check yourself in the exam format. The score tells you where you really are, not where you feel you are.', [['#/prep/' + lvl, 'Exam Center'], ['#/challenges', 'Challenges']])}
        ${step(4, DL.icon('wrench'), 'Fix', 'Every wrong answer is saved. Going back to it is the fastest progress you can make.', [['#/mistakes', 'Mistake notebook'], ['#/progress', 'Progress']])}
      </div>
    </div>

    <div class="card">
      <h2>Your first three steps</h2>
      <ol class="hw-first">
        <li><b>Pick your level on the Overview.</b> This sets up your plan for that level. Not sure? Start one level lower; it costs little and builds confidence.</li>
        <li><b>Try one exam part early.</b> A low first score is normal. It shows where to start, nothing more.</li>
        <li><b>Follow <a href="#/today">Today's plan</a>.</b> It mixes words, the next grammar topic, an exam task for your weakest skill, and listening or speaking. You don't have to decide what to study next.</li>
      </ol>
      <div class="hw-cta">${hasPlan ? `<a class="btn primary" href="#/today">${DL.icon('play')} Open my ${lvl} plan</a>` : '<a class="btn primary" href="#/">Pick my level on the Overview →</a>'}</div>
    </div>

    <div class="card">
      <h2>What a good teacher would tell you</h2>
      <div class="hw-tips">
        <div><b>${DL.icon('eye-off')} Answer before you look.</b><span>Trying to remember, even if you fail, teaches more than re-reading the rule. Guess first, then read the explanation.</span></div>
        <div><b>${DL.icon('notebook-pen')} Your mistakes are your lesson plan.</b><span>The questions you got wrong show exactly what to learn next. Clear the Mistake notebook regularly.</span></div>
        <div><b>${DL.icon('volume-2')} Say everything out loud.</b><span>Press ${DL.icon('volume-2')}, listen and repeat. Your mouth has to learn German too, not only your eyes.</span></div>
        <div><b>${DL.icon('repeat')} Little and often beats long and rare.</b><span>Your memory keeps what it meets again and again. Flashcards come back just when you are about to forget them.</span></div>
        <div><b>${DL.icon('trending-up')} Easy means move on.</b><span>When Leicht feels easy, go to Mittel, then Schwer. Learning should feel a little hard.</span></div>
        <div><b>${DL.icon('chart-column')} Look at the numbers, not the feeling.</b><span>The score bars show each skill. Working on the shortest bar first is usually the quickest win.</span></div>
      </div>
    </div>

    <div class="card">
      <h2>When you feel stuck</h2>
      <div class="hw-needs">
        ${need('"I don\'t understand this rule."', 'Read the explanation, then do the Leicht exercises', '#/grammar', 'Grammar')}
        ${need('"I keep forgetting words."', 'Review your due flashcards', '#/vocab', 'Vocabulary')}
        ${need('"Spoken German is too fast."', 'Do dictations, read stories with audio', '#/listen', 'Listening')}
        ${need('"I freeze when I have to speak."', 'Shadow sentences, answer questions out loud', '#/speak', 'Speaking')}
        ${need('"I make the same mistakes."', 'Practise only your wrong answers', '#/mistakes', 'Mistake notebook')}
        ${need('"How do I score on exam-style tasks?"', 'Take a full mock with the timer on', '#/prep/' + lvl, 'Exam Center')}
      </div>
    </div>

    <div class="card hw-role">
      <h2>What this app is, and what it isn't</h2>
      <div class="hw-cols">
        <div><h3>${DL.icon('circle-check')} It is your training partner</h3>
          <p>It gives your learning a target and a structure: clear grammar, words that come back at the right time, practice in all four skills, exam-style tests and a score for each skill.</p></div>
        <div><h3>${DL.icon('handshake')} It works best alongside</h3>
          <ul>
            <li><b>A teacher, course or tandem partner</b>: your writing and speaking are self-assessed here, and a real person can correct what you produce freely.</li>
            <li><b>Real conversations</b>: use what you learn with people as early as you can.</li>
            <li><b>German you enjoy</b>: podcasts, series, music, news. The more German you hear, the easier everything here becomes.</li>
            <li><b>The exam provider's website</b>: for registration, dates and the official rules.</li>
          </ul></div>
      </div>
      <p class="muted small">Want to know why the app is built this way? The <a href="#/guide">Study guide</a> explains the learning principles behind it.</p>
    </div>`;
  }

  /* ---------------- study guide ---------------- */
  function showGuide() {
    const byLvl = L => DL.TOPICS.filter(t => t.level === L).map(t => `<a href="#/topic/${t.id}">${DL.ico(t.icon)} ${esc(t.title)}</a>`).join(' · ');
    $('#main').innerHTML = DL.pageHead(DL.icon('map'), 'Study guide', 'How to get from your first word to B2, and how to use this app for it.', '', 'Study guide') + `
    <div class="card guide">
      <h2>The levels at a glance</h2>
      <p>The levels A1–B2 come from the <i>Common European Framework of Reference for Languages</i> (CEFR). Each level describes what you can <b>do</b> with the language.</p>
      <table class="mini-table guide-table">
        <tr><th>Level</th><th>You can …</th><th>Grammar in this app</th></tr>
        <tr><td><span class="lvl-badge" style="--lc:#1f9d55">A1</span></td><td>introduce yourself, ask and answer simple questions about people, places and things, understand numbers, prices and times, fill in forms.</td><td>${byLvl('A1')}</td></tr>
        <tr><td><span class="lvl-badge" style="--lc:#3d68a8">A2</span></td><td>talk about your daily routine, past events, family, work and shopping, write short messages, understand the main point of short, clear announcements.</td><td>${byLvl('A2')}</td></tr>
        <tr><td><span class="lvl-badge" style="--lc:#e08a00">B1</span></td><td>handle most situations while travelling or at work, describe experiences, dreams and plans, give reasons and opinions, understand the main points of clear standard speech.</td><td>${byLvl('B1')}</td></tr>
        <tr><td><span class="lvl-badge" style="--lc:#c92a2a">B2</span></td><td>understand complex texts and discussions, talk fluently and spontaneously with native speakers, write clear, detailed texts and argue for or against a position.</td><td>${byLvl('B2')}</td></tr>
      </table>
    </div>
    <div class="card guide">
      <h2>Why the app works the way it does</h2>
      <p>The features are built on learning principles that are well supported by research:</p>
      <table class="mini-table">
        <tr><th>Principle</th><th>What it means</th><th>Where you find it</th></tr>
        <tr><td><b>Spaced repetition</b></td><td>Reviewing just before you would forget is far more effective than cramming.</td><td>${DL.icon('layers')} Vocabulary (Leitner boxes), ${DL.icon('zap')} Daily Mix</td></tr>
        <tr><td><b>Retrieval practice</b></td><td>Actively recalling an answer strengthens memory more than re-reading.</td><td>All exercises, reverse flashcards, dictation</td></tr>
        <tr><td><b>Interleaving</b></td><td>Mixing topics forces you to choose the right rule, which builds real understanding.</td><td>${DL.icon('zap')} Daily Mix, ${DL.icon('trophy')} Challenges, mock exams</td></tr>
        <tr><td><b>Comprehensible input</b></td><td>Lots of reading and listening slightly above your level grows vocabulary and grammar intuition.</td><td>${DL.icon('book-open')} Stories, ${DL.icon('headphones')} Listening</td></tr>
        <tr><td><b>Dual coding</b></td><td>Words linked with pictures and sound are remembered better.</td><td>Illustrated stories, audio for every example</td></tr>
        <tr><td><b>Immediate feedback</b></td><td>Knowing at once why an answer is wrong prevents mistakes from becoming habits.</td><td>Explanations after every question, ${DL.icon('notebook-pen')} Mistake notebook</td></tr>
        <tr><td><b>Shadowing</b></td><td>Repeating native-like speech straight away trains pronunciation, rhythm and fluency.</td><td>${DL.icon('mic')} Speaking</td></tr>
        <tr><td><b>Desirable difficulty</b></td><td>Learning that feels a bit hard sticks better: start easy, but don't stay there.</td><td>Leicht → Mittel → Schwer, timed challenges</td></tr>
      </table>
    </div>`;
  }

  /* ---------------- settings ---------------- */
  function showSettings() {
    const S = DL.state.settings;
    const voices = DL.germanVoices();
    $('#main').innerHTML = DL.pageHead(DL.icon('settings'), 'Settings', '', '', 'Settings') + `
    <div class="card settings">
      <label>My target level <select id="sLvl">${DL.LEVELS.map(L => `<option value="${L.id}" ${L.id === S.level ? 'selected' : ''}>${L.name}</option>`).join('')}</select>
        <small class="muted">Used for your plan, the Daily Mix, Word of the Day and suggestions.</small></label>
      <label>Daily goal <select id="sGoal">${[30, 60, 100, 150, 250].map(v => `<option value="${v}" ${v === S.goal ? 'selected' : ''}>${v} XP ${{ 30: '(casual, ~5 min)', 60: '(regular, ~10 min)', 100: '(serious, ~20 min)', 150: '(intense, ~30 min)', 250: '(insane)' }[v]}</option>`).join('')}</select></label>
      <label>Speech speed <span><input type="range" id="sRate" min="0.5" max="1.2" step="0.05" value="${S.rate}"> <b id="rateV">${S.rate}</b> <button class="btn small-btn" id="sTest">${DL.icon('volume-2')} Test</button></span>
        <small class="muted">${voices.length ? 'German voices: ' + voices.map(v => esc(v.name)).join(', ') : DL.icon('triangle-alert') + ' No German voice installed. Windows: Settings → Time & language → Speech → Add voices → Deutsch (Deutschland). Then restart the browser.'}</small></label>
    </div>
    <div class="card settings">
      <h3>Your data</h3>
      <p class="muted">Progress is stored only in this browser on this computer. Make a backup file to move it to another computer or browser.</p>
      <div class="actions"><button class="btn" id="exp">${DL.icon('download')} Export progress</button><label class="btn">${DL.icon('upload')} Import progress<input type="file" id="imp" accept=".json" hidden></label>
      <button class="btn ghost danger" id="reset">Reset all progress</button></div>
    </div>`;
    $('#sLvl').onchange = e => { S.level = e.target.value; if (DL.state.plan) DL.state.plan.level = e.target.value; DL.save(); renderSidebar(); };
    $('#sGoal').onchange = e => { S.goal = +e.target.value; DL.save(); renderHeader(); };
    $('#sRate').oninput = e => { S.rate = +e.target.value; $('#rateV').textContent = S.rate; DL.save(); };
    $('#sTest').onclick = () => DL.speak('Guten Tag! Ich lerne jeden Tag ein bisschen Deutsch.');
    $('#exp').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(DL.state, null, 1)], { type: 'application/json' }));
      a.download = 'schnell-deutsch-progress-' + DL.today() + '.json';
      a.click();
    };
    $('#imp').onchange = e => {
      const f = e.target.files[0];
      if (!f) return;
      f.text().then(txt => {
        try {
          const s = JSON.parse(txt);
          if (!s || !s.topics) throw new Error('bad');
          localStorage.setItem('deutschLernen.v2', JSON.stringify(s));
          location.reload();
        } catch (err) { alert('This file is not a valid progress backup.'); }
      });
    };
    $('#reset').onclick = () => {
      if (confirm('Delete ALL progress (scores, XP, flashcards, streak)? This cannot be undone.')) { DL.resetAll(); route(); }
    };
  }

  /* ---------------- init ---------------- */
  document.addEventListener('keydown', e => {
    if (DL.keyHandler && !(e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'radio' && e.target.type !== 'checkbox')) DL.keyHandler(e);
  });
  $('#menuBtn').onclick = () => document.body.classList.toggle('nav-open');
  $('#tabMenu').onclick = () => document.body.classList.toggle('nav-open');
  $('#scrim').onclick = () => document.body.classList.remove('nav-open');
  window.addEventListener('hashchange', route);
  route();
})();
