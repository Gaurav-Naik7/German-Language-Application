/* Builds js/icons.js: the app's icon set (inline SVG) and the map from the emoji
   used as icon keys in the content files to icon names.

   Usage:  node scripts/build-icons.js
   Needs internet access: it downloads the icons and the licence of the pinned
   Lucide version from unpkg. To add an icon, add it to EMOJI (or EXTRA) below,
   using a name from https://lucide.dev/icons, and run the script again.
   The generated file is committed; the site never loads anything from Lucide. */
const fs = require('fs'), path = require('path');
const VERSION = '1.96.0';
const BASE = `https://unpkg.com/lucide-static@${VERSION}`;
const OUT = path.join(__dirname, '..', 'js', 'icons.js');
/* icons used in the code by name (not through an emoji) */
const EXTRA = ['languages', 'arrow-right', 'arrow-left', 'chevron-right', 'lock', 'log-in', 'crown', 'list-checks', 'circle-x', 'x', 'check', 'clipboard-list', 'user-round'];

async function get(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + ': HTTP ' + r.status);
  return r.text();
}
const inner = svg => svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1, svg.lastIndexOf('</svg>')).replace(/\s*\n\s*/g, '').replace(/\s*\/>/g, '/>').trim();

async function main() {
const P = {};
// app-specific icons (not from Lucide): difficulty meter, 1-3 filled bars
const bars = (n, c) => [[4, 14, 6], [10, 10, 10], [16, 5, 15]].map(([x, y, h], i) =>
  `<rect x="${x}" y="${y}" width="4.5" height="${h}" rx="1.2" stroke="none" fill="${i < n ? c : 'currentColor'}"${i < n ? '' : ' opacity=".22"'}/>`).join('');
P['level-1'] = bars(1, '#1f9d55'); P['level-2'] = bars(2, '#e0a100'); P['level-3'] = bars(3, '#d64545');
const E = {
  // app interface
  '🧭':'compass','💡':'lightbulb','🎓':'graduation-cap','📒':'notebook-pen','📚':'book-open-text','🃏':'layers','📖':'book-open',
  '⚡':'zap','🎧':'headphones','🎤':'mic','🎙':'mic','🏆':'trophy','📈':'trending-up','🗺':'map','⚙':'settings','👤':'user',
  '🎯':'target','🔥':'flame','🔊':'volume-2','🔈':'volume-1','▶':'play','⏹':'square','⏺':'circle-dot','✔':'check','✓':'check',
  '✘':'x','❌':'x','✅':'circle-check','★':'star','⭐':'star','🌟':'star','✨':'sparkles','⚠':'triangle-alert','⏱':'timer',
  '⏰':'alarm-clock','⏳':'hourglass','🕒':'clock','🔁':'repeat','🔄':'refresh-cw','↻':'rotate-ccw','↺':'rotate-ccw',
  '⬇':'download','⬆':'upload','📌':'pin','🛠':'wrench','🔧':'wrench','📋':'table','🗣':'messages-square','🧩':'puzzle',
  '🎮':'gamepad-2','❤':'heart','🐢':'snail','📰':'newspaper','✍':'pen-line','🔎':'search','📄':'file-text','📜':'scroll-text',
  '🧰':'briefcase','🗓':'calendar-days','🏁':'flag','✉':'mail','🎉':'party-popper','🙈':'eye-off','📊':'chart-column',
  '🤝':'handshake','⌨':'keyboard','🧠':'brain','📦':'package','🔢':'hash','⚔':'swords','😤':'frown','💀':'skull',
  '❓':'circle-help','💬':'message-circle','👏':'thumbs-up','👋':'hand','☰':'menu','🟢':'level-1','🟡':'level-2',
  '🔴':'level-3','🐉':'shield','🦁':'shield','🦅':'shield','🐺':'shield',
  // topics, word decks and stories
  '🔗':'link','🔑':'key-round','🩺':'stethoscope','🧳':'luggage','🛍':'shopping-bag','📝':'pen-line','💼':'briefcase',
  '🏢':'building-2','🏠':'house','🏛':'landmark','🎨':'palette','🎁':'gift','🍎':'apple','⚖':'scale','🪢':'link-2',
  '🪞':'user-round','🪝':'paperclip','🧹':'house','🧷':'paperclip','🧬':'dna','🧘':'person-standing','🤖':'bot','🚲':'bike',
  '🚫':'ban','🚦':'signpost','🚑':'ambulance','🚉':'train-front','🚆':'train-front','🙂':'smile','🗳':'vote','🗂':'folder-open',
  '🔮':'sparkles','🔬':'microscope','📺':'tv','📱':'smartphone','📣':'megaphone','📓':'notebook','📍':'map-pin','💻':'laptop',
  '💶':'euro','💭':'message-circle-more','💪':'dumbbell','💞':'heart','👪':'users','👥':'users','🐈':'cat','🏷':'tag',
  '🏦':'landmark','🏙':'building-2','🏘':'house','🏗':'construction','🎸':'guitar','🎭':'drama','🍽':'utensils','🍳':'chef-hat',
  '🌾':'wheat','🌱':'sprout','🌬':'wind','🌦':'cloud-sun-rain','🌍':'globe','✂':'scissors','⛰':'mountain','⚽':'volleyball',
  '⏮':'history'
};
const names = [...new Set(Object.values(E).concat(EXTRA))].filter(n => !P[n]).sort();
for (const n of names) P[n] = inner(await get(`${BASE}/icons/${n}.svg`));
const lic = await get(`${BASE}/LICENSE`);
const js = `/* =========================================================
   Schnell Deutsch – icons
   One consistent line-icon set for the whole interface, drawn inline as SVG
   (no extra requests, scales with the text, takes the text colour).

   DL.icon(name)     -> SVG for an icon name, e.g. DL.icon('headphones')
   DL.ico(x)         -> SVG for an icon name or for one of the emoji used as
                        icon keys in the content files (topics, word decks,
                        stories); see EMOJI below. Unknown keys are returned
                        as escaped text.

   To add an icon: copy the inner markup of the SVG from lucide-static
   (https://lucide.dev, same version) into ICONS. Story illustrations
   (scene items) stay emoji on purpose: they are pictures, not interface.

   level-1 … level-3 (difficulty meter) are drawn for this app.
   All other icons: Lucide v${VERSION} (lucide-static), used under the licence below.
${lic.trim().split('\n').map(l => '   ' + l).join('\n').replace(/\s+$/gm, '')}
   ========================================================= */
(function () {
  'use strict';
  const DL = window.DL;
  const ICONS = {
${Object.keys(P).sort().map(n => `    '${n}': '${P[n].replace(/'/g, "\\'")}'`).join(',\n')}
  };
  /* emoji used as icon keys (content files and older markup) -> icon name.
     Keys are stored without the emoji variation selector (U+FE0F). */
  const EMOJI = {
${Object.entries(E).map(([e, n]) => `    '${e}': '${n}'`).join(',\n')}
  };
  const key = x => String(x == null ? '' : x).replace(/\\uFE0F/g, '').trim();
  DL.ICONS = ICONS;
  DL.ICON_EMOJI = EMOJI;
  DL.iconName = x => { const k = key(x); return ICONS[k] ? k : EMOJI[k] || null; };
  DL.icon = (name, cls) => ICONS[name]
    ? '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICONS[name] + '</svg>'
    : '';
  DL.ico = (x, cls) => {
    if (/^<svg /.test(x)) return x; // already an icon
    const n = DL.iconName(x);
    return n ? DL.icon(n, cls) : DL.esc(x);
  };
})();
`;
fs.writeFileSync(OUT, js);
console.log('Wrote js/icons.js:', Object.keys(P).length, 'icons');
}
main().catch(e => { console.error(e.message); process.exit(1); });
