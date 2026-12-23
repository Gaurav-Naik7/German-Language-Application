/* =========================================================
   A2 topics – Elementary   (format: see a1.js)
   ========================================================= */
window.TOPICS = window.TOPICS || [];

window.TOPICS.push(
/* ================================================================ */
{
  id: "faelle", level: "A2", icon: "🧭",
  title: "Which Case? Nominativ, Akkusativ, Dativ, Genitiv",
  summary: "The complete guide: how to decide the case of every noun – subject, preposition, verb or possession.",
  rules: `
<h3>The four cases at a glance</h3>
<table>
<tr><th>Case</th><th>Question</th><th>Main job</th><th>Example</th></tr>
<tr><td><b>Nominativ</b></td><td>Wer? Was?</td><td>subject; after sein / werden / bleiben</td><td><b>Der Lehrer</b> erklärt. · Das ist <b>der Lehrer</b>.</td></tr>
<tr><td><b>Akkusativ</b></td><td>Wen? Was?</td><td>direct object; after durch, für, gegen, ohne, um; Wohin?</td><td>Ich frage <b>den Lehrer</b>.</td></tr>
<tr class="hl"><td><b>Dativ</b></td><td>Wem?</td><td>indirect object (receiver); dative verbs; after aus, bei, mit, nach, seit, von, zu; Wo?</td><td>Ich helfe <b>dem Lehrer</b>.</td></tr>
<tr><td><b>Genitiv</b></td><td>Wessen?</td><td>owner / relation between nouns; after wegen, trotz, während …</td><td>das Buch <b>des Lehrers</b></td></tr>
</table>
<h3>All article forms</h3>
<table>
<tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
<tr><td>Nom.</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>Akk.</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>Dat.</td><td><b>dem / einem</b></td><td><b>der / einer</b></td><td><b>dem / einem</b></td><td><b>den / – + n</b></td></tr>
<tr><td>Gen.</td><td><b>des / eines + (e)s</b></td><td><b>der / einer</b></td><td><b>des / eines + (e)s</b></td><td><b>der / –</b></td></tr>
</table>
<p class="small">kein and the possessives (mein, dein …) have the same endings as ein; in the plural: keine / keinen / keiner.</p>
<h3>Personal pronouns in all cases</h3>
<table>
<tr><th>Nom.</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>es</td><td>wir</td><td>ihr</td><td>sie / Sie</td></tr>
<tr><th>Akk.</th><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie / Sie</td></tr>
<tr class="hl"><th>Dat.</th><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>ihm</td><td>uns</td><td>euch</td><td>ihnen / Ihnen</td></tr>
</table>
<h3>The decision path – check in this order</h3>
<table>
<tr><th>Step</th><th>Question</th><th>If yes …</th></tr>
<tr><td>1</td><td>Is the noun the <b>subject</b> (who does it?) or after <b>sein / werden / bleiben</b>?</td><td><b>Nominativ</b></td></tr>
<tr><td>2</td><td>Is there a <b>preposition</b> before it?</td><td>The preposition decides (Akk. / Dat. / two-way / Gen.)</td></tr>
<tr><td>3</td><td>Does the <b>verb</b> take only a dative (helfen, danken, gefallen …)?</td><td><b>Dativ</b></td></tr>
<tr><td>4</td><td>Is it the <b>person who receives</b> with geben, zeigen, schenken …?</td><td><b>Dativ</b> (the thing: Akkusativ)</td></tr>
<tr><td>5</td><td>Is it another <b>object</b> of the verb?</td><td><b>Akkusativ</b></td></tr>
<tr><td>6</td><td>Does it answer <b>whose?</b> after another noun?</td><td><b>Genitiv</b></td></tr>
</table>
<h3>One sentence – four cases</h3>
<p class="formula"><b>Der Vater</b> (Nom.) gibt <b>dem Sohn</b> (Dat.) <b>den Schlüssel</b> (Akk.) <b>des Autos</b> (Gen.).</p>
<div class="tip">Because the article shows the case, German word order is flexible: <i><b>Den</b> Schlüssel gibt <b>der</b> Vater <b>dem</b> Sohn.</i> still means the father gives the key to the son. Always read the article, not just the position!</div>
`,
  examples: [
    ["<b>Der</b> Hund (Nom.) sieht <b>den</b> Ball (Akk.).", "The dog sees the ball."],
    ["<b>Den</b> Ball (Akk.) sieht <b>der</b> Hund (Nom.).", "The dog sees the ball.", "same meaning – the article shows the role"],
    ["Ich (Nom.) gebe <b>meiner</b> Schwester (Dat.) <b>ein</b> Buch (Akk.).", "I give my sister a book."],
    ["Er hilft <b>seinem</b> Vater (Dat.) im Garten.", "He helps his father in the garden.", "helfen → dative"],
    ["Das ist <b>ein</b> guter Freund (Nom.).", "That is a good friend.", "sein → nominative on both sides"],
    ["Wir fahren <b>mit dem</b> Auto (Dat.) <b>durch den</b> Wald (Akk.).", "We drive through the forest by car.", "mit → Dat., durch → Akk."],
    ["Ich gehe <b>in den</b> Garten (Akk.). – Ich bin <b>im</b> Garten (Dat.).", "I go into the garden. – I am in the garden.", "Wohin? / Wo?"],
    ["Das ist das Auto <b>meines</b> Bruders (Gen.).", "That is my brother's car.", "Wessen?"],
    ["<b>Mir</b> (Dat.) ist kalt.", "I'm cold.", "feeling → dative"],
    ["Ich arbeite <b>jeden</b> Tag (Akk.).", "I work every day.", "time without preposition → accusative"],
    ["<b>Wegen des</b> Regens (Gen.) bleiben wir zu Hause.", "Because of the rain we're staying at home."],
    ["Der Pullover gefällt <b>meiner</b> Mutter (Dat.) nicht.", "My mother doesn't like the sweater.", "gefallen → dative person"]
  ],
  easy: [
    { q: "Which case is the subject?", o: ["Nominativ", "Akkusativ", "Dativ", "Genitiv"] },
    { q: "Which question word asks for the dative?", o: ["Wem?", "Wen?", "Wer?", "Wessen?"] },
    { q: "Ich sehe ___ Mann. (der)", o: ["den", "der", "dem", "des"] },
    { q: "Ich helfe ___ Mann. (der)", o: ["dem", "den", "der", "des"] },
    { q: "Ich fahre mit ___ Bus. (der)", o: ["dem", "den", "der", "die"] },
    { q: "Das Geschenk ist für ___ Mutter. (die)", o: ["die", "der", "dem", "den"] },
    { q: "Das ist ___ Lehrer. (der)", o: ["der", "den", "dem", "des"], e: "sein → nominative." },
    { q: "Kannst du ___ helfen? (ich)", a: ["mir"] },
    { q: "Ich liebe ___. (du)", a: ["dich"] },
    { q: "Das Auto ___ Vaters ist neu. (mein – Genitiv)", a: ["meines"] }
  ],
  medium: [
    { q: "Ich gebe ___ Kind ___ Apfel. (das / ein)", a: ["dem", "einen"], e: "Receiver → dative; thing → accusative." },
    { q: "Wir gehen durch ___ Park und sitzen dann in ___ Café. (der / das)", a: ["den", "dem"] },
    { q: "Er wohnt bei ___ Eltern. (sein)", a: ["seinen"], e: "bei + dative plural → seinen (Eltern already ends in -n)." },
    { q: "Ich stelle die Vase auf ___ Tisch. (der)", a: ["den"], e: "Wohin? → accusative." },
    { q: "Die Vase steht auf ___ Tisch. (der)", a: ["dem"], e: "Wo? → dative." },
    { q: "Der Film gefällt ___ nicht. (wir)", a: ["uns"] },
    { q: "Ohne ___ Hilfe schaffe ich das nicht. (dein)", a: ["deine"] },
    { q: "Er wird ___ guter Arzt. (ein)", a: ["ein"], e: "werden → nominative: ein guter Arzt." },
    { q: "Which word is in the DATIVE? „Ich schenke meiner Oma einen Schal.“", o: ["meiner Oma", "Ich", "einen Schal", "schenke"] },
    { order: "Ich zeige meinem Freund die Stadt.", en: "I'm showing my friend the city." }
  ],
  hard: [
    { q: "___ Hund beißt ___ Briefträger. (the dog bites the postman: der / der)", a: ["Der", "den"] },
    { q: "___ Briefträger beißt ___ Hund. (the dog bites the postman – object first: der / der)", a: ["Den", "der"], e: "The article shows the roles, even when the object comes first." },
    { q: "Ich danke ___ für ___ Einladung. (Sie / die)", a: ["Ihnen", "die"] },
    { q: "Während ___ Unterrichts ist das Handy aus. (der)", a: ["des"] },
    { q: "Nach ___ Arbeit fahre ich zu ___ Freundin. (die / mein)", a: ["der", "meiner"] },
    { q: "Das Kleid steht ___ Schwester sehr gut. (mein)", a: ["meiner"], e: "stehen (= to suit) takes the dative: die Schwester → meiner Schwester." },
    { q: "Seit ___ Woche lernt er mit ___ Kindern. (ein / sein)", a: ["einer", "seinen"] },
    { q: "Which sentence is correct?", o: ["Ich habe meinem Bruder einen Brief geschrieben.", "Ich habe meinen Bruder einen Brief geschrieben.", "Ich habe meinem Bruder ein Brief geschrieben.", "Ich habe mein Bruder einem Brief geschrieben."] },
    { q: "Es gibt hier ___ gut___ Bäckerei und ___ Supermarkt. (eine / ein)", a: ["eine", "e", "einen"], e: "es gibt + accusative: eine gute Bäckerei, einen Supermarkt." },
    { order: "Gestern hat der Lehrer den Schülern die Ergebnisse gezeigt.", en: "Yesterday the teacher showed the pupils the results." }
  ],
  game: {
    type: "sort", title: "Which case?",
    instr: "Which case is the word in brackets?",
    buckets: ["Nominativ", "Akkusativ", "Dativ", "Genitiv"],
    items: [["(Der Mann) arbeitet.", "Nominativ"], ["Ich sehe (den Mann).", "Akkusativ"], ["Ich helfe (dem Mann).", "Dativ"], ["das Auto (des Mannes)", "Genitiv"],
            ["Das ist (mein Freund).", "Nominativ"], ["für (meinen Freund)", "Akkusativ"], ["mit (meinem Freund)", "Dativ"], ["wegen (des Wetters)", "Genitiv"],
            ["Ich gehe in (den Park).", "Akkusativ"], ["Ich bin in (dem Park).", "Dativ"], ["(Mir) ist kalt.", "Dativ"], ["(jeden Tag)", "Akkusativ"],
            ["Das gefällt (ihm).", "Dativ"], ["Er wird (ein guter Arzt).", "Nominativ"], ["die Farbe (der Blumen)", "Genitiv"], ["ohne (dich)", "Akkusativ"]]
  }
},

/* ================================================================ */
{
  id: "dative", level: "A2", icon: "🎁",
  title: "Dative Case (Dativ)",
  summary: "The indirect object: dem, der, den + n – dative verbs, pronouns and the order of two objects.",
  rules: `
<h3>What is the dative?</h3>
<p>The dative usually marks the <b>receiver</b> or the person who <b>benefits</b>: <i>Ich gebe <u>dem Kind</u> (Dat.) <u>einen Ball</u> (Akk.).</i> – <i>Wem</i> gebe ich den Ball? Dem Kind. The question word is <b>Wem?</b> (to whom?).</p>
<h3>Articles in all three cases</h3>
<table>
<tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
<tr><td>Nominative</td><td>der / ein / mein</td><td>die / eine / meine</td><td>das / ein / mein</td><td>die / – / meine</td></tr>
<tr><td>Accusative</td><td>den / einen / meinen</td><td>die / eine / meine</td><td>das / ein / mein</td><td>die / – / meine</td></tr>
<tr class="hl"><td>Dative</td><td>d<b>em</b> / ein<b>em</b> / mein<b>em</b></td><td>d<b>er</b> / ein<b>er</b> / mein<b>er</b></td><td>d<b>em</b> / ein<b>em</b> / mein<b>em</b></td><td>d<b>en</b> / – / mein<b>en</b> + <b>n</b></td></tr>
</table>
<div class="tip">Memory trick for the dative endings: <b>m – r – m – n</b> (dem, der, dem, den). In the dative plural the noun also gets <b>-n</b>: <i>mit den Kinder<b>n</b>, mit meinen Freunde<b>n</b></i> (but not after -s or -n: <i>mit den Autos, mit den Frauen</i>).</div>
<h3>Personal pronouns</h3>
<table>
<tr><th>Nominative</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>es</td><td>wir</td><td>ihr</td><td>sie / Sie</td></tr>
<tr><th>Accusative</th><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie / Sie</td></tr>
<tr class="hl"><th>Dative</th><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>ihm</td><td>uns</td><td>euch</td><td>ihnen / Ihnen</td></tr>
</table>
<h3>Verbs with a dative object only</h3>
<table>
<tr><th>Verb</th><th>Example</th></tr>
<tr><td>helfen</td><td>Ich helfe <b>dir</b>.</td></tr>
<tr><td>danken</td><td>Wir danken <b>Ihnen</b>.</td></tr>
<tr><td>gefallen (to please)</td><td>Das Kleid gefällt <b>mir</b>. (= I like the dress.)</td></tr>
<tr><td>gehören (to belong)</td><td>Das Buch gehört <b>dem Lehrer</b>.</td></tr>
<tr><td>schmecken</td><td>Schmeckt <b>dir</b> die Suppe?</td></tr>
<tr><td>passen (fit, suit)</td><td>Die Hose passt <b>mir</b> nicht.</td></tr>
<tr><td>antworten</td><td>Bitte antworte <b>mir</b> schnell.</td></tr>
<tr><td>gratulieren</td><td>Ich gratuliere <b>dir</b> zum Geburtstag.</td></tr>
<tr><td>glauben (believe sb.)</td><td>Ich glaube <b>dir</b> nicht.</td></tr>
<tr><td>fehlen (be missing)</td><td>Du fehlst <b>mir</b>. (= I miss you.)</td></tr>
<tr><td>wehtun</td><td>Mein Kopf tut <b>mir</b> weh.</td></tr>
</table>
<p>Expressions with the dative: <i>Mir ist kalt. · Wie geht es <b>dir</b>? – <b>Mir</b> geht es gut. · Es tut <b>mir</b> leid.</i></p>
<h3>Verbs with dative (person) + accusative (thing)</h3>
<p>geben, schenken, zeigen, bringen, schicken, erklären, empfehlen, leihen, kaufen, sagen, erzählen…</p>
<h3>Word order with two objects</h3>
<table>
<tr><th>Situation</th><th>Order</th><th>Example</th></tr>
<tr><td>two nouns</td><td>normally Dative before Accusative</td><td>Ich schenke <b>meiner Mutter</b> <b>einen Schal</b>.</td></tr>
<tr><td>one pronoun</td><td>pronoun first</td><td>Ich schenke <b>ihr</b> einen Schal. · Ich schenke <b>ihn</b> meiner Mutter.</td></tr>
<tr><td>two pronouns</td><td>Accusative before Dative</td><td>Ich schenke <b>ihn</b> <b>ihr</b>.</td></tr>
</table>
<p>Dative prepositions (aus, bei, mit, nach, seit, von, zu…) are covered in the next topic.</p>
`,
  examples: [
    ["Ich gebe <b>dem</b> Kind einen Apfel.", "I give the child an apple."],
    ["Er hilft <b>seiner</b> Mutter im Garten.", "He helps his mother in the garden."],
    ["Das Buch gehört <b>mir</b>.", "The book belongs to me."],
    ["Gefällt <b>dir</b> die Jacke? – Ja, sie gefällt <b>mir</b> sehr.", "Do you like the jacket? – Yes, I like it a lot.", "gefallen: the thing is the subject!"],
    ["Wir schenken <b>unserem</b> Lehrer Blumen.", "We give our teacher flowers."],
    ["Kannst du <b>mir</b> den Weg zeigen?", "Can you show me the way?"],
    ["Es tut <b>mir</b> leid.", "I'm sorry."],
    ["Wie geht es <b>Ihnen</b>? – Danke, gut.", "How are you? – Fine, thanks."],
    ["Der Kuchen schmeckt <b>den</b> Kinder<b>n</b>.", "The children like the cake.", "dative plural + n"],
    ["Ich erkläre <b>es</b> <b>dir</b>.", "I'll explain it to you.", "two pronouns: accusative first"],
    ["Du fehlst <b>mir</b>.", "I miss you.", "literally: you are missing to me"],
    ["Mein Rücken tut <b>mir</b> weh.", "My back hurts."]
  ],
  easy: [
    { q: "Ich helfe ___ Mann. (der)", o: ["dem", "den", "der"] },
    { q: "Das Buch gehört ___ Frau. (die)", o: ["der", "die", "dem"] },
    { q: "Er gibt ___ Kind ein Eis. (das)", o: ["dem", "das", "den"] },
    { q: "Kannst du ___ helfen? (ich)", o: ["mir", "mich", "ich"] },
    { q: "Wie geht es ___? (du)", o: ["dir", "dich", "du"] },
    { q: "Das gefällt ___. (er)", o: ["ihm", "ihn", "er"] },
    { q: "Ich danke ___. (Sie)", a: ["Ihnen"] },
    { q: "Es tut ___ leid. (ich)", a: ["mir"] },
    { q: "Which question word asks for the dative?", o: ["Wem?", "Wen?", "Wer?", "Wessen?"] }
  ],
  medium: [
    { q: "Ich schenke ___ Bruder ein Buch. (mein)", a: ["meinem"] },
    { q: "Sie hilft ___ Freundin. (ihr)", a: ["ihrer"] },
    { q: "Wir danken ___ Lehrerin. (unser)", a: ["unserer"] },
    { q: "Der Kuchen schmeckt ___ ___. (die Kinder)", a: ["den", "Kindern"], e: "Dative plural: den + noun + n." },
    { q: "Schmeckt ___ die Suppe? (ihr – plural you)", a: ["euch"] },
    { q: "Die Jacke passt ___ nicht. (sie – she)", a: ["ihr"] },
    { q: "Ich zeige ___ meine Wohnung. (ihr – they)", a: ["ihnen"] },
    { q: "„I like the dress.“ = Das Kleid ___ mir.", o: ["gefällt", "mag", "liebe", "gefallen"], e: "gefallen: the thing is the subject, the person is in the dative." },
    { order: "Ich schenke meiner Mutter einen Schal.", en: "I'm giving my mother a scarf." },
    { order: "Kannst du mir bitte das Salz geben?", en: "Can you please give me the salt?" }
  ],
  hard: [
    { q: "Ich schenke ___ ___. (den Schal → pronoun, meiner Mutter → pronoun)", a: ["ihn", "ihr"], e: "Two pronouns: accusative before dative." },
    { q: "Er erklärt ___ ___ Aufgabe. (wir / die)", a: ["uns", "die"] },
    { q: "Das Handy gehört ___ ___. (der Student)", a: ["dem", "Studenten"], e: "n-noun: dem Studenten." },
    { q: "Du ___ mir sehr! (fehlen)", a: ["fehlst"], e: "fehlen + dative: Du fehlst mir = I miss you." },
    { q: "Which word order is correct?", o: ["Ich gebe es dir.", "Ich gebe dir es.", "Ich es dir gebe.", "Ich gebe es du."], e: "Two pronouns: accusative (es) before dative (dir)." },
    { q: "Which verb takes ONLY a dative object?", o: ["helfen", "sehen", "kaufen", "besuchen"] },
    { q: "Ich gratuliere ___ ___ Geburtstag! (du / zu dem)", a: ["dir", "zum"] },
    { q: "Mein Kopf tut ___ weh. (ich)", a: ["mir"] },
    { q: "Wem gehört der Schlüssel? – ___ Nachbarn. (unser, plural)", a: ["Unseren"], e: "Dative plural: unseren Nachbarn." },
    { order: "Kannst du ihn mir morgen zurückgeben?", en: "Can you give it back to me tomorrow?" }
  ],
  game: {
    type: "sort", title: "Accusative or Dative?",
    instr: "Is the word in brackets accusative or dative in this sentence?",
    buckets: ["Akkusativ", "Dativ"],
    items: [["Ich sehe (den Mann).", "Akkusativ"], ["Ich helfe (dem Mann).", "Dativ"], ["Das gehört (mir).", "Dativ"], ["Ich liebe (dich).", "Akkusativ"],
            ["Ich gebe (dem Kind) ein Buch.", "Dativ"], ["Ich gebe dem Kind (ein Buch).", "Akkusativ"], ["Er dankt (seiner Oma).", "Dativ"],
            ["Wir besuchen (unsere Oma).", "Akkusativ"], ["Das Kleid gefällt (ihr).", "Dativ"], ["Ich kaufe (einen Tisch).", "Akkusativ"],
            ["Wie geht es (Ihnen)?", "Dativ"], ["Ich brauche (einen Stift).", "Akkusativ"]]
  }
},

/* ================================================================ */
{
  id: "prepositions", level: "A2", icon: "📍",
  title: "Prepositions: Dative, Accusative & Two-way",
  summary: "aus, bei, mit, nach, seit, von, zu – and in, an, auf: Wo? (dative) or Wohin? (accusative)",
  rules: `
<h3>Prepositions that always take the dative</h3>
<table>
<tr><th>Preposition</th><th>Meaning</th><th>Example</th></tr>
<tr><td>aus</td><td>from (origin), out of</td><td>Ich komme <b>aus der</b> Türkei. · Er geht <b>aus dem</b> Haus.</td></tr>
<tr><td>bei</td><td>at (someone's place), near, with (a company)</td><td>Ich wohne <b>bei meinen</b> Eltern. · Sie arbeitet <b>bei</b> Siemens.</td></tr>
<tr><td>mit</td><td>with, by (transport)</td><td>Ich fahre <b>mit dem</b> Bus.</td></tr>
<tr><td>nach</td><td>to (cities, countries without article, home), after</td><td><b>nach</b> Berlin, <b>nach</b> Hause, <b>nach dem</b> Essen</td></tr>
<tr><td>seit</td><td>since, for (until now)</td><td><b>seit einem</b> Jahr</td></tr>
<tr><td>von</td><td>from, of, by</td><td>Das Geschenk ist <b>von meiner</b> Oma.</td></tr>
<tr><td>zu</td><td>to (people, places, events)</td><td>Ich gehe <b>zum</b> Arzt / <b>zur</b> Arbeit / <b>zu</b> Peter.</td></tr>
<tr><td>gegenüber</td><td>opposite</td><td>Die Bank ist <b>gegenüber dem</b> Bahnhof.</td></tr>
<tr><td>ab</td><td>from (time/place onwards)</td><td><b>ab nächster</b> Woche</td></tr>
</table>
<div class="tip">Contractions: <b>zu dem → zum</b>, <b>zu der → zur</b>, <b>bei dem → beim</b>, <b>von dem → vom</b>.</div>
<h3>Prepositions that always take the accusative</h3>
<p><b>durch, für, gegen, ohne, um</b> (+ bis, entlang): <i>für dich, ohne mich, durch den Park, um den See</i>. → see A1 Accusative.</p>

<h3>Two-way prepositions (Wechselpräpositionen)</h3>
<p><b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b> take</p>
<table>
<tr><th>Question</th><th>Meaning</th><th>Case</th><th>Typical verbs</th><th>Example</th></tr>
<tr><td><b>Wo?</b></td><td>location, no movement towards a goal</td><td><b>Dativ</b></td><td>sein, liegen, stehen, sitzen, hängen, wohnen, arbeiten</td><td>Das Buch liegt <b>auf dem</b> Tisch.</td></tr>
<tr class="hl"><td><b>Wohin?</b></td><td>direction, movement to a goal</td><td><b>Akkusativ</b></td><td>legen, stellen, setzen, hängen, gehen, fahren, bringen</td><td>Ich lege das Buch <b>auf den</b> Tisch.</td></tr>
</table>
<table>
<tr><th>Preposition</th><th>Meaning</th><th>Wo? (Dativ)</th><th>Wohin? (Akkusativ)</th></tr>
<tr><td>in</td><td>in, into</td><td>Ich bin <b>im</b> Kino.</td><td>Ich gehe <b>ins</b> Kino.</td></tr>
<tr><td>an</td><td>at, on (vertical), by (water)</td><td>Das Bild hängt <b>an der</b> Wand.</td><td>Ich hänge das Bild <b>an die</b> Wand.</td></tr>
<tr><td>auf</td><td>on (horizontal surface)</td><td>Die Tasse steht <b>auf dem</b> Tisch.</td><td>Ich stelle die Tasse <b>auf den</b> Tisch.</td></tr>
<tr><td>über</td><td>above, over</td><td>Die Lampe hängt <b>über dem</b> Tisch.</td><td>Ich hänge die Lampe <b>über den</b> Tisch.</td></tr>
<tr><td>unter</td><td>under</td><td>Die Katze schläft <b>unter dem</b> Bett.</td><td>Die Katze läuft <b>unter das</b> Bett.</td></tr>
<tr><td>vor</td><td>in front of; ago</td><td>Das Auto steht <b>vor dem</b> Haus.</td><td>Ich fahre das Auto <b>vor das</b> Haus.</td></tr>
<tr><td>hinter</td><td>behind</td><td>Der Garten ist <b>hinter dem</b> Haus.</td><td>Er geht <b>hinter das</b> Haus.</td></tr>
<tr><td>neben</td><td>next to</td><td>Ich sitze <b>neben dir</b>.</td><td>Setz dich <b>neben mich</b>!</td></tr>
<tr><td>zwischen</td><td>between</td><td>Die Apotheke ist <b>zwischen der</b> Bank und <b>dem</b> Café.</td><td>Ich stelle den Stuhl <b>zwischen den</b> Tisch und <b>das</b> Regal.</td></tr>
</table>
<div class="tip">Contractions: <b>in dem → im</b>, <b>in das → ins</b>, <b>an dem → am</b>, <b>an das → ans</b>.</div>
<h3>Position verbs: two pairs to learn</h3>
<table>
<tr><th>Wohin? (action, regular, + Akk.)</th><th>Wo? (result, irregular, + Dat.)</th></tr>
<tr><td>legen – legte – hat gelegt (lay down)</td><td>liegen – lag – hat gelegen (lie)</td></tr>
<tr><td>stellen – stellte – hat gestellt (put upright)</td><td>stehen – stand – hat gestanden (stand)</td></tr>
<tr><td>setzen – setzte – hat gesetzt (sit sb. down)</td><td>sitzen – saß – hat gesessen (sit)</td></tr>
<tr><td>hängen – hängte – hat gehängt (hang up)</td><td>hängen – hing – hat gehangen (hang)</td></tr>
</table>
<h3>Where are you going? – nach, zu, in</h3>
<table>
<tr><th>Destination</th><th>Wohin?</th><th>Wo?</th></tr>
<tr><td>cities, countries without article</td><td><b>nach</b> Wien / Italien</td><td><b>in</b> Wien / Italien</td></tr>
<tr><td>countries with article</td><td><b>in die</b> Schweiz / Türkei / USA</td><td><b>in der</b> Schweiz</td></tr>
<tr><td>people, shops, institutions</td><td><b>zum</b> Arzt / <b>zu</b> Anna</td><td><b>beim</b> Arzt / <b>bei</b> Anna</td></tr>
<tr><td>buildings you enter</td><td><b>ins</b> Kino / <b>in die</b> Schule</td><td><b>im</b> Kino / <b>in der</b> Schule</td></tr>
<tr><td>water, edges</td><td><b>ans</b> Meer / <b>an den</b> See</td><td><b>am</b> Meer / <b>am</b> See</td></tr>
<tr><td>open spaces, events</td><td><b>auf den</b> Markt / <b>auf eine</b> Party</td><td><b>auf dem</b> Markt / <b>auf einer</b> Party</td></tr>
<tr><td>home</td><td><b>nach</b> Hause</td><td><b>zu</b> Hause</td></tr>
</table>
<p class="small">These are the typical patterns. Many places use fixed expressions that you learn one by one: <i>zur Post, zum Bahnhof, zur Bank, in die Stadt</i>.</p>
`,
  examples: [
    ["Ich komme <b>aus der</b> Ukraine und wohne <b>seit einem</b> Jahr in Köln.", "I come from Ukraine and have lived in Cologne for a year."],
    ["Wir fahren <b>mit dem</b> Zug <b>nach</b> München.", "We're going to Munich by train."],
    ["Ich gehe heute <b>zum</b> Arzt.", "I'm going to the doctor's today.", "zu dem → zum"],
    ["Sie ist gerade <b>beim</b> Friseur.", "She's at the hairdresser's at the moment."],
    ["Nach der Arbeit gehe ich <b>nach</b> Hause.", "After work I go home."],
    ["Das Buch liegt <b>auf dem</b> Tisch.", "The book is lying on the table.", "Wo? → Dativ"],
    ["Ich lege das Buch <b>auf den</b> Tisch.", "I put the book on the table.", "Wohin? → Akkusativ"],
    ["Wir gehen heute Abend <b>ins</b> Kino.", "We're going to the cinema tonight."],
    ["Das Bild hängt <b>an der</b> Wand.", "The picture is hanging on the wall."],
    ["Im Sommer fahren wir <b>ans</b> Meer.", "In summer we're going to the seaside."],
    ["Die Apotheke ist <b>zwischen der</b> Post und <b>dem</b> Supermarkt.", "The pharmacy is between the post office and the supermarket."],
    ["Meine Schwester lebt <b>in der</b> Schweiz.", "My sister lives in Switzerland."]
  ],
  easy: [
    { q: "Ich fahre ___ dem Bus.", o: ["mit", "von", "aus"] },
    { q: "Er kommt ___ Spanien.", o: ["aus", "von", "nach"] },
    { q: "Wir fahren ___ Berlin.", o: ["nach", "zu", "in"] },
    { q: "Ich gehe ___ Arzt. (zu + dem)", o: ["zum", "zur", "zu"] },
    { q: "Ich gehe ___ Hause. (home – direction)", o: ["nach", "zu", "bei"] },
    { q: "Ich bin ___ Hause. (at home)", o: ["zu", "nach", "bei"] },
    { q: "Das Buch liegt auf ___ Tisch. (Wo?)", o: ["dem", "den", "der"] },
    { q: "Wir gehen ___ Kino. (in + das)", a: ["ins"] },
    { q: "Sie wohnt ___ ihren Eltern.", a: ["bei"] }
  ],
  medium: [
    { q: "Ich lege das Buch auf ___ Tisch. (Wohin?)", a: ["den"] },
    { q: "Das Bild hängt an ___ Wand.", a: ["der"] },
    { q: "Ich hänge das Bild an ___ Wand.", a: ["die"] },
    { q: "Die Katze schläft unter ___ Bett.", a: ["dem"] },
    { q: "Ich wohne seit ___ Jahr hier. (ein)", a: ["einem"] },
    { q: "Ich gehe ___ Arbeit. (zu + der)", a: ["zur"] },
    { q: "Im Urlaub fahren wir ___ Meer. (an + das)", a: ["ans"] },
    { q: "Meine Tante lebt ___ ___ Schweiz.", a: ["in", "der"], e: "die Schweiz has an article → in der Schweiz." },
    { q: "Ich war gestern ___ Anna. (at Anna's)", o: ["bei", "zu", "mit", "an"] },
    { order: "Nach dem Essen gehen wir in den Park.", en: "After the meal we're going to the park.", alt: ["Wir gehen nach dem Essen in den Park."] }
  ],
  hard: [
    { q: "Ich stelle die Flasche in ___ Kühlschrank. Jetzt steht sie in ___ Kühlschrank.", a: ["den", "dem"] },
    { q: "Setz dich doch neben ___! (ich)", a: ["mich"], e: "Wohin? → accusative." },
    { q: "Er sitzt neben ___. (ich)", a: ["mir"], e: "Wo? → dative." },
    { q: "Wir fliegen ___ ___ USA.", a: ["in", "die"], e: "die USA (plural, with article) → in die USA." },
    { q: "Die Bank ist ___ dem Bahnhof. (opposite)", a: ["gegenüber"] },
    { q: "Gestern hat das Bild noch an der Wand ___. (hängen)", o: ["gehangen", "gehängt", "hängte", "gehingen"], e: "Wo? → intransitive hängen – hing – gehangen." },
    { q: "Wer hat das Bild an die Wand ___? (hängen)", o: ["gehängt", "gehangen", "hing", "hängt"], e: "Wohin? → transitive hängen – hängte – gehängt." },
    { q: "Ich ___ das Glas auf den Tisch. (put upright)", o: ["stelle", "stehe", "lege", "setze"] },
    { q: "___ der Arbeit gehe ich einkaufen; ___ zwei Jahren lerne ich Deutsch.", a: ["Nach", "Seit"] },
    { order: "Am Wochenende fahren wir mit dem Auto an den Bodensee.", en: "At the weekend we're driving to Lake Constance.", alt: ["Wir fahren am Wochenende mit dem Auto an den Bodensee."] }
  ],
  game: {
    type: "sort", title: "Wo? or Wohin?",
    instr: "Is it location (Wo? → Dativ) or direction (Wohin? → Akkusativ)?",
    buckets: ["Wo? (Dativ)", "Wohin? (Akkusativ)"],
    items: [["Ich bin im Kino.", "Wo? (Dativ)"], ["Ich gehe ins Kino.", "Wohin? (Akkusativ)"], ["Das Buch liegt auf dem Tisch.", "Wo? (Dativ)"],
            ["Ich lege das Buch auf den Tisch.", "Wohin? (Akkusativ)"], ["Er hängt das Bild an die Wand.", "Wohin? (Akkusativ)"],
            ["Das Bild hängt an der Wand.", "Wo? (Dativ)"], ["Wir fahren ans Meer.", "Wohin? (Akkusativ)"], ["Wir sind am Meer.", "Wo? (Dativ)"],
            ["Die Katze läuft unter das Bett.", "Wohin? (Akkusativ)"], ["Die Katze schläft unter dem Bett.", "Wo? (Dativ)"],
            ["Ich setze mich neben dich.", "Wohin? (Akkusativ)"], ["Ich sitze neben dir.", "Wo? (Dativ)"]]
  }
},

/* ================================================================ */
{
  id: "perfekt", level: "A2", icon: "⏮️",
  title: "Perfect Tense (Perfekt)",
  summary: "Talking about the past: haben or sein + past participle (ge…t / ge…en).",
  rules: `
<h3>Form: haben / sein + participle at the end</h3>
<p>The Perfekt is the normal past tense in <b>spoken</b> German and in e-mails and messages. The helper verb (<b>haben</b> or <b>sein</b>) is in position 2, the <b>past participle</b> at the end.</p>
<table>
<tr><th>Pos. 1</th><th>haben / sein</th><th>Middle</th><th>Participle</th></tr>
<tr><td>Ich</td><td><b>habe</b></td><td>gestern Pizza</td><td><b>gegessen</b>.</td></tr>
<tr><td>Wir</td><td><b>sind</b></td><td>nach Rom</td><td><b>geflogen</b>.</td></tr>
<tr><td>Was</td><td><b>hast</b></td><td>du am Wochenende</td><td><b>gemacht</b>?</td></tr>
</table>
<h3>Building the past participle</h3>
<table>
<tr><th>Verb type</th><th>Pattern</th><th>Examples</th></tr>
<tr><td>regular (weak)</td><td><b>ge</b>- + stem + <b>-t</b></td><td>machen → <b>ge</b>mach<b>t</b>, kaufen → gekauft, wohnen → gewohnt, arbeiten → gearbeit<b>et</b></td></tr>
<tr><td>irregular (strong)</td><td><b>ge</b>- + (changed) stem + <b>-en</b></td><td>schreiben → <b>ge</b>schrieb<b>en</b>, trinken → getrunken, gehen → gegangen, sehen → gesehen</td></tr>
<tr><td>mixed</td><td><b>ge</b>- + changed stem + <b>-t</b></td><td>bringen → gebracht, denken → gedacht, kennen → gekannt, wissen → gewusst</td></tr>
<tr><td>separable</td><td>prefix + <b>ge</b> + participle</td><td>einkaufen → ein<b>ge</b>kauft, aufstehen → auf<b>ge</b>standen, anrufen → an<b>ge</b>rufen</td></tr>
<tr><td>inseparable (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-)</td><td><b>no ge-</b></td><td>besuchen → besucht, verstehen → verstanden, erzählen → erzählt, bekommen → bekommen</td></tr>
<tr><td>verbs ending in -ieren</td><td><b>no ge-</b>, ending -t</td><td>studieren → studiert, telefonieren → telefoniert, fotografieren → fotografiert</td></tr>
</table>
<h3>haben or sein?</h3>
<p>Most verbs use <b>haben</b>. Use <b>sein</b> for:</p>
<table>
<tr><th>Group</th><th>Examples</th></tr>
<tr><td>movement from A to B (without accusative object)</td><td>gehen, fahren, fliegen, kommen, laufen, reisen, schwimmen, umziehen: Ich <b>bin</b> nach Hause gegangen.</td></tr>
<tr><td>change of state</td><td>aufstehen, einschlafen, aufwachen, werden, sterben, wachsen: Er <b>ist</b> um 6 Uhr aufgestanden.</td></tr>
<tr><td>exceptions</td><td>sein, bleiben, passieren: Ich <b>bin</b> zu Hause geblieben. Was <b>ist</b> passiert?</td></tr>
</table>
<p class="small">Regional difference: in southern Germany, Austria and Switzerland <i>stehen, sitzen, liegen</i> take <b>sein</b> (ich bin gestanden); in the north and in most textbooks they take <b>haben</b>.</p>
<div class="tip warn">With an accusative object, <i>fahren</i> takes <b>haben</b>: <i>Ich <b>bin</b> nach Berlin gefahren.</i> but <i>Ich <b>habe</b> das Auto in die Garage gefahren.</i></div>
<h3>Important irregular participles</h3>
<table>
<tr><th>Infinitive</th><th>Perfekt</th><th>Infinitive</th><th>Perfekt</th></tr>
<tr><td>essen</td><td>hat gegessen</td><td>gehen</td><td><b>ist</b> gegangen</td></tr>
<tr><td>trinken</td><td>hat getrunken</td><td>fahren</td><td><b>ist</b> gefahren</td></tr>
<tr><td>schreiben</td><td>hat geschrieben</td><td>fliegen</td><td><b>ist</b> geflogen</td></tr>
<tr><td>lesen</td><td>hat gelesen</td><td>kommen</td><td><b>ist</b> gekommen</td></tr>
<tr><td>sehen</td><td>hat gesehen</td><td>bleiben</td><td><b>ist</b> geblieben</td></tr>
<tr><td>sprechen</td><td>hat gesprochen</td><td>sein</td><td><b>ist</b> gewesen</td></tr>
<tr><td>nehmen</td><td>hat genommen</td><td>werden</td><td><b>ist</b> geworden</td></tr>
<tr><td>finden</td><td>hat gefunden</td><td>laufen</td><td><b>ist</b> gelaufen</td></tr>
<tr><td>schlafen</td><td>hat geschlafen</td><td>aufstehen</td><td><b>ist</b> aufgestanden</td></tr>
<tr><td>treffen</td><td>hat getroffen</td><td>einschlafen</td><td><b>ist</b> eingeschlafen</td></tr>
<tr><td>helfen</td><td>hat geholfen</td><td>sterben</td><td><b>ist</b> gestorben</td></tr>
<tr><td>vergessen</td><td>hat vergessen</td><td>passieren</td><td><b>ist</b> passiert</td></tr>
</table>
<div class="tip"><b>sein</b> and <b>haben</b> themselves and the modal verbs are usually used in the Präteritum, even in speech: <i>Ich <b>war</b> im Kino. Ich <b>hatte</b> keine Zeit. Ich <b>musste</b> arbeiten.</i></div>
`,
  examples: [
    ["Ich <b>habe</b> gestern lange <b>gearbeitet</b>.", "I worked late yesterday."],
    ["Was <b>hast</b> du am Wochenende <b>gemacht</b>?", "What did you do at the weekend?"],
    ["Wir <b>sind</b> im Sommer nach Portugal <b>geflogen</b>.", "We flew to Portugal in the summer.", "movement → sein"],
    ["Sie <b>hat</b> mir eine lange E-Mail <b>geschrieben</b>.", "She wrote me a long e-mail."],
    ["Ich <b>bin</b> heute um sechs Uhr <b>aufgestanden</b>.", "I got up at six o'clock today.", "change of state → sein"],
    ["<b>Hast</b> du schon <b>eingekauft</b>?", "Have you done the shopping yet?", "ein-ge-kauft"],
    ["Er <b>hat</b> mich gestern <b>besucht</b>.", "He visited me yesterday.", "be- → no ge-"],
    ["Ich <b>habe</b> in Wien Musik <b>studiert</b>.", "I studied music in Vienna.", "-ieren → no ge-"],
    ["Wir <b>sind</b> am Sonntag zu Hause <b>geblieben</b>.", "We stayed at home on Sunday."],
    ["Was <b>ist</b> <b>passiert</b>?", "What happened?"],
    ["Ich <b>habe</b> meinen Schlüssel <b>vergessen</b>.", "I forgot my key."],
    ["Gestern <b>war</b> ich müde, denn ich <b>hatte</b> viel Stress.", "Yesterday I was tired because I had a lot of stress.", "sein/haben: Präteritum"]
  ],
  easy: [
    { q: "Ich habe Fußball ___. (spielen)", o: ["gespielt", "gespielen", "spielt", "gespiel"] },
    { q: "Wir ___ nach Paris gefahren.", o: ["sind", "haben", "hat"] },
    { q: "Er ___ ein Buch gelesen.", o: ["hat", "ist", "habt"] },
    { q: "Ich habe einen Kaffee ___. (trinken)", a: ["getrunken"] },
    { q: "Sie hat Pizza ___. (essen)", a: ["gegessen"] },
    { q: "Wir haben Musik ___. (hören)", a: ["gehört"] },
    { q: "Was hast du ___? (machen)", a: ["gemacht"] },
    { q: "Ich ___ nach Hause gegangen.", o: ["bin", "habe", "ist"] },
    { order: "Ich habe gestern Pizza gegessen.", en: "I ate pizza yesterday.", alt: ["Gestern habe ich Pizza gegessen."] }
  ],
  medium: [
    { q: "Ich ___ um 7 Uhr ___. (aufstehen)", a: ["bin", "aufgestanden"] },
    { q: "Hast du schon ___? (einkaufen)", a: ["eingekauft"] },
    { q: "Er hat mich ___. (besuchen)", a: ["besucht"], e: "be- → no ge-." },
    { q: "Ich habe die Aufgabe nicht ___. (verstehen)", a: ["verstanden"] },
    { q: "Sie hat Medizin ___. (studieren)", a: ["studiert"], e: "-ieren → no ge-." },
    { q: "Wir ___ zu Hause ___. (bleiben)", a: ["sind", "geblieben"] },
    { q: "Er hat seine Mutter ___. (anrufen)", a: ["angerufen"] },
    { q: "Was ___ passiert?", o: ["ist", "hat", "sind"] },
    { q: "Ich habe dir eine Nachricht ___. (schreiben)", a: ["geschrieben"] },
    { order: "Am Wochenende sind wir in die Berge gefahren.", en: "At the weekend we went to the mountains.", alt: ["Wir sind am Wochenende in die Berge gefahren."] }
  ],
  hard: [
    { q: "Ich habe das Geschenk ___. (bekommen)", a: ["bekommen"], e: "be- → no ge-, strong participle: bekommen." },
    { q: "Er hat das Auto in die Garage ___. (fahren)", a: ["gefahren"], e: "Here with haben because of the accusative object (das Auto)." },
    { q: "Ich ___ gestern spät ___. (einschlafen)", a: ["bin", "eingeschlafen"] },
    { q: "Ich habe nicht ___, dass du kommst. (wissen)", a: ["gewusst"], e: "Mixed verb: wissen → gewusst." },
    { q: "Wir haben an dich ___. (denken)", a: ["gedacht"] },
    { q: "Das Kind ist sehr schnell ___. (wachsen)", a: ["gewachsen"] },
    { q: "Ich habe meine Brille ___. (vergessen)", a: ["vergessen"] },
    { q: "Which Perfekt form is WRONG?", o: ["Ich habe nach Berlin geflogen.", "Ich bin nach Berlin geflogen.", "Wir haben viel gelacht.", "Sie ist Ärztin geworden."], e: "Movement → sein: Ich bin nach Berlin geflogen." },
    { q: "Er ___ letztes Jahr nach Hamburg ___. (umziehen)", a: ["ist", "umgezogen"] },
    { order: "Leider habe ich meinen Schlüssel zu Hause vergessen.", en: "Unfortunately I forgot my key at home.", alt: ["Ich habe leider meinen Schlüssel zu Hause vergessen."] }
  ],
  game: {
    type: "sort", title: "haben or sein?",
    instr: "Which helper verb does each verb take in the Perfekt?",
    buckets: ["haben", "sein"],
    items: [["essen", "haben"], ["gehen", "sein"], ["schreiben", "haben"], ["fahren (nach Berlin)", "sein"], ["kaufen", "haben"],
            ["aufstehen", "sein"], ["bleiben", "sein"], ["lesen", "haben"], ["fliegen", "sein"], ["schlafen", "haben"],
            ["werden", "sein"], ["telefonieren", "haben"], ["passieren", "sein"], ["besuchen", "haben"], ["einschlafen", "sein"]]
  }
},

/* ================================================================ */
{
  id: "reflexive", level: "A2", icon: "🪞",
  title: "Reflexive Verbs",
  summary: "sich freuen, sich waschen, sich interessieren für – mich/mir, dich/dir and fixed prepositions.",
  rules: `
<h3>What is a reflexive verb?</h3>
<p>The action goes back to the subject: <i>Ich wasche <b>mich</b>.</i> (I wash myself.) Many German verbs are reflexive where English is not: <i>sich freuen</i> (be happy), <i>sich beeilen</i> (hurry), <i>sich erinnern</i> (remember).</p>
<h3>Reflexive pronouns</h3>
<table>
<tr><th></th><th>ich</th><th>du</th><th>er/sie/es</th><th>wir</th><th>ihr</th><th>sie/Sie</th></tr>
<tr><td>Accusative</td><td>mich</td><td>dich</td><td><b>sich</b></td><td>uns</td><td>euch</td><td><b>sich</b></td></tr>
<tr><td>Dative</td><td>mir</td><td>dir</td><td><b>sich</b></td><td>uns</td><td>euch</td><td><b>sich</b></td></tr>
</table>
<p>Only <b>ich</b> and <b>du</b> have different accusative and dative forms. All third persons use <b>sich</b>.</p>
<h3>Accusative or dative?</h3>
<table>
<tr><th>Rule</th><th>Example</th></tr>
<tr><td>no other object → <b>accusative</b></td><td>Ich wasche <b>mich</b>. · Ich ziehe <b>mich</b> an.</td></tr>
<tr><td>there is another accusative object (often a body part or clothing) → <b>dative</b></td><td>Ich wasche <b>mir</b> die Hände. · Ich ziehe <b>mir</b> eine Jacke an. · Ich putze <b>mir</b> die Zähne.</td></tr>
</table>
<h3>Common reflexive verbs</h3>
<table>
<tr><th>Verb</th><th>Meaning</th><th>Example</th></tr>
<tr><td>sich anziehen / ausziehen / umziehen</td><td>get dressed / undressed / changed</td><td>Ich ziehe mich schnell an.</td></tr>
<tr><td>sich beeilen</td><td>hurry</td><td>Beeil dich!</td></tr>
<tr><td>sich ausruhen / sich erholen</td><td>rest / recover</td><td>Im Urlaub erhole ich mich.</td></tr>
<tr><td>sich setzen / sich hinlegen</td><td>sit down / lie down</td><td>Setzen Sie sich bitte!</td></tr>
<tr><td>sich fühlen</td><td>feel</td><td>Ich fühle mich nicht gut.</td></tr>
<tr><td>sich verlieben (in + Akk.)</td><td>fall in love</td><td>Er hat sich in Maria verliebt.</td></tr>
<tr><td>sich (die Hände) waschen / sich (die Zähne) putzen</td><td>wash / brush</td><td>Wasch dir die Hände!</td></tr>
<tr><td>sich etwas wünschen / sich etwas ansehen / sich etwas vorstellen</td><td>wish for / watch / imagine (dative!)</td><td>Ich wünsche <b>mir</b> ein Fahrrad.</td></tr>
</table>
<h3>Reflexive verbs with a fixed preposition</h3>
<table>
<tr><th>Verb</th><th>Meaning</th><th>Example</th></tr>
<tr><td>sich freuen <b>auf</b> + Akk.</td><td>look forward to (future)</td><td>Ich freue mich <b>auf</b> den Urlaub.</td></tr>
<tr><td>sich freuen <b>über</b> + Akk.</td><td>be happy about (present/past)</td><td>Ich freue mich <b>über</b> das Geschenk.</td></tr>
<tr><td>sich interessieren <b>für</b> + Akk.</td><td>be interested in</td><td>Er interessiert sich <b>für</b> Politik.</td></tr>
<tr><td>sich ärgern <b>über</b> + Akk.</td><td>be annoyed about</td><td>Sie ärgert sich <b>über</b> den Lärm.</td></tr>
<tr><td>sich erinnern <b>an</b> + Akk.</td><td>remember</td><td>Erinnerst du dich <b>an</b> mich?</td></tr>
<tr><td>sich kümmern <b>um</b> + Akk.</td><td>take care of</td><td>Ich kümmere mich <b>um</b> die Kinder.</td></tr>
<tr><td>sich bewerben <b>um</b> / <b>bei</b></td><td>apply for / to</td><td>Ich bewerbe mich <b>um</b> eine Stelle <b>bei</b> BMW.</td></tr>
<tr><td>sich gewöhnen <b>an</b> + Akk.</td><td>get used to</td><td>Ich habe mich <b>an</b> das Wetter gewöhnt.</td></tr>
<tr><td>sich entschuldigen <b>für</b> / <b>bei</b></td><td>apologise for / to</td><td>Ich entschuldige mich <b>bei</b> dir <b>für</b> den Fehler.</td></tr>
<tr><td>sich treffen <b>mit</b> + Dat.</td><td>meet</td><td>Ich treffe mich <b>mit</b> Freunden.</td></tr>
</table>
<h3>Position of the reflexive pronoun</h3>
<p>It usually comes right after the conjugated verb – but after a <b>pronoun subject</b> when there is inversion: <i>Heute ziehe ich <b>mich</b> warm an.</i> · <i>Morgen treffen <b>sich</b> die Kollegen.</i> In subordinate clauses it comes early: <i>…, weil ich <b>mich</b> sehr auf den Urlaub freue.</i></p>
<p>Perfekt: always with <b>haben</b>: <i>Ich <b>habe</b> mich gefreut.</i></p>
`,
  examples: [
    ["Ich <b>freue mich</b> auf das Wochenende.", "I'm looking forward to the weekend."],
    ["Wir <b>haben uns</b> sehr über dein Geschenk <b>gefreut</b>.", "We were very happy about your present."],
    ["<b>Beeil dich</b>, der Bus kommt!", "Hurry up, the bus is coming!"],
    ["Er <b>interessiert sich</b> für Fußball.", "He's interested in football."],
    ["Ich <b>wasche mir</b> die Hände.", "I'm washing my hands.", "another object (die Hände) → dative mir"],
    ["Morgens <b>ziehe</b> ich <b>mich</b> schnell <b>an</b>.", "In the mornings I get dressed quickly."],
    ["<b>Erinnerst</b> du <b>dich</b> an unseren Urlaub in Spanien?", "Do you remember our holiday in Spain?"],
    ["Ich <b>fühle mich</b> heute nicht so gut.", "I don't feel so well today."],
    ["Sie <b>kümmert sich</b> um ihre kranke Mutter.", "She is taking care of her sick mother."],
    ["Ich <b>wünsche mir</b> zum Geburtstag ein Fahrrad.", "I want a bike for my birthday."],
    ["<b>Setzen Sie sich</b> bitte!", "Please sit down!"],
    ["Wir <b>treffen uns</b> um acht vor dem Kino.", "We're meeting at eight in front of the cinema."]
  ],
  easy: [
    { q: "Ich freue ___ auf den Urlaub.", o: ["mich", "mir", "sich"] },
    { q: "Du beeilst ___.", o: ["dich", "dir", "sich"] },
    { q: "Er wäscht ___.", o: ["sich", "ihn", "ihm"] },
    { q: "Wir treffen ___ um acht.", o: ["uns", "sich", "euch"] },
    { q: "Ihr setzt ___.", a: ["euch"] },
    { q: "Sie (they) interessieren ___ für Kunst.", a: ["sich"] },
    { q: "Ich fühle ___ gut.", a: ["mich"] },
    { q: "Setzen Sie ___ bitte!", a: ["sich"] }
  ],
  medium: [
    { q: "Ich wasche ___ die Hände.", a: ["mir"], e: "Another object (die Hände) → dative." },
    { q: "Du putzt ___ die Zähne.", a: ["dir"] },
    { q: "Ich ziehe ___ eine Jacke an.", a: ["mir"] },
    { q: "Ich ziehe ___ an.", a: ["mich"] },
    { q: "Er interessiert sich ___ Musik.", a: ["für"] },
    { q: "Ich freue mich ___ das Geschenk. (I got it yesterday)", a: ["über"] },
    { q: "Ich freue mich ___ die Ferien. (next month)", a: ["auf"] },
    { q: "Erinnerst du dich ___ mich?", a: ["an"] },
    { q: "Ich wünsche ___ ein neues Handy.", o: ["mir", "mich", "sich"], e: "sich etwas wünschen → dative pronoun." },
    { order: "Ich freue mich sehr auf das Wochenende.", en: "I'm really looking forward to the weekend." }
  ],
  hard: [
    { q: "Sie kümmert sich ___ ihre Großmutter.", a: ["um"] },
    { q: "Er ärgert sich ___ das schlechte Wetter.", a: ["über"] },
    { q: "Ich habe mich ___ das Leben in Deutschland gewöhnt.", a: ["an"] },
    { q: "Ich bewerbe mich ___ eine Stelle ___ Siemens.", a: ["um", "bei"] },
    { q: "Perfekt: Wir ___ uns sehr ___. (freuen)", a: ["haben", "gefreut"] },
    { q: "Heute ziehe ich ___ warm an, denn es ist kalt.", a: ["mich"] },
    { q: "Kannst du ___ das vorstellen? (du)", a: ["dir"], e: "sich etwas vorstellen → dative." },
    { q: "Which sentence is correct?", o: ["Morgen treffen sich die Kollegen.", "Morgen sich treffen die Kollegen.", "Morgen treffen die Kollegen sich sich.", "Morgen die Kollegen treffen sich."] },
    { q: "Ich entschuldige mich ___ dir ___ die Verspätung.", a: ["bei", "für"] },
    { order: "Ich weiß nicht, ob er sich an mich erinnert.", en: "I don't know if he remembers me." }
  ],
  game: {
    type: "match", title: "Verb + Preposition",
    instr: "Match each reflexive verb with its preposition.",
    left: "Verb", right: "Preposition",
    pairs: [["sich freuen (future)", "auf"], ["sich interessieren", "für"], ["sich erinnern", "an"], ["sich kümmern", "um"],
            ["sich ärgern", "über"], ["sich treffen", "mit"], ["sich bewerben (Firma)", "bei"]]
  }
},

/* ================================================================ */
{
  id: "comparison", level: "A2", icon: "📊",
  title: "Comparison of Adjectives",
  summary: "groß – größer – am größten: comparing with als and so … wie, and irregular forms.",
  rules: `
<h3>Three forms</h3>
<table>
<tr><th>Positive</th><th>Comparative (+er)</th><th>Superlative (am …sten)</th></tr>
<tr><td>klein</td><td>klein<b>er</b></td><td>am klein<b>sten</b></td></tr>
<tr><td>schnell</td><td>schnell<b>er</b></td><td>am schnell<b>sten</b></td></tr>
<tr><td>schön</td><td>schön<b>er</b></td><td>am schön<b>sten</b></td></tr>
<tr><td>interessant</td><td>interessant<b>er</b></td><td>am interessant<b>esten</b></td></tr>
</table>
<h3>Special forms</h3>
<table>
<tr><th>Rule</th><th>Examples</th></tr>
<tr><td>Short adjectives with a, o, u often get an <b>umlaut</b></td><td>alt – <b>ä</b>lter – am <b>ä</b>ltesten · groß – gr<b>ö</b>ßer – am gr<b>ö</b>ßten · jung – j<b>ü</b>nger – am j<b>ü</b>ngsten · warm, kalt, lang, kurz, arm, stark, oft</td></tr>
<tr><td>-d, -t, -s, -ß, -sch, -z → superlative usually with <b>-esten</b></td><td>alt – am ält<b>esten</b>, heiß – am heiß<b>esten</b>, kurz – am kürz<b>esten</b>, hübsch – am hübsch<b>esten</b> (but: groß – am größten, spannend – am spannendsten)</td></tr>
<tr><td>-el, -er: the e often drops in the comparative</td><td>teuer – teu<b>r</b>er, dunkel – dunk<b>l</b>er</td></tr>
</table>
<h3>Irregular forms – learn by heart</h3>
<table>
<tr><th>Positive</th><th>Comparative</th><th>Superlative</th></tr>
<tr><td>gut</td><td><b>besser</b></td><td>am <b>besten</b></td></tr>
<tr><td>viel</td><td><b>mehr</b></td><td>am <b>meisten</b></td></tr>
<tr><td>gern</td><td><b>lieber</b></td><td>am <b>liebsten</b></td></tr>
<tr><td>hoch</td><td><b>höher</b></td><td>am <b>höchsten</b></td></tr>
<tr><td>nah</td><td><b>näher</b></td><td>am <b>nächsten</b></td></tr>
<tr><td>bald</td><td>eher</td><td>am ehesten</td></tr>
</table>
<h3>Comparing</h3>
<table>
<tr><th>Meaning</th><th>Structure</th><th>Example</th></tr>
<tr><td>equal</td><td><b>so</b> + positive + <b>wie</b></td><td>Tom ist <b>so</b> groß <b>wie</b> Max.</td></tr>
<tr><td>not equal</td><td><b>nicht so</b> + positive + <b>wie</b></td><td>Berlin ist <b>nicht so</b> alt <b>wie</b> Köln.</td></tr>
<tr><td>different</td><td>comparative + <b>als</b></td><td>Ein Auto ist schnell<b>er als</b> ein Fahrrad.</td></tr>
<tr><td>the most</td><td><b>am</b> …sten (after the verb)</td><td>Der Zug ist <b>am schnellsten</b>.</td></tr>
<tr><td>the most (before a noun)</td><td>der/die/das + …ste + noun</td><td>Das ist <b>der schnellste</b> Zug.</td></tr>
<tr><td>more and more</td><td>immer + comparative</td><td>Es wird <b>immer kälter</b>.</td></tr>
<tr><td>the … the …</td><td>je + comp. …, desto + comp. (B1)</td><td><b>Je</b> mehr ich übe, <b>desto</b> besser spreche ich.</td></tr>
</table>
<div class="tip warn">Don't mix them up: <b>als</b> after the comparative, <b>wie</b> after <i>so</i>. <i>*größer wie</i> is common in speech but incorrect in the exam.</div>
<h3>gern – lieber – am liebsten: preferences</h3>
<p class="formula">Ich trinke <b>gern</b> Tee, <b>lieber</b> Kaffee und <b>am liebsten</b> heiße Schokolade.</p>
<p>Before a noun, comparatives and superlatives take adjective endings: <i>ein <b>größeres</b> Auto, die <b>beste</b> Freundin, mit dem <b>schnellsten</b> Zug</i> (→ B1 Adjective endings).</p>
`,
  examples: [
    ["Meine Schwester ist <b>älter als</b> ich.", "My sister is older than me."],
    ["Der Zug ist <b>schneller als</b> der Bus.", "The train is faster than the bus."],
    ["Peter ist <b>so groß wie</b> sein Vater.", "Peter is as tall as his father."],
    ["Heute ist es <b>nicht so warm wie</b> gestern.", "Today it isn't as warm as yesterday."],
    ["Im Winter sind die Tage <b>am kürzesten</b>.", "In winter the days are shortest."],
    ["Ich trinke <b>lieber</b> Tee als Kaffee.", "I prefer tea to coffee."],
    ["Was machst du <b>am liebsten</b>? – Ich lese <b>am liebsten</b>.", "What do you like doing most? – I like reading best."],
    ["Das ist der <b>höchste</b> Berg in Deutschland.", "That is the highest mountain in Germany."],
    ["Mein Deutsch wird <b>immer besser</b>.", "My German is getting better and better."],
    ["Wir brauchen eine <b>größere</b> Wohnung.", "We need a bigger flat."],
    ["Wer hat <b>mehr</b> Zeit, du oder ich?", "Who has more time, you or me?"],
    ["Die <b>nächste</b> Haltestelle ist am Markt.", "The nearest stop is at the market."]
  ],
  easy: [
    { q: "klein → ___", o: ["kleiner", "mehr klein", "kleinner", "kleinst"] },
    { q: "gut → ___", o: ["besser", "guter", "gutter", "best"] },
    { q: "viel → ___", o: ["mehr", "vieler", "meist", "viele"] },
    { q: "Ein Auto ist schneller ___ ein Fahrrad.", o: ["als", "wie", "so", "dann"] },
    { q: "Tom ist so groß ___ Max.", o: ["wie", "als", "so", "dass"] },
    { q: "alt → älter → am ___", a: ["ältesten"] },
    { q: "gern → ___ → am liebsten", a: ["lieber"] },
    { q: "schön → schöner → am ___", a: ["schönsten"] }
  ],
  medium: [
    { q: "groß → am ___", a: ["größten"] },
    { q: "hoch → ___", a: ["höher"] },
    { q: "Meine Schwester ist ___ als ich. (jung)", a: ["jünger"] },
    { q: "Im Juli ist es ___ als im April. (warm)", a: ["wärmer"] },
    { q: "Das Hotel ist ___ als die Pension. (teuer)", a: ["teurer"], e: "teuer → teurer (e drops)." },
    { q: "Heute ist es nicht so kalt ___ gestern.", a: ["wie"] },
    { q: "Ich spiele gern Tennis, aber ___ spiele ich Fußball.", a: ["am liebsten"] },
    { q: "Wer läuft ___? (schnell, superlative)", a: ["am schnellsten"] },
    { q: "Which is correct?", o: ["Berlin ist größer als München.", "Berlin ist größer wie München.", "Berlin ist mehr groß als München.", "Berlin ist großer als München."] },
    { order: "Mein Bruder ist zwei Jahre älter als ich.", en: "My brother is two years older than me." }
  ],
  hard: [
    { q: "Das ist der ___ Berg Europas. (hoch, superlative before noun)", a: ["höchste"] },
    { q: "Wir suchen eine ___ Wohnung. (groß, comparative + ending)", a: ["größere"] },
    { q: "Wo ist die ___ Apotheke? (nah)", a: ["nächste"] },
    { q: "Im Dezember sind die Nächte am ___. (lang)", a: ["längsten"] },
    { q: "Es wird ___ ___. (dunkel – more and more)", a: ["immer", "dunkler"] },
    { q: "Je mehr du übst, ___ besser wirst du.", a: ["desto"] },
    { q: "kurz → am ___", a: ["kürzesten"] },
    { q: "Which superlative is WRONG?", o: ["am gutesten", "am besten", "am meisten", "am liebsten"], e: "gut → besser → am besten." },
    { q: "Mein Auto ist nicht so ___ wie deins. (neu)", o: ["neu", "neuer", "am neuesten", "neues"], e: "so … wie takes the positive (base) form." },
    { order: "Im Sommer fahre ich am liebsten mit dem Fahrrad zur Arbeit.", en: "In summer I like cycling to work best.", alt: ["Am liebsten fahre ich im Sommer mit dem Fahrrad zur Arbeit."] }
  ],
  game: {
    type: "speed", title: "Comparison Sprint", time: 8,
    instr: "Pick the correct form as fast as you can.",
    items: [
      ["gut → (comparative)", "besser", "guter", "bester"],
      ["viel → (comparative)", "mehr", "vieler", "meist"],
      ["groß → am ___", "größten", "großsten", "größesten"],
      ["alt → (comparative)", "älter", "alter", "ältest"],
      ["gern → (comparative)", "lieber", "gerner", "liebst"],
      ["hoch → (comparative)", "höher", "hocher", "höcher"],
      ["Er ist größer ___ ich.", "als", "wie", "so"],
      ["Sie ist so alt ___ ich.", "wie", "als", "dann"],
      ["teuer → (comparative)", "teurer", "teuerer", "teurerer"],
      ["nah → am ___", "nächsten", "nahsten", "nähesten"],
      ["jung → (comparative)", "jünger", "junger", "jüngerer"]
    ]
  }
},

/* ================================================================ */
{
  id: "subordinate", level: "A2", icon: "🔗",
  title: "Subordinate Clauses: weil, dass, wenn, ob",
  summary: "In a subordinate clause the conjugated verb goes to the very end.",
  rules: `
<h3>The verb goes to the end</h3>
<p>A subordinate clause (Nebensatz) begins with a <b>conjunction</b> and has the <b>conjugated verb at the end</b>. It is always separated by a <b>comma</b>.</p>
<table>
<tr><th>Main clause</th><th>,</th><th>Conjunction</th><th>Subject</th><th>…</th><th>Verb (end)</th></tr>
<tr><td>Ich lerne Deutsch</td><td>,</td><td><b>weil</b></td><td>ich</td><td>in Berlin</td><td><b>arbeite</b>.</td></tr>
<tr><td>Ich glaube</td><td>,</td><td><b>dass</b></td><td>er heute</td><td>nicht</td><td><b>kommt</b>.</td></tr>
<tr><td>Ich weiß nicht</td><td>,</td><td><b>ob</b></td><td>sie</td><td>Zeit</td><td><b>hat</b>.</td></tr>
</table>
<h3>The most important conjunctions</h3>
<table>
<tr><th>Conjunction</th><th>Meaning</th><th>Example</th></tr>
<tr><td>weil</td><td>because</td><td>Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.</td></tr>
<tr><td>dass</td><td>that</td><td>Ich finde, <b>dass</b> Deutsch schön <b>ist</b>.</td></tr>
<tr><td>wenn</td><td>if; when(ever)</td><td><b>Wenn</b> es regnet, <b>nehme</b> ich den Bus.</td></tr>
<tr><td>ob</td><td>whether / if (indirect yes/no question)</td><td>Weißt du, <b>ob</b> der Laden offen <b>ist</b>?</td></tr>
<tr><td>W-word</td><td>indirect W-question</td><td>Kannst du mir sagen, <b>wo</b> der Bahnhof <b>ist</b>?</td></tr>
<tr><td>obwohl</td><td>although</td><td>Er geht spazieren, <b>obwohl</b> es <b>regnet</b>.</td></tr>
<tr><td>als</td><td>when (one time in the past)</td><td><b>Als</b> ich ein Kind <b>war</b>, wohnte ich in Polen.</td></tr>
<tr><td>bevor / nachdem / bis / während / seit</td><td>before / after / until / while / since</td><td>→ B1 Temporal clauses</td></tr>
<tr><td>damit</td><td>so that</td><td>Ich spreche langsam, <b>damit</b> du mich <b>verstehst</b>.</td></tr>
</table>
<h3>Special verb forms at the end</h3>
<table>
<tr><th>Verb type</th><th>Example</th></tr>
<tr><td>separable verb: stays together</td><td>…, weil ich früh <b>aufstehe</b>.</td></tr>
<tr><td>modal verb: modal last</td><td>…, weil ich heute arbeiten <b>muss</b>.</td></tr>
<tr><td>Perfekt: helper verb last</td><td>…, weil ich den Bus verpasst <b>habe</b>.</td></tr>
</table>
<h3>Subordinate clause first → verb, verb</h3>
<p>If the subordinate clause comes first, it takes position 1. The main clause then <b>starts with its verb</b>:</p>
<p class="formula"><u>Wenn ich Zeit habe</u>, <b>komme</b> ich. · <u>Weil es regnet</u>, <b>bleiben</b> wir zu Hause.</p>
<h3>weil vs. denn vs. deshalb</h3>
<table>
<tr><th>Word</th><th>Type</th><th>Word order</th><th>Example</th></tr>
<tr><td>weil</td><td>subordinating</td><td>verb at the end</td><td>Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.</td></tr>
<tr><td>denn</td><td>coordinating (position 0)</td><td>normal order</td><td>Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.</td></tr>
<tr><td>deshalb</td><td>adverb (position 1)</td><td>verb follows directly</td><td>Ich bin krank, <b>deshalb bleibe</b> ich zu Hause.</td></tr>
</table>
<div class="tip warn"><b>wenn or ob?</b> If you can say <i>whether</i> in English, use <b>ob</b>: <i>Ich weiß nicht, <b>ob</b> er kommt.</i> <b>wenn</b> is a condition (if) or a time (when, whenever): <i><b>Wenn</b> er kommt, freue ich mich.</i></div>
`,
  examples: [
    ["Ich lerne Deutsch, <b>weil</b> ich in Österreich studieren <b>möchte</b>.", "I'm learning German because I'd like to study in Austria."],
    ["Ich glaube, <b>dass</b> der Film sehr gut <b>ist</b>.", "I think that the film is very good."],
    ["<b>Wenn</b> das Wetter schön <b>ist</b>, gehen wir schwimmen.", "If the weather is nice, we'll go swimming.", "Nebensatz first → verb, verb"],
    ["Weißt du, <b>ob</b> Anna heute <b>kommt</b>?", "Do you know if Anna is coming today?"],
    ["Können Sie mir sagen, <b>wann</b> der Zug <b>abfährt</b>?", "Can you tell me when the train leaves?", "separable verb stays together"],
    ["Ich komme zu spät, <b>weil</b> ich den Bus verpasst <b>habe</b>.", "I'm late because I missed the bus."],
    ["Er arbeitet, <b>obwohl</b> er krank <b>ist</b>.", "He is working although he is ill."],
    ["Ich bin froh, <b>dass</b> du da <b>bist</b>.", "I'm glad that you're here."],
    ["<b>Weil</b> es so kalt <b>ist</b>, <b>bleiben</b> wir zu Hause.", "Because it's so cold, we're staying at home."],
    ["Ich bin müde, <b>deshalb</b> gehe ich früh ins Bett.", "I'm tired, so I'm going to bed early."],
    ["Ich weiß nicht, <b>wo</b> mein Handy <b>ist</b>.", "I don't know where my phone is."],
    ["<b>Als</b> ich klein <b>war</b>, hatte ich einen Hund.", "When I was little, I had a dog."]
  ],
  easy: [
    { q: "Ich bleibe zu Hause, weil ich krank ___.", o: ["bin", "ich bin", "sein"] },
    { q: "Ich glaube, ___ er heute kommt.", o: ["dass", "weil", "ob"] },
    { q: "Ich weiß nicht, ___ sie Zeit hat.", o: ["ob", "dass", "wenn"], e: "whether → ob." },
    { q: "___ es regnet, nehme ich den Bus.", o: ["Wenn", "Ob", "Dass"] },
    { q: "Ich lerne Deutsch, weil ich in Wien ___. (wohnen)", a: ["wohne"] },
    { q: "Er sagt, dass er müde ___. (sein)", a: ["ist"] },
    { q: "Where is the conjugated verb in a weil-clause?", o: ["at the end", "in position 2", "in position 1", "after weil"] },
    { order: "Ich bleibe heute zu Hause, weil ich krank bin.", en: "I'm staying at home today because I'm ill." }
  ],
  medium: [
    { q: "Ich komme nicht, weil ich arbeiten ___. (müssen)", a: ["muss"], e: "The modal verb goes last." },
    { q: "Weißt du, wann der Film ___? (anfangen)", a: ["anfängt"], e: "Separable verbs stay together at the end." },
    { q: "Wenn ich Zeit habe, ___ ich dich. (besuchen)", a: ["besuche"], e: "Nebensatz first → main clause starts with the verb." },
    { q: "Kannst du mir sagen, wo die Post ___?", a: ["ist"] },
    { q: "Er geht spazieren, ___ es regnet. (although)", a: ["obwohl"] },
    { q: "Ich bin müde, ___ gehe ich ins Bett. (that's why)", a: ["deshalb"] },
    { q: "Which sentence is correct?", o: ["Ich bleibe zu Hause, denn ich bin krank.", "Ich bleibe zu Hause, denn ich krank bin.", "Ich bleibe zu Hause, weil ich bin krank.", "Ich bleibe zu Hause, weil bin ich krank."] },
    { q: "Ich frage ihn, ___ er morgen Zeit hat.", a: ["ob"] },
    { order: "Wenn das Wetter schön ist, gehen wir schwimmen.", en: "If the weather is nice, we'll go swimming.", alt: ["Wir gehen schwimmen, wenn das Wetter schön ist."] },
    { order: "Weißt du, ob der Supermarkt heute geöffnet hat?", en: "Do you know if the supermarket is open today?" }
  ],
  hard: [
    { q: "Ich komme zu spät, weil ich den Bus verpasst ___.", a: ["habe"], e: "Perfekt: the helper verb goes last." },
    { q: "Weil es so kalt ___, ___ wir zu Hause. (sein / bleiben)", a: ["ist", "bleiben"] },
    { q: "___ ich ein Kind war, wohnte ich auf dem Land. (one time in the past)", a: ["Als"] },
    { q: "Ich spreche langsam, ___ du mich verstehst. (so that)", a: ["damit"] },
    { q: "Er hat gesagt, dass er morgen nicht kommen ___. (können)", a: ["kann"] },
    { q: "Ich weiß nicht, ob ich morgen früh ___. (aufstehen)", a: ["aufstehe"] },
    { q: "Which conjunction does NOT send the verb to the end?", o: ["denn", "weil", "dass", "obwohl"] },
    { q: "Ich frage mich, ___ er so traurig ist. (why)", a: ["warum"] },
    { order: "Obwohl ich wenig Zeit habe, lerne ich jeden Tag Deutsch.", en: "Although I have little time, I learn German every day.", alt: ["Ich lerne jeden Tag Deutsch, obwohl ich wenig Zeit habe."] },
    { order: "Ich bin froh, dass du gestern mitgekommen bist.", en: "I'm glad that you came along yesterday." }
  ],
  game: {
    type: "builder", title: "Verb to the End!",
    instr: "Build the sentence. In the subordinate clause the verb goes to the end.",
    sentences: [
      { de: "Ich lerne Deutsch, weil ich in Berlin wohne.", en: "I'm learning German because I live in Berlin." },
      { de: "Ich glaube, dass er krank ist.", en: "I think that he is ill." },
      { de: "Wenn ich Zeit habe, komme ich.", en: "If I have time, I'll come.", alt: ["Ich komme, wenn ich Zeit habe."] },
      { de: "Weißt du, ob sie heute kommt?", en: "Do you know if she's coming today?" },
      { de: "Ich weiß nicht, wo der Bahnhof ist.", en: "I don't know where the station is." },
      { de: "Er kommt nicht, weil er arbeiten muss.", en: "He isn't coming because he has to work." },
      { de: "Obwohl es regnet, gehen wir spazieren.", en: "Although it's raining, we're going for a walk.", alt: ["Wir gehen spazieren, obwohl es regnet."] }
    ]
  }
},

/* ================================================================ */
{
  id: "verbprep", level: "A2", icon: "🧷",
  title: "Verbs with Prepositions & da-/wo-words",
  summary: "warten auf, denken an, sprechen über – and how to say “for it” (darauf) or “what for?” (worauf?).",
  rules: `
<h3>Verbs with a fixed preposition</h3>
<p>Many verbs are used with a fixed preposition. The preposition decides the case. Learn them as a unit: <b>warten auf + Akk.</b></p>
<table>
<tr><th>Verb + preposition</th><th>Case</th><th>Meaning</th><th>Example</th></tr>
<tr><td>warten auf</td><td>Akk.</td><td>wait for</td><td>Ich warte <b>auf den</b> Bus.</td></tr>
<tr><td>denken an</td><td>Akk.</td><td>think of</td><td>Ich denke oft <b>an dich</b>.</td></tr>
<tr><td>sprechen über / mit</td><td>Akk. / Dat.</td><td>talk about / with</td><td>Wir sprechen <b>über das</b> Wetter. · Ich spreche <b>mit meinem</b> Chef.</td></tr>
<tr><td>sich freuen auf / über</td><td>Akk.</td><td>look forward to / be happy about</td><td>Ich freue mich <b>auf die</b> Ferien.</td></tr>
<tr><td>sich interessieren für</td><td>Akk.</td><td>be interested in</td><td>Sie interessiert sich <b>für</b> Kunst.</td></tr>
<tr><td>sich kümmern um</td><td>Akk.</td><td>take care of</td><td>Wer kümmert sich <b>um den</b> Hund?</td></tr>
<tr><td>glauben an</td><td>Akk.</td><td>believe in</td><td>Ich glaube <b>an</b> dich.</td></tr>
<tr><td>bitten um</td><td>Akk.</td><td>ask for</td><td>Er bittet <b>um</b> Hilfe.</td></tr>
<tr><td>sich bedanken für</td><td>Akk.</td><td>thank for</td><td>Ich bedanke mich <b>für die</b> Einladung.</td></tr>
<tr><td>sich ärgern über</td><td>Akk.</td><td>be annoyed about</td><td>Er ärgert sich <b>über den</b> Stau.</td></tr>
<tr><td>Angst haben vor</td><td>Dat.</td><td>be afraid of</td><td>Das Kind hat Angst <b>vor dem</b> Hund.</td></tr>
<tr><td>fragen nach</td><td>Dat.</td><td>ask about</td><td>Der Tourist fragt <b>nach dem</b> Weg.</td></tr>
<tr><td>träumen von</td><td>Dat.</td><td>dream of</td><td>Ich träume <b>von einem</b> Haus am Meer.</td></tr>
<tr><td>erzählen von</td><td>Dat.</td><td>tell about</td><td>Erzähl mir <b>von deinem</b> Urlaub!</td></tr>
<tr><td>teilnehmen an</td><td>Dat.</td><td>take part in</td><td>Ich nehme <b>an einem</b> Kurs teil.</td></tr>
<tr><td>sich treffen mit</td><td>Dat.</td><td>meet</td><td>Ich treffe mich <b>mit</b> Lisa.</td></tr>
<tr><td>gehören zu</td><td>Dat.</td><td>be part of</td><td>Das gehört <b>zu meinen</b> Aufgaben.</td></tr>
<tr><td>sich beschweren über / bei</td><td>Akk. / Dat.</td><td>complain about / to</td><td>Ich beschwere mich <b>beim</b> Vermieter <b>über den</b> Lärm.</td></tr>
</table>
<h3>Things: da- and wo- compounds</h3>
<p>When the object is a <b>thing or an idea</b>, replace preposition + pronoun with <b>da(r)- + preposition</b>. Ask with <b>wo(r)- + preposition</b>. Add <b>-r-</b> if the preposition starts with a vowel.</p>
<table>
<tr><th>Preposition</th><th>Question (thing)</th><th>Answer (thing)</th><th>Example</th></tr>
<tr><td>auf</td><td>wo<b>r</b>auf?</td><td>da<b>r</b>auf</td><td><b>Worauf</b> wartest du? – Auf den Bus. Ich warte schon lange <b>darauf</b>.</td></tr>
<tr><td>an</td><td>woran?</td><td>daran</td><td><b>Woran</b> denkst du? – An den Urlaub. Ich denke oft <b>daran</b>.</td></tr>
<tr><td>über</td><td>worüber?</td><td>darüber</td><td><b>Worüber</b> sprecht ihr? – Über den Film.</td></tr>
<tr><td>für</td><td>wofür?</td><td>dafür</td><td><b>Wofür</b> interessierst du dich? – Für Musik. Ich interessiere mich sehr <b>dafür</b>.</td></tr>
<tr><td>mit</td><td>womit?</td><td>damit</td><td><b>Womit</b> fährst du? – Mit dem Rad.</td></tr>
<tr><td>von</td><td>wovon?</td><td>davon</td><td><b>Wovon</b> träumst du? – Von einer Weltreise.</td></tr>
<tr><td>um</td><td>worum?</td><td>darum</td><td><b>Worum</b> geht es? – Um die Miete.</td></tr>
<tr><td>vor</td><td>wovor?</td><td>davor</td><td><b>Wovor</b> hast du Angst? – Vor Spinnen.</td></tr>
</table>
<h3>People: preposition + pronoun / question word</h3>
<table>
<tr><th>Thing</th><th>Person</th></tr>
<tr><td><b>Worauf</b> wartest du? – Auf den Bus. Ich warte <b>darauf</b>.</td><td><b>Auf wen</b> wartest du? – Auf Peter. Ich warte <b>auf ihn</b>.</td></tr>
<tr><td><b>Woran</b> denkst du? – <b>Daran</b>.</td><td><b>An wen</b> denkst du? – <b>An dich</b>.</td></tr>
<tr><td><b>Wovon</b> erzählt er? – <b>Davon</b>.</td><td><b>Von wem</b> erzählt er? – <b>Von seiner</b> Frau / <b>von ihr</b>.</td></tr>
</table>
<div class="tip">da-words can also point forward to a whole clause: <i>Ich freue mich <b>darauf</b>, dass du kommst.</i> · <i>Ich warte <b>darauf</b>, dass der Regen aufhört.</i></div>
`,
  examples: [
    ["Ich warte schon seit zwanzig Minuten <b>auf den</b> Bus.", "I've been waiting for the bus for twenty minutes."],
    ["Denkst du noch <b>an</b> unseren Urlaub? – Ja, ich denke oft <b>daran</b>.", "Do you still think of our holiday? – Yes, I often think of it."],
    ["<b>Worüber</b> sprecht ihr? – <b>Über das</b> Fußballspiel.", "What are you talking about? – About the football match."],
    ["<b>Auf wen</b> wartest du? – <b>Auf meine</b> Schwester.", "Who are you waiting for? – For my sister.", "person → auf wen"],
    ["Sie interessiert sich sehr <b>für</b> Geschichte.", "She is very interested in history."],
    ["Das Kind hat Angst <b>vor dem</b> Gewitter.", "The child is afraid of the thunderstorm.", "vor + Dativ"],
    ["Ich träume <b>von einer</b> Reise nach Japan.", "I dream of a trip to Japan."],
    ["Er hat mich <b>nach dem</b> Weg zum Bahnhof gefragt.", "He asked me the way to the station."],
    ["Wir bedanken uns herzlich <b>für die</b> Einladung.", "Thank you very much for the invitation."],
    ["<b>Womit</b> schreibst du? – Mit einem Bleistift.", "What are you writing with? – With a pencil."],
    ["Ich freue mich <b>darauf</b>, dich bald wiederzusehen.", "I'm looking forward to seeing you again soon."],
    ["Ich nehme nächste Woche <b>an einem</b> Erste-Hilfe-Kurs teil.", "Next week I'm taking part in a first-aid course."]
  ],
  easy: [
    { q: "Ich warte ___ den Bus.", o: ["auf", "für", "an"] },
    { q: "Ich denke oft ___ dich.", o: ["an", "über", "von"] },
    { q: "Wir sprechen ___ das Wetter.", o: ["über", "von", "an"] },
    { q: "Sie interessiert sich ___ Musik.", o: ["für", "an", "auf"] },
    { q: "Ich träume ___ einem Haus am Meer.", a: ["von"] },
    { q: "Das Kind hat Angst ___ dem Hund.", a: ["vor"] },
    { q: "Er fragt ___ dem Weg.", a: ["nach"] },
    { q: "Wartest du auf den Bus? – Ja, ich warte ___.", o: ["darauf", "auf ihn", "worauf"], e: "Thing → da(r)- compound." }
  ],
  medium: [
    { q: "___ wartest du? – Auf das Paket.", a: ["Worauf"] },
    { q: "___ denkst du? – An den Urlaub.", a: ["Woran"] },
    { q: "___ interessierst du dich? – Für Sport.", a: ["Wofür"] },
    { q: "Ich bedanke mich ___ ___ Geschenk. (das)", a: ["für", "das"] },
    { q: "Er nimmt ___ ___ Deutschkurs teil. (ein)", a: ["an", "einem"] },
    { q: "Erzähl mir ___ ___ Reise! (deine)", a: ["von", "deiner"] },
    { q: "Hast du Angst vor Spinnen? – Ja, ich habe Angst ___.", a: ["davor"] },
    { q: "Sprecht ihr über den Film? – Ja, wir sprechen ___.", a: ["darüber"] },
    { q: "___ wartest du? – Auf meinen Bruder. (person)", o: ["Auf wen", "Worauf", "Wen", "Auf was"] },
    { order: "Ich freue mich schon sehr auf die Sommerferien.", en: "I'm already really looking forward to the summer holidays." }
  ],
  hard: [
    { q: "Denkst du an Maria? – Ja, ich denke oft ___ ___.", a: ["an", "sie"], e: "Person → preposition + pronoun." },
    { q: "___ ___ träumst du? – Von meiner Freundin. (person)", a: ["Von", "wem"] },
    { q: "Ich warte ___, dass du mich anrufst.", a: ["darauf"], e: "da-word pointing to a dass-clause." },
    { q: "Ich beschwere mich ___ Vermieter ___ den Lärm.", a: ["beim", "über"] },
    { q: "___ geht es in dem Film? – Um eine Familie in Berlin.", a: ["Worum"] },
    { q: "Er bittet seinen Chef ___ einen freien Tag.", a: ["um"] },
    { q: "Which question is correct for “Ich spreche mit dem Arzt.”?", o: ["Mit wem sprichst du?", "Womit sprichst du?", "Wem sprichst du?", "Mit was sprichst du?"], e: "Person → mit wem." },
    { q: "Das gehört nicht ___ ___ Aufgaben. (meine)", a: ["zu", "meinen"] },
    { q: "Ich habe mich sehr ___ gefreut, dass du gekommen bist.", a: ["darüber"], e: "Happy about something that happened → sich freuen über → darüber." },
    { order: "Worüber habt ihr gestern so lange gesprochen?", en: "What did you talk about for so long yesterday?" }
  ],
  game: {
    type: "match", title: "Which preposition?",
    instr: "Match the verb with its preposition and case.",
    left: "Verb", right: "Preposition",
    pairs: [["warten", "auf + Akk."], ["denken", "an + Akk."], ["Angst haben", "vor + Dat."], ["träumen", "von + Dat."],
            ["sich interessieren", "für + Akk."], ["fragen", "nach + Dat."], ["bitten", "um + Akk."], ["teilnehmen", "an + Dat."]]
  }
},

/* ================================================================ */
{
  id: "connectors", level: "A2", icon: "🪝",
  title: "Linking Sentences: deshalb, trotzdem, sonst …",
  summary: "Connect ideas like a pro: und/aber/denn (position 0), deshalb/trotzdem/dann (position 1).",
  rules: `
<h3>Three types of linking words</h3>
<p>Linking words make your speaking and writing clear and coherent. The type decides the word order:</p>
<table>
<tr><th>Type</th><th>Words</th><th>Word order</th><th>Example</th></tr>
<tr><td><b>Position 0</b> (coordinating)</td><td>und, aber, oder, denn, sondern (“ADUSO”)</td><td>normal order after them</td><td>Ich bin müde, <b>aber</b> ich <b>gehe</b> noch einkaufen.</td></tr>
<tr><td><b>Position 1</b> (adverbs)</td><td>deshalb, deswegen, darum, trotzdem, dann, danach, sonst, außerdem, also, zuerst, schließlich</td><td>verb comes directly after</td><td>Ich bin müde, <b>deshalb gehe</b> ich ins Bett.</td></tr>
<tr><td><b>Verb at the end</b> (subordinating)</td><td>weil, dass, wenn, ob, obwohl, als …</td><td>verb at the end</td><td>Ich gehe ins Bett, <b>weil</b> ich müde <b>bin</b>.</td></tr>
</table>

<h3>Position-1 adverbs and what they mean</h3>
<table>
<tr><th>Adverb</th><th>Meaning</th><th>Example</th></tr>
<tr><td>deshalb / deswegen / darum</td><td>that's why, so (consequence)</td><td>Es regnet, <b>deshalb</b> nehme ich den Schirm mit.</td></tr>
<tr><td>trotzdem</td><td>nevertheless, still (unexpected result)</td><td>Es regnet, <b>trotzdem</b> gehe ich spazieren.</td></tr>
<tr><td>sonst</td><td>otherwise</td><td>Beeil dich, <b>sonst</b> verpassen wir den Zug.</td></tr>
<tr><td>außerdem</td><td>besides, in addition</td><td>Die Wohnung ist hell. <b>Außerdem</b> hat sie einen Balkon.</td></tr>
<tr><td>dann / danach</td><td>then / after that</td><td>Zuerst frühstücke ich, <b>dann</b> fahre ich zur Arbeit.</td></tr>
<tr><td>zuerst – dann – danach – zum Schluss</td><td>first – then – after that – finally</td><td><b>Zuerst</b> kochen wir, <b>danach</b> essen wir.</td></tr>
<tr><td>also</td><td>so, therefore (≠ English “also”!)</td><td>Der Laden ist zu, <b>also</b> kaufen wir morgen ein.</td></tr>
<tr><td>allerdings</td><td>however (B1)</td><td>Das Hotel ist schön, <b>allerdings</b> ist es teuer.</td></tr>
</table>
<p class="small">These adverbs do not have to come first. They can also stand after the verb: <i>Ich bin müde, ich gehe <b>deshalb</b> ins Bett.</i> Only when one of them is in position 1 does the verb follow it directly.</p>
<div class="tip warn"><b>also</b> means <i>so / therefore</i>. English “also” = <b>auch</b>: <i>Ich komme <b>auch</b>.</i></div>
<h3>Cause and consequence: three ways to say the same thing</h3>
<table>
<tr><th></th><th>Example</th></tr>
<tr><td>weil (cause, verb at the end)</td><td>Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.</td></tr>
<tr><td>denn (cause, position 0)</td><td>Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.</td></tr>
<tr><td>deshalb (consequence, position 1)</td><td>Ich bin krank, <b>deshalb bleibe</b> ich zu Hause.</td></tr>
</table>
<h3>Contrast: aber, trotzdem, obwohl</h3>
<table>
<tr><th></th><th>Example</th></tr>
<tr><td>aber (position 0)</td><td>Das Essen war teuer, <b>aber</b> es war sehr gut.</td></tr>
<tr><td>trotzdem (position 1)</td><td>Das Essen war teuer. <b>Trotzdem</b> gehen wir wieder hin.</td></tr>
<tr><td>obwohl (verb at the end)</td><td><b>Obwohl</b> das Essen teuer <b>war</b>, gehen wir wieder hin.</td></tr>
</table>
<h3>sondern vs. aber</h3>
<p><b>sondern</b> (but rather) corrects a negative statement: <i>Ich trinke nicht Tee, <b>sondern</b> Kaffee.</i> <b>aber</b> adds a contrast: <i>Ich trinke keinen Tee, <b>aber</b> ich trinke gern Kaffee.</i></p>
`,
  examples: [
    ["Ich habe Hunger, <b>deshalb</b> koche ich jetzt.", "I'm hungry, so I'm cooking now."],
    ["Es ist kalt. <b>Trotzdem</b> gehen wir schwimmen.", "It's cold. We're going swimming anyway."],
    ["Nimm eine Jacke mit, <b>sonst</b> wird dir kalt.", "Take a jacket, otherwise you'll get cold."],
    ["Die Wohnung ist günstig. <b>Außerdem</b> liegt sie zentral.", "The flat is cheap. Besides, it's central."],
    ["<b>Zuerst</b> dusche ich, <b>dann</b> frühstücke ich.", "First I shower, then I have breakfast."],
    ["Ich komme heute nicht, <b>denn</b> ich habe keine Zeit.", "I'm not coming today, because I don't have time."],
    ["Er ist nicht dumm, <b>sondern</b> nur faul.", "He isn't stupid, just lazy."],
    ["Der Bus kommt nicht, <b>also</b> gehen wir zu Fuß.", "The bus isn't coming, so we'll walk."],
    ["Ich möchte mitkommen, <b>aber</b> ich muss arbeiten.", "I'd like to come along, but I have to work."],
    ["Mein Zug hatte Verspätung, <b>deswegen</b> bin ich zu spät gekommen.", "My train was delayed, that's why I was late."],
    ["Sie war krank, <b>trotzdem</b> ist sie zur Arbeit gegangen.", "She was ill, but she still went to work."]
  ],
  easy: [
    { q: "Ich bin müde, ___ ich gehe noch ins Kino.", o: ["aber", "deshalb", "weil"] },
    { q: "Ich habe Hunger, ___ esse ich ein Brot.", o: ["deshalb", "aber", "denn"] },
    { q: "Es regnet, ___ gehe ich spazieren. (nevertheless)", o: ["trotzdem", "deshalb", "denn"] },
    { q: "Ich trinke nicht Tee, ___ Kaffee.", o: ["sondern", "aber", "oder"] },
    { q: "Zuerst frühstücke ich, ___ gehe ich zur Arbeit.", a: ["dann"] },
    { q: "Möchtest du Tee ___ Kaffee?", a: ["oder"] },
    { q: "Ich bin krank, deshalb ___ ich zu Hause. (bleiben)", a: ["bleibe"] },
    { q: "„also“ in German means:", o: ["so / therefore", "also / too", "always", "although"] }
  ],
  medium: [
    { q: "Beeil dich, ___ verpassen wir den Bus.", a: ["sonst"] },
    { q: "Die Wohnung ist schön. ___ ist sie billig. (besides)", a: ["Außerdem"] },
    { q: "Ich bleibe zu Hause, denn ich ___ krank. (sein)", a: ["bin"] },
    { q: "Er hatte keine Zeit, deshalb ___ er nicht ___. (kommen – Perfekt)", a: ["ist", "gekommen"] },
    { q: "Es ist sehr kalt. Trotzdem ___ wir schwimmen. (gehen)", a: ["gehen"] },
    { q: "Which sentence is correct?", o: ["Es regnet, deshalb nehme ich den Bus.", "Es regnet, deshalb ich nehme den Bus.", "Es regnet, deshalb den Bus ich nehme.", "Es regnet, deshalb ich den Bus nehme."] },
    { q: "Which sentence is correct?", o: ["Ich komme nicht, denn ich muss arbeiten.", "Ich komme nicht, denn muss ich arbeiten.", "Ich komme nicht, denn ich arbeiten muss.", "Ich komme nicht, denn arbeiten ich muss."] },
    { order: "Ich habe keine Zeit, deshalb komme ich nicht mit.", en: "I don't have time, so I'm not coming along." },
    { order: "Es regnet, trotzdem fahren wir mit dem Fahrrad.", en: "It's raining, but we're still going by bike." }
  ],
  hard: [
    { q: "Rewrite with deshalb: „Ich lerne viel, weil ich die Prüfung bestehen will.“ → Ich will die Prüfung bestehen, deshalb ___ ich viel.", a: ["lerne"] },
    { q: "Rewrite with trotzdem: „Obwohl er krank ist, arbeitet er.“ → Er ist krank, trotzdem ___ er.", a: ["arbeitet"] },
    { q: "Rewrite with weil: „Ich bin müde, deshalb gehe ich ins Bett.“ → Ich gehe ins Bett, weil ich müde ___.", a: ["bin"] },
    { q: "Er ist nicht krank, ___ er hat keine Lust.", a: ["sondern"], e: "Correcting the negative statement → sondern." },
    { q: "Der Laden hat geschlossen, ___ kaufen wir morgen ein. (so, therefore)", a: [["also", "deshalb", "deswegen", "darum"]] },
    { q: "Das Hotel war teuer, ___ das Zimmer war klein. (position 0, contrast)", a: ["aber"] },
    { q: "Which word does NOT change the word order (position 0)?", o: ["denn", "deshalb", "trotzdem", "sonst"] },
    { q: "Which sentence means the same as „Obwohl es regnet, gehen wir spazieren.“?", o: ["Es regnet, trotzdem gehen wir spazieren.", "Es regnet, deshalb gehen wir spazieren.", "Wir gehen spazieren, weil es regnet.", "Es regnet, sonst gehen wir spazieren."] },
    { order: "Zuerst kaufen wir ein, danach kochen wir zusammen.", en: "First we'll do the shopping, after that we'll cook together." },
    { order: "Mein Zug hatte Verspätung, deswegen bin ich zu spät gekommen.", en: "My train was delayed, that's why I was late." }
  ],
  game: {
    type: "sort", title: "Word order type",
    instr: "Sort the linking words by the word order they need.",
    buckets: ["Position 0 (normal)", "Position 1 (verb next)", "Verb at the end"],
    items: [["und", "Position 0 (normal)"], ["aber", "Position 0 (normal)"], ["denn", "Position 0 (normal)"], ["oder", "Position 0 (normal)"],
            ["sondern", "Position 0 (normal)"], ["deshalb", "Position 1 (verb next)"], ["trotzdem", "Position 1 (verb next)"], ["sonst", "Position 1 (verb next)"],
            ["außerdem", "Position 1 (verb next)"], ["dann", "Position 1 (verb next)"], ["weil", "Verb at the end"], ["dass", "Verb at the end"],
            ["obwohl", "Verb at the end"], ["wenn", "Verb at the end"], ["ob", "Verb at the end"]]
  }
}
);
