/* Unit tests for the logic in js/engines.js, js/features.js, js/exam.js
   and js/plan.js: exercise items, German numbers, vocabulary, exam scores,
   readiness and today's plan. */
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { loadApp, plain } = require('./helpers/load-app');

describe('exercise items (engines.js)', () => {
  const { DL } = loadApp();

  test('kindOf tells the item formats apart', () => {
    assert.equal(DL.kindOf({ q: 'x ___', o: ['a', 'b'] }), 'mcq');
    assert.equal(DL.kindOf({ q: 'x ___', a: ['a'] }), 'fill');
    assert.equal(DL.kindOf({ order: 'Ich bin hier.' }), 'order');
    assert.equal(DL.kindOf({ kind: 'dict', say: 'eins' }), 'dict');
  });

  test('solution of a multiple-choice item fills the gap with the first option', () => {
    assert.equal(DL.itemSolution({ q: 'Ich ___ müde.', o: ['bin', 'bist'] }), 'Ich bin müde.');
    assert.equal(DL.itemSolution({ q: 'Was passt?', o: ['A', 'B'] }), 'A');
    assert.equal(DL.itemSolution({ q: 'Was passt?', o: ['A', 'B'], a: 1 }), 'B', 'a: index picks the answer');
  });

  test('solution of a fill item fills every gap and drops hints', () => {
    assert.equal(DL.itemSolution({ q: 'Ich ___ (gehen) nach ___.', a: ['gehe', 'Hause'] }), 'Ich gehe nach Hause.');
    assert.equal(DL.itemSolution({ q: 'Er ___ hier.', a: [['ist', 'war']] }), 'Er ist hier.', 'first alternative is shown');
    assert.equal(DL.itemSolution({ q: 'Plural of der Tisch?', a: ['die Tische'] }), 'die Tische');
  });

  test('solution of order and dictation items', () => {
    assert.equal(DL.itemSolution({ order: 'Heute gehe ich ins Kino.' }), 'Heute gehe ich ins Kino.');
    assert.equal(DL.itemSolution({ kind: 'dict', say: 'siebenundvierzig', ans: '47' }), '47');
  });

  test('itemPrompt', () => {
    assert.equal(DL.itemPrompt({ order: 'x', en: 'Today' }), '🧩 Today');
    assert.equal(DL.itemPrompt({ q: 'Frage?', o: ['a'] }), 'Frage?');
  });
});

describe('German numbers (DL.deNum)', () => {
  const { DL } = loadApp();
  const cases = {
    0: 'null', 1: 'eins', 7: 'sieben', 12: 'zwölf', 16: 'sechzehn', 17: 'siebzehn', 20: 'zwanzig',
    21: 'einundzwanzig', 30: 'dreißig', 47: 'siebenundvierzig', 99: 'neunundneunzig',
    100: 'einhundert', 101: 'einhunderteins', 121: 'einhunderteinundzwanzig', 365: 'dreihundertfünfundsechzig',
    1000: 'eintausend', 1001: 'eintausendeins', 2026: 'zweitausendsechsundzwanzig', 21000: 'einundzwanzigtausend'
  };
  for (const [n, word] of Object.entries(cases)) {
    test(`${n} = ${word}`, () => assert.equal(DL.deNum(+n), word));
  }

  test('generated listening items are well-formed', () => {
    const items = DL.numberItems(60);
    assert.equal(items.length, 60);
    for (const it of items) {
      if (it.kind === 'dict') {
        assert.ok(it.say && it.ans, 'dictation needs say and ans');
      } else {
        assert.equal(it.o[0], DL.itemSolution(it));
        assert.equal(new Set(it.o).size, it.o.length, 'time options must differ: ' + it.o.join(' | '));
        assert.ok(it.o.length >= 2);
      }
    }
  });
});

describe('vocabulary (features.js)', () => {
  const { DL } = loadApp();

  test('articleOf finds the article of nouns only', () => {
    assert.equal(DL.articleOf('der Tisch, -e'), 'der');
    assert.equal(DL.articleOf('die Lampe, -n'), 'die');
    assert.equal(DL.articleOf('das Kind, -er'), 'das');
    assert.equal(DL.articleOf('wohnen'), null);
    assert.equal(DL.articleOf('derzeit'), null);
  });

  test('bareWord drops plural notes and brackets', () => {
    assert.equal(DL.bareWord('der Tisch, -e'), 'der Tisch');
    assert.equal(DL.bareWord('kommen aus'), 'kommen aus');
    assert.equal(DL.bareWord('sich freuen (auf)'), 'sich freuen');
  });

  test('allWords flattens every deck with a level|word key', () => {
    const words = DL.allWords();
    const total = DL.VOCAB.reduce((a, d) => a + d.words.length, 0);
    assert.equal(words.length, total);
    assert.equal(words[0].key, words[0].level + '|' + words[0].de);
  });

  test('dueWords lists words whose review date has come', () => {
    const [w1, w2, w3] = DL.allWords();
    DL.state.srs = {
      [w1.key]: { box: 2, due: DL.addDays(DL.today(), -1) },
      [w2.key]: { box: 2, due: DL.today() },
      [w3.key]: { box: 2, due: DL.addDays(DL.today(), 1) }
    };
    assert.deepEqual(plain(DL.dueWords().map(w => w.key)), [w1.key, w2.key]);
    DL.state.srs = {};
  });

  test('dayPick gives the same pick for the same day', () => {
    const arr = ['a', 'b', 'c', 'd', 'e'];
    assert.equal(DL.dayPick(arr, 'x'), DL.dayPick(arr, 'x'));
    assert.equal(DL.dayPick([], 'x'), null);
    assert.ok(DL.wordOfDay('A1'));
  });
});

