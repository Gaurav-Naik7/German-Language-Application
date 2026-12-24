/* =========================================================
   Schnell Deutsch – learning features
   vocabulary (spaced repetition), stories, listening,
   speaking, daily mix, mistake notebook, boss challenges
   ========================================================= */
(function () {
  'use strict';
  const DL = window.DL;
  const { $, $$, esc, h, button, linkBtn, shuffle, pick } = DL;

  DL.pageHead = (icon, title, sub, right, crumbs) => `
    <div class="crumbs"><a href="#/">Home</a>${crumbs ? ' › ' + crumbs : ''}</div>
    <div class="topic-title"><span class="topic-ico">${DL.ico(icon)}</span>
      <div class="topic-title-text"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>
      ${right ? `<div class="topic-grade">${right}</div>` : ''}</div>`;
  DL.levelTabs = (active, base, extraAll) => `<nav class="lvl-tabs">${extraAll ? `<a href="${base}/all" class="${active === 'all' ? 'active' : ''}">All</a>` : ''}${DL.LEVELS.map(L =>
    `<a href="${base}/${L.id}" class="${active === L.id ? 'active' : ''}" style="--lc:${L.color}">${L.id}</a>`).join('')}</nav>`;

  /* =========================================================
     VOCABULARY – Leitner spaced repetition
     window.VOCAB = [{ level, theme, icon, words: [[de, en, example?, exampleEn?], …] }]
     ========================================================= */
  const INTERVALS = [0, 1, 3, 7, 16, 35]; // days for box 0..5
  DL.allWords = () => {
    if (DL._words) return DL._words;
    const out = [];
    DL.VOCAB.forEach(deck => deck.words.forEach(w => out.push({
      key: deck.level + '|' + w[0], de: w[0], en: w[1], ex: w[2] || '', exEn: w[3] || '', level: deck.level, theme: deck.theme, icon: deck.icon
    })));
    return (DL._words = out);
  };
  /* number of words of a level (Pro decks that are not loaded carry their count) */
  DL.wordCount = level => DL.VOCAB.filter(d => d.level === level).reduce((a, d) => a + (d._pro ? d._n : d.words.length), 0);
  /* learned words (box 3+) of a level; while Pro decks are not loaded, counted from the saved progress */
  DL.learnedCount = level => DL.VOCAB.some(d => d._pro && d.level === level)
    ? Object.keys(DL.state.srs).filter(k => k.startsWith(level + '|') && (DL.state.srs[k] || {}).box >= 3).length
    : DL.allWords().filter(w => w.level === level && (DL.state.srs[w.key] || {}).box >= 3).length;
  /* the same pick for everyone on the same day; changes at midnight */
  const hashStr = x => { let n = 0; for (const c of x) n = (n * 31 + c.charCodeAt(0)) >>> 0; return n; };
  DL.dayPick = (arr, salt) => arr.length ? arr[hashStr(DL.today() + (salt || '')) % arr.length] : null;
  DL.wordOfDay = level => DL.dayPick(DL.allWords().filter(w => w.level === level && w.ex), 'w') || DL.dayPick(DL.allWords().filter(w => w.ex), 'w');
  /* Wort des Tages card; compact = one line (Today page) */
  DL.wodHTML = (level, compact) => {
    const w = DL.wordOfDay(level);
    if (!w) return '';
    return `<div class="card wod ${compact ? 'compact' : ''}"><div class="wod-h">${DL.icon('sparkles')} Wort des Tages · ${w.level}</div>
      <div class="wod-w">${esc(w.de)} <button class="speak" data-say="${esc(DL.bareWord(w.de) + '. ' + w.ex)}" title="Listen">${DL.icon('volume-2')}</button></div>
      <div class="muted">${esc(w.en)}</div>
      <div class="wod-ex">„${esc(w.ex)}“<div class="muted small">${esc(w.exEn)}</div></div></div>`;
  };
  /* any element with data-say speaks its text */
  DL.wireSay = root => $$('[data-say]', root).forEach(b => { b.onclick = () => DL.speak(b.dataset.say); });

  DL.deckWords = (level, theme) => DL.allWords().filter(w => w.level === level && (!theme || w.theme === theme));
  const srs = w => DL.state.srs[w.key];
  const isDue = w => { const s = srs(w); return s && s.due <= DL.today(); };
  const isLearned = w => { const s = srs(w); return s && s.box >= 3; };
  DL.dueWords = level => DL.allWords().filter(w => (!level || w.level === level) && isDue(w));
  function grade(w, knew) {
    const s = DL.state.srs[w.key] || { box: 0 };
    s.box = knew ? Math.min(5, s.box + 1) : 1;
    s.due = DL.addDays(DL.today(), knew ? INTERVALS[s.box] : 0);
    s.seen = (s.seen || 0) + 1;
    DL.state.srs[w.key] = s;
    DL.state.act.vocab = DL.today();
    DL.save();
  }
  /* the noun's article, if the entry is a noun: "der Tisch, -e" → der */
  DL.articleOf = de => { const m = de.match(/^(der|die|das)\s/); return m ? m[1] : null; };
  DL.bareWord = de => de.replace(/,.*$/, '').replace(/\s*\(.*?\)/g, '').trim();
  /* the spoken form of an entry: drop plural notes like ", -e" */
  const sayWord = de => DL.bareWord(de);

  DL.showVocab = (level, theme) => {
    level = level || DL.state.settings.level || 'A1';
    if (DL.proLevelGate(level, () => DL.showVocab(level, theme))) return;
    const main = $('#main');
    const dueAll = DL.dueWords().length;
    const totalLearned = DL.allWords().filter(isLearned).length;
    if (!theme) {
      const decks = DL.VOCAB.filter(d => d.level === level);
      main.innerHTML = DL.pageHead(DL.icon('layers'), 'Wortschatz · Vocabulary',
        'Flashcards with <b>spaced repetition</b>: words you know come back after longer and longer breaks; words you forget come back soon. A few minutes every day beats one long session.',
        `<div class="big-num">${totalLearned}</div><small>words learned<br>(box 3+)</small>`, 'Vocabulary') +
        `<div class="today-row">${DL.wodHTML(level)}<div class="card due-card">
          <div><b>${DL.icon('repeat')} ${dueAll} card${dueAll === 1 ? '' : 's'} due today</b><div class="muted small">Reviewing on time is what moves words into long-term memory.</div></div>
          <div class="due-actions"></div></div></div>
         ${DL.levelTabs(level, '#/vocab')}
         <section class="deck-grid">${decks.map(d => {
          const ws = DL.deckWords(level, d.theme);
          const learned = ws.filter(isLearned).length, seen = ws.filter(w => srs(w)).length, due = ws.filter(isDue).length;
          return `<a class="deck" href="#/vocab/${level}/${encodeURIComponent(d.theme)}">
            <div class="deck-ico" style="--tc:${DL.levelColor(d.level)}">${DL.ico(d.icon)}</div><div class="deck-t">${esc(d.theme)}</div>
            <div class="muted small">${ws.length} words · ${seen} seen${due ? ` · <b class="due">${due} due</b>` : ''}</div>
            <span class="mini-bar"><span style="width:${DL.pctOf(learned, ws.length)}%"></span></span></a>`;
        }).join('')}</section>`;
      DL.wireSay(main);
      const da = $('.due-actions', main);
      const rb = button(`${DL.icon('play')} Review all due (${dueAll})`, 'primary', () => flashcards(DL.dueWords(), 'All due cards', () => DL.showVocab(level)));
      rb.disabled = !dueAll;
      da.appendChild(rb);
      return;
    }
    const ws = DL.deckWords(level, theme);
    const deck = DL.VOCAB.find(d => d.level === level && d.theme === theme);
    const nouns = ws.filter(w => DL.articleOf(w.de));
    main.innerHTML = DL.pageHead(deck.icon, esc(theme), `${level} · ${ws.length} words`, '', `<a href="#/vocab/${level}">Vocabulary</a> › ${level}`) +
      `<div class="mode-grid">
        <button class="mode" data-m="cards"><span>${DL.icon('layers')}</span><b>Flashcards</b><small>Spaced repetition: due + new cards</small></button>
        <button class="mode" data-m="rev"><span>${DL.icon('refresh-cw')}</span><b>Reverse cards</b><small>English → German (harder: you produce the word)</small></button>
        <button class="mode" data-m="quiz"><span>${DL.icon('circle-check')}</span><b>Quick quiz</b><small>Choose the right meaning</small></button>
        <button class="mode" data-m="type"><span>${DL.icon('keyboard')}</span><b>Spell it</b><small>Hear the word and type it</small></button>
        <button class="mode" data-m="memory"><span>${DL.icon('brain')}</span><b>Memory</b><small>Find the pairs</small></button>
        ${nouns.length >= 6 ? '<button class="mode" data-m="art"><span>' + DL.icon('package') + '</span><b>Article sort</b><small>der, die or das?</small></button>' : ''}
      </div>
      <div class="card word-list"><h3>Word list <span class="muted small">(click ${DL.icon('volume-2')} to listen)</span></h3>
        <table class="wl"><tr><th>German</th><th>English</th><th>Example</th><th>Box</th></tr>
        ${ws.map(w => `<tr><td><b>${esc(w.de)}</b> <button class="speak" data-say="${esc(sayWord(w.de))}">${DL.icon('volume-2')}</button></td><td>${esc(w.en)}</td>
          <td class="small">${w.ex ? `${esc(w.ex)} <button class="speak" data-say="${esc(w.ex)}">${DL.icon('volume-2')}</button><br><span class="muted">${esc(w.exEn)}</span>` : ''}</td>
          <td>${srs(w) ? DL.icon('package') + srs(w).box : '<span class="muted">new</span>'}</td></tr>`).join('')}</table></div>
      <div id="panel" class="card panel hidden"></div>`;
    $$('.wl .speak', main).forEach(b => { b.onclick = () => DL.speak(b.dataset.say); });
    const panel = $('#panel', main);
    const back = () => DL.showVocab(level, theme);
    const open = () => { panel.classList.remove('hidden'); panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    $$('.mode', main).forEach(b => {
      b.onclick = () => {
        const m = b.dataset.m;
        if (m === 'cards' || m === 'rev') {
          const due = ws.filter(isDue), fresh = ws.filter(w => !srs(w));
          const list = due.concat(fresh.slice(0, Math.max(0, 12 - due.length)));
          return flashcards(list.length ? list : pick(ws, 12), theme, back, m === 'rev');
        }
        open();
        if (m === 'quiz') vocabQuiz(panel, ws, theme);
        if (m === 'type') {
          const items = pick(ws, 10).map(w => ({ kind: 'dict', say: sayWord(w.de), hint: w.en, e: w.de + ' – ' + w.en, d: 2 }));
          DL.runSession(panel, items, { title: DL.icon('keyboard') + ' Spell it' });
        }
        if (m === 'memory') {
          const g = { type: 'memory', title: 'Memory: ' + theme, instr: 'Flip two cards at a time and find each German word with its English meaning.', pairs: pick(ws, 8).map(w => [sayWord(w.de), w.en]) };
          const run = () => DL.playGame(panel, g, null, run);
          run();
        }
        if (m === 'art') {
          const g = { type: 'sort', title: 'Article sort: ' + theme, instr: 'Click a noun, then the right article box (or drag it).', buckets: ['der', 'die', 'das'],
            items: pick(nouns, 15).map(w => [DL.bareWord(w.de).replace(/^(der|die|das)\s/, ''), DL.articleOf(w.de)]) };
          const run = () => DL.playGame(panel, g, null, run);
          run();
        }
      };
    });
  };

  function vocabQuiz(box, ws, theme) {
    const pool = DL.allWords();
    const items = pick(ws, Math.min(12, ws.length)).map((w, i) => {
      const others = shuffle(ws.filter(x => x !== w)).concat(shuffle(pool.filter(x => x.level === w.level && x !== w)));
      const rev = i % 3 === 2;
      const wrong = [];
      for (const x of others) { const v = rev ? sayWord(x.de) : x.en; if (v !== (rev ? sayWord(w.de) : w.en) && !wrong.includes(v)) wrong.push(v); if (wrong.length === 3) break; }
      return rev
        ? { q: `What is “${w.en}” in German?`, o: [sayWord(w.de)].concat(wrong), d: 2, e: w.ex ? w.ex + ' – ' + w.exEn : '' }
        : { q: sayWord(w.de), o: [w.en].concat(wrong), d: 1, say: sayWord(w.de), e: w.ex ? w.ex + ' – ' + w.exEn : '' };
    });
    DL.runSession(box, items, { title: DL.icon('circle-check') + ' Quick quiz: ' + esc(theme) });
  }

  /* flashcard session (full page) */
  function flashcards(list, title, onDone, reverse) {
    const main = $('#main');
    let queue = shuffle(list), known = 0, again = 0, idx = 0;
    const seenAgain = new Set();
    function show() {
      DL.keyHandler = null;
      if (!queue.length) {
        main.innerHTML = DL.pageHead(DL.icon('layers'), 'Session complete', esc(title), '', 'Vocabulary') +
          `<div class="card center"><div class="big-emoji">${DL.icon('party-popper')}</div><h2>Gut gemacht!</h2>
           <p>${known} remembered · ${again} to practise again. Due cards will come back at the right time.</p><div class="actions center"></div></div>`;
        const a = $('.actions', main);
        a.appendChild(button('← Back', 'primary', onDone));
        if (known >= 5) DL.confetti();
        return;
      }
      const w = queue[0];
      const box = srs(w) ? srs(w).box : 0;
      const front = reverse ? esc(w.en) : esc(w.de);
      main.innerHTML = DL.pageHead(DL.icon('layers'), esc(title), `${queue.length} card${queue.length === 1 ? '' : 's'} left · ${DL.icon('circle-check')} ${known} · ${DL.icon('repeat')} ${again}`, '', 'Vocabulary') +
        `<div class="flash-wrap"><div class="flash">
          <div class="flash-face front-face"><div class="flash-box">${DL.icon('package')} ${box ? 'Box ' + box : 'New'}</div>
            <div class="flash-word">${front}</div>${reverse ? '<div class="muted">Say the German word (with article), then flip.</div>' : ''}</div>
          <div class="flash-face back-face hidden">
            <div class="flash-word">${esc(w.de)} <button class="speak">${DL.icon('volume-2')}</button></div>
            <div class="flash-en">${esc(w.en)}</div>
            ${w.ex ? `<div class="flash-ex">${esc(w.ex)} <button class="speak ex">${DL.icon('volume-2')}</button><div class="muted">${esc(w.exEn)}</div></div>` : ''}
          </div></div>
          <div class="actions center flash-actions"><button class="btn primary big flip">Show answer <kbd>Space</kbd></button></div>
          <p class="muted small center">Be honest with yourself: the system only works if “I knew it” means you really knew it.</p></div>`;
      if (!reverse) DL.speak(sayWord(w.de));
      const acts = $('.flash-actions', main);
      const flip = () => {
        $('.back-face', main).classList.remove('hidden');
        $('.flash', main).classList.add('flipped');
        if (reverse) DL.speak(sayWord(w.de));
        $('.back-face .speak', main).onclick = () => DL.speak(sayWord(w.de));
        const exb = $('.back-face .speak.ex', main);
        if (exb) exb.onclick = () => DL.speak(w.ex);
        acts.innerHTML = '';
        const no = button(DL.icon('x') + ' Again <kbd>1</kbd>', 'big bad-btn', () => answer(false));
        const yes = button(DL.icon('circle-check') + ' I knew it <kbd>2</kbd>', 'big ok-btn', () => answer(true));
        acts.appendChild(no); acts.appendChild(yes);
        DL.keyHandler = e => { if (e.key === '1') answer(false); if (e.key === '2') answer(true); };
      };
      $('.flip', main).onclick = flip;
      DL.keyHandler = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
      function answer(k) {
        queue.shift();
        if (k) {
          if (!seenAgain.has(w.key)) grade(w, true);
          known++;
          DL.addXP(seenAgain.has(w.key) ? 2 : 4);
        } else {
          grade(w, false);
          again++;
          seenAgain.add(w.key);
          queue.splice(Math.min(queue.length, 3), 0, w); // see it again soon
        }
        idx++;
        show();
      }
    }
    show();
  }

  /* =========================================================
     STORIES – illustrated graded readers with quiz
     ========================================================= */
  DL.showStories = level => {
    level = level || 'all';
    if (DL.proLevelGate(level, () => DL.showStories(level))) return;
    const list = DL.STORIES.filter(s => level === 'all' || s.level === level);
    $('#main').innerHTML = DL.pageHead(DL.icon('book-open'), 'Geschichten · Stories',
      'Short illustrated stories at your level. Read (or just listen), tap underlined words for help, then answer a few questions. Lots of easy, interesting input is one of the best-researched ways to grow vocabulary and feel for grammar.', '', 'Stories') +
      DL.levelTabs(level, '#/stories', true) +
      `<section class="story-grid">${list.map(s => {
        const sc = DL.state.stories[s.id];
        return `<a class="story-card" href="#/story/${s.id}">
          ${DL.sceneHTML(s.pages[0].scene, 'thumb')}
          <div class="story-meta"><span class="pill lvl-${s.level}">${s.level}</span>${DL.proPill(DL.isProLevel(s.level))}${sc != null ? DL.gradeBadge(sc, 'sm') : ''}</div>
          <div class="tc-title">${DL.ico(s.icon)} ${esc(s.title)}</div><div class="tc-sum">${esc(s.summary)}</div></a>`;
      }).join('')}</section>`;
  };

  DL.showStory = id => {
    const s = DL.STORIES.find(x => x.id === id);
    if (!s) return DL.showStories();
    if (DL.proLevelGate(s.level, () => DL.showStory(id))) return;
    const main = $('#main');
    let page = 0, player = null, listenOnly = false;
    const glossKeys = Object.keys(s.glossary || {}).sort((a, b) => b.length - a.length);
    function markup(text) {
      // split into sentences, mark glossary words
      const sentences = text.match(/[^.!?…]+[.!?…]+["“”]?|[^.!?…]+$/g) || [text];
      return sentences.map((sen, k) => {
        let html = esc(sen.trim());
        glossKeys.forEach(g => {
          const re = new RegExp('(^|[^\\wäöüÄÖÜß])(' + g.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?=[^\\wäöüÄÖÜß]|$)', 'g');
          html = html.replace(re, (m, pre, w) => `${pre}<span class="gl" data-g="${esc(g)}">${w}</span>`);
        });
        return `<span class="sen" data-k="${k}">${html}</span>`;
      }).join(' ');
    }
    function sentencesOf(text) { return (text.match(/[^.!?…]+[.!?…]+["“”]?|[^.!?…]+$/g) || [text]).map(x => x.trim()); }
    function render() {
      if (player) { player.stop(); player = null; }
      const p = s.pages[page];
      main.innerHTML = DL.pageHead(s.icon, esc(s.title), `${s.level} · page ${page + 1} of ${s.pages.length}`, '', `<a href="#/stories">Stories</a>`) +
        `<div class="card story">
          ${DL.sceneHTML(p.scene)}
          <div class="story-tools">
            <button class="btn read">${DL.icon('volume-2')} Read aloud</button>
            <button class="btn ghost tr">${DL.icon('languages')} Translation</button>
            <label class="toggle"><input type="checkbox" class="lo" ${listenOnly ? 'checked' : ''}> ${DL.icon('headphones')} Listen only (hide text)</label>
          </div>
          <div class="story-text ${listenOnly ? 'blurred' : ''}">${markup(p.text)}</div>
          <div class="story-en hidden">${esc(p.en || '')}</div>
          <div class="gloss-pop hidden"></div>
          <div class="story-nav">
            <button class="btn prev" ${page ? '' : 'disabled'}>← Back</button>
            <span class="dots">${s.pages.map((_, k) => `<i class="${k === page ? 'on' : ''}"></i>`).join('')}</span>
            ${page < s.pages.length - 1 ? '<button class="btn primary next">Next page →</button>' : '<button class="btn primary quiz">Quiz time ' + DL.icon('circle-check') + '</button>'}
          </div></div>
          ${s.glossary ? `<details class="card gloss-list"><summary><b>${DL.icon('book-open-text')} Word help for this story</b></summary><div class="gl-grid">${Object.entries(s.glossary).map(([k, v]) => `<span><b>${esc(k)}</b> – ${esc(v)}</span>`).join('')}</div></details>` : ''}`;
      const pop = $('.gloss-pop', main);
      $$('.gl', main).forEach(g => {
        g.onclick = e => {
          e.stopPropagation();
          const key = g.dataset.g;
          pop.innerHTML = `<b>${esc(key)}</b> – ${esc(s.glossary[key])}`;
          pop.appendChild(DL.speakBtn(key));
          pop.classList.remove('hidden');
          DL.speak(key);
        };
      });
      $$('.sen', main).forEach(x => { x.title = 'Click to hear this sentence'; x.ondblclick = () => DL.speak(x.textContent); });
      $('.read', main).onclick = () => {
        if (player) { player.stop(); player = null; $('.read', main).innerHTML = DL.icon('volume-2') + ' Read aloud'; $$('.sen', main).forEach(x => x.classList.remove('reading')); return; }
        $('.read', main).innerHTML = DL.icon('square') + ' Stop';
        const lines = sentencesOf(p.text).map(t => {
          const m = t.match(/^[„"]|^–/); // dialogue lines get a different voice
          return { t, who: m ? (p.voice || 'F') : 'N' };
        });
        player = DL.speakLines(lines, {
          gap: 250,
          onLine: k => { $$('.sen', main).forEach((x, j) => x.classList.toggle('reading', j === k)); },
          onDone: () => { player = null; const rb = $('.read', main); if (rb) rb.innerHTML = DL.icon('volume-2') + ' Read aloud'; $$('.sen', main).forEach(x => x.classList.remove('reading')); }
        });
      };
      $('.tr', main).onclick = () => $('.story-en', main).classList.toggle('hidden');
      $('.lo', main).onchange = e => { listenOnly = e.target.checked; $('.story-text', main).classList.toggle('blurred', listenOnly); };
      $('.prev', main).onclick = () => { page--; render(); };
      const nx = $('.next', main);
      if (nx) nx.onclick = () => { page++; render(); window.scrollTo(0, 0); };
      const qz = $('.quiz', main);
      if (qz) qz.onclick = quiz;
      DL.keyHandler = e => {
        if (e.key === 'ArrowRight' && page < s.pages.length - 1) { page++; render(); }
        if (e.key === 'ArrowLeft' && page > 0) { page--; render(); }
      };
    }
    function quiz() {
      if (player) player.stop();
      main.innerHTML = DL.pageHead(s.icon, esc(s.title) + ' – Quiz', 'Answer from memory, or go back to the story if you need to.', '', `<a href="#/stories">Stories</a>`) +
        '<div id="panel" class="card panel"></div>';
      const panel = $('#panel', main);
      const items = s.quiz.map(q => Object.assign({ d: 2 }, q));
      DL.runSession(panel, items, {
        title: DL.icon('circle-check') + ' Story quiz',
        onFinish(pct, st, res) {
          const info = DL.recordBest('stories', s.id, null, pct);
          DL.addXP(10);
          res.innerHTML = DL.resultHTML(pct, info, `${st.correct} of ${st.total} correct`);
          const a = h('<div class="actions"></div>');
          a.appendChild(button(DL.icon('book-open') + ' Read again', '', () => { page = 0; render(); }));
          const next = DL.STORIES[DL.STORIES.indexOf(s) + 1];
          if (next) a.appendChild(linkBtn(`Next story: ${DL.ico(next.icon)} ${esc(next.title)} →`, '#/story/' + next.id, 'primary'));
          else a.appendChild(linkBtn('All stories', '#/stories', 'primary'));
          res.appendChild(a);
        }
      });
    }
    DL.onLeave(() => { if (player) player.stop(); });
    document.addEventListener('click', function closePop(e) {
      const pop = $('.gloss-pop', main);
      if (!pop || !document.body.contains(pop)) { document.removeEventListener('click', closePop); return; }
      if (!e.target.closest('.gloss-pop')) pop.classList.add('hidden');
    });
    render();
  };

  /* =========================================================
     LISTENING – dictation, numbers, prices, times
     ========================================================= */
  const ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  DL.deNum = function deNum(n) {
    if (n < 20) return ONES[n];
    if (n < 100) { const o = n % 10, t = Math.floor(n / 10); return (o ? (o === 1 ? 'ein' : ONES[o]) + 'und' : '') + TENS[t]; }
    if (n < 1000) { const hd = Math.floor(n / 100), r = n % 100; return (hd === 1 ? 'ein' : ONES[hd]) + 'hundert' + (r ? deNum(r) : ''); }
    const th = Math.floor(n / 1000), r = n % 1000;
    return (th === 1 ? 'ein' : deNum(th)) + 'tausend' + (r ? deNum(r) : '');
  };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const hourWord = x => { x = ((x - 1) % 12) + 1; return x === 1 ? 'eins' : ONES[x]; };
  function timeItem() {
    const hr = rnd(1, 12), m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55], 1)[0];
    const nx = hr + 1;
    const phrase = {
      0: (hr === 1 ? 'ein' : ONES[hr]) + ' Uhr', 5: 'fünf nach ' + hourWord(hr), 10: 'zehn nach ' + hourWord(hr), 15: 'Viertel nach ' + hourWord(hr),
      20: 'zwanzig nach ' + hourWord(hr), 25: 'fünf vor halb ' + hourWord(nx), 30: 'halb ' + hourWord(nx), 35: 'fünf nach halb ' + hourWord(nx),
      40: 'zwanzig vor ' + hourWord(nx), 45: 'Viertel vor ' + hourWord(nx), 50: 'zehn vor ' + hourWord(nx), 55: 'fünf vor ' + hourWord(nx)
    }[m];
    const fmt = (H, M) => ((H - 1 + 12) % 12 + 1) + ':' + String(M).padStart(2, '0');
    const right = fmt(hr, m);
    const cands = [fmt(hr + 1, m), fmt(hr, (m + 30) % 60), fmt(hr - 1, m), fmt(hr, 60 - m === 60 ? 0 : 60 - m), fmt(hr + 1, (m + 30) % 60)];
    const wrong = [...new Set(cands.filter(x => x !== right))].slice(0, 3);
    return { q: 'Wie spät ist es?', say: 'Es ist ' + phrase + '.', o: [right].concat(wrong), e: `„${phrase}“ = ${right}. Remember: “halb vier” means half an hour BEFORE four (3:30).`, d: 2, tag: 'Time' };
  }
  function priceItem() {
    const e = rnd(1, 99), c = pick([0, 10, 20, 49, 50, 79, 90, 95, 99, 5, 25], 1)[0];
    const say = DL.deNum(e) + ' Euro' + (c ? ' ' + DL.deNum(c) : '');
    const ans = e + ',' + String(c).padStart(2, '0') + ' €';
    return { kind: 'dict', digits: true, say: 'Das kostet ' + say + '.', ans, hint: 'type the price in digits, e.g. 4,50', e: say + ' = ' + ans, d: 1, tag: 'Price' };
  }
  function numberItem(max) {
    const n = rnd(13, max);
    return { kind: 'dict', digits: true, say: String(n), ans: String(n), hint: 'type the number in digits', e: n + ' = ' + DL.deNum(n) + '. German says the ones before the tens: 47 = sieben·und·vierzig.', d: n > 100 ? 2 : 1, tag: 'Number' };
  }
  function phoneItem() {
    const digits = '0' + rnd(1, 9) + Array.from({ length: rnd(6, 8) }, () => rnd(0, 9)).join('');
    const say = digits.split('').map(x => x === '2' ? 'zwo' : ONES[+x]).join(', ');
    return { kind: 'dict', digits: true, say, ans: digits, hint: 'type the phone number (digits only)', e: 'Germans often say “zwo” instead of “zwei” on the phone so that it is not confused with “drei”.', d: 2, tag: 'Phone' };
  }
  function clockItem() {
    const H = rnd(0, 23), M = rnd(0, 59);
    const say = (H === 1 ? 'ein' : DL.deNum(H)) + ' Uhr' + (M ? ' ' + DL.deNum(M) : '');
    const ans = String(H).padStart(2, '0') + ':' + String(M).padStart(2, '0');
    return { kind: 'dict', digits: true, say: 'Der Zug fährt um ' + say + '.', ans, hint: 'type the time as hh:mm (24-hour)', e: say + ' = ' + ans + ' (official 24-hour time, used for timetables)', d: 2, tag: 'Timetable' };
  }
  DL.numberItems = (n, mix) => {
    const gens = mix || [() => numberItem(99), () => numberItem(999), priceItem, timeItem, clockItem, phoneItem];
    return Array.from({ length: n }, (_, i) => gens[i % gens.length]());
  };
  /* sentences for dictation & shadowing: topic examples + story sentences */
  DL.sentencesFor = level => {
    const out = [];
    DL.TOPICS.filter(t => t.level === level).forEach(t => (t.examples || []).forEach(x => out.push({ de: x[0], en: x[1], src: t.title })));
    DL.STORIES.filter(s => s.level === level).forEach(s => s.pages.forEach(p => {
      (p.text.match(/[^.!?]+[.!?]/g) || []).forEach(t => { t = t.trim(); if (t.split(' ').length >= 4 && t.split(' ').length <= 14 && !/[„“"–]/.test(t)) out.push({ de: t, en: '', src: s.title }); });
    }));
    return out;
  };

  DL.showListening = (level) => {
    level = level || DL.state.settings.level || 'A1';
    if (DL.proLevelGate(level, () => DL.showListening(level))) return;
    const main = $('#main');
    const L = DL.state.listen;
    main.innerHTML = DL.pageHead(DL.icon('headphones'), 'Hörtraining · Listening',
      'Train your ear in small, focused steps. Numbers, prices and times come up in every exam\'s listening part, so practise them until they are automatic.', '', 'Listening') +
      DL.levelTabs(level, '#/listen') +
      `<div class="mode-grid">
        <button class="mode" data-m="num"><span>${DL.icon('hash')}</span><b>Numbers, prices & times</b><small>Hear it, write it in digits. Best: ${L.num == null ? '–' : L.num + '%'}</small></button>
        <button class="mode" data-m="clock"><span>${DL.icon('clock')}</span><b>Wie spät ist es?</b><small>Informal clock times (halb, Viertel …). Best: ${L.clock == null ? '–' : L.clock + '%'}</small></button>
        <button class="mode" data-m="dict"><span>${DL.icon('pen-line')}</span><b>Dictation ${level}</b><small>Listen to a sentence and type it. Best: ${L['dict' + level] == null ? '–' : L['dict' + level] + '%'}</small></button>
        <button class="mode" data-m="story"><span>${DL.icon('book-open')}</span><b>Story listening</b><small>Open a story and tick “Listen only”.</small></button>
        <button class="mode" data-m="exam"><span>${DL.icon('graduation-cap')}</span><b>Exam listening</b><small>Hören parts of the ${level} mock exam.</small></button>
      </div>
      <div class="tip">${DL.icon('volume-2')} <b>Voices:</b> ${DL.germanVoices().length ? `${DL.germanVoices().length} German voice(s) found on this computer.` : 'No German voice found. Install one in Windows: Settings → Time & language → Speech → Add voices → Deutsch.'}
      Speed can be changed in <a href="#/settings">Settings</a>.</div>
      <div id="panel" class="card panel hidden"></div>`;
    const panel = $('#panel', main);
    const open = () => { panel.classList.remove('hidden'); panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    $$('.mode', main).forEach(b => {
      b.onclick = () => {
        const m = b.dataset.m;
        if (m === 'story') { location.hash = '#/stories/' + level; return; }
        if (m === 'exam') { location.hash = '#/exam/' + level + '/hoeren'; return; }
        open();
        if (m === 'num') {
          DL.runSession(panel, DL.numberItems(12), {
            title: DL.icon('hash') + ' Numbers, prices & times',
            onFinish(pct, st, res) { const info = DL.recordBest('listen', 'num', null, pct); res.innerHTML = DL.resultHTML(pct, info, `${st.correct} of ${st.total} correct`); }
          });
        }
        if (m === 'clock') {
          DL.runSession(panel, Array.from({ length: 10 }, timeItem), {
            title: DL.icon('clock') + ' Wie spät ist es?',
            intro: `<table class="mini-table"><tr><th>Informal</th><th>Time</th></tr>
              <tr><td>Viertel nach drei</td><td>3:15</td></tr><tr><td>halb vier</td><td><b>3:30</b> (half <i>to</i> four!)</td></tr>
              <tr><td>Viertel vor vier</td><td>3:45</td></tr><tr><td>fünf vor halb vier</td><td>3:25</td></tr><tr><td>fünf nach halb vier</td><td>3:35</td></tr>
              <tr><td>zehn vor vier</td><td>3:50</td></tr></table>`,
            onFinish(pct, st, res) { const info = DL.recordBest('listen', 'clock', null, pct); res.innerHTML = DL.resultHTML(pct, info, `${st.correct} of ${st.total} correct`); }
          });
        }
        if (m === 'dict') {
          const pool = DL.sentencesFor(level);
          const items = pick(pool, 8).map(x => ({ kind: 'dict', say: x.de, hint: x.en || '', d: 2, tag: x.src }));
          DL.runSession(panel, items, {
            title: DL.icon('pen-line') + ' Dictation ' + level,
            intro: '<p>You will hear 8 sentences. Play each one as often as you like. Capital letters and punctuation are not checked, but spelling and umlauts are (you may type ae/oe/ue/ss).</p>',
            onFinish(pct, st, res) { const info = DL.recordBest('listen', 'dict' + level, null, pct); res.innerHTML = DL.resultHTML(pct, info, `${st.correct} of ${st.total} sentences perfect`); }
          });
        }
      };
    });
  };

  /* =========================================================
     SPEAKING – shadowing and answering questions aloud
     ========================================================= */
  const QUESTIONS = {
    A1: [
      ['Wie heißen Sie?', 'Ich heiße Anna Novak.'], ['Woher kommen Sie?', 'Ich komme aus Polen, aus Krakau.'],
      ['Wo wohnen Sie?', 'Ich wohne in Hamburg.'], ['Welche Sprachen sprechen Sie?', 'Ich spreche Polnisch, Englisch und ein bisschen Deutsch.'],
      ['Was sind Sie von Beruf?', 'Ich bin Krankenpflegerin.'], ['Was sind Ihre Hobbys?', 'Ich lese gern und ich spiele Fußball.'],
      ['Wie alt sind Sie?', 'Ich bin 29 Jahre alt.'], ['Was trinken Sie gern?', 'Ich trinke gern Kaffee mit Milch.'],
      ['Haben Sie Geschwister?', 'Ja, ich habe einen Bruder und eine Schwester.'], ['Wann stehen Sie auf?', 'Ich stehe um halb sieben auf.']
    ],
    A2: [
      ['Was haben Sie letztes Wochenende gemacht?', 'Am Samstag habe ich mit Freunden gegrillt und am Sonntag bin ich lange spazieren gegangen.'],
      ['Wie sieht Ihr Alltag aus?', 'Ich stehe früh auf, fahre mit dem Bus zur Arbeit und koche abends meistens selbst.'],
      ['Beschreiben Sie Ihre Wohnung.', 'Meine Wohnung hat zwei Zimmer, eine kleine Küche und einen Balkon. Sie ist hell, aber leider ein bisschen laut.'],
      ['Wohin möchten Sie gern reisen? Warum?', 'Ich möchte gern nach Norwegen reisen, weil ich die Natur und die Fjorde sehen will.'],
      ['Was essen Sie gern zum Frühstück?', 'Zum Frühstück esse ich gern Müsli mit Obst und trinke einen Tee.'],
      ['Wie feiern Sie Ihren Geburtstag?', 'Normalerweise lade ich meine Familie zum Essen ein. Manchmal machen wir auch eine kleine Party.']
    ],
    B1: [
      ['Wie lernen Sie am liebsten Deutsch und warum?', 'Am liebsten lerne ich mit Serien, weil ich dabei hören kann, wie die Leute wirklich sprechen. Außerdem übe ich jeden Tag zehn Minuten Wortschatz.'],
      ['Erzählen Sie von einer Reise, die Sie nie vergessen.', 'Vor drei Jahren bin ich mit meiner Schwester durch Portugal gereist. Besonders schön war Lissabon, aber leider wurde mir dort mein Handy gestohlen.'],
      ['Was sind Vor- und Nachteile vom Homeoffice?', 'Ein Vorteil ist, dass man keine Zeit für den Arbeitsweg verliert. Ein Nachteil ist aber, dass man die Kollegen seltener sieht und sich manchmal einsam fühlt.'],
      ['Was würden Sie machen, wenn Sie im Lotto gewinnen würden?', 'Wenn ich im Lotto gewinnen würde, würde ich zuerst meinen Eltern helfen und dann eine lange Reise machen.'],
      ['Wie wichtig ist Ihnen Sport?', 'Sport ist mir ziemlich wichtig. Ich gehe zweimal pro Woche schwimmen, weil ich danach entspannter bin und besser schlafe.']
    ],
    B2: [
      ['Sollte das Studium für alle kostenlos sein?', 'Meiner Ansicht nach sollte das Studium grundsätzlich kostenlos sein, da Bildung nicht vom Einkommen der Eltern abhängen darf. Allerdings müsste der Staat dann mehr investieren.'],
      ['Welche Rolle spielen soziale Medien in Ihrem Leben?', 'Ich nutze soziale Medien vor allem, um mit Freunden im Ausland in Kontakt zu bleiben. Gleichzeitig versuche ich, meine Bildschirmzeit bewusst zu begrenzen.'],
      ['Wie könnte man Städte umweltfreundlicher machen?', 'Zum einen sollte der öffentliche Nahverkehr günstiger werden, zum anderen bräuchte man mehr Grünflächen und sichere Radwege.'],
      ['Ist es sinnvoll, mehrere Sprachen zu lernen?', 'Auf jeden Fall. Wer mehrere Sprachen spricht, hat nicht nur berufliche Vorteile, sondern versteht auch andere Kulturen besser.'],
      ['Sollten Handys an Schulen verboten werden?', 'Ein komplettes Verbot halte ich für übertrieben. Sinnvoller wäre es, klare Regeln zu vereinbaren und Medienkompetenz zu unterrichten.']
    ]
  };
  DL.showSpeaking = level => {
    level = level || DL.state.settings.level || 'A1';
    if (DL.proLevelGate(level, () => DL.showSpeaking(level))) return;
    const main = $('#main');
    const canRec = DL.hasRecognition();
    main.innerHTML = DL.pageHead(DL.icon('mic'), 'Sprechtraining · Speaking',
      '<b>Shadowing</b> means listening to a sentence and repeating it immediately, copying the melody and rhythm. It is a simple, well-tested way to improve pronunciation and fluency.', '', 'Speaking') +
      DL.levelTabs(level, '#/speak') +
      `<div class="tip">${canRec ? DL.icon('mic') + ' Your browser can recognise speech: after you speak, the app shows which words it understood. (In Edge/Chrome this uses an online service.)' : DL.icon('mic') + ' Speech recognition is not available in this browser. You can still record yourself and compare with the model (works offline).'}</div>
      <div class="mode-grid">
        <button class="mode" data-m="shadow"><span>${DL.icon('messages-square')}</span><b>Shadowing</b><small>Listen, repeat, compare</small></button>
        <button class="mode" data-m="qa"><span>${DL.icon('message-circle')}</span><b>Answer questions</b><small>Typical exam questions with model answers</small></button>
        <button class="mode" data-m="exam"><span>${DL.icon('graduation-cap')}</span><b>Exam speaking</b><small>Sprechen tasks of the ${level} mock exam</small></button>
      </div>
      <div id="panel" class="card panel hidden"></div>`;
    const panel = $('#panel', main);
    $$('.mode', main).forEach(b => {
      b.onclick = () => {
        const m = b.dataset.m;
        if (m === 'exam') { location.hash = '#/exam/' + level + '/sprechen'; return; }
        panel.classList.remove('hidden');
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (m === 'shadow') speakDrill(panel, pick(DL.sentencesFor(level), 8).map(x => ({ prompt: x.de, model: x.de, en: x.en })), 'Shadowing ' + level, true);
        if (m === 'qa') speakDrill(panel, shuffle(QUESTIONS[level] || []).map(q => ({ prompt: q[0], model: q[1], ask: true })), 'Answer questions ' + level, false);
      };
    });
  };

  function speakDrill(box, list, title, repeat) {
    let i = 0, sum = 0, scored = 0;
    function show() {
      if (i >= list.length) {
        const pct = scored ? Math.round(sum / scored) : null;
        if (pct != null) DL.recordBest('speak', title, null, pct);
        box.innerHTML = `<div class="panel-head"><h2>${DL.icon('mic')} ${esc(title)}</h2></div><div class="center"><div class="big-emoji">${DL.icon('thumbs-up')}</div>
          <p>Done! ${pct != null ? `Average recognition score: <b>${pct}%</b>.` : ''} Speaking every day, even for 5 minutes, makes a big difference.</p></div>`;
        const a = h('<div class="actions center"></div>');
        a.appendChild(button(DL.icon('rotate-ccw') + ' Again', 'primary', () => { i = 0; sum = 0; scored = 0; list = shuffle(list); show(); }));
        box.appendChild(a);
        return;
      }
      const it = list[i];
      box.innerHTML = `<div class="panel-head"><h2>${DL.icon('mic')} ${esc(title)}</h2></div>
        <div class="quiz-meta"><span>${i + 1} / ${list.length}</span></div>
        <div class="bar"><span style="width:${i / list.length * 100}%"></span></div>
        <div class="speak-card">
          <div class="speak-prompt">${it.ask ? DL.icon('circle-help') + ' ' : ''}${esc(it.prompt)}</div>
          ${it.en ? `<div class="muted">${esc(it.en)}</div>` : ''}
          <div class="listen-row"><button class="btn play">${DL.icon('play')} Listen</button><button class="btn ghost slow">${DL.icon('snail')} Slowly</button></div>
          <div class="listen-row rec-row"></div>
          <div class="speak-out"></div>
          ${it.ask ? `<details class="model"><summary>${DL.icon('lightbulb')} Show a model answer</summary><p>${esc(it.model)}</p></details>` : ''}
        </div>
        <div class="actions"><button class="btn primary nxt">Next →</button></div>`;
      $('.play', box).onclick = () => DL.speak(it.prompt);
      $('.slow', box).onclick = () => DL.speak(it.prompt, { rate: 0.6 });
      DL.later(() => DL.speak(it.prompt), 300);
      const model = $('.model', box);
      if (model) model.addEventListener('toggle', () => { if (model.open) DL.speak(it.model); });
      const row = $('.rec-row', box), out = $('.speak-out', box);
      if (DL.hasRecognition()) {
        const mic = button(DL.icon('mic') + ' Speak now', 'primary big', () => {
          mic.disabled = true; mic.innerHTML = DL.icon('mic') + ' Listening…';
          DL.listen(alts => {
            mic.disabled = false; mic.innerHTML = DL.icon('mic') + ' Try again';
            if (repeat) {
              const best = alts.map(a => DL.compareWords(it.model, a)).sort((a, b) => b.pct - a.pct)[0];
              out.innerHTML = `<div class="fbbox ${best.pct >= 80 ? 'ok' : 'bad'}"><b>${best.pct}%</b> of the words recognised:<div class="diff-line">${best.html}</div><div class="muted small">Heard: “${esc(alts[0])}”</div></div>`;
              if (!it._scored) { it._scored = true; sum += best.pct; scored++; if (best.pct >= 80) DL.addXP(5); }
            } else {
              out.innerHTML = `<div class="fbbox ok">I heard: “${esc(alts[0])}”<div class="muted small">Now compare with the model answer below. Did you answer in a full sentence?</div></div>`;
              if (!it._scored) { it._scored = true; DL.addXP(5); }
            }
          }, err => {
            mic.disabled = false; mic.innerHTML = DL.icon('mic') + ' Speak now';
            out.innerHTML = `<div class="fbbox bad">Speech recognition did not work (${esc(err)}). Check the microphone permission or use “Record” instead.</div>`;
          });
        });
        row.appendChild(mic);
      }
      const R = DL.recorder();
      if (R.supported) {
        const rb = button(DL.icon('circle-dot') + ' Record myself', '', async () => {
          if (rb.dataset.on) {
            const url = await R.stop();
            rb.dataset.on = ''; rb.innerHTML = DL.icon('circle-dot') + ' Record again';
            if (url) {
              out.appendChild(h(`<div class="rec-play"><span class="muted small">Your recording:</span> <audio controls src="${url}"></audio></div>`));
              if (!it._scored && !DL.hasRecognition()) { it._scored = true; DL.addXP(3); }
            }
          } else {
            try { await R.start(); rb.dataset.on = '1'; rb.innerHTML = DL.icon('square') + ' Stop recording'; }
            catch (e) { out.innerHTML = '<div class="fbbox bad">Microphone not available.</div>'; }
          }
        });
        row.appendChild(rb);
      }
      $('.nxt', box).onclick = () => { i++; show(); };
    }
    show();
  }

  /* =========================================================
     DAILY MIX – interleaved review session (~8 minutes)
     ========================================================= */
  DL.buildDailyMix = () => {
    const lvl = DL.state.settings.level || 'A1';
    const items = [];
    // 1. grammar: weakest started topics first, then unstarted topics of the current level
    const lvTopics = DL.TOPICS.filter(t => t.level === lvl);
    const started = DL.TOPICS.filter(t => DL.topicScore(t.id) != null);
    let pool = started.length ? started.slice().sort((a, b) => DL.topicScore(a.id) - DL.topicScore(b.id)).slice(0, 4) : lvTopics.slice(0, 3);
    if (!pool.length) pool = DL.TOPICS.slice(0, 3);
    pool.forEach(t => {
      const sc = DL.topicScore(t.id) || 0;
      const d = sc >= 80 ? 3 : sc >= 55 ? 2 : 1;
      pick(DL.itemsOf(t, d).concat(DL.itemsOf(t, Math.max(1, d - 1))), 2).forEach(x => items.push(x));
    });
    // 2. mistakes from the notebook
    DL.state.mistakes.slice(0, 3).map(DL.itemByRef).filter(Boolean).forEach(x => items.push(x));
    // 3. vocabulary: due words, else new words of the level
    const due = DL.dueWords(lvl);
    const words = (due.length ? pick(due, 4) : pick(DL.allWords().filter(w => w.level === lvl && !DL.state.srs[w.key]), 4));
    const allW = DL.allWords().filter(w => w.level === lvl);
    words.forEach(w => {
      const wrong = pick(allW.filter(x => x.en !== w.en), 3).map(x => x.en);
      items.push({ q: sayWord(w.de), say: sayWord(w.de), o: [w.en].concat(wrong), d: 1, tag: 'Vocabulary', tagIcon: 'layers', e: w.ex ? w.ex + ' – ' + w.exEn : '', _word: w });
    });
    // 4. listening
    const sents = DL.sentencesFor(lvl);
    pick(sents, 1).forEach(x => items.push({ kind: 'dict', say: x.de, hint: x.en, d: 2, tag: 'Dictation', tagIcon: 'headphones' }));
    items.push(pick([priceItem, timeItem, clockItem], 1)[0]());
    // interleave: shuffle, but keep it varied
    return shuffle(items).slice(0, 14);
  };
  DL.showDaily = () => {
    if (DL.proLevelGate(DL.state.settings.level || 'A1', DL.showDaily)) return;
    const main = $('#main');
    const done = DL.state.lastDaily === DL.today();
    main.innerHTML = DL.pageHead(DL.icon('zap'), 'Tagesmix · Daily Mix',
      'A short, mixed session: grammar from your weakest topics, words due for review, items from your mistake notebook and a bit of listening. Mixing topics (“interleaving”) feels harder but makes learning stick.',
      done ? '<div class="big-num">' + DL.icon('circle-check') + '</div><small>done today</small>' : '', 'Daily Mix') + '<div id="panel" class="card panel"></div>';
    const items = DL.buildDailyMix();
    DL.runSession($('#panel', main), items, {
      title: DL.icon('zap') + ' Daily Mix', showTopic: true,
      intro: `<p>${items.length} questions · about 8 minutes · bonus <b>+25 XP</b> when you finish.</p>
        <p class="muted small">Level: <b>${DL.state.settings.level}</b> (change it in <a href="#/settings">Settings</a>).</p>`,
      onFinish(pct, st, res) {
        st.wrong.forEach(w => { if (w._word) { const s = DL.state.srs[w._word.key] || { box: 0 }; s.box = 1; s.due = DL.today(); DL.state.srs[w._word.key] = s; } });
        items.filter(x => x._word && !st.wrong.includes(x)).forEach(x => grade(x._word, true));
        const first = DL.state.lastDaily !== DL.today();
        DL.state.lastDaily = DL.today();
        DL.save();
        if (first) DL.addXP(25);
        res.innerHTML = DL.resultHTML(pct, null, `${st.correct} of ${st.total} correct${first ? ' · +25 XP bonus' : ''}`);
        const a = h('<div class="actions"></div>');
        a.appendChild(button(DL.icon('rotate-ccw') + ' Another mix', '', DL.showDaily));
        a.appendChild(linkBtn('Back to start', '#/', 'primary'));
        res.appendChild(a);
      }
    });
  };

  /* =========================================================
     MISTAKE NOTEBOOK
     ========================================================= */
  DL.showMistakes = () => {
    const main = $('#main');
    const items = DL.state.mistakes.map(DL.itemByRef).filter(Boolean);
    main.innerHTML = DL.pageHead(DL.icon('notebook-pen'), 'Fehlerheft · Mistake notebook',
      'Every question you get wrong lands here. Answer it correctly and it leaves the notebook. Going back to your own mistakes is one of the fastest ways to improve.',
      `<div class="big-num">${items.length}</div><small>open items</small>`, 'Mistakes') + '<div id="panel" class="card panel"></div>';
    const panel = $('#panel', main);
    if (!items.length) {
      panel.innerHTML = '<div class="center"><div class="big-emoji">' + DL.icon('star') + '</div><h2>Your notebook is empty.</h2><p>Practise some topics. Anything you get wrong will appear here.</p></div>';
      return;
    }
    const byTopic = {};
    items.forEach(it => { byTopic[it._topic.id] = (byTopic[it._topic.id] || 0) + 1; });
    panel.innerHTML = `<div class="panel-head"><h2>Open mistakes by topic</h2></div>
      <div class="chips-row">${Object.entries(byTopic).sort((a, b) => b[1] - a[1]).map(([id, n]) => { const t = DL.findTopic(id); return `<a class="chip-link" href="#/topic/${id}">${DL.ico(t.icon)} ${esc(t.title)} <b>${n}</b></a>`; }).join('')}</div>`;
    const a = h('<div class="actions"></div>');
    a.appendChild(button(`${DL.icon('play')} Practise ${Math.min(15, items.length)} mistakes`, 'primary big', () => {
      DL.runSession(panel, shuffle(items).slice(0, 15), {
        title: DL.icon('notebook-pen') + ' Mistake review', showTopic: true, hints: true,
        onFinish(pct, st, res) {
          res.innerHTML = DL.resultHTML(pct, null, `${st.correct} fixed · ${DL.state.mistakes.length} still open`);
          const b = h('<div class="actions"></div>');
          b.appendChild(button(DL.icon('rotate-ccw') + ' Continue', 'primary', DL.showMistakes));
          res.appendChild(b);
        }
      });
    }));
    a.appendChild(button('Clear notebook', 'ghost danger', () => { if (confirm('Remove all items from the mistake notebook?')) { DL.state.mistakes = []; DL.save(); DL.showMistakes(); } }));
    panel.appendChild(a);
  };

  /* =========================================================
     BOSS CHALLENGES – one per level, 3 lives, timer
     ========================================================= */
  DL.showChallenges = () => {
    const main = $('#main');
    main.innerHTML = DL.pageHead(DL.icon('trophy'), 'Challenges', 'Mixed questions from every topic of a level. Medium and hard only, 25 seconds each, 3 lives. Beat the boss with at least 70% to earn the level trophy.', '', 'Challenges') +
      `<section class="boss-grid">${DL.LEVELS.map(L => {
        const b = DL.state.boss[L.id];
        const won = b != null && b >= 70;
        return `<div class="boss ${won ? 'won' : ''}" style="--lc:${L.color}">
          <div class="boss-ico">${DL.icon(won ? 'trophy' : 'shield')}</div>
          <div class="boss-t">${L.name} ${DL.proPill(DL.isProTopic({ level: L.id }))}</div>
          <div class="muted small">${DL.TOPICS.filter(t => t.level === L.id).length} topics · best ${b == null ? '–' : b + '%'}</div>
          <button class="btn primary" data-l="${L.id}">${DL.icon('swords')} Fight</button></div>`;
      }).join('')}</section>
      <div class="card"><h3>${DL.icon('timer')} Blitz: mixed review across all levels</h3><p class="muted">20 questions from all topics you have started, 15 seconds each, no lives.</p>
        <button class="btn" id="blitz">${DL.icon('play')} Start blitz</button></div>
      <div id="panel" class="card panel hidden"></div>`;
    const panel = $('#panel', main);
    const open = () => { panel.classList.remove('hidden'); panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    $$('.boss button', main).forEach(b => {
      b.onclick = () => {
        const lv = b.dataset.l;
        // B1/B2 questions are Pro content: loaded only after sign-in
        if (DL.isProTopic({ level: lv }) && !DL.proReady()) { location.hash = '#/pro'; return; }
        const ts = DL.TOPICS.filter(t => t.level === lv);
        const items = shuffle(ts.flatMap(t => DL.itemsOf(t, 2).concat(DL.itemsOf(t, 3)))).filter(x => DL.kindOf(x) !== 'order').slice(0, 15);
        open();
        DL.runSession(panel, items, {
          title: `${DL.icon('swords')} Boss fight ${lv}`, lives: 3, timer: 25, showTopic: true,
          onFinish(pct, st, res) {
            const info = DL.recordBest('boss', lv, null, pct);
            const won = st.survived && pct >= 70;
            if (won) DL.addXP(50);
            res.innerHTML = `<div class="boss-result">${won ? DL.icon('trophy') + ' <b>Boss defeated!</b> +50 XP' : st.survived ? DL.icon('frown') + ' Survived, but you need 70% to win.' : DL.icon('skull') + ' Out of lives. Review the topics and try again!'}</div>` +
              DL.resultHTML(pct, info, `${st.correct} of ${st.total} correct`);
            const a = h('<div class="actions"></div>');
            a.appendChild(button(DL.icon('rotate-ccw') + ' Fight again', 'primary', () => b.click()));
            res.appendChild(a);
          }
        });
      };
    });
    $('#blitz', main).onclick = () => {
      const ts = DL.TOPICS.filter(t => DL.topicScore(t.id) != null);
      const src = ts.length ? ts : DL.TOPICS.filter(t => t.level === 'A1');
      const items = shuffle(src.flatMap(t => [1, 2, 3].flatMap(d => DL.itemsOf(t, d)))).filter(x => DL.kindOf(x) === 'mcq').slice(0, 20);
      open();
      DL.runSession(panel, items, { title: DL.icon('timer') + ' Blitz', timer: 15, showTopic: true });
    };
  };
})();
