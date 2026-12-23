/* =========================================================
   "Understand it first" – plain-language explanations, B1
   Format: see explain_a1.js
   ========================================================= */
window.EXPLAIN = window.EXPLAIN || {};
Object.assign(window.EXPLAIN, {

satzbau: {
  idea: "<p>Every German clause is built on the same <b>frame with five zones</b>. Once you know the frame, you can build any sentence – from „Ich komme.“ to a long sentence with modal verbs, objects and a subordinate clause.</p><p><b>Vorfeld</b> (position 1) · <b>left bracket</b> (the conjugated verb, or the conjunction in a subordinate clause) · <b>Mittelfeld</b> (the middle: subject, objects, time, place …) · <b>right bracket</b> (infinitive, participle, prefix – in a subordinate clause also the conjugated verb) · <b>Nachfeld</b> (after the bracket: mostly subordinate and infinitive clauses).</p><p>The verbs form the <b>bracket</b> (Satzklammer). Everything else is placed inside it, in a predictable order.</p>",
  whenTitle: "The three clause types in the frame",
  when: [
    ["Main clause (statement, W-question): verb in position 2", "One element in the Vorfeld, the conjugated verb in the left bracket, other verb parts in the right bracket.", "[Morgen] <b>muss</b> [ich früh] <b>aufstehen</b>. · [Was] <b>hast</b> [du gestern] <b>gemacht</b>?"],
    ["Yes/no question and imperative: verb in position 1", "The Vorfeld is empty.", "<b>Hast</b> [du den Brief] <b>gelesen</b>? · <b>Ruf</b> [mich morgen] <b>an</b>!"],
    ["Subordinate clause: verb at the end", "The conjunction (weil, dass …) or the relative pronoun occupies the left bracket; ALL verbs go into the right bracket, the conjugated one last.", "…, <b>weil</b> [ich morgen früh] <b>aufstehen muss</b>."],
    ["The Nachfeld: what comes after the bracket", "Subordinate clauses, infinitive clauses and comparisons with als/wie are usually placed after the right bracket, so the bracket does not get too long.", "Ich habe vergessen, <b>dich anzurufen</b>. · Er ist größer geworden <b>als sein Vater</b>."]
  ],
  lists: [
    { title: "Order in the Mittelfeld – the rule of thumb", note: "From left to right. Short and known information comes early, new and important information late.", items: ["1. subject (if not in the Vorfeld)", "2. pronouns: Nom. → Akk. → Dat. (er – es – ihm)", "3. dative noun", "4. time (wann?)", "5. reason (warum?)", "6. manner (wie?)", "7. accusative noun (new info)", "8. place / direction (wo? wohin?)", "9. prepositional object", "→ nicht before the part it negates"] },
    { title: "What can stand in the Vorfeld (position 1)?", items: ["the subject", "a time: Gestern …", "a place: In Berlin …", "an object: Den Film …", "a whole subordinate clause: Weil es regnet, …", "an adverb: Deshalb / Leider …", "NOT: und, aber, oder, denn, sondern"] }
  ],
  how: [
    "<b>Collect the verbs</b> of your sentence and decide which one is conjugated (helper, modal or main verb).",
    "<b>Choose the clause type:</b> main clause → conjugated verb in position 2; question/imperative → position 1; subordinate clause → conjunction first, all verbs at the end.",
    "<b>Fill the right bracket</b> with the other verb parts in this order: <i>gesehen haben</i>, <i>abholen müssen</i>, <i>repariert werden</i> – the verb that „rules“ the others comes last (in a subordinate clause that is the conjugated verb).",
    "<b>Choose the Vorfeld</b> (main clause only): the subject, or what connects to the previous sentence / what you want to stress.",
    "<b>Order the Mittelfeld</b> (a guideline, see the list above): subject → pronouns → dative noun → time → reason → manner → accusative noun → place → prepositional object.",
    "<b>Move long parts to the Nachfeld</b>: subordinate clauses and zu-infinitives come after the right bracket.",
    "<b>Check:</b> exactly one element before the verb? Bracket closed? Comma before every subordinate clause?"
  ],
  mistakes: [
    ["Gestern ich habe meinen Freund getroffen.", "Gestern habe ich meinen Freund getroffen.", "Only one element in the Vorfeld."],
    ["Ich habe getroffen gestern meinen Freund.", "Ich habe gestern meinen Freund getroffen.", "The participle closes the bracket at the end."],
    ["Ich habe meinem Bruder es gegeben.", "Ich habe es meinem Bruder gegeben.", "Pronouns come before nouns in the Mittelfeld."],
    ["…, weil ich habe das nicht gewusst.", "…, weil ich das nicht gewusst habe.", "Subordinate clause: conjugated verb last."],
    ["Ich bin nach Hamburg gestern mit dem Zug gefahren.", "Ich bin gestern mit dem Zug nach Hamburg gefahren.", "Time – manner – place."],
    ["Ich habe, dich anzurufen, vergessen.", "Ich habe vergessen, dich anzurufen.", "Infinitive clauses go to the Nachfeld."]
  ]
},

adjectives: {
  idea: "<p>An adjective <b>before a noun</b> needs an ending. The reason: in German the <b>gender and case must be visible once</b> in front of the noun. If the article already shows them clearly, the adjective only adds a „weak“ ending (-e or -en). If the article shows nothing (ein, mein, kein without ending) or there is no article, the adjective must show the information itself with a „strong“ ending (-er, -es, -em …).</p><p>After sein, werden, bleiben (predicative use) the adjective has <b>no ending</b>: <i>Der Film ist neu.</i></p>",
  whenTitle: "Which ending? – three situations",
  when: [
    ["After der, die, das, dieser, jeder, welcher, alle → weak endings", "The article shows everything, so the adjective only takes <b>-e</b> or <b>-en</b>. -e in the 5 „easy“ places: Nom. singular (m/f/n) and Akk. feminine + neuter. Everywhere else -en.", "<b>der</b> neu<b>e</b> Film · <b>den</b> neu<b>en</b> Film · <b>mit dem</b> neu<b>en</b> Film · <b>die</b> neu<b>en</b> Filme"],
    ["After ein, kein, mein, dein … → mixed endings", "Like after der – except where ein has <b>no ending</b> (masc. Nom., neut. Nom./Akk.): there the adjective takes the ending of der/das: <b>-er</b> / <b>-es</b>.", "<b>ein</b> neu<b>er</b> Film · <b>ein</b> neu<b>es</b> Buch · <b>einen</b> neu<b>en</b> Film · <b>mit meinem</b> neu<b>en</b> Auto"],
    ["No article (or numbers, viele, einige, mehrere) → strong endings", "The adjective takes the ending of the definite article: der → -er, die → -e, das → -es, dem → -em, den → -en. Only exception: genitive masc./neut. -en.", "heiß<b>er</b> Kaffee · kalt<b>e</b> Milch · frisch<b>es</b> Brot · mit kalt<b>em</b> Wasser · zwei gut<b>e</b> Freunde"]
  ],
  how: [
    "<b>Is the adjective directly before a noun?</b> If not (Das Auto ist <u>neu</u>) → no ending. Stop.",
    "<b>Find gender, number and case</b> of the noun (use the case decision guide).",
    "<b>Look at the word before the adjective:</b> der-word, ein-word or nothing?",
    "<b>der-word</b> → -e (Nom. sg., Akk. fem./neut.) or -en (everything else).",
    "<b>ein-word</b> → same as der-word, BUT ein (masc. Nom.) → -er, ein (neut. Nom./Akk.) → -es.",
    "<b>Nothing</b> → ending of der/die/das/dem/den (except Gen. m/n -en).",
    "<b>All adjectives in a row get the same ending:</b> <i>ein schön<b>es</b>, groß<b>es</b> Zimmer</i>."
  ],
  mistakes: [
    ["ein neue Auto", "ein neues Auto", "ein shows nothing for neuter → the adjective takes -es."],
    ["der neuer Film", "der neue Film", "der already shows masculine → weak -e."],
    ["mit meinem neue Freund", "mit meinem neuen Freund", "Dative → -en after an article word."],
    ["Der Film ist neuer.", "Der Film ist neu.", "After sein: no ending (unless it is a comparative: neuer = newer)."],
    ["Ich trinke kalt Wasser.", "Ich trinke kaltes Wasser.", "No article → strong ending."]
  ]
},

praeteritum: {
  idea: "<p>The <b>Präteritum</b> (simple past) is the past tense of <b>written narration</b>: stories, novels, reports, newspapers. In everyday speech Germans mostly use the Perfekt – except for <b>sein, haben, the modal verbs</b> and a few others (es gab, ich wusste), which are almost always used in the Präteritum.</p><p>Both tenses mean the same thing – a finished past action. The choice depends on <b>spoken vs. written</b> style (in southern Germany even more Perfekt, in the north a little more Präteritum).</p>",
  whenTitle: "When do you use the Präteritum?",
  when: [
    ["Written stories and reports", "", "Es <b>war</b> einmal ein König. Er <b>hatte</b> drei Töchter …"],
    ["sein, haben, modal verbs – also in speech", "", "Ich <b>war</b> gestern krank. · Wir <b>hatten</b> keine Zeit. · Ich <b>musste</b> arbeiten."],
    ["Some frequent verbs in speech", "es gab, ich wusste, ich dachte, ich fand, es ging", "Es <b>gab</b> keine Tickets mehr. · Ich <b>wusste</b> das nicht."],
    ["Formal written texts and the news", "", "Der Minister <b>erklärte</b>, …"]
  ],
  how: [
    "<b>Is the verb regular (weak)?</b> → stem + <b>-te</b> + ending: ich mach<b>te</b>, du mach<b>test</b>, wir mach<b>ten</b>. Stems in -t/-d or consonant + m/n: arbeit<b>ete</b>, öffn<b>ete</b>.",
    "<b>Irregular (strong)?</b> → learn the new stem (gehen → <b>ging</b>, sehen → <b>sah</b>) and add the endings without -te: ich ging, du ging<b>st</b>, wir ging<b>en</b>.",
    "<b>Mixed verbs</b> (bringen, denken, kennen, wissen …) → changed stem + -te: <b>brachte</b>, <b>dachte</b>, <b>kannte</b>, <b>wusste</b>.",
    "<b>Modal verbs</b> → no umlaut + -te: konnte, musste, durfte, wollte, sollte, mochte.",
    "<b>ich and er/sie/es are always identical</b> (no ending in strong verbs): ich ging – er ging.",
    "<b>Separable verbs split</b> as in the present: <i>Der Zug kam um acht <b>an</b>.</i>"
  ],
  mistakes: [
    ["Ich gingte nach Hause.", "Ich ging nach Hause.", "Strong verbs take no -te."],
    ["Er bringte Blumen.", "Er brachte Blumen.", "Mixed verb: changed stem + -te."],
    ["Ich könnte nicht kommen. (past)", "Ich konnte nicht kommen.", "könnte (with umlaut) is Konjunktiv II = could."],
    ["Er gingt.", "Er ging.", "er/sie/es has no ending in the strong Präteritum."],
    ["Gestern ich war im Kino.", "Gestern war ich im Kino.", "Word order rules stay the same: verb in position 2."]
  ]
},

genitive: {
  idea: "<p>The <b>genitive</b> shows that a noun <b>belongs to</b> another noun – „whose?“ (<b>Wessen?</b>): <i>das Auto <b>meines Vaters</b></i>. It is also needed after <b>genitive prepositions</b> (wegen, trotz, während …).</p><p>The genitive is typical of <b>written and formal</b> German. In speech it is often replaced by <i>von + Dativ</i> (das Auto von meinem Vater). For B1/B2 exams you must be able to use it in writing.</p>",
  whenTitle: "When do you need the genitive?",
  when: [
    ["Possession or relation between two nouns", "The genitive noun stands <b>after</b> the noun it describes.", "das Haus <b>meiner Eltern</b> · der Anfang <b>des Films</b> · die Hälfte <b>der Studenten</b>"],
    ["Names: -s before the noun", "No apostrophe (only after s, ß, x, z: Hans' Auto).", "<b>Annas</b> Bruder · <b>Deutschlands</b> Hauptstadt"],
    ["After genitive prepositions", "wegen, trotz, während, statt, innerhalb, außerhalb, aufgrund, anlässlich, infolge …", "<b>wegen des</b> Wetters · <b>trotz der</b> Kälte · <b>während des</b> Kurses"],
    ["Time expressions", "", "<b>eines Tages</b> (one day) · <b>eines Morgens</b>"],
    ["A few verbs and adjectives (formal, B2)", "", "Wir gedenken <b>der Opfer</b>. · Er wurde <b>des Diebstahls</b> beschuldigt. · Ich bin mir <b>dessen</b> bewusst."]
  ],
  how: [
    "<b>Check:</b> does the noun answer „whose?“ for another noun, or follow a genitive preposition?",
    "<b>Article:</b> masc./neut. <b>des / eines / meines</b>; fem. and plural <b>der / einer / meiner</b>.",
    "<b>Noun ending (masc./neut. only):</b> <b>-es</b> after s, ß, x, z (always: des Hauses), usually also for one-syllable nouns and after sch (des Mannes, des Tisches); <b>-s</b> for longer nouns (des Lehrers, des Autos). n-nouns: <b>-(e)n</b> (des Studenten).",
    "<b>Adjectives</b> after the article: always <b>-en</b> (des neuen Films, der alten Stadt).",
    "<b>Place it after the noun</b> it belongs to (names in front)."
  ],
  mistakes: [
    ["des Mann", "des Mannes", "Masculine genitive needs -(e)s on the noun."],
    ["der Lehrerin's Buch", "das Buch der Lehrerin", "Genitive after the noun; 's only with names, and without apostrophe."],
    ["Peter's Auto", "Peters Auto", "No apostrophe."],
    ["wegen dem Regen (in a letter)", "wegen des Regens", "Spoken German often uses the dative, but write the genitive."],
    ["des Studentes", "des Studenten", "n-nouns take -en, not -es."]
  ]
},

relative: {
  idea: "<p>A <b>relative clause</b> describes a noun in more detail – like English „who / which / that“. It begins with a <b>relative pronoun</b> (der, die, das …), stands <b>right after the noun</b>, is enclosed by <b>commas</b>, and its conjugated verb goes to the <b>end</b>.</p><p>The secret is that the relative pronoun has <b>two jobs</b>: it takes its <b>gender and number from the noun</b> it refers to, but its <b>case from its role inside the relative clause</b>.</p>",
  whenTitle: "Choosing the relative pronoun",
  when: [
    ["Subject in the relative clause → Nominativ", "", "Der Mann, <b>der</b> dort steht, … (Der Mann steht dort.)"],
    ["Direct object → Akkusativ", "", "Der Mann, <b>den</b> ich kenne, … (Ich kenne den Mann.)"],
    ["Dative verb or object → Dativ", "Plural: <b>denen</b>.", "Der Mann, <b>dem</b> ich helfe, … · Die Kinder, <b>denen</b> ich helfe, …"],
    ["After a preposition → the preposition comes first and decides the case", "", "Die Stadt, <b>in der</b> ich wohne, … · Der Freund, <b>mit dem</b> ich reise, …"],
    ["Possession (whose) → dessen / deren", "dessen for masc./neut., deren for fem./plural; the following noun keeps its own article form.", "Der Mann, <b>dessen</b> Auto kaputt ist, … · Die Frau, <b>deren</b> Sohn …"],
    ["was after alles, etwas, nichts, das, superlatives", "", "Das ist alles, <b>was</b> ich weiß. · Das Beste, <b>was</b> mir passiert ist, …"],
    ["wo after places (instead of in dem / in der)", "", "Die Stadt, <b>wo</b> ich wohne, …"]
  ],
  how: [
    "<b>Write two simple sentences</b> with the same noun: <i>Das ist die Frau. Ich habe der Frau geholfen.</i>",
    "<b>Gender and number</b> of the relative pronoun = the noun in the main clause (die Frau → feminine singular).",
    "<b>Case</b> = the role of that noun in the second sentence (geholfen → dative → <b>der</b>).",
    "<b>Preposition?</b> → put it in front of the pronoun: <i>mit der, auf den, in dem</i>.",
    "<b>Place the relative clause directly after the noun</b>, commas on both sides, verb at the end: <i>Das ist die Frau, <b>der</b> ich geholfen <b>habe</b>.</i>"
  ],
  mistakes: [
    ["Der Mann, wer dort steht, …", "Der Mann, der dort steht, …", "After a noun: der/die/das, not wer."],
    ["Die Frau, die ich geholfen habe, …", "Die Frau, der ich geholfen habe, …", "helfen takes the dative → der."],
    ["Die Leute, mit die ich arbeite, …", "Die Leute, mit denen ich arbeite, …", "Dative plural relative pronoun = denen."],
    ["Das Haus, das ich wohne, …", "Das Haus, in dem ich wohne, … / wo ich wohne", "The preposition must be there."],
    ["Der Mann, der wohnt neben mir, …", "Der Mann, der neben mir wohnt, …", "Verb at the end."]
  ]
},

konjunktiv2: {
  idea: "<p>The <b>Konjunktiv II</b> is the mood of the <b>unreal</b>: things you imagine, wish for or that did not happen – and of <b>politeness</b>. English expresses this with „would / could / if I were“.</p><p>Most verbs use <b>würde + infinitive</b>. A few very frequent verbs have their own short forms, which you should use instead: <b>wäre</b> (sein), <b>hätte</b> (haben), <b>könnte, müsste, dürfte, sollte, wollte</b>, and some others such as wüsste, gäbe, käme, ginge.</p>",
  whenTitle: "When do you use the Konjunktiv II?",
  when: [
    ["Polite requests and orders", "", "<b>Könnten</b> Sie mir helfen? · Ich <b>hätte</b> gern einen Kaffee. · <b>Würden</b> Sie bitte das Fenster schließen?"],
    ["Wishes", "Often with gern or doch / nur.", "Ich <b>wäre</b> gern am Meer. · Wenn ich doch mehr Zeit <b>hätte</b>!"],
    ["Advice", "", "Du <b>solltest</b> zum Arzt gehen. · An deiner Stelle <b>würde</b> ich das nicht machen."],
    ["Unreal conditions (present)", "The condition is not true now.", "Wenn ich Geld <b>hätte</b>, <b>würde</b> ich reisen. (I don't have money.)"],
    ["Unreal past (things that did not happen)", "hätte / wäre + participle.", "Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich <b>gekommen</b>."],
    ["Suggestions and careful statements", "", "Wir <b>könnten</b> ins Kino gehen. · Das <b>wäre</b> eine gute Idee."]
  ],
  how: [
    "<b>Real or unreal?</b> Possible/real → indicative (<i>Wenn ich Zeit habe, komme ich</i>). Imagined → Konjunktiv II.",
    "<b>Choose the form:</b> sein → wäre, haben → hätte, modal → könnte/müsste/dürfte/sollte/wollte; all other verbs → <b>würde + infinitive</b>.",
    "<b>Build the wenn-clause</b> with the verb at the end, then the main clause starting with the verb: <i>Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich kommen.</i>",
    "<b>Past:</b> hätte or wäre (same choice as in the Perfekt) + participle: <i>hätte gemacht, wäre gegangen</i>.",
    "<b>Past with a modal verb:</b> hätte + infinitive + modal infinitive: <i>Du <b>hättest</b> früher <b>kommen sollen</b>.</i>"
  ],
  mistakes: [
    ["Wenn ich reich bin, würde ich ein Haus kaufen.", "Wenn ich reich wäre, würde ich ein Haus kaufen.", "Both parts are unreal → Konjunktiv II in both."],
    ["Wenn ich Zeit würde haben, …", "Wenn ich Zeit hätte, …", "haben has its own Konjunktiv II form: hätte. Use würde only for verbs without a common short form."],
    ["Ich würde gern ein Kaffee.", "Ich hätte gern einen Kaffee.", "Ordering: hätte gern + accusative."],
    ["Wenn ich das gewusst hätte, würde ich gekommen.", "…, wäre ich gekommen.", "Past: wäre/hätte + participle."],
    ["Du solltest mehr zu schlafen.", "Du solltest mehr schlafen.", "Modal verbs: no zu."]
  ]
},

passive: {
  idea: "<p>In an active sentence the subject <b>does</b> something. In a <b>passive</b> sentence the focus is on <b>what happens</b> – the person who does it is unimportant, unknown or obvious.</p><p>Form: <b>werden</b> (conjugated, position 2) + <b>past participle</b> (at the end). The <b>accusative object</b> of the active sentence becomes the <b>subject</b> of the passive sentence.</p>",
  whenTitle: "When do you use the passive?",
  when: [
    ["The action matters, not the person", "", "Hier <b>wird</b> nicht <b>geraucht</b>. · Die Brücke <b>wird</b> neu <b>gebaut</b>."],
    ["The person is unknown or obvious", "", "Mein Fahrrad <b>wurde gestohlen</b>. · Der Täter <b>wurde verhaftet</b>. (by the police – obvious)"],
    ["Instructions, processes, recipes", "", "Zuerst <b>werden</b> die Kartoffeln <b>geschält</b>."],
    ["News, reports, formal texts", "", "Bei dem Unfall <b>wurden</b> drei Personen <b>verletzt</b>."],
    ["Mentioning the agent: von + Dat. / durch + Akk.", "von for the doer (usually a person), durch for a means or a cause.", "Das Haus wurde <b>von einem</b> Architekten geplant. · Die Stadt wurde <b>durch ein</b> Erdbeben zerstört."]
  ],
  how: [
    "<b>Find the accusative object</b> of the active sentence → it becomes the subject (nominative): <i>den Wagen → der Wagen</i>.",
    "<b>Conjugate werden</b> in the right tense and agree with the new subject: Präsens <b>wird</b>, Präteritum <b>wurde</b>, Perfekt <b>ist … worden</b>.",
    "<b>Put the participle at the end.</b>",
    "<b>Agent?</b> Leave it out, or add von + dative / durch + accusative.",
    "<b>With a modal verb:</b> modal (pos. 2) + participle + <b>werden</b> (end): <i>Das Auto <b>muss</b> repariert <b>werden</b>.</i>",
    "<b>Dative objects stay dative</b>; without an accusative object there is no subject: <i><b>Mir</b> wurde geholfen.</i> · <i>Es wird getanzt.</i>"
  ],
  mistakes: [
    ["Das Haus ist gebaut geworden.", "Das Haus ist gebaut worden.", "Passive Perfekt: worden (not geworden)."],
    ["Das Auto wird von den Mechaniker repariert.", "Das Auto wird von dem Mechaniker repariert.", "von + dative."],
    ["Mich wurde geholfen.", "Mir wurde geholfen.", "helfen takes the dative, which stays dative."],
    ["Der Brief wurde mit meinem Freund geschrieben.", "Der Brief wurde von meinem Freund geschrieben.", "The agent is introduced with von."],
    ["Das Auto muss werden repariert.", "Das Auto muss repariert werden.", "werden comes last."]
  ]
},

infzu: {
  idea: "<p>An <b>infinitive clause</b> is a short subordinate clause without its own subject: <i>Ich versuche, <b>pünktlich zu sein</b>.</i> The doer is understood from the main clause – usually its subject; with verbs like bitten or raten its object (<i>Ich bitte dich, zu warten.</i>). The infinitive with <b>zu</b> goes to the <b>end</b> of the infinitive clause.</p><p>Special infinitive clauses express <b>purpose</b> (um … zu), <b>missing actions</b> (ohne … zu) and <b>alternatives</b> (statt … zu).</p>",
  whenTitle: "When do you use zu + infinitive?",
  when: [
    ["After certain verbs", "versuchen, vergessen, anfangen, aufhören, beginnen, vorhaben, planen, hoffen, sich freuen, bitten, empfehlen, erlauben, verbieten, raten …", "Ich habe <b>vergessen</b>, dich <b>anzurufen</b>."],
    ["After „es ist + adjective“", "", "Es ist <b>wichtig</b>, genug Wasser <b>zu trinken</b>."],
    ["After nouns (often with haben)", "Lust, Zeit, Angst, die Möglichkeit, die Absicht, Spaß machen …", "Ich habe keine <b>Lust</b>, heute <b>zu kochen</b>."],
    ["Purpose: um … zu (same subject) / damit (different subject)", "", "Ich lerne Deutsch, <b>um</b> in Wien <b>zu studieren</b>. · Ich spreche langsam, <b>damit</b> du mich verstehst."],
    ["ohne … zu (without doing) / statt … zu (instead of doing)", "", "Er ging, <b>ohne</b> sich <b>zu verabschieden</b>. · <b>Statt zu lernen</b>, spielt er."],
    ["NO zu after modal verbs, werden, lassen, sehen/hören, gehen, bleiben – and lernen with a short infinitive", "", "Ich <b>kann</b> schwimmen. · Ich <b>gehe</b> einkaufen. · Ich <b>lasse</b> das Auto reparieren."]
  ],
  how: [
    "<b>Check who does the action:</b> already named in the main clause (as subject, or as object after bitten, raten …) → zu-infinitive; someone else → dass-clause (or damit for purpose).",
    "<b>Write the main clause</b>, then a comma.",
    "<b>Put objects and other information first</b>, then <b>zu + infinitive at the end</b>: <i>…, jeden Tag Deutsch <b>zu sprechen</b>.</i>",
    "<b>Separable verbs:</b> zu goes between prefix and verb, one word: <i>an<b>zu</b>rufen, auf<b>zu</b>stehen</i>.",
    "<b>Purpose:</b> um at the beginning, zu + infinitive at the end: <i>…, <b>um</b> Geld <b>zu sparen</b>.</i>"
  ],
  mistakes: [
    ["Ich habe keine Zeit für kochen.", "Ich habe keine Zeit zu kochen.", "Noun + zu-infinitive."],
    ["Ich möchte zu schwimmen.", "Ich möchte schwimmen.", "No zu after modal verbs."],
    ["…, um zu Deutsch lernen.", "…, um Deutsch zu lernen.", "zu + infinitive at the very end."],
    ["Ich habe vergessen, zu anrufen.", "Ich habe vergessen anzurufen.", "Separable: an-zu-rufen."],
    ["Ich spreche langsam, um du mich verstehst.", "Ich spreche langsam, damit du mich verstehst.", "Different subjects → damit."]
  ]
},

temporal: {
  idea: "<p>Temporal clauses say <b>when</b> something happens in relation to something else: at the same time (während, als, wenn), before (bevor), after (nachdem), since (seit), until (bis), as soon as (sobald). They are subordinate clauses – verb at the end.</p><p>When one past action happened <b>before</b> another past action, the earlier one is in the <b>Plusquamperfekt</b>: hatte / war + participle.</p>",
  whenTitle: "Which conjunction – and which tense?",
  when: [
    ["als – once in the past", "One event or one period in the past.", "<b>Als</b> ich 18 war, zog ich nach Berlin."],
    ["wenn – every time (past) / present / future", "Repeated actions in the past (often immer wenn), and all present or future cases.", "<b>Immer wenn</b> ich Oma besuchte, backte sie. · <b>Wenn</b> du ankommst, ruf mich an."],
    ["während – at the same time", "", "<b>Während</b> ich koche, deckst du den Tisch."],
    ["bevor – before", "", "<b>Bevor</b> ich schlafen gehe, lese ich."],
    ["nachdem – after (tense shift!)", "The nachdem-clause is one tense „further back“: Perfekt + Präsens, Plusquamperfekt + Präteritum.", "<b>Nachdem</b> ich gegessen <b>habe</b>, gehe ich. · <b>Nachdem</b> ich gegessen <b>hatte</b>, ging ich."],
    ["seit(dem) – since; bis – until; sobald – as soon as", "", "<b>Seit</b> ich hier wohne, … · Warte, <b>bis</b> ich komme. · <b>Sobald</b> ich Zeit habe, …"]
  ],
  how: [
    "<b>Decide the time relation:</b> same time, before, after, since, until, as soon as.",
    "<b>Past and once?</b> → als. <b>Past and repeated</b>, or present/future → wenn.",
    "<b>After nachdem</b>, go one tense back (Perfekt / Plusquamperfekt).",
    "<b>Plusquamperfekt:</b> hatte / war (like Perfekt: haben or sein) + participle.",
    "<b>Word order:</b> verb at the end of the temporal clause; if it comes first, the main clause starts with the verb."
  ],
  mistakes: [
    ["Wenn ich ein Kind war, …", "Als ich ein Kind war, …", "One period in the past → als."],
    ["Als ich morgen ankomme, …", "Wenn ich morgen ankomme, …", "Future → wenn."],
    ["Nachdem ich esse, gehe ich.", "Nachdem ich gegessen habe, gehe ich.", "nachdem → earlier tense."],
    ["Ich wohne hier vor drei Jahren.", "Ich wohne hier seit drei Jahren.", "seit = still going on; vor = ago."],
    ["Nachdem ich angekommen hatte, …", "Nachdem ich angekommen war, …", "ankommen takes sein → war angekommen."]
  ]
}
});
