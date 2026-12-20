/* Unit tests for js/core.js: helpers, answer checking, dates, grading,
   saved progress, XP and streak, best scores, mistake notebook, topic scores. */
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { loadApp, plain } = require('./helpers/load-app');

const KEY = 'deutschLernen.v2';

describe('answer normalisation (DL.norm)', () => {
  const { DL } = loadApp();

  test('ignores case, punctuation and extra spaces', () => {
    assert.equal(DL.norm('  Ich  BIN müde! '), DL.norm('ich bin müde'));
    assert.equal(DL.norm('Ja, gern.'), 'ja gern');
  });

  test('accepts ß/ss and umlaut spellings (ä=ae, ö=oe, ü=ue)', () => {
    assert.equal(DL.norm('Straße'), DL.norm('Strasse'));
    assert.equal(DL.norm('Bär'), DL.norm('Baer'));
    assert.equal(DL.norm('schön'), DL.norm('schoen'));
    assert.equal(DL.norm('müde'), DL.norm('muede'));
  });

  test('treats different apostrophes as the same', () => {
    assert.equal(DL.norm('geht’s'), DL.norm("geht's"));
  });

  test('handles null and numbers', () => {
    assert.equal(DL.norm(null), '');
    assert.equal(DL.norm(undefined), '');
    assert.equal(DL.norm(42), '42');
  });

  test('keeps different words different', () => {
    assert.notEqual(DL.norm('der'), DL.norm('die'));
    assert.notEqual(DL.norm('schon'), DL.norm('schön'));
  });

  test('DL.words splits a normalised sentence', () => {
    assert.deepEqual(plain(DL.words('Wie geht es, Anna?')), ['wie', 'geht', 'es', 'anna']);
  });
});

describe('small helpers', () => {
  const { DL } = loadApp();

  test('esc escapes HTML special characters', () => {
    assert.equal(DL.esc('<b>"Tom" & \'Jo\'</b>'), '&lt;b&gt;&quot;Tom&quot; &amp; &#39;Jo&#39;&lt;/b&gt;');
    assert.equal(DL.esc(null), '');
  });

  test('stripHints removes hints in brackets', () => {
    assert.equal(DL.stripHints('Ich gehe (gehen) nach Hause.'), 'Ich gehe nach Hause.');
  });

  test('pctOf rounds and is safe for 0 total', () => {
    assert.equal(DL.pctOf(1, 3), 33);
    assert.equal(DL.pctOf(2, 3), 67);
    assert.equal(DL.pctOf(5, 0), 0);
  });

  test('shuffle keeps all elements and does not change the input', () => {
    const a = [1, 2, 3, 4, 5, 6, 7, 8];
    const s = DL.shuffle(a);
    assert.deepEqual(a, [1, 2, 3, 4, 5, 6, 7, 8]);
    assert.deepEqual([...s].sort((x, y) => x - y), a);
  });

  test('pick returns n distinct elements', () => {
    const p = DL.pick(['a', 'b', 'c', 'd'], 2);
    assert.equal(p.length, 2);
    assert.notEqual(p[0], p[1]);
  });

  test('fmtGap marks gaps and escapes the rest', () => {
    assert.equal(DL.fmtGap('Ich ___ <b>'), 'Ich <span class="gap">___</span> &lt;b&gt;');
  });
});

describe('dates (DL.today, DL.addDays)', () => {
  const { DL } = loadApp();

  test('today is YYYY-MM-DD', () => {
    assert.match(DL.today(), /^\d{4}-\d{2}-\d{2}$/);
  });

  test('addDays crosses month, year and leap day', () => {
    assert.equal(DL.addDays('2026-01-31', 1), '2026-02-01');
    assert.equal(DL.addDays('2026-12-31', 1), '2027-01-01');
    assert.equal(DL.addDays('2026-01-01', -1), '2025-12-31');
    assert.equal(DL.addDays('2028-02-28', 1), '2028-02-29');
    assert.equal(DL.addDays('2027-02-28', 1), '2027-03-01');
    assert.equal(DL.addDays('2026-03-10', 0), '2026-03-10');
  });
});

