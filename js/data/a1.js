/* =========================================================
   A1 topics – Beginner
   ---------------------------------------------------------
   Topic format:
   {
     id, level, icon, title, summary,
     rules: `HTML with <h3>, <table>, <div class="tip">…`,
     examples: [ [german (may contain <b>), english, optional note], … ],
     easy:   [ items ],   medium: [ items ],   hard: [ items ],
     game:   { type: sort | match | builder | speed, … }
   }
   Item formats:
     multiple choice: { q: "Question with ___", o: [CORRECT, wrong, wrong…], e: "explanation" }
                      (the first option is the correct one – options are shuffled in the app)
     fill in:         { q: "Sentence with ___ gaps", a: [gap1, gap2…], e }
                      (a gap may be an array of accepted alternatives: ["kein", "nicht"])
     sentence order:  { order: "Correct sentence.", en: "English meaning", alt: ["Other correct order."] }
   ========================================================= */
window.TOPICS = window.TOPICS || [];

window.TOPICS.push(
/* ================================================================ */
{
  id: "articles", level: "A1", icon: "📦",
  title: "Nouns, Gender & Articles",
  summary: "der, die, das: every German noun has a gender. Learn the endings that often give it away.",
  rules: `
<h3>Three genders, capital letters</h3>
<p>Every German noun is <b>masculine</b>, <b>feminine</b> or <b>neuter</b> and is written with a <b>capital letter</b>, also in the middle of a sentence: <i>Ich trinke einen Kaffee.</i> The gender belongs to the word, not to the thing. A table is masculine (<i>der Tisch</i>), a lamp feminine (<i>die Lampe</i>), a girl neuter (<i>das Mädchen</i>). So: <b>always learn a noun together with its article and plural</b>.</p>
<table>
<tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural (all genders)</th></tr>
<tr><td><b>Definite</b> (the)</td><td>der Mann</td><td>die Frau</td><td>das Kind</td><td>die Kinder</td></tr>
<tr><td><b>Indefinite</b> (a/an)</td><td>ein Mann</td><td>eine Frau</td><td>ein Kind</td><td>– Kinder (no article)</td></tr>
<tr><td><b>Negative</b> (no / not a)</td><td>kein Mann</td><td>keine Frau</td><td>kein Kind</td><td>keine Kinder</td></tr>
<tr><td><b>Pronoun</b> (he/she/it)</td><td>er</td><td>sie</td><td>es</td><td>sie (they)</td></tr>
</table>
<div class="tip">Use the <b>definite article</b> for something known or unique (<i>Die Sonne scheint.</i>), the <b>indefinite article</b> for something new or one of many (<i>Da ist ein Café.</i>). Professions and nationalities after <i>sein / werden</i>, and many uncountable things, need <b>no article</b>: <i>Ich bin Lehrerin. Er ist Spanier. Ich trinke Wasser.</i> With an adjective the article comes back: <i>Sie ist eine gute Lehrerin.</i></div>

<h3>The pronoun follows the grammatical gender</h3>
<p>When you replace a noun with a pronoun, use <b>er / sie / es</b> according to the article, not according to the thing:</p>
<table>
<tr><th>Noun</th><th>Pronoun</th><th>Example</th></tr>
<tr><td>der Tisch</td><td>er</td><td>Der Tisch ist neu. <b>Er</b> ist sehr schön.</td></tr>
<tr><td>die Lampe</td><td>sie</td><td>Wo ist die Lampe? – <b>Sie</b> ist im Wohnzimmer.</td></tr>
<tr><td>das Auto</td><td>es</td><td>Das Auto ist alt, aber <b>es</b> fährt gut.</td></tr>
<tr><td>die Bücher</td><td>sie</td><td>Die Bücher sind teuer. <b>Sie</b> kosten 30 Euro.</td></tr>
</table>

<h3>Endings that point to the gender</h3>
<p>Some endings are <b>almost always</b> right. Others are only <b>tendencies</b>: right more often than not, but with many exceptions. Use them to make a good guess, and still learn every noun with its article.</p>
<table>
<tr><th colspan="3">Almost always (very few exceptions)</th></tr>
<tr><th>der (masculine)</th><th>die (feminine)</th><th>das (neuter)</th></tr>
<tr><td>-ling: der Frühling, der Schmetterling</td><td>-ung: die Zeitung, die Wohnung</td><td>-chen, -lein: das Mädchen, das Büchlein</td></tr>
<tr><td>-ismus: der Tourismus</td><td>-heit, -keit, -schaft: die Freiheit, die Möglichkeit, die Freundschaft</td><td>verbs used as nouns: das Essen, das Schwimmen</td></tr>
<tr><td>days, months, seasons: der Montag, der Mai, der Winter</td><td>-tät, -tion, -sion: die Universität, die Nation, die Diskussion</td><td>colours and languages as nouns: das Blau, das Deutsch</td></tr>
<tr><td>compass points: der Norden, der Süden</td><td>-ei as a suffix: die Bäckerei, die Polizei</td><td></td></tr>
</table>
<table>
<tr><th colspan="3">Often (helpful tendencies with many exceptions)</th></tr>
<tr><th>der (masculine)</th><th>die (feminine)</th><th>das (neuter)</th></tr>
<tr><td>-er for people and tools: der Lehrer, der Computer <small>(but: die Mutter, die Butter, das Fenster, das Zimmer)</small></td><td>most nouns ending in -e: die Lampe, die Straße <small>(but: der Junge, der Name, der Käse, das Auge, das Ende)</small></td><td>-ment: das Dokument, das Instrument <small>(but: der Moment, der Zement)</small></td></tr>
<tr><td>-ig, -or: der Honig, der Motor <small>(but: das Labor, das Tor)</small></td><td>-ie, -ik, -ur: die Energie, die Musik, die Natur <small>(but: das Genie, das Abitur)</small></td><td>-um: das Museum, das Zentrum <small>(but: der Irrtum, der Reichtum)</small></td></tr>
<tr><td>weather words: der Regen, der Schnee, der Wind <small>(but: das Wetter, das Gewitter, die Wolke)</small></td><td>female persons: die Mutter, die Tochter <small>(but: das Mädchen)</small></td><td>-o: das Auto, das Kino, das Büro <small>(but: der Euro, die Disco)</small></td></tr>
<tr><td>male persons: der Vater, der Onkel</td><td></td><td>young beings: das Kind, das Baby, das Kalb <small>(but: der Säugling)</small></td></tr>
</table>
<p class="small">Animals usually have one fixed gender for the whole species, whatever the sex of the animal: <i>der Hund, die Katze, das Pferd</i>.</p>

<h3>Compound nouns</h3>
<p>German builds long words by joining nouns. The <b>last word decides the gender</b> (and the plural):</p>
<table>
<tr><th>Parts</th><th>Compound</th><th>Meaning</th></tr>
<tr><td>das Haus + die Tür</td><td><b>die</b> Haustür</td><td>front door</td></tr>
<tr><td>die Kinder + der Garten</td><td><b>der</b> Kindergarten</td><td>kindergarten</td></tr>
<tr><td>der Apfel + der Saft</td><td><b>der</b> Apfelsaft</td><td>apple juice</td></tr>
<tr><td>die Hand + der Schuh</td><td><b>der</b> Handschuh</td><td>glove</td></tr>
<tr><td>die Bahn + der Hof</td><td><b>der</b> Bahnhof</td><td>station</td></tr>
<tr><td>die Stadt + der Plan</td><td><b>der</b> Stadtplan</td><td>city map</td></tr>
</table>
<div class="tip warn"><b>Watch out:</b> <i>das Mädchen</i> (girl) is neuter because of <i>-chen</i>, but you can say <i>sie</i> when you talk about her. Some nouns ending in <i>-e</i> are masculine: <i>der Junge, der Name, der Käse, der Kunde</i>. Words with two genders change meaning: <i>der See</i> (lake) – <i>die See</i> (sea).</div>
`,
  examples: [
    ["<b>Der</b> Kaffee ist heiß.", "The coffee is hot."],
    ["<b>Die</b> Wohnung hat drei Zimmer.", "The flat has three rooms.", "-ung → feminine"],
    ["<b>Das</b> Mädchen heißt Lena.", "The girl is called Lena.", "-chen → always neuter"],
    ["Da ist <b>ein</b> Park. <b>Der</b> Park ist sehr groß.", "There is a park. The park is very big.", "first mention: ein · after that: der"],
    ["Ich habe <b>eine</b> Idee!", "I have an idea!"],
    ["Wo ist <b>das</b> Handy? – <b>Es</b> liegt auf dem Tisch.", "Where is the phone? – It is on the table.", "das → es"],
    ["Die Lampe ist schön. <b>Sie</b> war nicht teuer.", "The lamp is nice. It wasn't expensive.", "die Lampe → sie (in English: it)"],
    ["Er ist Arzt und sie ist Ingenieurin.", "He is a doctor and she is an engineer.", "no article with professions"],
    ["<b>Die</b> Haustür ist offen.", "The front door is open.", "das Haus + die Tür → die Haustür"],
    ["Im Winter gibt es hier viel Schnee.", "In winter there is a lot of snow here.", "seasons and weather are masculine: der Winter, der Schnee"],
    ["Das ist <b>kein</b> Hotel, das ist ein Krankenhaus.", "That's not a hotel, it's a hospital."]
  ],
  easy: [
    { q: "___ Zeitung liegt auf dem Tisch.", o: ["Die", "Der", "Das"], e: "-ung → feminine: die Zeitung." },
    { q: "___ Mädchen spielt im Garten.", o: ["Das", "Die", "Der"], e: "-chen → always neuter: das Mädchen." },
    { q: "___ Lehrer ist sehr nett.", o: ["Der", "Die", "Das"], e: "-er for a male person → masculine." },
    { q: "Ich habe ___ Idee.", o: ["eine", "ein", "einen"], e: "die Idee → eine Idee." },
    { q: "___ Montag ist mein Lieblingstag.", o: ["Der", "Die", "Das"], e: "Days of the week are masculine." },
    { q: "Das ist ___ Buch.", o: ["ein", "eine", "einer"], e: "das Buch → ein Buch." },
    { q: "Which article do ALL plural nouns use (nominative)?", o: ["die", "der", "das", "den"], e: "In the nominative plural every gender uses die." },
    { q: "Der Tisch ist neu. ___ ist sehr schön.", o: ["Er", "Sie", "Es"], e: "der Tisch → er." },
    { q: "___ Museum ist heute geschlossen.", o: ["Das", "Der", "Die"], e: "-um usually → neuter: das Museum." }
  ],
  medium: [
    { q: "___ Universität ist sehr groß.", a: ["Die"], e: "-tät → feminine." },
    { q: "___ Schwimmen macht Spaß.", a: ["Das"], e: "A verb used as a noun is neuter: das Schwimmen." },
    { q: "Wo ist das Handy? – ___ liegt auf dem Sofa.", a: ["Es"], e: "das Handy → es." },
    { q: "Die Lampe ist kaputt. ___ funktioniert nicht.", a: ["Sie"], e: "die Lampe → sie." },
    { q: "Da ist ___ Supermarkt. ___ Supermarkt ist billig.", a: ["ein", "Der"], e: "First mention: ein. Then the known thing: der." },
    { q: "Das ist ___ Katze. ___ Katze heißt Mimi.", a: ["eine", "Die"], e: "die Katze → eine Katze → die Katze." },
    { q: "Er ist ___ Arzt.", o: ["– (no article)", "ein", "der"], e: "Professions take no article after sein/werden: Er ist Arzt." },
    { q: "___ Freundschaft ist wichtig.", o: ["Die", "Der", "Das"], e: "-schaft → feminine." },
    { order: "Die Wohnung ist klein, aber sie ist hell.", en: "The flat is small, but it is bright." }
  ],
  hard: [
    { q: "___ Kindergarten (die Kinder + der Garten)", o: ["der", "die", "das"], e: "Compound nouns take the gender of the LAST word: der Garten → der Kindergarten." },
    { q: "___ Haustür (das Haus + die Tür)", o: ["die", "das", "der"], e: "The last part (die Tür) decides: die Haustür." },
    { q: "___ Junge ist zehn Jahre alt.", o: ["Der", "Die", "Das"], e: "Exception: der Junge ends in -e but is masculine (a male person)." },
    { q: "___ Käse kommt aus der Schweiz.", o: ["Der", "Die", "Das"], e: "der Käse – one of the masculine nouns ending in -e." },
    { q: "Which noun is NOT feminine?", o: ["Name", "Zeitung", "Musik", "Bäckerei"], e: "der Name is masculine (exception with -e). The others follow the feminine endings -ung, -ik, -ei." },
    { q: "Der Stadtplan ist alt. ___ ist von 1990.", a: ["Er"], e: "der Plan → der Stadtplan → er." },
    { q: "Ich trinke ___ Wasser und esse ___ Apfel.", a: [["–", "-", ""], "einen"], e: "Uncountable things (Wasser) need no article. der Apfel → accusative einen Apfel. (Type – or leave the first gap empty.)" },
    { q: "Das Mädchen ist nett. ___ spielt Gitarre. (formal grammar)", a: ["Es"], e: "Grammatically das Mädchen → es. In everyday speech many people say sie." },
    { order: "Der Apfelsaft ist im Kühlschrank.", en: "The apple juice is in the fridge." },
    { order: "Das ist kein Hotel, das ist ein Krankenhaus.", en: "That is not a hotel, that is a hospital." }
  ],
  game: {
    type: "sort", title: "Gender Sort",
    instr: "Put each noun in the correct article box. Click a word and then a box, or drag the word.",
    buckets: ["der", "die", "das"],
    items: [["Tisch", "der"], ["Lampe", "die"], ["Fenster", "das"], ["Zeitung", "die"], ["Kätzchen", "das"],
            ["Frühling", "der"], ["Museum", "das"], ["Lehrer", "der"], ["Freundschaft", "die"], ["Auto", "das"],
            ["Käse", "der"], ["Musik", "die"], ["Montag", "der"], ["Dokument", "das"], ["Haustür", "die"],
            ["Bahnhof", "der"], ["Bäckerei", "die"], ["Essen", "das"]]
  }
},

/* ================================================================ */
{
  id: "present", level: "A1", icon: "🗣️",
  title: "Present Tense (Präsens)",
  summary: "Conjugate regular verbs, stem-changing verbs and the key verbs sein, haben and werden.",
  rules: `
<h3>Personal pronouns</h3>
<table>
<tr><th>Singular</th><th></th><th>Plural</th><th></th></tr>
<tr><td>ich</td><td>I</td><td>wir</td><td>we</td></tr>
<tr><td>du</td><td>you (one friend, family, child)</td><td>ihr</td><td>you (several friends)</td></tr>
<tr><td>er / sie / es</td><td>he / she / it</td><td>sie</td><td>they</td></tr>
<tr><td colspan="2"></td><td>Sie</td><td>you (polite: one or more people, always capital S)</td></tr>
</table>

<h3>Regular verbs: stem + ending</h3>
<p>Take the infinitive (<i>mach<b>en</b></i>), remove <b>-en</b> (or <b>-n</b>) to get the stem (<i>mach-</i>), then add the ending:</p>
<table>
<tr><th>Person</th><th>Ending</th><th>machen</th><th>wohnen</th><th>arbeiten*</th><th>heißen**</th></tr>
<tr><td>ich</td><td>-e</td><td>mache</td><td>wohne</td><td>arbeite</td><td>heiße</td></tr>
<tr><td>du</td><td>-st</td><td>machst</td><td>wohnst</td><td>arbeit<b>e</b>st</td><td>heiß<b>t</b></td></tr>
<tr><td>er/sie/es</td><td>-t</td><td>macht</td><td>wohnt</td><td>arbeit<b>e</b>t</td><td>heißt</td></tr>
<tr><td>wir</td><td>-en</td><td>machen</td><td>wohnen</td><td>arbeiten</td><td>heißen</td></tr>
<tr><td>ihr</td><td>-t</td><td>macht</td><td>wohnt</td><td>arbeit<b>e</b>t</td><td>heißt</td></tr>
<tr><td>sie/Sie</td><td>-en</td><td>machen</td><td>wohnen</td><td>arbeiten</td><td>heißen</td></tr>
</table>
<p class="small">* Stems ending in <b>-t, -d</b> or consonant + <b>m/n</b> add an extra <b>-e-</b>: du arbeitest, er findet, es regnet, du öffnest (but not after l/r: du lernst, du filmst). Verbs with a vowel change in du/er add no -e-: halten → du hältst, er hält.<br>
** Stems ending in <b>-s, -ß, -z, -x</b> only add <b>-t</b> for du: du heißt, du tanzt, du reist.<br>
Verbs in <b>-eln / -ern</b> have the ending -n for wir/sie: wir sammeln, sie wandern. With ich, -eln verbs drop the e: ich samm<b>le</b> (-ern verbs usually keep it: ich wandere).</p>

<h3>Stem-changing verbs: only du and er/sie/es change!</h3>
<table>
<tr><th>Change</th><th>Infinitive</th><th>ich</th><th>du</th><th>er/sie/es</th><th>wir</th></tr>
<tr><td rowspan="5">e → i</td><td>sprechen (speak)</td><td>spreche</td><td>sprichst</td><td>spricht</td><td>sprechen</td></tr>
<tr><td>essen (eat)</td><td>esse</td><td>isst</td><td>isst</td><td>essen</td></tr>
<tr><td>geben (give)</td><td>gebe</td><td>gibst</td><td>gibt</td><td>geben</td></tr>
<tr><td>helfen (help)</td><td>helfe</td><td>hilfst</td><td>hilft</td><td>helfen</td></tr>
<tr><td>nehmen (take)</td><td>nehme</td><td><b>nimmst</b></td><td><b>nimmt</b></td><td>nehmen</td></tr>
<tr><td rowspan="2">e → ie</td><td>sehen (see)</td><td>sehe</td><td>siehst</td><td>sieht</td><td>sehen</td></tr>
<tr><td>lesen (read)</td><td>lese</td><td>liest</td><td>liest</td><td>lesen</td></tr>
<tr><td rowspan="4">a → ä</td><td>fahren (drive, go)</td><td>fahre</td><td>fährst</td><td>fährt</td><td>fahren</td></tr>
<tr><td>schlafen (sleep)</td><td>schlafe</td><td>schläfst</td><td>schläft</td><td>schlafen</td></tr>
<tr><td>tragen (carry, wear)</td><td>trage</td><td>trägst</td><td>trägt</td><td>tragen</td></tr>
<tr><td>laufen (run) au → äu</td><td>laufe</td><td>läufst</td><td>läuft</td><td>laufen</td></tr>
</table>

<h3>Four important irregular verbs</h3>
<table>
<tr><th></th><th>sein (to be)</th><th>haben (to have)</th><th>werden (to become)</th><th>wissen (to know)</th></tr>
<tr><td>ich</td><td>bin</td><td>habe</td><td>werde</td><td>weiß</td></tr>
<tr><td>du</td><td>bist</td><td>hast</td><td>wirst</td><td>weißt</td></tr>
<tr><td>er/sie/es</td><td>ist</td><td>hat</td><td>wird</td><td>weiß</td></tr>
<tr><td>wir</td><td>sind</td><td>haben</td><td>werden</td><td>wissen</td></tr>
<tr><td>ihr</td><td>seid</td><td>habt</td><td>werdet</td><td>wisst</td></tr>
<tr><td>sie/Sie</td><td>sind</td><td>haben</td><td>werden</td><td>wissen</td></tr>
</table>
<h3>What the present tense is used for</h3>
<table>
<tr><th>Use</th><th>Example</th><th>English</th></tr>
<tr><td>now</td><td>Ich koche gerade.</td><td>I am cooking (right now).</td></tr>
<tr><td>habits</td><td>Ich koche jeden Abend.</td><td>I cook every evening.</td></tr>
<tr><td>future (with a time word)</td><td>Morgen fahre ich nach Berlin.</td><td>Tomorrow I'm going to Berlin.</td></tr>
<tr><td>since… (still true)</td><td>Ich wohne seit zwei Jahren hier.</td><td>I have been living here for two years.</td></tr>
</table>
<div class="tip">German has no “-ing” form. <i>Ich lerne</i> means <i>I learn</i>, <i>I am learning</i> and <i>I do learn</i>.</div>
`,
  examples: [
    ["Ich <b>wohne</b> in Köln und <b>arbeite</b> bei einer Bank.", "I live in Cologne and work at a bank."],
    ["<b>Sprichst</b> du Spanisch? – Ja, ein bisschen.", "Do you speak Spanish? – Yes, a little.", "sprechen: e → i"],
    ["Mein Bruder <b>schläft</b> immer lange.", "My brother always sleeps late.", "schlafen: a → ä"],
    ["Was <b>liest</b> du gerade?", "What are you reading at the moment?", "lesen: e → ie"],
    ["Wir <b>sind</b> heute sehr müde.", "We are very tired today."],
    ["<b>Habt</b> ihr Zeit?", "Do you (pl.) have time?"],
    ["Es <b>regnet</b> schon den ganzen Tag.", "It has been raining all day.", "regn- + extra e"],
    ["Wie <b>heißt</b> du? – Ich <b>heiße</b> Jonas.", "What's your name? – My name is Jonas.", "heiß- + t (not st)"],
    ["<b>Nimmst</b> du den Bus oder <b>fährst</b> du mit dem Rad?", "Are you taking the bus or going by bike?"],
    ["Ich <b>weiß</b> es nicht.", "I don't know."],
    ["Morgen <b>besuche</b> ich meine Oma.", "Tomorrow I'm visiting my grandma.", "present tense for the future"],
    ["Ich <b>lerne</b> seit sechs Monaten Deutsch.", "I have been learning German for six months.", "seit + present"]
  ],
  easy: [
    { q: "Ich ___ Deutsch. (lernen)", a: ["lerne"] },
    { q: "Wir ___ aus Italien. (kommen)", a: ["kommen"] },
    { q: "Du ___ in Berlin. (wohnen)", a: ["wohnst"] },
    { q: "Er ___ Fußball. (spielen)", a: ["spielt"] },
    { q: "Ihr ___ sehr nett. (sein)", o: ["seid", "sind", "seit", "ist"], e: "ihr seid. (seit = since, a different word!)" },
    { q: "Du ___ ein Auto. (haben)", o: ["hast", "habst", "hat", "habt"] },
    { q: "Which ending does ihr take with a regular verb?", o: ["-t", "-st", "-en", "-e"], e: "ihr macht, ihr wohnt, ihr spielt." },
    { q: "Sie (they) ___ müde. (sein)", o: ["sind", "seid", "ist", "bin"] },
    { q: "Ich ___ 25 Jahre alt. (sein)", a: ["bin"] }
  ],
  medium: [
    { q: "Du ___ sehr gut Englisch. (sprechen)", a: ["sprichst"], e: "e → i for du and er/sie/es." },
    { q: "Er ___ jeden Tag bis 18 Uhr. (arbeiten)", a: ["arbeitet"], e: "Stem ends in -t → extra -e-." },
    { q: "Sie (she) ___ ein Buch. (lesen)", a: ["liest"], e: "e → ie: sie liest." },
    { q: "Du ___ nach Hamburg. (fahren)", a: ["fährst"], e: "a → ä." },
    { q: "Wie ___ du? (heißen)", a: ["heißt"], e: "Stem ends in -ß → du only adds -t." },
    { q: "Er ___ den Bus. (nehmen)", o: ["nimmt", "nehmt", "nimmst", "nehmen"], e: "nehmen is irregular: du nimmst, er nimmt." },
    { q: "Es ___ heute. (regnen)", o: ["regnet", "regnt", "regen", "regnest"], e: "regn- + extra -e- → es regnet." },
    { q: "___ du, wo der Bahnhof ist? (wissen)", a: ["Weißt"], e: "wissen: ich weiß, du weißt, er weiß." },
    { q: "Was ___ ihr am Wochenende? (machen)", a: ["macht"] },
    { order: "Morgen fahre ich nach München.", en: "Tomorrow I'm going to Munich.", alt: ["Ich fahre morgen nach München."] }
  ],
  hard: [
    { q: "Er ___ seiner Mutter in der Küche. (helfen)", a: ["hilft"], e: "helfen: e → i, du hilfst, er hilft." },
    { q: "Das Kind ___ schnell zur Schule. (laufen)", a: ["läuft"], e: "au → äu: du läufst, er läuft." },
    { q: "Du ___ die Tür. (öffnen)", a: ["öffnest"], e: "Stem ends in consonant + n (öffn-) → extra -e-: du öffnest." },
    { q: "Ich ___ Briefmarken. (sammeln)", a: ["sammle"], e: "Verbs in -eln drop the e in the ich form: ich sammle." },
    { q: "Was ___ du heute? (tragen) – Ein Kleid.", a: ["trägst"], e: "tragen: a → ä." },
    { q: "Which form is WRONG?", o: ["du lest", "du isst", "er gibt", "sie fährt"], e: "Correct is du liest (e → ie)." },
    { q: "Which verb does NOT change its stem?", o: ["kaufen", "geben", "sehen", "fahren"], e: "kaufen is regular: du kaufst, er kauft." },
    { q: "Mein Sohn ___ Arzt. (werden)", a: ["wird"], e: "werden: du wirst, er wird." },
    { q: "Ich wohne ___ drei Jahren in Wien.", o: ["seit", "für", "vor", "seid"], e: "seit + present tense = something started in the past and is still true." },
    { order: "Wir wohnen seit zwei Jahren in Berlin.", en: "We have been living in Berlin for two years.", alt: ["Seit zwei Jahren wohnen wir in Berlin."] },
    { order: "Sprichst du auch Französisch?", en: "Do you also speak French?" }
  ],
  game: {
    type: "speed", title: "Conjugation Sprint", time: 9,
    instr: "Choose the correct verb form before the timer runs out. Use the mouse or keys 1–3.",
    items: [
      ["ich ___ (gehen)", "gehe", "gehst", "geht"],
      ["du ___ (spielen)", "spielst", "spielt", "spiele"],
      ["er ___ (sprechen)", "spricht", "sprecht", "sprechet"],
      ["wir ___ (sein)", "sind", "seid", "sein"],
      ["ihr ___ (haben)", "habt", "haben", "hast"],
      ["sie (she) ___ (lesen)", "liest", "lest", "lesst"],
      ["du ___ (fahren)", "fährst", "fahrst", "fährt"],
      ["es ___ (regnen)", "regnet", "regnt", "regen"],
      ["Sie (formal) ___ (kommen)", "kommen", "kommt", "kommst"],
      ["du ___ (sein)", "bist", "bin", "seid"],
      ["er ___ (geben)", "gibt", "gebt", "gibst"],
      ["du ___ (heißen)", "heißt", "heißst", "heiße"],
      ["er ___ (wissen)", "weiß", "wisst", "weißt"],
      ["du ___ (nehmen)", "nimmst", "nehmst", "nimmt"],
      ["sie (she) ___ (arbeiten)", "arbeitet", "arbeitt", "arbeiten"]
    ]
  }
},

/* ================================================================ */
{
  id: "wordorder", level: "A1", icon: "🧩",
  title: "Word Order & Questions",
  summary: "The verb is always in position 2 – and how to ask W-questions and yes/no questions.",
  rules: `
<h3>Statements: the verb is in position 2</h3>
<p>In a German main clause the <b>conjugated verb is always the second element</b>. Position 1 can be the subject, a time, a place or an object. If something other than the subject comes first, the <b>subject moves behind the verb</b> (inversion), usually directly after it.</p>
<table>
<tr><th>Position 1</th><th>Position 2 (verb)</th><th>Subject</th><th>Rest</th></tr>
<tr><td>Ich</td><td><b>fahre</b></td><td>–</td><td>morgen nach Berlin.</td></tr>
<tr><td>Morgen</td><td><b>fahre</b></td><td>ich</td><td>nach Berlin.</td></tr>
<tr><td>Nach Berlin</td><td><b>fahre</b></td><td>ich</td><td>morgen.</td></tr>
<tr><td>Am Wochenende</td><td><b>spielen</b></td><td>wir</td><td>Fußball.</td></tr>
</table>
<div class="tip warn"><b>Never</b> say <i>*Morgen ich fahre nach Berlin</i>. Only one element can stand before the verb. Note: a whole phrase counts as one element: <i>[Am nächsten Samstag um acht Uhr] <b>kommt</b> mein Bruder.</i></div>

<h3>The sentence bracket (Satzklammer)</h3>
<p>If the verb has two parts (modal verb + infinitive, separable verb, perfect tense), the <b>conjugated part is in position 2</b> and the <b>second part goes to the very end</b>:</p>
<table>
<tr><th>Pos. 1</th><th>Pos. 2</th><th>Middle</th><th>End</th></tr>
<tr><td>Ich</td><td><b>muss</b></td><td>heute lange</td><td><b>arbeiten</b>.</td></tr>
<tr><td>Der Film</td><td><b>fängt</b></td><td>um acht Uhr</td><td><b>an</b>.</td></tr>
<tr><td>Wir</td><td><b>haben</b></td><td>gestern Pizza</td><td><b>gegessen</b>.</td></tr>
</table>

<h3>Order in the middle: Time – Manner – Place (TeKaMoLo)</h3>
<p>In the middle field information usually comes in this order: <b>te</b>mporal (when?) – <b>ka</b>usal (why?) – <b>mo</b>dal (how?) – <b>lo</b>kal (where?).</p>
<p class="formula">Ich fahre <u>morgen</u> (when) <u>wegen der Arbeit</u> (why) <u>mit dem Zug</u> (how) <u>nach Hamburg</u> (where).</p>
<div class="tip"><b>A guideline, not a rule:</b> TeKaMoLo describes the most neutral order. Speakers change it to stress something (what comes later gets more weight), and pronouns usually come before all of these parts.</div>

<h3>Yes/no questions: verb first</h3>
<table>
<tr><th>Statement</th><th>Question</th></tr>
<tr><td>Du kommst aus Polen.</td><td><b>Kommst</b> du aus Polen?</td></tr>
<tr><td>Sie haben Kinder.</td><td><b>Haben</b> Sie Kinder?</td></tr>
<tr><td>Er kann schwimmen.</td><td><b>Kann</b> er schwimmen?</td></tr>
</table>
<p>Answers: <b>Ja</b> / <b>Nein</b>. To contradict a negative question use <b>Doch</b>: <i>Kommst du nicht? – Doch!</i></p>

<h3>W-questions: question word + verb</h3>
<table>
<tr><th>W-word</th><th>Meaning</th><th>Example</th></tr>
<tr><td>Wer?</td><td>who? (subject)</td><td>Wer ist das?</td></tr>
<tr><td>Wen? / Wem?</td><td>whom? (accusative / dative)</td><td>Wen besuchst du? – Wem hilfst du?</td></tr>
<tr><td>Was?</td><td>what?</td><td>Was machst du?</td></tr>
<tr><td>Wo?</td><td>where? (location)</td><td>Wo wohnst du?</td></tr>
<tr><td>Wohin?</td><td>where to?</td><td>Wohin fährst du?</td></tr>
<tr><td>Woher?</td><td>where from?</td><td>Woher kommen Sie?</td></tr>
<tr><td>Wann?</td><td>when?</td><td>Wann beginnt der Kurs?</td></tr>
<tr><td>Wie?</td><td>how?</td><td>Wie heißt du?</td></tr>
<tr><td>Wie viel? / Wie viele?</td><td>how much? / how many?</td><td>Wie viel kostet das? – Wie viele Kinder haben Sie?</td></tr>
<tr><td>Wie lange?</td><td>how long?</td><td>Wie lange bleibst du?</td></tr>
<tr><td>Warum?</td><td>why?</td><td>Warum lernst du Deutsch?</td></tr>
<tr><td>Welcher/Welche/Welches?</td><td>which?</td><td>Welche Farbe magst du?</td></tr>
<tr><td>Was für ein…?</td><td>what kind of?</td><td>Was für ein Auto hast du?</td></tr>
</table>
<h3>Connecting main clauses: position 0</h3>
<p><b>und, aber, oder, denn, sondern</b> do not count as a position. After them the normal order continues:</p>
<p class="formula">Ich bin müde, <b>aber</b> ich <b>gehe</b> noch einkaufen. · Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.</p>
`,
  examples: [
    ["Heute <b>koche</b> ich Spaghetti.", "Today I'm cooking spaghetti.", "time first → subject after the verb"],
    ["Am Wochenende <b>besuchen</b> wir unsere Eltern.", "At the weekend we visit our parents."],
    ["<b>Kommst</b> du heute Abend?", "Are you coming tonight?", "yes/no question: verb first"],
    ["<b>Wo</b> wohnen Sie? – In Leipzig.", "Where do you live? – In Leipzig."],
    ["<b>Woher</b> kommst du? – Aus Brasilien.", "Where are you from? – From Brazil."],
    ["<b>Wohin</b> fährst du im Sommer? – Nach Italien.", "Where are you going in summer? – To Italy."],
    ["Ich <b>möchte</b> heute ins Kino <b>gehen</b>.", "I would like to go to the cinema today.", "sentence bracket"],
    ["Der Unterricht <b>fängt</b> um neun Uhr <b>an</b>.", "The lesson starts at nine o'clock."],
    ["Ich fahre morgen mit dem Zug nach Hamburg.", "I'm going to Hamburg by train tomorrow.", "time – manner – place"],
    ["Ich bleibe heute zu Hause, <b>denn</b> ich bin krank.", "I'm staying at home today because I'm ill.", "denn = position 0"],
    ["Hast du keinen Hunger? – <b>Doch</b>, sehr!", "Aren't you hungry? – Yes, I am, very!"],
    ["<b>Was für ein</b> Auto hast du? – Einen kleinen Fiat.", "What kind of car do you have? – A small Fiat."]
  ],
  easy: [
    { q: "___ wohnst du? – In Berlin.", o: ["Wo", "Woher", "Wohin", "Wann"], e: "Wo = location." },
    { q: "___ kommst du? – Aus Spanien.", o: ["Woher", "Wo", "Wohin", "Wer"], e: "Woher = where from." },
    { q: "___ ist das? – Das ist meine Schwester.", o: ["Wer", "Was", "Wie", "Wo"], e: "Wer asks about a person." },
    { q: "___ heißt du? – Ich heiße Ben.", o: ["Wie", "Was", "Wer", "Wo"] },
    { q: "Heute ___ ich Pizza. (essen)", o: ["esse", "ich esse", "essen"], e: "Time first, then verb, then subject: Heute esse ich Pizza." },
    { q: "Which is a correct yes/no question?", o: ["Trinkst du Kaffee?", "Du trinkst Kaffee?", "Kaffee du trinkst?", "Trinken du Kaffee?"], e: "Yes/no question: conjugated verb in position 1." },
    { q: "___ kostet das? – Zwei Euro.", o: ["Wie viel", "Wie viele", "Wann", "Was"] },
    { order: "Heute spiele ich Tennis.", en: "Today I'm playing tennis." },
    { order: "Kommst du aus Italien?", en: "Do you come from Italy?" }
  ],
  medium: [
    { q: "___ fährst du im Urlaub? – Nach Griechenland.", a: ["Wohin"], e: "Wohin = where to (direction)." },
    { q: "___ beginnt der Film? – Um 20 Uhr.", a: ["Wann"] },
    { q: "___ Kinder haben Sie? – Zwei.", a: ["Wie viele"], e: "Wie viele + plural (countable)." },
    { q: "___ lernst du Deutsch? – Weil ich in Wien arbeite.", a: ["Warum"] },
    { q: "Hast du keine Zeit? – ___, ich habe Zeit!", a: ["Doch"], e: "Doch contradicts a negative question." },
    { q: "Am Montag ___ ich zum Arzt. (gehen)", a: ["gehe"] },
    { q: "Ich bin müde, aber ich ___ noch einkaufen. (gehen)", a: ["gehe"], e: "aber is position 0: aber + subject + verb." },
    { order: "Am Samstag besuchen wir unsere Oma.", en: "On Saturday we visit our grandma.", alt: ["Wir besuchen am Samstag unsere Oma.", "Unsere Oma besuchen wir am Samstag."] },
    { order: "Wohin fährst du am Wochenende?", en: "Where are you going at the weekend?" },
    { order: "Der Kurs fängt um neun Uhr an.", en: "The course starts at nine o'clock.", alt: ["Um neun Uhr fängt der Kurs an."] }
  ],
  hard: [
    { q: "Which sentence is correct?", o: ["Morgen muss ich früh aufstehen.", "Morgen ich muss früh aufstehen.", "Morgen muss ich aufstehen früh.", "Ich muss morgen aufstehen früh."], e: "Verb in position 2, infinitive at the end." },
    { q: "Which sentence follows time – manner – place?", o: ["Ich fahre heute mit dem Bus zur Arbeit.", "Ich fahre zur Arbeit heute mit dem Bus.", "Ich fahre mit dem Bus zur Arbeit heute.", "Ich fahre zur Arbeit mit dem Bus heute."], e: "TeKaMoLo: when (heute) – how (mit dem Bus) – where (zur Arbeit)." },
    { q: "___ besuchst du? – Meinen Opa.", o: ["Wen", "Wem", "Wer", "Wessen"], e: "besuchen + accusative → Wen?" },
    { q: "___ hilfst du? – Meiner Schwester.", o: ["Wem", "Wen", "Wer", "Was"], e: "helfen + dative → Wem?" },
    { q: "___ Buch liest du? – Das Buch von Kafka.", a: ["Welches"], e: "das Buch → welches?" },
    { q: "___ ein Auto hast du? – Ein Elektroauto.", a: ["Was für"], e: "Was für ein…? asks about the kind/type." },
    { q: "Ich bleibe zu Hause, denn ich ___ krank. (sein)", a: ["bin"], e: "denn does not change the word order (unlike weil)." },
    { order: "Am nächsten Samstag um acht Uhr kommt mein Bruder.", en: "Next Saturday at eight o'clock my brother is coming.", alt: ["Mein Bruder kommt am nächsten Samstag um acht Uhr."] },
    { order: "Ich fahre morgen mit dem Zug nach Hamburg.", en: "I'm going to Hamburg by train tomorrow.", alt: ["Morgen fahre ich mit dem Zug nach Hamburg."] },
    { order: "Wie lange bleibst du in Deutschland?", en: "How long are you staying in Germany?" }
  ],
  game: {
    type: "builder", title: "Sentence Builder",
    instr: "Click the words in the right order. Remember: the verb is in position 2!",
    sentences: [
      { de: "Heute gehe ich ins Kino.", en: "Today I'm going to the cinema.", alt: ["Ich gehe heute ins Kino."] },
      { de: "Wo wohnst du?", en: "Where do you live?" },
      { de: "Am Montag arbeite ich nicht.", en: "On Monday I don't work.", alt: ["Ich arbeite am Montag nicht."] },
      { de: "Sprechen Sie Englisch?", en: "Do you speak English?" },
      { de: "Morgen fahren wir nach Berlin.", en: "Tomorrow we're going to Berlin.", alt: ["Wir fahren morgen nach Berlin."] },
      { de: "Was machst du am Wochenende?", en: "What are you doing at the weekend?" },
      { de: "Um acht Uhr beginnt der Film.", en: "The film starts at eight o'clock.", alt: ["Der Film beginnt um acht Uhr."] },
      { de: "Ich möchte einen Kaffee trinken.", en: "I would like to drink a coffee." }
    ]
  }
},

/* ================================================================ */
{
  id: "negation", level: "A1", icon: "🚫",
  title: "Negation: nicht & kein",
  summary: "When to say nicht, when to say kein, where nicht goes, and how to answer with doch.",
  rules: `
<h3>kein: negates nouns</h3>
<p>Use <b>kein</b> for nouns that would have <b>ein</b> or <b>no article</b>. <i>kein</i> takes the same endings as <i>ein</i>, and it also has a plural.</p>
<table>
<tr><th>Positive</th><th>Negative</th></tr>
<tr><td>Ich habe <b>ein</b> Auto.</td><td>Ich habe <b>kein</b> Auto.</td></tr>
<tr><td>Ich habe Zeit. (no article)</td><td>Ich habe <b>keine</b> Zeit.</td></tr>
<tr><td>Er hat Kinder. (plural)</td><td>Er hat <b>keine</b> Kinder.</td></tr>
<tr><td>Wir brauchen einen Tisch.</td><td>Wir brauchen <b>keinen</b> Tisch.</td></tr>
</table>
<table>
<tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
<tr><td>Nominative</td><td>kein</td><td>keine</td><td>kein</td><td>keine</td></tr>
<tr><td>Accusative</td><td>kein<b>en</b></td><td>keine</td><td>kein</td><td>keine</td></tr>
<tr><td>Dative</td><td>kein<b>em</b></td><td>kein<b>er</b></td><td>kein<b>em</b></td><td>kein<b>en</b> (+n)</td></tr>
</table>

<h3>nicht: negates everything else</h3>
<p>Use <b>nicht</b> for verbs, adjectives, adverbs, names, and nouns with a <b>definite article</b> or a <b>possessive</b> (mein, dein…).</p>
<table>
<tr><th>Position of nicht</th><th>Example</th></tr>
<tr><td>at the end of the clause (negating the whole action)</td><td>Ich komme heute <b>nicht</b>. · Ich kenne den Mann <b>nicht</b>.</td></tr>
<tr><td>before adjectives and adverbs</td><td>Das Essen ist <b>nicht</b> gut. · Er fährt <b>nicht</b> schnell.</td></tr>
<tr><td>before places, directions and prepositional objects (wohnen in, fahren nach, denken an)</td><td>Ich wohne <b>nicht</b> in Berlin. · Er denkt <b>nicht</b> an mich.</td></tr>
<tr><td>before the second part of the verb (bracket)</td><td>Ich habe das <b>nicht</b> gesehen. · Ich rufe dich <b>nicht</b> an. · Ich kann <b>nicht</b> kommen.</td></tr>
<tr><td>before a specific word (contrast, with sondern)</td><td><b>Nicht</b> ich, sondern du! · Ich trinke <b>nicht</b> Tee, sondern Kaffee.</td></tr>
<tr><td>after definite time expressions</td><td>Ich arbeite morgen <b>nicht</b>. · Ich arbeite am Montag <b>nicht</b>.</td></tr>
</table>
<div class="tip"><b>Quick check (works in most cases):</b> could you say <b>ein</b> or nothing before the noun? → <b>kein</b>. Is there <b>der/die/das, mein…</b> or no noun at all? → <b>nicht</b>. To correct one word with <i>sondern</i>, <b>nicht</b> is also possible before a noun without article: <i>Ich trinke nicht Tee, sondern Kaffee.</i></div>

<h3>Other negative words</h3>
<table>
<tr><th>Positive</th><th>Negative</th><th>Example</th></tr>
<tr><td>etwas (something)</td><td>nichts (nothing)</td><td>Ich sehe <b>nichts</b>.</td></tr>
<tr><td>jemand (somebody)</td><td>niemand (nobody)</td><td><b>Niemand</b> ist zu Hause.</td></tr>
<tr><td>immer / oft (always / often)</td><td>nie / niemals (never)</td><td>Er kommt <b>nie</b> pünktlich.</td></tr>
<tr><td>schon (already)</td><td>noch nicht (not yet)</td><td>Bist du schon fertig? – Nein, <b>noch nicht</b>.</td></tr>
<tr><td>noch (still)</td><td>nicht mehr (no longer)</td><td>Ich rauche <b>nicht mehr</b>. · Ich habe <b>keine</b> Zeit <b>mehr</b>.</td></tr>
<tr><td>überall (everywhere)</td><td>nirgends / nirgendwo (nowhere)</td><td>Ich finde meinen Schlüssel <b>nirgends</b>.</td></tr>
</table>

<h3>ja, nein, doch</h3>
<table>
<tr><th>Question</th><th>Answer agrees</th><th>Answer contradicts</th></tr>
<tr><td>Kommst du? (positive)</td><td><b>Ja</b>, ich komme.</td><td><b>Nein</b>, ich komme nicht.</td></tr>
<tr><td>Kommst du nicht? (negative)</td><td><b>Nein</b>, ich komme nicht.</td><td><b>Doch</b>, ich komme!</td></tr>
</table>
`,
  examples: [
    ["Ich habe <b>keine</b> Zeit.", "I have no time."],
    ["Das ist <b>kein</b> Problem.", "That's no problem."],
    ["Er hat <b>keinen</b> Führerschein.", "He doesn't have a driving licence.", "der Führerschein → Akk. keinen"],
    ["Ich verstehe das <b>nicht</b>.", "I don't understand that."],
    ["Das Wetter ist heute <b>nicht</b> schön.", "The weather isn't nice today."],
    ["Wir wohnen <b>nicht</b> in der Stadt.", "We don't live in the city."],
    ["Ich kann heute <b>nicht</b> kommen.", "I can't come today."],
    ["Das ist <b>nicht</b> mein Handy.", "That's not my phone.", "possessive → nicht"],
    ["Ich trinke <b>nicht</b> Tee, <b>sondern</b> Kaffee.", "I don't drink tea but coffee."],
    ["Hast du <b>keinen</b> Hunger? – <b>Doch</b>!", "Aren't you hungry? – Yes, I am!"],
    ["Er raucht <b>nicht mehr</b>.", "He doesn't smoke any more."],
    ["Ich habe <b>noch nicht</b> gegessen.", "I haven't eaten yet."]
  ],
  easy: [
    { q: "Ich habe heute ___ Zeit.", o: ["keine", "nicht", "kein"], e: "Zeit without article → keine." },
    { q: "Das ist ___ mein Auto.", o: ["nicht", "kein", "keine"], e: "possessive (mein) → nicht." },
    { q: "Wir kommen heute ___.", o: ["nicht", "kein", "keine"], e: "Negating the verb → nicht at the end." },
    { q: "Das ist ___ Problem.", o: ["kein", "keine", "nicht"], e: "das Problem → ein Problem → kein Problem." },
    { q: "Sie hat ___ Kinder.", a: ["keine"], e: "Plural → keine." },
    { q: "Das Essen ist ___ gut.", a: ["nicht"], e: "nicht before an adjective." },
    { q: "Ich verstehe das ___.", a: ["nicht"] },
    { q: "Kommst du nicht? – ___, ich komme!", o: ["Doch", "Ja", "Nein"], e: "Doch contradicts a negative question." }
  ],
  medium: [
    { q: "Er hat ___ Bruder.", a: ["keinen"], e: "der Bruder → accusative keinen." },
    { q: "Ich wohne ___ in Berlin.", a: ["nicht"], e: "nicht before a place." },
    { q: "Ich kann heute ___ kommen.", a: ["nicht"], e: "nicht before the infinitive at the end." },
    { q: "Ich trinke ___ Kaffee, sondern Tee.", a: ["nicht"], e: "Contrast with sondern → nicht directly before the word." },
    { q: "Hast du einen Hund? – Nein, ich habe ___ Hund.", a: ["keinen"] },
    { q: "Ist jemand da? – Nein, hier ist ___.", a: ["niemand"] },
    { q: "Bist du schon fertig? – Nein, ___.", o: ["noch nicht", "nicht mehr", "nie", "nichts"], e: "noch nicht = not yet." },
    { q: "Where does nicht go in „Ich rufe dich an“?", o: ["before an: Ich rufe dich nicht an.", "at the very end: Ich rufe dich an nicht.", "after rufe: Ich rufe nicht dich an."], e: "nicht comes before the separable prefix at the end." },
    { order: "Ich habe heute keine Zeit.", en: "I have no time today.", alt: ["Heute habe ich keine Zeit."] }
  ],
  hard: [
    { q: "Ich habe das ___ gesehen.", a: ["nicht"], e: "nicht before the participle at the end." },
    { q: "Er raucht ___ ___. (no longer)", a: ["nicht", "mehr"], e: "nicht mehr = no longer." },
    { q: "Wir haben ___ Milch ___. (no more)", a: ["keine", "mehr"], e: "With nouns: kein… mehr." },
    { q: "Er kommt ___ pünktlich. (never)", a: ["nie"] },
    { q: "Ich helfe ___ Menschen gern. (no / dative plural)", o: ["keinen", "keine", "keinem", "nicht"], e: "Dative plural: keinen (+ n on the noun: Menschen)." },
    { q: "Which sentence is correct?", o: ["Ich kenne den Mann nicht.", "Ich kenne keinen den Mann.", "Ich nicht kenne den Mann.", "Ich kenne nicht den Mann."], e: "Definite article + whole sentence negated → nicht at the end. (Ich kenne nicht den Mann, sondern die Frau = contrast.)" },
    { q: "Hast du keinen Hunger? – ___, ich habe keinen Hunger.", o: ["Nein", "Doch", "Ja"], e: "Agreeing with a negative question → Nein." },
    { q: "Ich finde meine Brille ___. (nowhere)", a: [["nirgends", "nirgendwo"]] },
    { order: "Ich trinke nicht Tee, sondern Kaffee.", en: "I don't drink tea but coffee." },
    { order: "Leider habe ich das nicht verstanden.", en: "Unfortunately I didn't understand that.", alt: ["Ich habe das leider nicht verstanden."] }
  ],
  game: {
    type: "sort", title: "nicht or kein?",
    instr: "Which word fills the gap? Sort each sentence into the right box.",
    buckets: ["nicht", "kein / keine / keinen"],
    items: [["Ich habe ___ Auto.", "kein / keine / keinen"], ["Er kommt heute ___.", "nicht"], ["Das ist ___ mein Buch.", "nicht"],
            ["Wir haben ___ Zeit.", "kein / keine / keinen"], ["Sie ist ___ müde.", "nicht"], ["Ich trinke ___ Kaffee.", "kein / keine / keinen"],
            ["Ich wohne ___ in Wien.", "nicht"], ["Er hat ___ Bruder.", "kein / keine / keinen"], ["Ich kann ___ schwimmen.", "nicht"],
            ["Das ist ___ Problem.", "kein / keine / keinen"], ["Ich kenne den Lehrer ___.", "nicht"], ["Sie hat ___ Kinder.", "kein / keine / keinen"]]
  }
},

/* ================================================================ */
{
  id: "accusative", level: "A1", icon: "🎯",
  title: "Accusative Case (Akkusativ)",
  summary: "The direct object: den, einen, keinen, mich, dich – and the accusative prepositions.",
  rules: `
<h3>Nominative and accusative</h3>
<p>The <b>nominative</b> is the subject: who or what <i>does</i> something (<b>Wer? Was?</b>). The <b>accusative</b> is the direct object: who or what the action is done <i>to</i> (<b>Wen? Was?</b>).</p>
<p class="formula"><u>Der Mann</u> (Nom.) kauft <u>einen Apfel</u> (Akk.). – Wer kauft? Der Mann. Was kauft er? Einen Apfel.</p>
<h3>Articles: only the masculine changes</h3>
<table>
<tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
<tr><td>Nominative</td><td>der / ein / kein / mein</td><td>die / eine</td><td>das / ein</td><td>die / – / keine</td></tr>
<tr class="hl"><td>Accusative</td><td>d<b>en</b> / ein<b>en</b> / kein<b>en</b> / mein<b>en</b></td><td>die / eine</td><td>das / ein</td><td>die / – / keine</td></tr>
</table>
<div class="tip">Because the case shows the role, German word order is flexible: <i><b>Den</b> Hund sieht der Mann.</i> = The man sees the dog. The article <b>den</b> tells you the dog is the object.</div>
<h3>Typical verbs with an accusative object</h3>
<p>haben, brauchen, kaufen, sehen, besuchen, essen, trinken, nehmen, möchten, suchen, finden, lesen, kennen, lieben, fragen, bekommen, bestellen, es gibt…</p>
<p class="formula">Es gibt <b>einen</b> Park. · Ich brauche <b>einen</b> Stift. · Kennst du <b>den</b> Film? · Ich frage <b>den</b> Lehrer.</p>

<h3>Personal pronouns</h3>
<table>
<tr><th>Nominative</th><th>ich</th><th>du</th><th>er</th><th>sie</th><th>es</th><th>wir</th><th>ihr</th><th>sie/Sie</th></tr>
<tr class="hl"><th>Accusative</th><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie/Sie</td></tr>
</table>
<p class="formula">Ich liebe <b>dich</b>. · Kennst du den Film? – Ja, ich kenne <b>ihn</b>. · Besuchst du <b>uns</b>?</p>

<h3>Prepositions that always take the accusative</h3>
<p>Remember them as <b>“DOGFU”</b>: <b>d</b>urch, <b>o</b>hne, <b>g</b>egen, <b>f</b>ür, <b>u</b>m (+ bis, entlang).</p>
<table>
<tr><th>Preposition</th><th>Meaning</th><th>Example</th></tr>
<tr><td>durch</td><td>through</td><td>Wir gehen <b>durch den</b> Park.</td></tr>
<tr><td>für</td><td>for</td><td>Das Geschenk ist <b>für meinen</b> Vater.</td></tr>
<tr><td>gegen</td><td>against / around (time)</td><td>Er fährt <b>gegen einen</b> Baum. · Ich komme <b>gegen</b> acht.</td></tr>
<tr><td>ohne</td><td>without</td><td>Ich trinke Kaffee <b>ohne</b> Zucker.</td></tr>
<tr><td>um</td><td>around / at (time)</td><td>Wir sitzen <b>um den</b> Tisch. · <b>Um</b> 8 Uhr.</td></tr>
<tr><td>bis</td><td>until / by</td><td><b>Bis</b> nächsten Montag!</td></tr>
<tr><td>entlang (after the noun)</td><td>along</td><td>Wir gehen <b>den Fluss entlang</b>.</td></tr>
</table>
<h3>n-nouns: a small group of masculine nouns</h3>
<p>Some masculine nouns (mostly people and animals ending in -e, and some foreign words) add <b>-(e)n</b> in every case except the nominative singular: <i>der Junge → den Junge<b>n</b>, der Kollege → den Kollege<b>n</b>, der Student → den Student<b>en</b>, der Herr → den Herr<b>n</b>, der Name → den Name<b>n</b></i>.</p>
`,
  examples: [
    ["Ich kaufe <b>einen</b> Kuchen.", "I'm buying a cake.", "der Kuchen → einen"],
    ["Siehst du <b>den</b> Bus?", "Do you see the bus?"],
    ["Wir brauchen <b>keinen</b> Fernseher.", "We don't need a TV."],
    ["Sie besucht <b>ihren</b> Opa.", "She is visiting her grandpa."],
    ["Es gibt hier <b>einen</b> Supermarkt.", "There is a supermarket here.", "es gibt + accusative"],
    ["Der Film? Ich finde <b>ihn</b> langweilig.", "The film? I find it boring.", "der Film → ihn"],
    ["Ich liebe <b>dich</b>.", "I love you."],
    ["Das Geschenk ist <b>für dich</b>.", "The present is for you."],
    ["Wir gehen <b>durch den</b> Wald.", "We are walking through the forest."],
    ["Ich trinke Tee <b>ohne</b> Milch.", "I drink tea without milk."],
    ["Kennst du <b>den</b> neuen Kollege<b>n</b>?", "Do you know the new colleague?", "n-noun: der Kollege → den Kollegen"],
    ["<b>Den</b> Kaffee trinke ich schwarz.", "I drink the coffee black.", "object in position 1"]
  ],
  easy: [
    { q: "Ich kaufe ___ Tisch. (ein)", o: ["einen", "ein", "eine"], e: "der Tisch → einen Tisch." },
    { q: "Sie hat ___ Katze. (ein)", o: ["eine", "einen", "ein"], e: "Feminine does not change." },
    { q: "Er liest ___ Buch. (das)", o: ["das", "den", "dem"], e: "Neuter does not change." },
    { q: "Wir sehen ___ Mann. (der)", o: ["den", "der", "dem"] },
    { q: "Ich liebe ___. (du)", o: ["dich", "dir", "du"] },
    { q: "Kennst du ___? (er)", o: ["ihn", "ihm", "er"] },
    { q: "Ich habe ___ Hund. (kein)", a: ["keinen"] },
    { q: "Das Geschenk ist für ___. (ich)", a: ["mich"] },
    { q: "Which gender changes in the accusative?", o: ["only masculine", "only feminine", "masculine and neuter", "all genders"] }
  ],
  medium: [
    { q: "Ich brauche ___ Stift. (ein)", a: ["einen"] },
    { q: "Wir besuchen ___ Großeltern. (unser)", a: ["unsere"], e: "Plural → unsere." },
    { q: "Er trinkt ___ Kaffee. (der)", a: ["den"] },
    { q: "Es gibt hier ___ Bahnhof. (ein)", a: ["einen"], e: "es gibt always takes the accusative." },
    { q: "Wir gehen durch ___ Park. (der)", a: ["den"], e: "durch + accusative." },
    { q: "Hast du den Schlüssel? – Ja, ich habe ___.", a: ["ihn"], e: "der Schlüssel → ihn." },
    { q: "Besuchst du ___ morgen? (wir)", a: ["uns"] },
    { q: "Ich warte ___ dich. (for)", o: ["auf", "für", "an", "um"], e: "warten auf + accusative. Careful: für is not used with warten." },
    { q: "Die Blumen sind für ___ Mutter. (mein)", a: ["meine"] },
    { order: "Ich kaufe einen Kuchen für meinen Vater.", en: "I'm buying a cake for my father.", alt: ["Für meinen Vater kaufe ich einen Kuchen."] }
  ],
  hard: [
    { q: "___ Hund sieht der Mann. (der)", a: ["Den"], e: "The object can stand in position 1. den shows it is the object." },
    { q: "Kennst du den neuen ___? (Kollege)", a: ["Kollegen"], e: "n-noun: der Kollege → den Kollegen." },
    { q: "Ich frage den ___. (Student)", a: ["Studenten"], e: "n-noun: der Student → den Studenten." },
    { q: "Wir laufen den Fluss ___.", a: ["entlang"], e: "entlang comes after the accusative noun." },
    { q: "Er fährt ___ einen Baum. (against)", a: ["gegen"] },
    { q: "Ich trinke Kaffee ___ ___ Milch. (without / the)", a: ["ohne", "die"] },
    { q: "Which sentence is correct?", o: ["Der Lehrer fragt den Schüler.", "Den Lehrer fragt der Schüler den.", "Der Lehrer fragt der Schüler.", "Den Lehrer fragt den Schüler."], e: "One nominative (subject) and one accusative (object). (Den Lehrer fragt der Schüler. would also be correct, but means the pupil asks the teacher.)" },
    { q: "Wer hat ___ Brief geschrieben? – Herr Müller. Kennst du ___? (der / er)", a: ["den", "ihn"] },
    { order: "Den Kaffee trinke ich ohne Zucker.", en: "I drink the coffee without sugar.", alt: ["Ich trinke den Kaffee ohne Zucker."] },
    { order: "Wir sitzen um den Tisch und spielen Karten.", en: "We sit around the table and play cards." }
  ],
  game: {
    type: "speed", title: "Accusative Blitz", time: 9,
    instr: "Choose the correct accusative form. Fast!",
    items: [
      ["Ich sehe ___ Hund.", "den", "der", "dem"],
      ["Er kauft ___ Lampe.", "eine", "einen", "ein"],
      ["Wir haben ___ Auto.", "ein", "einen", "eine"],
      ["Sie liebt ___ (er).", "ihn", "ihm", "er"],
      ["Das ist für ___ (du).", "dich", "dir", "du"],
      ["Ich brauche ___ Stuhl.", "einen", "ein", "eine"],
      ["Wir gehen durch ___ Park.", "den", "dem", "der"],
      ["Er hat ___ Zeit.", "keine", "keinen", "kein"],
      ["Besuchst du ___ (wir)?", "uns", "wir", "euch"],
      ["Ich trinke ___ Kaffee.", "einen", "ein", "eine"],
      ["Es gibt ___ Bahnhof.", "einen", "ein", "der"],
      ["Ich frage den ___ (Junge).", "Jungen", "Junge", "Junges"]
    ]
  }
},

/* ================================================================ */
{
  id: "plural", level: "A1", icon: "👥",
  title: "Plural of Nouns",
  summary: "Five plural patterns – and the tendencies that help you guess the right one.",
  rules: `
<h3>The five plural patterns</h3>
<p>German has several plural endings. The article in the plural is always <b>die</b> (nominative/accusative). Learn every noun with its plural: <i>der Tisch, -e</i> means <i>die Tische</i>.</p>
<table>
<tr><th>Pattern</th><th>Dictionary</th><th>Typical for</th><th>Examples</th></tr>
<tr><td>-e (often with umlaut)</td><td>-e / ¨-e</td><td>many masculine and one-syllable nouns</td><td>der Tisch → die Tisch<b>e</b>, der Stuhl → die St<b>ü</b>hl<b>e</b>, die Stadt → die St<b>ä</b>dt<b>e</b></td></tr>
<tr><td>-(e)n</td><td>-n / -en</td><td>most feminine nouns (but: die Stadt → die Städte, die Hand → die Hände); n-nouns</td><td>die Lampe → die Lampe<b>n</b>, die Frau → die Frau<b>en</b>, die Zeitung → die Zeitung<b>en</b></td></tr>
<tr><td>-er (with umlaut if possible)</td><td>¨-er</td><td>many neuter one-syllable nouns</td><td>das Kind → die Kind<b>er</b>, das Buch → die B<b>ü</b>ch<b>er</b>, das Haus → die H<b>ä</b>us<b>er</b></td></tr>
<tr><td>no ending (sometimes umlaut)</td><td>- / ¨-</td><td>masculine/neuter in -er, -el, -en, -chen, -lein</td><td>der Lehrer → die Lehrer, das Zimmer → die Zimmer, der Vater → die V<b>ä</b>ter, das Mädchen → die Mädchen</td></tr>
<tr><td>-s</td><td>-s</td><td>words from English/French, abbreviations, many words ending in a vowel other than -e (but: das Thema → die Themen)</td><td>das Auto → die Auto<b>s</b>, das Handy → die Handy<b>s</b>, das Hotel → die Hotel<b>s</b>, der Opa → die Opa<b>s</b></td></tr>
</table>
<h3>Helpful tendencies</h3>
<ul>
<li>Feminine nouns ending in <b>-e, -ung, -heit, -keit, -schaft, -ion, -tät</b> → <b>-(e)n</b>: die Wohnungen, die Freiheiten, die Nationen.</li>
<li>Feminine nouns ending in <b>-in</b> → <b>-nen</b>: die Lehrerin → die Lehrerin<b>nen</b>.</li>
<li>Nouns ending in <b>-chen, -lein</b>, and masculine/neuter in <b>-er, -el, -en</b> → <b>no ending</b>: die Brötchen, die Messer, die Schlüssel, die Wagen.</li>
<li>Many one-syllable masculine nouns → <b>-e</b>, often with umlaut: der Zug → die Züge, der Baum → die Bäume, der Arzt → die Ärzte. (But: der Tag → die Tage, der Hund → die Hunde, no umlaut.)</li>
<li><b>-um</b> words → <b>-en</b>: das Museum → die Museen, das Zentrum → die Zentren, das Datum → die Daten.</li>
</ul>
<h3>Plural in the dative: + n</h3>
<p>In the dative plural, the noun gets an extra <b>-n</b> (unless it already ends in -n or -s):</p>
<p class="formula">die Kinder → mit den Kinder<b>n</b> · die Freunde → mit meinen Freunde<b>n</b> · but: mit den Frauen, mit den Autos</p>
<h3>Nouns that are usually singular or usually plural</h3>
<table>
<tr><th>Only singular (uncountable)</th><th>Only plural</th></tr>
<tr><td>die Milch, das Obst, das Gemüse, das Geld, die Butter, das Fleisch, der Zucker</td><td>die Eltern, die Geschwister, die Leute, die Ferien, die Kosten</td></tr>
</table>
<div class="tip warn">Two plurals, two meanings: <i>die Bank → die Bänke</i> (benches) / <i>die Banken</i> (banks, money). <i>das Wort → die Wörter</i> (single words) / <i>die Worte</i> (words of a speech).</div>
`,
  examples: [
    ["Ich habe zwei Brüder und drei Schwestern.", "I have two brothers and three sisters.", "der Bruder → die Brüder · die Schwester → die Schwestern"],
    ["Die Kinder spielen im Garten.", "The children are playing in the garden."],
    ["In der Stadt gibt es viele Hotels.", "There are many hotels in the city."],
    ["Die Äpfel kosten zwei Euro.", "The apples cost two euros.", "der Apfel → die Äpfel"],
    ["Wir brauchen noch vier Stühle.", "We still need four chairs."],
    ["Die Lehrerinnen sind sehr freundlich.", "The (female) teachers are very friendly.", "-in → -innen"],
    ["Ich kaufe sechs Brötchen.", "I'm buying six bread rolls.", "-chen: no ending"],
    ["Meine Eltern wohnen in Bremen.", "My parents live in Bremen.", "Eltern: only plural"],
    ["Ich spiele oft mit den Kinder<b>n</b>.", "I often play with the children.", "dative plural + n"],
    ["Wie viele Zimmer hat die Wohnung?", "How many rooms does the flat have?"],
    ["Die Museen sind montags geschlossen.", "The museums are closed on Mondays.", "-um → -en"]
  ],
  easy: [
    { q: "das Kind → die ___", o: ["Kinder", "Kinde", "Kinds", "Kindern"] },
    { q: "die Lampe → die ___", o: ["Lampen", "Lampes", "Lämpe", "Lampe"] },
    { q: "das Auto → die ___", o: ["Autos", "Auten", "Autoen", "Auto"] },
    { q: "der Lehrer → die ___", o: ["Lehrer", "Lehrers", "Lehreren", "Lehrern"], e: "Masculine nouns in -er usually have no plural ending: der Lehrer → die Lehrer." },
    { q: "What is the plural article (nominative)?", o: ["die", "der", "den", "das"] },
    { q: "Ich habe zwei ___. (die Katze)", a: ["Katzen"] },
    { q: "Wir haben drei ___. (das Kind)", a: ["Kinder"] },
    { q: "Ich kaufe zwei ___. (das Handy)", a: ["Handys"] }
  ],
  medium: [
    { q: "der Stuhl → die ___", a: ["Stühle"], e: "-e with umlaut." },
    { q: "das Buch → die ___", a: ["Bücher"], e: "¨-er." },
    { q: "die Zeitung → die ___", a: ["Zeitungen"] },
    { q: "die Freundin → die ___", a: ["Freundinnen"], e: "-in → -innen." },
    { q: "das Brötchen → die ___", a: ["Brötchen"], e: "-chen: no ending." },
    { q: "der Apfel → die ___", a: ["Äpfel"], e: "No ending, but umlaut." },
    { q: "das Haus → die ___", o: ["Häuser", "Hause", "Häuse", "Hausen"] },
    { q: "Which word has NO plural form in normal use?", o: ["die Milch", "die Tasse", "der Tisch", "das Glas"], e: "Milch is uncountable. (Gläser, Tassen, Tische are fine.)" },
    { order: "Die Kinder spielen mit den Hunden im Park.", en: "The children are playing with the dogs in the park." }
  ],
  hard: [
    { q: "das Museum → die ___", a: ["Museen"], e: "-um → -en: Museen." },
    { q: "der Arzt → die ___", a: ["Ärzte"] },
    { q: "die Stadt → die ___", a: ["Städte"] },
    { q: "der Zug → die ___", a: ["Züge"] },
    { q: "Ich spiele mit den ___. (die Kinder – dative)", a: ["Kindern"], e: "Dative plural: + n." },
    { q: "Er hilft seinen ___. (die Freunde – dative)", a: ["Freunden"] },
    { q: "Which plural is WRONG?", o: ["die Tagen", "die Hunde", "die Bäume", "die Zimmer"], e: "der Tag → die Tage." },
    { q: "Sie sitzen auf den ___ im Park. (die Bank = bench)", o: ["Bänken", "Banken", "Banks", "Bänke"], e: "die Bank (bench) → die Bänke, dative plural + n → auf den Bänken. (die Banken = financial banks)" },
    { q: "Only plural: Meine ___ wohnen in Spanien. (parents)", a: ["Eltern"] },
    { order: "In unserer Straße gibt es zwei Bäckereien und viele Cafés.", en: "In our street there are two bakeries and many cafés." }
  ],
  game: {
    type: "sort", title: "Plural Patterns",
    instr: "Sort the singular nouns by the way they form the plural.",
    buckets: ["-e / ¨-e", "-(e)n", "¨-er", "– / ¨", "-s"],
    items: [["der Tisch", "-e / ¨-e"], ["der Stuhl", "-e / ¨-e"], ["der Hund", "-e / ¨-e"], ["die Lampe", "-(e)n"], ["die Frau", "-(e)n"],
            ["die Zeitung", "-(e)n"], ["das Kind", "¨-er"], ["das Buch", "¨-er"], ["das Haus", "¨-er"], ["der Lehrer", "– / ¨"],
            ["das Mädchen", "– / ¨"], ["der Vater", "– / ¨"], ["das Auto", "-s"], ["das Handy", "-s"], ["das Hotel", "-s"]]
  }
},

/* ================================================================ */
{
  id: "possessive", level: "A1", icon: "🔑",
  title: "Possessive Articles",
  summary: "mein, dein, sein, ihr, unser, euer, Ihr – who owns it, and which ending it needs.",
  rules: `
<h3>Who is the owner?</h3>
<table>
<tr><th>Person</th><th>Possessive</th><th>Example</th></tr>
<tr><td>ich</td><td>mein</td><td>mein Vater (my father)</td></tr>
<tr><td>du</td><td>dein</td><td>dein Handy (your phone)</td></tr>
<tr><td>er / es</td><td>sein</td><td>sein Auto (his / its car)</td></tr>
<tr><td>sie (she)</td><td>ihr</td><td>ihr Bruder (her brother)</td></tr>
<tr><td>wir</td><td>unser</td><td>unser Haus (our house)</td></tr>
<tr><td>ihr</td><td>euer</td><td>euer Lehrer (your teacher, pl.)</td></tr>
<tr><td>sie (they)</td><td>ihr</td><td>ihr Garten (their garden)</td></tr>
<tr><td>Sie (polite)</td><td>Ihr</td><td>Ihr Pass (your passport, polite – capital I)</td></tr>
</table>
<div class="tip">The <b>stem</b> depends on the <b>owner</b> (Peter → sein, Anna → ihr). The <b>ending</b> depends on the <b>thing owned</b> and its case: <i>Anna und <b>ihr</b> Bruder</i> – <i>Peter und <b>seine</b> Schwester</i>.</div>
<h3>Endings: like ein / kein</h3>
<table>
<tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
<tr><td>Nominative</td><td>mein</td><td>mein<b>e</b></td><td>mein</td><td>mein<b>e</b></td></tr>
<tr class="hl"><td>Accusative</td><td>mein<b>en</b></td><td>mein<b>e</b></td><td>mein</td><td>mein<b>e</b></td></tr>
<tr><td>Dative</td><td>mein<b>em</b></td><td>mein<b>er</b></td><td>mein<b>em</b></td><td>mein<b>en</b> (+n)</td></tr>
</table>
<h3>The same table with other owners</h3>
<table>
<tr><th>Nominative</th><th>Masc.: der Vater</th><th>Fem.: die Mutter</th><th>Neut.: das Kind</th><th>Plural: die Eltern</th></tr>
<tr><td>du</td><td>dein Vater</td><td>deine Mutter</td><td>dein Kind</td><td>deine Eltern</td></tr>
<tr><td>er</td><td>sein Vater</td><td>seine Mutter</td><td>sein Kind</td><td>seine Eltern</td></tr>
<tr><td>sie</td><td>ihr Vater</td><td>ihre Mutter</td><td>ihr Kind</td><td>ihre Eltern</td></tr>
<tr><td>wir</td><td>unser Vater</td><td>unsere Mutter</td><td>unser Kind</td><td>unsere Eltern</td></tr>
<tr><td>ihr</td><td>euer Vater</td><td><b>eure</b> Mutter</td><td>euer Kind</td><td><b>eure</b> Eltern</td></tr>
</table>
<div class="tip warn"><b>euer</b> loses its second <b>e</b> when an ending is added: <i>eu<s>e</s>re</i> → <b>eure</b> Mutter, <b>euren</b> Sohn. <i>unser</i> keeps it: unsere, unseren.</div>
<h3>Possessives standing alone</h3>
<p>Without a noun, the possessive shows the gender with a strong ending: <i>Ist das dein Stift? – Ja, das ist <b>meiner</b>.</i> (der Stift) · <i>Das ist nicht mein Auto, <b>meins</b> ist blau.</i> (das Auto) · <i>Ist das deine Tasche? – Nein, <b>meine</b> ist rot.</i></p>
<h3>Ownership with names</h3>
<p>Names get an <b>-s</b> without apostrophe: <i><b>Peters</b> Auto, <b>Annas</b> Wohnung</i>. Names ending in -s, -ß, -x or -z only get an apostrophe: <i>Hans' Auto</i>. In spoken German people often say <i>das Auto <b>von</b> Peter</i>.</p>
`,
  examples: [
    ["Das ist <b>mein</b> Bruder und das ist <b>meine</b> Schwester.", "This is my brother and this is my sister."],
    ["Wie heißt <b>dein</b> Hund?", "What's your dog called?"],
    ["Peter sucht <b>seinen</b> Schlüssel.", "Peter is looking for his key.", "owner Peter → sein · der Schlüssel, Akk. → -en"],
    ["Anna besucht <b>ihre</b> Eltern.", "Anna is visiting her parents.", "owner Anna → ihr"],
    ["<b>Unser</b> Haus hat einen Garten.", "Our house has a garden."],
    ["Wo ist <b>eure</b> Wohnung?", "Where is your (pl.) flat?", "euer + e → eure"],
    ["Ist das <b>Ihr</b> Koffer, Herr Weber?", "Is that your suitcase, Mr Weber?", "polite Ihr with capital I"],
    ["Die Kinder spielen mit <b>ihrem</b> Ball.", "The children are playing with their ball.", "dative"],
    ["Ist das dein Stift? – Ja, das ist <b>meiner</b>.", "Is that your pen? – Yes, it's mine."],
    ["<b>Lisas</b> Fahrrad ist neu.", "Lisa's bike is new.", "no apostrophe!"]
  ],
  easy: [
    { q: "(ich) Das ist ___ Auto.", o: ["mein", "meine", "meinen"], e: "das Auto, nominative → mein." },
    { q: "(du) Ist das ___ Tasche?", o: ["deine", "dein", "deinen"], e: "die Tasche → deine." },
    { q: "(er) ___ Vater ist Arzt.", o: ["Sein", "Ihr", "Seine"] },
    { q: "(sie, she) ___ Mutter heißt Maria.", o: ["Ihre", "Seine", "Ihr"] },
    { q: "(wir) ___ Haus ist groß.", o: ["Unser", "Unsere", "Euer"] },
    { q: "(Sie, polite) Wie ist ___ Name?", o: ["Ihr", "ihr", "Ihre", "Sein"], e: "Polite form: Ihr with a capital I." },
    { q: "(ich) Das sind ___ Kinder.", a: ["meine"], e: "Plural → meine." },
    { q: "(du) Wo ist ___ Bruder?", a: ["dein"] }
  ],
  medium: [
    { q: "(ich) Ich suche ___ Schlüssel.", a: ["meinen"], e: "der Schlüssel, accusative → meinen." },
    { q: "(ihr) Wo ist ___ Lehrerin?", a: ["eure"], e: "euer + e → eure." },
    { q: "Peter besucht ___ Oma.", a: ["seine"], e: "Owner Peter → sein; die Oma → seine." },
    { q: "Lisa ruft ___ Freund an.", a: ["ihren"], e: "Owner Lisa → ihr; der Freund, accusative → ihren." },
    { q: "(wir) Wir besuchen ___ Großeltern.", a: ["unsere"] },
    { q: "(sie, they) Die Kinder lieben ___ Hund.", a: ["ihren"] },
    { q: "(du) Hast du ___ Pass?", o: ["deinen", "dein", "deine", "deinem"], e: "der Pass, accusative → deinen." },
    { q: "Ist das dein Stift? – Ja, das ist ___.", o: ["meiner", "mein", "meinen", "meins"], e: "der Stift standing alone → meiner." },
    { order: "Anna und ihr Bruder wohnen in Hamburg.", en: "Anna and her brother live in Hamburg." }
  ],
  hard: [
    { q: "(ihr) Habt ihr ___ Hausaufgaben gemacht?", a: ["eure"] },
    { q: "(ihr) Wann besucht ihr ___ Sohn?", a: ["euren"], e: "euer + en → euren." },
    { q: "(er) Er fährt mit ___ Auto zur Arbeit. (dative)", a: ["seinem"], e: "mit + dative; das Auto → seinem." },
    { q: "(sie, she) Sie wohnt bei ___ Tante. (dative)", a: ["ihrer"] },
    { q: "Das ist nicht mein Auto. ___ ist blau.", a: ["Meins"], e: "das Auto standing alone → meins (meines)." },
    { q: "Ist das deine Jacke? – Nein, ___ ist schwarz.", a: ["meine"] },
    { q: "Which is correct?", o: ["Das ist Peters Fahrrad.", "Das ist Peter's Fahrrad.", "Das ist Peter Fahrrad.", "Das ist der Peters Fahrrad."], e: "German genitive -s with names has no apostrophe." },
    { q: "Herr Braun, ist das ___ Brille?", o: ["Ihre", "ihre", "seine", "deine"], e: "Speaking to Herr Braun politely → Ihre (capital I)." },
    { q: "Die Kinder spielen mit ___ Freunden. (sie, they – dative plural)", a: ["ihren"] },
    { order: "Maria hilft ihrem Vater im Garten.", en: "Maria is helping her father in the garden." }
  ],
  game: {
    type: "match", title: "Who owns it?",
    instr: "Match the owner with the correct phrase.",
    left: "Owner", right: "Possessive",
    pairs: [["ich + der Hund", "mein Hund"], ["du + die Katze", "deine Katze"], ["er + das Auto", "sein Auto"],
            ["sie (she) + der Bruder", "ihr Bruder"], ["wir + die Eltern", "unsere Eltern"], ["ihr + die Wohnung", "eure Wohnung"],
            ["Sie (polite) + der Pass", "Ihr Pass"], ["ich + den Schlüssel (Akk.)", "meinen Schlüssel"]]
  }
},

/* ================================================================ */
{
  id: "modal", level: "A1", icon: "💪",
  title: "Modal Verbs",
  summary: "können, müssen, wollen, dürfen, sollen, mögen / möchten – with the infinitive at the end.",
  rules: `
<h3>Meaning</h3>
<table>
<tr><th>Modal verb</th><th>Meaning</th><th>Example</th></tr>
<tr><td>können</td><td>can, be able to; possibility</td><td>Ich <b>kann</b> schwimmen.</td></tr>
<tr><td>müssen</td><td>must, have to (necessity)</td><td>Ich <b>muss</b> arbeiten.</td></tr>
<tr><td>wollen</td><td>want to (strong wish, plan)</td><td>Er <b>will</b> Arzt werden.</td></tr>
<tr><td>dürfen</td><td>may, be allowed to</td><td>Hier <b>darf</b> man nicht rauchen.</td></tr>
<tr><td>sollen</td><td>should, be supposed to (someone else wants it)</td><td>Der Arzt sagt, ich <b>soll</b> mehr schlafen.</td></tr>
<tr><td>mögen</td><td>like (mostly with a noun)</td><td>Ich <b>mag</b> Schokolade.</td></tr>
<tr><td>möchten</td><td>would like to (polite wish)</td><td>Ich <b>möchte</b> einen Kaffee.</td></tr>
</table>
<h3>Conjugation: ich and er/sie/es have no ending</h3>
<table>
<tr><th></th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th><th>sollen</th><th>mögen</th><th>möchten</th></tr>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>mag</td><td>möchte</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>darfst</td><td>sollst</td><td>magst</td><td>möchtest</td></tr>
<tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>mag</td><td>möchte</td></tr>
<tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td><td>mögen</td><td>möchten</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>dürft</td><td>sollt</td><td>mögt</td><td>möchtet</td></tr>
<tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td><td>mögen</td><td>möchten</td></tr>
</table>
<h3>Word order: the sentence bracket</h3>
<p>The modal verb is conjugated in <b>position 2</b>, the main verb goes to the <b>end in the infinitive</b>:</p>
<table>
<tr><th>Pos. 1</th><th>Modal (pos. 2)</th><th>Middle</th><th>Infinitive (end)</th></tr>
<tr><td>Ich</td><td><b>kann</b></td><td>sehr gut</td><td><b>kochen</b>.</td></tr>
<tr><td>Morgen</td><td><b>muss</b></td><td>ich früh</td><td><b>aufstehen</b>.</td></tr>
<tr><td>–</td><td><b>Darf</b></td><td>ich hier</td><td><b>parken</b>?</td></tr>
<tr><td>Was</td><td><b>möchten</b></td><td>Sie</td><td><b>trinken</b>?</td></tr>
</table>
<h3>Watch out: tricky meanings</h3>
<table>
<tr><th>German</th><th>English</th><th>Note</th></tr>
<tr><td>Du <b>musst nicht</b> kommen.</td><td>You <b>don't have to</b> come.</td><td>not: you mustn't!</td></tr>
<tr><td>Du <b>darfst nicht</b> rauchen.</td><td>You <b>mustn't</b> smoke.</td><td>prohibition</td></tr>
<tr><td>Ich <b>will</b> nach Hause.</td><td>I <b>want</b> to go home.</td><td>not: I will (= ich werde)</td></tr>
<tr><td>Ich <b>möchte</b> nach Hause gehen.</td><td>I'd like to go home.</td><td>more polite than will</td></tr>
<tr><td>Ich <b>kann</b> Deutsch.</td><td>I can speak German.</td><td>können + language, without infinitive</td></tr>
</table>
<div class="tip">The main verb may be left out when the meaning is clear: <i>Ich muss nach Hause. · Ich möchte ein Eis. · Kannst du Englisch?</i></div>
<div class="tip">Polite requests: <i><b>Können</b> Sie mir helfen?</i> → even more polite: <i><b>Könnten</b> Sie mir bitte helfen?</i> (Konjunktiv II, level B1).</div>
`,
  examples: [
    ["Ich <b>kann</b> leider nicht <b>kommen</b>.", "Unfortunately I can't come."],
    ["Du <b>musst</b> jetzt <b>gehen</b>.", "You have to go now."],
    ["Wir <b>wollen</b> im Sommer nach Spanien <b>fahren</b>.", "We want to go to Spain in summer."],
    ["Hier <b>darf</b> man nicht <b>parken</b>.", "You're not allowed to park here."],
    ["Der Arzt sagt, ich <b>soll</b> weniger Kaffee <b>trinken</b>.", "The doctor says I should drink less coffee."],
    ["<b>Möchten</b> Sie etwas <b>trinken</b>? – Ja, ein Wasser, bitte.", "Would you like something to drink? – Yes, a water, please."],
    ["Ich <b>mag</b> keine Tomaten.", "I don't like tomatoes."],
    ["<b>Kannst</b> du mir bitte <b>helfen</b>?", "Can you help me, please?"],
    ["Morgen <b>muss</b> ich früh <b>aufstehen</b>.", "Tomorrow I have to get up early."],
    ["Am Sonntag <b>musst</b> du nicht arbeiten.", "On Sunday you don't have to work.", "müssen + nicht = not necessary"],
    ["<b>Darf</b> ich das Fenster <b>öffnen</b>?", "May I open the window?"],
    ["Meine Tochter <b>kann</b> schon drei Sprachen.", "My daughter already speaks three languages."]
  ],
  easy: [
    { q: "Ich ___ gut schwimmen. (können)", o: ["kann", "könne", "kannst", "können"] },
    { q: "Du ___ jetzt nach Hause gehen. (müssen)", o: ["musst", "muss", "müsst", "müssen"] },
    { q: "Er ___ einen Kaffee. (möchten)", o: ["möchte", "möchtet", "möchtest", "mag"] },
    { q: "Wir ___ heute ins Kino gehen. (wollen)", a: ["wollen"] },
    { q: "Ich ___ Schokolade. (mögen)", a: ["mag"] },
    { q: "Ich kann heute nicht ___. (kommen)", o: ["kommen", "komme", "kommt", "gekommen"], e: "After a modal verb: infinitive at the end." },
    { q: "Which modal verb means “to be allowed to”?", o: ["dürfen", "müssen", "sollen", "wollen"] },
    { order: "Ich kann sehr gut kochen.", en: "I can cook very well." }
  ],
  medium: [
    { q: "Hier ___ man nicht rauchen. (dürfen)", a: ["darf"] },
    { q: "___ du mir helfen? (können)", a: ["Kannst"] },
    { q: "Ihr ___ leise sein! (müssen)", a: ["müsst"] },
    { q: "Der Arzt sagt, ich ___ mehr Sport machen. (sollen)", a: ["soll"], e: "sollen = someone else (the doctor) wants it." },
    { q: "Sie (she) ___ später Ärztin werden. (wollen)", a: ["will"] },
    { q: "___ ich das Fenster öffnen? (dürfen)", a: ["Darf"] },
    { q: "Was ___ ihr essen? (möchten)", a: ["möchtet"] },
    { order: "Morgen muss ich früh aufstehen.", en: "Tomorrow I have to get up early.", alt: ["Ich muss morgen früh aufstehen."] },
    { order: "Möchten Sie etwas trinken?", en: "Would you like something to drink?" }
  ],
  hard: [
    { q: "„Du musst nicht kommen“ means:", o: ["You don't have to come.", "You mustn't come.", "You can't come.", "You won't come."], e: "müssen + nicht = no necessity. Prohibition = nicht dürfen." },
    { q: "„You mustn't park here.“ = Hier ___ man nicht parken.", a: ["darf"], e: "Prohibition: nicht dürfen." },
    { q: "„I want to go home.“ = Ich ___ nach Hause.", o: ["will", "werde", "soll", "darf"], e: "wollen = want. (ich werde = I will.)" },
    { q: "Meine Mutter sagt, du ___ dein Zimmer aufräumen. (sollen)", a: ["sollst"] },
    { q: "___ ihr am Samstag kommen? (können)", a: ["Könnt"] },
    { q: "Er ___ keinen Fisch. (mögen)", a: ["mag"] },
    { q: "Which sentence is correct?", o: ["Wir wollen morgen nach Berlin fahren.", "Wir wollen fahren morgen nach Berlin.", "Wir morgen wollen nach Berlin fahren.", "Wir wollen morgen fahren nach Berlin."], e: "Modal in position 2, infinitive at the end." },
    { q: "Polite request: ___ Sie mir bitte das Salz geben?", o: ["Könnten", "Müssen", "Wollen", "Sollen"], e: "Könnten (Konjunktiv II) is the most polite form." },
    { order: "Am Sonntag musst du nicht arbeiten.", en: "On Sunday you don't have to work.", alt: ["Du musst am Sonntag nicht arbeiten."] },
    { order: "Kannst du mir bitte beim Umzug helfen?", en: "Can you please help me with the move?" }
  ],
  game: {
    type: "match", title: "What does it mean?",
    instr: "Match the German sentence with its English meaning.",
    left: "Deutsch", right: "English",
    pairs: [["Ich kann schwimmen.", "I can swim."], ["Ich muss arbeiten.", "I have to work."], ["Ich will schlafen.", "I want to sleep."],
            ["Ich darf hier parken.", "I'm allowed to park here."], ["Ich soll anrufen.", "I'm supposed to call."], ["Ich möchte ein Eis.", "I'd like an ice cream."],
            ["Du musst nicht kommen.", "You don't have to come."], ["Du darfst nicht rauchen.", "You mustn't smoke."]]
  }
},

/* ================================================================ */
{
  id: "separable", level: "A1", icon: "✂️",
  title: "Separable Verbs",
  summary: "aufstehen, einkaufen, anrufen: the prefix jumps to the end of the sentence.",
  rules: `
<h3>The prefix goes to the end</h3>
<p>Many verbs have a <b>prefix</b> that separates in main clauses in the present tense, the simple past and the imperative. The prefix goes to the <b>end of the clause</b>; it is <b>stressed</b> when you speak: <i><b>AUF</b>stehen, <b>EIN</b>kaufen</i>.</p>
<table>
<tr><th>Infinitive</th><th>Meaning</th><th>Main clause</th></tr>
<tr><td>aufstehen</td><td>get up</td><td>Ich <b>stehe</b> um 7 Uhr <b>auf</b>.</td></tr>
<tr><td>einkaufen</td><td>go shopping</td><td>Wir <b>kaufen</b> am Samstag <b>ein</b>.</td></tr>
<tr><td>anrufen</td><td>call (phone)</td><td><b>Rufst</b> du mich morgen <b>an</b>?</td></tr>
<tr><td>fernsehen</td><td>watch TV</td><td>Er <b>sieht</b> jeden Abend <b>fern</b>.</td></tr>
<tr><td>mitkommen</td><td>come along</td><td><b>Kommst</b> du <b>mit</b>?</td></tr>
<tr><td>anfangen</td><td>begin</td><td>Der Kurs <b>fängt</b> um 9 Uhr <b>an</b>.</td></tr>
<tr><td>abfahren</td><td>depart</td><td>Der Zug <b>fährt</b> um 10 Uhr <b>ab</b>.</td></tr>
<tr><td>zumachen / aufmachen</td><td>close / open</td><td><b>Mach</b> bitte das Fenster <b>zu</b>!</td></tr>
</table>
<h3>Common separable prefixes</h3>
<table>
<tr><th>Prefix</th><th>Typical idea (not always)</th><th>Verbs</th></tr>
<tr><td>ab-</td><td>away, off</td><td>abfahren, abholen, abwaschen</td></tr>
<tr><td>an-</td><td>on, at</td><td>anrufen, anfangen, ankommen, anziehen</td></tr>
<tr><td>auf-</td><td>up, open</td><td>aufstehen, aufmachen, aufräumen, aufhören</td></tr>
<tr><td>aus-</td><td>out</td><td>aussteigen, ausgehen, ausziehen, aussehen</td></tr>
<tr><td>ein-</td><td>in</td><td>einkaufen, einsteigen, einladen, einschlafen</td></tr>
<tr><td>mit-</td><td>with, along</td><td>mitkommen, mitbringen, mitnehmen, mitmachen</td></tr>
<tr><td>vor-</td><td>before, forward</td><td>vorstellen, vorbereiten, vorhaben</td></tr>
<tr><td>zu-</td><td>to, closed</td><td>zumachen, zuhören, zusehen</td></tr>
<tr><td>zurück-</td><td>back</td><td>zurückkommen, zurückrufen, zurückgeben</td></tr>
<tr><td>fern-, los-, weg-, statt-</td><td>various</td><td>fernsehen, losgehen, weggehen, stattfinden</td></tr>
</table>
<p class="small">The idea of a prefix helps, but it is not a rule: <i>aufhören</i> (stop) and <i>vorhaben</i> (plan) have little to do with „up“ or „before“. Learn each verb with its meaning.</p>
<h3>Inseparable prefixes – they never separate</h3>
<p><b>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</b> stay attached and are not stressed: <i>Ich <b>be</b>suche dich. Ich <b>ver</b>stehe das. Das Konzert <b>ge</b>fällt mir. Ich <b>er</b>zähle eine Geschichte.</i></p>
<p>A few prefixes can be either, with different meanings: <b>durch-, über-, um-, unter-, wieder-</b>. <i>Er <b>zieht</b> nächste Woche <b>um</b>.</i> (moves house) – <i>Der Bus <b>umfährt</b> die Baustelle.</i> (drives around). Check the dictionary.</p>
<h3>When the verb stays together</h3>
<table>
<tr><th>Situation</th><th>Example</th></tr>
<tr><td>after a modal verb (infinitive)</td><td>Ich muss morgen früh <b>aufstehen</b>.</td></tr>
<tr><td>in a subordinate clause (verb at the end)</td><td>…, weil ich morgen früh <b>aufstehe</b>.</td></tr>
<tr><td>Perfekt: <b>-ge-</b> between prefix and verb</td><td>Ich habe dich <b>angerufen</b>. · Ich bin um 7 <b>aufgestanden</b>.</td></tr>
<tr><td>zu-infinitive: <b>zu</b> in the middle</td><td>Ich habe keine Lust, <b>aufzustehen</b>. (B1)</td></tr>
</table>
<div class="tip warn">Stem changes happen in the verb part: <i>an<b>fangen</b> → er <b>fängt</b> an; fern<b>sehen</b> → du <b>siehst</b> fern; mit<b>nehmen</b> → er <b>nimmt</b> mit</i>.</div>
`,
  examples: [
    ["Ich <b>stehe</b> jeden Tag um sechs Uhr <b>auf</b>.", "I get up at six o'clock every day."],
    ["Am Samstag <b>kaufen</b> wir im Supermarkt <b>ein</b>.", "On Saturday we do the shopping at the supermarket."],
    ["<b>Rufst</b> du mich heute Abend <b>an</b>?", "Will you call me tonight?"],
    ["Der Zug <b>kommt</b> um 14:30 Uhr in Berlin <b>an</b>.", "The train arrives in Berlin at 2:30 pm."],
    ["<b>Kommst</b> du mit ins Kino?", "Are you coming to the cinema with us?"],
    ["Wann <b>fängt</b> der Film <b>an</b>?", "When does the film start?"],
    ["Ich <b>lade</b> dich zu meiner Party <b>ein</b>.", "I'm inviting you to my party."],
    ["Ich <b>verstehe</b> die Frage nicht.", "I don't understand the question.", "ver- never separates"],
    ["Ich muss heute mein Zimmer <b>aufräumen</b>.", "I have to tidy my room today.", "with modal: together at the end"],
    ["Ich habe dich gestern <b>angerufen</b>.", "I called you yesterday.", "Perfekt: an-ge-rufen"],
    ["<b>Mach</b> bitte das Licht <b>aus</b>!", "Please switch off the light!"],
    ["Das Konzert <b>findet</b> im Park <b>statt</b>.", "The concert takes place in the park."]
  ],
  easy: [
    { q: "Ich stehe um 7 Uhr ___. (aufstehen)", o: ["auf", "an", "ein", "aus"] },
    { q: "Wir kaufen heute ___. (einkaufen)", o: ["ein", "an", "auf", "mit"] },
    { q: "Ich ___ dich morgen an. (anrufen)", o: ["rufe", "anrufe", "rufen", "ruft"] },
    { q: "Er ___ jeden Abend fern. (fernsehen)", a: ["sieht"] },
    { q: "Kommst du ___? (mitkommen)", a: ["mit"] },
    { q: "Which verb is separable?", o: ["aufstehen", "besuchen", "verstehen", "erzählen"], e: "be-, ver-, er- are inseparable." },
    { q: "Der Film ___ um 8 Uhr an. (anfangen)", a: ["fängt"] },
    { order: "Ich stehe jeden Tag früh auf.", en: "I get up early every day.", alt: ["Jeden Tag stehe ich früh auf."] }
  ],
  medium: [
    { q: "Der Zug ___ um 10 Uhr ___. (abfahren)", a: ["fährt", "ab"] },
    { q: "Wir ___ dich zur Party ___. (einladen)", a: ["laden", "ein"] },
    { q: "Ich muss morgen früh ___. (aufstehen)", a: ["aufstehen"], e: "After a modal verb the verb stays together." },
    { q: "___ bitte das Fenster ___! (zumachen, du)", a: ["Mach", "zu"] },
    { q: "Wann ___ du in Berlin ___? (ankommen)", a: ["kommst", "an"] },
    { q: "Ich ___ meine Oma. (besuchen)", a: ["besuche"], e: "be- is inseparable." },
    { q: "Er ___ sein Handy ___. (mitnehmen)", a: ["nimmt", "mit"], e: "nehmen: e → i → er nimmt mit." },
    { order: "Der Unterricht fängt um neun Uhr an.", en: "The lesson starts at nine o'clock.", alt: ["Um neun Uhr fängt der Unterricht an."] },
    { order: "Rufst du mich heute Abend an?", en: "Will you call me tonight?" }
  ],
  hard: [
    { q: "Perfekt: Ich habe dich gestern ___. (anrufen)", a: ["angerufen"], e: "Prefix + ge + participle: an-ge-rufen." },
    { q: "Perfekt: Wir sind um 6 Uhr ___. (aufstehen)", a: ["aufgestanden"] },
    { q: "Ich weiß nicht, wann der Zug ___. (ankommen)", a: ["ankommt"], e: "Subordinate clause: the verb stays together at the end." },
    { q: "Das Konzert ___ im Park ___. (stattfinden)", a: ["findet", "statt"] },
    { q: "Ich ___ die Geschichte nicht. (verstehen)", a: ["verstehe"] },
    { q: "Which sentence is correct?", o: ["Ich räume heute mein Zimmer auf.", "Ich aufräume heute mein Zimmer.", "Ich räume auf heute mein Zimmer.", "Ich räume heute auf mein Zimmer."] },
    { q: "Was ___ du heute Abend ___? (vorhaben)", a: ["hast", "vor"] },
    { q: "Wie ___ er ___? – Sehr müde. (aussehen)", a: ["sieht", "aus"] },
    { order: "Am Wochenende räume ich meine Wohnung auf.", en: "At the weekend I tidy my flat.", alt: ["Ich räume am Wochenende meine Wohnung auf."] },
    { order: "Kannst du bitte das Licht ausmachen?", en: "Can you please switch off the light?" }
  ],
  game: {
    type: "builder", title: "Split the Verb",
    instr: "Build the sentence. The prefix goes to the end!",
    sentences: [
      { de: "Ich stehe um sieben Uhr auf.", en: "I get up at seven o'clock.", alt: ["Um sieben Uhr stehe ich auf."] },
      { de: "Wir kaufen am Samstag ein.", en: "We go shopping on Saturday.", alt: ["Am Samstag kaufen wir ein."] },
      { de: "Rufst du mich morgen an?", en: "Will you call me tomorrow?" },
      { de: "Der Film fängt um acht Uhr an.", en: "The film starts at eight.", alt: ["Um acht Uhr fängt der Film an."] },
      { de: "Kommst du mit ins Kino?", en: "Are you coming to the cinema?" },
      { de: "Er sieht jeden Abend fern.", en: "He watches TV every evening.", alt: ["Jeden Abend sieht er fern."] },
      { de: "Der Zug fährt pünktlich ab.", en: "The train departs on time." }
    ]
  }
},

/* ================================================================ */
{
  id: "imperative", level: "A1", icon: "📣",
  title: "Imperative (Commands & Requests)",
  summary: "Komm! Kommt! Kommen Sie! – giving instructions, tips and polite requests.",
  rules: `
<h3>Three forms</h3>
<table>
<tr><th>Who?</th><th>How to build it</th><th>kommen</th><th>machen</th><th>warten</th></tr>
<tr><td><b>du</b></td><td>du-form without <i>du</i> and without the ending <i>-(e)st</i> (after s, ß, z only drop <i>-t</i>: du liest → Lies!)</td><td>Komm!</td><td>Mach!</td><td>Warte!</td></tr>
<tr><td><b>ihr</b></td><td>ihr-form without <i>ihr</i></td><td>Kommt!</td><td>Macht!</td><td>Wartet!</td></tr>
<tr><td><b>Sie</b></td><td>verb first + <i>Sie</i></td><td>Kommen Sie!</td><td>Machen Sie!</td><td>Warten Sie!</td></tr>
<tr><td><b>wir</b> (let's)</td><td>verb first + <i>wir</i></td><td>Kommen wir!</td><td>Machen wir!</td><td>Warten wir!</td></tr>
</table>
<h3>The du-form in detail</h3>
<table>
<tr><th>Rule</th><th>du-form</th><th>Imperative</th></tr>
<tr><td>normal</td><td>du trinkst</td><td><b>Trink!</b> (Trinke! also exists but sounds formal or old-fashioned)</td></tr>
<tr><td>stem ends in -t, -d, -ig, consonant + n</td><td>du wartest, du öffnest</td><td><b>Warte!</b> <b>Öffne!</b> (with -e)</td></tr>
<tr><td>e → i / ie changes stay</td><td>du gibst, du nimmst, du liest</td><td><b>Gib!</b> <b>Nimm!</b> <b>Lies!</b></td></tr>
<tr><td>a → ä changes are dropped</td><td>du fährst, du schläfst</td><td><b>Fahr!</b> <b>Schlaf!</b> (no umlaut)</td></tr>
<tr><td>separable verbs: prefix at the end</td><td>du stehst auf</td><td><b>Steh auf!</b></td></tr>
</table>
<h3>sein – the irregular one</h3>
<table>
<tr><th>du</th><th>ihr</th><th>Sie</th></tr>
<tr><td><b>Sei</b> ruhig!</td><td><b>Seid</b> leise!</td><td><b>Seien</b> Sie bitte pünktlich!</td></tr>
</table>
<h3>Making it friendly</h3>
<p>Commands can sound rude. Add <b>bitte</b>, <b>mal</b> or <b>doch</b> to make them softer:</p>
<table>
<tr><th>Word</th><th>Effect</th><th>Example</th></tr>
<tr><td>bitte</td><td>polite</td><td>Setzen Sie sich <b>bitte</b>!</td></tr>
<tr><td>mal</td><td>casual, “just”</td><td>Komm <b>mal</b> her! · Schau <b>mal</b>!</td></tr>
<tr><td>doch</td><td>encouraging, “why don't you”</td><td>Nimm <b>doch</b> noch ein Stück Kuchen!</td></tr>
<tr><td>doch mal</td><td>friendly suggestion</td><td>Ruf <b>doch mal</b> an!</td></tr>
</table>
<div class="tip">For even more politeness use a question: <i>Können Sie bitte das Fenster schließen?</i> or <i>Würden Sie bitte …?</i></div>
<p>In instructions (recipes, signs) the infinitive is often used: <i>Bitte nicht rauchen! · Zwiebeln klein schneiden.</i></p>
`,
  examples: [
    ["<b>Komm</b> bitte her!", "Please come here!"],
    ["<b>Warte</b> mal! Ich komme mit.", "Wait! I'm coming too."],
    ["<b>Nimm</b> doch noch ein Stück Kuchen!", "Why don't you have another piece of cake!", "nehmen → nimm"],
    ["<b>Fahr</b> nicht so schnell!", "Don't drive so fast!", "fahren: no umlaut in the imperative"],
    ["<b>Lies</b> den Text laut!", "Read the text aloud!", "lesen → lies"],
    ["<b>Steh</b> endlich <b>auf</b>!", "Get up at last!"],
    ["Kinder, <b>seid</b> bitte leise!", "Children, please be quiet!"],
    ["<b>Macht</b> eure Hausaufgaben!", "Do your homework! (to several people)"],
    ["<b>Nehmen Sie</b> bitte Platz.", "Please take a seat."],
    ["<b>Seien Sie</b> bitte pünktlich.", "Please be on time."],
    ["<b>Gehen wir</b> ins Kino!", "Let's go to the cinema!"],
    ["Bitte nicht <b>rauchen</b>!", "Please don't smoke!", "infinitive on signs"]
  ],
  easy: [
    { q: "(du, kommen) ___ bitte!", o: ["Komm", "Kommst", "Kommt", "Kommen"] },
    { q: "(ihr, kommen) ___ bitte!", o: ["Kommt", "Komm", "Kommst", "Kommen Sie"] },
    { q: "(Sie, kommen) ___ bitte!", o: ["Kommen Sie", "Kommt", "Komm", "Sie kommen"] },
    { q: "(du, trinken) ___ Wasser!", a: ["Trink"] },
    { q: "(du, machen) ___ das Fenster zu!", a: ["Mach"] },
    { q: "(Sie, warten) ___ ___ bitte hier!", a: ["Warten", "Sie"] },
    { q: "Which word makes a command more polite?", o: ["bitte", "nicht", "sofort", "jetzt"] },
    { q: "(ihr, sein) Kinder, ___ leise!", o: ["seid", "sei", "seien", "sind"] }
  ],
  medium: [
    { q: "(du, warten) ___ mal!", a: ["Warte"], e: "Stem ends in -t → add -e." },
    { q: "(du, nehmen) ___ doch noch ein Stück!", a: ["Nimm"], e: "e → i stays: nimm." },
    { q: "(du, fahren) ___ nicht so schnell!", a: ["Fahr"], e: "a → ä is dropped: fahr." },
    { q: "(du, lesen) ___ den Satz vor!", a: ["Lies"] },
    { q: "(du, sein) ___ nicht so laut!", a: ["Sei"] },
    { q: "(du, aufstehen) ___ jetzt ___!", a: ["Steh", "auf"] },
    { q: "(Sie, sein) ___ ___ bitte pünktlich!", a: ["Seien", "Sie"] },
    { q: "Let's go! = ___ ___!", a: ["Gehen", "wir"] },
    { order: "Nehmen Sie bitte Platz.", en: "Please take a seat." }
  ],
  hard: [
    { q: "(du, geben) ___ mir bitte das Salz!", a: ["Gib"] },
    { q: "(du, öffnen) ___ bitte die Tür!", a: ["Öffne"], e: "Consonant + n → -e: öffne." },
    { q: "(ihr, anrufen) ___ uns morgen ___!", a: ["Ruft", "an"] },
    { q: "(du, schlafen) ___ gut!", a: ["Schlaf"] },
    { q: "(du, helfen) ___ mir bitte!", a: ["Hilf"] },
    { q: "Which imperative is WRONG?", o: ["Fähr langsam!", "Gib her!", "Lies mal!", "Warte kurz!"], e: "The du-imperative drops the umlaut: Fahr langsam!" },
    { q: "Which form is the friendliest suggestion?", o: ["Ruf doch mal an!", "Ruf an!", "Ruf sofort an!", "Anrufen!"], e: "doch mal makes it a friendly suggestion." },
    { q: "(du, sich setzen) ___ ___ doch!", a: ["Setz", "dich"], e: "Reflexive pronoun after the verb: Setz dich!" },
    { order: "Ruf mich bitte heute Abend an!", en: "Please call me tonight!" },
    { order: "Seid bitte leise, das Baby schläft!", en: "Please be quiet, the baby is sleeping!" }
  ],
  game: {
    type: "match", title: "Imperative Match",
    instr: "Match the infinitive + person with the correct command.",
    left: "Verb + person", right: "Command",
    pairs: [["kommen – du", "Komm!"], ["kommen – ihr", "Kommt!"], ["kommen – Sie", "Kommen Sie!"], ["nehmen – du", "Nimm!"],
            ["fahren – du", "Fahr!"], ["sein – du", "Sei!"], ["sein – ihr", "Seid!"], ["warten – du", "Warte!"], ["aufstehen – du", "Steh auf!"]]
  }
},

/* ================================================================ */
{
  id: "zeit", level: "A1", icon: "🕒",
  title: "Numbers, Time & Dates",
  summary: "Numbers, prices, clock times, days, months and dates – essential for everyday conversations and listening.",
  rules: `
<h3>Numbers</h3>
<table>
<tr><th>0–12</th><th>13–19</th><th>Tens</th><th>Bigger</th></tr>
<tr><td>null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf</td>
<td>dreizehn, vierzehn, fünfzehn, <b>sechzehn</b>, <b>siebzehn</b>, achtzehn, neunzehn</td>
<td>zwanzig, <b>dreißig</b>, vierzig, fünfzig, <b>sechzig</b>, <b>siebzig</b>, achtzig, neunzig</td>
<td>hundert, tausend, eine Million</td></tr>
</table>
<div class="tip"><b>The ones come before the tens</b>, joined with <i>und</i>: 21 = <b>einund</b>zwanzig, 47 = <b>siebenund</b>vierzig, 98 = <b>achtund</b>neunzig. Bigger numbers are written as one word: 365 = dreihundertfünfundsechzig, 2025 = zweitausendfünfundzwanzig.</div>
<p>On the phone people often say <b>zwo</b> instead of <i>zwei</i> (so it is not confused with <i>drei</i>).</p>

<h3>Prices</h3>
<table>
<tr><th>Written</th><th>Spoken</th></tr>
<tr><td>2,50 €</td><td>zwei Euro fünfzig</td></tr>
<tr><td>19,95 €</td><td>neunzehn Euro fünfundneunzig</td></tr>
<tr><td>0,80 €</td><td>achtzig Cent</td></tr>
<tr><td>1.200 €</td><td>tausendzweihundert Euro</td></tr>
</table>
<p class="small">German uses a <b>comma</b> for decimals and a <b>point</b> for thousands – the opposite of English.</p>

<h3>Clock times</h3>
<table>
<tr><th>Time</th><th>Official (24 h)</th><th>Informal (12 h)</th></tr>
<tr><td>8:00</td><td>acht Uhr</td><td>acht (Uhr)</td></tr>
<tr><td>8:05</td><td>acht Uhr fünf</td><td>fünf nach acht</td></tr>
<tr><td>8:15</td><td>acht Uhr fünfzehn</td><td>Viertel nach acht</td></tr>
<tr><td>8:20</td><td>acht Uhr zwanzig</td><td>zwanzig nach acht</td></tr>
<tr><td>8:25</td><td>acht Uhr fünfundzwanzig</td><td>fünf vor halb neun</td></tr>
<tr class="hl"><td>8:30</td><td>acht Uhr dreißig</td><td><b>halb neun</b> (half way to nine!)</td></tr>
<tr><td>8:35</td><td>acht Uhr fünfunddreißig</td><td>fünf nach halb neun</td></tr>
<tr><td>8:45</td><td>acht Uhr fünfundvierzig</td><td>Viertel vor neun</td></tr>
<tr><td>8:50</td><td>acht Uhr fünfzig</td><td>zehn vor neun</td></tr>
<tr><td>20:10</td><td>zwanzig Uhr zehn</td><td>zehn nach acht (abends)</td></tr>
</table>
<p>Questions: <b>Wie spät ist es? / Wie viel Uhr ist es?</b> – Es ist halb drei. · <b>Wann?</b> / <b>Um wie viel Uhr?</b> – <b>Um</b> acht Uhr.</p>

<h3>Days, parts of the day, months, seasons</h3>
<table>
<tr><th>Days (der)</th><th>Parts of the day</th><th>Months (der)</th><th>Seasons (der)</th></tr>
<tr><td>Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag</td><td>der Morgen, der Vormittag, der Mittag, der Nachmittag, der Abend, die Nacht</td><td>Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember</td><td>Frühling, Sommer, Herbst, Winter</td></tr>
<tr><td><b>am</b> Montag · montags (every Monday)</td><td><b>am</b> Abend · abends · aber: <b>in der</b> Nacht</td><td><b>im</b> Mai</td><td><b>im</b> Sommer</td></tr>
</table>
<h3>Dates: ordinal numbers</h3>
<table>
<tr><th>Rule</th><th>Examples</th></tr>
<tr><td>1–19: number + <b>-te</b></td><td>der zwei<b>te</b>, der vier<b>te</b>, der neunzehn<b>te</b> – special forms: der <b>erste</b>, der <b>dritte</b>, der <b>siebte</b>, der <b>achte</b> (one t)</td></tr>
<tr><td>from 20: number + <b>-ste</b></td><td>der zwanzig<b>ste</b>, der einunddreißig<b>ste</b></td></tr>
<tr><td>Which date is it? (nominative)</td><td>Heute ist <b>der dritte</b> Mai. (3.5.)</td></tr>
<tr><td>When? <b>am</b> + ordinal <b>-ten / -sten</b></td><td>Ich habe <b>am</b> zwölf<b>ten</b> März Geburtstag. · <b>am</b> ersten Januar</td></tr>
<tr><td>Years</td><td>1998 = neunzehnhundertachtundneunzig · 2024 = zweitausendvierundzwanzig · <i>im Jahr 2024</i> or just <i>2024</i> (not *in 2024: that is an English pattern, not standard German)</td></tr>
</table>
`,
  examples: [
    ["Das kostet <b>neunzehn Euro neunundneunzig</b>.", "That costs 19.99 euros."],
    ["Meine Telefonnummer ist null-eins-sieben-zwo …", "My phone number is 0172…", "zwo = zwei on the phone"],
    ["Wie spät ist es? – Es ist <b>halb vier</b>.", "What time is it? – It's half past three (3:30)."],
    ["Der Zug fährt um <b>vierzehn Uhr zwanzig</b> ab.", "The train leaves at 14:20."],
    ["Wir treffen uns um <b>Viertel nach sieben</b>.", "We're meeting at quarter past seven."],
    ["<b>Am</b> Wochenende schlafe ich lange.", "At the weekend I sleep late."],
    ["<b>Im</b> Juli fahren wir nach Italien.", "In July we're going to Italy."],
    ["<b>Montags</b> habe ich Deutschkurs.", "On Mondays I have a German course."],
    ["Heute ist <b>der erste</b> April.", "Today is the first of April."],
    ["Ich habe <b>am zwanzigsten</b> Oktober Geburtstag.", "My birthday is on the 20th of October."],
    ["Er ist <b>1990</b> geboren.", "He was born in 1990.", "no 'in' before years"],
    ["Wir haben 365 Tage im Jahr: <b>dreihundertfünfundsechzig</b>.", "We have 365 days in a year."]
  ],
  easy: [
    { q: "47 =", o: ["siebenundvierzig", "vierundsiebzig", "vierzigsieben", "siebzigvier"], e: "Ones before tens: sieben-und-vierzig." },
    { q: "16 =", o: ["sechzehn", "sechszehn", "sechsund zehn", "sechzig"], e: "sech-zehn (no s!)." },
    { q: "30 =", o: ["dreißig", "dreizig", "dreizehn", "dreisig"] },
    { q: "Wie spät ist es? (3:30)", o: ["halb vier", "halb drei", "drei Uhr halb", "Viertel nach drei"], e: "halb vier = half way to four = 3:30." },
    { q: "___ Montag habe ich Zeit.", o: ["Am", "Im", "Um"], e: "Days → am." },
    { q: "___ Juli ist es heiß.", o: ["Im", "Am", "Um"], e: "Months → im." },
    { q: "Der Kurs beginnt ___ neun Uhr.", o: ["um", "am", "im"], e: "Clock time → um." },
    { q: "8:15 = Viertel ___ acht", a: ["nach"] }
  ],
  medium: [
    { q: "8:45 = Viertel ___ neun", a: ["vor"] },
    { q: "6:30 = halb ___", a: ["sieben"] },
    { q: "Write 21 in words.", a: ["einundzwanzig"] },
    { q: "Write 99 in words.", a: ["neunundneunzig"] },
    { q: "Heute ist der ___ Mai. (3.)", a: ["dritte"], e: "Irregular: der dritte." },
    { q: "Ich habe am ___ Juni Geburtstag. (1.)", a: ["ersten"], e: "am + -ten: am ersten." },
    { q: "2,50 € is said:", o: ["zwei Euro fünfzig", "zwei Komma fünfzig Euro", "zweifünfzig Cent", "zwei und fünfzig Euro"] },
    { q: "4:25 = fünf vor halb ___", a: ["fünf"] },
    { q: "___ Abend sehe ich fern. / ___ der Nacht schlafe ich.", a: ["Am", "In"], e: "am Abend, but in der Nacht." },
    { order: "Wir treffen uns am Samstag um halb acht.", en: "We're meeting on Saturday at half past seven.", alt: ["Am Samstag treffen wir uns um halb acht."] }
  ],
  hard: [
    { q: "Write 365 in words.", a: ["dreihundertfünfundsechzig"] },
    { q: "Write 1.250 in words.", a: [["tausendzweihundertfünfzig", "eintausendzweihundertfünfzig"]] },
    { q: "Ich bin am ___ Dezember geboren. (7.)", a: ["siebten"], e: "Irregular: siebte → am siebten." },
    { q: "Heute ist der ___ Februar. (28.)", a: ["achtundzwanzigste"], e: "From 20: -ste." },
    { q: "Er ist ___ geboren. (1985 – which preposition?)", o: ["– (no preposition): Er ist 1985 geboren.", "in 1985", "am 1985", "im 1985"], e: "Years stand alone, or with im Jahr 1985." },
    { q: "„fünf nach halb zwölf“ =", o: ["11:35", "12:35", "11:25", "12:05"], e: "halb zwölf = 11:30, + 5 = 11:35." },
    { q: "„zwanzig Uhr fünfundvierzig“ =", o: ["20:45", "8:15", "20:15", "19:45"] },
    { q: "Which one is NOT correct German?", o: ["Ich komme am zwei Uhr.", "Ich komme um zwei Uhr.", "Ich komme am Dienstag.", "Ich komme im Mai."], e: "Clock time needs um: um zwei Uhr." },
    { q: "Der Arzt hat ___ von 8 ___ 12 Uhr geöffnet. (every morning)", a: [["vormittags", "morgens"], "bis"] },
    { order: "Mein Geburtstag ist am einunddreißigsten August.", en: "My birthday is on the thirty-first of August." }
  ],
  game: {
    type: "match", title: "Time Match",
    instr: "Match the spoken time with the clock.",
    left: "Gesprochen", right: "Uhr",
    pairs: [["Viertel nach drei", "3:15"], ["halb vier", "3:30"], ["Viertel vor vier", "3:45"], ["fünf vor halb vier", "3:25"],
            ["zehn nach drei", "3:10"], ["fünf nach halb vier", "3:35"], ["zehn vor vier", "3:50"], ["drei Uhr", "3:00"]]
  }
}
);
