/* Content checks for js/data/*.js: grammar topics, explanations, vocabulary,
   stories and mock exams. They catch the mistakes that are easy to make when
   adding or editing content: a wrong answer index, a gap without an answer,
   duplicate ids, a data file that index.html does not load. */
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadApp, scriptList, ROOT } = require('./helpers/load-app');

const win = loadApp();
const { DL } = win;
const LEVELS = DL.LEVELS.map(L => L.id);
const LETTERS = 'abcdefghij';
const gaps = q => (String(q).match(/___/g) || []).length;
const dupes = arr => Array.from(arr).filter((x, i, a) => a.indexOf(x) !== i);

/* collects every problem, so one run shows all of them at once */
function problems(fn) {
  const out = [];
  fn((ok, msg) => { if (!ok) out.push(msg); });
  return out;
}
const none = (list, what) => assert.deepEqual(Array.from(list), [], `${list.length} ${what}:\n  ` + list.join('\n  '));

describe('index.html', () => {
  test('every local script it loads exists', () => {
    const missing = scriptList().filter(src => src !== 'js/firebase-config.js' && !fs.existsSync(path.join(ROOT, src)));
    none(missing, 'missing scripts');
  });

  test('every data file in js/data is loaded', () => {
    const loaded = new Set(scriptList());
    const notLoaded = fs.readdirSync(path.join(ROOT, 'js/data'))
      .filter(f => f.endsWith('.js'))
      .map(f => 'js/data/' + f)
      .filter(f => !loaded.has(f));
    none(notLoaded, 'data files not in index.html');
  });

  test('content scripts load before the app scripts', () => {
    const list = scriptList();
    const lastData = Math.max(...list.map((s, i) => s.startsWith('js/data/') ? i : -1));
    assert.ok(lastData < list.indexOf('js/core.js'));
  });
});

describe('grammar topics', () => {
  test('there are topics on every level', () => {
    for (const L of LEVELS) assert.ok(DL.TOPICS.some(t => t.level === L), 'no topics for ' + L);
  });

  test('ids are unique', () => {
    none(dupes(DL.TOPICS.map(t => t.id)), 'duplicate topic ids');
  });

  test('every topic has the required fields', () => {
    none(problems(check => DL.TOPICS.forEach(t => {
      const id = t.id || '(no id)';
      check(typeof t.id === 'string' && /^[a-z0-9_-]+$/i.test(t.id), `${id}: id must be letters, digits, - or _`);
      check(LEVELS.includes(t.level), `${id}: unknown level ${t.level}`);
      ['title', 'summary', 'rules', 'icon'].forEach(f => check(typeof t[f] === 'string' && t[f].trim(), `${id}: missing ${f}`));
      check(DL.topicParts(t).some(p => p !== 'game'), `${id}: no exercises`);
      (t.examples || []).forEach((x, i) => check(Array.isArray(x) && x[0] && x[1], `${id}: example ${i} needs German and English`));
    })), 'topic problems');
  });

  test('every exercise item is well-formed', () => {
    none(problems(check => DL.TOPICS.forEach(t => DL.DIFFS.forEach(D => (t[D.key] || []).forEach((it, i) => {
      const at = `${t.id} ${D.key}[${i}]`;
      const kind = DL.kindOf(it);
      if (kind === 'mcq') {
        check(typeof it.q === 'string' && it.q.trim(), `${at}: missing question`);
        check(Array.isArray(it.o) && it.o.length >= 2, `${at}: needs at least 2 options`);
        if (Array.isArray(it.o)) {
          check(it.o.every(o => String(o).trim()), `${at}: empty option`);
          check(!dupes(it.o.map(String)).length, `${at}: duplicate option "${dupes(it.o.map(String))[0]}"`);
          if (it.a != null) check(Number.isInteger(it.a) && it.a >= 0 && it.a < it.o.length, `${at}: answer index ${it.a} out of range`);
        }
        check(gaps(it.q) <= 1, `${at}: multiple choice can fill only one gap`);
      } else if (kind === 'fill') {
        check(Array.isArray(it.a) && it.a.length, `${at}: needs answers in a: [...]`);
        if (Array.isArray(it.a)) {
          const g = gaps(it.q);
          check(g === it.a.length || (g === 0 && it.a.length === 1), `${at}: ${g} gaps but ${it.a.length} answers`);
          // an empty string is allowed as one alternative ("leave the gap empty"), but not as the only one
          it.a.forEach((x, k) => check([].concat(x).some(s => String(s).trim()), `${at}: answer ${k} is empty`));
        }
      } else if (kind === 'order') {
        check(typeof it.order === 'string' && it.order.trim().split(/\s+/).length >= 2, `${at}: order needs a sentence`);
        if (it.alt) check(Array.isArray(it.alt), `${at}: alt must be a list`);
      } else {
        check(false, `${at}: unknown item kind ${kind}`);
      }
    })))), 'exercise problems');
  });

  test('every game has a known type and content', () => {
    none(problems(check => DL.TOPICS.filter(t => t.game).forEach(t => {
      check(typeof DL.games[t.game.type] === 'function', `${t.id}: unknown game type "${t.game.type}"`);
      check(Object.keys(t.game).length > 1, `${t.id}: game has no content`);
    })), 'game problems');
  });

  test('every explanation belongs to an existing topic', () => {
    const ids = new Set(DL.TOPICS.map(t => t.id));
    none(Object.keys(win.EXPLAIN || {}).filter(k => !ids.has(k)), 'explanations without a topic');
  });

  test('explanations have the expected shape', () => {
    none(problems(check => Object.entries(win.EXPLAIN || {}).forEach(([id, x]) => {
      check(typeof x.idea === 'string' && x.idea.trim(), `${id}: missing idea`);
      ['when', 'lists', 'how', 'mistakes'].forEach(f => { if (x[f] != null) check(Array.isArray(x[f]), `${id}: ${f} must be a list`); });
      (x.mistakes || []).forEach((m, i) => check(Array.isArray(m) && m.length >= 2, `${id}: mistakes[${i}] needs [wrong, right, why]`));
    })), 'explanation problems');
  });
});