describe('exam scores (exam.js)', () => {
  test('exam keys: "A1" is set 1, "A1-2" is set 2', () => {
    const { DL } = loadApp();
    assert.equal(DL.examLevel('A1'), 'A1');
    assert.equal(DL.examSetNo('A1'), 1);
    assert.equal(DL.examLevel('B2-2'), 'B2');
    assert.equal(DL.examSetNo('B2-2'), 2);
    assert.equal(DL.examLabel('B1-2'), 'B1 · Mock exam 2');
  });

  test('examSets lists every level\'s mock exams in order', () => {
    const { DL } = loadApp();
    for (const L of DL.LEVELS) {
      const sets = plain(DL.examSets(L.id));
      assert.equal(sets[0], L.id, 'set 1 has the plain level as key');
      sets.slice(1).forEach((k, i) => assert.equal(k, L.id + '-' + (i + 2)));
    }
  });

  test('examScore is the average of the finished modules', () => {
    const { DL } = loadApp();
    assert.equal(DL.examScore('A1'), null);
    DL.state.exams = { A1: { lesen: 80, hoeren: 61 } };
    assert.equal(DL.examScore('A1'), 71);
  });

  test('level score is the best mock exam; module best over all sets', () => {
    const { DL } = loadApp();
    DL.state.exams = { B1: { lesen: 50 }, 'B1-2': { lesen: 70, hoeren: 90 } };
    assert.equal(DL.levelExamScore('B1'), 80);
    assert.equal(DL.examModBest('B1', 'lesen'), 70);
    assert.equal(DL.examModBest('B1', 'schreiben'), null);
    assert.equal(DL.levelExamScore('B2'), null);
  });

  test('examPartAvg averages part training of one module', () => {
    const { DL } = loadApp();
    DL.state.parts = { A2: { 'lesen.1': 40, 'lesen.2': 60, 'hoeren.1': 100 }, 'A2-2': { 'lesen.1': 80 } };
    assert.equal(DL.examPartAvg('A2', 'lesen'), 60);
    assert.equal(DL.examPartAvg('A2', 'sprechen'), null);
  });

  test('every exam part gets at least 3 minutes', () => {
    const { DL } = loadApp();
    for (const key of Object.keys(DL.EXAMS)) {
      for (const [modId, mod] of Object.entries(DL.EXAMS[key].modules)) {
        mod.parts.forEach((p, i) => {
          const m = DL.partMinutes(mod, i);
          assert.ok(Number.isInteger(m) && m >= 3, `${key} ${modId} part ${i + 1}: ${m}`);
        });
      }
    }
  });

  test('examFormat describes all four modules of each level', () => {
    const { DL } = loadApp();
    for (const L of DL.LEVELS) {
      assert.deepEqual(plain(DL.examFormat(L.id).map(f => f.m.id)), ['lesen', 'hoeren', 'schreiben', 'sprechen']);
    }
    assert.deepEqual(plain(DL.examFormat('C2')), []);
  });
});

describe('readiness and today\'s plan (plan.js)', () => {
  test('a new user has 0% readiness and nothing measured', () => {
    const { DL } = loadApp();
    const R = DL.readiness('A1');
    assert.equal(R.overall, 0);
    assert.equal(R.measured, 0);
    assert.equal(R.weakest, null);
    assert.equal(R.untested.m.id, 'lesen');
  });

  test('readiness uses mock results, falls back to part training', () => {
    const { DL } = loadApp();
    DL.state.exams = { A1: { lesen: 80 } };
    DL.state.parts = { A1: { 'hoeren.1': 40 } };
    const R = DL.readiness('A1');
    const by = Object.fromEntries(R.skills.map(s => [s.m.id, s]));
    assert.equal(by.lesen.v, 80);
    assert.equal(by.lesen.src, 'mock exam');
    assert.equal(by.hoeren.v, 40);
    assert.equal(by.hoeren.src, 'part training');
    assert.equal(by.schreiben.v, null);
    assert.equal(R.measured, 2);
    assert.equal(R.weakest.m.id, 'hoeren');
    assert.equal(R.overall, Math.round(0.75 * (80 + 40) / 4));
  });

  test('a new user\'s plan starts with a diagnostic Lesen test', () => {
    const { DL } = loadApp();
    const { tasks, phase } = DL.todayPlan();
    assert.equal(phase.id, 'open');
    assert.equal(tasks.length, 4);
    assert.ok(tasks.some(t => t.href === '#/exam/A1/lesen'), JSON.stringify(plain(tasks)));
    tasks.forEach(t => assert.ok(t.t && t.href, 'every task has a title and a link'));
  });

  test('the phase follows the days left until the exam', () => {
    const { DL } = loadApp();
    const phaseIn = days => {
      DL.state.plan = { level: 'B1', date: DL.addDays(DL.today(), days), mins: 30 };
      return DL.todayPlan().phase.id;
    };
    assert.equal(phaseIn(-1), 'done');
    assert.equal(phaseIn(0), 'day');
    assert.equal(phaseIn(14), 'final');
    assert.equal(phaseIn(15), 'technique');
    assert.equal(phaseIn(56), 'technique');
    assert.equal(phaseIn(57), 'foundation');
    assert.equal(DL.planDaysLeft(), 57);
    assert.equal(DL.planLevel(), 'B1');
  });

  test('plan works at every level once some exams were done', () => {
    const { DL } = loadApp();
    for (const L of DL.LEVELS) {
      DL.state.plan = { level: L.id, date: DL.addDays(DL.today(), 10), mins: 30 };
      DL.state.exams = { [L.id]: { lesen: 70, hoeren: 30 } };
      const { tasks } = DL.todayPlan();
      assert.equal(tasks.length, 4, L.id);
    }
  });
});
