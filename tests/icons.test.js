/* Icon checks (js/icons.js). The interface uses one SVG line-icon set:
   every icon key in the content (topics, word decks, stories, exam modules,
   difficulty levels) must map to an icon, and the interface scripts must not
   fall back to emoji. Story illustrations (scene items) are emoji on purpose. */
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadApp, ROOT } = require('./helpers/load-app');

const win = loadApp();
const { DL } = win;

describe('icons', () => {
  test('every icon name renders as an SVG', () => {
    const empty = Object.keys(DL.ICONS).filter(n => !/^<svg [^>]*>.+<\/svg>$/.test(DL.icon(n)));
    assert.deepEqual(empty, []);
    assert.equal(DL.icon('no-such-icon'), '');
  });

  test('every emoji key points to an existing icon', () => {
    const broken = Object.entries(DL.ICON_EMOJI).filter(([, n]) => !DL.ICONS[n]).map(([e, n]) => e + ' -> ' + n);
    assert.deepEqual(broken, []);
  });

  test('every icon used by the content has an icon', () => {
    const keys = [
      ...DL.TOPICS.map(t => ['topic ' + t.id, t.icon]),
      ...DL.VOCAB.map(d => ['deck ' + d.level + ' ' + d.theme, d.icon]),
      ...DL.STORIES.map(s => ['story ' + s.id, s.icon]),
      ...DL.DIFFS.map(D => ['difficulty ' + D.key, D.icon])
    ];
    const missing = keys.filter(([, k]) => !DL.iconName(k)).map(([w, k]) => `${w}: ${k}`);
    assert.deepEqual(missing, [], 'add these to EMOJI in scripts/build-icons.js and run it');
  });

  test('DL.ico accepts names, emoji keys (with or without U+FE0F) and ready SVG; unknown text is escaped', () => {
    const svg = DL.icon('settings');
    assert.equal(DL.ico('settings'), svg);
    assert.equal(DL.ico('⚙️'), svg);
    assert.equal(DL.ico('⚙'), svg);
    assert.equal(DL.ico(svg), svg);
    assert.equal(DL.ico('<b>x</b>'), '&lt;b&gt;x&lt;/b&gt;');
  });

  test('the interface scripts use icons, not emoji', () => {
    const emoji = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u; // pictographs and flags
    const found = [];
    for (const f of ['index.html', 'js/app.js', 'js/core.js', 'js/engines.js', 'js/exam.js', 'js/features.js', 'js/plan.js', 'js/pro.js']) {
      fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n').forEach((line, i) => {
        const code = line.replace(/\/\/.*$|\/\*.*?\*\/|^\s*\*.*$/g, ''); // comments may mention emoji
        if (emoji.test(code)) found.push(`${f}:${i + 1}: ${line.trim().slice(0, 80)}`);
      });
    }
    assert.deepEqual(found, []);
  });
});
