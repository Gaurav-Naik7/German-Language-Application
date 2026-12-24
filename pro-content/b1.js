/* =========================================================
   B1 topics – Intermediate   (format: see a1.js)
   ========================================================= */
window.TOPICS = window.TOPICS || [];

window.TOPICS.push(
/* ================================================================ */
{
  id: "satzbau", level: "B1", icon: "🏗️",
  title: "Sentence Construction (Satzbau)",
  summary: "The German sentence model: Vorfeld, verb bracket, Mittelfeld, Nachfeld – build any sentence step by step.",
  rules: `
<h3>The frame of every German clause</h3>
<table>
<tr><th>Vorfeld<br><small>(position 1)</small></th><th>Left bracket<br><small>(position 2)</small></th><th>Mittelfeld<br><small>(middle)</small></th><th>Right bracket<br><small>(end)</small></th><th>Nachfeld<br><small>(after)</small></th></tr>
<tr><td>Ich</td><td><b>komme</b></td><td>morgen</td><td></td><td></td></tr>
<tr><td>Morgen</td><td><b>muss</b></td><td>ich früh</td><td><b>aufstehen</b></td><td></td></tr>
<tr><td>Wir</td><td><b>haben</b></td><td>gestern den ganzen Tag</td><td><b>gearbeitet</b></td><td></td></tr>
<tr><td>Er</td><td><b>ruft</b></td><td>seine Mutter jeden Sonntag</td><td><b>an</b></td><td></td></tr>
<tr><td>–</td><td><b>Hast</b></td><td>du den Brief schon</td><td><b>gelesen</b>?</td><td></td></tr>
<tr><td>Ich</td><td><b>habe</b></td><td>leider</td><td><b>vergessen</b>,</td><td>dich anzurufen.</td></tr>
<tr class="hl"><td>(…,)</td><td><b>weil</b></td><td>ich morgen früh</td><td><b>aufstehen muss</b>.</td><td></td></tr>
</table>
<p>The <b>left and right bracket</b> hold the verbs (in a subordinate clause the left bracket holds the conjunction). They form the <b>Satzklammer</b> – the most typical feature of German.</p>

<h3>What goes into the brackets?</h3>
<table>
<tr><th>Verb form</th><th>Left bracket (main clause)</th><th>Right bracket</th></tr>
<tr><td>simple verb</td><td>Er <b>arbeitet</b> viel.</td><td>–</td></tr>
<tr><td>separable verb</td><td>Er <b>steht</b> früh</td><td><b>auf</b>.</td></tr>
<tr><td>modal verb + infinitive</td><td>Er <b>muss</b> früh</td><td><b>aufstehen</b>.</td></tr>
<tr><td>Perfekt</td><td>Er <b>ist</b> früh</td><td><b>aufgestanden</b>.</td></tr>
<tr><td>Futur</td><td>Er <b>wird</b> früh</td><td><b>aufstehen</b>.</td></tr>
<tr><td>Passiv</td><td>Das Haus <b>wird</b> jetzt</td><td><b>gebaut</b>.</td></tr>
<tr><td>Passiv + modal</td><td>Das Haus <b>muss</b> bald</td><td><b>gebaut werden</b>.</td></tr>
<tr><td>Perfekt + modal (B2)</td><td>Er <b>hat</b> früh</td><td><b>aufstehen müssen</b>.</td></tr>
</table>
<p>In the right bracket the verb that „governs“ the others stands last: <i>gebaut <b>werden</b>, aufstehen <b>müssen</b></i>. In a subordinate clause the conjugated verb joins them at the very end: <i>…, weil das Haus gebaut werden <b>muss</b>.</i> (Exception: Perfekt of modal verbs: <i>…, weil er früh <b>hat</b> aufstehen müssen.</i>)</p>

<h3>The Mittelfeld – order of the parts</h3>
<table>
<tr><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td>subject<br><small>(if not in pos. 1)</small></td><td>pronouns<br><small>Nom. – Akk. – Dat.</small></td><td>dative object<br><small>(noun)</small></td><td>time<br><small>wann?</small></td><td>reason / manner<br><small>warum? wie?</small></td><td>accusative object<br><small>(noun)</small></td><td>place, direction,<br>prepositional object</td></tr>
</table>
<p class="formula">Gestern hat <u>er</u> <u>es</u> <u>seiner Schwester</u> <u>nach dem Essen</u> <u>ganz ruhig</u> erklärt.</p>
<p class="formula">Ich habe <u>meinem Bruder</u> <u>gestern</u> <u>wegen seines Geburtstags</u> <u>ein Buch</u> <u>in die Hand</u> gedrückt.</p>
<div class="tip">This is a tendency, not a law. The general principle: <b>known and short</b> information first, <b>new and important</b> information towards the end – just before the right bracket. <b>nicht</b> stands before the part it negates, for whole-sentence negation as late as possible but before the right bracket and before place/direction.</div>

<h3>The Vorfeld – what you put first</h3>
<table>
<tr><th>Vorfeld</th><th>Effect</th><th>Example</th></tr>
<tr><td>subject</td><td>neutral</td><td><b>Ich</b> habe heute keine Zeit.</td></tr>
<tr><td>time / place</td><td>sets the scene, links to the context</td><td><b>Heute</b> habe ich keine Zeit.</td></tr>
<tr><td>object</td><td>stress, contrast</td><td><b>Den Film</b> habe ich schon gesehen.</td></tr>
<tr><td>adverb (deshalb, trotzdem …)</td><td>logical connection</td><td><b>Deshalb</b> habe ich keine Zeit.</td></tr>
<tr><td>subordinate clause</td><td>background first</td><td><b>Weil ich arbeiten muss,</b> habe ich keine Zeit.</td></tr>
</table>

<h3>Combining clauses</h3>
<table>
<tr><th>Type</th><th>Connector</th><th>Order after it</th><th>Example</th></tr>
<tr><td>two main clauses</td><td>und, aber, oder, denn, sondern</td><td>normal (position 0)</td><td>Ich koche, <b>und</b> du deckst den Tisch.</td></tr>
<tr><td>main clause + adverb</td><td>deshalb, trotzdem, dann …</td><td>adverb – verb – subject</td><td>Ich bin müde, <b>deshalb gehe ich</b> ins Bett.</td></tr>
<tr><td>main + subordinate clause</td><td>weil, dass, wenn, obwohl …</td><td>verb at the end</td><td>Ich gehe ins Bett, <b>weil</b> ich müde <b>bin</b>.</td></tr>
<tr><td>subordinate clause first</td><td>weil, wenn …</td><td>verb – comma – verb</td><td>Weil ich müde <b>bin</b>, <b>gehe</b> ich ins Bett.</td></tr>
<tr><td>relative clause</td><td>der, die, das …</td><td>right after the noun, verb at the end</td><td>Der Film, <b>den</b> ich gesehen <b>habe</b>, war gut.</td></tr>
<tr><td>infinitive clause</td><td>zu, um … zu</td><td>zu + infinitive at the end</td><td>Ich versuche, jeden Tag <b>zu lesen</b>.</td></tr>
</table>
`,
  examples: [
    ["Morgen <b>muss</b> ich früh <b>aufstehen</b>.", "Tomorrow I have to get up early.", "bracket: muss … aufstehen"],
    ["Ich <b>habe</b> es meiner Schwester gestern <b>gegeben</b>.", "I gave it to my sister yesterday.", "pronoun before the noun"],
    ["Gestern <b>habe</b> ich meiner Schwester das Buch <b>gegeben</b>.", "Yesterday I gave my sister the book.", "dative noun before accusative noun"],
    ["Den Film <b>habe</b> ich leider noch nicht <b>gesehen</b>.", "Unfortunately I haven't seen the film yet.", "object in the Vorfeld = stress"],
    ["Ich fahre morgen wegen der Konferenz mit dem Zug nach Wien.", "Tomorrow I'm going to Vienna by train because of the conference.", "time – reason – manner – place"],
    ["Weil es regnet, <b>bleiben</b> wir heute zu Hause.", "Because it's raining, we're staying at home today.", "subordinate clause in the Vorfeld"],
    ["Ich weiß nicht, ob er heute <b>kommen kann</b>.", "I don't know if he can come today.", "all verbs at the end"],
    ["Das Fenster <b>muss</b> sofort <b>repariert werden</b>.", "The window must be repaired immediately."],
    ["Ich habe ihm versprochen, ihn morgen <b>anzurufen</b>.", "I promised him to call him tomorrow.", "infinitive clause in the Nachfeld"],
    ["Die Frau, die neben mir <b>wohnt</b>, ist Ärztin.", "The woman who lives next to me is a doctor."],
    ["<b>Hast</b> du ihr die Nachricht schon <b>geschickt</b>?", "Have you already sent her the message?", "yes/no question: Vorfeld empty"],
    ["Ich bin müde, aber ich <b>muss</b> noch die E-Mails <b>beantworten</b>.", "I'm tired, but I still have to answer the e-mails."]
  ],
  easy: [
    { q: "In a main clause the conjugated verb is in position …", o: ["2", "1", "the end", "3"] },
    { q: "In a subordinate clause (weil, dass …) the conjugated verb is …", o: ["at the end", "in position 2", "in position 1", "after the subject"] },
    { q: "Which sentence is correct?", o: ["Heute habe ich keine Zeit.", "Heute ich habe keine Zeit.", "Heute keine Zeit ich habe.", "Ich heute habe keine Zeit."] },
    { q: "Which sentence is correct?", o: ["Ich habe gestern Pizza gegessen.", "Ich habe gegessen gestern Pizza.", "Ich gestern habe Pizza gegessen.", "Ich habe gestern gegessen Pizza."] },
    { q: "Which sentence puts the infinitive in the right place?", o: ["Ich muss heute arbeiten.", "Ich muss arbeiten heute.", "Arbeiten ich muss heute.", "Ich arbeiten muss heute."] },
    { q: "What can NOT stand alone in position 1 (Vorfeld)?", o: ["und", "gestern", "den Film", "deshalb"], e: "und, aber, oder, denn, sondern are position 0." },
    { order: "Morgen fahre ich nach Berlin.", en: "Tomorrow I'm going to Berlin.", alt: ["Ich fahre morgen nach Berlin."] },
    { order: "Ich kann heute nicht kommen.", en: "I can't come today.", alt: ["Heute kann ich nicht kommen."] }
  ],
  medium: [
    { q: "Where does the pronoun „es“ go?", o: ["Ich gebe es meinem Bruder.", "Ich gebe meinem Bruder es.", "Ich es gebe meinem Bruder.", "Es ich gebe meinem Bruder."], e: "Pronouns come before nouns in the Mittelfeld." },
    { q: "Which order is best? (time – manner – place)", o: ["Ich fahre morgen mit dem Bus zur Arbeit.", "Ich fahre zur Arbeit mit dem Bus morgen.", "Ich fahre mit dem Bus zur Arbeit morgen.", "Ich fahre zur Arbeit morgen mit dem Bus."] },
    { q: "…, weil ich morgen früh ___ ___. (aufstehen / müssen)", a: ["aufstehen", "muss"] },
    { q: "…, dass das Auto repariert ___ ___. (werden / müssen)", a: ["werden", "muss"] },
    { q: "Wenn ich Zeit habe, ___ ich dich. (besuchen)", a: ["besuche"], e: "Subordinate clause first → main clause starts with its verb." },
    { q: "Den Brief ___ ich gestern ___. (schreiben – Perfekt)", a: ["habe", "geschrieben"] },
    { order: "Ich habe meiner Mutter gestern Blumen geschenkt.", en: "I gave my mother flowers yesterday.", alt: ["Ich habe gestern meiner Mutter Blumen geschenkt.", "Gestern habe ich meiner Mutter Blumen geschenkt."] },
    { order: "Weil der Zug Verspätung hatte, kam ich zu spät.", en: "Because the train was delayed, I was late.", alt: ["Ich kam zu spät, weil der Zug Verspätung hatte."] },
    { order: "Hast du ihm die Nachricht schon geschickt?", en: "Have you already sent him the message?" }
  ],
  hard: [
    { q: "…, weil er gestern nicht ___ ___ ___. (kommen / können – Perfekt)", a: ["hat", "kommen", "können"], e: "Perfekt of a modal in a subordinate clause: hat + infinitive + modal infinitive." },
    { q: "Which subordinate clause has the correct word order?", o: ["Er sagt, dass er es mir morgen gibt.", "Er sagt, dass er mir es morgen gibt.", "Er sagt, dass er morgen gibt es mir.", "Er sagt, dass es er mir morgen gibt."] },
    { q: "„I haven't seen the film.“ – where does nicht go?", o: ["Ich habe den Film nicht gesehen.", "Ich habe nicht gesehen den Film.", "Ich nicht habe den Film gesehen.", "Ich habe den Film gesehen nicht."] },
    { q: "Which sentence has the infinitive clause in the Nachfeld?", o: ["Ich habe vergessen, die Tür abzuschließen.", "Ich habe, die Tür abzuschließen, vergessen.", "Die Tür abzuschließen vergessen ich habe.", "Ich vergessen habe, die Tür abzuschließen."] },
    { q: "Das Gebäude ___ nächstes Jahr renoviert ___. (passive + müssen)", a: ["muss", "werden"] },
    { order: "Gestern hat sie es ihrem Chef nach der Besprechung erklärt.", en: "Yesterday she explained it to her boss after the meeting.", alt: ["Sie hat es ihrem Chef gestern nach der Besprechung erklärt.", "Sie hat es gestern ihrem Chef nach der Besprechung erklärt.", "Gestern nach der Besprechung hat sie es ihrem Chef erklärt.", "Nach der Besprechung hat sie es ihrem Chef gestern erklärt."] },
    { order: "Obwohl es stark regnete, sind wir spazieren gegangen.", en: "Although it was raining heavily, we went for a walk.", alt: ["Wir sind spazieren gegangen, obwohl es stark regnete."] },
    { order: "Ich weiß nicht, ob ich morgen arbeiten muss.", en: "I don't know whether I have to work tomorrow.", alt: ["Ob ich morgen arbeiten muss, weiß ich nicht."] },
    { order: "Die Kollegin, mit der ich gestern gesprochen habe, kommt aus Wien.", en: "The colleague I talked to yesterday comes from Vienna." },
    { order: "Wegen des Streiks konnten wir gestern nicht nach Hause fahren.", en: "Because of the strike we couldn't go home yesterday.", alt: ["Wir konnten gestern wegen des Streiks nicht nach Hause fahren.", "Wir konnten wegen des Streiks gestern nicht nach Hause fahren.", "Gestern konnten wir wegen des Streiks nicht nach Hause fahren."] }
  ],
  game: {
    type: "builder", title: "Sentence architect",
    instr: "Build the sentences: find the verb bracket first, then fill the middle.",
    sentences: [
      { de: "Am Wochenende will ich meine Großeltern besuchen.", en: "At the weekend I want to visit my grandparents.", alt: ["Ich will am Wochenende meine Großeltern besuchen."] },
      { de: "Er hat mir gestern sein neues Auto gezeigt.", en: "He showed me his new car yesterday.", alt: ["Gestern hat er mir sein neues Auto gezeigt."] },
      { de: "Ich glaube, dass sie morgen nicht kommen kann.", en: "I think she can't come tomorrow." },
      { de: "Wenn das Wetter schön ist, gehen wir an den See.", en: "If the weather is nice, we'll go to the lake.", alt: ["Wir gehen an den See, wenn das Wetter schön ist."] },
      { de: "Der Brief muss heute noch abgeschickt werden.", en: "The letter must be sent off today.", alt: ["Heute muss der Brief noch abgeschickt werden."] },
      { de: "Kannst du mir bitte das Salz geben?", en: "Can you please pass me the salt?" },
      { de: "Ich habe keine Lust, heute zu kochen.", en: "I don't feel like cooking today." },
      { de: "Das ist der Film, den ich dir empfohlen habe.", en: "That's the film I recommended to you." }
    ]
  }
},

/* ================================================================ */
{
  id: "adjectives", level: "B1", icon: "🎨",
  title: "Adjective Endings",
  summary: "der große Mann, ein großer Mann, großer Hunger: three tables, one simple logic.",
  rules: `
<h3>When does an adjective get an ending?</h3>
<p>Only when it stands <b>before a noun</b>: <i>der <b>neue</b> Film</i>. After <i>sein, werden, bleiben</i> it has no ending: <i>Der Film ist <b>neu</b>.</i></p>
<div class="tip"><b>The basic logic:</b> the case and gender must be shown once. If the article already shows it clearly (der, das, dem …), the adjective takes a weak ending (<b>-e</b> / <b>-en</b>). If there is no article or the article shows nothing (ein, mein, kein without ending), the adjective takes over the “strong” ending of der/die/das.</div>

<h3>1. After der, die, das (also dieser, jeder, welcher, alle)</h3>
<table>
<tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
<tr><td>Nom.</td><td>der neu<b>e</b> Film</td><td>die neu<b>e</b> Serie</td><td>das neu<b>e</b> Buch</td><td>die neu<b>en</b> Filme</td></tr>
<tr><td>Akk.</td><td>den neu<b>en</b> Film</td><td>die neu<b>e</b> Serie</td><td>das neu<b>e</b> Buch</td><td>die neu<b>en</b> Filme</td></tr>
<tr><td>Dat.</td><td>dem neu<b>en</b> Film</td><td>der neu<b>en</b> Serie</td><td>dem neu<b>en</b> Buch</td><td>den neu<b>en</b> Filmen</td></tr>
<tr><td>Gen.</td><td>des neu<b>en</b> Films</td><td>der neu<b>en</b> Serie</td><td>des neu<b>en</b> Buches</td><td>der neu<b>en</b> Filme</td></tr>
</table>
<p class="small">Only <b>-e</b> or <b>-en</b>. -e appears in the five “shaded” forms: Nom. singular (all three) and Akk. feminine + neuter. Everything else: -en.</p>

<h3>2. After ein, kein, mein, dein … (possessives)</h3>
<table>
<tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural (keine/meine)</th></tr>
<tr class="hl"><td>Nom.</td><td>ein neu<b>er</b> Film</td><td>eine neu<b>e</b> Serie</td><td>ein neu<b>es</b> Buch</td><td>meine neu<b>en</b> Filme</td></tr>
<tr class="hl"><td>Akk.</td><td>einen neu<b>en</b> Film</td><td>eine neu<b>e</b> Serie</td><td>ein neu<b>es</b> Buch</td><td>meine neu<b>en</b> Filme</td></tr>
<tr><td>Dat.</td><td>einem neu<b>en</b> Film</td><td>einer neu<b>en</b> Serie</td><td>einem neu<b>en</b> Buch</td><td>meinen neu<b>en</b> Filmen</td></tr>
<tr><td>Gen.</td><td>eines neu<b>en</b> Films</td><td>einer neu<b>en</b> Serie</td><td>eines neu<b>en</b> Buches</td><td>meiner neu<b>en</b> Filme</td></tr>
</table>
<p class="small">Same as table 1, except in the three places where <i>ein</i> has no ending: <b>ein</b> neu<b>er</b> (m. Nom.), <b>ein</b> neu<b>es</b> (n. Nom./Akk.). The adjective “takes over” the -r of der and the -s of das.</p>

<h3>3. No article (zero article)</h3>
<table>
<tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
<tr><td>Nom.</td><td>heiß<b>er</b> Kaffee</td><td>kalt<b>e</b> Milch</td><td>frisch<b>es</b> Brot</td><td>neu<b>e</b> Schuhe</td></tr>
<tr><td>Akk.</td><td>heiß<b>en</b> Kaffee</td><td>kalt<b>e</b> Milch</td><td>frisch<b>es</b> Brot</td><td>neu<b>e</b> Schuhe</td></tr>
<tr><td>Dat.</td><td>heiß<b>em</b> Kaffee</td><td>kalt<b>er</b> Milch</td><td>frisch<b>em</b> Brot</td><td>neu<b>en</b> Schuhen</td></tr>
<tr><td>Gen.</td><td>heiß<b>en</b> Kaffees</td><td>kalt<b>er</b> Milch</td><td>frisch<b>en</b> Brotes</td><td>neu<b>er</b> Schuhe</td></tr>
</table>
<p class="small">The adjective takes the endings of der/die/das (dem → -em, der → -er …). Only exception: Genitive masculine/neuter → -en. Also used after numbers, <i>viele, einige, wenige, mehrere</i>: <i>zwei gute Freunde, viele neue Wörter</i>.</p>

<h3>Special cases</h3>
<ul>
<li>Several adjectives get the same ending: <i>ein schön<b>es</b>, groß<b>es</b>, hell<b>es</b> Zimmer</i>.</li>
<li><i>hoch</i> → <i>ein ho<b>h</b>er Berg</i>; <i>teuer, dunkel</i> lose an e: <i>ein teu<b>r</b>es Auto, eine dunk<b>l</b>e Nacht</i>.</li>
<li>Colours like <i>lila, rosa, orange</i> and city adjectives in <i>-er</i> never change: <i>ein rosa Kleid, die Berliner Mauer</i>.</li>
<li>Adjectives as nouns keep adjective endings: <i>der Deutsch<b>e</b>, ein Deutsch<b>er</b>, die Bekannt<b>en</b>, etwas Neu<b>es</b>, nichts Gut<b>es</b></i>.</li>
</ul>
`,
  examples: [
    ["Der <b>neue</b> Kollege ist sehr nett.", "The new colleague is very nice.", "der → -e"],
    ["Ich habe einen <b>neuen</b> Job.", "I have a new job.", "einen → -en"],
    ["Das ist ein <b>schönes</b> Geschenk!", "That's a lovely present!", "ein (neuter) → -es"],
    ["Wir wohnen in einer <b>kleinen</b> Wohnung.", "We live in a small flat.", "Dat. fem. → -en"],
    ["Ich trinke gern <b>heißen</b> Tee mit <b>frischer</b> Minze.", "I like drinking hot tea with fresh mint.", "no article"],
    ["Mit <b>freundlichen</b> Grüßen", "Yours sincerely (letter closing)", "no article, Dat. pl. → -en"],
    ["Sie trägt ein <b>rotes</b> Kleid und <b>schwarze</b> Schuhe.", "She is wearing a red dress and black shoes."],
    ["Das war der <b>schönste</b> Tag meines Lebens.", "That was the most beautiful day of my life."],
    ["Er ist ein <b>guter</b> Freund von mir.", "He's a good friend of mine.", "ein (masc. Nom.) → -er"],
    ["Hast du etwas <b>Neues</b> gehört?", "Have you heard anything new?", "adjective as noun"],
    ["Bei <b>schönem</b> Wetter grillen wir im Garten.", "In nice weather we have a barbecue in the garden.", "no article, Dat. neut. → -em"],
    ["Wir haben viele <b>interessante</b> Leute kennengelernt.", "We met a lot of interesting people."]
  ],
  easy: [
    { q: "Der ___ Mann ist mein Vater. (alt)", o: ["alte", "alter", "alten", "altes"] },
    { q: "Das ___ Auto ist teuer. (neu)", o: ["neue", "neues", "neuen", "neuer"] },
    { q: "Ich habe ein ___ Fahrrad. (neu)", o: ["neues", "neue", "neuen", "neuer"] },
    { q: "Er ist ein ___ Freund. (gut)", o: ["guter", "gute", "guten", "gutes"] },
    { q: "Die ___ Frau heißt Anna. (jung)", a: ["junge"] },
    { q: "Ich kaufe den ___ Pullover. (rot)", a: ["roten"] },
    { q: "Das ist eine ___ Idee! (toll)", a: ["tolle"] },
    { q: "When does an adjective take NO ending?", o: ["after sein: Das Auto ist neu.", "after der", "after ein", "in the plural"] }
  ],
  medium: [
    { q: "Ich suche einen ___ Job. (neu)", a: ["neuen"] },
    { q: "Wir wohnen in einem ___ Haus. (klein)", a: ["kleinen"] },
    { q: "Sie trägt ein ___ Kleid. (schwarz)", a: ["schwarzes"] },
    { q: "Ich trinke gern ___ Kaffee. (heiß – no article, Akk.)", a: ["heißen"] },
    { q: "___ Milch ist gesund. (frisch – no article, Nom.)", a: ["Frische"] },
    { q: "Er hilft dem ___ Mann. (alt)", a: ["alten"] },
    { q: "Mit ___ Grüßen (freundlich)", a: ["freundlichen"] },
    { q: "Die ___ Schuhe sind bequem. (neu, plural)", a: ["neuen"] },
    { q: "Wir haben ___ Freunde besucht. (alt – no article, plural)", a: ["alte"] },
    { order: "Ich habe mir einen neuen Laptop gekauft.", en: "I bought myself a new laptop." }
  ],
  hard: [
    { q: "Bei ___ Wetter bleiben wir zu Hause. (schlecht – no article, Dat.)", a: ["schlechtem"] },
    { q: "Das ist der Hund ___ ___ Nachbarin. (unser / neu – Gen.)", a: ["unserer", "neuen"] },
    { q: "Er wohnt in einer ___ ___ Wohnung. (schön / hell)", a: ["schönen", "hellen"] },
    { q: "Das ist ein sehr ___ Berg. (hoch)", a: ["hoher"], e: "hoch → hoh- before an ending." },
    { q: "Sie hat ein ___ Auto gekauft. (teuer)", a: ["teures"], e: "teuer → teur- before an ending." },
    { q: "Hast du etwas ___ gehört? (neu)", a: ["Neues"], e: "etwas + adjective as noun → -es, capital letter." },
    { q: "Mein Nachbar ist ein ___. (deutsch – as noun)", a: ["Deutscher"] },
    { q: "Viele ___ Studenten wohnen hier. (ausländisch)", a: ["ausländische"] },
    { q: "Which phrase is WRONG?", o: ["mit meinem neuem Auto", "mit meinem neuen Auto", "mit neuem Mut", "das neue Auto"], e: "After meinem the adjective takes -en: mit meinem neuen Auto." },
    { order: "Wir haben in einem kleinen italienischen Restaurant gegessen.", en: "We ate in a small Italian restaurant." }
  ],
  game: {
    type: "speed", title: "Ending Rush", time: 10,
    instr: "Choose the correct adjective ending. Think: which article? which case?",
    items: [
      ["der klein___ Hund", "-e", "-en", "-er"],
      ["ein klein___ Hund", "-er", "-e", "-en"],
      ["mit dem klein___ Hund", "-en", "-e", "-em"],
      ["ein schön___ Haus", "-es", "-e", "-en"],
      ["die rot___ Rose", "-e", "-en", "-er"],
      ["einen gut___ Freund", "-en", "-er", "-e"],
      ["heiß___ Tee (Nom.)", "-er", "-e", "-en"],
      ["frisch___ Brot (Akk.)", "-es", "-e", "-en"],
      ["mit kalt___ Milch", "-er", "-en", "-e"],
      ["die neu___ Schuhe", "-en", "-e", "-er"],
      ["neu___ Schuhe (no article)", "-e", "-en", "-er"],
      ["bei schön___ Wetter", "-em", "-en", "-er"]
    ]
  }
},

/* ================================================================ */
{
  id: "praeteritum", level: "B1", icon: "📜",
  title: "Simple Past (Präteritum)",
  summary: "The past tense of stories, newspapers and books: ich machte, ich ging, ich war.",
  rules: `
<h3>When is the Präteritum used?</h3>
<table>
<tr><th>Situation</th><th>Tense</th><th>Example</th></tr>
<tr><td>Written texts: stories, reports, newspapers, books</td><td>Präteritum</td><td>Der Prinz <b>ritt</b> in den Wald und <b>fand</b> ein Schloss.</td></tr>
<tr><td>Speaking, e-mails, messages</td><td>mostly Perfekt (in northern Germany the Präteritum is also common in speech)</td><td>Ich <b>habe</b> gestern einen Film <b>gesehen</b>.</td></tr>
<tr><td>sein, haben, modal verbs, es gibt – also in speech</td><td>Präteritum</td><td>Ich <b>war</b> müde. Er <b>hatte</b> Zeit. Wir <b>mussten</b> warten. Es <b>gab</b> keine Tickets.</td></tr>
</table>
<h3>Regular verbs: stem + -te</h3>
<table>
<tr><th></th><th>Ending</th><th>machen</th><th>arbeiten</th><th>wohnen</th></tr>
<tr><td>ich</td><td>-te</td><td>mach<b>te</b></td><td>arbeit<b>ete</b></td><td>wohn<b>te</b></td></tr>
<tr><td>du</td><td>-test</td><td>machtest</td><td>arbeitetest</td><td>wohntest</td></tr>
<tr><td>er/sie/es</td><td>-te</td><td>mach<b>te</b></td><td>arbeit<b>ete</b></td><td>wohn<b>te</b></td></tr>
<tr><td>wir</td><td>-ten</td><td>machten</td><td>arbeiteten</td><td>wohnten</td></tr>
<tr><td>ihr</td><td>-tet</td><td>machtet</td><td>arbeitetet</td><td>wohntet</td></tr>
<tr><td>sie/Sie</td><td>-ten</td><td>machten</td><td>arbeiteten</td><td>wohnten</td></tr>
</table>
<p class="small">Stems ending in -t / -d, or in a consonant + m/n, add <b>-e-</b>: arbeit<b>e</b>te, red<b>e</b>te, öffn<b>e</b>te, regn<b>e</b>te. <b>ich and er/sie/es are always identical</b> in the Präteritum.</p>
<h3>Irregular verbs: new stem, no -te</h3>
<table>
<tr><th></th><th>Ending</th><th>gehen → ging</th><th>sein → war</th><th>haben → hatte</th></tr>
<tr><td>ich</td><td>–</td><td>ging</td><td>war</td><td>hatte</td></tr>
<tr><td>du</td><td>-st</td><td>gingst</td><td>warst</td><td>hattest</td></tr>
<tr><td>er/sie/es</td><td>–</td><td>ging</td><td>war</td><td>hatte</td></tr>
<tr><td>wir</td><td>-en</td><td>gingen</td><td>waren</td><td>hatten</td></tr>
<tr><td>ihr</td><td>-t</td><td>gingt</td><td>wart</td><td>hattet</td></tr>
<tr><td>sie/Sie</td><td>-en</td><td>gingen</td><td>waren</td><td>hatten</td></tr>
</table>
<h3>Important irregular verbs (infinitive – Präteritum – Perfekt)</h3>
<table>
<tr><th>Infinitive</th><th>Präteritum</th><th>Perfekt</th><th>Infinitive</th><th>Präteritum</th><th>Perfekt</th></tr>
<tr><td>bleiben</td><td>blieb</td><td>ist geblieben</td><td>lesen</td><td>las</td><td>hat gelesen</td></tr>
<tr><td>bringen</td><td>brachte</td><td>hat gebracht</td><td>liegen</td><td>lag</td><td>hat gelegen</td></tr>
<tr><td>denken</td><td>dachte</td><td>hat gedacht</td><td>nehmen</td><td>nahm</td><td>hat genommen</td></tr>
<tr><td>essen</td><td>aß</td><td>hat gegessen</td><td>rufen</td><td>rief</td><td>hat gerufen</td></tr>
<tr><td>fahren</td><td>fuhr</td><td>ist gefahren</td><td>schlafen</td><td>schlief</td><td>hat geschlafen</td></tr>
<tr><td>finden</td><td>fand</td><td>hat gefunden</td><td>schreiben</td><td>schrieb</td><td>hat geschrieben</td></tr>
<tr><td>fliegen</td><td>flog</td><td>ist geflogen</td><td>sehen</td><td>sah</td><td>hat gesehen</td></tr>
<tr><td>geben</td><td>gab</td><td>hat gegeben</td><td>sitzen</td><td>saß</td><td>hat gesessen</td></tr>
<tr><td>gehen</td><td>ging</td><td>ist gegangen</td><td>sprechen</td><td>sprach</td><td>hat gesprochen</td></tr>
<tr><td>helfen</td><td>half</td><td>hat geholfen</td><td>stehen</td><td>stand</td><td>hat gestanden</td></tr>
<tr><td>kennen</td><td>kannte</td><td>hat gekannt</td><td>treffen</td><td>traf</td><td>hat getroffen</td></tr>
<tr><td>kommen</td><td>kam</td><td>ist gekommen</td><td>trinken</td><td>trank</td><td>hat getrunken</td></tr>
<tr><td>laufen</td><td>lief</td><td>ist gelaufen</td><td>werden</td><td>wurde</td><td>ist geworden</td></tr>
<tr><td>wissen</td><td>wusste</td><td>hat gewusst</td><td>ziehen</td><td>zog</td><td>hat gezogen</td></tr>
</table>
<h3>Modal verbs: no umlaut + -te</h3>
<table>
<tr><th>können</th><th>müssen</th><th>dürfen</th><th>wollen</th><th>sollen</th><th>mögen</th></tr>
<tr><td>konnte</td><td>musste</td><td>durfte</td><td>wollte</td><td>sollte</td><td>mochte</td></tr>
</table>
<p>Separable verbs separate in the Präteritum too: <i>Der Zug <b>kam</b> pünktlich <b>an</b>. Sie <b>stand</b> um sechs <b>auf</b>.</i></p>
`,
  examples: [
    ["Es <b>war</b> einmal ein König, der <b>hatte</b> drei Töchter.", "Once upon a time there was a king who had three daughters."],
    ["Gestern <b>war</b> ich sehr müde.", "Yesterday I was very tired."],
    ["Als Kind <b>wohnte</b> ich in einem kleinen Dorf.", "As a child I lived in a small village."],
    ["Wir <b>mussten</b> eine Stunde auf den Zug warten.", "We had to wait an hour for the train."],
    ["Er <b>kam</b> nach Hause und <b>ging</b> sofort ins Bett.", "He came home and went straight to bed."],
    ["Leider <b>gab</b> es keine Karten mehr.", "Unfortunately there were no tickets left."],
    ["Der Zug <b>kam</b> mit zehn Minuten Verspätung <b>an</b>.", "The train arrived ten minutes late."],
    ["Sie <b>las</b> den Brief und <b>lachte</b>.", "She read the letter and laughed."],
    ["Ich <b>wusste</b> nicht, dass du Geburtstag <b>hattest</b>.", "I didn't know that it was your birthday."],
    ["Die Polizei <b>fand</b> das gestohlene Auto im Wald.", "The police found the stolen car in the forest.", "newspaper style"],
    ["Früher <b>konnte</b> ich kein Wort Deutsch.", "I used to not know a word of German."],
    ["Wir <b>trafen</b> uns jeden Freitag im Café.", "We used to meet every Friday at the café."]
  ],
  easy: [
    { q: "Ich ___ gestern krank. (sein)", o: ["war", "bin", "wurde", "warte"] },
    { q: "Er ___ keine Zeit. (haben)", o: ["hatte", "hat", "habte", "hätte"] },
    { q: "Wir ___ warten. (müssen)", o: ["mussten", "müssten", "mussen", "musste"] },
    { q: "Sie ___ in Berlin. (wohnen)", a: ["wohnte"] },
    { q: "Ich ___ nicht kommen. (können)", a: ["konnte"] },
    { q: "Es ___ keine Tickets mehr. (geben)", a: ["gab"] },
    { q: "Du ___ sehr müde. (sein)", a: ["warst"] },
    { q: "Where is the Präteritum mainly used?", o: ["in written stories and reports", "in text messages", "in conversations", "for the future"] }
  ],
  medium: [
    { q: "Er ___ nach Hause. (gehen)", a: ["ging"] },
    { q: "Wir ___ mit dem Zug. (fahren)", a: ["fuhren"] },
    { q: "Sie ___ einen Brief. (schreiben)", a: ["schrieb"] },
    { q: "Ich ___ ein Buch. (lesen)", a: ["las"] },
    { q: "Er ___ den ganzen Tag. (arbeiten)", a: ["arbeitete"] },
    { q: "Plötzlich ___ das Telefon. (klingeln)", a: ["klingelte"] },
    { q: "Ihr ___ zu spät. (kommen)", a: ["kamt"] },
    { q: "Der Zug ___ pünktlich ___. (ankommen)", a: ["kam", "an"] },
    { q: "kennen → ich ___", o: ["kannte", "kennte", "kann", "kennete"] },
    { order: "Als Kind spielte ich jeden Tag im Garten.", en: "As a child I played in the garden every day.", alt: ["Ich spielte als Kind jeden Tag im Garten."] }
  ],
  hard: [
    { q: "Ich ___ nicht, was ich sagen sollte. (wissen)", a: ["wusste"] },
    { q: "Er ___ an seine Familie. (denken)", a: ["dachte"] },
    { q: "Wir ___ uns im Park. (treffen)", a: ["trafen"] },
    { q: "Das Kind ___ sofort ein. (einschlafen)", a: ["schlief"] },
    { q: "Sie ___ ihm einen Kaffee. (bringen)", a: ["brachte"] },
    { q: "Wir ___ lange am Strand. (sitzen)", a: ["saßen"] },
    { q: "Er ___ plötzlich krank. (werden)", a: ["wurde"] },
    { q: "Which Präteritum form is WRONG?", o: ["er gehte", "er ging", "er sah", "er nahm"], e: "gehen is irregular: ging." },
    { q: "Rewrite in Präteritum: „Ich bin nach Hause gelaufen.“ → Ich ___ nach Hause.", a: ["lief"] },
    { order: "Plötzlich klingelte das Telefon und alle sahen mich an.", en: "Suddenly the phone rang and everybody looked at me." }
  ],
  game: {
    type: "match", title: "Verb Forms Match",
    instr: "Match the infinitive with its Präteritum form (er/sie/es).",
    left: "Infinitiv", right: "Präteritum",
    pairs: [["gehen", "ging"], ["sehen", "sah"], ["kommen", "kam"], ["schreiben", "schrieb"], ["essen", "aß"],
            ["denken", "dachte"], ["finden", "fand"], ["sprechen", "sprach"], ["werden", "wurde"]]
  }
},

/* ================================================================ */
{
  id: "genitive", level: "B1", icon: "🏷️",
  title: "Genitive Case (Genitiv)",
  summary: "des Mannes, der Frau: possession, genitive prepositions (wegen, trotz, während) and von + dative.",
  rules: `
<h3>Forms of the genitive</h3>
<table>
<tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
<tr class="hl"><td>Definite</td><td>d<b>es</b> Mann<b>es</b></td><td>d<b>er</b> Frau</td><td>d<b>es</b> Kind<b>es</b></td><td>d<b>er</b> Kinder</td></tr>
<tr><td>Indefinite / possessive</td><td>ein<b>es</b> / mein<b>es</b> Freund<b>es</b></td><td>ein<b>er</b> / mein<b>er</b> Freundin</td><td>ein<b>es</b> / mein<b>es</b> Auto<b>s</b></td><td>mein<b>er</b> Freunde</td></tr>
<tr><td>Adjective</td><td>des neu<b>en</b> Films</td><td>der neu<b>en</b> Serie</td><td>des neu<b>en</b> Buches</td><td>der neu<b>en</b> Bücher</td></tr>
</table>
<h3>The noun gets -s or -es (masculine and neuter only)</h3>
<table>
<tr><th>Ending</th><th>When</th><th>Examples</th></tr>
<tr><td>-es</td><td>after -s, -ß, -x, -z always; after -sch and in one-syllable nouns usually (-s is also possible: des Tischs)</td><td>des Mann<b>es</b>, des Hauses, des Fußes, des Tisch<b>es</b></td></tr>
<tr><td>-s</td><td>nouns with several syllables, nouns ending in a vowel</td><td>des Lehrer<b>s</b>, des Computer<b>s</b>, des Auto<b>s</b>, des Zimmer<b>s</b></td></tr>
<tr><td>-(e)n</td><td>n-nouns</td><td>des Student<b>en</b>, des Kollege<b>n</b>, des Herr<b>n</b>, des Name<b>ns</b></td></tr>
<tr><td>no ending</td><td>feminine nouns and plurals</td><td>der Frau, der Stadt, der Kinder</td></tr>
</table>
<h3>Uses of the genitive</h3>
<table>
<tr><th>Use</th><th>Example</th></tr>
<tr><td>possession, relation (after the noun)</td><td>das Auto <b>meines Vaters</b> · die Farbe <b>des Himmels</b> · das Ende <b>des Films</b></td></tr>
<tr><td>names: -s before the noun</td><td><b>Annas</b> Bruder · <b>Deutschlands</b> Hauptstadt</td></tr>
<tr><td>question</td><td><b>Wessen</b> Tasche ist das? (Whose bag is this?)</td></tr>
<tr><td>time expressions</td><td><b>eines Tages</b> (one day) · <b>eines Abends</b></td></tr>
</table>
<h3>Prepositions with the genitive</h3>
<table>
<tr><th>Preposition</th><th>Meaning</th><th>Example</th></tr>
<tr><td>wegen</td><td>because of</td><td><b>Wegen des</b> Regens bleiben wir zu Hause.</td></tr>
<tr><td>trotz</td><td>despite</td><td><b>Trotz des</b> schlechten Wetters gehen wir spazieren.</td></tr>
<tr><td>während</td><td>during</td><td><b>Während des</b> Unterrichts darf man nicht telefonieren.</td></tr>
<tr><td>statt / anstatt</td><td>instead of</td><td><b>Statt eines</b> Autos kaufe ich ein Fahrrad.</td></tr>
<tr><td>innerhalb / außerhalb</td><td>within / outside</td><td><b>innerhalb einer</b> Woche · <b>außerhalb der</b> Stadt</td></tr>
<tr><td>aufgrund</td><td>due to (formal)</td><td><b>Aufgrund des</b> Streiks fallen viele Züge aus.</td></tr>
</table>
<div class="tip">In spoken German, <b>von + dative</b> often replaces the genitive: <i>das Auto <b>von meinem</b> Vater</i> = <i>das Auto <b>meines</b> Vaters</i>. With <i>wegen</i> many people use the dative in speech (<i>wegen dem Regen</i>), but in writing and in exams use the <b>genitive</b>.</div>
<div class="tip warn">Don't confuse <b>während</b> + genitive (preposition: <i>während des Films</i>) with <b>während</b> + clause (conjunction: <i>während ich koche, …</i>).</div>
`,
  examples: [
    ["Das ist das Auto <b>meines</b> Vater<b>s</b>.", "That is my father's car."],
    ["Die Wohnung <b>meiner</b> Schwester ist sehr groß.", "My sister's flat is very big."],
    ["<b>Wessen</b> Jacke ist das?", "Whose jacket is that?"],
    ["Das Ende <b>des</b> Film<b>s</b> war traurig.", "The end of the film was sad."],
    ["<b>Wegen des</b> Streiks fahren heute keine Busse.", "Because of the strike there are no buses today."],
    ["<b>Trotz des</b> Regens haben wir gegrillt.", "Despite the rain we had a barbecue."],
    ["<b>Während der</b> Ferien arbeite ich in einem Café.", "During the holidays I work in a café."],
    ["Bitte zahlen Sie <b>innerhalb einer</b> Woche.", "Please pay within a week."],
    ["<b>Statt eines</b> Briefes hat er eine SMS geschickt.", "Instead of a letter he sent a text message."],
    ["Wir wohnen <b>außerhalb der</b> Stadt.", "We live outside the city."],
    ["Das ist <b>Peters</b> Fahrrad.", "That is Peter's bike."],
    ["<b>Eines</b> Tages möchte ich nach Australien reisen.", "One day I'd like to travel to Australia."]
  ],
  easy: [
    { q: "das Auto ___ Mannes (der)", o: ["des", "dem", "der", "den"] },
    { q: "die Tasche ___ Frau (die)", o: ["der", "des", "die", "dem"] },
    { q: "das Spielzeug ___ Kindes (das)", o: ["des", "der", "dem", "das"] },
    { q: "___ Tasche ist das? (whose)", o: ["Wessen", "Wem", "Wer", "Wen"] },
    { q: "Das ist das Haus ___ Eltern. (mein, plural)", a: ["meiner"] },
    { q: "___ des Regens bleiben wir zu Hause. (because of)", a: ["Wegen"] },
    { q: "Das ist ___ Fahrrad. (Peter)", a: ["Peters"] },
    { q: "der Lehrer → des ___", a: ["Lehrers"] }
  ],
  medium: [
    { q: "das Auto ___ Bruders (mein)", a: ["meines"] },
    { q: "Trotz ___ schlechten Wetters gehen wir spazieren.", a: ["des"] },
    { q: "Während ___ Pause trinke ich Kaffee. (die)", a: ["der"] },
    { q: "der Freund → des ___", a: ["Freundes"] },
    { q: "Das ist die Wohnung ___ Freundin. (mein)", a: ["meiner"] },
    { q: "Statt ___ Autos kaufe ich ein Fahrrad. (ein)", a: ["eines"] },
    { q: "Das Ende ___ ___ war spannend. (der Film)", a: ["des", "Films"] },
    { q: "In spoken German: das Auto meines Vaters = das Auto ___ meinem Vater", a: ["von"] },
    { q: "Which sentence uses the genitive correctly?", o: ["Wegen des Staus kam ich zu spät.", "Wegen der Stau kam ich zu spät.", "Wegen den Stau kam ich zu spät.", "Wegen dem Staus kam ich zu spät."] },
    { order: "Das Auto meines Vaters ist schon zwanzig Jahre alt.", en: "My father's car is already twenty years old." }
  ],
  hard: [
    { q: "Das ist das Büro ___ ___. (der Student)", a: ["des", "Studenten"], e: "n-noun: des Studenten (no -s)." },
    { q: "Der Name ___ ___ ist schwer. (der Kollege)", a: ["des", "Kollegen"] },
    { q: "Innerhalb ___ Woche müssen Sie zahlen. (eine)", a: ["einer"] },
    { q: "Aufgrund ___ ___ Streiks fallen Züge aus. (der lang)", a: ["des", "langen"] },
    { q: "Wir wohnen außerhalb ___ Stadt.", a: ["der"] },
    { q: "Die Farbe ___ ___ Kleides gefällt mir. (dein neu)", a: ["deines", "neuen"] },
    { q: "___ Tages traf er eine alte Frau. (one day)", a: ["Eines"] },
    { q: "Which word is NOT followed by the genitive?", o: ["mit", "trotz", "während", "statt"] },
    { q: "Rewrite with the genitive: „das Haus von meinen Großeltern“ → das Haus ___ ___", a: ["meiner", "Großeltern"] },
    { order: "Trotz des schlechten Wetters sind wir in die Berge gefahren.", en: "Despite the bad weather we went to the mountains.", alt: ["Wir sind trotz des schlechten Wetters in die Berge gefahren."] }
  ],
  game: {
    type: "match", title: "Genitive Match",
    instr: "Match the nominative with its genitive form.",
    left: "Nominativ", right: "Genitiv",
    pairs: [["der Mann", "des Mannes"], ["die Frau", "der Frau"], ["das Kind", "des Kindes"], ["die Kinder", "der Kinder"],
            ["mein Vater", "meines Vaters"], ["der Student", "des Studenten"], ["das Auto", "des Autos"], ["eine Woche", "einer Woche"]]
  }
},

/* ================================================================ */
{
  id: "relative", level: "B1", icon: "🪢",
  title: "Relative Clauses",
  summary: "der Mann, der …, die Frau, die … – describe people and things in more detail.",
  rules: `
<h3>What is a relative clause?</h3>
<p>A relative clause gives more information about a noun. It starts with a <b>relative pronoun</b>, is separated by <b>commas</b>, and its conjugated verb goes to the <b>end</b>.</p>
<p class="formula">Das ist der Mann. Der Mann wohnt neben mir. → Das ist der Mann, <b>der</b> neben mir <b>wohnt</b>.</p>
<h3>Relative pronouns</h3>
<table>
<tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
<tr><td>Nominative</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Accusative</td><td><b>den</b></td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dative</td><td><b>dem</b></td><td><b>der</b></td><td><b>dem</b></td><td><b>denen</b></td></tr>
<tr><td>Genitive</td><td><b>dessen</b></td><td><b>deren</b></td><td><b>dessen</b></td><td><b>deren</b></td></tr>
</table>
<p class="small">Mostly like the definite article, except the dative plural <b>denen</b> and the genitive forms.</p>
<h3>Two questions decide the pronoun</h3>
<table>
<tr><th>Question</th><th>What it decides</th></tr>
<tr><td>1. Which noun does it refer to?</td><td><b>gender and number</b> (der Mann → masculine singular)</td></tr>
<tr><td>2. What is its role inside the relative clause?</td><td><b>case</b> (subject → Nom., object → Akk., after helfen/mit → Dat. …)</td></tr>
</table>
<table>
<tr><th>Case in the relative clause</th><th>Example</th></tr>
<tr><td>Nominative (subject)</td><td>Der Mann, <b>der</b> dort steht, ist mein Chef.</td></tr>
<tr><td>Accusative (direct object)</td><td>Der Mann, <b>den</b> ich gestern getroffen habe, ist mein Chef.</td></tr>
<tr><td>Dative (verb with dative)</td><td>Der Mann, <b>dem</b> ich geholfen habe, ist mein Chef.</td></tr>
<tr><td>Genitive (whose)</td><td>Der Mann, <b>dessen</b> Auto kaputt ist, ist mein Chef.</td></tr>
<tr><td>Dative plural</td><td>Die Kinder, mit <b>denen</b> ich spiele, sind sehr nett.</td></tr>
</table>
<h3>Prepositions come first</h3>
<p>A preposition stands <b>before</b> the relative pronoun and decides its case: <i>Die Stadt, <b>in der</b> ich wohne, ist klein. · Der Freund, <b>mit dem</b> ich in Urlaub fahre, heißt Tim. · Das Thema, <b>über das</b> wir sprechen, ist wichtig.</i></p>
<h3>wo, was, wer</h3>
<table>
<tr><th>Relative word</th><th>Used after</th><th>Example</th></tr>
<tr><td>wo</td><td>places (instead of in dem/in der)</td><td>Das ist die Stadt, <b>wo</b> ich geboren bin.</td></tr>
<tr><td>was</td><td>alles, etwas, nichts, vieles, das, superlatives as nouns, a whole clause</td><td>Das ist <b>alles, was</b> ich weiß. · Er kommt nicht, <b>was</b> mich ärgert.</td></tr>
<tr><td>wer … (der)</td><td>general statements (whoever)</td><td><b>Wer</b> viel liest, (<b>der</b>) weiß viel.</td></tr>
<tr><td>wo(r) + preposition</td><td>with was-references</td><td>Das ist etwas, <b>worüber</b> ich mich freue.</td></tr>
</table>
<div class="tip">Position: the relative clause usually comes <b>directly after</b> the noun, even in the middle of the main clause: <i>Der Film, <b>den wir gestern gesehen haben</b>, war toll.</i></div>
`,
  examples: [
    ["Das ist der Kollege, <b>der</b> immer zu spät kommt.", "That's the colleague who's always late."],
    ["Die Frau, <b>die</b> dort steht, ist meine Lehrerin.", "The woman standing over there is my teacher."],
    ["Das Buch, <b>das</b> du mir geschenkt hast, ist spannend.", "The book you gave me is exciting.", "Akk. neuter = das"],
    ["Der Film, <b>den</b> wir gestern gesehen haben, war super.", "The film we saw yesterday was great.", "Akk. masculine = den"],
    ["Das ist die Freundin, <b>der</b> ich beim Umzug geholfen habe.", "That's the friend I helped with her move.", "helfen + Dat. fem. = der"],
    ["Die Leute, <b>denen</b> das Haus gehört, wohnen in Spanien.", "The people who own the house live in Spain.", "Dat. plural = denen"],
    ["Mein Nachbar, <b>dessen</b> Hund immer bellt, ist sehr nett.", "My neighbour, whose dog always barks, is very nice."],
    ["Die Stadt, <b>in der</b> ich studiert habe, liegt am Rhein.", "The city where I studied is on the Rhine."],
    ["Das ist alles, <b>was</b> ich weiß.", "That's all I know."],
    ["Der Freund, <b>mit dem</b> ich in Urlaub fahre, kommt aus Wien.", "The friend I'm going on holiday with is from Vienna."],
    ["<b>Wer</b> früh aufsteht, hat mehr vom Tag.", "Whoever gets up early has more of the day."],
    ["Er hat die Prüfung bestanden, <b>was</b> uns sehr freut.", "He passed the exam, which makes us very happy."]
  ],
  easy: [
    { q: "Das ist der Mann, ___ neben mir wohnt.", o: ["der", "den", "dem", "die"] },
    { q: "Das ist die Frau, ___ Deutsch unterrichtet.", o: ["die", "der", "das", "den"] },
    { q: "Das ist das Kind, ___ immer lacht.", o: ["das", "der", "die", "dem"] },
    { q: "Das sind die Leute, ___ hier arbeiten.", o: ["die", "denen", "der", "das"] },
    { q: "Der Hund, ___ dort spielt, ist süß.", a: ["der"] },
    { q: "Die Stadt, ___ ich liebe, ist Wien. (Akk.)", a: ["die"] },
    { q: "Where is the verb in a relative clause?", o: ["at the end", "in position 2", "right after the pronoun", "at the beginning"] },
    { order: "Das ist die Frau, die neben uns wohnt.", en: "That's the woman who lives next to us." }
  ],
  medium: [
    { q: "Der Film, ___ ich gesehen habe, war gut.", a: ["den"], e: "sehen + Akk.; der Film → den." },
    { q: "Der Mann, ___ ich geholfen habe, war dankbar.", a: ["dem"], e: "helfen + Dat." },
    { q: "Das Buch, ___ ich lese, ist spannend.", a: ["das"] },
    { q: "Die Freundin, ___ ich ein Geschenk gebe, hat Geburtstag.", a: ["der"], e: "geben: Dat. for the receiver; die Freundin → der." },
    { q: "Die Kinder, ___ ich Bücher schenke, freuen sich.", a: ["denen"], e: "Dat. plural → denen." },
    { q: "Die Stadt, in ___ ich wohne, ist schön.", a: ["der"] },
    { q: "Der Freund, mit ___ ich Tennis spiele, heißt Tom.", a: ["dem"] },
    { q: "Das ist alles, ___ ich weiß.", o: ["was", "das", "wo", "welches"] },
    { order: "Der Film, den wir gestern gesehen haben, war super.", en: "The film we saw yesterday was great." }
  ],
  hard: [
    { q: "Der Mann, ___ Auto kaputt ist, wartet auf den Bus.", a: ["dessen"], e: "whose (masculine) → dessen." },
    { q: "Die Frau, ___ Kinder hier spielen, ist Ärztin.", a: ["deren"], e: "whose (feminine) → deren." },
    { q: "Die Kollegen, mit ___ ich arbeite, sind nett.", a: ["denen"] },
    { q: "Das Thema, über ___ wir sprechen, ist interessant.", a: ["das"] },
    { q: "Das ist das Beste, ___ ich je gegessen habe.", a: ["was"], e: "After a superlative used as noun → was." },
    { q: "___ viel Sport macht, lebt gesünder.", a: ["Wer"] },
    { q: "Er hat mich nicht angerufen, ___ mich sehr ärgert.", a: ["was"], e: "Referring to a whole clause → was." },
    { q: "Das ist der Ort, ___ ich meinen Mann kennengelernt habe.", o: ["wo", "was", "der", "den"] },
    { q: "Die Leute, ___ das Haus gehört, sind im Urlaub.", a: ["denen"], e: "gehören + Dat.; plural → denen." },
    { order: "Mein Nachbar, dessen Hund jede Nacht bellt, ist eigentlich sehr nett.", en: "My neighbour, whose dog barks every night, is actually very nice." }
  ],
  game: {
    type: "speed", title: "Relative Pronoun Rush", time: 10,
    instr: "Pick the right relative pronoun. Think about gender and case!",
    items: [
      ["der Mann, ___ dort steht", "der", "den", "dem"],
      ["der Mann, ___ ich sehe", "den", "der", "dem"],
      ["der Mann, ___ ich helfe", "dem", "den", "der"],
      ["die Frau, ___ ich kenne", "die", "der", "den"],
      ["die Frau, mit ___ ich spreche", "der", "die", "dem"],
      ["das Kind, ___ weint", "das", "dem", "der"],
      ["die Leute, mit ___ ich arbeite", "denen", "die", "den"],
      ["der Mann, ___ Auto rot ist", "dessen", "deren", "dem"],
      ["die Frau, ___ Sohn hier ist", "deren", "dessen", "der"],
      ["alles, ___ ich habe", "was", "das", "wo"],
      ["die Stadt, in ___ ich wohne", "der", "die", "dem"]
    ]
  }
},

/* ================================================================ */
{
  id: "konjunktiv2", level: "B1", icon: "💭",
  title: "Konjunktiv II",
  summary: "würde, wäre, hätte, könnte: wishes, polite requests, advice and unreal conditions.",
  rules: `
<h3>What is the Konjunktiv II for?</h3>
<table>
<tr><th>Use</th><th>Example</th><th>English</th></tr>
<tr><td>polite requests</td><td><b>Könnten</b> Sie mir bitte helfen? · Ich <b>hätte</b> gern einen Kaffee.</td><td>Could you…? · I'd like…</td></tr>
<tr><td>wishes</td><td>Ich <b>wäre</b> gern reich. · <b>Wenn</b> ich doch mehr Zeit <b>hätte</b>!</td><td>I'd like to be… · If only…</td></tr>
<tr><td>advice</td><td>Du <b>solltest</b> mehr schlafen. · An deiner Stelle <b>würde</b> ich …</td><td>You should… · If I were you…</td></tr>
<tr><td>unreal conditions</td><td><b>Wenn</b> ich Zeit <b>hätte</b>, <b>würde</b> ich kommen.</td><td>If I had time, I would come.</td></tr>
<tr><td>suggestions</td><td>Wir <b>könnten</b> ins Kino gehen. · Wie <b>wäre</b> es mit …?</td><td>We could… · How about…?</td></tr>
</table>
<h3>würde + infinitive (most verbs)</h3>
<table>
<tr><th>ich</th><th>du</th><th>er/sie/es</th><th>wir</th><th>ihr</th><th>sie/Sie</th></tr>
<tr><td>würde</td><td>würdest</td><td>würde</td><td>würden</td><td>würdet</td><td>würden</td></tr>
</table>
<p class="formula">Ich <b>würde</b> gern nach Japan <b>reisen</b>. · <b>Würdest</b> du mir das Salz <b>geben</b>?</p>
<h3>Own forms: sein, haben, modal verbs (and some others)</h3>
<table>
<tr><th></th><th>sein</th><th>haben</th><th>können</th><th>müssen</th><th>dürfen</th><th>sollen</th><th>wollen</th></tr>
<tr><td>ich</td><td>wäre</td><td>hätte</td><td>könnte</td><td>müsste</td><td>dürfte</td><td>sollte</td><td>wollte</td></tr>
<tr><td>du</td><td>wär(e)st</td><td>hättest</td><td>könntest</td><td>müsstest</td><td>dürftest</td><td>solltest</td><td>wolltest</td></tr>
<tr><td>er/sie/es</td><td>wäre</td><td>hätte</td><td>könnte</td><td>müsste</td><td>dürfte</td><td>sollte</td><td>wollte</td></tr>
<tr><td>wir</td><td>wären</td><td>hätten</td><td>könnten</td><td>müssten</td><td>dürften</td><td>sollten</td><td>wollten</td></tr>
<tr><td>ihr</td><td>wär(e)t</td><td>hättet</td><td>könntet</td><td>müsstet</td><td>dürftet</td><td>solltet</td><td>wolltet</td></tr>
<tr><td>sie/Sie</td><td>wären</td><td>hätten</td><td>könnten</td><td>müssten</td><td>dürften</td><td>sollten</td><td>wollten</td></tr>
</table>
<p class="small">Formation: Präteritum + umlaut (war → wäre, hatte → hätte, konnte → könnte). <i>sollen</i> and <i>wollen</i> have no umlaut. Some other verbs have their own forms too: <i>wüsste</i> (wissen) and <i>gäbe</i> (geben) are used in all styles; <i>käme</i> (kommen) and <i>ginge</i> (gehen) mostly in writing. <i>bräuchte</i> (brauchen) is very common in speech but counts as colloquial.</p>

<h3>Unreal conditions with wenn</h3>
<table>
<tr><th>wenn-clause (verb at the end)</th><th>main clause</th></tr>
<tr><td>Wenn ich mehr Geld <b>hätte</b>,</td><td><b>würde</b> ich ein Haus <b>kaufen</b>.</td></tr>
<tr><td>Wenn das Wetter besser <b>wäre</b>,</td><td><b>könnten</b> wir grillen.</td></tr>
<tr><td>Wenn du mehr <b>lernen würdest</b>,</td><td><b>würdest</b> du die Prüfung <b>bestehen</b>.</td></tr>
</table>
<p>Without <i>wenn</i>, the verb comes first: <i><b>Hätte</b> ich mehr Zeit, würde ich mehr lesen.</i></p>
<h3>The past: hätte / wäre + participle</h3>
<p>For things that did not happen in the past: <i>Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich <b>gekommen</b>.</i> (If I had known, I would have come.) · <i>Ich <b>hätte</b> gern mehr Zeit <b>gehabt</b>.</i></p>
<div class="tip">Reality vs. dream: <i>Wenn ich Zeit <b>habe</b>, komme ich.</i> (real, possible) – <i>Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich kommen.</i> (unreal: I don't have time).</div>
`,
  examples: [
    ["<b>Könnten</b> Sie mir bitte sagen, wie spät es ist?", "Could you please tell me what time it is?"],
    ["Ich <b>hätte</b> gern ein Glas Wasser.", "I'd like a glass of water."],
    ["Wenn ich mehr Zeit <b>hätte</b>, <b>würde</b> ich ein Instrument <b>lernen</b>.", "If I had more time, I would learn an instrument."],
    ["Wenn ich du <b>wäre</b>, <b>würde</b> ich den Job <b>nehmen</b>.", "If I were you, I'd take the job."],
    ["Du <b>solltest</b> mehr Wasser trinken.", "You should drink more water."],
    ["Ich <b>wäre</b> jetzt gern am Strand.", "I'd love to be on the beach right now."],
    ["Wir <b>könnten</b> am Samstag einen Ausflug machen.", "We could go on a trip on Saturday."],
    ["Wie <b>wäre</b> es mit einem Kaffee?", "How about a coffee?"],
    ["<b>Würdest</b> du bitte das Fenster schließen?", "Would you please close the window?"],
    ["Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich früher <b>gekommen</b>.", "If I had known that, I would have come earlier.", "past"],
    ["An deiner Stelle <b>würde</b> ich zum Arzt <b>gehen</b>.", "If I were you, I'd go to the doctor."],
    ["Es <b>wäre</b> schön, wenn du mitkommen <b>könntest</b>.", "It would be nice if you could come along."]
  ],
  easy: [
    { q: "Ich ___ gern einen Kaffee. (haben)", o: ["hätte", "hatte", "habe", "würde"] },
    { q: "___ Sie mir bitte helfen? (können)", o: ["Könnten", "Konnten", "Können", "Kannst"] },
    { q: "Ich ___ gern reich. (sein)", o: ["wäre", "war", "bin", "würde"] },
    { q: "Du ___ mehr schlafen. (sollen – advice)", o: ["solltest", "sollst", "sollen", "würdest"] },
    { q: "Ich ___ gern nach Japan reisen.", a: ["würde"] },
    { q: "___ du mir helfen? (werden – polite)", a: ["Würdest"] },
    { q: "Wir ___ ins Kino gehen. (können – suggestion)", a: ["könnten"] },
    { q: "Konjunktiv II of „haben“ (er):", a: ["hätte"] }
  ],
  medium: [
    { q: "Wenn ich Zeit ___, würde ich kommen. (haben)", a: ["hätte"] },
    { q: "Wenn das Wetter schön ___, könnten wir grillen. (sein)", a: ["wäre"] },
    { q: "Wenn ich du ___, würde ich das nicht machen.", a: ["wäre"] },
    { q: "An deiner Stelle ___ ich zum Arzt gehen.", a: ["würde"] },
    { q: "Wie ___ es mit einem Spaziergang? (sein)", a: ["wäre"] },
    { q: "Ihr ___ mehr lernen. (sollen – advice)", a: ["solltet"] },
    { q: "___ ihr Lust, mitzukommen? (haben)", a: ["Hättet"] },
    { q: "Which sentence is an UNREAL condition?", o: ["Wenn ich Geld hätte, würde ich reisen.", "Wenn ich Geld habe, reise ich.", "Als ich Geld hatte, reiste ich.", "Weil ich Geld habe, reise ich."] },
    { order: "Wenn ich mehr Zeit hätte, würde ich mehr lesen.", en: "If I had more time, I would read more.", alt: ["Ich würde mehr lesen, wenn ich mehr Zeit hätte."] }
  ],
  hard: [
    { q: "Wenn ich das gewusst ___, wäre ich gekommen.", a: ["hätte"], e: "Past Konjunktiv II: hätte + participle." },
    { q: "Wenn du früher gekommen ___, hättest du ihn gesehen.", a: [["wärst", "wärest"]], e: "kommen → sein: wärst gekommen." },
    { q: "Ich ___ gern mehr Zeit ___. (haben – past)", a: ["hätte", "gehabt"] },
    { q: "___ ich mehr Geld, würde ich ein Haus kaufen. (without wenn)", a: ["Hätte"], e: "Without wenn the verb comes first." },
    { q: "Ich ___ nicht, was ich ohne dich machen sollte. (wissen)", a: ["wüsste"] },
    { q: "Es ___ besser, wenn du jetzt gehst. (sein)", a: ["wäre"] },
    { q: "Make it unreal: „Wenn ich Zeit habe, komme ich.“ → Wenn ich Zeit ___, ___ ich kommen.", a: ["hätte", "würde"] },
    { q: "Which wish is correct?", o: ["Wenn ich doch nur mehr Zeit hätte!", "Wenn ich doch nur mehr Zeit habe!", "Wenn ich doch nur mehr Zeit hatte!", "Wenn ich doch nur mehr Zeit haben würde hätte!"] },
    { q: "Wir hätten den Zug fast ___. (verpassen)", a: ["verpasst"] },
    { order: "Wenn ich das gewusst hätte, wäre ich früher gekommen.", en: "If I had known that, I would have come earlier.", alt: ["Ich wäre früher gekommen, wenn ich das gewusst hätte."] }
  ],
  game: {
    type: "match", title: "Dream Match",
    instr: "Match the beginning with the right ending.",
    left: "Wenn…", right: "…dann",
    pairs: [["Wenn ich reich wäre,", "würde ich eine Weltreise machen."], ["Wenn ich Zeit hätte,", "würde ich dich besuchen."],
            ["Wenn es nicht regnen würde,", "könnten wir draußen essen."], ["Wenn ich du wäre,", "würde ich mich entschuldigen."],
            ["Wenn ich fliegen könnte,", "wäre ich jetzt am Meer."], ["Wenn ich das gewusst hätte,", "wäre ich früher gekommen."]]
  }
},

/* ================================================================ */
{
  id: "passive", level: "B1", icon: "⚙️",
  title: "Passive Voice (Passiv)",
  summary: "Das Haus wird gebaut: the action matters, not who does it. werden + participle.",
  rules: `
<h3>Active and passive</h3>
<table>
<tr><th>Active (who does it?)</th><th>Passive (what happens?)</th></tr>
<tr><td><u>Der Mechaniker</u> repariert <u>das Auto</u>.</td><td><u>Das Auto</u> <b>wird</b> (vom Mechaniker) <b>repariert</b>.</td></tr>
</table>
<p>The <b>accusative object</b> of the active sentence becomes the <b>subject</b> (nominative) of the passive sentence. The person who acts is often not mentioned; if needed: <b>von + dative</b> for the doer (usually a person or an organisation), <b>durch + accusative</b> for a means or a cause. With natural forces both are used: <i>vom Sturm / durch den Sturm zerstört</i>.</p>
<h3>Forms in all tenses (werden + participle)</h3>
<table>
<tr><th>Tense</th><th>Form</th><th>Example</th></tr>
<tr><td>Präsens</td><td>wird + participle</td><td>Das Haus <b>wird</b> gebaut.</td></tr>
<tr><td>Präteritum</td><td>wurde + participle</td><td>Das Haus <b>wurde</b> 1990 gebaut.</td></tr>
<tr><td>Perfekt</td><td>ist + participle + <b>worden</b></td><td>Das Haus <b>ist</b> gebaut <b>worden</b>.</td></tr>
<tr><td>Plusquamperfekt</td><td>war + participle + worden</td><td>Das Haus <b>war</b> gebaut <b>worden</b>.</td></tr>
<tr><td>with modal verb</td><td>modal + participle + <b>werden</b></td><td>Das Haus <b>muss</b> renoviert <b>werden</b>.</td></tr>
</table>
<div class="tip warn">In the Perfekt passive it is <b>worden</b>, not <i>geworden</i>: <i>Er ist operiert <b>worden</b>.</i> (<i>geworden</i> = became: <i>Er ist Arzt geworden.</i>)</div>
<h3>werden: conjugation</h3>
<table>
<tr><th></th><th>Präsens</th><th>Präteritum</th></tr>
<tr><td>ich</td><td>werde</td><td>wurde</td></tr>
<tr><td>du</td><td>wirst</td><td>wurdest</td></tr>
<tr><td>er/sie/es</td><td>wird</td><td>wurde</td></tr>
<tr><td>wir</td><td>werden</td><td>wurden</td></tr>
<tr><td>ihr</td><td>werdet</td><td>wurdet</td></tr>
<tr><td>sie/Sie</td><td>werden</td><td>wurden</td></tr>
</table>
<h3>Three uses of werden</h3>
<table>
<tr><th>werden + …</th><th>Meaning</th><th>Example</th></tr>
<tr><td>noun / adjective</td><td>become</td><td>Er <b>wird</b> Lehrer. Es <b>wird</b> kalt.</td></tr>
<tr><td>infinitive</td><td>future</td><td>Ich <b>werde</b> morgen <b>anrufen</b>.</td></tr>
<tr><td>participle</td><td>passive</td><td>Der Brief <b>wird</b> <b>geschrieben</b>.</td></tr>
</table>
<h3>When is the passive used?</h3>
<ul>
<li>The action or result matters more than the person: <i>Hier <b>wird</b> nicht <b>geraucht</b>.</i></li>
<li>The person is unknown or obvious: <i>Mein Fahrrad <b>wurde gestohlen</b>. · Der Täter <b>wurde verhaftet</b>.</i></li>
<li>Processes, instructions, news: <i>Zuerst <b>werden</b> die Kartoffeln <b>geschält</b>. · Bei dem Unfall <b>wurden</b> zwei Personen <b>verletzt</b>.</i></li>
</ul>
<p>Passive without subject (impersonal): <i>Am Sonntag <b>wird</b> nicht <b>gearbeitet</b>. · <b>Es wird</b> viel <b>gelacht</b>.</i> Dative objects stay in the dative: <i><b>Mir</b> wurde geholfen.</i></p>
`,
  examples: [
    ["Das Auto <b>wird</b> gerade <b>repariert</b>.", "The car is being repaired at the moment."],
    ["Der Brief <b>wurde</b> gestern <b>geschickt</b>.", "The letter was sent yesterday."],
    ["Mein Fahrrad <b>ist gestohlen worden</b>.", "My bike has been stolen."],
    ["Die Kirche <b>wurde</b> im 12. Jahrhundert <b>gebaut</b>.", "The church was built in the 12th century."],
    ["Hier <b>wird</b> Deutsch <b>gesprochen</b>.", "German is spoken here."],
    ["Die Hausaufgaben <b>müssen</b> bis morgen <b>gemacht werden</b>.", "The homework must be done by tomorrow.", "modal + participle + werden"],
    ["Amerika <b>wurde</b> 1492 von Kolumbus <b>entdeckt</b>.", "America was discovered by Columbus in 1492.", "von + Dativ"],
    ["Bei dem Unfall <b>wurden</b> drei Menschen <b>verletzt</b>.", "Three people were injured in the accident."],
    ["Zuerst <b>werden</b> die Zwiebeln <b>geschnitten</b>.", "First the onions are chopped.", "recipe"],
    ["Am Sonntag <b>wird</b> in unserer Firma nicht <b>gearbeitet</b>.", "Nobody works at our company on Sundays.", "impersonal passive"],
    ["Der Patient <b>ist</b> gestern <b>operiert worden</b>.", "The patient was operated on yesterday."],
    ["Die Straße <b>wurde</b> durch den Sturm <b>zerstört</b>.", "The road was destroyed by the storm.", "durch + Akk. (cause)"]
  ],
  easy: [
    { q: "Das Haus ___ gebaut. (Präsens)", o: ["wird", "werden", "wurde", "ist"] },
    { q: "Die Häuser ___ gebaut. (Präsens)", o: ["werden", "wird", "wurden", "sind"] },
    { q: "Das Auto wird ___. (reparieren)", o: ["repariert", "reparieren", "reparierte", "gerepariert"] },
    { q: "Der Brief ___ gestern geschrieben. (Präteritum)", o: ["wurde", "wird", "würde", "worden"] },
    { q: "Hier ___ Englisch gesprochen. (Präsens)", a: ["wird"] },
    { q: "Die Fenster werden ___. (putzen)", a: ["geputzt"] },
    { q: "Which sentence is passive?", o: ["Der Kuchen wird gebacken.", "Er backt einen Kuchen.", "Er wird Bäcker.", "Er wird einen Kuchen backen."] },
    { q: "Das Essen ___ gekocht. (Präsens)", a: ["wird"] }
  ],
  medium: [
    { q: "Die Kirche ___ 1850 ___. (bauen – Präteritum)", a: ["wurde", "gebaut"] },
    { q: "Die Briefe ___ gestern ___. (schicken – Präteritum)", a: ["wurden", "geschickt"] },
    { q: "Amerika wurde ___ Kolumbus entdeckt.", a: ["von"] },
    { q: "Das Problem muss gelöst ___.", a: ["werden"], e: "Modal verb + participle + werden." },
    { q: "Active → passive: „Man repariert die Straße.“ → Die Straße ___ ___.", a: ["wird", "repariert"] },
    { q: "Active → passive: „Der Lehrer korrigiert die Tests.“ → Die Tests ___ vom Lehrer ___.", a: ["werden", "korrigiert"] },
    { q: "Am Sonntag ___ nicht gearbeitet.", a: ["wird"] },
    { q: "In „Er wird Arzt.“, werden means:", o: ["become", "passive", "future", "would"] },
    { order: "Das Auto wird gerade in der Werkstatt repariert.", en: "The car is being repaired in the garage at the moment." }
  ],
  hard: [
    { q: "Perfekt: Mein Fahrrad ist gestohlen ___.", a: ["worden"], e: "Perfekt passive: ist + participle + worden." },
    { q: "Perfekt: Die Patienten ___ gestern operiert ___.", a: ["sind", "worden"] },
    { q: "Die Rechnung hätte gestern bezahlt werden ___. (müssen)", a: ["müssen"], e: "Past modal passive: hätte + participle + werden + modal infinitive." },
    { q: "Die Straße wurde ___ den Sturm zerstört. (cause)", a: ["durch"] },
    { q: "Passive: „Man hilft mir.“ → ___ wird geholfen.", a: ["Mir"], e: "Dative objects stay in the dative; no subject." },
    { q: "Active → passive (Präteritum): „Die Polizei verhaftete den Dieb.“ → Der Dieb ___ von der Polizei ___.", a: ["wurde", "verhaftet"] },
    { q: "Active → passive (modal): „Man muss die Wohnung renovieren.“ → Die Wohnung muss ___ ___.", a: ["renoviert", "werden"] },
    { q: "Which is correct?", o: ["Er ist operiert worden.", "Er ist operiert geworden.", "Er wurde operiert worden.", "Er hat operiert worden."] },
    { q: "Bei dem Unfall ___ niemand verletzt. (Präteritum)", a: ["wurde"] },
    { order: "Das Museum wurde im Jahr 1902 eröffnet.", en: "The museum was opened in 1902.", alt: ["Im Jahr 1902 wurde das Museum eröffnet."] }
  ],
  game: {
    type: "sort", title: "What does werden do?",
    instr: "Sort the sentences: is werden used for the passive, the future, or does it mean “become”?",
    buckets: ["Passive", "Future", "become"],
    items: [["Das Haus wird gebaut.", "Passive"], ["Ich werde morgen kommen.", "Future"], ["Er wird Arzt.", "become"],
            ["Die Tür wird geöffnet.", "Passive"], ["Es wird kalt.", "become"], ["Wir werden dich besuchen.", "Future"],
            ["Der Brief wurde geschrieben.", "Passive"], ["Sie wird bald 30.", "become"], ["Ihr werdet es sehen.", "Future"],
            ["Hier wird nicht geraucht.", "Passive"], ["Das Wetter wird besser.", "become"]]
  }
},

/* ================================================================ */
{
  id: "infzu", level: "B1", icon: "🎯",
  title: "Infinitive with zu, um … zu, damit",
  summary: "Ich habe keine Lust, zu kochen. Ich lerne, um in Wien zu studieren.",
  rules: `
<h3>Infinitive clauses with zu</h3>
<p>Many verbs, adjectives and nouns are followed by an infinitive clause with <b>zu</b>. The infinitive with <i>zu</i> goes to the <b>end</b>. The infinitive has no subject of its own: the doer is usually the subject of the main clause (<i>Ich versuche, … zu …</i>); with verbs like <i>bitten, erlauben, raten, empfehlen</i> it is the object (<i>Ich bitte <b>dich</b>, pünktlich zu sein.</i>); after <i>es ist + adjective</i> it is often people in general.</p>
<table>
<tr><th>After …</th><th>Typical words</th><th>Example</th></tr>
<tr><td>verbs</td><td>anfangen, aufhören, beginnen, vergessen, versuchen, vorhaben, planen, sich freuen, hoffen, empfehlen, erlauben, verbieten, bitten, raten</td><td>Ich <b>versuche</b>, jeden Tag Deutsch <b>zu sprechen</b>.</td></tr>
<tr><td>adjectives + sein</td><td>Es ist wichtig / schwer / leicht / schön / verboten …</td><td>Es ist <b>wichtig</b>, genug Wasser <b>zu trinken</b>.</td></tr>
<tr><td>nouns + haben</td><td>Lust, Zeit, Angst, die Möglichkeit, die Absicht, Spaß machen</td><td>Ich habe keine <b>Lust</b>, heute <b>zu kochen</b>.</td></tr>
</table>
<h3>Where does zu go?</h3>
<table>
<tr><th>Verb type</th><th>Form</th><th>Example</th></tr>
<tr><td>normal</td><td>zu + infinitive</td><td>Es ist schön, dich <b>zu sehen</b>.</td></tr>
<tr><td>separable</td><td>prefix + <b>zu</b> + verb (one word)</td><td>Vergiss nicht, das Licht <b>auszumachen</b>. · Ich habe vor, früh <b>aufzustehen</b>.</td></tr>
<tr><td>with modal / Perfekt (B2)</td><td>… zu + modal / haben</td><td>Ich hoffe, dich bald sehen <b>zu können</b>. · Er behauptet, das nicht gewusst <b>zu haben</b>.</td></tr>
</table>
<div class="tip warn">No <b>zu</b> after modal verbs, <i>werden, lassen</i>, and verbs of perception (<i>sehen, hören</i>) or <i>gehen, bleiben</i> + infinitive, and <i>lernen</i> with a short infinitive (but: <i>Ich lerne, mich besser zu konzentrieren.</i>): <i>Ich <b>kann</b> schwimmen. Ich <b>gehe</b> einkaufen. Ich <b>lasse</b> mein Auto reparieren.</i></div>
<h3>Purpose: um … zu and damit</h3>
<table>
<tr><th>Structure</th><th>When</th><th>Example</th></tr>
<tr><td><b>um … zu</b> + infinitive</td><td>same subject in both clauses</td><td>Ich lerne Deutsch, <b>um</b> in Wien <b>zu studieren</b>. (I learn – I study)</td></tr>
<tr><td><b>damit</b> + clause (verb at the end)</td><td>different subjects (also possible with the same subject)</td><td>Ich spreche langsam, <b>damit</b> du mich <b>verstehst</b>. (I speak – you understand)</td></tr>
</table>
<p>Question: <b>Wozu?</b> / <b>Warum?</b> – <i>Wozu brauchst du das Geld? – Um ein Auto zu kaufen.</i></p>
<h3>ohne … zu, statt … zu</h3>
<table>
<tr><th>Structure</th><th>Meaning</th><th>Example</th></tr>
<tr><td>ohne … zu</td><td>without doing</td><td>Er ging, <b>ohne</b> sich <b>zu verabschieden</b>.</td></tr>
<tr><td>(an)statt … zu</td><td>instead of doing</td><td><b>Statt</b> zu lernen, spielt er Computerspiele.</td></tr>
<tr><td>ohne dass / statt dass</td><td>with different subjects</td><td>Er ging, <b>ohne dass</b> wir es merkten.</td></tr>
</table>
<h3>dass-clause or zu-infinitive?</h3>
<p>If the subject is the same, the zu-infinitive is shorter and more elegant: <i>Ich hoffe, <b>dass ich</b> bald <b>komme</b>.</i> → <i>Ich hoffe, bald <b>zu kommen</b>.</i> If the subjects are different, you need <i>dass</i>: <i>Ich hoffe, <b>dass du</b> bald kommst.</i></p>
`,
  examples: [
    ["Ich habe keine Lust, heute <b>zu kochen</b>.", "I don't feel like cooking today."],
    ["Es ist wichtig, regelmäßig Sport <b>zu machen</b>.", "It's important to do sport regularly."],
    ["Hast du Zeit, mir <b>zu helfen</b>?", "Do you have time to help me?"],
    ["Vergiss nicht, die Tür <b>abzuschließen</b>!", "Don't forget to lock the door!", "separable: ab-zu-schließen"],
    ["Ich habe vor, nächstes Jahr in Berlin <b>zu studieren</b>.", "I'm planning to study in Berlin next year."],
    ["Er hat aufgehört <b>zu rauchen</b>.", "He has stopped smoking."],
    ["Ich lerne Deutsch, <b>um</b> in Deutschland <b>zu arbeiten</b>.", "I'm learning German in order to work in Germany."],
    ["Ich erkläre es noch einmal, <b>damit</b> alle es <b>verstehen</b>.", "I'll explain it again so that everybody understands."],
    ["Sie ging aus dem Haus, <b>ohne</b> etwas <b>zu essen</b>.", "She left the house without eating anything."],
    ["<b>Statt</b> den Bus <b>zu nehmen</b>, gehe ich zu Fuß.", "Instead of taking the bus, I walk."],
    ["Es macht mir Spaß, neue Leute kennen<b>zu</b>lernen.", "I enjoy meeting new people."],
    ["Ich freue mich, Sie <b>kennenzulernen</b>.", "I'm pleased to meet you."]
  ],
  easy: [
    { q: "Ich habe keine Lust, ___ kochen.", o: ["zu", "um", "–"] },
    { q: "Es ist schön, dich ___ sehen.", o: ["zu", "um", "damit"] },
    { q: "Ich kann gut ___. (schwimmen)", o: ["schwimmen", "zu schwimmen", "um zu schwimmen"], e: "No zu after modal verbs." },
    { q: "Hast du Zeit, mir ___ ___? (helfen)", a: ["zu", "helfen"] },
    { q: "Es ist wichtig, viel Wasser zu ___. (trinken)", a: ["trinken"] },
    { q: "Ich lerne Deutsch, ___ in Wien zu arbeiten.", a: ["um"] },
    { q: "Er hat aufgehört, ___ rauchen.", a: ["zu"] },
    { q: "Ich gehe heute ___. (einkaufen)", o: ["einkaufen", "einzukaufen", "zu einkaufen"], e: "gehen + infinitive: no zu." }
  ],
  medium: [
    { q: "Vergiss nicht, das Fenster ___. (zumachen)", a: ["zuzumachen"], e: "Separable: zu-zu-machen in one word." },
    { q: "Ich habe vor, früh ___. (aufstehen)", a: ["aufzustehen"] },
    { q: "Ich spreche langsam, ___ du mich verstehst.", a: ["damit"], e: "Different subjects → damit." },
    { q: "Ich spare Geld, ___ ein Auto ___ ___.", a: ["um", "zu", "kaufen"] },
    { q: "Er ging, ___ sich zu verabschieden. (without)", a: ["ohne"] },
    { q: "___ zu arbeiten, sieht er fern. (instead of)", a: [["Statt", "Anstatt"]] },
    { q: "Es macht mir Spaß, neue Leute ___. (kennenlernen)", a: ["kennenzulernen"] },
    { q: "Which sentence is correct?", o: ["Ich hoffe, dass du bald kommst.", "Ich hoffe, du bald zu kommen.", "Ich hoffe, um du bald kommst.", "Ich hoffe, damit zu kommen."], e: "Different subjects (ich / du) → dass." },
    { order: "Ich habe keine Lust, heute Abend auszugehen.", en: "I don't feel like going out tonight." }
  ],
  hard: [
    { q: "Rewrite: „Ich hoffe, dass ich die Prüfung bestehe.“ → Ich hoffe, die Prüfung ___ ___.", a: ["zu", "bestehen"] },
    { q: "Rewrite: „Ich gehe zur Bank, weil ich Geld abheben will.“ → Ich gehe zur Bank, um Geld ___.", a: ["abzuheben"] },
    { q: "Ich bringe die Kinder zur Oma, ___ wir in Ruhe arbeiten können.", a: ["damit"] },
    { q: "Ich hoffe, dich bald wieder sehen zu ___. (können)", a: ["können"] },
    { q: "Er behauptet, das Geld nicht genommen zu ___.", a: ["haben"] },
    { q: "Sie verließ das Haus, ohne ___ wir es merkten.", a: ["dass"] },
    { q: "Which needs zu?", o: ["Ich versuche, pünktlich ___ sein.", "Ich muss pünktlich ___ sein.", "Ich werde pünktlich ___ sein.", "Ich lasse mein Auto ___ reparieren."] },
    { q: "Der Arzt hat mir empfohlen, weniger Zucker ___ essen.", a: ["zu"] },
    { order: "Statt den Bus zu nehmen, fahre ich jeden Tag mit dem Fahrrad.", en: "Instead of taking the bus, I cycle every day.", alt: ["Ich fahre jeden Tag mit dem Fahrrad, statt den Bus zu nehmen."] },
    { order: "Ich lerne jeden Tag, um die Prüfung zu bestehen.", en: "I study every day in order to pass the exam.", alt: ["Um die Prüfung zu bestehen, lerne ich jeden Tag."] }
  ],
  game: {
    type: "sort", title: "zu or no zu?",
    instr: "Does the sentence need zu before the infinitive?",
    buckets: ["with zu", "without zu"],
    items: [["Ich habe keine Lust, … kochen.", "with zu"], ["Ich muss … kochen.", "without zu"], ["Es ist schwer, … warten.", "with zu"],
            ["Ich gehe … schwimmen.", "without zu"], ["Er versucht, … schlafen.", "with zu"], ["Wir werden … kommen.", "without zu"],
            ["Vergiss nicht, … anrufen.", "with zu"], ["Ich höre ihn … singen.", "without zu"], ["Hast du Zeit, … helfen?", "with zu"],
            ["Sie kann gut … tanzen.", "without zu"], ["Er hat aufgehört, … rauchen.", "with zu"], ["Ich lasse das Auto … reparieren.", "without zu"]]
  }
},

/* ================================================================ */
{
  id: "temporal", level: "B1", icon: "⏳",
  title: "Temporal Clauses & Plusquamperfekt",
  summary: "als, wenn, während, bevor, nachdem, seit, bis – and the past of the past: hatte gemacht.",
  rules: `
<h3>Plusquamperfekt: the past before the past</h3>
<p>Use it for an action that happened <b>before</b> another past action. Form: <b>hatte / war</b> + participle.</p>
<table>
<tr><th>First (Plusquamperfekt)</th><th>Then (Präteritum / Perfekt)</th></tr>
<tr><td>Nachdem ich gegessen <b>hatte</b>,</td><td><b>ging</b> ich spazieren.</td></tr>
<tr><td>Als wir ankamen, <b>war</b> der Zug schon <b>abgefahren</b>.</td><td>(the train left before we arrived)</td></tr>
</table>
<table>
<tr><th></th><th>with haben</th><th>with sein</th></tr>
<tr><td>ich</td><td>hatte gegessen</td><td>war gegangen</td></tr>
<tr><td>du</td><td>hattest gegessen</td><td>warst gegangen</td></tr>
<tr><td>er/sie/es</td><td>hatte gegessen</td><td>war gegangen</td></tr>
<tr><td>wir / sie</td><td>hatten gegessen</td><td>waren gegangen</td></tr>
</table>
<h3>Temporal conjunctions (verb at the end)</h3>
<table>
<tr><th>Conjunction</th><th>Meaning</th><th>Example</th></tr>
<tr><td>als</td><td>when – <b>one</b> event / period in the past</td><td><b>Als</b> ich 18 war, zog ich nach Berlin.</td></tr>
<tr><td>wenn</td><td>when(ever) – repeated (past) or present/future</td><td><b>Wenn</b> ich nach Hause kam, war das Essen fertig. · <b>Wenn</b> du ankommst, ruf mich an.</td></tr>
<tr><td>während</td><td>while (at the same time)</td><td><b>Während</b> ich koche, deckst du den Tisch.</td></tr>
<tr><td>bevor</td><td>before</td><td><b>Bevor</b> ich ins Bett gehe, lese ich.</td></tr>
<tr><td>nachdem</td><td>after (tense shift!)</td><td><b>Nachdem</b> ich gefrühstückt <b>habe</b>, <b>gehe</b> ich los.</td></tr>
<tr><td>seit / seitdem</td><td>since (until now)</td><td><b>Seit</b> ich in Wien wohne, spreche ich besser Deutsch.</td></tr>
<tr><td>bis</td><td>until</td><td>Warte hier, <b>bis</b> ich zurückkomme.</td></tr>
<tr><td>sobald</td><td>as soon as</td><td><b>Sobald</b> ich Zeit habe, rufe ich dich an.</td></tr>
<tr><td>solange</td><td>as long as</td><td><b>Solange</b> es regnet, bleiben wir drinnen.</td></tr>
</table>
<div class="tip warn"><b>als or wenn?</b> In the past: <b>one time</b> → <i>als</i>, <b>every time</b> → <i>wenn</i> (often with <i>immer</i>): <i><b>Als</b> ich Kind war, … · <b>Immer wenn</b> ich Oma besuchte, backte sie Kuchen.</i> In the present and future: always <i>wenn</i>.</div>
<h3>nachdem: tense shift</h3>
<table>
<tr><th>nachdem-clause</th><th>main clause</th></tr>
<tr><td>Perfekt: Nachdem ich gegessen <b>habe</b>,</td><td>Präsens: <b>gehe</b> ich spazieren.</td></tr>
<tr><td>Plusquamperfekt: Nachdem ich gegessen <b>hatte</b>,</td><td>Präteritum: <b>ging</b> ich spazieren.</td></tr>
</table>
<h3>Prepositions with the same meaning (more formal, B2 nominal style)</h3>
<table>
<tr><th>Conjunction (clause)</th><th>Preposition (noun)</th></tr>
<tr><td>während ich arbeite</td><td>während der Arbeit (Gen.)</td></tr>
<tr><td>bevor ich abreise</td><td>vor der Abreise (Dat.)</td></tr>
<tr><td>nachdem ich angekommen bin</td><td>nach der Ankunft (Dat.)</td></tr>
<tr><td>seit ich umgezogen bin</td><td>seit dem Umzug (Dat.)</td></tr>
<tr><td>bis ich zurückkomme</td><td>bis zu meiner Rückkehr</td></tr>
</table>
`,
  examples: [
    ["<b>Als</b> ich ein Kind war, wohnten wir auf dem Land.", "When I was a child, we lived in the countryside."],
    ["<b>Immer wenn</b> es regnete, spielten wir drinnen.", "Whenever it rained, we played inside."],
    ["<b>Wenn</b> du in Berlin bist, besuch mich!", "When you're in Berlin, visit me!"],
    ["<b>Während</b> ich telefoniere, kannst du schon essen.", "While I'm on the phone, you can start eating."],
    ["<b>Bevor</b> du gehst, mach bitte das Licht aus.", "Before you go, please switch off the light."],
    ["<b>Nachdem</b> wir gegessen <b>hatten</b>, gingen wir spazieren.", "After we had eaten, we went for a walk."],
    ["Als ich zum Bahnhof kam, <b>war</b> der Zug schon <b>abgefahren</b>.", "When I got to the station, the train had already left."],
    ["<b>Seit</b> ich jeden Tag laufe, fühle ich mich fitter.", "Since I've been running every day, I've felt fitter."],
    ["Bitte warte, <b>bis</b> ich zurückkomme.", "Please wait until I come back."],
    ["<b>Sobald</b> ich die Ergebnisse habe, schreibe ich dir.", "As soon as I have the results, I'll write to you."],
    ["Ich <b>hatte</b> meinen Pass <b>vergessen</b>, deshalb konnte ich nicht fliegen.", "I had forgotten my passport, so I couldn't fly."],
    ["<b>Nach dem</b> Essen trinken wir einen Espresso.", "After the meal we'll have an espresso.", "preposition instead of clause"]
  ],
  easy: [
    { q: "___ ich ein Kind war, hatte ich einen Hund. (one period in the past)", o: ["Als", "Wenn", "Ob"] },
    { q: "___ ich nach Hause komme, koche ich. (every day)", o: ["Wenn", "Als", "Bevor"] },
    { q: "___ ich koche, hörst du Musik. (at the same time)", o: ["Während", "Bevor", "Nachdem"] },
    { q: "___ ich ins Bett gehe, putze ich die Zähne.", o: ["Bevor", "Nachdem", "Seit"] },
    { q: "Warte hier, ___ ich zurückkomme.", a: ["bis"] },
    { q: "Plusquamperfekt: Ich ___ schon gegessen.", o: ["hatte", "habe", "hätte", "war"] },
    { q: "Plusquamperfekt: Er ___ schon gegangen.", o: ["war", "hatte", "ist", "wäre"] },
    { q: "___ ich in Wien wohne, bin ich glücklich. (since)", a: ["Seit"] }
  ],
  medium: [
    { q: "Nachdem ich gefrühstückt ___, gehe ich zur Arbeit.", a: ["habe"], e: "nachdem + Perfekt → main clause Präsens." },
    { q: "Nachdem wir gegessen ___, gingen wir spazieren.", a: ["hatten"], e: "nachdem + Plusquamperfekt → main clause Präteritum." },
    { q: "Als ich ankam, ___ der Film schon ___. (anfangen)", a: ["hatte", "angefangen"] },
    { q: "___ ich Zeit habe, rufe ich dich an. (as soon as)", a: ["Sobald"] },
    { q: "Immer ___ ich Oma besuchte, backte sie Kuchen.", a: ["wenn"] },
    { q: "___ ich 2015 in Spanien war, lernte ich Pedro kennen.", a: ["Als"] },
    { q: "Er ___ den Schlüssel verloren, deshalb kam er nicht rein. (Plusquamperfekt)", a: ["hatte"] },
    { q: "Which is correct?", o: ["Als ich gestern nach Hause kam, war niemand da.", "Wenn ich gestern nach Hause kam, war niemand da.", "Als ich gestern nach Hause kam, niemand war da.", "Als ich kam gestern nach Hause, war niemand da."] },
    { order: "Bevor ich zur Arbeit fahre, trinke ich einen Kaffee.", en: "Before I drive to work, I drink a coffee.", alt: ["Ich trinke einen Kaffee, bevor ich zur Arbeit fahre."] }
  ],
  hard: [
    { q: "Als wir zum Bahnhof kamen, ___ der Zug schon ___. (abfahren)", a: ["war", "abgefahren"] },
    { q: "Nachdem sie das Studium beendet ___, ___ sie nach Kanada. (ziehen – Präteritum)", a: ["hatte", "zog"] },
    { q: "Rewrite with a preposition: „Bevor ich abreise, rufe ich dich an.“ → ___ ___ Abreise rufe ich dich an.", a: ["Vor", "der"] },
    { q: "Rewrite with a preposition: „Während ich arbeite, höre ich Musik.“ → ___ ___ Arbeit höre ich Musik.", a: ["Während", "der"] },
    { q: "Rewrite with a clause: „Nach dem Essen schlafe ich.“ → ___ ich gegessen habe, schlafe ich.", a: ["Nachdem"] },
    { q: "___ es regnet, bleiben wir im Haus. (as long as)", a: ["Solange"] },
    { q: "Which sentence uses the tenses correctly?", o: ["Nachdem er angerufen hatte, fuhr er los.", "Nachdem er angerufen hat, fuhr er los.", "Nachdem er anrief, fährt er los.", "Nachdem er angerufen hatte, fährt er los."] },
    { q: "Seit ich hier ___, habe ich viele Freunde gefunden. (wohnen)", a: ["wohne"], e: "seit + present tense for something still true." },
    { q: "Ich konnte nicht schlafen, weil ich zu viel Kaffee getrunken ___.", a: ["hatte"] },
    { order: "Nachdem wir den Film gesehen hatten, gingen wir noch etwas trinken.", en: "After we had seen the film, we went for a drink." }
  ],
  game: {
    type: "match", title: "Conjunction Match",
    instr: "Match the conjunction with its meaning.",
    left: "Deutsch", right: "English",
    pairs: [["als", "when (once, past)"], ["wenn", "when(ever)"], ["während", "while"], ["bevor", "before"],
            ["nachdem", "after"], ["seit", "since"], ["bis", "until"], ["sobald", "as soon as"]]
  }
}
);
