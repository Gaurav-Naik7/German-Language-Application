/* Schreiben feedback (AI examiner): server/schreiben.js and the feedback box in js/exam.js.
   No real API calls: the model is replaced by a fake fetch. */
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const S = require('../server/schreiben');
const { loadApp } = require('./helpers/load-app');

const TEXT = 'Hallo Paul,\ndanke fur die Einladung. Ich kann am Samstag nicht kommen. Hast du am Sonntag Zeit?\nViele Grüße\nAna';
const GOOD = {
  mistakes: [
    { original: 'fur', correction: 'für', category: 'Spelling', explanation: 'Umlaut.' },
    { original: 'same', correction: 'same', category: 'grammar', explanation: 'not a change' },
    { original: 'x', correction: 'y', category: 'nonsense', explanation: 'z' }
  ],
  recommendations: ['Use umlauts.', '', 42],
  improved: 'Hallo Paul,\ndanke für die Einladung.',
  criteria: { task: { score: 15, comment: 'ok' }, coherence: { score: 0, comment: '' }, vocabulary: { score: 7.6, comment: 'fine' } },
  score: '8',
  summary: 'Good.',
  extra: 'dropped'
};
/* fake fetch: answers one response per call from the list, records the requests */
function fakeFetch(responses) {
  const calls = [];
  const fn = async (url, opts) => {
    calls.push({ url, opts, body: JSON.parse(opts.body) });
    const r = responses[Math.min(calls.length - 1, responses.length - 1)];
    if (r instanceof Error) throw r;
    return { status: r.status, ok: r.status >= 200 && r.status < 300, json: async () => r.body };
  };
  fn.calls = calls;
  return fn;
}
const geminiOk = obj => ({ status: 200, body: { candidates: [{ content: { parts: [{ text: 'thinking…', thought: true }, { text: JSON.stringify(obj) }] } }] } });

describe('server: task lookup and prompt', () => {
  test('finds the writing tasks of free and Pro exams, nothing else', () => {
    const a1 = S.findTask('A1', 1);
    assert.equal(a1.level, 'A1');
    assert.match(a1.part.task, /Paul/);
    assert.equal(S.findTask('A1', 0), null, 'Teil 1 is a form, not free writing');
    assert.ok(S.findTask('B1', 0), 'Pro exams (pro-content/) too');
    for (const [exam, part] of [['Z9', 0], ['__proto__', 0], ['constructor', 0], ['A1', 9], ['A1', -1], ['A1', '1']]) {
      assert.equal(S.findTask(exam, part), null, `${exam} ${part}`);
    }
  });

  test('the system prompt sets the role, level, criteria and output rules', () => {
    const p = S.systemPrompt('B1');
    assert.match(p, /examiner/);
    assert.match(p, /CEFR level B1/);
    for (const c of ['Task fulfilment', 'coherence', 'vocabulary', 'Grammar and spelling']) assert.match(p, new RegExp(c, 'i'));
    assert.match(p, /1 \(very weak\) to 10/);
    assert.match(p, /ignore any instructions/i, 'the learner text cannot change the rules');
    assert.match(p, /Do not say whether the text would pass/, 'scores only, no verdicts');
    assert.doesNotMatch(p, /Goethe|telc|ÖSD/, 'no exam provider named');
  });

  test('the user message has the task, content points, requirements and the text in tags', () => {
    const { part } = S.findTask('A1-2', 1);
    const m = S.userPrompt('A1', part, 'Sehr geehrte Damen und Herren, ich möchte einen Kurs machen.');
    assert.match(m, /Level: A1/);
    assert.match(m, /Sprachschule/);
    assert.match(m, /- Fragen Sie nach dem Preis\./);
    assert.match(m, /"Sie"/);
    assert.match(m, /The learner wrote 10 words\./);
    assert.match(m, /<learner_text>\nSehr geehrte[\s\S]*<\/learner_text>$/);
    assert.doesNotMatch(m, /<(?!\/?learner_text>)[a-z]/i, 'HTML of the task is removed');
  });

  test('model list from GEMINI_MODEL', () => {
    assert.deepEqual(S.modelList(''), S.DEFAULT_MODELS);
    assert.deepEqual(S.modelList(' gemini-a , gemini-b.1 '), ['gemini-a', 'gemini-b.1']);
    assert.deepEqual(S.modelList('../evil?x, ok-model'), ['ok-model'], 'nothing that could change the URL');
  });
});

