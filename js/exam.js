/* =========================================================
   Deutsch Lernen – exam preparation (A1–B2 mock exams)
   Data: window.EXAMS[key] = { level, set, title, pass, intro, tips, modules: { lesen, hoeren, schreiben, sprechen } }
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
    { id: 'lesen', de: 'Lesen', en: 'Reading', icon: '📰' },
    { id: 'hoeren', de: 'Hören', en: 'Listening', icon: '🎧' },
    { id: 'schreiben', de: 'Schreiben', en: 'Writing', icon: '✍️' },
    { id: 'sprechen', de: 'Sprechen', en: 'Speaking', icon: '🗣️' }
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
  DL.examLabel = key => `${DL.examLevel(key)} · Modellsatz ${DL.examSetNo(key)}`;
  /* level score for the dashboard: the best mock exam of that level */
  DL.levelExamScore = lvl => {
    const s = DL.examSets(lvl).map(DL.examScore).filter(v => v != null);
    return s.length ? Math.max(...s) : null;
  };

  /* ---------------- overview ---------------- */
  DL.showExamHome = () => {
    const main = $('#main');
    main.innerHTML = DL.pageHead('🎓', 'Prüfungstraining · Exam preparation',
      'Original mock exams that follow the structure, task types, number of items and timing of the official Goethe-Zertifikat model tests A1–B2. There are two complete mock exams per level. Each has four modules; you pass a module with 60%.', '', 'Exam') +
      DL.LEVELS.map(Lv => {
        const keys = DL.examSets(Lv.id);
        if (!keys.length) return '';
        return `<h2 class="exam-row-h" style="--lc:${Lv.color}">${Lv.id}</h2><section class="exam-grid">${keys.map(k => {
          const ex = DL.EXAMS[k];
          const sc = DL.state.exams[k] || {};
          return `<a class="exam-card" href="#/exam/${k}" style="--lc:${Lv.color}">
            <div class="exam-lvl">${Lv.id} <small>· ${DL.examSetNo(k)}</small></div>
            <div class="tc-title">${esc(ex.title)}</div>
            <div class="exam-mods">${MODS.map(m => `<span title="${m.en}">${m.icon} ${sc[m.id] == null ? '–' : sc[m.id] + '%'}</span>`).join('')}</div></a>`;
        }).join('')}</section>`;
      }).join('') +
      `<div class="card"><h2>How to use the mock exams</h2>
      <ol class="steps">
        <li><b>First learn, then test.</b> Do the grammar topics and vocabulary of a level before its mock exam.</li>
        <li><b>Practise module by module.</b> Start with untimed practice. Switch on <i>exam conditions</i> (timer, limited replays) when you feel ready.</li>
        <li><b>Read the solutions.</b> After you submit, every answer is explained, and the Hören transcripts are shown. That is where most of the learning happens.</li>
        <li><b>Writing and speaking</b> cannot be checked automatically offline. Write or speak, then compare with the model answer and score yourself honestly with the official criteria.</li>
      </ol>
      <table class="mini-table"><tr><th>Level</th><th>Lesen</th><th>Hören</th><th>Schreiben</th><th>Sprechen</th></tr>
        <tr><td>A1</td><td>3 parts · 25 min</td><td>3 parts · ~20 min</td><td>form + short message (~30 words) · 20 min</td><td>introduce yourself, ask & answer, make requests · ~15 min (group)</td></tr>
        <tr><td>A2</td><td>4 parts · 30 min</td><td>4 parts · ~30 min</td><td>2 messages (20–30 / 30–40 words) · 30 min</td><td>ask & answer, talk about yourself, plan something together · ~15 min</td></tr>
        <tr><td>B1</td><td>5 parts · 65 min</td><td>4 parts · ~40 min</td><td>2 e-mails + an opinion post (~80 / ~80 / ~40 words) · 60 min</td><td>plan together, presentation, Q&A · ~15 min</td></tr>
        <tr><td>B2</td><td>5 parts · 65 min</td><td>4 parts · ~40 min</td><td>forum post (~150 words) + formal message (~100 words) · 75 min</td><td>short talk + discussion · ~15 min</td></tr></table>
      </div>`;
  };

  DL.showExamLevel = lvl => {
    const ex = DL.EXAMS[lvl];
    if (!ex) return DL.showExamHome();
    const sc = DL.state.exams[lvl] || {};
    const total = DL.examScore(lvl);
    const others = DL.examSets(DL.examLevel(lvl)).filter(k => k !== lvl);
    $('#main').innerHTML = DL.pageHead('🎓', esc(ex.title), ex.intro || '', `${DL.gradeBadge(total, 'big')}<small>${total == null ? 'not started' : 'average ' + total + '%'}</small>`, '<a href="#/exam">Exam</a>') +
      (others.length ? `<p class="muted">Also available: ${others.map(k => `<a href="#/exam/${k}">${esc(DL.EXAMS[k].title)}</a>`).join(' · ')}</p>` : '') +
      `<section class="mod-grid">${MODS.map(m => {
        const mod = ex.modules[m.id];
        if (!mod) return '';
        const v = sc[m.id];
        return `<a class="mod-card ${v != null && v >= (ex.pass || 60) ? 'passed' : ''}" href="#/exam/${lvl}/${m.id}">
          <div class="mod-ico">${m.icon}</div><div><div class="tc-title">${m.de} <span class="muted">· ${m.en}</span></div>
          <div class="muted small">${mod.parts.length} part${mod.parts.length > 1 ? 's' : ''} · ${mod.time} min</div></div>
          <div class="mod-score">${v == null ? '<span class="muted">–</span>' : `<b>${v}%</b><small>${v >= (ex.pass || 60) ? '✔ bestanden' : 'not yet'}</small>`}</div></a>`;
      }).join('')}</section>
      ${ex.tips ? `<div class="card"><h3>💡 Tips for ${lvl}</h3><ul>${ex.tips.map(t => `<li>${t}</li>`).join('')}</ul></div>` : ''}`;
  };

  /* ---------------- run a module ---------------- */
  DL.showExamModule = (lvl, modId) => {
    const ex = DL.EXAMS[lvl];
    const mod = ex && ex.modules[modId];
    if (!mod) return DL.showExamLevel(lvl);
    const M = MODS.find(m => m.id === modId);
    const main = $('#main');
    const label = DL.examLabel(lvl);
    main.innerHTML = DL.pageHead(M.icon, `${label} · ${M.de}`, `${M.en} · ${mod.parts.length} part(s) · ${mod.time} minutes`, '', `<a href="#/exam">Exam</a> › <a href="#/exam/${lvl}">${label}</a>`) +
      `<div class="card exam-start">
        ${mod.intro ? `<p>${mod.intro}</p>` : ''}
        <label class="toggle"><input type="checkbox" id="cond"> ⏱️ Exam conditions (countdown timer${modId === 'hoeren' ? ', audio only as often as in the real exam' : ''})</label>
        <div class="actions"><button class="btn primary big" id="go">▶ Start ${M.de}</button></div></div>`;
    $('#go').onclick = () => run($('#cond').checked);

    function run(strict) {
      const players = [];
      main.innerHTML = DL.pageHead(M.icon, `${label} · ${M.de}`, '', `<div class="exam-timer" id="etimer">${strict ? fmt(mod.time * 60) : '∞'}</div><small>${strict ? 'time left' : 'practice mode'}</small>`,
        `<a href="#/exam">Exam</a> › <a href="#/exam/${lvl}">${label}</a>`) + '<div id="parts"></div><div class="actions exam-submit"></div><div id="eres"></div>';
      const wrap = $('#parts', main);
      mod.parts.forEach((p, pi) => wrap.appendChild(renderPart(p, pi, strict, players)));
      const sub = button('✔ Submit and check', 'primary big', () => grade());
      if (modId !== 'schreiben' && modId !== 'sprechen') $('.exam-submit', main).appendChild(sub);
      else $('.exam-submit', main).appendChild(button('✔ Finish and score myself', 'primary big', () => grade()));
      if (strict) {
        const end = Date.now() + mod.time * 60 * 1000;
        DL.every(() => {
          const left = Math.max(0, Math.round((end - Date.now()) / 1000));
          const t = $('#etimer');
          if (t) { t.textContent = fmt(left); t.classList.toggle('low', left < 120); }
          if (left <= 0) { DL.clearTimers(); alert('Time is up! Your answers will now be checked.'); grade(); }
        }, 1000);
      }
      DL.onLeave(() => players.forEach(p => p.stop && p.stop()));
      let graded = false;
      function grade() {
        if (graded) return;
        graded = true;
        DL.clearTimers();
        DL.stopSpeech();
        const results = $$('.epart', wrap).map(el => el._grade());
        const selfRated = modId === 'schreiben' || modId === 'sprechen';
        $('.exam-submit', main).innerHTML = '';
        const res = $('#eres', main);
        let xpGiven = false;
        const summarize = () => {
          let got = 0, max = 0;
          const rows = results.map((r, pi) => {
            got += r.got; max += r.max;
            return `<tr><td>${esc(mod.parts[pi].title || 'Teil ' + (pi + 1))}</td><td>${r.got} / ${r.max}</td><td>${DL.gradeBadge(DL.pctOf(r.got, r.max), 'sm')}</td></tr>`;
          });
          const pct = DL.pctOf(got, max);
          let info;
          if (selfRated) {
            // self-assessment: keep the latest honest rating, not the best one
            const o = DL.state.exams[lvl] = DL.state.exams[lvl] || {};
            info = { prev: null, best: false };
            o[modId] = pct;
            DL.save();
          } else info = DL.recordBest('exams', lvl, modId, pct);
          if (!xpGiven) { xpGiven = true; DL.addXP(Math.round(pct / 4)); }
          const pass = pct >= (ex.pass || 60);
          res.innerHTML = `<div class="card"><h2>${pass ? '✔ Bestanden – passed!' : '✘ Nicht bestanden – not passed yet'}</h2>
            ${DL.resultHTML(pct, info, `${got} of ${max} points · pass mark ${ex.pass || 60}%`)}
            <table class="mini-table"><tr><th>Part</th><th>Points</th><th></th></tr>${rows.join('')}</table>
            <p class="muted">${selfRated ? 'Scroll up to compare with the model answers. Change your self-ratings there and this score updates.' :
              `Scroll up: correct answers are marked green, wrong ones red, with explanations${modId === 'hoeren' ? ' and transcripts' : ''}.`}</p></div>`;
          const a = h('<div class="actions"></div>');
          a.appendChild(button('↻ Try again', '', () => DL.showExamModule(lvl, modId)));
          a.appendChild(linkBtn('Back to ' + label, '#/exam/' + lvl, 'primary'));
          $('.card', res).appendChild(a);
          return { pct, pass };
        };
        DL.onRubricChange = summarize;
        DL.onLeave(() => { DL.onRubricChange = null; });
        const first = summarize();
        if (!selfRated) res.scrollIntoView({ behavior: 'smooth' });
        else $('.epart', wrap).scrollIntoView({ behavior: 'smooth' });
        if (first.pass && first.pct >= 90 && !selfRated) DL.confetti();
      }
    }
  };
  const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

  /* audio player with a play counter */
  function audioBtn(lines, plays, strict, players, label) {
    const el = h(`<div class="audio"><button class="btn play">▶ ${label || 'Play'}</button><span class="plays muted small"></span><div class="now muted small"></div></div>`);
    let count = 0, player = null;
    const max = strict ? (plays || 2) : 0;
    const b = $('.play', el), info = $('.plays', el), now = $('.now', el);
    const upd = () => { info.textContent = max ? `${Math.max(0, max - count)} of ${max} plays left` : (plays ? `(in the exam you hear this ${plays === 1 ? 'once' : 'twice'})` : ''); };
    upd();
    b.onclick = () => {
      if (player) { player.stop(); player = null; b.textContent = '▶ ' + (label || 'Play'); now.textContent = ''; return; }
      if (max && count >= max) return;
      count++;
      upd();
      b.textContent = '⏹ Stop';
      players.forEach(p => p.stop && p.stop());
      player = DL.speakLines(lines, {
        onLine: (i, ln) => { now.textContent = '🔈 ' + ({ N: 'Ansage', F: 'Frau', M: 'Mann', K: 'Kind' }[ln.who] || '') + ' …'; },
        onDone: () => { player = null; b.textContent = '▶ ' + (label || 'Play'); now.textContent = ''; if (max && count >= max) b.disabled = true; }
      });
      players.push(player);
    };
    return el;
  }
  const transcript = lines => `<details class="transcript"><summary>📜 Transcript</summary>${lines.map(l => `<p><b>${{ N: 'Ansage', F: 'Frau', M: 'Mann', K: 'Kind' }[l.who] || ''}:</b> ${esc(l.t)}</p>`).join('')}</details>`;

  function renderPart(p, pi, strict, players) {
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
          if (it.e) li.appendChild(h(`<div class="expl">💡 ${esc(it.e)}</div>`));
          if (it.audio) li.appendChild(h(transcript(it.audio)));
          return ok;
        };
        list.appendChild(li);
      });
      el._grade = () => {
        let got = 0;
        $$('.eitem', list).forEach(li => { if (li._check()) got++; });
        if (p.audio) el.appendChild(h(transcript(p.audio)));
        if (p.e) el.appendChild(h(`<div class="expl">💡 ${p.e}</div>`));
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
          li.appendChild(h(`<div class="expl">${ok ? '✔' : '✘ Correct:'} ${esc(f.a[0])}${f.e ? ' · ' + esc(f.e) : ''}</div>`));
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
      el._grade = () => writeGrade(el, p, ta, target);
    }

    else if (t === 'speak') {
      list.remove();
      el.appendChild(h(`<div class="etask">${p.task}${p.points ? `<ul class="epoints">${p.points.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>`));
      if (p.phrases) el.appendChild(h(`<details class="phrases"><summary>🧰 Useful phrases (Redemittel)</summary><ul>${p.phrases.map(x => `<li>${esc(x)} <button class="speak" data-say="${esc(x)}">🔊</button></li>`).join('')}</ul></details>`));
      const tools = h(`<div class="speak-tools"><button class="btn prep">⏳ Preparation ${p.prep || 1} min</button><button class="btn talk">🗣️ Speaking ${p.talk || 1} min</button><span class="stimer"></span></div>`);
      el.appendChild(tools);
      const recRow = h('<div class="listen-row"></div>');
      el.appendChild(recRow);
      const R = DL.recorder();
      if (R.supported) {
        const rb = button('⏺ Record my answer', '', async () => {
          if (rb.dataset.on) {
            const url = await R.stop();
            rb.dataset.on = ''; rb.textContent = '⏺ Record again';
            if (url) recRow.appendChild(h(`<audio controls src="${url}"></audio>`));
          } else {
            try { await R.start(); rb.dataset.on = '1'; rb.textContent = '⏹ Stop recording'; } catch (e) { rb.textContent = 'Microphone not available'; }
          }
        });
        recRow.appendChild(rb);
      }
      const st = $('.stimer', tools);
      const countdown = mins => {
        DL.clearTimers();
        const end = Date.now() + mins * 60000;
        DL.every(() => { const l = Math.max(0, Math.round((end - Date.now()) / 1000)); st.textContent = fmt(l); if (!l) { DL.clearTimers(); st.textContent = '⏰ Zeit!'; } }, 250);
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
  function writeGrade(el, p, ta, target) {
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
    el.appendChild(h(`<div class="autocheck"><h3>🔎 Automatic checks</h3><ul>${checks.map(([ok, t]) => `<li class="${ok ? 'ok-t' : 'bad-t'}">${ok ? '✔' : '✘'} ${esc(t)}</li>`).join('')}</ul>
      <p class="muted small">The app cannot judge grammar offline. Compare carefully with the model answer, then rate yourself.</p></div>`));
    return selfRubric(el, p, 'write', checks);
  }

  /* self-assessment with the four official criteria, 0–2 points each (live) */
  function selfRubric(el, p, kind, checks) {
    const crit = kind === 'write'
      ? [['Task', 'All content points covered, in a suitable order'], ['Coherence', 'Linked sentences, greeting/closing, paragraphs'], ['Vocabulary', 'Varied, fitting words for the topic'], ['Grammar', 'Sentence structure, endings, verb forms']]
      : [['Task', 'Completed the task, all points covered'], ['Fluency', 'Speaking without long pauses'], ['Vocabulary', 'Words fitting the topic, varied'], ['Grammar & pronunciation', 'Mostly correct, easy to understand']];
    if (p.model) el.appendChild(h(`<div class="model-ans"><h3>📄 Model answer</h3><div class="model-text">${esc(p.model).replace(/\n/g, '<br>')}</div></div>`));
    const mb = $('.model-ans h3', el);
    if (mb && p.model) mb.appendChild(DL.speakBtn(p.model.replace(/\n/g, ' '), 'Listen to the model'));
    const box = h(`<div class="rubric"><h3>⭐ Rate yourself honestly</h3>${crit.map(([k, d], i) => `<div class="rub-row"><div><b>${k}</b><div class="muted small">${d}</div></div>
      <div class="rub-opts">${[0, 1, 2].map(v => `<label><input type="radio" name="rub${i}_${Math.random().toString(36).slice(2, 6)}" value="${v}" ${v === 1 ? 'checked' : ''}> ${['✘ not yet', '◐ partly', '✔ yes'][v]}</label>`).join('')}</div></div>`).join('')}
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