describe('vocabulary', () => {
  test('every deck has a level, theme and words', () => {
    none(problems(check => DL.VOCAB.forEach((d, i) => {
      check(LEVELS.includes(d.level), `deck ${i}: unknown level ${d.level}`);
      check(typeof d.theme === 'string' && d.theme.trim(), `deck ${i}: missing theme`);
      check(Array.isArray(d.words) && d.words.length, `deck ${d.theme}: no words`);
    })), 'deck problems');
  });

  test('every word has German and English', () => {
    none(problems(check => DL.VOCAB.forEach(d => d.words.forEach((w, i) => {
      check(Array.isArray(w) && typeof w[0] === 'string' && w[0].trim() && typeof w[1] === 'string' && w[1].trim(),
        `${d.level} ${d.theme} [${i}]: needs [German, English, …]`);
      if (w[2]) check(w[3], `${d.level} ${d.theme} "${w[0]}": example without translation`);
    }))), 'word problems');
  });

  test('a word appears only once per level (flashcard progress is saved per level|word)', () => {
    none(dupes(DL.allWords().map(w => w.key)), 'duplicate words');
  });
});

describe('stories', () => {
  test('ids are unique', () => {
    none(dupes(DL.STORIES.map(s => s.id)), 'duplicate story ids');
  });

  test('every story has pages and a valid quiz', () => {
    none(problems(check => DL.STORIES.forEach(s => {
      const id = s.id || '(no id)';
      check(LEVELS.includes(s.level), `${id}: unknown level ${s.level}`);
      ['title', 'summary'].forEach(f => check(typeof s[f] === 'string' && s[f].trim(), `${id}: missing ${f}`));
      check(Array.isArray(s.pages) && s.pages.length, `${id}: no pages`);
      (s.pages || []).forEach((p, i) => check(typeof p.text === 'string' && p.text.trim(), `${id}: page ${i} has no text`));
      (s.quiz || []).forEach((q, i) => {
        check(q.q && Array.isArray(q.o) && q.o.length >= 2, `${id}: quiz ${i} needs q and at least 2 options`);
        if (q.a != null && Array.isArray(q.o)) check(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length, `${id}: quiz ${i} answer ${q.a} out of range`);
      });
    })), 'story problems');
  });
});