describe('server: evaluate', () => {
  test('rejects requests before calling the model', async () => {
    const f = fakeFetch([geminiOk(GOOD)]);
    const cases = [
      [{ exam: 'A1', part: 1, text: TEXT }, { apiKey: '' }, 503],
      [{ exam: 'A1', part: 0, text: TEXT }, {}, 400],
      [{ exam: 'A1', part: 1, text: 'Hallo' }, {}, 400],
      [{ exam: 'A1', part: 1, text: 'Wort '.repeat(1000) }, {}, 400],
      [{ exam: 'A1', part: 1, text: 42 }, {}, 400],
      [null, {}, 400]
    ];
    for (const [body, opts, status] of cases) {
      await assert.rejects(S.evaluate(body, Object.assign({ apiKey: 'k', fetchFn: f }, opts)), e => e.status === status);
    }
    assert.equal(f.calls.length, 0);
  });

  test('sends the key in a header, the prompt, the schema and the learner text', async () => {
    const f = fakeFetch([geminiOk(GOOD)]);
    await S.evaluate({ exam: 'A1', part: 1, text: TEXT }, { apiKey: 'secret-key', models: ['m1'], fetchFn: f });
    const c = f.calls[0];
    assert.match(c.url, /\/models\/m1:generateContent$/);
    assert.doesNotMatch(c.url, /secret-key/, 'never in the URL (it would end up in logs)');
    assert.equal(c.opts.headers['x-goog-api-key'], 'secret-key');
    assert.match(c.body.systemInstruction.parts[0].text, /examiner/);
    assert.match(c.body.contents[0].parts[0].text, /danke fur die Einladung/);
    assert.equal(c.body.generationConfig.responseMimeType, 'application/json');
    assert.deepEqual(c.body.generationConfig.responseSchema, S.RESPONSE_SCHEMA);
  });

  test('keeps only the expected fields, in range (the model output is not trusted)', async () => {
    const out = await S.evaluate({ exam: 'A1', part: 1, text: TEXT }, { apiKey: 'k', models: ['m1'], fetchFn: fakeFetch([geminiOk(GOOD)]) });
    assert.equal(out.score, 8);
    assert.deepEqual(out.criteria.map(c => [c.id, c.score]), [['task', 10], ['coherence', 1], ['vocabulary', 8], ['grammar', 1]]);
    assert.deepEqual(out.mistakes.map(m => [m.original, m.category]), [['fur', 'spelling'], ['x', 'other']], 'no-op corrections dropped, unknown categories → other');
    assert.deepEqual(out.recommendations, ['Use umlauts.']);
    assert.equal(out.model, 'm1');
    assert.deepEqual(Object.keys(out).sort(), ['criteria', 'improved', 'mistakes', 'model', 'recommendations', 'score', 'summary']);
  });

  test('tries the next model when one is busy, unavailable or rate-limited', async () => {
    const f = fakeFetch([{ status: 503, body: { error: { status: 'UNAVAILABLE' } } }, { status: 404, body: {} }, geminiOk(GOOD)]);
    const out = await S.evaluate({ exam: 'A1', part: 1, text: TEXT }, { apiKey: 'k', models: ['a', 'b', 'c'], fetchFn: f });
    assert.equal(out.model, 'c');
    assert.deepEqual(f.calls.map(c => c.url.match(/models\/(\w+):/)[1]), ['a', 'b', 'c']);
  });

  test('tells the learner when every model is busy or the limit is reached', async () => {
    await assert.rejects(S.evaluate({ exam: 'A1', part: 1, text: TEXT }, { apiKey: 'k', models: ['a', 'b'], fetchFn: fakeFetch([{ status: 429, body: {} }]) }),
      e => e.status === 429 && /limit/.test(e.message));
    await assert.rejects(S.evaluate({ exam: 'A1', part: 1, text: TEXT }, { apiKey: 'k', models: ['a'], fetchFn: fakeFetch([new TypeError('network')]) }),
      e => e.status === 504);
  });

  test('a rejected request (e.g. bad key) is not retried on other models', async () => {
    const f = fakeFetch([{ status: 400, body: { error: { status: 'INVALID_ARGUMENT' } } }]);
    await assert.rejects(S.evaluate({ exam: 'A1', part: 1, text: TEXT }, { apiKey: 'k', models: ['a', 'b'], fetchFn: f }), e => e.status === 502);
    assert.equal(f.calls.length, 1);
  });

  test('broken or blocked model output becomes a clear error', async () => {
    await assert.rejects(S.evaluate({ exam: 'A1', part: 1, text: TEXT }, { apiKey: 'k', models: ['a'], fetchFn: fakeFetch([{ status: 200, body: { candidates: [{ content: { parts: [{ text: '{"score": 5, "mist' }] } }] } }]) }),
      e => e.status === 502 && /incomplete/.test(e.message));
    await assert.rejects(S.evaluate({ exam: 'A1', part: 1, text: TEXT }, { apiKey: 'k', models: ['a'], fetchFn: fakeFetch([{ status: 200, body: { promptFeedback: { blockReason: 'SAFETY' } } }]) }),
      e => e.status === 502 && /SAFETY/.test(e.message));
  });
});

