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

const TOPIC_KEYS = ['id', 'level', 'icon', 'title', 'summary', '_pro', '_parts'];
const EXAM_KEYS = ['level', 'set', 'title', 'pass', 'intro', '_pro', 'modules'];
const MODULE_KEYS = ['title', 'time', 'parts'];
const PART_KEYS = ['title', 'type', 'size'];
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

  test('a signed-out user with saved Pro progress keeps the same scores and plan', () => {
    const saved = JSON.stringify({ topics: { [fullTopics[0].id]: { d1: 90, d2: 85, d3: 80, game: 100 } }, plan: { level: fullTopics[0].level, date: '', mins: 30 } });
    const out = loadApp({ pro: false, storage: { 'deutschLernen.v2': saved } }).DL;
    const inn = loadApp({ storage: { 'deutschLernen.v2': saved } }).DL;
    assert.equal(out.topicScore(fullTopics[0].id), inn.topicScore(fullTopics[0].id));
    assert.equal(out.isMastered(fullTopics[0].id), inn.isMastered(fullTopics[0].id));
    assert.equal(out.levelScore(fullTopics[0].level), inn.levelScore(fullTopics[0].level));
    assert.deepEqual(plain(out.todayPlan().tasks.map(t => t.href)), plain(inn.todayPlan().tasks.map(t => t.href)));
  });

  test('sign-out puts the catalog back and removes the explanations', () => {
    const before = loadApp({ pro: false });
    const win = loadApp();
    win.DL.resetProContent();
    assert.deepEqual(plain(win.DL.TOPICS), plain(before.DL.TOPICS));
    assert.deepEqual(plain(win.DL.EXAMS), plain(before.DL.EXAMS));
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
