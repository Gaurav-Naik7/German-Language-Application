/* Pro content protection: the deployed site (index.html + js/) must not contain the
   Pro exercises, explanations or exam tasks, only the catalog. After sign-in the
   content from Firestore fills the catalog in, and everything must then work exactly
   as with the full content; after sign-out the catalog comes back. */
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadApp, scriptList, plain, ROOT } = require('./helpers/load-app');
const { readProFiles, buildCatalog, CATALOG } = require('../scripts/pro-content');

const files = readProFiles();
const fullTopics = files.flatMap(f => f.data.topics || []);
const fullExams = Object.assign({}, ...files.map(f => f.data.exams || {}));
const fullExplain = Object.assign({}, ...files.map(f => f.data.explain || {}));
const fullDecks = files.flatMap(f => f.data.vocab || []);
const fullStories = files.flatMap(f => f.data.stories || []);

const TOPIC_KEYS = ['id', 'level', 'icon', 'title', 'summary', '_pro', '_parts'];
const EXAM_KEYS = ['level', 'set', 'title', 'pass', 'intro', '_pro', 'modules'];
const MODULE_KEYS = ['title', 'time', 'parts'];
const PART_KEYS = ['title', 'type', 'size'];
const DECK_KEYS = ['level', 'theme', 'icon', '_pro', '_n', 'words'];
const STORY_KEYS = ['id', 'level', 'icon', 'title', 'summary', '_pro', 'pages'];
const onlyKeys = (obj, allowed, what) => Object.keys(obj).forEach(k => assert.ok(allowed.includes(k), `${what} has "${k}"`));

describe('Pro content is not in the site', () => {
  test('the catalog is up to date (run: node scripts/build-pro-catalog.js)', () => {
    assert.equal(fs.readFileSync(CATALOG, 'utf8').replace(/\r\n/g, '\n'), buildCatalog(files));
  });

  test('index.html loads nothing from pro-content/', () => {
    assert.deepEqual(scriptList().filter(s => s.startsWith('pro-content')), []);
  });

  test('no Pro source file is in js/ (the deployed folder)', () => {
    const names = files.map(f => f.id + '.js');
    const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [e.name]);
    assert.deepEqual(walk(path.join(ROOT, 'js')).filter(n => names.includes(n)), []);
  });

  test('signed out, Pro topics hold only catalog fields', () => {
    const { DL } = loadApp({ pro: false });
    const stubs = DL.TOPICS.filter(t => t._pro);
    assert.equal(stubs.length, fullTopics.length);
    stubs.forEach(t => onlyKeys(t, TOPIC_KEYS, 'topic ' + t.id));
  });

  test('signed out, Pro exams hold only their structure (no texts, tasks or answers)', () => {
    const { DL } = loadApp({ pro: false });
    const keys = Object.keys(DL.EXAMS).filter(k => DL.EXAMS[k]._pro);
    assert.deepEqual(keys.sort(), Object.keys(fullExams).sort());
    keys.forEach(k => {
      const e = DL.EXAMS[k];
      onlyKeys(e, EXAM_KEYS, 'exam ' + k);
      Object.entries(e.modules).forEach(([m, mod]) => {
        onlyKeys(mod, MODULE_KEYS, `${k} ${m}`);
        mod.parts.forEach((p, i) => onlyKeys(p, PART_KEYS, `${k} ${m} part ${i + 1}`));
      });
    });
  });

  test('signed out, B1/B2 vocabulary has only names and word counts, no words', () => {
    const { DL } = loadApp({ pro: false });
    assert.ok(fullDecks.length > 0);
    assert.deepEqual(plain(DL.allWords().filter(w => DL.isProLevel(w.level)).map(w => w.key)), []);
    const stubs = DL.VOCAB.filter(d => d._pro);
    assert.equal(stubs.length, fullDecks.length);
    stubs.forEach(d => { onlyKeys(d, DECK_KEYS, 'deck ' + d.theme); assert.equal(d.words.length, 0); });
  });

  test('signed out, B1/B2 stories have only a title card, no text or quiz', () => {
    const { DL } = loadApp({ pro: false });
    assert.ok(fullStories.length > 0);
    const pro = DL.STORIES.filter(s => DL.isProLevel(s.level));
    assert.equal(pro.length, fullStories.length);
    pro.forEach(s => {
      onlyKeys(s, STORY_KEYS, 'story ' + s.id);
      assert.equal(s.pages.length, 1);
      onlyKeys(s.pages[0], ['scene', 'text', 'en'], 'story page ' + s.id);
      assert.equal(s.pages[0].text + s.pages[0].en, '');
    });
  });

  test('every B1/B2 topic, deck and story is Pro', () => {
    const { DL } = loadApp({ pro: false });
    DL.TOPICS.filter(t => DL.isProLevel(t.level)).forEach(t => assert.ok(t._pro, t.id));
    DL.VOCAB.filter(d => DL.isProLevel(d.level)).forEach(d => assert.ok(d._pro, d.theme));
    DL.STORIES.filter(s => DL.isProLevel(s.level)).forEach(s => assert.ok(s._pro, s.id));
  });

  test('signed out, no Pro explanation is loaded', () => {
    const win = loadApp({ pro: false });
    Object.keys(fullExplain).forEach(id => assert.equal(win.EXPLAIN[id], undefined, id));
  });
});