describe('mock exams', () => {
  const MODS = DL.EXAM_MODS.map(m => m.id);

  test('every level has mock exams numbered 1, 2, 3 … without gaps', () => {
    for (const L of LEVELS) {
      const nos = Array.from(DL.examSets(L), DL.examSetNo);
      assert.ok(nos.length >= 1, 'no mock exam for ' + L);
      assert.deepEqual(nos, nos.map((_, i) => i + 1), L);
    }
  });

  test('exam keys match their level and set number', () => {
    none(problems(check => Object.entries(DL.EXAMS).forEach(([key, ex]) => {
      const want = ex.set === 1 ? ex.level : ex.level + '-' + ex.set;
      check(key === want, `${key}: key should be ${want} (level ${ex.level}, set ${ex.set})`);
      check(typeof ex.pass === 'number' && ex.pass > 0 && ex.pass <= 100, `${key}: pass mark must be 1–100`);
      check(typeof ex.title === 'string' && ex.title.trim(), `${key}: missing title`);
    })), 'exam key problems');
  });

  test('every exam has the four modules with a time and parts', () => {
    none(problems(check => Object.entries(DL.EXAMS).forEach(([key, ex]) => MODS.forEach(m => {
      const mod = ex.modules[m];
      check(mod, `${key}: missing module ${m}`);
      if (!mod) return;
      check(typeof mod.time === 'number' && mod.time > 0, `${key} ${m}: time must be minutes > 0`);
      check(Array.isArray(mod.parts) && mod.parts.length, `${key} ${m}: no parts`);
    }))), 'module problems');
  });

  test('every exam task has a valid answer', () => {
    none(problems(check => Object.entries(DL.EXAMS).forEach(([key, ex]) => Object.entries(ex.modules).forEach(([m, mod]) => (mod.parts || []).forEach((p, pi) => {
      const at = `${key} ${m} Teil ${pi + 1}`;
      const items = p.items || [];
      switch (p.type) {
        case 'rf': case 'yn':
          check(items.length, `${at}: no items`);
          items.forEach((it, i) => check(typeof it.a === 'boolean', `${at} item ${i + 1}: answer must be true or false`));
          break;
        case 'mc':
          check(items.length, `${at}: no items`);
          items.forEach((it, i) => {
            check(Array.isArray(it.o) && it.o.length >= 2, `${at} item ${i + 1}: needs at least 2 options`);
            check(Array.isArray(it.o) && Number.isInteger(it.a) && it.a >= 0 && it.a < it.o.length, `${at} item ${i + 1}: answer index ${it.a} out of range`);
          });
          break;
        case 'match': {
          check(Array.isArray(p.options) && p.options.length >= 2, `${at}: needs options`);
          const allowed = LETTERS.slice(0, (p.options || []).length).split('').concat(p.none ? ['x'] : []);
          check(items.length, `${at}: no items`);
          items.forEach((it, i) => check(allowed.includes(it.a), `${at} item ${i + 1}: answer "${it.a}" is not one of ${allowed.join(',')}`));
          break;
        }
        case 'form':
          check(Array.isArray(p.fields) && p.fields.length, `${at}: no fields`);
          (p.fields || []).forEach((f, i) => check(f.label && Array.isArray(f.a) && f.a.length, `${at} field ${i + 1}: needs label and accepted answers`));
          break;
        case 'write': case 'speak':
          check(p.task, `${at}: missing task`);
          break;
        default:
          check(false, `${at}: unknown part type "${p.type}"`);
      }
      const lines = [].concat(p.audio || [], ...items.map(it => it.audio || []));
      lines.forEach((l, i) => check(['N', 'F', 'M', 'K'].includes(l.who) && l.t, `${at}: audio line ${i} needs who (N/F/M/K) and t`));
    })))), 'exam task problems');
  });
});
