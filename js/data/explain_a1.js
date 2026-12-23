/* =========================================================
   "Understand it first" – plain-language explanations, A1
   window.EXPLAIN[topicId] = {
     idea:     HTML – what it is and why it exists
     when:     [[heading, explanation HTML, example HTML]] – every situation where you need it
     lists:    [{ title, note?, items: [HTML] }] – word lists to learn
     how:      [HTML] – step-by-step recipe to build the sentence
     mistakes: [[wrong, right, why]]
   }
   Shown at the top of the Learn tab, above the tables (js/app.js → explainHTML).
   ========================================================= */
window.EXPLAIN = window.EXPLAIN || {};
Object.assign(window.EXPLAIN, {

articles: {
  idea: "<p>Every German noun has a <b>grammatical gender</b>: masculine (<b>der</b>), feminine (<b>die</b>) or neuter (<b>das</b>). The gender belongs to the <i>word</i>, not to the thing: <i>der Löffel</i> (spoon), <i>die Gabel</i> (fork), <i>das Messer</i> (knife). For most things you cannot tell the gender from the object itself (natural gender helps only for people), so you must learn every noun together with its article and plural – as one unit: <b>der Tisch, die Tische</b>.</p><p>The article is more than a label. It is the main signal in a German sentence: it shows the <b>gender</b>, the <b>number</b> (singular/plural) and later the <b>case</b> (the role in the sentence). That is why the article changes form: <i>der Mann → den Mann → dem Mann</i>.</p>",
  whenTitle: "Which article do you use?",
  when: [
    ["Definite article der / die / das – the listener knows which one", "Something already mentioned, something unique, or something clear from the situation. Also for general statements about a whole group.", "Ich habe einen Hund. <b>Der</b> Hund heißt Bello. · <b>Die</b> Sonne scheint. · <b>Die</b> Katze ist ein Haustier."],
    ["Indefinite article ein / eine – new information, one of many", "Something mentioned for the first time, or any one of a kind. Very common after <i>es gibt</i> and <i>haben</i>. There is no plural form of ein.", "Da ist <b>ein</b> Café. · Ich habe <b>eine</b> Frage. · Es gibt <b>einen</b> Park. · Ich habe Kinder (plural: no article)."],
    ["Negative article kein / keine – „no“, „not a“", "Replaces ein or no article in a negative sentence (see Negation).", "Ich habe <b>kein</b> Auto. · Wir haben <b>keine</b> Zeit."],
    ["No article at all", "Professions, nationalities and religions after <i>sein / werden</i>; uncountable things in a general sense (Wasser, Geld, Zeit, Musik); languages; most names of people, cities and countries.", "Ich bin Lehrerin. · Er ist Italiener. · Ich trinke Wasser. · Ich spreche Deutsch. · Ich wohne in Wien."],
    ["Pronoun er / sie / es instead of the noun", "Choose the pronoun by the <b>grammatical gender</b>, not by the real thing: der Tisch → er, die Lampe → sie, das Auto → es, plural → sie.", "Wo ist der Schlüssel? – <b>Er</b> liegt auf dem Tisch."]
  ],
  how: [
    "<b>Look up the noun with its article and plural</b> and learn all three together: <i>die Lampe, die Lampen</i>. Write the article in colour on flashcards (e.g. blue = der, red = die, green = das).",
    "<b>Check the ending.</b> Almost always reliable: -ung, -heit, -keit, -schaft, -tät, -tion → die; -chen, -lein → das; -ling, -ismus → der. Only tendencies with many exceptions: -e → mostly die; -ment, -um, -o → mostly das; -er for people and tools → mostly der.",
    "<b>Compound nouns:</b> the <b>last</b> part decides: <i>das Haus + die Tür → die Haustür</i>.",
    "<b>Known or new?</b> Known/unique → der/die/das. New/one of many → ein/eine. Profession, language, uncountable in general → no article.",
    "<b>Write the noun with a capital letter</b> – always, also in the middle of a sentence."
  ],
  mistakes: [
    ["Ich bin ein Lehrer.", "Ich bin Lehrer.", "No article for professions after sein/werden. (With an adjective you need it: Ich bin ein guter Lehrer.)"],
    ["die Problem, der Auto", "das Problem, das Auto", "Guessing the gender from your own language does not work – learn the article with the noun."],
    ["Ich habe ein Frage.", "Ich habe eine Frage.", "Frage is feminine → eine."],
    ["Das Buch ist gut. Sie ist neu.", "Das Buch ist gut. Es ist neu.", "Pronoun follows the article: das → es."],
    ["ich habe einen hund.", "Ich habe einen Hund.", "All nouns are capitalised."]
  ]
},

present: {
  idea: "<p>German has <b>one present tense</b> for what English says in three ways: <i>Ich lerne</i> = I learn / I am learning / I do learn. There is no „-ing“ form and no helping verb „do“.</p><p>The verb <b>ending</b> shows who is doing the action, so every person has its own form: <i>ich lern<b>e</b>, du lern<b>st</b>, er lern<b>t</b></i>. Some frequent verbs also change their vowel in the du- and er/sie/es-forms: <i>ich fahre, du f<b>ä</b>hrst, er f<b>ä</b>hrt</i>.</p>",
  whenTitle: "When do you use the present tense?",
  when: [
    ["Right now", "An action happening at this moment. Add <i>gerade</i> (just now) to make it clear.", "Ich koche <b>gerade</b>. – I am cooking (right now)."],
    ["Habits and repeated actions", "With words like <i>jeden Tag, immer, oft, montags</i>.", "Ich trinke <b>jeden Morgen</b> Kaffee."],
    ["The future", "When a time word shows the future, German normally uses the present, not the future tense.", "<b>Morgen</b> fahre ich nach Berlin. · <b>Nächstes Jahr</b> studiere ich in Wien."],
    ["Something that started in the past and is still true", "With <i>seit</i> (since/for) German uses the present – English uses the present perfect.", "Ich wohne <b>seit</b> zwei Jahren hier. – I <u>have been living</u> here for two years."],
    ["General facts", "Things that are always true.", "Wasser kocht bei 100 Grad."]
  ],
  how: [
    "<b>Take the infinitive</b> and remove <b>-en</b> (or -n) to get the stem: <i>wohn-en → wohn-</i>, <i>sammel-n → sammel-</i>.",
    "<b>Add the ending for the person</b>: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en.",
    "<b>Check the stem:</b> stem ends in -t or -d (or consonant + m/n, e.g. öffn-, rechn-) → add an <b>-e-</b> before -st and -t: <i>du arbeit<b>e</b>st, er find<b>e</b>t, es regn<b>e</b>t</i>. Stem ends in -s, -ß, -z, -x → du gets only <b>-t</b>: <i>du heißt, du tanzt</i>. Verbs with a vowel change add no -e-: <i>er hält, er rät</i>.",
    "<b>Check for a vowel change</b> (only in du and er/sie/es): e → i (sprechen → du sprichst), e → ie (sehen → du siehst), a → ä (fahren → du fährst). The dictionary shows this as <i>spricht, sieht, fährt</i>.",
    "<b>Learn sein, haben, werden, wissen</b> separately – they are irregular.",
    "<b>Put the conjugated verb in position 2</b> of the sentence (see Word Order)."
  ],
  mistakes: [
    ["Ich bin lernen Deutsch.", "Ich lerne Deutsch.", "There is no „I am learning“ construction with sein."],
    ["Er sprecht gut Deutsch.", "Er spricht gut Deutsch.", "sprechen changes e → i in du/er: du sprichst, er spricht."],
    ["Du heißst Anna.", "Du heißt Anna.", "Stem ends in ß → du gets only -t."],
    ["Er arbeitt viel.", "Er arbeitet viel.", "Stem ends in -t → extra -e-."],
    ["Ich habe hier seit zwei Jahren gewohnt.", "Ich wohne hier seit zwei Jahren.", "Still true now + seit → present tense."]
  ]
},

wordorder: {
  idea: "<p>German word order looks free, but one rule is fixed: the <b>position of the conjugated verb</b>. Everything else can move around it.</p><p>There are only three verb positions to know: <b>position 2</b> in statements and W-questions, <b>position 1</b> in yes/no questions and commands, and the <b>last position</b> in subordinate clauses (A2). If a verb has a second part (infinitive, participle, separable prefix), that part goes to the <b>end</b> – the two parts form a bracket around the middle of the sentence (<i>Satzklammer</i>).</p>",
  whenTitle: "Which verb position in which sentence type?",
  when: [
    ["Statement → verb in position 2", "Exactly <b>one</b> element (one word or one phrase) stands before the verb. If it is not the subject, the subject usually comes directly <b>after</b> the verb.", "Ich <b>gehe</b> heute ins Kino. · Heute <b>gehe</b> ich ins Kino. · Ins Kino <b>gehe</b> ich heute."],
    ["W-question → verb in position 2", "The question word takes position 1.", "Wann <b>beginnt</b> der Film? · Was <b>machst</b> du am Wochenende?"],
    ["Yes/no question → verb in position 1", "The verb starts the sentence, the subject follows.", "<b>Kommst</b> du mit? · <b>Hast</b> du Zeit?"],
    ["Command (imperative) → verb in position 1", "", "<b>Komm</b> bitte her! · <b>Warten</b> Sie hier!"],
    ["Verb with two parts → bracket", "The conjugated part stays in position 1/2, the second part (infinitive, participle, prefix) goes to the end.", "Ich <b>muss</b> heute lange <b>arbeiten</b>. · Der Film <b>fängt</b> um acht <b>an</b>. · Wir <b>haben</b> Pizza <b>gegessen</b>."],
    ["und, aber, oder, denn, sondern → no effect", "These five words stand outside the sentence (position 0). After them the normal order continues.", "Ich bin müde, <b>aber</b> ich <b>gehe</b> noch einkaufen."]
  ],
  how: [
    "<b>Find the conjugated verb</b> (the verb with the person ending) and put it in <b>position 2</b> (statement, W-question) or <b>position 1</b> (yes/no question, command).",
    "<b>Choose position 1</b>: the subject (neutral) or something you want to stress or connect with the previous sentence – a time, a place, an object.",
    "<b>If position 1 is not the subject</b>, put the subject after the verb (usually directly after it): <i>Am Montag <b>habe ich</b> frei.</i>",
    "<b>Put the second verb part at the very end</b>: infinitive, participle or separable prefix.",
    "<b>Fill the middle</b>: pronouns first, then usually <b>time – reason – manner – place</b> (<i>te-ka-mo-lo</i>, a guideline, not a fixed rule): <i>Ich fahre <u>morgen</u> <u>mit dem Zug</u> <u>nach Hamburg</u>.</i>"
  ],
  mistakes: [
    ["Heute ich gehe ins Kino.", "Heute gehe ich ins Kino.", "Only one element before the verb. The subject moves behind the verb."],
    ["Ich habe gegessen eine Pizza.", "Ich habe eine Pizza gegessen.", "The participle goes to the end (bracket)."],
    ["Wo du wohnst?", "Wo wohnst du?", "W-question: verb in position 2, directly after the question word."],
    ["Ich fahre nach Berlin morgen.", "Ich fahre morgen nach Berlin.", "Time usually comes before place."],
    ["Ich bin müde, aber gehe ich einkaufen.", "Ich bin müde, aber ich gehe einkaufen.", "aber is position 0 – normal order follows."]
  ]
},

negation: {
  idea: "<p>German has two main words for „not“: <b>kein</b> and <b>nicht</b>.</p><p><b>kein</b> is an article: it replaces <i>ein</i> or the „zero“ article before a noun and takes the same endings as ein (keinen, keiner …). <b>nicht</b> is used for everything else: verbs, adjectives, adverbs, nouns with der/die/das or mein/dein, names, places. The hardest part is the <b>position of nicht</b>.</p>",
  whenTitle: "kein or nicht – and where does nicht go?",
  when: [
    ["kein + noun", "The noun would have <b>ein</b> or <b>no article</b> in the positive sentence (also plural and uncountable nouns).", "Ich habe ein Auto → Ich habe <b>kein</b> Auto. · Ich habe Zeit → Ich habe <b>keine</b> Zeit."],
    ["nicht + noun with der/die/das, possessive or name", "", "Ich kenne <b>den</b> Mann <b>nicht</b>. · Das ist <b>nicht</b> mein Handy. · Das ist <b>nicht</b> Peter."],
    ["nicht for the whole sentence → near the end", "nicht comes after the objects and after definite time words – but <b>before</b> the second verb part.", "Ich komme heute <b>nicht</b>. · Ich habe ihn <b>nicht</b> gesehen. · Ich kann <b>nicht</b> kommen."],
    ["nicht before adjectives, adverbs, places, directions and prepositional objects", "", "Das ist <b>nicht</b> teuer. · Er fährt <b>nicht</b> schnell. · Ich wohne <b>nicht</b> in Berlin. · Ich denke <b>nicht</b> an morgen."],
    ["nicht before one particular word (contrast)", "When you deny one part and correct it, put nicht directly before that part and continue with <b>sondern</b>.", "Ich trinke <b>nicht</b> Tee, <b>sondern</b> Kaffee. · <b>Nicht</b> ich, <b>sondern</b> du!"]
  ],
  how: [
    "<b>Is the negated thing a noun with ein or no article?</b> → use <b>kein</b> with the ending ein would have: <i>einen Hund → keinen Hund</i>.",
    "<b>Otherwise use nicht.</b>",
    "<b>Whole sentence negated?</b> Put nicht as late as possible – after objects and definite time words – but before: the second verb part, a predicate adjective, a place/direction, a prepositional object.",
    "<b>Only one word negated?</b> Put nicht directly before it and add a correction with sondern.",
    "<b>Answering:</b> to a negative question, answer „yes, it is so“ with <b>doch</b>: <i>Hast du keinen Hunger? – Doch!</i>"
  ],
  mistakes: [
    ["Ich habe nicht ein Auto.", "Ich habe kein Auto.", "ein + nicht becomes kein."],
    ["Ich habe kein Bruder.", "Ich habe keinen Bruder.", "kein takes the accusative ending like einen."],
    ["Ich nicht komme.", "Ich komme nicht.", "In a statement, nicht does not go between the subject and the conjugated verb."],
    ["Ich kann kommen nicht.", "Ich kann nicht kommen.", "nicht comes before the second verb part."],
    ["Ich habe keine Zeit nicht.", "Ich habe keine Zeit.", "One negation is enough – no double negation."]
  ]
},

accusative: {
  idea: "<p>A <b>case</b> shows the role a noun plays in the sentence. The <b>nominative</b> is the <b>subject</b> – the one who does something (Wer? Was?). The <b>accusative</b> is usually the <b>direct object</b> – the person or thing the action goes directly to (Wen? Was?).</p><p>Good news: of the articles, <b>only the masculine ones change</b> (der → <b>den</b>, ein → <b>einen</b>, kein → <b>keinen</b>, mein → <b>meinen</b>). Feminine, neuter and plural look the same as in the nominative. The personal pronouns change too: <i>ich → mich, du → dich, er → ihn</i>.</p>",
  whenTitle: "When is a word in the accusative?",
  when: [
    ["1. Direct object of a verb", "Most verbs that take an object take an accusative object: the thing you see, buy, have, need, eat, visit … Ask <b>Wen?</b> (person) or <b>Was?</b> (thing).", "Ich sehe <b>den</b> Mann. · Ich kaufe <b>einen</b> Tisch. · Ich besuche <b>meinen</b> Opa."],
    ["2. After an accusative preposition", "<b>durch, für, gegen, ohne, um</b> (+ bis, entlang) are <b>always</b> followed by the accusative – no matter what the verb is.", "Das ist <b>für</b> mein<b>en</b> Vater. · Wir gehen <b>durch den</b> Park."],
    ["3. After „es gibt“", "es gibt (there is/are) always takes the accusative.", "Es gibt <b>einen</b> Supermarkt hier."],
    ["4. After a two-way preposition with movement (Wohin?)", "in, an, auf, über, unter, vor, hinter, neben, zwischen + direction → accusative (A2).", "Ich gehe <b>in den</b> Park."],
    ["5. Time expressions without a preposition", "„How long?“ or „which time?“ without a preposition.", "<b>Jeden</b> Tag · <b>letzten</b> Montag · <b>nächsten</b> Sommer · <b>den ganzen</b> Tag"],
    ["6. Greetings and wishes", "They are short for a sentence with an object, e.g. „Ich wünsche Ihnen einen guten Tag“.", "Guten Tag! · Guten Abend! · Einen schönen Tag! · Vielen Dank!"]
  ],
  lists: [
    { title: "Common verbs with an accusative object", items: ["haben", "brauchen", "kaufen", "suchen", "finden", "sehen", "hören", "lesen", "essen", "trinken", "nehmen", "bestellen", "bekommen", "besuchen", "kennen", "lieben", "mögen", "möchten", "fragen", "anrufen", "einladen", "treffen", "verstehen", "vergessen", "bezahlen", "es gibt"] },
    { title: "Accusative prepositions (always)", items: ["durch – through", "für – for", "gegen – against / around (time)", "ohne – without", "um – around / at (clock time)", "bis – until", "entlang – along (after the noun)"] }
  ],
  how: [
    "<b>Find the verb and the subject</b>: Who does it? → nominative.",
    "<b>Ask Wen? or Was? + verb</b>: the answer is the direct object → accusative.",
    "<b>Check for a preposition</b>: durch, für, gegen, ohne, um → accusative, whatever the verb.",
    "<b>Is the noun masculine?</b> → der → den, ein → einen, kein → keinen, mein → meinen. Feminine, neuter and plural: no change.",
    "<b>Pronoun?</b> → mich, dich, ihn, sie, es, uns, euch, sie/Sie."
  ],
  mistakes: [
    ["Ich habe ein Hund.", "Ich habe einen Hund.", "Hund is masculine and the object of haben → einen."],
    ["Ich sehe er.", "Ich sehe ihn.", "Object pronoun: er → ihn."],
    ["Das Geschenk ist für mein Bruder.", "Das Geschenk ist für meinen Bruder.", "für always takes the accusative."],
    ["Es gibt ein Park.", "Es gibt einen Park.", "es gibt + accusative."],
    ["Er ist einen guten Freund.", "Er ist ein guter Freund.", "sein, werden, bleiben do NOT take an object – both sides are nominative."]
  ]
},

plural: {
  idea: "<p>German has no single plural ending. There are five patterns: <b>-e</b>, <b>-(e)n</b>, <b>-er</b>, <b>no ending</b> and <b>-s</b>, often with an umlaut (a → ä, o → ö, u → ü). The ending and gender of the singular give strong hints, but the safest way is to learn every noun with its plural.</p><p>Two things are simple: the plural article is <b>always die</b> (nominative and accusative), and in the <b>dative plural</b> the noun gets an extra <b>-n</b>.</p>",
  whenTitle: "When do you need the plural – and when not?",
  when: [
    ["After numbers above one and quantity words", "zwei, drei …, viele, einige, mehrere, wenige, keine, alle.", "zwei <b>Kinder</b> · viele <b>Bücher</b> · keine <b>Fragen</b>"],
    ["NOT for measures and money (masculine/neuter units)", "Units of measurement stay in the singular after a number.", "zwei <b>Euro</b> · drei <b>Kilo</b> Äpfel · 100 <b>Gramm</b> · zwei <b>Glas</b> Wasser · fünf <b>Grad</b>"],
    ["But feminine containers go into the plural", "", "zwei <b>Flaschen</b> Wasser · drei <b>Tassen</b> Kaffee"],
    ["Some nouns exist only in the plural", "", "die Eltern · die Leute · die Ferien · die Geschwister · die Kosten"],
    ["Some nouns are (normally) only singular", "Uncountable things.", "das Obst · das Gemüse · die Milch · das Geld"]
  ],
  how: [
    "<b>Look at the singular:</b> feminine? → mostly <b>-(e)n</b> (die Lampe → Lampen, die Zeitung → Zeitungen, die Lehrerin → Lehrerinnen).",
    "<b>Masculine or neuter ending in -er, -el, -en, -chen, -lein?</b> → <b>no ending</b>, sometimes umlaut (der Lehrer → die Lehrer, der Vater → die Väter).",
    "<b>Short masculine noun?</b> → usually <b>-e</b>, often with umlaut (der Tisch → Tische, der Stuhl → Stühle).",
    "<b>Short neuter noun?</b> → often <b>¨-er</b> (das Kind → Kinder, das Buch → Bücher).",
    "<b>Foreign word or ending in a vowel (not -e)?</b> → often <b>-s</b> (das Auto → Autos, das Handy → Handys; but: das Thema → Themen).",
    "<b>Verb in plural</b> and <b>article die</b>; in the <b>dative</b> add -n (mit den Kinder<b>n</b>) unless the plural ends in -n or -s."
  ],
  mistakes: [
    ["zwei Euros", "zwei Euro", "Money and measures stay singular."],
    ["Ich habe zwei Bruder.", "Ich habe zwei Brüder.", "der Bruder → die Brüder (umlaut)."],
    ["mit den Kinder", "mit den Kindern", "Dative plural: + n."],
    ["Die Leute ist nett.", "Die Leute sind nett.", "Leute is plural → sind."],
    ["die Autoen", "die Autos", "Auto takes -s, like most nouns ending in -o."]
  ]
},

possessive: {
  idea: "<p>Possessive articles (<i>mein, dein, sein, ihr …</i>) say <b>whose</b> something is. Each one is built from two pieces of information:</p><p><b>1. The stem comes from the owner</b>: I → mein, you → dein, he → sein, she → ihr, we → unser, you (pl.) → euer, they → ihr, you (polite) → Ihr.<br><b>2. The ending comes from the thing owned</b>: its gender, number and case – exactly like <i>ein / kein</i>: <i>mein Bruder, meine Schwester, meinen Bruder, meinem Bruder</i>.</p>",
  whenTitle: "When do you use a possessive?",
  when: [
    ["Ownership and relationships", "", "Das ist <b>mein</b> Auto. · <b>Seine</b> Frau heißt Maria. · <b>Unser</b> Lehrer ist nett."],
    ["As a pronoun without a noun", "It then shows the gender with a strong ending: masc. -er, neut. -(e)s, fem./pl. -e.", "Ist das dein Stift? – Ja, das ist <b>meiner</b>. · Mein Auto ist rot, <b>deins</b> ist blau."],
    ["NOT usually with your own body parts and clothes", "German often uses the article + a dative pronoun instead.", "Ich wasche <b>mir die</b> Hände. (not: *meine Hände) · Er hat sich <b>das</b> Bein gebrochen."],
    ["With names: -s without apostrophe", "Names ending in s, ß, x, z only get an apostrophe: Hans' Auto.", "<b>Peters</b> Auto · <b>Annas</b> Wohnung · (spoken: das Auto von Peter)"]
  ],
  how: [
    "<b>Who is the owner?</b> → choose the stem: mein, dein, sein (he/it), ihr (she), unser, euer, ihr (they), Ihr (polite).",
    "<b>What is owned?</b> → gender and number of that noun (der Vater, die Mutter, das Kind, die Eltern).",
    "<b>What role does it have?</b> → case: subject (Nom.), object (Akk.), after mit/helfen … (Dat.).",
    "<b>Add the ein-ending</b>: masc. Nom. – , Akk. -en, Dat. -em; fem. -e, Dat. -er; neut. – , Dat. -em; plural -e, Dat. -en.",
    "<b>euer</b> loses its e before an ending: <i>eure Mutter, euren Sohn</i>."
  ],
  mistakes: [
    ["Anna und sein Bruder", "Anna und ihr Bruder", "The owner is a woman → ihr. The noun Bruder only decides the ending."],
    ["Peter und ihre Schwester", "Peter und seine Schwester", "Owner is a man → sein; Schwester is feminine → -e."],
    ["Ich besuche mein Vater.", "Ich besuche meinen Vater.", "Object of besuchen, masculine → meinen."],
    ["Das ist Peter's Auto.", "Das ist Peters Auto.", "Standard spelling: no apostrophe before the -s."],
    ["Eurer Haus ist schön.", "Euer Haus ist schön.", "Neuter nominative has no ending."]
  ]
},

modal: {
  idea: "<p>Modal verbs add an <b>attitude</b> to another verb: ability (können), necessity (müssen), permission (dürfen), wish (wollen, möchten), advice or someone else's wish (sollen), liking (mögen).</p><p>The modal verb is conjugated and stands in position 2; the main verb goes to the <b>end in the infinitive</b> – <b>without zu</b>. Modal verbs are irregular: <b>ich and er/sie/es have no ending</b> and most change their vowel in the singular (<i>ich kann, du kannst, er kann – wir können</i>).</p>",
  whenTitle: "Which modal verb for which meaning?",
  when: [
    ["können – ability, possibility, polite request", "", "Ich <b>kann</b> schwimmen. · Hier <b>kann</b> man gut essen. · <b>Kannst</b> du mir helfen?"],
    ["müssen – necessity (no choice)", "Negative <i>nicht müssen</i> = not necessary (≠ forbidden!).", "Ich <b>muss</b> arbeiten. · Du <b>musst</b> nicht kommen. = You don't have to come."],
    ["dürfen – permission; nicht dürfen = forbidden", "", "<b>Darf</b> ich hier parken? · Hier <b>darf</b> man nicht rauchen."],
    ["wollen – strong wish or plan", "Careful: <i>ich will</i> = I want, NOT „I will“.", "Ich <b>will</b> Arzt werden."],
    ["möchten – polite wish", "The usual form for ordering and asking.", "Ich <b>möchte</b> einen Kaffee. · <b>Möchten</b> Sie etwas trinken?"],
    ["sollen – someone else wants it; advice", "", "Der Arzt sagt, ich <b>soll</b> mehr schlafen. · <b>Soll</b> ich das Fenster öffnen?"],
    ["mögen – to like (mostly with a noun)", "", "Ich <b>mag</b> Schokolade. · Magst du Hunde?"]
  ],
  how: [
    "<b>Choose the meaning</b> (see list).",
    "<b>Conjugate the modal verb</b>: ich/er have no ending, the vowel changes in the singular (kann, muss, darf, will, mag; soll does not change).",
    "<b>Put the modal in position 2</b> (position 1 in a yes/no question).",
    "<b>Put the main verb at the very end in the infinitive</b>, without zu. Separable verbs stay together: <i>Ich muss früh <b>aufstehen</b>.</i>",
    "The main verb can be left out if the meaning is clear: <i>Ich muss nach Hause. · Kannst du Englisch?</i>"
  ],
  mistakes: [
    ["Ich muss zu arbeiten.", "Ich muss arbeiten.", "No zu after modal verbs."],
    ["Er kannt gut kochen.", "Er kann gut kochen.", "er/sie/es has no ending with modal verbs."],
    ["Ich kann arbeiten heute.", "Ich kann heute arbeiten.", "The infinitive goes to the very end."],
    ["Du musst nicht rauchen hier! (meaning: forbidden)", "Du darfst hier nicht rauchen!", "nicht müssen = not necessary; nicht dürfen = forbidden."],
    ["Ich will morgen anrufen. (meaning: future)", "Ich rufe morgen an. / Ich werde morgen anrufen.", "wollen means want, not will."]
  ]
},

separable: {
  idea: "<p>Many German verbs consist of a <b>prefix + basic verb</b>: <i>an + rufen = anrufen</i> (to call). The prefix changes the meaning – <i>kommen</i> (come), <i>ankommen</i> (arrive), <i>mitkommen</i> (come along), <i>zurückkommen</i> (come back).</p><p>With <b>separable</b> prefixes, the verb splits in a main clause: the basic verb is conjugated in position 2 and the prefix jumps to the <b>end</b>. Separable prefixes are <b>stressed</b> (<i>AN-rufen</i>) and are usually real words (an, auf, aus, ein, mit, zu …). <b>Inseparable</b> prefixes (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) never split and are not stressed.</p>",
  whenTitle: "When does the verb split – and when does it stay together?",
  when: [
    ["Splits: main clause, present tense", "Prefix to the end.", "Ich <b>stehe</b> um sieben Uhr <b>auf</b>."],
    ["Splits: main clause, Präteritum", "", "Der Zug <b>kam</b> pünktlich <b>an</b>."],
    ["Splits: imperative", "", "<b>Ruf</b> mich bitte <b>an</b>!"],
    ["Together: infinitive after a modal verb", "", "Ich muss früh <b>aufstehen</b>."],
    ["Together: subordinate clause (verb at the end)", "", "…, weil ich früh <b>aufstehe</b>."],
    ["Together: Perfekt with -ge- in the middle", "", "Ich habe dich <b>angerufen</b>. · Ich bin früh <b>aufgestanden</b>."],
    ["Together: zu in the middle (B1)", "", "Ich habe keine Lust, früh <b>aufzustehen</b>."]
  ],
  how: [
    "<b>Is the prefix separable?</b> Stressed, and a word of its own (ab, an, auf, aus, bei, ein, mit, nach, vor, weg, zu, zurück, fern, los …) → yes. be-, emp-, ent-, er-, ge-, miss-, ver-, zer- → no. A few prefixes can be either, with different meanings (durch-, über-, um-, unter-, wieder-): check the dictionary.",
    "<b>Conjugate the basic verb</b> with all its irregularities: an<b>fangen</b> → er <b>fängt</b> an, fern<b>sehen</b> → du <b>siehst</b> fern.",
    "<b>Put the basic verb in position 2</b> (or 1 in questions and commands).",
    "<b>Put the prefix at the very end</b> of the clause – after objects, times and places.",
    "<b>Perfekt</b>: prefix + ge + participle (eingekauft, angekommen). Inseparable verbs get no ge-: besucht, verstanden."
  ],
  mistakes: [
    ["Ich aufstehe um sieben.", "Ich stehe um sieben auf.", "In the main clause the prefix goes to the end."],
    ["Ich stehe auf um sieben Uhr.", "Ich stehe um sieben Uhr auf.", "The prefix is the very last word of the clause."],
    ["Ich habe gekauft ein. / Ich habe geeinkauft.", "Ich habe eingekauft.", "ge- goes between prefix and verb."],
    ["…, weil ich stehe früh auf.", "…, weil ich früh aufstehe.", "Subordinate clause: the verb stays together at the end."],
    ["Ich habe das geverstanden.", "Ich habe das verstanden.", "ver- is inseparable → no ge-."]
  ]
},

imperative: {
  idea: "<p>The imperative is the form for <b>requests, instructions, advice and commands</b>. Because you can talk to people as du, ihr or Sie, there are three forms (plus a „let's“ form with wir). The verb always comes <b>first</b>.</p><p>Bare commands can sound rude in German. In everyday life people soften them with <b>bitte, mal, doch</b> or use a question (<i>Können Sie …?</i>).</p>",
  whenTitle: "When do you use the imperative?",
  when: [
    ["Requests", "", "Gib mir <b>bitte</b> das Salz."],
    ["Instructions and directions", "", "Gehen Sie geradeaus und dann links."],
    ["Advice and invitations", "<i>doch</i> makes it friendly and encouraging.", "Nimm <b>doch</b> noch ein Stück Kuchen!"],
    ["Warnings and prohibitions", "", "Pass auf! · Fahr nicht so schnell!"],
    ["Suggestions for a group (let's …)", "", "Gehen wir ins Kino!"]
  ],
  how: [
    "<b>du-form:</b> take the du-form of the present (du fährst, du nimmst), remove <b>du</b> and the ending <b>-(e)st</b> (after s, ß, z only <b>-t</b>: du liest → <i>Lies!</i>): <i>Nimm! Komm!</i>",
    "<b>Vowel changes:</b> e → i/ie <b>stays</b> (du gibst → Gib!, du liest → Lies!); a → ä <b>disappears</b> (du fährst → Fahr!, du schläfst → Schlaf!).",
    "<b>Stem in -t, -d, -ig, -m/-n after a consonant</b> → add -e: <i>Warte! Finde! Entschuldige! Öffne!</i>",
    "<b>ihr-form:</b> the ihr-form without ihr: <i>Kommt! Wartet!</i> · <b>Sie-form:</b> infinitive + Sie: <i>Kommen Sie!</i>",
    "<b>Separable verbs:</b> prefix at the end: <i>Ruf mich an! · Steigen Sie bitte ein!</i>",
    "<b>sein</b> is irregular: <i>Sei! – Seid! – Seien Sie!</i>"
  ],
  mistakes: [
    ["Nimmst das Buch!", "Nimm das Buch!", "du-form: drop du and -st."],
    ["Fähr langsam!", "Fahr langsam!", "The umlaut a → ä disappears in the imperative."],
    ["Kommen! (to a stranger)", "Kommen Sie bitte!", "The Sie-form needs the pronoun Sie."],
    ["Bist ruhig!", "Sei ruhig!", "sein has its own forms."],
    ["Anrufen mich!", "Ruf mich an! / Rufen Sie mich an!", "Separable prefix goes to the end."]
  ]
},

zeit: {
  idea: "<p>Two things feel strange to English speakers: numbers from 21 to 99 are said <b>backwards</b> (ones before tens: <i>einundzwanzig</i> = one-and-twenty), and the informal clock counts <b>towards the next hour</b>: <i>halb acht</i> means 7:30 („half on the way to eight“).</p><p>For dates and times, the <b>preposition</b> depends on the kind of time: <i>um</i> for clock times, <i>am</i> for days and dates, <i>im</i> for months and seasons.</p>",
  whenTitle: "Which preposition for which time?",
  when: [
    ["um – clock time", "", "<b>um</b> acht Uhr · <b>um</b> halb drei · <b>um</b> Mitternacht"],
    ["am – days, dates, parts of the day", "am = an dem. Exception: <i>in der Nacht</i>.", "<b>am</b> Montag · <b>am</b> 3. Mai · <b>am</b> Abend · <b>am</b> Wochenende"],
    ["im – months, seasons, years with „Jahr“", "im = in dem.", "<b>im</b> Juli · <b>im</b> Winter · <b>im</b> Jahr 2020 (or just: 2020)"],
    ["von … bis, ab, bis", "Periods: from … to, from … on, until.", "<b>von</b> 9 <b>bis</b> 17 Uhr · <b>ab</b> Montag · <b>bis</b> morgen"],
    ["vor + dative – ago; in + dative – in (future)", "", "<b>vor</b> zwei Jahr<b>en</b> (two years ago) · <b>in</b> drei Tag<b>en</b> (in three days)"],
    ["seit + dative – since / for (still going on)", "With the present tense!", "Ich lerne <b>seit</b> einem Jahr Deutsch."],
    ["gegen – around (approximately)", "", "Ich komme <b>gegen</b> acht."],
    ["No preposition: regular times and accusative times", "-s adverbs mean „every“.", "montags · morgens · abends · jeden Tag · nächste Woche · letzten Sommer"]
  ],
  how: [
    "<b>Numbers 21–99:</b> ones + <b>und</b> + tens, one word: 47 = <i>sieben-und-vierzig</i>. Note: eins → <b>ein</b>undzwanzig, sechs → <b>sech</b>zig, sieben → <b>sieb</b>zig, <b>dreißig</b> (with ß).",
    "<b>Big numbers:</b> one word, hundreds before the rest: 365 = <i>dreihundertfünfundsechzig</i>.",
    "<b>Informal time:</b> minutes <b>nach</b> (past) / <b>vor</b> (to) the hour; quarter = <b>Viertel</b>; <b>halb</b> + the NEXT hour: 7:30 = halb acht, 7:25 = fünf vor halb acht.",
    "<b>Official time</b> (timetables, radio): hour + Uhr + minutes: 19:45 = <i>neunzehn Uhr fünfundvierzig</i>.",
    "<b>Dates:</b> ordinal number: 1–19 + <b>-te</b>, from 20 + <b>-ste</b> (der zweite, der zwanzigste). „When?“ → <b>am</b> + <b>-ten / -sten</b>: am dritten Mai."
  ],
  mistakes: [
    ["zwanzigeins", "einundzwanzig", "Ones before tens, joined with und."],
    ["halb acht = 8:30", "halb acht = 7:30", "halb counts towards the next hour."],
    ["in 2024", "2024 / im Jahr 2024", "Standard German uses no in before a year alone."],
    ["am Mai / um Montag", "im Mai / am Montag", "Months → im, days → am, clock → um."],
    ["vor zwei Jahre", "vor zwei Jahren", "vor (ago) takes the dative → plural + n."]
  ]
}
});