describe('Pro content after sign-in', () => {
  test('every catalog entry is filled in', () => {
    const win = loadApp();
    assert.deepEqual(plain(win.DL.TOPICS.filter(t => t._pro).map(t => t.id)), []);
    assert.deepEqual(Object.keys(win.DL.EXAMS).filter(k => win.DL.EXAMS[k]._pro), []);
    fullTopics.forEach(t => assert.deepEqual(plain(win.DL.findTopic(t.id)), t));
    Object.keys(fullExplain).forEach(id => assert.ok(win.EXPLAIN[id], 'explanation ' + id));
    assert.deepEqual(plain(win.DL.VOCAB.filter(d => d._pro)), []);
    assert.deepEqual(plain(win.DL.STORIES.filter(s => s._pro)), []);
    fullDecks.forEach(d => assert.deepEqual(plain(win.DL.VOCAB.find(x => x.level === d.level && x.theme === d.theme)), d));
    fullStories.forEach(s => assert.deepEqual(plain(win.DL.STORIES.find(x => x.id === s.id)), s));
    assert.ok(win.DL.allWords().some(w => w.level === 'B2'));
  });

  test('deck and story order is the same with and without the content', () => {
    const out = loadApp({ pro: false }).DL, inn = loadApp().DL;
    assert.deepEqual(plain(out.VOCAB.map(d => d.level + '|' + d.theme)), plain(inn.VOCAB.map(d => d.level + '|' + d.theme)));
    assert.deepEqual(plain(out.STORIES.map(s => s.id)), plain(inn.STORIES.map(s => s.id)));
  });

  test('topic order is the same with and without the content', () => {
    const ids = w => plain(w.DL.TOPICS.map(t => t.id));
    assert.deepEqual(ids(loadApp({ pro: false })), ids(loadApp()));
  });

  test('scores, mastery, exam times and formats are the same with and without the content', () => {
    const out = loadApp({ pro: false }).DL, inn = loadApp().DL;
    inn.TOPICS.forEach(t => assert.deepEqual(plain(out.topicParts(out.findTopic(t.id))), plain(inn.topicParts(t)), t.id));
    Object.keys(inn.EXAMS).forEach(k => Object.keys(inn.EXAMS[k].modules).forEach(m => {
      inn.EXAMS[k].modules[m].parts.forEach((p, i) =>
        assert.equal(out.partMinutes(out.EXAMS[k].modules[m], i), inn.partMinutes(inn.EXAMS[k].modules[m], i), `${k} ${m} ${i + 1}`));
    }));
    inn.LEVELS.forEach(L => {
      assert.deepEqual(plain(out.examFormat(L.id)), plain(inn.examFormat(L.id)), L.id);
      assert.deepEqual(plain(out.examSets(L.id)), plain(inn.examSets(L.id)), L.id);
    });
  });

  test('a signed-out user with saved Pro progress keeps the same scores, word counts, readiness and plan', () => {
    const w = fullDecks[0];
    const saved = JSON.stringify({
      topics: { [fullTopics[0].id]: { d1: 90, d2: 85, d3: 80, game: 100 } }, plan: { level: fullTopics[0].level, date: '', mins: 30 },
      srs: { [w.level + '|' + w.words[0][0]]: { box: 4, due: '2099-01-01' }, [w.level + '|' + w.words[1][0]]: { box: 1, due: '2099-01-01' } }
    });
    const out = loadApp({ pro: false, storage: { 'deutschLernen.v2': saved } }).DL;
    const inn = loadApp({ storage: { 'deutschLernen.v2': saved } }).DL;
    assert.equal(out.topicScore(fullTopics[0].id), inn.topicScore(fullTopics[0].id));
    assert.equal(out.isMastered(fullTopics[0].id), inn.isMastered(fullTopics[0].id));
    assert.equal(out.levelScore(fullTopics[0].level), inn.levelScore(fullTopics[0].level));
    inn.LEVELS.forEach(L => {
      assert.equal(out.wordCount(L.id), inn.wordCount(L.id), 'words ' + L.id);
      assert.equal(out.learnedCount(L.id), inn.learnedCount(L.id), 'learned ' + L.id);
      assert.deepEqual(plain(out.readiness(L.id)), plain(inn.readiness(L.id)), 'readiness ' + L.id);
    });
    assert.equal(inn.learnedCount(w.level), 1);
    assert.deepEqual(plain(out.todayPlan().tasks.map(t => t.href)), plain(inn.todayPlan().tasks.map(t => t.href)));
  });

  test('sign-out puts the catalog back and removes the explanations', () => {
    const before = loadApp({ pro: false });
    const win = loadApp();
    win.DL.resetProContent();
    assert.deepEqual(plain(win.DL.TOPICS), plain(before.DL.TOPICS));
    assert.deepEqual(plain(win.DL.EXAMS), plain(before.DL.EXAMS));
    assert.deepEqual(plain(win.DL.VOCAB), plain(before.DL.VOCAB));
    assert.deepEqual(plain(win.DL.STORIES), plain(before.DL.STORIES));
    assert.deepEqual(plain(win.DL.allWords()), plain(before.DL.allWords()));
    Object.keys(fullExplain).forEach(id => assert.equal(win.EXPLAIN[id], undefined, id));
  });

  test('loaded data can only fill catalog entries, not change open content', () => {
    const win = loadApp({ pro: false });
    const a1 = win.DL.TOPICS.find(t => t.level === 'A1');
    const a1Title = a1.title, a1Exam = JSON.stringify(win.DL.EXAMS.A1);
    win.DL.applyProContent(win.JSON.parse(JSON.stringify([{
      topics: [{ id: a1.id, title: 'changed' }, { id: 'new-topic', level: 'A1', title: 'x' }],
      exams: { A1: { title: 'changed' }, 'Z9': { level: 'A1' } },
      explain: { [a1.id]: { idea: 'changed' } }
    }])));
    assert.equal(a1.title, a1Title);
    assert.equal(JSON.stringify(win.DL.EXAMS.A1), a1Exam);
    assert.equal(win.DL.EXAMS.Z9, undefined);
    assert.equal(win.DL.findTopic('new-topic'), undefined);
    assert.notEqual((win.EXPLAIN[a1.id] || {}).idea, 'changed');
  });
});