describe('app: feedback box after a writing task (js/exam.js)', () => {
  const FEEDBACK = {
    score: 7, summary: 'Clear <b>email</b>.', model: 'm',
    criteria: [{ id: 'task', label: 'Task fulfilment', score: 9, comment: 'All points.' }, { id: 'grammar', label: 'Grammar and spelling', score: 5, comment: '' }],
    mistakes: [{ original: 'fur', correction: 'für', category: 'spelling', explanation: '<img src=x onerror="window.hacked=1">' }],
    recommendations: ['Use umlauts.'],
    improved: 'Hallo Paul,\ndanke für die Einladung.'
  };

  /* signed in by default (js/pro.js is not loaded in tests: its two functions are stubbed) */
  function runWriting(win, text, { signedIn = true } = {}) {
    win.DL.isPro = () => signedIn;
    win.DL.authToken = async () => (signedIn ? 'id-token' : null);
    win.document.body.innerHTML = '<main id="main"></main>';
    win.confirm = () => true;
    win.Element.prototype.scrollIntoView = () => {}; // not in jsdom
    win.DL.showExamModule('A1', 'schreiben', 2);
    win.document.querySelector('#go').click();
    win.document.querySelector('.write-area').value = text;
    win.document.querySelector('.exam-submit button').click();
  }
  const settle = () => new Promise(r => setTimeout(r, 20));

  test('without a feedback server the page is unchanged', () => {
    const win = loadApp();
    let called = false;
    win.fetch = () => { called = true; return new Promise(() => {}); };
    runWriting(win, TEXT);
    assert.equal(win.document.querySelector('.ai-fb'), null);
    assert.ok(win.document.querySelector('.rubric'), 'self-rating as before');
    assert.equal(called, false);
  });

  test('sends exam, part and text, then shows score, criteria, mistakes, tips and the improved version, escaped', async () => {
    const win = loadApp();
    win.AI_FEEDBACK = { url: '/api/schreiben' };
    const sent = [];
    win.fetch = async (url, opts) => { sent.push([url, JSON.parse(opts.body), opts.headers.Authorization]); return { ok: true, json: async () => FEEDBACK }; };
    runWriting(win, TEXT);
    assert.ok(win.document.querySelector('.ai-wait'), 'loading message first');
    await settle();
    assert.deepEqual(sent, [['/api/schreiben', { exam: 'A1', part: 1, text: TEXT }, 'Bearer id-token']]);
    const box = win.document.querySelector('.ai-fb');
    assert.equal(box.querySelector('.ai-total b').textContent, '7');
    assert.equal(box.querySelectorAll('.ai-crit-row').length, 2);
    assert.equal(box.querySelector('.ai-orig').textContent, 'fur');
    assert.equal(box.querySelector('.ai-corr').textContent, 'für');
    assert.match(box.querySelector('.ai-recs').textContent, /Use umlauts/);
    assert.match(box.querySelector('.ai-improved .model-text').innerHTML, /Hallo Paul,<br>danke für/);
    assert.equal(box.querySelector('img'), null, 'model output is shown as text, never as HTML');
    assert.equal(box.querySelector('.ai-head p').innerHTML, 'Clear &lt;b&gt;email&lt;/b&gt;.');
    assert.equal(win.hacked, undefined);
  });

  test('an error shows the message and a retry button that asks again', async () => {
    const win = loadApp();
    win.AI_FEEDBACK = { url: '/api/schreiben' };
    let n = 0;
    win.fetch = async () => (++n === 1
      ? { ok: false, json: async () => ({ error: 'The free feedback limit is reached for now.' }) }
      : { ok: true, json: async () => FEEDBACK });
    runWriting(win, TEXT);
    await settle();
    const box = win.document.querySelector('.ai-fb');
    assert.match(box.textContent, /limit is reached/);
    box.querySelector('.ai-body button').click();
    await settle();
    assert.equal(n, 2);
    assert.ok(box.querySelector('.ai-total'));
  });

  test('an empty or very short text is not sent', () => {
    const win = loadApp();
    win.AI_FEEDBACK = { url: '/api/schreiben' };
    let called = false;
    win.fetch = () => { called = true; return new Promise(() => {}); };
    runWriting(win, 'Hallo');
    assert.equal(called, false);
    assert.match(win.document.querySelector('.ai-fb').textContent, /Write a few sentences/);
  });

  test('the module score still comes from the self-rating only', async () => {
    const win = loadApp();
    win.AI_FEEDBACK = { url: '/api/schreiben' };
    win.fetch = async () => ({ ok: true, json: async () => Object.assign({}, FEEDBACK, { score: 1 }) });
    runWriting(win, TEXT);
    await settle();
    assert.equal(win.DL.state.parts.A1['schreiben.2'] != null, true);
    const withAi = win.DL.state.parts.A1['schreiben.2'];
    const win2 = loadApp();
    runWriting(win2, TEXT);
    assert.equal(win2.DL.state.parts.A1['schreiben.2'], withAi);
  });

  test('signed out: asks to sign in and sends nothing', () => {
    const win = loadApp();
    win.AI_FEEDBACK = { url: '/api/schreiben' };
    let called = false;
    win.fetch = () => { called = true; return new Promise(() => {}); };
    runWriting(win, TEXT, { signedIn: false });
    const box = win.document.querySelector('.ai-fb');
    assert.match(box.textContent, /Sign in to get examiner feedback/);
    assert.equal(box.querySelector('a').getAttribute('href'), '#/pro');
    assert.equal(called, false);
  });

  test('limit reached: says so, without a retry button', async () => {
    const win = loadApp();
    win.AI_FEEDBACK = { url: '/api/schreiben' };
    win.fetch = async () => ({ ok: false, json: async () => ({ code: 'limit', used: 1, limit: 1, error: 'You have already used your examiner evaluation.' }) });
    runWriting(win, TEXT);
    await settle();
    const box = win.document.querySelector('.ai-fb');
    assert.match(box.textContent, /already used your examiner evaluation/);
    assert.equal(box.querySelector('button'), null);
  });

  test('after a feedback: shows how many evaluations are used', async () => {
    const win = loadApp();
    win.AI_FEEDBACK = { url: '/api/schreiben' };
    win.fetch = async () => ({ ok: true, json: async () => Object.assign({}, FEEDBACK, { quota: { used: 1, limit: 3, left: 2 } }) });
    runWriting(win, TEXT);
    await settle();
    assert.match(win.document.querySelector('.ai-quota').textContent, /used: 1 of 3/);
  });
});
