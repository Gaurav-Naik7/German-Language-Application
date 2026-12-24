/* =========================================================
   Schnell Deutsch – exam preparation (A1–B2 mock exams)
   Data: window.EXAMS[key] = { level, set, title, pass (stored, not shown), intro, tips, modules: { lesen, hoeren, schreiben, sprechen } }
     key is the level for the first mock exam ('A1') and level-number for further ones ('A1-2'),
     so old routes (#/exam/A1/lesen) and saved scores keep working.
   A module = { title, time (minutes), intro, parts: [part …] }
   Part types:
     rf     – Richtig/Falsch          items: [{ q, a: true|false }]
     yn     – Ja/Nein (same as rf, other labels)
     mc     – a/b/c                   items: [{ q, o: [...], a: index }]
     match  – Zuordnung               options: [text …] (lettered a, b, c …), none: true adds "x / 0"
                                      items: [{ q, a: 'c' }]
     form   – fill in a form          fields: [{ label, a: [accepted answers] }]
     write  – free writing            task, points, words, model
     speak  – speaking task           task, points, phrases, model, prep, talk
   Any part or item may have: text (html reading passage), audio ([{ who: 'N'|'F'|'M'|'K', t }]), plays (1|2)
   ========================================================= */
(function () {
  'use strict';
  const DL = window.DL;
  const { $, $$, esc, h, button, linkBtn } = DL;
  const MODS = [
    { id: 'lesen', de: 'Lesen', en: 'Reading', icon: 'newspaper' },
    { id: 'hoeren', de: 'Hören', en: 'Listening', icon: 'headphones' },
    { id: 'schreiben', de: 'Schreiben', en: 'Writing', icon: 'pen-line' },
    { id: 'sprechen', de: 'Sprechen', en: 'Speaking', icon: 'messages-square' }
  ];
  DL.EXAM_MODS = MODS;
  const L = 'abcdefghij';

  /* one score per mock exam (key = 'A1', 'A1-2', …) */
  DL.examScore = key => {
    const e = DL.state.exams[key] || {};
    const vals = MODS.map(m => e[m.id]).filter(v => v != null);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
  };
  DL.examLevel = key => (DL.EXAMS[key] && DL.EXAMS[key].level) || String(key).split('-')[0];
  DL.examSetNo = key => (DL.EXAMS[key] && DL.EXAMS[key].set) || +(String(key).split('-')[1] || 1);
  DL.examSets = lvl => Object.keys(DL.EXAMS).filter(k => DL.examLevel(k) === lvl).sort((a, b) => DL.examSetNo(a) - DL.examSetNo(b));
  DL.examLabel = key => `${DL.examLevel(key)} · Mock exam ${DL.examSetNo(key)}`;
  /* level score for the dashboard: the best mock exam of that level */
  DL.levelExamScore = lvl => {
    const s = DL.examSets(lvl).map(DL.examScore).filter(v => v != null);
    return s.length ? Math.max(...s) : null;
  };
  /* best result of one module (e.g. Hören) over all mock exams of a level, or null */
  DL.examModBest = (lvl, modId) => {
    const s = DL.examSets(lvl).map(k => (DL.state.exams[k] || {})[modId]).filter(v => v != null);
    return s.length ? Math.max(...s) : null;
  };
  /* average of the part-training results of one module, or null */
  DL.examPartAvg = (lvl, modId) => {
    const vals = [];
    DL.examSets(lvl).forEach(k => {
      const o = DL.state.parts[k] || {};
      Object.keys(o).forEach(p => { if (p.startsWith(modId + '.')) vals.push(o[p]); });
    });
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
  };
  /* how many "points" a part is: items, form fields or 1 for a writing/speaking task
     (size: the same count, stored in the Pro catalog while the exam is not loaded) */
  const partSize = p => (p.items && p.items.length) || (p.fields && p.fields.length) || p.size || 1;
  DL.partMinutes = (mod, pi) => {
    const total = mod.parts.reduce((a, p) => a + partSize(p), 0);
    const share = (p => p.type === 'write' || p.type === 'speak' ? 1 / mod.parts.length : partSize(p) / total)(mod.parts[pi]);
    return Math.max(3, Math.round(mod.time * share));
  };
  /* ---------------- Exam Center: one level at a time ---------------- */
  DL.showExamHome = lvlArg => {
    const plan = DL.state.plan;
    const lvl = lvlArg || (plan && plan.level) || DL.state.settings.level || 'A1';
    if (DL.proLevelGate(lvl, () => DL.showExamHome(lvlArg))) return;
    const Lv = DL.LEVELS.find(x => x.id === lvl) || DL.LEVELS[0];
    const keys = DL.examSets(lvl);
    const main = $('#main');
    const scoreChip = v => v == null ? '<span class="chip">–</span>' : `<span class="chip">${v}%</span>`;
    main.innerHTML = DL.pageHead(DL.icon('graduation-cap'), 'Exam Center',
      `Original practice tests for ${lvl}: four modules, an optional timer and a score for every module.`, '', 'Exam Center') +
      DL.levelTabs(lvl, '#/prep') +
      (DL.isProExamLevel(lvl) && !DL.isPro() ? `<div class="pro-banner"><span><b>${DL.icon('star')} Pro:</b> the ${lvl} mock exams open with a free account.</span><a class="btn primary" href="#/pro">Create account or sign in</a></div>` : '') +
      `<div class="ec-layout">
        <section class="panel">
          <div class="panel-h"><h2>Full mock exams</h2><span class="muted small">score per module</span></div>
          ${keys.map(k => {
            const sc = DL.state.exams[k] || {}, tot = DL.examScore(k);
            return `<a class="mock-row" href="#/exam/${k}" style="--lc:${Lv.color}">
              <span class="mock-n">${DL.examSetNo(k)}</span>
              <span class="mock-t"><b>${esc(DL.examLabel(k))} ${DL.proPill(DL.isProExam(k))}</b><span class="mock-mods">${MODS.map(m => `<span title="${m.en}">${DL.ico(m.icon)} ${sc[m.id] == null ? '–' : sc[m.id] + '%'}</span>`).join('')}</span></span>
              ${scoreChip(tot)}<span class="go">›</span></a>`;
          }).join('')}
          <p class="muted small">Reading and listening are marked automatically, with explanations and transcripts. Writing and speaking come with a model answer, an automatic checklist and a self-assessment.</p>
        </section>
        <section class="panel">
          <div class="panel-h"><h2>Train one part</h2><span class="muted small">10–20 minute focused sessions</span></div>
          ${MODS.map(m => {
            const best = DL.examModBest(lvl, m.id);
            return `<details class="part-acc"><summary><span>${DL.ico(m.icon)} <b>${m.de}</b> <span class="muted">· ${m.en}</span></span>${scoreChip(best)}</summary>
              ${keys.map(k => {
                const mod = DL.EXAMS[k].modules[m.id];
                if (!mod) return '';
                const ps = DL.state.parts[k] || {};
                return `<div class="part-set"><div class="muted small">${esc(DL.examLabel(k))}</div>${mod.parts.map((p, pi) =>
                  `<a class="part-link" href="#/exam/${k}/${m.id}/${pi + 1}"><span>${esc(p.title || 'Teil ' + (pi + 1))}</span><span class="muted small">${DL.partMinutes(mod, pi)} min</span>${ps[m.id + '.' + (pi + 1)] == null ? '' : scoreChip(ps[m.id + '.' + (pi + 1)])}</a>`).join('')}</div>`;
              }).join('')}</details>`;
          }).join('')}
        </section>
      </div>`;
  };

  DL.showExamLevel = lvl => {
    const ex = DL.EXAMS[lvl];
    if (!ex) return DL.showExamHome();
    const sc = DL.state.exams[lvl] || {};
    const total = DL.examScore(lvl);
    const others = DL.examSets(DL.examLevel(lvl)).filter(k => k !== lvl);
    const lv = DL.examLevel(lvl);
    $('#main').innerHTML = DL.pageHead(DL.icon('graduation-cap'), esc(DL.examLabel(lvl)), ex.intro || '', `${DL.gradeBadge(total, 'big')}<small>${total == null ? 'not started' : 'average ' + total + '%'}</small>`, `<a href="#/prep/${lv}">Exam Center ${lv}</a>`) +
      (others.length ? `<p class="muted">Also available: ${others.map(k => `<a href="#/exam/${k}">${esc(DL.examLabel(k))}</a>`).join(' · ')}</p>` : '') +
      `<section class="mod-grid">${MODS.map(m => {
        const mod = ex.modules[m.id];
        if (!mod) return '';
        const v = sc[m.id];
        return `<a class="mod-card" href="#/exam/${lvl}/${m.id}">
          <div class="mod-ico">${DL.ico(m.icon)}</div><div><div class="tc-title">${m.de} <span class="muted">· ${m.en}</span></div>
          <div class="muted small">${mod.parts.length} part${mod.parts.length > 1 ? 's' : ''} · ${mod.time} min</div></div>
          <div class="mod-score">${v == null ? '<span class="muted">–</span>' : `<b>${v}%</b><small>your score</small>`}</div></a>`;
      }).join('')}</section>
      ${ex.tips ? `<div class="card"><h3>${DL.icon('lightbulb')} Tips for ${lvl}</h3><ul>${ex.tips.map(t => `<li>${t}</li>`).join('')}</ul></div>` : ''}`;
  };

  /* ---------------- run a module ---------------- */
  /* partNo (1-based) runs a single part of the module: focused "Teil" training */
  DL.showExamModule = (lvl, modId, partNo) => {
    const ex = DL.EXAMS[lvl];
    const mod = ex && ex.modules[modId];
    if (!mod) return DL.showExamLevel(lvl);
    const pIdx = partNo ? +partNo - 1 : null;
    if (pIdx != null && !mod.parts[pIdx]) return DL.showExamModule(lvl, modId);
    const parts = pIdx == null ? mod.parts : [mod.parts[pIdx]];
    const time = pIdx == null ? mod.time : DL.partMinutes(mod, pIdx);
    const realIdx = i => pIdx == null ? i : pIdx;
    const M = MODS.find(m => m.id === modId);
    const main = $('#main');
    const label = DL.examLabel(lvl);
    const lv = DL.examLevel(lvl);
    const title = `${label} · ${M.de}` + (pIdx == null ? '' : ' · ' + esc((parts[0].title || 'Teil ' + partNo).split('·')[0].trim()));
    const crumbs = `<a href="#/prep/${lv}">Exam Center ${lv}</a> › <a href="#/exam/${lvl}">${label}</a>` + (pIdx == null ? '' : ` › <a href="#/exam/${lvl}/${modId}">${M.de}</a>`);
    main.innerHTML = DL.pageHead(M.icon, title, `${M.en} · ${pIdx == null ? parts.length + ' part(s) · ' : 'part training · '}${time} minutes`, '', crumbs) +
      `<div class="card exam-start">
        ${pIdx == null && mod.intro ? `<p>${mod.intro}</p>` : ''}
        ${pIdx != null ? `<p><b>${esc(parts[0].title || '')}</b></p><p class="muted">Focused training of one part. Your result counts towards your skill score, but not as a full mock exam.</p>` : ''}
        ${pIdx == null
          ? `<p class="exam-timenote">${DL.icon('timer')} <b>Timer: ${time} minutes.</b> When the time is up, the module ends and you see your score. You can end earlier at any time.</p>
             ${modId === 'hoeren' ? '<label class="toggle"><input type="checkbox" id="cond"> ' + DL.icon('repeat') + ' Play each recording only as often as the part says</label>' : ''}`
          : `<label class="toggle"><input type="checkbox" id="cond"> ${DL.icon('timer')} Timer (${time} minutes)${modId === 'hoeren' ? ' and play each recording only as often as the part says' : ''}</label>`}
        <div class="actions"><button class="btn primary big" id="go">${DL.icon('play')} Start ${pIdx == null ? M.de : 'part'}</button></div>
        ${pIdx == null && mod.parts.length > 1 ? `<div class="part-pick"><span class="muted small">Or train only one part:</span> ${mod.parts.map((p, i) => `<a class="chip link" href="#/exam/${lvl}/${modId}/${i + 1}">Teil ${i + 1}</a>`).join('')}</div>` : ''}
      </div>`;
    // full mock module: the timer always runs; part training: timer only if chosen
    $('#go').onclick = () => {
      const chosen = !!($('#cond') && $('#cond').checked);
      run(pIdx == null || chosen, chosen);
    };

    // timed: countdown that ends the module · strict: audio play limits
    function run(timed, strict) {
      const players = [];
      main.innerHTML = DL.pageHead(M.icon, title, '', '', crumbs) +
        `<div class="exam-bar" id="ebar">
          <span class="exam-clock">${timed ? `${DL.icon('timer')} <b class="exam-timer" id="etimer">${fmt(time * 60)}</b> <small>left</small>` : '<small>Practice mode · no timer</small>'}</span>
          <button class="btn" id="eend">${DL.icon('square')} End now and see my score</button>
        </div>` +
        '<div id="parts"></div><div class="actions exam-submit"></div><div id="eres"></div>';
      $('#eend').onclick = () => {
        if (confirm('End now and see your score? Questions you have not answered count as wrong.')) grade();
      };
      let timeUp = false;
      const wrap = $('#parts', main);
      parts.forEach((p, i) => wrap.appendChild(renderPart(p, realIdx(i), strict, players, lvl)));
      const sub = button(DL.icon('check') + ' Submit and check', 'primary big', () => grade());
      if (modId !== 'schreiben' && modId !== 'sprechen') $('.exam-submit', main).appendChild(sub);
      else $('.exam-submit', main).appendChild(button(DL.icon('check') + ' Finish and score myself', 'primary big', () => grade()));
      if (timed) {
        const end = Date.now() + time * 60 * 1000;
        DL.every(() => {
          const left = Math.max(0, Math.round((end - Date.now()) / 1000));
          const t = $('#etimer');
          if (t) { t.textContent = fmt(left); t.classList.toggle('low', left < 120); }
          if (left <= 0) { timeUp = true; grade(); }
        }, 1000);
      }
      DL.onLeave(() => players.forEach(p => p.stop && p.stop()));
      let graded = false;
      function grade() {
        if (graded) return;
        graded = true;
        DL.clearTimers();
        DL.stopSpeech();
        players.forEach(p => p.stop && p.stop());
        const bar = $('#ebar', main);
        if (bar) {
          bar.innerHTML = `<span class="exam-clock"><small>${timeUp ? DL.icon('alarm-clock') + ' Time is up. This section has ended.' : 'Finished.'}</small></span>`;
          bar.appendChild(button('See my score ↓', '', () => $('#eres', main).scrollIntoView({ behavior: 'smooth' })));
        }
        const results = $$('.epart', wrap).map(el => el._grade());
        const selfRated = modId === 'schreiben' || modId === 'sprechen';
        $('.exam-submit', main).innerHTML = '';
        const res = $('#eres', main);
        let xpGiven = false;
        const summarize = () => {
          let got = 0, max = 0;
          const rows = results.map((r, pi) => {
            got += r.got; max += r.max;
            return `<tr><td>${esc(parts[pi].title || 'Teil ' + (realIdx(pi) + 1))}</td><td>${r.got} / ${r.max}</td><td>${DL.gradeBadge(DL.pctOf(r.got, r.max), 'sm')}</td></tr>`;
          });
          const pct = DL.pctOf(got, max);
          let info;
          DL.state.act = DL.state.act || {};
          DL.state.act.exam = DL.today();
          if (pIdx != null) {
            // part training: own bucket, the full-module score stays untouched
            const pk = modId + '.' + (pIdx + 1);
            if (selfRated) { const o = DL.state.parts[lvl] = DL.state.parts[lvl] || {}; o[pk] = pct; info = { prev: null, best: false }; DL.save(); }
            else info = DL.recordBest('parts', lvl, pk, pct);
          } else if (selfRated) {
            // self-assessment: keep the latest honest rating, not the best one
            const o = DL.state.exams[lvl] = DL.state.exams[lvl] || {};
            info = { prev: null, best: false };
            o[modId] = pct;
            DL.save();
            if (DL.onProgress) DL.onProgress();
          } else info = DL.recordBest('exams', lvl, modId, pct);
          if (!xpGiven) { xpGiven = true; DL.addXP(Math.round(pct / 4)); }
          res.innerHTML = `<div class="card">${timeUp ? '<p class="exam-timeup">' + DL.icon('alarm-clock') + ' Time is up. Your answers so far have been scored; unanswered questions count as wrong.</p>' : ''}<h2>${pIdx != null ? 'Your score for this part' : 'Your score for this module'}</h2>
            ${DL.resultHTML(pct, info, `${got} of ${max} points`)}
            <table class="mini-table"><tr><th>Part</th><th>Points</th><th></th></tr>${rows.join('')}</table>
            <p class="muted">${selfRated ? 'Scroll up to compare with the model answers. Change your self-ratings there and this score updates.' :
              `Scroll up: correct answers are marked green, wrong ones red, with explanations${modId === 'hoeren' ? ' and transcripts' : ''}.`}</p></div>`;
          const a = h('<div class="actions"></div>');
          a.appendChild(button(DL.icon('rotate-ccw') + ' Try again', '', () => DL.showExamModule(lvl, modId, partNo)));
          if (pIdx != null && mod.parts[pIdx + 1]) a.appendChild(linkBtn('Next part ›', `#/exam/${lvl}/${modId}/${pIdx + 2}`, ''));
          a.appendChild(linkBtn(pIdx == null ? 'Back to ' + label : 'Back to Exam Center', pIdx == null ? '#/exam/' + lvl : '#/prep/' + lv, 'primary'));
          $('.card', res).appendChild(a);
          return { pct };
        };
        DL.onRubricChange = summarize;
        DL.onLeave(() => { DL.onRubricChange = null; });
        const first = summarize();
        if (!selfRated || timeUp) res.scrollIntoView({ behavior: 'smooth' });
        else $('.epart', wrap).scrollIntoView({ behavior: 'smooth' });
        if (first.pct >= 90 && !selfRated) DL.confetti();
      }
    }
  };
  const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

  /* audio player with a play counter */
  function audioBtn(lines, plays, strict, players, label) {
    const el = h(`<div class="audio"><button class="btn play">${DL.icon('play')} ${label || 'Play'}</button><span class="plays muted small"></span><div class="now muted small"></div></div>`);
    let count = 0, player = null;
    const max = strict ? (plays || 2) : 0;
    const b = $('.play', el), info = $('.plays', el), now = $('.now', el);
    const upd = () => { info.textContent = max ? `${Math.max(0, max - count)} of ${max} plays left` : (plays ? `(in the exam you hear this ${plays === 1 ? 'once' : 'twice'})` : ''); };
    upd();
    b.onclick = () => {
      if (player) { player.stop(); player = null; b.innerHTML = DL.icon('play') + ' ' + (label || 'Play'); now.innerHTML = ''; return; }
      if (max && count >= max) return;
      count++;
      upd();
      b.innerHTML = DL.icon('square') + ' Stop';
      players.forEach(p => p.stop && p.stop());
      player = DL.speakLines(lines, {
        onLine: (i, ln) => { now.innerHTML = DL.icon('volume-1') + ' ' + ({ N: 'Ansage', F: 'Frau', M: 'Mann', K: 'Kind' }[ln.who] || '') + ' …'; },
        onDone: () => { player = null; b.innerHTML = DL.icon('play') + ' ' + (label || 'Play'); now.innerHTML = ''; if (max && count >= max) b.disabled = true; }
      });
      players.push(player);
    };
    return el;
  }
  const transcript = lines => `<details class="transcript"><summary>${DL.icon('scroll-text')} Transcript</summary>${lines.map(l => `<p><b>${{ N: 'Ansage', F: 'Frau', M: 'Mann', K: 'Kind' }[l.who] || ''}:</b> ${esc(l.t)}</p>`).join('')}</details>`;

  function renderPart(p, pi, strict, players, examKey) {
    const el = h(`<section class="card epart"><h2>${esc(p.title || 'Teil ' + (pi + 1))}</h2>
      ${p.instr ? `<p class="instr">${p.instr}</p>` : ''}</section>`);
    if (p.audio) el.appendChild(audioBtn(p.audio, p.plays, strict, players, 'Play the recording'));
    if (p.text) el.appendChild(h(`<div class="etext">${p.text}</div>`));
    const opts = p.options ? p.options.map((o, k) => ({ k: L[k], t: o })) : null;
    if (opts) {
      el.appendChild(h(`<div class="eopts">${opts.map(o => `<div class="eopt"><b>${o.k}</b> ${o.t}</div>`).join('')}${p.none ? '<div class="eopt"><b>x</b> no matching option</div>' : ''}</div>`));
    }
    const list = h('<ol class="eitems"></ol>');
    if (p.start) list.start = p.start;
    el.appendChild(list);
    const t = p.type;

    if (t === 'rf' || t === 'yn' || t === 'mc' || t === 'match') {
      (p.items || []).forEach((it, ii) => {
        const li = h(`<li class="eitem"></li>`);
        if (it.audio) li.appendChild(audioBtn(it.audio, it.plays || p.plays, strict, players));
        if (it.text) li.appendChild(h(`<div class="etext small-text">${it.text}</div>`));
        li.appendChild(h(`<div class="eq">${it.q}</div>`));
        const name = `p${pi}i${ii}`;
        let choices;
        if (t === 'rf') choices = [['r', 'Richtig'], ['f', 'Falsch']];
        else if (t === 'yn') choices = [['j', 'Ja'], ['n', 'Nein']];
        else if (t === 'mc') choices = it.o.map((o, k) => [String(k), `<b>${L[k]}</b> ${esc(o)}`]);
        else choices = opts.map(o => [o.k, `<b>${o.k}</b>`]).concat(p.none ? [['x', '<b>x</b>']] : []);
        li.appendChild(h(`<div class="echoices ${t === 'match' ? 'row' : ''}">${choices.map(([v, lab]) => `<label class="ech"><input type="radio" name="${name}" value="${v}"><span>${lab}</span></label>`).join('')}</div>`));
        li._check = () => {
          const sel = $('input:checked', li);
          const val = sel ? sel.value : null;
          let right;
          if (t === 'rf') right = it.a ? 'r' : 'f';
          else if (t === 'yn') right = it.a ? 'j' : 'n';
          else if (t === 'mc') right = String(it.a);
          else right = it.a;
          const ok = val === right;
          $$('input', li).forEach(x => { x.disabled = true; const lab = x.parentElement; if (x.value === right) lab.classList.add('ok'); else if (x.checked) lab.classList.add('bad'); });
          li.classList.add(ok ? 'is-ok' : 'is-bad');
          if (it.e) li.appendChild(h(`<div class="expl">${DL.icon('lightbulb')} ${esc(it.e)}</div>`));
          if (it.audio) li.appendChild(h(transcript(it.audio)));
          return ok;
        };
        list.appendChild(li);
      });
      el._grade = () => {
        let got = 0;
        $$('.eitem', list).forEach(li => { if (li._check()) got++; });
        if (p.audio) el.appendChild(h(transcript(p.audio)));
        if (p.e) el.appendChild(h(`<div class="expl">${DL.icon('lightbulb')} ${p.e}</div>`));
        return { got, max: p.items.length };
      };
    }

    else if (t === 'form') {
      p.fields.forEach(f => {
        const li = h(`<li class="eitem form-row"><label>${esc(f.label)}</label><input class="form-in" type="text" autocomplete="off" spellcheck="false"></li>`);
        li._check = () => {
          const inp = $('input', li);
          const ok = f.a.some(x => DL.norm(x) === DL.norm(inp.value));
          inp.disabled = true;
          inp.classList.add(ok ? 'ok' : 'bad');
          li.classList.add(ok ? 'is-ok' : 'is-bad');
          li.appendChild(h(`<div class="expl">${ok ? DL.icon('check') : DL.icon('x') + ' Correct:'} ${esc(f.a[0])}${f.e ? ' · ' + esc(f.e) : ''}</div>`));
          return ok;
        };
        list.appendChild(li);
      });
      el.insertBefore(DL.umlautBar(), list);
      el._grade = () => {
        let got = 0;
        $$('.eitem', list).forEach(li => { if (li._check()) got++; });
        return { got, max: p.fields.length };
      };
    }

    else if (t === 'write') {
      list.remove();
      el.appendChild(h(`<div class="etask">${p.task}${p.points ? `<ul class="epoints">${p.points.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
        <p class="muted small">Write about <b>${p.words}</b> words.${p.greeting ? ' Do not forget the greeting (Anrede) and closing (Gruß).' : ''}</p></div>`));
      el.appendChild(DL.umlautBar());
      const ta = h('<textarea class="write-area" rows="10" spellcheck="false" placeholder="Schreiben Sie hier …"></textarea>');
      el.appendChild(ta);
      const meter = h('<div class="wmeter muted small">0 words</div>');
      el.appendChild(meter);
      const target = parseInt(String(p.words).replace(/\D.*$/, ''), 10) || 50;
      ta.oninput = () => {
        const n = (ta.value.match(/[A-Za-zÄÖÜäöüß0-9]+/g) || []).length;
        meter.innerHTML = `<b>${n}</b> words · target ≈ ${p.words} <span class="mini-bar inline"><span style="width:${Math.min(100, n / target * 100)}%;background:${n < target * 0.7 ? 'var(--g4)' : n > target * 1.4 ? 'var(--g4)' : 'var(--ok)'}"></span></span>`;
      };
      el._grade = () => writeGrade(el, p, ta, target, examKey, pi);
    }

    else if (t === 'speak') {
      list.remove();
      el.appendChild(h(`<div class="etask">${p.task}${p.points ? `<ul class="epoints">${p.points.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>`));
      if (p.phrases) el.appendChild(h(`<details class="phrases"><summary>${DL.icon('briefcase')} Useful phrases (Redemittel)</summary><ul>${p.phrases.map(x => `<li>${esc(x)} <button class="speak" data-say="${esc(x)}">${DL.icon('volume-2')}</button></li>`).join('')}</ul></details>`));
      const tools = h(`<div class="speak-tools"><button class="btn prep">${DL.icon('hourglass')} Preparation ${p.prep || 1} min</button><button class="btn talk">${DL.icon('messages-square')} Speaking ${p.talk || 1} min</button><span class="stimer"></span></div>`);
      el.appendChild(tools);
      const recRow = h('<div class="listen-row"></div>');
      el.appendChild(recRow);
      const R = DL.recorder();
      if (R.supported) {
        const rb = button(DL.icon('circle-dot') + ' Record my answer', '', async () => {
          if (rb.dataset.on) {
            const url = await R.stop();
            rb.dataset.on = ''; rb.innerHTML = DL.icon('circle-dot') + ' Record again';
            if (url) recRow.appendChild(h(`<audio controls src="${url}"></audio>`));
          } else {
            try { await R.start(); rb.dataset.on = '1'; rb.innerHTML = DL.icon('square') + ' Stop recording'; } catch (e) { rb.innerHTML = 'Microphone not available'; }
          }
        });
        recRow.appendChild(rb);
      }
      const st = $('.stimer', tools);
      // its own interval only, so the module countdown keeps running
      let sid = null;
      const countdown = mins => {
        if (sid) clearInterval(sid);
        const end = Date.now() + mins * 60000;
        sid = DL.every(() => { const l = Math.max(0, Math.round((end - Date.now()) / 1000)); st.innerHTML = fmt(l); if (!l) { clearInterval(sid); sid = null; st.innerHTML = DL.icon('alarm-clock') + ' Zeit!'; } }, 250);
      };
      $('.prep', tools).onclick = () => countdown(p.prep || 1);
      $('.talk', tools).onclick = () => countdown(p.talk || 1);
      $$('.phrases .speak', el).forEach(b => { b.onclick = () => DL.speak(b.dataset.say); });
      if (p.examiner) el.appendChild(audioBtn(p.examiner, 0, false, players, 'Hear the examiner'));
      el._grade = () => selfRubric(el, p, 'speak');
    }
    else {
      el._grade = () => ({ got: 0, max: 0 });
    }
    return el;
  }

  /* writing: automatic checks + model + self-assessment */
  function writeGrade(el, p, ta, target, examKey, pi) {
    const text = ta.value;
    ta.disabled = true;
    const n = (text.match(/[A-Za-zÄÖÜäöüß0-9]+/g) || []).length;
    const checks = [];
    checks.push([n >= target * 0.7, `Length: ${n} words (target about ${p.words})`]);
    if (p.greeting) {
      checks.push([/^(\s*)(liebe|lieber|hallo|hi|sehr geehrte|sehr geehrter|guten tag)/i.test(text), 'Greeting at the start (Liebe … / Hallo … / Sehr geehrte …)']);
      checks.push([/(viele grüße|liebe grüße|herzliche grüße|mit freundlichen grüßen|beste grüße|bis bald|grüße|dein|deine|ihr|ihre)\s*[,!.]?\s*\n?.{0,40}$/i.test(text.trim()), 'Closing at the end (Viele Grüße / Mit freundlichen Grüßen …)']);
    }
    // connectors and linking phrases (\b does not work with umlauts, so use explicit letter boundaries)
    const CONN = 'weil|dass|wenn|obwohl|deshalb|trotzdem|denn|aber|außerdem|danach|zuerst|dann|deswegen|damit|sodass|als|nachdem|während|allerdings|jedoch|zwar|einerseits|andererseits|' +
      'daher|darum|zudem|darüber hinaus|folglich|somit|dennoch|stattdessen|außerdem|schließlich|zunächst|anschließend|erstens|zweitens|zum beispiel|beispielsweise|' +
      'zusammenfassend|abschließend|insgesamt|im gegensatz dazu|vorausgesetzt|falls|sofern|indem|ob|sowohl|weder|nicht nur|je|desto|umso|' +
      'meiner meinung nach|meiner ansicht nach|ich finde|ich denke|ich glaube|ich bin der meinung';
    const conn = (text.match(new RegExp('(?<![A-Za-zÄÖÜäöüß])(' + CONN + ')(?![A-Za-zÄÖÜäöüß])', 'gi')) || []);
    if (target >= 30) checks.push([conn.length >= Math.round(target / 30), `Connectors: ${conn.length} (${[...new Set(conn.map(c => c.toLowerCase()))].slice(0, 8).join(', ') || 'none'}). Linking words make a text coherent.`]);
    if (p.formal) checks.push([/\b(Sie|Ihnen|Ihr|Ihre)\b/.test(text) && !/\b(du|dich|dir)\b/i.test(text), 'Formal register: “Sie” and no “du”']);
    if (p.informal) checks.push([/\b(du|dich|dir|dein|deine)\b/i.test(text), 'Informal register: “du” to a friend']);
    el.appendChild(h(`<div class="autocheck"><h3>${DL.icon('search')} Automatic checks</h3><ul>${checks.map(([ok, t]) => `<li class="${ok ? 'ok-t' : 'bad-t'}">${ok ? DL.icon('check') : DL.icon('x')} ${esc(t)}</li>`).join('')}</ul>
      <p class="muted small">The app cannot judge grammar offline. Compare carefully with the model answer, then rate yourself.</p></div>`));
    examinerFeedback(el, examKey, pi, text);
    return selfRubric(el, p, 'write', checks);
  }

  /* Examiner feedback from an AI model: mistakes with reasons, recommendations and an improved
     version, a score from 1 to 10 per criterion and overall. Only where a feedback server is
     configured (window.AI_FEEDBACK, see scripts/dev-server.js and server/schreiben.js); the API
     key stays on that server. Needs a sign-in: the server counts the evaluations per account
     (server/quota.js) and answers with how many are used. Shown next to the self-rating; it does
     not change the module score. Everything the model returns is shown escaped. */
  function examinerFeedback(el, examKey, pi, text) {
    const cfg = window.AI_FEEDBACK;
    if (!cfg || typeof cfg.url !== 'string') return;
    const box = h(`<div class="ai-fb"><h3>${DL.icon('graduation-cap')} Examiner feedback</h3><div class="ai-body"></div></div>`);
    el.appendChild(box);
    const body = $('.ai-body', box);
    if ((text.match(/[A-Za-zÄÖÜäöüß0-9]+/g) || []).length < 3) {
      body.innerHTML = '<p class="muted">Write a few sentences to get examiner feedback.</p>';
      return;
    }
    const signIn = msg => {
      body.innerHTML = `<p class="muted">${esc(msg)}</p>`;
      body.appendChild(linkBtn(DL.icon('log-in') + ' Sign in or create a free account', '#/pro', 'primary'));
    };
    if (!DL.isPro || !DL.isPro()) return signIn('Sign in to get examiner feedback on your text.');
    const load = async () => {
      body.innerHTML = '<p class="ai-wait muted"><span class="spinner" aria-hidden="true"></span> The examiner is reading your text. This takes about 20 seconds.</p>';
      try {
        const token = DL.authToken ? await DL.authToken() : null;
        if (!token) return signIn('Sign in to get examiner feedback on your text.');
        const r = await fetch(cfg.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: JSON.stringify({ exam: examKey, part: pi, text })
        });
        const j = await r.json().catch(() => ({}));
        if (j && j.code === 'signin') return signIn(j.error);
        if (j && j.code === 'limit') {
          body.innerHTML = `<p class="ai-limit">${DL.icon('lock')} ${esc(j.error)}</p>`;
          return;
        }
        if (!r.ok || !j || typeof j.score !== 'number') throw new Error((j && j.error) || 'Feedback is not available right now.');
        body.innerHTML = feedbackHTML(j);
        const imp = $('.ai-improved h4', body);
        if (imp && j.improved) imp.appendChild(DL.speakBtn(j.improved.replace(/\n+/g, ' '), 'Listen'));
      } catch (e) {
        body.innerHTML = `<p class="bad-t">${DL.icon('x')} ${esc(e.message && e.message !== 'Failed to fetch' ? e.message : 'Feedback is not available right now.')}</p>`;
        body.appendChild(button(DL.icon('rotate-ccw') + ' Try again', '', load));
      }
    };
    load();
  }

  function feedbackHTML(f) {
    const n = v => Math.min(10, Math.max(1, Math.round(+v) || 1));
    const nl = s => esc(s).replace(/\n/g, '<br>');
    const crit = (f.criteria || []).map(c => `<div class="ai-crit-row"><div class="ai-crit-head"><b>${esc(c.label)}</b><span>${n(c.score)} / 10</span></div>
      <span class="mini-bar"><span style="width:${n(c.score) * 10}%"></span></span>${c.comment ? `<div class="muted small">${esc(c.comment)}</div>` : ''}</div>`).join('');
    const mistakes = f.mistakes || [];
    return `<div class="ai-head"><div class="ai-total"><b>${n(f.score)}</b><small>/ 10</small></div><p>${esc(f.summary || '')}</p></div>
      <div class="ai-crit">${crit}</div>
      <h4>${DL.icon('pen-line')} Mistakes${mistakes.length ? ` (${mistakes.length})` : ''}</h4>
      ${mistakes.length ? `<ol class="ai-mistakes">${mistakes.map(m => `<li><div><span class="ai-orig">${esc(m.original)}</span> ${DL.icon('arrow-right')} <span class="ai-corr">${esc(m.correction)}</span> <span class="ai-cat">${esc(m.category)}</span></div>
        <div class="muted small">${esc(m.explanation)}</div></li>`).join('')}</ol>` : '<p class="muted">No mistakes found.</p>'}
      ${(f.recommendations || []).length ? `<h4>${DL.icon('lightbulb')} Recommendations</h4><ul class="ai-recs">${f.recommendations.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
      ${f.improved ? `<div class="ai-improved"><h4>${DL.icon('sparkles')} Improved version</h4><div class="model-text">${nl(f.improved)}</div></div>` : ''}
      ${f.quota && f.quota.limit ? `<p class="ai-quota muted small">Examiner evaluations used: ${+f.quota.used || 0} of ${+f.quota.limit}.</p>` : ''}`;
  }

  /* self-assessment with the four official criteria, 0–2 points each (live) */
  function selfRubric(el, p, kind, checks) {
    const crit = kind === 'write'
      ? [['Task', 'All content points covered, in a suitable order'], ['Coherence', 'Linked sentences, greeting/closing, paragraphs'], ['Vocabulary', 'Varied, fitting words for the topic'], ['Grammar', 'Sentence structure, endings, verb forms']]
      : [['Task', 'Completed the task, all points covered'], ['Fluency', 'Speaking without long pauses'], ['Vocabulary', 'Words fitting the topic, varied'], ['Grammar & pronunciation', 'Mostly correct, easy to understand']];
    if (p.model) el.appendChild(h(`<div class="model-ans"><h3>${DL.icon('file-text')} Model answer</h3><div class="model-text">${esc(p.model).replace(/\n/g, '<br>')}</div></div>`));
    const mb = $('.model-ans h3', el);
    if (mb && p.model) mb.appendChild(DL.speakBtn(p.model.replace(/\n/g, ' '), 'Listen to the model'));
    const box = h(`<div class="rubric"><h3>${DL.icon('star')} Rate yourself honestly</h3>${crit.map(([k, d], i) => `<div class="rub-row"><div><b>${k}</b><div class="muted small">${d}</div></div>
      <div class="rub-opts">${[0, 1, 2].map(v => `<label><input type="radio" name="rub${i}_${Math.random().toString(36).slice(2, 6)}" value="${v}" ${v === 1 ? 'checked' : ''}> ${[DL.icon('x') + ' not yet', '◐ partly', DL.icon('check') + ' yes'][v]}</label>`).join('')}</div></div>`).join('')}
      <p class="muted small">Your rating is counted when you change it. Default is “partly”.</p></div>`);
    el.appendChild(box);
    let auto = 0;
    if (checks && checks.length) auto = checks.filter(c => c[0]).length / checks.length;
    const r = { got: 0, max: 0 };
    const calc = () => {
      const vals = $$('.rub-row', box).map(row => +($('input:checked', row) || { value: 0 }).value);
      const self = vals.reduce((a, b) => a + b, 0) / (vals.length * 2);
      const share = checks && checks.length ? 0.8 * self + 0.2 * auto : self;
      r.got = Math.round(share * 10);
      r.max = 10;
      return r;
    };
    $$('input', box).forEach(x => { x.onchange = () => { calc(); if (DL.onRubricChange) DL.onRubricChange(); }; });
    return calc();
  }
})();