describe('speaking check (DL.compareWords)', () => {
  const { DL } = loadApp();

  test('100% when every word was said, spelling variants allowed', () => {
    assert.equal(DL.compareWords('Ich bin sehr müde.', 'ich bin sehr muede').pct, 100);
  });

  test('counts missing words and marks them', () => {
    const r = DL.compareWords('Ich wohne in Berlin.', 'ich wohne in');
    assert.equal(r.pct, 75);
    assert.match(r.html, /<span class="w-bad">Berlin\.<\/span>/);
  });

  test('a word said once only matches once', () => {
    assert.equal(DL.compareWords('das das das', 'das').pct, 33);
  });
});

describe('grades (DL.gradeOf)', () => {
  const { DL } = loadApp();
  const cases = [[100, 1], [92, 1], [91, 2], [81, 2], [80, 3], [67, 3], [66, 4], [50, 4], [49, 5], [30, 5], [29, 6], [0, 6]];
  for (const [pct, note] of cases) {
    test(`${pct}% is Note ${note}`, () => assert.equal(DL.gradeOf(pct).n, note));
  }

  test('no score gives no grade', () => {
    assert.equal(DL.gradeOf(null), null);
    assert.match(DL.gradeBadge(null), /none/);
  });

  test('grade table is ordered from best to worst and ends at 0', () => {
    const mins = plain(DL.GRADES.map(g => g.min));
    assert.deepEqual(mins, [...mins].sort((a, b) => b - a));
    assert.equal(mins[mins.length - 1], 0);
  });
});

