/* =========================================================
   B2 topics – Upper intermediate   (format: see a1.js)
   ========================================================= */
window.TOPICS = window.TOPICS || [];

window.TOPICS.push(
/* ================================================================ */
{
  id: "konj1", level: "B2", icon: "📰",
  title: "Konjunktiv I & Indirect Speech",
  summary: "Er sagt, er sei krank: reporting what others said – the language of news and reports.",
  rules: `
<h3>What is indirect speech for?</h3>
<p>In news, reports and formal texts, other people's statements are reported in <b>Konjunktiv I</b>. It shows: <i>this is what someone said – the writer does not claim it is true.</i></p>
<table>
<tr><th>Direct speech</th><th>Indirect speech (Konjunktiv I)</th></tr>
<tr><td>Der Minister sagt: „Ich <b>bin</b> zufrieden.“</td><td>Der Minister sagt, er <b>sei</b> zufrieden.</td></tr>
<tr><td>Sie erklärt: „Wir <b>haben</b> keine Zeit.“</td><td>Sie erklärt, sie <b>hätten</b> keine Zeit. (KI = indicative → KII)</td></tr>
</table>
<h3>Forms: infinitive stem + Konjunktiv ending</h3>
<table>
<tr><th></th><th>Ending</th><th>kommen</th><th>haben</th><th>können</th><th>werden</th><th>sein (irregular)</th></tr>
<tr><td>ich</td><td>-e</td><td>komme*</td><td>habe*</td><td>könne</td><td>werde*</td><td>sei</td></tr>
<tr><td>du</td><td>-est</td><td>kommest</td><td>habest</td><td>könnest</td><td>werdest</td><td>sei(e)st</td></tr>
<tr class="hl"><td>er/sie/es</td><td>-e</td><td>komm<b>e</b></td><td>hab<b>e</b></td><td>könn<b>e</b></td><td>werd<b>e</b></td><td><b>sei</b></td></tr>
<tr><td>wir</td><td>-en</td><td>kommen*</td><td>haben*</td><td>können*</td><td>werden*</td><td>seien</td></tr>
<tr><td>ihr</td><td>-et</td><td>kommet</td><td>habet</td><td>könnet</td><td>werdet*</td><td>seiet</td></tr>
<tr><td>sie/Sie</td><td>-en</td><td>kommen*</td><td>haben*</td><td>können*</td><td>werden*</td><td>seien</td></tr>
</table>
<p class="small">* identical to the indicative → replace with <b>Konjunktiv II</b> (or <i>würde</i> + infinitive): <i>sie kämen, sie hätten, sie könnten, sie würden</i>. In practice, the <b>3rd person singular</b> (er sei, er habe, er komme) and <b>sein</b> in all persons are the forms you really need.</p>
<h3>Tenses in indirect speech</h3>
<table>
<tr><th>Time</th><th>Direct</th><th>Indirect</th></tr>
<tr><td>present</td><td>„Ich arbeite viel.“</td><td>Er sagt, er <b>arbeite</b> viel.</td></tr>
<tr><td>past (all past tenses)</td><td>„Ich arbeitete / habe gearbeitet / hatte gearbeitet.“</td><td>Er sagt, er <b>habe</b> viel <b>gearbeitet</b>. · Sie sagt, sie <b>sei</b> gestern <b>gekommen</b>.</td></tr>
<tr><td>future</td><td>„Ich werde kommen.“</td><td>Er sagt, er <b>werde</b> kommen.</td></tr>
</table>
<h3>Questions and commands</h3>
<table>
<tr><th>Type</th><th>Direct</th><th>Indirect</th></tr>
<tr><td>yes/no question</td><td>„Kommst du?“</td><td>Sie fragt, <b>ob</b> er <b>komme</b>.</td></tr>
<tr><td>W-question</td><td>„Wann beginnt der Kurs?“</td><td>Er fragt, <b>wann</b> der Kurs <b>beginne</b>.</td></tr>
<tr><td>command / request</td><td>„Warten Sie hier!“</td><td>Er sagt, ich <b>solle</b> hier warten. · (polite) …, ich <b>möge</b> warten.</td></tr>
</table>
<h3>Changing the perspective</h3>
<p>Pronouns, possessives and place/time words change: <i>„Ich komme <b>morgen</b> zu <b>dir</b>.“</i> → <i>Er sagte, er komme <b>am nächsten Tag</b> zu <b>mir</b>.</i> (hier → dort, heute → an diesem Tag, gestern → am Vortag)</p>
<div class="tip">In everyday speech people usually use the indicative or Konjunktiv II: <i>Er hat gesagt, dass er krank <b>ist</b> / <b>wäre</b>.</i> For B2 reading and listening (news!), you must <b>recognise</b> Konjunktiv I; for writing, use it in formal texts.</div>
<p>Other ways to mark reported information: <i><b>laut</b> dem Bericht (Dat.), <b>nach</b> Angaben der Polizei, <b>zufolge</b> (dem Minister zufolge), <b>wie</b> der Sprecher mitteilte</i>.</p>
`,
  examples: [
    ["Der Sprecher sagte, die Firma <b>sei</b> in einer schwierigen Lage.", "The spokesperson said the company was in a difficult situation."],
    ["Sie behauptet, sie <b>habe</b> nichts davon gewusst.", "She claims she knew nothing about it.", "past: habe + participle"],
    ["Er erklärte, er <b>werde</b> nächste Woche zurücktreten.", "He explained he would resign next week.", "future: werde + infinitive"],
    ["Die Polizei teilte mit, der Täter <b>sei</b> geflohen.", "The police announced that the perpetrator had fled."],
    ["Laut Wetterbericht <b>soll</b> es morgen regnen.", "According to the weather report it is supposed to rain tomorrow."],
    ["Die Schüler sagten, sie <b>hätten</b> keine Zeit gehabt.", "The pupils said they had had no time.", "KI = indicative → KII"],
    ["Er fragte, <b>ob</b> ich ihm helfen <b>könne</b>.", "He asked whether I could help him."],
    ["Die Ärztin sagte, ich <b>solle</b> mich ausruhen.", "The doctor said I should rest.", "command → sollen"],
    ["Der Minister betonte, man <b>müsse</b> mehr in Bildung investieren.", "The minister stressed that one had to invest more in education."],
    ["Nach Angaben der Feuerwehr <b>sei</b> niemand verletzt worden.", "According to the fire brigade no one was injured."],
    ["Sie fragte, wann der Zug <b>ankomme</b>.", "She asked when the train would arrive."],
    ["Dem Bericht zufolge <b>gebe</b> es immer weniger Bienen.", "According to the report there are fewer and fewer bees."]
  ],
  easy: [
    { q: "Er sagt, er ___ krank. (sein – Konjunktiv I)", o: ["sei", "seid", "sein", "seien"] },
    { q: "Sie sagt, sie ___ keine Zeit. (haben, sie = she – Konjunktiv I)", o: ["habe", "hat", "haben", "habt"] },
    { q: "Der Chef sagt, er ___ morgen. (kommen – Konjunktiv I)", o: ["komme", "kommt", "kam", "kommen"] },
    { q: "Konjunktiv I of „können“ (er):", a: ["könne"] },
    { q: "Konjunktiv I of „sein“ (er):", a: ["sei"] },
    { q: "Konjunktiv I of „werden“ (er):", a: ["werde"] },
    { q: "Where is Konjunktiv I mostly used?", o: ["news and formal reports", "text messages", "wishes", "polite requests"] },
    { q: "Er sagt, er ___ das nicht. (wissen)", a: ["wisse"] }
  ],
  medium: [
    { q: "„Ich habe den Brief geschrieben.“ → Sie sagt, sie ___ den Brief geschrieben.", a: ["habe"] },
    { q: "„Ich bin nach Hause gegangen.“ → Er sagt, er ___ nach Hause gegangen.", a: ["sei"] },
    { q: "„Ich werde anrufen.“ → Sie sagt, sie ___ anrufen.", a: ["werde"] },
    { q: "„Wir haben keine Lust.“ → Die Kinder sagen, sie ___ keine Lust.", a: ["hätten"], e: "KI sie haben = indicative → KII: hätten." },
    { q: "„Kommst du mit?“ → Er fragt, ___ ich mitkomme.", a: ["ob"] },
    { q: "„Warten Sie bitte hier!“ → Er sagt, ich ___ hier warten.", a: ["solle"] },
    { q: "„Wir sind müde.“ → Sie sagen, sie ___ müde.", a: ["seien"] },
    { q: "___ dem Minister ist die Lage stabil. (according to – followed by noun)", o: ["Laut", "Zufolge", "Nach dass", "Wegen"], e: "laut + Dativ/Genitiv before the noun; zufolge comes after the noun (dem Minister zufolge)." },
    { order: "Der Sprecher sagte, die Verhandlungen seien gescheitert.", en: "The spokesperson said the negotiations had failed." }
  ],
  hard: [
    { q: "„Ich kann nicht kommen.“ → Er teilte mit, er ___ nicht kommen.", a: ["könne"] },
    { q: "„Die Preise steigen weiter.“ → Experten erwarten, die Preise ___ weiter.", a: ["stiegen"], e: "KI (sie) steigen = indicative → use KII: stiegen. Also possible: die Preise würden weiter steigen." },
    { q: "„Ich war gestern im Büro.“ → Sie sagt, sie ___ am Vortag im Büro gewesen.", a: ["sei"] },
    { q: "„Ich komme morgen zu dir.“ → Er sagte, er komme ___ ___ ___ zu mir.", a: ["am", "nächsten", "Tag"] },
    { q: "„Wann beginnt die Sitzung?“ → Sie fragte, wann die Sitzung ___.", a: ["beginne"] },
    { q: "„Der Täter ist geflohen.“ → Die Polizei meldet, der Täter ___ ___.", a: ["sei", "geflohen"] },
    { q: "Which sentence is NOT indirect speech in Konjunktiv I?", o: ["Er sagte, er wäre gern reich.", "Er sagte, er sei reich.", "Er sagte, er habe Geld.", "Er sagte, er werde reich."], e: "„wäre gern“ is a wish (Konjunktiv II), not reported speech." },
    { q: "Dem Bericht ___ gibt es immer mehr Single-Haushalte. (according to – after the noun)", a: ["zufolge"] },
    { q: "„Hast du die Aufgabe verstanden?“ → Der Lehrer fragte, ob ich die Aufgabe verstanden ___.", a: [["hätte", "habe"]], e: "Strict rule: KI (ich) habe is identical to the indicative → KII hätte. In practice habe is also accepted." },
    { order: "Die Firma teilte mit, sie werde im nächsten Jahr neue Mitarbeiter einstellen.", en: "The company announced it would hire new employees next year." }
  ],
  game: {
    type: "match", title: "Direct → Indirect",
    instr: "Match the direct speech with the correct indirect version.",
    left: "Direkte Rede", right: "Indirekte Rede",
    pairs: [["„Ich bin müde.“", "Er sagt, er sei müde."], ["„Ich habe Hunger.“", "Er sagt, er habe Hunger."], ["„Ich komme später.“", "Er sagt, er komme später."],
            ["„Ich habe es gesehen.“", "Er sagt, er habe es gesehen."], ["„Ich bin gegangen.“", "Er sagt, er sei gegangen."], ["„Ich werde helfen.“", "Er sagt, er werde helfen."],
            ["„Kommst du?“", "Er fragt, ob ich komme."], ["„Warte!“", "Er sagt, ich solle warten."]]
  }
},

/* ================================================================ */
{
  id: "passiv2", level: "B2", icon: "🔧",
  title: "Passive Alternatives & Zustandspassiv",
  summary: "Das Problem lässt sich lösen / ist zu lösen / ist lösbar – and „ist geschlossen“ vs. „wird geschlossen“.",
  rules: `
<h3>Vorgangspassiv vs. Zustandspassiv</h3>
<table>
<tr><th></th><th>Form</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Vorgangspassiv</b> (process)</td><td>werden + participle</td><td>something is happening / being done</td><td>Die Tür <b>wird</b> um 20 Uhr <b>geschlossen</b>.</td></tr>
<tr class="hl"><td><b>Zustandspassiv</b> (state)</td><td>sein + participle</td><td>the result: the state after the action</td><td>Die Tür <b>ist</b> jetzt <b>geschlossen</b>.</td></tr>
</table>
<p class="formula">Das Restaurant <b>wird</b> renoviert. (work in progress) → Jetzt <b>ist</b> es renoviert. (finished)</p>
<table>
<tr><th>Tense</th><th>Zustandspassiv</th></tr>
<tr><td>Präsens</td><td>Der Tisch <b>ist</b> gedeckt.</td></tr>
<tr><td>Präteritum</td><td>Der Tisch <b>war</b> gedeckt.</td></tr>
<tr><td>with modal</td><td>Der Tisch <b>muss</b> um 19 Uhr gedeckt <b>sein</b>.</td></tr>
</table>

<h3>Passive alternatives (Passiversatzformen)</h3>
<p>German often expresses “can be done” or “must be done” without werden. These forms are very common in B2 texts and exams:</p>
<table>
<tr><th>Form</th><th>Meaning</th><th>Example</th><th>= Passive with modal</th></tr>
<tr><td><b>man</b> + active</td><td>neutral</td><td><b>Man</b> repariert das Auto.</td><td>Das Auto wird repariert.</td></tr>
<tr><td><b>sich lassen</b> + infinitive</td><td>can be done</td><td>Das Problem <b>lässt sich</b> leicht <b>lösen</b>.</td><td>… kann leicht gelöst werden.</td></tr>
<tr><td><b>sein + zu</b> + infinitive</td><td>can <i>or</i> must be done</td><td>Das Formular <b>ist</b> bis Freitag <b>abzugeben</b>.<br>Der Text <b>ist</b> leicht <b>zu verstehen</b>.</td><td>… muss abgegeben werden.<br>… kann leicht verstanden werden.</td></tr>
<tr><td>adjective in <b>-bar</b></td><td>can be done</td><td>Das Wasser ist nicht <b>trinkbar</b>.</td><td>… kann nicht getrunken werden.</td></tr>
<tr><td>some adjectives in <b>-lich</b></td><td>can be done</td><td>Seine Schrift ist kaum <b>lesbar</b> / <b>leserlich</b>. · Das ist <b>unverständlich</b>.</td><td>… kann kaum gelesen / nicht verstanden werden.</td></tr>
<tr><td><b>gehören</b> + participle (colloquial)</td><td>should / must be done</td><td>Das <b>gehört</b> verboten!</td><td>… müsste verboten werden.</td></tr>
</table>
<h3>-bar adjectives worth knowing</h3>
<table>
<tr><th>Adjective</th><th>Meaning</th><th>Adjective</th><th>Meaning</th></tr>
<tr><td>machbar</td><td>feasible</td><td>(un)vermeidbar</td><td>(un)avoidable</td></tr>
<tr><td>erreichbar</td><td>reachable</td><td>(un)lösbar</td><td>(in)soluble</td></tr>
<tr><td>essbar / trinkbar</td><td>edible / drinkable</td><td>(un)verzichtbar</td><td>(in)dispensable</td></tr>
<tr><td>(un)bezahlbar</td><td>(un)affordable</td><td>waschbar</td><td>washable</td></tr>
</table>
<p class="small">Not every adjective in -bar or -lich has this meaning: <i>dankbar</i> (grateful), <i>freundlich</i> (friendly).</p>
<div class="tip">The participle of the Zustandspassiv can also be an adjective before a noun: <i>die <b>geschlossene</b> Tür, das <b>renovierte</b> Haus</i> → see Participles.</div>
`,
  examples: [
    ["Die Geschäfte <b>werden</b> um 20 Uhr <b>geschlossen</b>.", "The shops are closed (= get closed) at 8 pm.", "process"],
    ["Sonntags <b>sind</b> die Geschäfte <b>geschlossen</b>.", "On Sundays the shops are closed.", "state"],
    ["Das Problem <b>lässt sich</b> leicht <b>lösen</b>.", "The problem can be solved easily."],
    ["Die Rechnung <b>ist</b> innerhalb von 14 Tagen <b>zu bezahlen</b>.", "The invoice must be paid within 14 days.", "sein + zu = must"],
    ["Seine Argumente <b>sind</b> gut <b>nachzuvollziehen</b>.", "His arguments are easy to follow.", "sein + zu = can"],
    ["Dieses Wasser ist nicht <b>trinkbar</b>.", "This water is not drinkable."],
    ["Der Plan ist leider nicht <b>machbar</b>.", "Unfortunately the plan isn't feasible."],
    ["Die Wohnung <b>ist</b> schon <b>vermietet</b>.", "The flat is already let."],
    ["Das <b>lässt sich</b> nicht <b>ändern</b>.", "That can't be changed."],
    ["Seine Handschrift ist kaum <b>leserlich</b>.", "His handwriting is barely legible."],
    ["Der Tisch <b>ist</b> schon <b>gedeckt</b>, wir können essen.", "The table is already laid, we can eat."],
    ["Solche Fehler <b>sind</b> leicht <b>zu vermeiden</b>.", "Such mistakes are easy to avoid."]
  ],
  easy: [
    { q: "Die Tür ___ geschlossen. (state: it is closed now)", o: ["ist", "wird", "wurde"] },
    { q: "Das Haus ___ gerade renoviert. (process)", o: ["wird", "ist", "hat"] },
    { q: "Das Problem lässt ___ leicht lösen.", o: ["sich", "es", "man"] },
    { q: "Das Wasser kann man trinken. = Das Wasser ist ___.", a: ["trinkbar"] },
    { q: "Das kann man machen. = Das ist ___.", a: ["machbar"] },
    { q: "Der Text ist leicht ___ verstehen.", a: ["zu"] },
    { q: "„Die Bank ist geschlossen.“ describes:", o: ["a state", "a process", "the future", "an order"] },
    { q: "Sonntags ___ die Geschäfte geschlossen. (state)", a: ["sind"] }
  ],
  medium: [
    { q: "Das Formular muss bis Freitag abgegeben werden. = Das Formular ist bis Freitag ___.", a: ["abzugeben"] },
    { q: "Das kann man nicht ändern. = Das lässt sich nicht ___.", a: ["ändern"] },
    { q: "Der Fehler kann vermieden werden. = Der Fehler ist ___.", a: ["vermeidbar"] },
    { q: "Man kann die Aufgabe lösen. = Die Aufgabe ist ___ ___.", a: ["zu", "lösen"] },
    { q: "Die Wohnung wurde letztes Jahr renoviert. Jetzt ___ sie renoviert.", a: ["ist"] },
    { q: "Das Paket kann nicht zugestellt werden. = Das Paket lässt ___ nicht ___.", a: ["sich", "zustellen"] },
    { q: "„Die Fenster sind zu putzen.“ means:", o: ["The windows must be cleaned.", "The windows are clean.", "The windows are being cleaned.", "The windows were cleaned."] },
    { q: "Which form means „can be done“ ONLY?", o: ["sich lassen + infinitive", "sein + zu + infinitive", "werden + participle", "sein + participle"], e: "sein + zu can mean can OR must; sich lassen always means can." },
    { order: "Das Problem lässt sich nur schwer lösen.", en: "The problem can only be solved with difficulty." }
  ],
  hard: [
    { q: "Die Rechnung muss innerhalb einer Woche bezahlt werden. = Die Rechnung ist innerhalb einer Woche ___ ___.", a: ["zu", "bezahlen"] },
    { q: "Seine Schrift kann man kaum lesen. = Seine Schrift ist kaum ___.", a: [["lesbar", "leserlich"]] },
    { q: "Man kann diese Kosten nicht vermeiden. = Diese Kosten sind ___.", a: ["unvermeidbar"] },
    { q: "Die Wohnungen in der Stadt kann man kaum bezahlen. = Die Wohnungen sind kaum ___.", a: ["bezahlbar"] },
    { q: "Das Ergebnis lässt sich nicht erklären. = Das Ergebnis ist nicht ___ ___.", a: ["zu", "erklären"] },
    { q: "Der Vertrag muss bis Montag unterschrieben ___. (Zustandspassiv with modal)", a: ["sein"] },
    { q: "Als wir ankamen, ___ der Tisch schon gedeckt. (state, past)", a: ["war"] },
    { q: "Which sentence is a Zustandspassiv?", o: ["Das Fenster ist geöffnet.", "Das Fenster wird geöffnet.", "Das Fenster wurde geöffnet.", "Man öffnet das Fenster."] },
    { q: "„Diese Regel ist zu beachten.“ =", o: ["Diese Regel muss beachtet werden.", "Diese Regel kann nicht beachtet werden.", "Diese Regel ist zu streng.", "Diese Regel wurde beachtet."] },
    { order: "Die Anmeldung ist bis zum 15. Mai beim Sekretariat abzugeben.", en: "The registration must be handed in at the office by 15 May." }
  ],
  game: {
    type: "match", title: "Same meaning",
    instr: "Match each passive sentence with an alternative that means the same.",
    left: "Passiv", right: "Alternative",
    pairs: [["Das kann gelöst werden.", "Das lässt sich lösen."], ["Das muss bezahlt werden.", "Das ist zu bezahlen."], ["Das kann getrunken werden.", "Das ist trinkbar."],
            ["Das kann nicht vermieden werden.", "Das ist unvermeidbar."], ["Das kann man leicht verstehen.", "Das ist leicht verständlich."], ["Das kann gemacht werden.", "Das ist machbar."]]
  }
},

/* ================================================================ */
{
  id: "zweiteilig", level: "B2", icon: "⚖️",
  title: "Two-Part Connectors",
  summary: "sowohl … als auch, weder … noch, nicht nur … sondern auch, je … desto, zwar … aber.",
  rules: `
<h3>The two-part connectors</h3>
<table>
<tr><th>Connector</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>sowohl … als auch</b></td><td>both … and</td><td>Er spricht <b>sowohl</b> Englisch <b>als auch</b> Französisch.</td></tr>
<tr><td><b>weder … noch</b></td><td>neither … nor</td><td>Ich habe <b>weder</b> Zeit <b>noch</b> Lust.</td></tr>
<tr><td><b>entweder … oder</b></td><td>either … or</td><td><b>Entweder</b> wir fahren mit dem Zug <b>oder</b> wir fliegen.</td></tr>
<tr><td><b>nicht nur … sondern auch</b></td><td>not only … but also</td><td>Das Hotel ist <b>nicht nur</b> billig, <b>sondern auch</b> sehr schön.</td></tr>
<tr><td><b>zwar … aber</b></td><td>admittedly … but</td><td>Die Wohnung ist <b>zwar</b> klein, <b>aber</b> sehr gemütlich.</td></tr>
<tr><td><b>einerseits … andererseits</b></td><td>on the one hand … on the other hand</td><td><b>Einerseits</b> verdiene ich gut, <b>andererseits</b> habe ich wenig Freizeit.</td></tr>
<tr><td><b>je … desto / umso</b></td><td>the … the</td><td><b>Je</b> mehr ich lerne, <b>desto</b> besser verstehe ich.</td></tr>
<tr><td><b>mal … mal</b> / <b>teils … teils</b></td><td>sometimes … sometimes / partly … partly</td><td>Das Wetter war <b>teils</b> sonnig, <b>teils</b> regnerisch.</td></tr>
</table>
<h3>Word order</h3>
<table>
<tr><th>Connector</th><th>Rule</th><th>Example</th></tr>
<tr><td>je … desto</td><td><b>je</b> + comparative → verb at the <b>end</b>; <b>desto</b> + comparative → verb directly after</td><td><b>Je</b> älter er <b>wird</b>, <b>desto</b> ruhiger <b>wird</b> er.</td></tr>
<tr><td>zwar … aber</td><td>zwar in position 1 (verb follows) or in the middle; aber = position 0</td><td><b>Zwar</b> ist das Auto alt, <b>aber</b> es fährt gut. / Das Auto ist <b>zwar</b> alt, <b>aber</b> …</td></tr>
<tr><td>einerseits … andererseits</td><td>both are adverbs: position 1 (verb follows) or middle</td><td><b>Einerseits</b> möchte ich reisen, <b>andererseits</b> fehlt mir das Geld.</td></tr>
<tr><td>entweder … oder</td><td>entweder: position 0 or 1; oder: position 0</td><td><b>Entweder</b> ich rufe dich an <b>oder</b> ich schreibe dir. / <b>Entweder</b> rufe ich dich an <b>oder</b> …</td></tr>
<tr><td>weder … noch</td><td>connects words or clauses; noch in a clause: position 1</td><td>Er hat <b>weder</b> angerufen <b>noch</b> hat er geschrieben.</td></tr>
<tr><td>sowohl … als auch / nicht nur … sondern auch</td><td>usually connect words or phrases</td><td><b>Sowohl</b> die Kinder <b>als auch</b> die Eltern waren begeistert.</td></tr>
</table>
<div class="tip">Verb agreement with <i>weder … noch</i> and <i>entweder … oder</i> is not fully fixed: agreement with the nearer subject and the plural are both common: <i>Weder ich noch meine Freunde <b>haben</b> Zeit. · Weder mein Bruder noch ich <b>können</b> kochen.</i> With <i>sowohl … als auch</i> the verb is usually plural: <i>Sowohl Anna als auch Tom <b>kommen</b>.</i></div>
<div class="tip warn"><b>weder … noch</b> is already negative – no extra <i>nicht</i>/<i>kein</i>: <i>Ich trinke <b>weder</b> Kaffee <b>noch</b> Tee.</i> (not: *keinen Kaffee)</div>
`,
  examples: [
    ["Sie spricht <b>sowohl</b> Spanisch <b>als auch</b> Portugiesisch.", "She speaks both Spanish and Portuguese."],
    ["Ich habe <b>weder</b> Hunger <b>noch</b> Durst.", "I'm neither hungry nor thirsty."],
    ["<b>Entweder</b> du kommst jetzt mit, <b>oder</b> du bleibst zu Hause.", "Either you come along now or you stay at home."],
    ["Die Stadt ist <b>nicht nur</b> schön, <b>sondern auch</b> sehr sicher.", "The city isn't only beautiful but also very safe."],
    ["Das Restaurant ist <b>zwar</b> teuer, <b>aber</b> das Essen ist ausgezeichnet.", "The restaurant is admittedly expensive, but the food is excellent."],
    ["<b>Je</b> früher wir losfahren, <b>desto</b> weniger Verkehr gibt es.", "The earlier we leave, the less traffic there is."],
    ["<b>Je</b> mehr man liest, <b>umso</b> größer wird der Wortschatz.", "The more you read, the bigger your vocabulary becomes."],
    ["<b>Einerseits</b> ist Homeoffice praktisch, <b>andererseits</b> fehlt der Kontakt zu Kollegen.", "On the one hand working from home is practical, on the other hand you miss contact with colleagues."],
    ["<b>Weder</b> mein Bruder <b>noch</b> ich können kochen.", "Neither my brother nor I can cook."],
    ["Das Wetter war <b>teils</b> sonnig, <b>teils</b> bewölkt.", "The weather was partly sunny, partly cloudy."],
    ["<b>Zwar</b> habe ich wenig Zeit, <b>aber</b> ich helfe dir gern.", "I don't have much time, but I'm happy to help you."]
  ],
  easy: [
    { q: "Er spricht sowohl Deutsch ___ Englisch.", o: ["als auch", "oder", "noch", "sondern auch"] },
    { q: "Ich habe weder Zeit ___ Geld.", o: ["noch", "oder", "als auch", "aber"] },
    { q: "Entweder wir gehen ins Kino ___ wir bleiben zu Hause.", o: ["oder", "noch", "aber", "sondern"] },
    { q: "Das Hotel ist nicht nur billig, ___ auch schön.", a: ["sondern"] },
    { q: "Die Wohnung ist zwar klein, ___ gemütlich.", a: ["aber"] },
    { q: "Je mehr ich übe, ___ besser spiele ich.", a: ["desto"] },
    { q: "„weder … noch“ means:", o: ["neither … nor", "either … or", "both … and", "not only … but also"] },
    { q: "Einerseits ist es teuer, ___ ist es sehr praktisch.", a: ["andererseits"] }
  ],
  medium: [
    { q: "Je älter er wird, desto ruhiger ___ er. (werden)", a: ["wird"] },
    { q: "Je mehr du ___, desto mehr weißt du. (lesen)", a: ["liest"], e: "je + comparative → verb at the end of the je-clause." },
    { q: "Zwar ___ das Auto alt, aber es fährt noch gut. (sein)", a: ["ist"], e: "zwar in position 1 → verb follows directly." },
    { q: "Ich trinke ___ Kaffee noch Tee. (neither)", a: ["weder"] },
    { q: "Sowohl meine Mutter als auch mein Vater ___ Lehrer. (sein)", a: ["sind"] },
    { q: "Which sentence is correct?", o: ["Je länger ich warte, desto nervöser werde ich.", "Je länger ich warte, desto ich werde nervöser.", "Je länger warte ich, desto nervöser werde ich.", "Je ich länger warte, desto werde ich nervöser."] },
    { q: "Which sentence is correct?", o: ["Ich habe weder Zeit noch Lust.", "Ich habe weder keine Zeit noch Lust.", "Ich habe nicht weder Zeit noch Lust.", "Ich habe weder Zeit oder Lust."] },
    { q: "Er ist ___ intelligent, ___ auch sehr fleißig. (not only … but also)", a: ["nicht nur", "sondern"] },
    { order: "Je früher wir losfahren, desto weniger Stau gibt es.", en: "The earlier we leave, the less traffic jam there is." }
  ],
  hard: [
    { q: "Combine: „Er hat nicht angerufen. Er hat auch nicht geschrieben.“ → Er hat ___ angerufen ___ geschrieben.", a: ["weder", "noch"] },
    { q: "Combine: „Das Essen ist gesund. Es schmeckt auch gut.“ → Das Essen ist ___ ___ gesund, sondern schmeckt auch gut.", a: ["nicht", "nur"] },
    { q: "Je mehr Menschen das Auto ___, ___ schlechter wird die Luft. (benutzen)", a: ["benutzen", "desto"] },
    { q: "Weder ich noch meine Kollegen ___ davon gewusst. (haben)", a: ["haben"], e: "The verb agrees with the nearer subject (meine Kollegen → plural)." },
    { q: "___ verdiene ich in der Stadt mehr, ___ sind die Mieten dort sehr hoch. (on the one hand … on the other hand)", a: ["Einerseits", "andererseits"] },
    { q: "Je höher die Preise sind, ___ weniger kaufen die Leute. (alternative to desto)", a: ["umso"] },
    { q: "Entweder ___ ich dich morgen an, oder ich schreibe dir eine Mail. (anrufen – entweder in position 1)", a: ["rufe"] },
    { q: "Das Wetter war ___ sonnig, ___ regnerisch. (partly … partly)", a: ["teils", "teils"] },
    { q: "Which connector expresses a concession (admitting something, then contrasting)?", o: ["zwar … aber", "sowohl … als auch", "je … desto", "entweder … oder"] },
    { order: "Zwar ist die Wohnung ziemlich klein, aber sie liegt sehr zentral.", en: "Admittedly the flat is quite small, but it is very central.", alt: ["Die Wohnung ist zwar ziemlich klein, aber sie liegt sehr zentral."] }
  ],
  game: {
    type: "match", title: "Find the partner",
    instr: "Match the first part of each connector with its second part.",
    left: "Part 1", right: "Part 2",
    pairs: [["sowohl …", "… als auch"], ["weder …", "… noch"], ["entweder …", "… oder"], ["nicht nur …", "… sondern auch"],
            ["zwar …", "… aber"], ["je …", "… desto"], ["einerseits …", "… andererseits"]]
  }
},

/* ================================================================ */
{
  id: "partizip", level: "B2", icon: "🧬",
  title: "Participles as Adjectives",
  summary: "das lachende Kind, das gekochte Ei, der seit Jahren in Berlin lebende Künstler.",
  rules: `
<h3>Partizip I and Partizip II</h3>
<table>
<tr><th></th><th>Form</th><th>Meaning</th><th>Example</th><th>= relative clause</th></tr>
<tr><td><b>Partizip I</b></td><td>infinitive + <b>-d</b></td><td>active, happening at the same time</td><td>das lach<b>end</b>e Kind</td><td>das Kind, das lacht</td></tr>
<tr><td><b>Partizip II</b></td><td>past participle</td><td>passive or completed</td><td>das <b>gekocht</b>e Ei · der <b>angekommen</b>e Zug</td><td>das Ei, das gekocht wurde · der Zug, der angekommen ist</td></tr>
</table>
<p>Before a noun, participles take normal <b>adjective endings</b>: <i>ein schlafend<b>es</b> Baby, mit kochend<b>em</b> Wasser, die reparierte<b>n</b> Autos</i>.</p>
<h3>More examples</h3>
<table>
<tr><th>Partizip I (active, ongoing)</th><th>Partizip II (passive, finished)</th></tr>
<tr><td>die steig<b>end</b>en Preise (prices that are rising)</td><td>die gestieg<b>en</b>en Preise (prices that have risen)</td></tr>
<tr><td>ein spann<b>end</b>es Buch (exciting)</td><td>ein gespannt<b>es</b> Publikum (excited, expectant)</td></tr>
<tr><td>der führ<b>end</b>e Hersteller (leading)</td><td>die geführt<b>e</b> Tour (guided)</td></tr>
<tr><td>die folg<b>end</b>en Fragen (the following)</td><td>das verlor<b>en</b>e Handy (lost)</td></tr>
</table>
<p>As adverbs (no ending): <i>Sie kam <b>lachend</b> ins Zimmer.</i> · <i>Er antwortete <b>lächelnd</b>.</i></p>

<h3>Extended participle attributes (B2 reading!)</h3>
<p>In written German, a whole relative clause can be put <b>between the article and the noun</b>. Read them from the outside in: article … noun first, then the middle.</p>
<table>
<tr><th>Relative clause</th><th>Extended attribute</th></tr>
<tr><td>der Künstler, <i>der seit Jahren in Berlin lebt</i></td><td>der <b>seit Jahren in Berlin lebende</b> Künstler</td></tr>
<tr><td>das Programm, <i>das von der Firma entwickelt wurde</i></td><td>das <b>von der Firma entwickelte</b> Programm</td></tr>
<tr><td>die Gäste, <i>die gestern angekommen sind</i></td><td>die <b>gestern angekommenen</b> Gäste</td></tr>
<tr><td>die Kinder, <i>die im Garten spielen</i></td><td>die <b>im Garten spielenden</b> Kinder</td></tr>
</table>
<div class="tip"><b>How to decode:</b> 1) find the article (der/die/das …) 2) jump to the noun 3) the participle just before the noun is the verb 4) everything in between belongs to it. Rewrite it as a relative clause in your head.</div>
<h3>zu + Partizip I: what must / can be done</h3>
<table>
<tr><th>Attribute</th><th>Meaning</th></tr>
<tr><td>das <b>zu lösende</b> Problem</td><td>the problem that must be solved (das gelöst werden muss)</td></tr>
<tr><td>die <b>zu erwartenden</b> Kosten</td><td>the costs that are to be expected</td></tr>
<tr><td>ein <b>nicht zu unterschätzender</b> Vorteil</td><td>an advantage that should not be underestimated</td></tr>
</table>
<h3>Participles as nouns</h3>
<p><i>der/die Reisende</i> (traveller), <i>der/die Studierende</i>, <i>der/die Vorsitzende</i> (chair), <i>der/die Angestellte</i> (employee), <i>der/die Verletzte</i> (injured person), <i>der/die Verwandte</i> (relative) – with adjective endings: <i>ein Angestellt<b>er</b>, die Angestellt<b>en</b></i>.</p>
`,
  examples: [
    ["Das <b>weinende</b> Kind sucht seine Mutter.", "The crying child is looking for its mother.", "Partizip I: active"],
    ["Ich esse gern <b>gekochte</b> Eier.", "I like eating boiled eggs.", "Partizip II: passive"],
    ["Wegen der <b>steigenden</b> Preise kaufen viele weniger.", "Because of the rising prices many people buy less."],
    ["Der <b>verspätete</b> Zug kam um 22 Uhr an.", "The delayed train arrived at 10 pm."],
    ["Sie kam <b>lachend</b> ins Zimmer.", "She came into the room laughing.", "adverb"],
    ["Beantworten Sie bitte die <b>folgenden</b> Fragen.", "Please answer the following questions."],
    ["Der <b>seit Jahren in Berlin lebende</b> Künstler stellt in Paris aus.", "The artist who has been living in Berlin for years is exhibiting in Paris."],
    ["Das <b>von der Firma entwickelte</b> Programm ist sehr erfolgreich.", "The program developed by the company is very successful."],
    ["Die <b>gestern angekommenen</b> Gäste wohnen im Hotel am Markt.", "The guests who arrived yesterday are staying at the hotel on the market square."],
    ["Das ist ein <b>nicht zu unterschätzendes</b> Problem.", "That is a problem not to be underestimated.", "zu + Partizip I"],
    ["Alle <b>Reisenden</b> müssen ihren Pass zeigen.", "All travellers must show their passport.", "participle as noun"],
    ["Bei dem Unfall gab es drei <b>Verletzte</b>.", "There were three injured people in the accident."]
  ],
  easy: [
    { q: "das Kind, das schläft = das ___ Kind", o: ["schlafende", "geschlafene", "schlafte", "schläfende"] },
    { q: "das Ei, das gekocht wurde = das ___ Ei", o: ["gekochte", "kochende", "kochte", "gekochende"] },
    { q: "Partizip I of „lachen“:", a: ["lachend"] },
    { q: "Partizip I of „spielen“:", a: ["spielend"] },
    { q: "die Preise, die steigen = die ___ Preise", a: ["steigenden"] },
    { q: "das Auto, das repariert wurde = das ___ Auto", a: ["reparierte"] },
    { q: "Partizip I expresses …", o: ["an active, ongoing action", "a finished passive action", "the future", "a wish"] },
    { q: "Bitte lesen Sie die ___ Fragen. (folgen)", a: ["folgenden"] }
  ],
  medium: [
    { q: "der Zug, der Verspätung hat = der ___ Zug (verspäten)", a: ["verspätete"] },
    { q: "mit ___ Wasser (kochen – Partizip I, Dat., no article)", a: ["kochendem"] },
    { q: "das Handy, das verloren wurde = das ___ Handy", a: ["verlorene"] },
    { q: "Er antwortete ___. (lächeln – adverb)", a: ["lächelnd"] },
    { q: "die Gäste, die angekommen sind = die ___ Gäste", a: ["angekommenen"] },
    { q: "Ein Buch, das spannt (fesselt), ist ein ___ Buch.", a: ["spannendes"] },
    { q: "Which means „the prices that have risen“?", o: ["die gestiegenen Preise", "die steigenden Preise", "die steigende Preise", "die gestiegene Preise"] },
    { q: "Alle ___ müssen den Pass zeigen. (reisen – as noun)", a: ["Reisenden"] },
    { order: "Die im Garten spielenden Kinder sind sehr laut.", en: "The children playing in the garden are very loud." }
  ],
  hard: [
    { q: "der Künstler, der seit Jahren in Berlin lebt = der seit Jahren in Berlin ___ Künstler", a: ["lebende"] },
    { q: "das Programm, das von der Firma entwickelt wurde = das von der Firma ___ Programm", a: ["entwickelte"] },
    { q: "Rewrite: „die gestern verkauften Tickets“ = die Tickets, ___ gestern verkauft ___", a: ["die", "wurden"] },
    { q: "das Problem, das gelöst werden muss = das zu ___ Problem", a: ["lösende"] },
    { q: "die Kosten, die zu erwarten sind = die zu ___ Kosten", a: ["erwartenden"] },
    { q: "ein Vorteil, der nicht unterschätzt werden darf = ein nicht zu ___ Vorteil", a: ["unterschätzender"] },
    { q: "In „der von vielen Experten seit Langem geforderte Ausbau“, what is the noun?", o: ["Ausbau", "Experten", "Langem", "geforderte"] },
    { q: "Bei dem Unfall wurden zwei Personen verletzt. → Es gab zwei ___.", a: ["Verletzte"] },
    { q: "Which is a correct extended attribute?", o: ["die vor zwei Jahren eröffnete Bibliothek", "die eröffnete vor zwei Jahren Bibliothek", "die Bibliothek vor zwei Jahren eröffnete", "die vor zwei Jahren eröffnende Bibliothek (= opened)"] },
    { order: "Der vor zwei Jahren gebaute Bahnhof ist schon wieder zu klein.", en: "The station built two years ago is already too small again." }
  ],
  game: {
    type: "sort", title: "Partizip I or II?",
    instr: "Is the participle active/ongoing (Partizip I) or passive/finished (Partizip II)?",
    buckets: ["Partizip I", "Partizip II"],
    items: [["das lachende Kind", "Partizip I"], ["das gekochte Ei", "Partizip II"], ["die steigenden Preise", "Partizip I"], ["der reparierte Wagen", "Partizip II"],
            ["ein spannendes Buch", "Partizip I"], ["die verlorene Brieftasche", "Partizip II"], ["kochendes Wasser", "Partizip I"], ["die gestohlenen Bilder", "Partizip II"],
            ["der führende Anbieter", "Partizip I"], ["das geöffnete Fenster", "Partizip II"], ["die folgenden Fragen", "Partizip I"], ["der angekommene Zug", "Partizip II"]]
  }
},

/* ================================================================ */
{
  id: "nomverb", level: "B2", icon: "🏛️",
  title: "Nominal Style & Noun-Verb Collocations",
  summary: "Nach der Ankunft statt nachdem er angekommen war; eine Entscheidung treffen, zur Verfügung stehen.",
  rules: `
<h3>Verbal style and nominal style</h3>
<p>Spoken German prefers <b>verbs and clauses</b>; formal written German (reports, academic texts, the B2 exam) often uses <b>nouns and prepositions</b>. You must understand both and switch between them.</p>
<table>
<tr><th>Verbal style (clause)</th><th>Nominal style (preposition + noun)</th></tr>
<tr><td><b>Weil</b> es stark <b>regnete</b>, …</td><td><b>Wegen</b> des starken Regens …</td></tr>
<tr><td><b>Obwohl</b> er krank <b>war</b>, …</td><td><b>Trotz</b> seiner Krankheit …</td></tr>
<tr><td><b>Nachdem</b> er <b>angekommen war</b>, …</td><td><b>Nach</b> seiner Ankunft …</td></tr>
<tr><td><b>Bevor</b> wir <b>abfahren</b>, …</td><td><b>Vor</b> unserer Abfahrt …</td></tr>
<tr><td><b>Während</b> sie <b>studierte</b>, …</td><td><b>Während</b> ihres Studiums …</td></tr>
<tr><td><b>Wenn</b> es <b>regnet</b>, …</td><td><b>Bei</b> Regen …</td></tr>
<tr><td><b>Um</b> Energie <b>zu sparen</b>, …</td><td><b>Zum</b> Sparen von Energie … / <b>Zur</b> Energieeinsparung …</td></tr>
<tr><td><b>Indem</b> man Sport <b>treibt</b>, …</td><td><b>Durch</b> Sport …</td></tr>
<tr><td><b>Falls</b> Probleme <b>auftreten</b>, …</td><td><b>Im Falle von</b> Problemen … / <b>Bei</b> Problemen …</td></tr>
<tr><td><b>Seit</b> sie <b>umgezogen ist</b>, …</td><td><b>Seit</b> ihrem Umzug …</td></tr>
</table>
<h3>How nouns are formed from verbs</h3>
<table>
<tr><th>Pattern</th><th>Examples</th></tr>
<tr><td>verb stem + <b>-ung</b> (feminine)</td><td>entscheiden → die Entscheidung, bewerben → die Bewerbung, verbessern → die Verbesserung, erfahren → die Erfahrung</td></tr>
<tr><td>infinitive as noun (neuter)</td><td>lesen → das Lesen, essen → das Essen, rauchen → das Rauchen</td></tr>
<tr><td>verb stem (often with vowel change, masculine)</td><td>besuchen → der Besuch, anfangen → der Anfang, verlieren → der Verlust, beginnen → der Beginn, schlafen → der Schlaf, fliegen → der Flug</td></tr>
<tr><td>-t / -e / other (often feminine)</td><td>ankommen → die Ankunft, abfahren → die Abfahrt, helfen → die Hilfe, sprechen → die Sprache</td></tr>
</table>
<p class="small">These are common patterns, not rules: which noun belongs to a verb (and its gender) cannot be predicted, so learn the noun together with the verb.</p>
<p class="small">Subjects become genitive or possessives: <i>der Zug kommt an → <b>die Ankunft des Zuges</b></i>; <i>er kommt an → <b>seine Ankunft</b></i>. Objects become genitive or <i>von</i>: <i>Energie sparen → <b>das Sparen von Energie</b> / <b>die Einsparung der Energie</b></i>. Adverbs become adjectives: <i>es regnet stark → <b>der starke Regen</b></i>.</p>

<h3>Noun-verb collocations (Nomen-Verb-Verbindungen)</h3>
<p>Fixed combinations of a noun and a “light” verb. The meaning lies mainly in the noun. Learn them as one unit:</p>
<table>
<tr><th>Collocation</th><th>= simple verb</th><th>Example</th></tr>
<tr><td>eine Entscheidung <b>treffen</b></td><td>entscheiden</td><td>Wir müssen bald eine Entscheidung treffen.</td></tr>
<tr><td>eine Frage <b>stellen</b> / einen Antrag <b>stellen</b></td><td>fragen / beantragen</td><td>Darf ich eine Frage stellen?</td></tr>
<tr><td>zur Verfügung <b>stehen</b> / <b>stellen</b></td><td>verfügbar sein / bereitstellen</td><td>Ich stehe Ihnen gern zur Verfügung.</td></tr>
<tr><td>in Frage <b>kommen</b></td><td>möglich sein</td><td>Das kommt nicht in Frage!</td></tr>
<tr><td>Rücksicht <b>nehmen</b> auf</td><td>berücksichtigen</td><td>Bitte nehmen Sie Rücksicht auf die Nachbarn.</td></tr>
<tr><td>Kritik <b>üben</b> an</td><td>kritisieren</td><td>Die Opposition übte scharfe Kritik an dem Plan.</td></tr>
<tr><td>in Kraft <b>treten</b></td><td>gültig werden</td><td>Das Gesetz tritt im Januar in Kraft.</td></tr>
<tr><td>zum Ausdruck <b>bringen</b></td><td>ausdrücken</td><td>Er brachte seine Enttäuschung zum Ausdruck.</td></tr>
<tr><td>in Anspruch <b>nehmen</b></td><td>nutzen, beanspruchen</td><td>Die Arbeit nimmt viel Zeit in Anspruch.</td></tr>
<tr><td>eine Rolle <b>spielen</b></td><td>wichtig sein</td><td>Geld spielt keine Rolle.</td></tr>
<tr><td>Einfluss <b>nehmen</b> auf / <b>haben</b> auf</td><td>beeinflussen</td><td>Eltern haben großen Einfluss auf ihre Kinder.</td></tr>
<tr><td>in Betracht <b>ziehen</b></td><td>erwägen</td><td>Wir ziehen einen Umzug in Betracht.</td></tr>
<tr><td>Maßnahmen <b>ergreifen</b></td><td>handeln</td><td>Die Regierung muss Maßnahmen ergreifen.</td></tr>
<tr><td>Bescheid <b>sagen</b> / <b>geben</b></td><td>informieren</td><td>Sag mir bitte Bescheid, wenn du ankommst.</td></tr>
<tr><td>sich Mühe <b>geben</b></td><td>sich anstrengen</td><td>Er hat sich viel Mühe gegeben.</td></tr>
<tr><td>Abschied <b>nehmen</b> von</td><td>sich verabschieden</td><td>Wir nahmen Abschied von unseren Freunden.</td></tr>
<tr><td>zur Sprache <b>bringen</b> / <b>kommen</b></td><td>ansprechen / angesprochen werden</td><td>Das Thema kam in der Sitzung zur Sprache.</td></tr>
<tr><td>Verantwortung <b>übernehmen</b> / <b>tragen</b></td><td>verantwortlich sein</td><td>Wer trägt die Verantwortung dafür?</td></tr>
</table>
`,
  examples: [
    ["<b>Wegen des starken Regens</b> wurde das Konzert abgesagt.", "Because of the heavy rain the concert was cancelled.", "= Weil es stark regnete, …"],
    ["<b>Nach seiner Ankunft</b> rief er sofort seine Mutter an.", "After his arrival he immediately called his mother."],
    ["<b>Trotz ihrer Erkältung</b> ging sie zur Arbeit.", "Despite her cold she went to work."],
    ["<b>Während des Studiums</b> habe ich in einem Café gejobbt.", "During my studies I had a job in a café."],
    ["<b>Bei Regen</b> findet die Veranstaltung in der Halle statt.", "If it rains, the event takes place in the hall."],
    ["<b>Durch regelmäßiges Training</b> kann man seine Gesundheit verbessern.", "Through regular training you can improve your health."],
    ["Wir müssen bis Freitag eine <b>Entscheidung treffen</b>.", "We have to make a decision by Friday."],
    ["Für Rückfragen <b>stehe</b> ich Ihnen gern <b>zur Verfügung</b>.", "I'm happy to answer any further questions.", "formal letter phrase"],
    ["Ein Umzug ins Ausland <b>kommt</b> für mich nicht <b>in Frage</b>.", "Moving abroad is out of the question for me."],
    ["Das neue Gesetz <b>tritt</b> am 1. Januar <b>in Kraft</b>.", "The new law comes into force on 1 January."],
    ["Geld <b>spielt</b> bei dieser Entscheidung keine <b>Rolle</b>.", "Money plays no role in this decision."],
    ["Sag mir bitte <b>Bescheid</b>, wenn du angekommen bist.", "Please let me know when you've arrived."]
  ],
  easy: [
    { q: "eine Entscheidung ___", o: ["treffen", "machen", "stellen", "nehmen"] },
    { q: "eine Frage ___", o: ["stellen", "treffen", "machen", "geben"] },
    { q: "Geld spielt keine ___.", o: ["Rolle", "Frage", "Entscheidung", "Kraft"] },
    { q: "Sag mir bitte ___, wenn du kommst.", a: ["Bescheid"] },
    { q: "ankommen → die ___", a: ["Ankunft"] },
    { q: "entscheiden → die ___", a: ["Entscheidung"] },
    { q: "Weil es regnet = ___ des Regens", a: ["Wegen"] },
    { q: "Er hat sich viel Mühe ___.", a: ["gegeben"] }
  ],
  medium: [
    { q: "Obwohl er krank war = ___ seiner Krankheit", a: ["Trotz"] },
    { q: "Nachdem sie angekommen war = Nach ___ Ankunft", a: ["ihrer"] },
    { q: "Bevor wir abfahren = Vor unserer ___", a: ["Abfahrt"] },
    { q: "Wenn es regnet = ___ Regen", a: ["Bei"] },
    { q: "Ich stehe Ihnen gern zur ___.", a: ["Verfügung"] },
    { q: "Das Gesetz tritt im Mai in ___.", a: ["Kraft"] },
    { q: "Das kommt nicht in ___! (= impossible)", a: ["Frage"] },
    { q: "Bitte nehmen Sie ___ auf die anderen Gäste.", a: ["Rücksicht"] },
    { q: "besuchen → der ___", a: ["Besuch"] },
    { order: "Wegen des starken Verkehrs kamen wir zu spät.", en: "Because of the heavy traffic we were late.", alt: ["Wir kamen wegen des starken Verkehrs zu spät."] }
  ],
  hard: [
    { q: "Während sie studierte = Während ___ ___", a: ["ihres", "Studiums"] },
    { q: "Indem man regelmäßig trainiert = ___ regelmäßiges Training", a: ["Durch"] },
    { q: "Um Energie zu sparen = ___ Einsparung von Energie", a: ["Zur"] },
    { q: "Nachdem der Zug angekommen war = Nach der Ankunft ___ ___", a: ["des", "Zuges"] },
    { q: "Seit sie umgezogen ist = Seit ___ ___", a: ["ihrem", "Umzug"] },
    { q: "Die Opposition übte scharfe ___ an dem Plan.", a: ["Kritik"] },
    { q: "Die Arbeit nimmt viel Zeit in ___.", a: ["Anspruch"] },
    { q: "Er brachte seine Dankbarkeit zum ___.", a: ["Ausdruck"] },
    { q: "Die Regierung muss dringend Maßnahmen ___.", o: ["ergreifen", "treffen", "stellen", "nehmen"] },
    { q: "Which is the nominal style of „Weil die Mieten stark gestiegen sind, …“?", o: ["Wegen des starken Anstiegs der Mieten …", "Wegen die Mieten stark gestiegen …", "Trotz des Anstiegs der Mieten …", "Bei den gestiegenen stark Mieten …"] },
    { order: "Nach Abschluss des Studiums möchte sie ins Ausland gehen.", en: "After finishing her studies she would like to go abroad.", alt: ["Sie möchte nach Abschluss des Studiums ins Ausland gehen."] }
  ],
  game: {
    type: "match", title: "Noun + Verb",
    instr: "Match the noun with the verb it is used with.",
    left: "Nomen", right: "Verb",
    pairs: [["eine Entscheidung", "treffen"], ["eine Frage", "stellen"], ["zur Verfügung", "stehen"], ["in Kraft", "treten"],
            ["Rücksicht", "nehmen"], ["Kritik", "üben"], ["eine Rolle", "spielen"], ["in Betracht", "ziehen"], ["Maßnahmen", "ergreifen"]]
  }
},

/* ================================================================ */
{
  id: "vermutung", level: "B2", icon: "🔮",
  title: "Assumptions: Futur & Subjective Modals",
  summary: "Er wird wohl krank sein. Er muss den Zug verpasst haben. Er soll sehr reich sein.",
  rules: `
<h3>Futur I: future and assumptions</h3>
<p>Form: <b>werden</b> + infinitive. It is used for promises/predictions about the future and, very often, for <b>assumptions about the present</b> (with <i>wohl, wahrscheinlich, sicher</i>).</p>
<table>
<tr><th>Use</th><th>Example</th></tr>
<tr><td>future (plan, prediction, promise)</td><td>Ich <b>werde</b> dich morgen <b>anrufen</b>. · Es <b>wird</b> morgen <b>regnen</b>.</td></tr>
<tr><td>assumption about the present</td><td>Wo ist Tom? – Er <b>wird</b> wohl noch im Büro <b>sein</b>.</td></tr>
</table>
<h3>Futur II: assumptions about the past</h3>
<p>Form: <b>werden</b> + participle + <b>haben / sein</b>.</p>
<table>
<tr><th>Use</th><th>Example</th></tr>
<tr><td>assumption about the past</td><td>Er ist nicht da. Er <b>wird</b> den Zug <b>verpasst haben</b>. · Sie <b>wird</b> schon <b>nach Hause gegangen sein</b>.</td></tr>
<tr><td>completed in the future (rare)</td><td>Bis Freitag <b>werde</b> ich das Buch <b>gelesen haben</b>.</td></tr>
</table>

<h3>Modal verbs for assumptions – the certainty scale</h3>
<table>
<tr><th>Certainty</th><th>Modal verb</th><th>Example (present)</th><th>Adverb equivalent</th></tr>
<tr><td>≈ 100%</td><td><b>muss</b></td><td>Er <b>muss</b> krank sein. (All signs show it.)</td><td>bestimmt, sicher(lich)</td></tr>
<tr><td>≈ 90%</td><td><b>wird</b> (wohl)</td><td>Er <b>wird</b> wohl krank sein.</td><td>wohl, vermutlich</td></tr>
<tr><td>≈ 75%</td><td><b>dürfte</b></td><td>Er <b>dürfte</b> krank sein.</td><td>wahrscheinlich</td></tr>
<tr><td>≈ 50%</td><td><b>kann / könnte</b></td><td>Er <b>könnte</b> krank sein.</td><td>vielleicht, möglicherweise</td></tr>
<tr><td>≈ 0%</td><td><b>kann nicht</b></td><td>Er <b>kann nicht</b> krank sein, ich habe ihn eben beim Joggen gesehen.</td><td>auf keinen Fall</td></tr>
</table>
<p class="small">The percentages are only a rough teaching aid to show the order from more to less certain. They are not exact values.</p>
<h3>Assumptions about the past: modal + participle + haben/sein</h3>
<table>
<tr><th>Example</th><th>Meaning</th></tr>
<tr><td>Er <b>muss</b> den Zug <b>verpasst haben</b>.</td><td>He must have missed the train.</td></tr>
<tr><td>Sie <b>könnte</b> schon <b>gegangen sein</b>.</td><td>She might have left already.</td></tr>
<tr><td>Das <b>kann</b> er nicht <b>gewusst haben</b>.</td><td>He can't have known that.</td></tr>
<tr><td>Der Brief <b>dürfte</b> gestern <b>angekommen sein</b>.</td><td>The letter probably arrived yesterday.</td></tr>
</table>
<h3>sollen and wollen: reported claims</h3>
<table>
<tr><th>Verb</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>sollen</b></td><td>it is said / reportedly (others say it)</td><td>Der Film <b>soll</b> sehr gut sein. · Er <b>soll</b> im Lotto gewonnen haben.</td></tr>
<tr><td><b>wollen</b></td><td>claims (the person says it about themselves – doubtful)</td><td>Er <b>will</b> perfekt Chinesisch sprechen. · Sie <b>will</b> nichts gesehen haben.</td></tr>
</table>
<div class="tip warn">Careful: <i>Er <b>muss</b> zu Hause sein.</i> can mean “he has to be at home” (obligation) or “he must be at home” (assumption). The context decides. <i>Er <b>dürfte</b> zu Hause sein</i> is an assumption. (<i>dürfte</i> can also be the Konjunktiv II of dürfen, „would be allowed“: <i>Wenn er dürfte, käme er mit.</i>)</div>
`,
  examples: [
    ["Ich <b>werde</b> dir nächste Woche <b>schreiben</b>.", "I'll write to you next week.", "future"],
    ["Wo ist Anna? – Sie <b>wird</b> wohl noch beim Arzt <b>sein</b>.", "Where's Anna? – She's probably still at the doctor's.", "assumption: present"],
    ["Peter ist noch nicht da. Er <b>wird</b> den Bus <b>verpasst haben</b>.", "Peter isn't here yet. He has probably missed the bus.", "Futur II: past"],
    ["Das Licht ist an. Sie <b>muss</b> zu Hause <b>sein</b>.", "The light is on. She must be at home."],
    ["Er <b>dürfte</b> etwa 40 Jahre alt <b>sein</b>.", "He's probably about 40 years old."],
    ["Das <b>könnte</b> die Lösung <b>sein</b>.", "That could be the solution."],
    ["Das <b>kann nicht</b> wahr <b>sein</b>!", "That can't be true!"],
    ["Der Täter <b>muss</b> durch das Fenster <b>gekommen sein</b>.", "The perpetrator must have come in through the window."],
    ["Der neue Film <b>soll</b> sehr spannend <b>sein</b>.", "The new film is said to be very exciting."],
    ["Er <b>will</b> den Unfall nicht <b>gesehen haben</b>.", "He claims not to have seen the accident."],
    ["Sie <b>könnte</b> die Nachricht noch nicht <b>gelesen haben</b>.", "She might not have read the message yet."],
    ["Bis Juni <b>werde</b> ich die Prüfung <b>bestanden haben</b>.", "By June I will have passed the exam.", "Futur II: completed in the future"]
  ],
  easy: [
    { q: "Ich ___ dich morgen anrufen. (future)", o: ["werde", "würde", "wurde", "will"] },
    { q: "Er ist nicht hier. Er ___ wohl krank sein.", o: ["wird", "wurde", "würde", "war"] },
    { q: "Das Licht ist an. Sie ___ zu Hause sein. (≈100%)", o: ["muss", "könnte", "soll", "will"] },
    { q: "Vielleicht ist er krank. = Er ___ krank sein.", o: ["könnte", "muss", "will", "wird"] },
    { q: "Das ___ nicht wahr sein! (impossible)", a: ["kann"] },
    { q: "Man sagt, der Film ist gut. = Der Film ___ gut sein.", a: ["soll"] },
    { q: "Futur I = werden + ___", o: ["infinitive", "participle", "zu + infinitive", "Konjunktiv"] },
    { q: "Es ___ morgen regnen. (prediction)", a: ["wird"] }
  ],
  medium: [
    { q: "Wahrscheinlich ist er im Büro. = Er ___ im Büro sein. (≈75%)", a: ["dürfte"] },
    { q: "Er sagt, er spricht fünf Sprachen (but I doubt it). = Er ___ fünf Sprachen sprechen.", a: ["will"] },
    { q: "Futur II: Sie ___ den Zug verpasst ___.", a: ["wird", "haben"] },
    { q: "Futur II: Er ___ schon nach Hause gegangen ___.", a: ["wird", "sein"] },
    { q: "Sicher hat er den Termin vergessen. = Er muss den Termin ___ ___.", a: ["vergessen", "haben"] },
    { q: "Vielleicht ist sie schon abgefahren. = Sie könnte schon abgefahren ___.", a: ["sein"] },
    { q: "Which expresses the HIGHEST certainty?", o: ["Er muss krank sein.", "Er dürfte krank sein.", "Er könnte krank sein.", "Er soll krank sein."] },
    { q: "„Der Minister soll zurückgetreten sein.“ means:", o: ["It is reported that the minister has resigned.", "The minister should resign.", "The minister wants to resign.", "The minister must resign."] },
    { order: "Er wird wohl den letzten Bus verpasst haben.", en: "He has probably missed the last bus." }
  ],
  hard: [
    { q: "Rewrite: „Wahrscheinlich hat sie die Mail nicht gelesen.“ → Sie ___ die Mail nicht gelesen ___. (dürfen)", a: ["dürfte", "haben"] },
    { q: "Rewrite: „Ich bin sicher, dass der Dieb durch das Fenster gekommen ist.“ → Der Dieb ___ durch das Fenster gekommen ___.", a: ["muss", "sein"] },
    { q: "Rewrite: „Es ist unmöglich, dass er das gewusst hat.“ → Er ___ das nicht gewusst ___.", a: ["kann", "haben"] },
    { q: "Rewrite: „Man sagt, dass er im Lotto gewonnen hat.“ → Er ___ im Lotto gewonnen ___.", a: ["soll", "haben"] },
    { q: "Rewrite: „Sie behauptet, dass sie nichts gesehen hat.“ → Sie ___ nichts gesehen ___.", a: ["will", "haben"] },
    { q: "Rewrite (Futur I): „Vermutlich ist er schon zu Hause.“ → Er ___ schon zu Hause ___.", a: ["wird", "sein"] },
    { q: "Bis morgen ___ ich den Bericht ___ haben. (fertig schreiben → Futur II)", a: ["werde", "geschrieben"] },
    { q: "Which sentence is an OBLIGATION, not an assumption?", o: ["Du musst um acht im Büro sein, sonst gibt es Ärger.", "Das Licht ist an, er muss zu Hause sein.", "Er muss den Zug verpasst haben.", "Sie muss sehr müde sein, sie hat nicht geschlafen."] },
    { q: "Er dürfte etwa 50 Jahre alt ___.", a: ["sein"] },
    { order: "Sie könnte die Nachricht noch nicht gelesen haben.", en: "She might not have read the message yet." }
  ],
  game: {
    type: "sort", title: "How sure?",
    instr: "Sort the sentences by certainty.",
    buckets: ["almost sure", "probable", "possible", "impossible", "hearsay / claim"],
    items: [["Er muss krank sein.", "almost sure"], ["Er dürfte krank sein.", "probable"], ["Er könnte krank sein.", "possible"], ["Er kann nicht krank sein.", "impossible"],
            ["Er soll krank sein.", "hearsay / claim"], ["Er will krank sein.", "hearsay / claim"], ["Er wird wohl krank sein.", "probable"], ["Vielleicht ist er krank.", "possible"],
            ["Er ist bestimmt krank.", "almost sure"], ["Das kann nicht stimmen.", "impossible"]]
  }
},

/* ================================================================ */
{
  id: "konnektoren", level: "B2", icon: "🧠",
  title: "Advanced Connectors & Prepositions",
  summary: "da, zumal, sodass, indem, falls, wohingegen, obgleich – and their prepositional twins.",
  rules: `
<h3>Connectors by meaning</h3>
<p>At B2 you are expected to express relations precisely and vary your language. Each meaning can be expressed with a <b>conjunction</b> (verb at the end), an <b>adverb</b> (if it is in position 1, the verb follows) or a <b>preposition</b> (+ noun).</p>
<table>
<tr><th>Meaning</th><th>Conjunction (verb at end)</th><th>Adverb (position 1 or middle)</th><th>Preposition + noun</th></tr>
<tr><td><b>cause</b> (kausal)</td><td>weil, da, zumal</td><td>nämlich (middle), denn (pos. 0)</td><td>wegen, aufgrund (Gen.), aus (Dat.: aus Angst), vor (Dat.: vor Freude)</td></tr>
<tr><td><b>consequence</b> (konsekutiv)</td><td>sodass, so … dass</td><td>deshalb, daher, folglich, infolgedessen</td><td>infolge (Gen.)</td></tr>
<tr><td><b>concession</b> (konzessiv)</td><td>obwohl, obgleich, auch wenn, wenngleich</td><td>trotzdem, dennoch, allerdings</td><td>trotz (Gen.), ungeachtet (Gen.)</td></tr>
<tr><td><b>means/way</b> (modal)</td><td>indem, dadurch dass</td><td>dadurch, so</td><td>durch (Akk.), mittels (Gen.)</td></tr>
<tr><td><b>condition</b> (konditional)</td><td>wenn, falls, sofern</td><td>sonst, andernfalls</td><td>bei (Dat.), im Falle (Gen.), ohne (Akk.)</td></tr>
<tr><td><b>contrast</b> (adversativ)</td><td>während, wohingegen</td><td>dagegen, hingegen, jedoch</td><td>im Gegensatz zu (Dat.)</td></tr>
<tr><td><b>purpose</b> (final)</td><td>damit, um … zu</td><td>dafür, dazu</td><td>zu / zum / zur (Dat.), für (Akk.), zwecks (Gen.)</td></tr>
</table>
<h3>Key differences</h3>
<table>
<tr><th>Pair</th><th>Difference</th><th>Example</th></tr>
<tr><td>weil / da</td><td><b>da</b>: often for a reason the listener already knows; often at the beginning (a tendency – in many sentences both are possible)</td><td><b>Da</b> du ja schon Bescheid weißt, muss ich nichts erklären.</td></tr>
<tr><td>zumal</td><td>adds a further, stronger reason (especially since)</td><td>Ich bleibe zu Hause, <b>zumal</b> es auch noch regnet.</td></tr>
<tr><td>sodass / so … dass</td><td>consequence; <i>so</i> stands before the adjective</td><td>Es regnete stark, <b>sodass</b> das Spiel ausfiel. · Es war <b>so</b> laut, <b>dass</b> ich nichts hörte.</td></tr>
<tr><td>indem</td><td>answers <b>Wie?</b> (by doing)</td><td>Man lernt eine Sprache am besten, <b>indem</b> man sie spricht.</td></tr>
<tr><td>falls / sofern</td><td>falls = in case; sofern = provided that</td><td><b>Falls</b> du Hilfe brauchst, ruf mich an. · <b>Sofern</b> das Wetter mitspielt, grillen wir.</td></tr>
<tr><td>während / wohingegen</td><td>here: contrast, not time</td><td>Mein Bruder liebt Sport, <b>während</b> ich lieber lese.</td></tr>
<tr><td>trotzdem / dennoch</td><td>same meaning, dennoch is more formal</td><td>Das Risiko war groß. <b>Dennoch</b> wagten sie es.</td></tr>
</table>
<h3>Typical transformations (exam!)</h3>
<table>
<tr><th>Clause</th><th>Nominal</th></tr>
<tr><td><b>Da</b> die Nachfrage <b>gestiegen ist</b>, …</td><td><b>Aufgrund der</b> gestiegenen Nachfrage …</td></tr>
<tr><td>…, <b>sodass</b> viele Flüge <b>ausfielen</b>.</td><td><b>Infolge des</b> Streiks fielen viele Flüge aus.</td></tr>
<tr><td><b>Obwohl</b> die Kritik groß <b>war</b>, …</td><td><b>Trotz der</b> großen Kritik …</td></tr>
<tr><td><b>Indem</b> man Müll <b>trennt</b>, …</td><td><b>Durch</b> Mülltrennung …</td></tr>
<tr><td><b>Falls</b> es <b>brennt</b>, …</td><td><b>Im Falle eines</b> Brandes … / <b>Bei</b> Feuer …</td></tr>
<tr><td><b>Wenn</b> man keine Hilfe <b>hat</b>, …</td><td><b>Ohne</b> Hilfe …</td></tr>
</table>
<div class="tip">Writing tip: vary your connectors (<i>zudem, darüber hinaus, allerdings, folglich, im Gegensatz dazu</i>) instead of repeating the same one. Precise links make an argument easier to follow.</div>
`,
  examples: [
    ["<b>Da</b> ich kein Auto habe, fahre ich mit dem Rad zur Arbeit.", "As I don't have a car, I cycle to work."],
    ["Ich gehe heute nicht aus, <b>zumal</b> ich morgen früh aufstehen muss.", "I'm not going out today, especially since I have to get up early tomorrow."],
    ["Es hat die ganze Nacht geschneit, <b>sodass</b> die Straßen gesperrt waren.", "It snowed all night, so that the roads were closed."],
    ["Der Vortrag war <b>so</b> langweilig, <b>dass</b> einige Zuhörer einschliefen.", "The talk was so boring that some listeners fell asleep."],
    ["Man kann Energie sparen, <b>indem</b> man die Heizung herunterdreht.", "You can save energy by turning down the heating."],
    ["<b>Falls</b> Sie Fragen haben, wenden Sie sich bitte an die Rezeption.", "If you have any questions, please contact reception."],
    ["Im Norden regnet es, <b>während</b> im Süden die Sonne scheint.", "It's raining in the north, whereas the sun is shining in the south.", "contrast"],
    ["Die Aufgabe war schwierig. <b>Dennoch</b> haben alle sie gelöst.", "The task was difficult. Nevertheless everyone solved it."],
    ["<b>Aufgrund der</b> hohen Nachfrage sind die Tickets ausverkauft.", "Due to the high demand the tickets are sold out."],
    ["<b>Infolge des</b> Unwetters fielen viele Züge aus.", "As a result of the storm many trains were cancelled."],
    ["Sie zitterte <b>vor</b> Kälte.", "She was shivering with cold.", "vor + Dativ: involuntary cause"],
    ["Er hat <b>aus</b> Angst nichts gesagt.", "He said nothing out of fear.", "aus + Dativ: motive"]
  ],
  easy: [
    { q: "Ich bleibe zu Hause, ___ ich krank bin.", o: ["da", "dennoch", "sodass", "indem"] },
    { q: "Es regnete stark, ___ das Spiel ausfiel.", o: ["sodass", "indem", "obwohl", "falls"] },
    { q: "___ du Hilfe brauchst, ruf mich an. (in case)", o: ["Falls", "Indem", "Zumal", "Sodass"] },
    { q: "Man lernt am besten, ___ man viel spricht. (by …)", o: ["indem", "sodass", "zumal", "falls"] },
    { q: "Die Aufgabe war schwer. ___ haben alle sie gelöst. (nevertheless – formal)", a: ["Dennoch"] },
    { q: "Es war ___ laut, dass ich nichts hören konnte.", a: ["so"] },
    { q: "___ der hohen Nachfrage sind die Tickets ausverkauft. (due to)", a: ["Aufgrund"] },
    { q: "„indem“ answers the question …", o: ["Wie? (how)", "Warum? (why)", "Wann? (when)", "Wozu? (what for)"] }
  ],
  medium: [
    { q: "Mein Bruder liebt Sport, ___ ich lieber lese. (whereas)", a: [["während", "wohingegen"]] },
    { q: "Ich kaufe das Auto nicht, ___ es auch noch sehr teuer ist. (especially since)", a: ["zumal"] },
    { q: "___ des Streiks fielen viele Flüge aus. (as a result of)", a: ["Infolge"] },
    { q: "Er hat ___ Angst gelogen. (out of fear)", a: ["aus"] },
    { q: "Die Kinder weinten ___ Freude. (involuntary cause)", a: ["vor"] },
    { q: "___ das Wetter gut ist, grillen wir. (provided that)", a: [["Sofern", "Falls", "Wenn"]] },
    { q: "Nimm einen Schirm mit, ___ wirst du nass. (otherwise)", a: [["sonst", "andernfalls"]] },
    { q: "Which word expresses CONTRAST, not time, here: „Er arbeitet viel, ___ seine Frau oft frei hat.“", o: ["während", "nachdem", "bevor", "sobald"] },
    { order: "Man kann viel Geld sparen, indem man selbst kocht.", en: "You can save a lot of money by cooking yourself." }
  ],
  hard: [
    { q: "Nominal style: „Da die Preise gestiegen sind, …“ → ___ der gestiegenen Preise …", a: [["Aufgrund", "Wegen"]] },
    { q: "Nominal style: „Obwohl die Kritik groß war, …“ → ___ der großen Kritik …", a: ["Trotz"] },
    { q: "Nominal style: „Indem man Müll trennt, …“ → ___ Mülltrennung …", a: ["Durch"] },
    { q: "Nominal style: „Falls es brennt, …“ → Im ___ eines Brandes …", a: ["Falle"] },
    { q: "Nominal style: „Wenn man keine Hilfe hat, …“ → ___ Hilfe …", a: ["Ohne"] },
    { q: "Clause style: „Infolge des Unwetters wurden Straßen gesperrt.“ → Es gab ein Unwetter, ___ Straßen gesperrt wurden.", a: ["sodass"] },
    { q: "Clause style: „Durch tägliches Üben verbesserte er sich.“ → Er verbesserte sich, ___ er täglich übte.", a: [["indem", "dadurch dass"]] },
    { q: "Which sentence is correct?", o: ["Die Straße war so glatt, dass mehrere Autos rutschten.", "Die Straße war sodass glatt, dass mehrere Autos rutschten.", "Die Straße war so glatt, sodass mehrere Autos rutschten.", "Die Straße war glatt so, dass mehrere Autos rutschten."] },
    { q: "Er ist trotz seines Alters sehr fit. = ___ er schon alt ist, ist er sehr fit. (formal: although)", a: [["Obwohl", "Obgleich", "Wenngleich"]] },
    { order: "Aufgrund der hohen Nachfrage wurde das Konzert in eine größere Halle verlegt.", en: "Due to the high demand the concert was moved to a larger hall.", alt: ["Das Konzert wurde aufgrund der hohen Nachfrage in eine größere Halle verlegt."] }
  ],
  game: {
    type: "sort", title: "What does it express?",
    instr: "Sort the connectors by their meaning.",
    buckets: ["cause", "consequence", "concession", "means", "condition"],
    items: [["da", "cause"], ["zumal", "cause"], ["aufgrund", "cause"], ["sodass", "consequence"], ["folglich", "consequence"], ["infolge", "consequence"],
            ["obwohl", "concession"], ["dennoch", "concession"], ["trotz", "concession"], ["indem", "means"], ["dadurch", "means"], ["durch", "means"],
            ["falls", "condition"], ["sofern", "condition"], ["im Falle", "condition"]]
  }
}
);
