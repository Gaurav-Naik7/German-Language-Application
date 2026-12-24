/* =========================================================
   Schnell Deutsch – exercise engines
   runSession: one question at a time, mixed item kinds
   games: sort, match, builder, speed, memory
   ========================================================= */
(function () {
  'use strict';
  const DL = window.DL;
  const { $, $$, esc, h, button, shuffle, norm, fmtGap, stripHints } = DL;

  /* ---------------- umlaut bar ---------------- */
  let lastInput = null;
  document.addEventListener('focusin', e => {
    if (e.target && e.target.matches && e.target.matches('input.blank, textarea.dict-in, input.dict-in, .write-area, input.form-in')) lastInput = e.target;
  });
  DL.umlautBar = () => {
    const d = h('<div class="umlauts"><span class="muted small">Special characters:</span></div>');
    ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].forEach(ch => {
      const b = h(`<button type="button" class="uml">${ch}</button>`);
      b.addEventListener('mousedown', e => e.preventDefault());
      b.onclick = () => {
        const i = lastInput;
        if (!i || i.disabled || !document.body.contains(i)) return;
        const s = i.selectionStart != null ? i.selectionStart : i.value.length;
        const e = i.selectionEnd != null ? i.selectionEnd : s;
        i.value = i.value.slice(0, s) + ch + i.value.slice(e);
        i.focus();
        i.setSelectionRange(s + 1, s + 1);
        i.dispatchEvent(new Event('input'));
      };
      d.appendChild(b);
    });
    return d;
  };

  /* ---------------- item helpers ---------------- */
  DL.kindOf = it => it.kind || (it.o ? 'mcq' : it.order ? 'order' : 'fill');
  function correctIndex(it) { return typeof it.a === 'number' ? it.a : 0; }
  function fillSentence(it) {
    if (!it.q.includes('___')) return String([].concat(it.a[0])[0]); // question without a gap: the answer is the solution
    let k = 0;
    return stripHints(it.q.replace(/___/g, () => [].concat(it.a[k++])[0]));
  }
  function tokenize(str) {
    let s = str.trim(), end = '';
    const m = s.match(/[.?!]$/);
    if (m) { end = m[0]; s = s.slice(0, -1).trim(); }
    s = s.replace(/,/g, ' , ');
    return { tokens: s.split(/\s+/).filter(Boolean), end };
  }
  function joinTokens(tokens) { return tokens.join(' ').replace(/ ,/g, ','); }
  /* text of an item, for review lists */
  DL.itemSolution = it => {
    const k = DL.kindOf(it);
    if (k === 'mcq') return it.q.includes('___') ? stripHints(it.q.replace('___', it.o[correctIndex(it)])) : it.o[correctIndex(it)];
    if (k === 'fill') return fillSentence(it);
    if (k === 'order') return it.order;
    if (k === 'dict') return it.ans || it.say;
    return '';
  };
  DL.itemPrompt = it => {
    const k = DL.kindOf(it);
    if (k === 'order') return it.en ? it.en : 'Build the sentence';
    if (k === 'dict') return 'Dictation';
    return it.q;
  };

  /* =========================================================
     runSession(box, items, opts)
     opts: title, intro (html), lives, timer (seconds), noXP,
           hints (true: a Hint button per question; a correct answer after a hint gives half XP),
           onFinish(pct, stats, resBox) → must fill resBox
     ========================================================= */
  /* the topic's rule section, collapsed: shown in hints and after a wrong answer */
  const rulePeek = (t, label) => t && t.rules
    ? `<details class="rule-peek"><summary>${DL.icon('book-open')} ${label} <span class="muted">· ${esc(t.title)}</span></summary><div class="rules rule-peek-body">${t.rules}</div></details>` : '';
  /* a hint that helps without giving the answer away, built from the answer itself */
  const gapHint = ans => {
    const a = String(ans).trim();
    const words = a.split(/\s+/);
    return words.length > 1
      ? `${words.length} words, the first starts with <b>${esc(a[0])}</b>`
      : `starts with <b>${esc(a[0])}</b> · ${a.length} letters`;
  };

  DL.runSession = (box, items, opts = {}) => {
    let i = 0, correct = 0, lives = opts.lives || 0, streak = 0, bestStreak = 0;
    const wrong = [];
    const total = items.length;

    function header(it) {
      const D = DL.DIFFS[(it.d || 1) - 1];
      const topic = it._topic && opts.showTopic ? `<span class="pill">${DL.ico(it._topic.icon)} ${esc(it._topic.title)}</span>` : '';
      const tag = it.tag ? `<span class="pill">${it.tagIcon ? DL.icon(it.tagIcon) + ' ' : ''}${esc(it.tag)}</span>` : '';
      const diff = it.d ? `<span class="pill diff d${it.d}">${DL.ico(D.icon)} ${D.de}</span>` : '';
      const hearts = opts.lives ? `<span class="hearts">${DL.icon('heart', 'heart-on').repeat(lives)}${DL.icon('heart', 'heart-off').repeat(opts.lives - lives)}</span>` : '';
      return `<div class="panel-head"><h2>${opts.title || 'Practice'}</h2></div>
        <div class="quiz-meta"><span>Question <b>${i + 1}</b> / ${total}</span>${topic}${tag}${diff}
          <span class="streak">${streak >= 3 ? DL.icon('flame') + ' ' + streak : ''}</span>${hearts}<span>${DL.icon('check')} ${correct}</span></div>
        <div class="bar"><span style="width:${i / total * 100}%"></span></div>
        ${opts.timer ? '<div class="timer"><span></span></div>' : ''}`;
    }

    function show() {
      DL.clearTimers();
      DL.keyHandler = null;
      if (i >= total || (opts.lives && lives <= 0)) return done();
      const it = items[i];
      const kind = DL.kindOf(it);
      box.innerHTML = header(it) + '<div class="q-body"></div><div class="q-fb"></div>';
      const body = $('.q-body', box);
      let answered = false, hinted = false;
      /* insert the 💡 Hint button after the question; onHint returns the hint html */
      function hintRow(afterEl, onHint) {
        if (!opts.hints) return;
        const row = h(`<div class="hint-row"><button class="btn ghost small-btn hint-btn" type="button">${DL.icon('lightbulb')} Hint</button><div class="hint-box hidden"></div></div>`);
        const b = $('.hint-btn', row), hb = $('.hint-box', row);
        b.onclick = () => {
          if (answered || hinted) return;
          hinted = true;
          b.disabled = true;
          hb.innerHTML = `<div>${onHint()}</div>${rulePeek(it._topic, 'Show the rule')}`;
          hb.classList.remove('hidden');
        };
        afterEl.after(row);
      }

      function finish(ok, fbHTML, sayText) {
        if (answered) return;
        answered = true;
        DL.clearTimers();
        if (ok) {
          correct++; streak++; bestStreak = Math.max(bestStreak, streak);
          if (!opts.noXP) { const xp = (DL.DIFFS[(it.d || 1) - 1] || DL.DIFFS[0]).xp; DL.addXP(hinted ? Math.ceil(xp / 2) : xp); }
          DL.clearMistake(it._ref);
        } else {
          streak = 0;
          wrong.push(it);
          if (opts.lives) lives--;
          DL.logMistake(it._ref);
        }
        const fb = $('.q-fb', box);
        $$('.hint-btn', body).forEach(b => { b.disabled = true; });
        fb.innerHTML = `<div class="fbbox ${ok ? 'ok' : 'bad'}">${fbHTML}${ok && hinted ? ' <span class="muted small">(with hint · half XP)</span>' : ''}
          ${it.e ? `<div class="expl">${DL.icon('lightbulb')} <b>Why:</b> ${esc(it.e)}</div>` : ''}
          ${!ok && !hinted ? rulePeek(it._topic, 'Review the rule') : ''}</div>`;
        if (sayText) $('.fbbox', fb).appendChild(DL.speakBtn(sayText));
        if (opts.lives) $('.hearts', box).innerHTML = DL.icon('heart', 'heart-on').repeat(lives) + DL.icon('heart', 'heart-off').repeat(opts.lives - lives);
        const a = h('<div class="actions"></div>');
        const last = i + 1 >= total || (opts.lives && lives <= 0);
        const nb = button(last ? 'See results' : 'Next →', 'primary', () => { i++; show(); });
        a.appendChild(nb);
        fb.appendChild(a);
        DL.keyHandler = e => { if (e.key === 'Enter' && document.activeElement !== nb) { e.preventDefault(); nb.click(); } };
        setTimeout(() => nb.focus({ preventScroll: true }), 30);
      }

      if (opts.timer) {
        const bar = $('.timer span', box);
        const start = Date.now();
        DL.every(() => {
          const left = Math.max(0, 1 - (Date.now() - start) / (opts.timer * 1000));
          bar.style.width = (left * 100) + '%';
          bar.classList.toggle('low', left < 0.3);
          if (left <= 0) {
            $$('button.opt, input, .tile', body).forEach(x => { x.disabled = true; });
            finish(false, `${DL.icon('alarm-clock')} <b>Time's up!</b> Answer: <b>${esc(DL.itemSolution(it))}</b>`, DL.itemSolution(it));
          }
        }, 100);
      }

      /* ---- multiple choice ---- */
      if (kind === 'mcq') {
        const ci = correctIndex(it);
        const mapped = it.o.map((o, k) => ({ o, ok: k === ci }));
        const opts2 = it.keep ? mapped : shuffle(mapped);
        body.innerHTML = `${it.say ? '<div class="listen-row"><button class="btn play">' + DL.icon('play') + ' Listen</button><button class="btn ghost slow">' + DL.icon('snail') + ' Slowly</button></div>' : ''}
          ${it.scene ? DL.sceneHTML(it.scene, 'small') : ''}
          <div class="mcq-q">${fmtGap(it.q)}</div>
          <div class="mcq-opts">${opts2.map((op, k) => `<button class="opt" data-k="${k}"><span class="key">${k + 1}</span><span>${esc(op.o)}</span></button>`).join('')}</div>
          <p class="hint-keys muted">Keys <kbd>1</kbd>–<kbd>${opts2.length}</kbd> answer · <kbd>Enter</kbd> next</p>`;
        if (it.say) {
          $('.play', body).onclick = () => DL.speak(it.say, { who: it.who });
          $('.slow', body).onclick = () => DL.speak(it.say, { who: it.who, rate: 0.6 });
          DL.later(() => DL.speak(it.say, { who: it.who }), 300);
        }
        const btns = $$('.opt', body);
        hintRow($('.mcq-q', body), () => {
          const wrongIdx = opts2.map((op, j) => op.ok ? -1 : j).filter(j => j >= 0);
          if (wrongIdx.length < 2) return 'Think about the rule below.';
          shuffle(wrongIdx).slice(0, wrongIdx.length - 1).forEach(j => { btns[j].disabled = true; btns[j].classList.add('out'); });
          return `50 : 50: ${wrongIdx.length - 1} wrong answer${wrongIdx.length > 2 ? 's' : ''} removed.`;
        });
        const choose = k => {
          if (answered || btns[k].classList.contains('out')) return;
          btns.forEach((b, j) => { b.disabled = true; if (opts2[j].ok) b.classList.add('ok'); });
          const ok = opts2[k].ok;
          if (!ok) btns[k].classList.add('bad');
          const sol = DL.itemSolution(it);
          finish(ok, ok ? '<b>' + DL.icon('check') + ' Richtig!</b>' : `<b>${DL.icon('x')} Leider falsch.</b> The answer is <b>${esc(it.o[ci])}</b>.`,
            it.say || (it.q.split('___').length === 2 ? sol : null));
        };
        btns.forEach((b, k) => { b.onclick = () => choose(k); });
        DL.keyHandler = e => {
          const n = parseInt(e.key, 10);
          if (!answered && n >= 1 && n <= btns.length) { e.preventDefault(); choose(n - 1); }
        };
      }

      /* ---- fill in the gap(s) ---- */
      else if (kind === 'fill') {
        // a question without ___ gets one answer box below it
        const noGap = !it.q.includes('___');
        const parts = noGap ? [it.q, ''] : it.q.split('___');
        let html = '';
        parts.forEach((p, k) => {
          html += esc(p) + (noGap && k === 0 ? '<br>' : '');
          if (k < parts.length - 1) {
            const ans = String([].concat(it.a[k])[0]);
            html += `<input class="blank" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${Math.max(5, ans.length + 3)}ch" aria-label="gap ${k + 1}">`;
          }
        });
        body.appendChild(DL.umlautBar());
        body.appendChild(h(`<div class="fill-q big">${html}</div>`));
        const a = h('<div class="actions"></div>');
        const chk = button('Check ' + DL.icon('check'), 'primary', check);
        a.appendChild(chk);
        body.appendChild(a);
        const inputs = $$('input.blank', body);
        hintRow($('.fill-q', body), () => {
          const ans = it.a.map(x => String([].concat(x)[0]));
          inputs.forEach((inp, k) => { if (!inp.value) inp.placeholder = ans[k][0] + '…'; });
          return ans.length === 1 ? 'The answer ' + gapHint(ans[0]) + '.'
            : ans.map((x, k) => `Gap ${k + 1}: ${gapHint(x)}`).join('<br>');
        });
        inputs.forEach((inp, k) => inp.addEventListener('keydown', e => {
          if (e.key === 'Enter') { e.preventDefault(); if (inputs[k + 1] && !inputs[k + 1].value) inputs[k + 1].focus(); else check(); }
        }));
        setTimeout(() => inputs[0] && inputs[0].focus({ preventScroll: true }), 30);
        function check() {
          if (answered) return;
          let allOk = true;
          inputs.forEach((inp, k) => {
            const ok = [].concat(it.a[k]).some(x => norm(x) === norm(inp.value));
            if (!ok) allOk = false;
            inp.classList.add(ok ? 'ok' : 'bad');
            inp.disabled = true;
          });
          chk.remove();
          const full = fillSentence(it);
          const alts = it.a.some(x => Array.isArray(x) && x.length > 1)
            ? `<div class="muted small">Accepted: ${it.a.map(x => [].concat(x).map(esc).join(' / ')).join(' · ')}</div>` : '';
          const typed = inputs.map(x => x.value.trim() || '—').join(' · ');
          finish(allOk, allOk ? `<b>${DL.icon('check')} Richtig!</b> ${esc(full)}` : `<b>${DL.icon('x')} Correct:</b> ${esc(full)}${alts}<div class="muted small">You wrote: ${esc(typed)}</div>`, full);
        }
      }

      /* ---- sentence order ---- */
      else if (kind === 'order') {
        const { tokens, end } = tokenize(it.order);
        const accepted = [it.order].concat(it.alt || []).map(x => norm(tokenize(x).tokens.join(' ')));
        let pool = tokens.map((w, k) => ({ w, k }));
        for (let tries = 0; tries < 10; tries++) {
          pool = shuffle(pool);
          if (pool.map(x => x.w).join(' ') !== tokens.join(' ')) break;
        }
        const answer = [];
        body.innerHTML = `${it.en ? `<div class="en-prompt">${DL.icon('languages')} ${esc(it.en)}</div>` : '<div class="en-prompt">Put the words in the correct order.</div>'}
          <div class="answer-line"><div class="answer"></div><span class="endmark">${esc(end)}</span></div>
          <div class="tiles"></div>
          <div class="actions"><button class="btn b-reset">${DL.icon('rotate-ccw')} Reset</button><button class="btn primary b-check" disabled>Check ${DL.icon('check')}</button></div>`;
        const ans = $('.answer', body), tiles = $('.tiles', body), chk = $('.b-check', body);
        hintRow($('.en-prompt', body), () => `The sentence starts with <b>${esc(tokens[0])}</b>${tokens.length > 4 ? ` and ends with <b>${esc(tokens[tokens.length - 1])}</b>` : ''}.`);
        const draw = () => {
          ans.innerHTML = ''; tiles.innerHTML = '';
          answer.forEach((x, idx) => {
            const b = h(`<button class="tile in">${esc(x.w)}</button>`);
            b.onclick = () => { if (answered) return; answer.splice(idx, 1); pool.push(x); draw(); };
            ans.appendChild(b);
          });
          pool.forEach((x, idx) => {
            const b = h(`<button class="tile">${esc(x.w)}</button>`);
            b.onclick = () => { if (answered) return; pool.splice(idx, 1); answer.push(x); draw(); };
            tiles.appendChild(b);
          });
          if (!answer.length) ans.innerHTML = '<span class="muted placeholder">Click the words below…</span>';
          chk.disabled = answered || answer.length !== tokens.length;
        };
        $('.b-reset', body).onclick = () => { if (answered) return; pool = pool.concat(answer.splice(0)); draw(); };
        chk.onclick = () => {
          const built = norm(answer.map(x => x.w).join(' '));
          const ok = accepted.includes(built);
          ans.classList.add(ok ? 'ok' : 'bad');
          $('.actions', body).remove();
          DL.speak(it.order);
          finish(ok, `<b>${ok ? DL.icon('check') + ' Perfekt!' : DL.icon('x') + ' Not quite.'}</b> ${esc(joinTokens(tokens) + end)}
            ${it.alt && it.alt.length ? `<div class="muted small">Also correct: ${it.alt.map(esc).join(' / ')}</div>` : ''}`, it.order);
          draw();
        };
        draw();
      }

      /* ---- dictation: listen and type ---- */
      else if (kind === 'dict') {
        body.innerHTML = `<div class="dict-box">
            <div class="listen-row"><button class="btn primary play">${DL.icon('play')} Play</button><button class="btn slow">${DL.icon('snail')} Slowly</button>
            ${it.hint ? `<span class="muted small">Hint: ${esc(it.hint)}</span>` : ''}</div>
            <input class="dict-in" type="text" autocomplete="off" spellcheck="false" placeholder="Type what you hear…">
          </div>`;
        body.insertBefore(DL.umlautBar(), body.firstChild);
        const a = h('<div class="actions"></div>');
        const chk = button('Check ' + DL.icon('check'), 'primary', check);
        a.appendChild(chk);
        body.appendChild(a);
        const inp = $('.dict-in', body);
        $('.play', body).onclick = () => { DL.speak(it.say, { who: it.who }); inp.focus(); };
        $('.slow', body).onclick = () => { DL.speak(it.say, { who: it.who, rate: 0.55 }); inp.focus(); };
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
        DL.later(() => DL.speak(it.say, { who: it.who }), 300);
        setTimeout(() => inp.focus({ preventScroll: true }), 30);
        function check() {
          if (answered) return;
          inp.disabled = true;
          chk.remove();
          if (it.digits) {
            const ok = inp.value.replace(/\D/g, '') === String(it.ans).replace(/\D/g, '') && inp.value.replace(/\D/g, '') !== '';
            finish(ok, ok ? `<b>${DL.icon('check')} Richtig!</b> ${esc(it.ans)}` : `<b>${DL.icon('x')} Correct:</b> ${esc(it.ans)} <span class="muted small">(you: ${esc(inp.value || '—')})</span>`, it.say);
            return;
          }
          const ok = norm(inp.value) === norm(it.say);
          const cmp = DL.compareWords(it.say, inp.value);
          finish(ok, ok ? `<b>${DL.icon('check')} Perfekt!</b> ${esc(it.say)}` :
            `<b>${DL.icon('x')} Compare:</b> <div class="diff-line">${cmp.html}</div><div class="muted small">You wrote: ${esc(inp.value || '—')}</div>`, it.say);
        }
      }
    }

    function done() {
      DL.keyHandler = null;
      DL.clearTimers();
      const answeredN = Math.min(total, i + (i < total ? 1 : 0));
      const pct = DL.pctOf(correct, total);
      box.innerHTML = `<div class="panel-head"><h2>${opts.title || 'Practice'}</h2></div>`;
      const res = h('<div></div>');
      box.appendChild(res);
      const stats = { correct, total, wrong, bestStreak, survived: !opts.lives || lives > 0, answered: answeredN };
      if (opts.onFinish) opts.onFinish(pct, stats, res);
      else res.innerHTML = DL.resultHTML(pct, null, `${correct} of ${total} correct`);
      if (wrong.length) {
        box.appendChild(h(`<div class="review"><h3>${DL.icon('notebook-pen')} Review your mistakes <span class="muted small">(saved in your mistake notebook)</span></h3><ul>${wrong.map(w => `<li>
          <div class="muted small">${esc(DL.itemPrompt(w))}</div>
          <div class="ok-t">${esc(DL.itemSolution(w))}</div>
          ${w.e ? `<div class="muted small">${DL.icon('lightbulb')} ${esc(w.e)}</div>` : ''}</li>`).join('')}</ul></div>`));
      }
      if (pct >= 92 && stats.survived) DL.confetti();
    }

    if (opts.intro) {
      box.innerHTML = `<div class="panel-head"><h2>${opts.title || 'Practice'}</h2></div>${opts.intro}`;
      const a = h('<div class="actions center"></div>');
      const sb = button(DL.icon('play') + ' Start', 'primary big', show);
      a.appendChild(sb);
      box.appendChild(a);
      sb.focus();
    } else show();
  };

  /* =========================================================
     Games: each calls onEnd(pct, detailText)
     ========================================================= */
  DL.games = {};
  DL.GAME_KIND = { sort: 'Sorting game', match: 'Matching game', builder: 'Sentence builder', speed: 'Speed round', memory: 'Memory' };
  DL.gameHead = (g, extra) => `<div class="panel-head"><h2>${DL.icon('gamepad-2')} ${esc(g.title)} <span class="pill">${DL.GAME_KIND[g.type] || ''}</span></h2>
      <p class="instr">${esc(g.instr || '')}</p></div>${extra || ''}`;

  /* --- sort: put items into buckets --- */
  DL.games.sort = (box, g, onEnd) => {
    const items = shuffle(g.items).map((it, i) => ({ text: it[0], b: it[1], id: i }));
    let mistakes = 0, placed = 0, sel = null;
    box.innerHTML = DL.gameHead(g, `<div class="game-stats"><span>Placed: <b class="st-p">0</b> / ${items.length}</span><span>Mistakes: <b class="st-m">0</b></span></div>
      <div class="pool"></div><div class="buckets"></div>`);
    const pool = $('.pool', box), bw = $('.buckets', box);
    bw.style.gridTemplateColumns = `repeat(${Math.min(g.buckets.length, 4)}, minmax(0, 1fr))`;
    items.forEach(it => {
      const c = h(`<div class="sort-chip" draggable="true">${fmtGap(it.text)}</div>`);
      it.el = c;
      c.onclick = e => {
        e.stopPropagation();
        if (it.done) return;
        if (sel) sel.el.classList.remove('sel');
        sel = sel === it ? null : it;
        if (sel) c.classList.add('sel');
      };
      c.ondragstart = e => { if (it.done) { e.preventDefault(); return; } e.dataTransfer.setData('text/plain', String(it.id)); };
      pool.appendChild(c);
    });
    g.buckets.forEach(name => {
      const b = h(`<div class="bucket"><div class="bucket-h">${esc(name)}</div><div class="bucket-body"></div></div>`);
      b.onclick = () => { if (sel) place(sel, name, b); };
      b.ondragover = e => { e.preventDefault(); b.classList.add('over'); };
      b.ondragleave = () => b.classList.remove('over');
      b.ondrop = e => {
        e.preventDefault();
        b.classList.remove('over');
        place(items.find(x => x.id === parseInt(e.dataTransfer.getData('text/plain'), 10)), name, b);
      };
      bw.appendChild(b);
    });
    function place(it, name, b) {
      if (!it || it.done) return;
      if (it.b === name) {
        it.done = true;
        it.el.classList.remove('sel');
        it.el.classList.add('placed');
        it.el.draggable = false;
        $('.bucket-body', b).appendChild(it.el);
        DL.flash(b, 'pulse');
        DL.speak(stripHints(it.text.replace('___', '')));
        placed++;
        sel = null;
        if (placed === items.length) {
          pool.innerHTML = '<div class="muted center">All sorted! ' + DL.icon('party-popper') + '</div>';
          onEnd(DL.pctOf(Math.max(0, items.length - mistakes), items.length), `${items.length} items sorted with ${mistakes} mistake${mistakes === 1 ? '' : 's'}`);
        }
      } else {
        mistakes++;
        DL.flash(b, 'shake');
        DL.flash(it.el, 'shake');
      }
      $('.st-p', box).textContent = placed;
      $('.st-m', box).textContent = mistakes;
    }
  };

  /* --- match: connect left and right columns --- */
  DL.games.match = (box, g, onEnd) => {
    const pairs = g.pairs.map((p, i) => ({ l: p[0], r: p[1], id: i }));
    const n = pairs.length;
    let mistakes = 0, matched = 0, selL = null, selR = null;
    box.innerHTML = DL.gameHead(g, `<div class="game-stats"><span>Matched: <b class="st-p">0</b> / ${n}</span><span>Mistakes: <b class="st-m">0</b></span></div>
      <div class="match"><div class="match-col"><div class="match-h">${esc(g.left || 'A')}</div></div>
      <div class="match-col"><div class="match-h">${esc(g.right || 'B')}</div></div></div>`);
    const [colL, colR] = $$('.match-col', box);
    shuffle(pairs).forEach(p => { const b = h(`<button class="mitem">${esc(p.l)}</button>`); b._p = p; b.onclick = () => pick('L', b); colL.appendChild(b); });
    shuffle(pairs).forEach(p => { const b = h(`<button class="mitem">${esc(p.r)}</button>`); b._p = p; b.onclick = () => pick('R', b); colR.appendChild(b); });
    function pick(side, b) {
      if (b.classList.contains('matched')) return;
      if (side === 'L') { if (selL) selL.classList.remove('sel'); selL = selL === b ? null : b; }
      else { if (selR) selR.classList.remove('sel'); selR = selR === b ? null : b; }
      if (selL) selL.classList.add('sel');
      if (selR) selR.classList.add('sel');
      if (selL && selR) {
        const ok = selL._p.r === selR._p.r;
        const L = selL, R = selR;
        selL = selR = null;
        if (ok) {
          matched++;
          [L, R].forEach(x => { x.classList.remove('sel'); x.classList.add('matched'); x.disabled = true; });
          DL.speak(g.speak === 'right' ? R.textContent : L.textContent);
          if (matched === n) onEnd(DL.pctOf(n, n + mistakes), `${n} pairs matched with ${mistakes} mistake${mistakes === 1 ? '' : 's'}`);
        } else {
          mistakes++;
          [L, R].forEach(x => { x.classList.remove('sel'); DL.flash(x, 'shake'); });
        }
        $('.st-p', box).textContent = matched;
        $('.st-m', box).textContent = mistakes;
      }
    }
  };

  /* --- builder: a series of sentence-order items --- */
  DL.games.builder = (box, g, onEnd) => {
    const items = shuffle(g.sentences).map(s => ({ order: s.de, en: s.en, alt: s.alt }));
    DL.runSession(box, items, {
      title: DL.icon('gamepad-2') + ' ' + esc(g.title), noXP: false,
      onFinish(pct, st, res) { onEnd(pct, `${st.correct} of ${st.total} sentences built correctly`, res); }
    });
  };

  /* --- speed: timed multiple choice with streaks --- */
  DL.games.speed = (box, g, onEnd) => {
    const T = g.time || 10;
    box.innerHTML = DL.gameHead(g, `<div class="speed-start"><div class="big-emoji">${DL.icon('timer')}</div>
      <p><b>${g.items.length} questions</b> · <b>${T} seconds</b> each. Build a streak ${DL.icon('flame')}</p></div>`);
    const a = h('<div class="actions center"></div>');
    const sb = button(DL.icon('play') + ' Start', 'primary big', run);
    a.appendChild(sb);
    box.appendChild(a);
    sb.focus();
    function run() {
      const items = shuffle(g.items);
      let i = 0, correct = 0, streak = 0, bestStreak = 0;
      const missed = [];
      function show() {
        DL.clearTimers();
        if (i >= items.length) return finish();
        const [q, right, ...wrongs] = items[i];
        const opts = shuffle([right].concat(wrongs));
        box.innerHTML = DL.gameHead(g, `<div class="quiz-meta"><span>Question <b>${i + 1}</b> / ${items.length}</span>
          <span class="streak">${streak >= 2 ? DL.icon('flame') + ' Streak ' + streak : ''}</span><span>${DL.icon('check')} ${correct}</span></div>
          <div class="timer"><span></span></div>
          <div class="mcq-q speed-q">${fmtGap(q)}</div>
          <div class="mcq-opts speed-opts">${opts.map((o, k) => `<button class="opt"><span class="key">${k + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>
          <div class="mcq-fb"></div>`);
        const bar = $('.timer span', box);
        const btns = $$('.opt', box);
        const start = Date.now();
        let answered = false;
        DL.every(() => {
          const left = Math.max(0, 1 - (Date.now() - start) / (T * 1000));
          bar.style.width = (left * 100) + '%';
          bar.classList.toggle('low', left < 0.3);
          if (left <= 0) answer(-1);
        }, 50);
        function answer(k) {
          if (answered) return;
          answered = true;
          DL.clearTimers();
          const ok = k >= 0 && opts[k] === right;
          btns.forEach((b, j) => { b.disabled = true; if (opts[j] === right) b.classList.add('ok'); });
          if (ok) { correct++; streak++; bestStreak = Math.max(bestStreak, streak); DL.addXP(3); }
          else { streak = 0; if (k >= 0) btns[k].classList.add('bad'); missed.push({ q, right, chosen: k >= 0 ? opts[k] : 'time up' }); }
          $('.mcq-fb', box).innerHTML = `<div class="fbbox ${ok ? 'ok' : 'bad'}">${ok ? DL.icon('check') + ' Richtig!' : (k < 0 ? DL.icon('alarm-clock') + ' Time\'s up! ' : DL.icon('x') + ' ') + 'Answer: <b>' + esc(right) + '</b>'}</div>`;
          DL.later(() => { i++; show(); }, ok ? 700 : 1600);
        }
        btns.forEach((b, k) => { b.onclick = () => answer(k); });
        DL.keyHandler = e => {
          const n = parseInt(e.key, 10);
          if (n >= 1 && n <= btns.length) { e.preventDefault(); answer(n - 1); }
        };
      }
      function finish() {
        DL.keyHandler = null;
        box.innerHTML = DL.gameHead(g);
        if (missed.length) {
          box.appendChild(h(`<div class="review"><h3>Review your mistakes</h3><ul>${missed.map(m => `<li>${fmtGap(m.q)} → <span class="ok-t"><b>${esc(m.right)}</b></span> <span class="bad-t">(you: ${esc(m.chosen)})</span></li>`).join('')}</ul></div>`));
        }
        onEnd(DL.pctOf(correct, items.length), `${correct} of ${items.length} correct · best streak ${bestStreak} ${DL.icon('flame')}`);
      }
      show();
    }
  };

  /* --- memory: flip cards and find pairs --- */
  DL.games.memory = (box, g, onEnd) => {
    const pairs = g.pairs.slice(0, 8);
    const cards = shuffle(pairs.flatMap((p, i) => [{ t: p[0], id: i, side: 'de' }, { t: p[1], id: i, side: 'en' }]));
    let open = [], found = 0, moves = 0, lock = false;
    box.innerHTML = DL.gameHead(g, `<div class="game-stats"><span>Pairs: <b class="st-p">0</b> / ${pairs.length}</span><span>Moves: <b class="st-m">0</b></span></div>
      <div class="memory"></div>`);
    const grid = $('.memory', box);
    cards.forEach(c => {
      const el = h(`<button class="mcard ${c.side}"><span class="front">?</span><span class="back">${esc(c.t)}</span></button>`);
      c.el = el;
      el.onclick = () => {
        if (lock || el.classList.contains('open') || el.classList.contains('done')) return;
        el.classList.add('open');
        if (c.side === 'de') DL.speak(c.t);
        open.push(c);
        if (open.length === 2) {
          moves++;
          $('.st-m', box).textContent = moves;
          const [a, b] = open;
          if (a.id === b.id) {
            found++;
            a.el.classList.add('done'); b.el.classList.add('done');
            open = [];
            $('.st-p', box).textContent = found;
            if (found === pairs.length) {
              const pct = Math.max(30, Math.min(100, Math.round(pairs.length / moves * 100 * 1.6)));
              DL.later(() => onEnd(pct, `${pairs.length} pairs found in ${moves} moves`), 400);
            }
          } else {
            lock = true;
            DL.later(() => { a.el.classList.remove('open'); b.el.classList.remove('open'); open = []; lock = false; }, 1000);
          }
        }
      };
      grid.appendChild(el);
    });
  };

  /* run a game and show the result block */
  DL.playGame = (box, g, onScore, again) => {
    const fn = DL.games[g.type];
    if (!fn) { box.innerHTML = '<p>Unknown game.</p>'; return; }
    fn(box, g, (pct, detail, resBox) => {
      DL.keyHandler = null;
      const info = onScore ? onScore(pct) : null;
      const end = resBox || h('<div class="game-end"></div>');
      end.innerHTML = DL.resultHTML(pct, info, detail);
      const a = h('<div class="actions"></div>');
      a.appendChild(button(DL.icon('rotate-ccw') + ' Play again', '', again));
      end.appendChild(a);
      if (!resBox) box.appendChild(end);
      end.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (pct >= 92) DL.confetti();
      if (DL.afterGame) DL.afterGame(a);
    });
  };
})();