describe('saved progress (localStorage)', () => {
  test('a new user starts with a fresh state', () => {
    const { DL } = loadApp();
    assert.equal(DL.state.xp, 0);
    assert.deepEqual(plain(DL.state.mistakes), []);
    assert.equal(DL.state.settings.level, 'A1');
  });

  test('save writes the state and a reload reads it back', () => {
    const win = loadApp();
    win.DL.state.xp = 321;
    win.DL.state.settings.level = 'B1';
    win.DL.save();
    const saved = win.localStorage.getItem(KEY);
    const { DL } = loadApp({ storage: { [KEY]: saved } });
    assert.equal(DL.state.xp, 321);
    assert.equal(DL.state.settings.level, 'B1');
  });

  test('older saves get the fields that were added later', () => {
    const { DL } = loadApp({ storage: { [KEY]: JSON.stringify({ xp: 50, settings: { level: 'A2' } }) } });
    assert.equal(DL.state.xp, 50);
    assert.equal(DL.state.settings.level, 'A2');
    assert.equal(DL.state.settings.goal, 60);
    assert.deepEqual(plain(DL.state.srs), {});
    assert.deepEqual(plain(DL.state.streak), { n: 0, last: null, best: 0 });
  });

  test('a manipulated backup cannot inject HTML through displayed values', () => {
    const bad = '<img src=x onerror=alert(1)>';
    const { DL } = loadApp({ storage: { [KEY]: JSON.stringify({
      xp: bad, mistakes: 'x', settings: { level: bad, goal: bad, rate: -1 },
      plan: { level: bad, date: bad, since: bad, mins: bad }
    }) } });
    assert.equal(DL.state.settings.level, 'A1');
    assert.equal(DL.state.settings.goal, 60);
    assert.equal(DL.state.settings.rate, 0.9);
    assert.equal(DL.state.xp, 0);
    assert.deepEqual(plain(DL.state.mistakes), []);
    assert.equal(DL.state.plan.level, 'A1');
    assert.equal(DL.state.plan.date, '');
    assert.match(DL.state.plan.since, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(DL.state.plan.mins, 30);
  });

  test('valid saved values pass the check unchanged', () => {
    const plan = { level: 'B2', date: '2027-03-01', since: '2026-12-01', mins: 45 };
    const { DL } = loadApp({ storage: { [KEY]: JSON.stringify({ xp: 7, settings: { level: 'B1', goal: 150, rate: 1.1 }, plan }) } });
    assert.equal(DL.state.settings.level, 'B1');
    assert.equal(DL.state.settings.goal, 150);
    assert.equal(DL.state.settings.rate, 1.1);
    assert.equal(DL.state.xp, 7);
    assert.deepEqual(plain(DL.state.plan), plan);
  });

  test('broken JSON does not crash the app', () => {
    const { DL } = loadApp({ storage: { [KEY]: '{not json' } });
    assert.equal(DL.state.xp, 0);
  });

  test('game scores from the first app version are carried over', () => {
    const old = JSON.stringify({ topics: { articles: { game: 80 }, verbs: { other: 1 } } });
    const { DL } = loadApp({ storage: { 'deutschLernen.progress.v1': old } });
    assert.deepEqual(plain(DL.state.topics), { articles: { game: 80 } });
  });

  test('resetAll clears progress', () => {
    const win = loadApp();
    win.DL.state.xp = 99;
    win.DL.resetAll();
    assert.equal(win.DL.state.xp, 0);
    assert.equal(JSON.parse(win.localStorage.getItem(KEY)).xp, 0);
  });
});

describe('XP, streak and player level', () => {
  /* an app whose "today" can be set by the test */
  function appOn(day) {
    const win = loadApp();
    const clock = { day };
    win.DL.today = () => clock.day;
    return { DL: win.DL, clock };
  }

  test('addXP adds to total and to today', () => {
    const { DL } = appOn('2026-03-10');
    DL.addXP(10);
    DL.addXP(5);
    assert.equal(DL.state.xp, 15);
    assert.equal(DL.todayXP(), 15);
  });

  test('practice on the next day continues the streak', () => {
    const { DL, clock } = appOn('2026-03-10');
    DL.addXP(5);
    clock.day = '2026-03-11';
    DL.addXP(5);
    assert.equal(DL.state.streak.n, 2);
    assert.equal(DL.currentStreak(), 2);
    assert.equal(DL.state.streak.best, 2);
  });

  test('more practice on the same day does not count twice', () => {
    const { DL } = appOn('2026-03-10');
    DL.addXP(5);
    DL.addXP(5);
    assert.equal(DL.state.streak.n, 1);
  });

  test('a missed day restarts the streak but keeps the best', () => {
    const { DL, clock } = appOn('2026-03-10');
    DL.addXP(5);
    clock.day = '2026-03-11';
    DL.addXP(5);
    clock.day = '2026-03-13';
    assert.equal(DL.currentStreak(), 0, 'streak shows 0 after a missed day');
    DL.addXP(5);
    assert.equal(DL.state.streak.n, 1);
    assert.equal(DL.state.streak.best, 2);
  });

  test('the day log keeps at most 120 days', () => {
    const { DL, clock } = appOn('2026-01-01');
    for (let i = 0; i < 130; i++) { clock.day = DL.addDays('2026-01-01', i); DL.addXP(1); }
    assert.equal(Object.keys(DL.state.days).length, 120);
    assert.equal(DL.state.xp, 130);
  });

  test('addXP(0) changes nothing', () => {
    const { DL } = appOn('2026-03-10');
    DL.addXP(0);
    assert.equal(DL.state.xp, 0);
    assert.equal(DL.state.streak.n, 0);
  });

  test('player level grows with XP (100, then +15% each level)', () => {
    const { DL } = loadApp();
    const at = xp => { DL.state.xp = xp; return plain(DL.playerLevel()); };
    assert.deepEqual(at(0), { lvl: 1, into: 0, need: 100 });
    assert.deepEqual(at(99), { lvl: 1, into: 99, need: 100 });
    assert.deepEqual(at(100), { lvl: 2, into: 0, need: 115 });
    assert.deepEqual(at(215), { lvl: 3, into: 0, need: 132 });
  });
});

describe('best scores (DL.recordBest)', () => {
  test('keeps the best score and reports the previous one', () => {
    const { DL } = loadApp();
    assert.deepEqual(plain(DL.recordBest('topics', 'articles', 'd1', 60)), { best: true });
    assert.deepEqual(plain(DL.recordBest('topics', 'articles', 'd1', 40)), { best: false, prev: 60 });
    assert.equal(DL.state.topics.articles.d1, 60);
    assert.deepEqual(plain(DL.recordBest('topics', 'articles', 'd1', 90)), { best: true, prev: 60 });
    assert.equal(DL.state.topics.articles.d1, 90);
  });

  test('works without a key and marks today\'s activity', () => {
    const { DL } = loadApp();
    DL.recordBest('stories', 'nachbar', null, 70);
    DL.recordBest('stories', 'nachbar', null, 50);
    assert.equal(DL.state.stories.nachbar, 70);
    assert.equal(DL.state.act.stories, DL.today());
  });
});

describe('mistake notebook', () => {
  test('logs newest first without duplicates', () => {
    const { DL } = loadApp();
    DL.logMistake({ t: 'a', d: 1, i: 0 });
    DL.logMistake({ t: 'b', d: 1, i: 0 });
    DL.logMistake({ t: 'a', d: 1, i: 0 });
    assert.deepEqual(plain(DL.state.mistakes), [{ t: 'a', d: 1, i: 0 }, { t: 'b', d: 1, i: 0 }]);
  });

  test('keeps at most 150 mistakes', () => {
    const { DL } = loadApp();
    for (let i = 0; i < 160; i++) DL.logMistake({ t: 'x', d: 1, i });
    assert.equal(DL.state.mistakes.length, 150);
    assert.equal(DL.state.mistakes[0].i, 159);
  });

  test('clearMistake removes one entry, ignores unknown ones', () => {
    const { DL } = loadApp();
    DL.logMistake({ t: 'a', d: 1, i: 0 });
    DL.logMistake({ t: 'b', d: 1, i: 0 });
    DL.clearMistake({ t: 'a', d: 1, i: 0 });
    DL.clearMistake({ t: 'zzz', d: 1, i: 0 });
    DL.clearMistake(null);
    assert.deepEqual(plain(DL.state.mistakes), [{ t: 'b', d: 1, i: 0 }]);
  });
});

describe('topic scores and mastery', () => {
  const { DL } = loadApp();
  const topic = DL.TOPICS.find(t => DL.topicParts(t).length === 4);

  test('there is a topic with easy, medium, hard and a game', () => {
    assert.ok(topic, 'expected at least one topic with all four parts');
    assert.deepEqual(plain(DL.topicParts(topic)), ['d1', 'd2', 'd3', 'game']);
  });

  test('no score until something was done', () => {
    DL.state.topics = {};
    assert.equal(DL.topicScore(topic.id), null);
    assert.equal(DL.isMastered(topic.id), false);
  });

  test('score is the average over all parts, missing parts count as 0', () => {
    DL.state.topics = { [topic.id]: { d1: 100, d2: 60 } };
    assert.equal(DL.topicScore(topic.id), 40);
  });

  test('mastered when every part is at least 80%', () => {
    DL.state.topics = { [topic.id]: { d1: 80, d2: 90, d3: 100, game: 79 } };
    assert.equal(DL.isMastered(topic.id), false);
    DL.state.topics[topic.id].game = 80;
    assert.equal(DL.isMastered(topic.id), true);
  });

  test('unknown topics are handled', () => {
    assert.equal(DL.topicScore('no-such-topic'), null);
    assert.equal(DL.isMastered('no-such-topic'), false);
  });

  test('itemByRef finds the item that itemsOf created', () => {
    const items = DL.itemsOf(topic, 1);
    const again = DL.itemByRef(items[0]._ref);
    assert.equal(again.q, items[0].q);
    assert.equal(again._topic.id, topic.id);
    assert.equal(DL.itemByRef({ t: topic.id, d: 1, i: 99999 }), null);
    assert.equal(DL.itemByRef({ t: 'nope', d: 1, i: 0 }), null);
  });
});
