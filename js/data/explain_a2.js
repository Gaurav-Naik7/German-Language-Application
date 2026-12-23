/* =========================================================
   "Understand it first" – plain-language explanations, A2
   Format: see explain_a1.js
   ========================================================= */
window.EXPLAIN = window.EXPLAIN || {};
Object.assign(window.EXPLAIN, {

faelle: {
  idea: "<p>German has <b>four cases</b>: Nominativ, Akkusativ, Dativ, Genitiv. A case shows the <b>job</b> of a noun in the sentence. You see it mainly on the <b>article</b> (der / den / dem / des), on adjective endings and on pronouns (ich / mich / mir).</p><p>The good news: the case is <b>never random</b>. It is always decided by one of four things – and you can check them in a fixed order: <b>1. Is it the subject?</b> → Nominativ. <b>2. Is there a preposition?</b> → the preposition decides. <b>3. What does the verb (or adjective) require?</b> → the verb decides. <b>4. Does the noun belong to another noun (whose?)</b> → Genitiv.</p>",
  whenTitle: "What decides the case? – the four triggers",
  when: [
    ["Trigger 1 – the subject → NOMINATIV", "The person or thing that does the action or is described. The verb agrees with it. Also <b>both sides of sein, werden, bleiben, heißen</b> are nominative, because there is no object.", "<b>Der Mann</b> arbeitet. · <b>Das</b> ist <b>mein Bruder</b>. · Er wird <b>ein guter Arzt</b>."],
    ["Trigger 2 – a preposition → the preposition decides", "Prepositions have a fixed case and are stronger than the verb. <b>Akk:</b> durch, für, gegen, ohne, um, bis, entlang. <b>Dat:</b> aus, außer, bei, gegenüber, mit, nach, seit, von, zu, ab. <b>Two-way:</b> in, an, auf, über, unter, vor, hinter, neben, zwischen → Wo? = Dat., Wohin? = Akk. <b>Gen:</b> wegen, trotz, während, statt, innerhalb, außerhalb …", "Ich fahre <b>mit dem</b> Bus. · Das ist <b>für dich</b>. · Ich gehe <b>in den</b> Park. · Ich bin <b>im</b> Park."],
    ["Trigger 3 – the verb → Akkusativ and/or Dativ object", "<b>Most verbs</b> take an accusative object (Wen? Was?). <b>Some verbs</b> take only a dative object (helfen, danken, gefallen …). <b>Giving verbs</b> take both: dative = the person who receives, accusative = the thing.", "Ich sehe <b>den</b> Film. · Ich helfe <b>dem</b> Kind. · Ich gebe <b>dem</b> Kind <b>einen</b> Ball."],
    ["Trigger 3b – an adjective with sein → Dativ", "Feelings and judgements about a person: the person is in the dative.", "<b>Mir</b> ist kalt. · Das ist <b>mir</b> zu teuer. · Der Film war <b>ihm</b> zu lang."],
    ["Trigger 4 – a noun belongs to another noun → GENITIV", "Possession or relation between two nouns (Wessen?). In speech often replaced by <i>von + Dativ</i>.", "das Auto <b>meines Vaters</b> · das Ende <b>des Films</b> (spoken: das Auto von meinem Vater)"],
    ["Extra – time expressions without a preposition → Akkusativ", "", "<b>jeden</b> Tag · <b>nächsten</b> Monat · <b>den ganzen</b> Abend"]
  ],
  lists: [
    { title: "Accusative prepositions", items: ["durch", "für", "gegen", "ohne", "um", "bis", "entlang (after the noun)"] },
    { title: "Dative prepositions", items: ["aus", "außer", "bei", "gegenüber", "mit", "nach", "seit", "von", "zu", "ab"] },
    { title: "Two-way prepositions (Wo? → Dat. · Wohin? → Akk.)", items: ["in", "an", "auf", "über", "unter", "vor", "hinter", "neben", "zwischen"] },
    { title: "Genitive prepositions (B1)", items: ["wegen", "trotz", "während", "statt / anstatt", "innerhalb", "außerhalb", "aufgrund", "laut (also Dat.)"] },
    { title: "Verbs with ONLY a dative object (most important)", items: ["helfen", "danken", "gefallen", "gehören", "gratulieren", "antworten", "glauben (jdm.)", "fehlen", "passen", "schmecken", "stehen (suit)", "wehtun", "leidtun", "folgen", "begegnen", "vertrauen", "zuhören", "zustimmen", "widersprechen", "passieren"] },
    { title: "Verbs with dative (person) + accusative (thing)", items: ["geben", "schenken", "bringen", "zeigen", "schicken", "erklären", "empfehlen", "leihen", "erzählen", "sagen", "schreiben", "kaufen (für jdn.)", "wünschen", "anbieten", "verbieten", "erlauben"] }
  ],
  how: [
    "<b>Find the verb</b> and ask: <b>Who / what does it?</b> → that noun is the subject → <b>Nominativ</b>.",
    "<b>Is the noun after a preposition?</b> → the preposition decides (look at the lists). For two-way prepositions ask <b>Wo?</b> (Dat.) or <b>Wohin?</b> (Akk.).",
    "<b>No preposition, not the subject?</b> → it is an object. Does the verb belong to the „dative-only“ list? → <b>Dativ</b>. Is it a giving verb with a person and a thing? → person <b>Dativ</b>, thing <b>Akkusativ</b>. Otherwise → <b>Akkusativ</b>.",
    "<b>Does the noun answer „whose?“ and stand after another noun?</b> → <b>Genitiv</b>.",
    "<b>Now choose the form</b> from the article table (masc. der/den/dem/des, fem. die/die/der/der, neut. das/das/dem/des, pl. die/die/den+n/der)."
  ],
  mistakes: [
    ["Ich helfe dich.", "Ich helfe dir.", "helfen is a dative verb."],
    ["Ich fahre mit den Bus.", "Ich fahre mit dem Bus.", "mit is always dative: der Bus → dem Bus."],
    ["Das ist ein guten Freund.", "Das ist ein guter Freund.", "sein: no object → nominative on both sides."],
    ["Ich gebe den Mann das Buch.", "Ich gebe dem Mann das Buch.", "The receiver is dative."],
    ["Ich bin kalt.", "Mir ist kalt.", "„Ich bin kalt“ describes you yourself (your skin feels cold, or you are an unfriendly person). Feeling cold = Mir ist kalt."]
  ]
},

dative: {
  idea: "<p>The <b>dative</b> is the case of the <b>receiver</b> and of the person who is <b>affected</b> by something – „to whom? for whom?“ The question word is <b>Wem?</b>.</p><p>You will meet the dative in the situations below. The two most frequent are: after a <b>dative preposition</b> (mit, bei, zu, von, aus, nach, seit …) and with a <b>verb</b> that needs a dative (geben, helfen, gefallen …).</p><p>Forms: <b>dem</b> (masc./neut.), <b>der</b> (fem.), <b>den + -n</b> (plural) · ein → <b>einem / einer</b> · pronouns <b>mir, dir, ihm, ihr, ihm, uns, euch, ihnen / Ihnen</b>.</p>",
  whenTitle: "The dative appears in these situations",
  when: [
    ["1. After a dative preposition (always!)", "These prepositions <b>always</b> take the dative, whatever the verb: <b>aus, außer, bei, gegenüber, mit, nach, seit, von, zu</b> (+ ab). Contractions: zum, zur, beim, vom.", "Ich fahre <b>mit dem</b> Zug. · Ich wohne <b>bei meiner</b> Tante. · Ich gehe <b>zum</b> Arzt. · <b>Seit einem</b> Jahr lerne ich Deutsch."],
    ["2. After a two-way preposition with Wo? (location)", "in, an, auf, über, unter, vor, hinter, neben, zwischen take the dative when they describe <b>where something is</b> (no movement to a new place).", "Das Buch liegt <b>auf dem</b> Tisch. · Ich bin <b>im</b> Kino. · Das Bild hängt <b>an der</b> Wand."],
    ["3. The receiver with giving, showing, telling verbs", "Verbs like geben, schenken, zeigen, bringen, erklären have two objects: the <b>person</b> (Dativ – Wem?) and the <b>thing</b> (Akkusativ – Was?).", "Ich schenke <b>meiner Mutter</b> (Wem?) Blumen (Was?). · Kannst du <b>mir</b> das erklären?"],
    ["4. Verbs that take only a dative object", "A small group of very common verbs has a dative object instead of an accusative one. You must learn them (list below). Many describe how something affects a person.", "Ich helfe <b>dir</b>. · Das Kleid gefällt <b>mir</b>. · Das Handy gehört <b>meinem</b> Bruder. · Du fehlst <b>mir</b>."],
    ["5. Adjectives and feelings with sein / werden", "The person who feels or judges is in the dative. Very common with <i>zu</i> + adjective.", "<b>Mir</b> ist kalt / warm / schlecht / langweilig. · Das ist <b>mir</b> zu teuer. · Das ist <b>ihm</b> egal. · Ich bin <b>dir</b> dankbar."],
    ["6. Fixed expressions", "", "Wie geht es <b>dir</b>? – <b>Mir</b> geht es gut. · Es tut <b>mir</b> leid. · Das macht <b>mir</b> Spaß. · Mein Kopf tut <b>mir</b> weh."],
    ["7. „For myself“ and body parts", "A dative pronoun shows who benefits, and is used with body parts and clothes (instead of a possessive).", "Ich kaufe <b>mir</b> ein Fahrrad. · Ich wasche <b>mir</b> die Hände. · Zieh <b>dir</b> eine Jacke an!"]
  ],
  lists: [
    { title: "Dative prepositions – learn them as a group", note: "A rhyme many learners use: „aus, bei, mit, nach, seit, von, zu – fährst immer mit dem Dativ du.“", items: ["aus – from, out of", "außer – except", "bei – at, near, at sb.'s place", "gegenüber – opposite", "mit – with, by (transport)", "nach – to (cities), after", "seit – since, for", "von – from, of, by", "zu – to (people, places)", "ab – from … on"] },
    { title: "Verbs with ONLY a dative object", items: ["helfen – help", "danken – thank", "antworten – answer", "gefallen – please (= like)", "gehören – belong to", "gratulieren – congratulate", "glauben – believe (a person)", "vertrauen – trust", "fehlen – be missing (= miss)", "passen – fit", "stehen – suit", "schmecken – taste good to", "wehtun – hurt", "leidtun – be sorry", "folgen – follow", "begegnen – meet by chance", "zuhören – listen to", "zustimmen – agree with", "widersprechen – contradict", "gehorchen – obey", "passieren – happen to", "gelingen – succeed", "verzeihen – forgive", "raten – advise", "schaden – harm", "nützen – be of use"] },
    { title: "Verbs with dative (person) + accusative (thing)", items: ["geben", "schenken", "bringen", "zeigen", "schicken", "leihen", "erklären", "erzählen", "empfehlen", "sagen", "schreiben", "wünschen", "anbieten", "verbieten", "erlauben", "kaufen", "zurückgeben", "beibringen (teach)", "mitteilen (inform)"] },
    { title: "Adjectives often used with a dative person", items: ["kalt / warm", "schlecht / übel", "langweilig", "egal", "wichtig", "peinlich", "dankbar", "ähnlich", "bekannt", "fremd", "recht", "zu teuer / zu groß / zu laut …"] }
  ],
  how: [
    "<b>Look for a preposition</b> in front of the noun. aus, außer, bei, gegenüber, mit, nach, seit, von, zu → <b>dative</b>. Two-way preposition + Wo? → <b>dative</b>.",
    "<b>No preposition?</b> Look at the verb. Is it on the „dative-only“ list (helfen, danken, gefallen …)? → the object is <b>dative</b>.",
    "<b>Giving verb</b> (geben, zeigen, schenken …)? → the <b>person</b> who receives is dative, the thing is accusative.",
    "<b>Choose the form:</b> der/das → <b>dem</b>, die → <b>der</b>, plural die → <b>den</b> + noun with <b>-n</b> (den Kinder<b>n</b>). ein → <b>einem / einer</b>; mein → <b>meinem / meiner / meinen</b>. n-nouns: dem Student<b>en</b>, dem Herr<b>n</b>.",
    "<b>Two objects?</b> Two nouns: normally dative before accusative. A pronoun comes before a noun. Two pronouns: accusative before dative (<i>Ich gebe <b>es ihm</b>.</i>)."
  ],
  mistakes: [
    ["Ich helfe dich. / Ich danke dich.", "Ich helfe dir. / Ich danke dir.", "helfen and danken take the dative."],
    ["Ich mag das Kleid. → Ich gefalle das Kleid.", "Das Kleid gefällt mir.", "With gefallen the THING is the subject and the person is dative."],
    ["mit meinem Freunde", "mit meinen Freunden", "Dative plural: -en on the article word and -n on the noun."],
    ["Ich fahre mit den Bus.", "Ich fahre mit dem Bus.", "mit + dative: der Bus → dem Bus."],
    ["Ich bin kalt.", "Mir ist kalt.", "Feelings of the body: dative person + ist."],
    ["Ich gebe ihm es.", "Ich gebe es ihm.", "Two pronouns: accusative first."]
  ]
},

prepositions: {
  idea: "<p>In German the <b>preposition decides the case</b> of the noun after it – not the verb. So every preposition must be learnt with its case. There are four groups:</p><p><b>Always accusative</b> (durch, für, gegen, ohne, um) · <b>always dative</b> (aus, bei, mit, nach, seit, von, zu …) · <b>genitive</b> (wegen, trotz, während … B1) · and the nine <b>two-way prepositions</b> (in, an, auf, über, unter, vor, hinter, neben, zwischen), whose case depends on the question <b>Wo?</b> (where – dative) or <b>Wohin?</b> (where to – accusative).</p>",
  whenTitle: "How to decide the case after a preposition",
  when: [
    ["Fixed-case prepositions: no thinking needed", "If the preposition belongs to the accusative or dative group, that case is always used.", "<b>für</b> mein<b>en</b> Vater (Akk.) · <b>mit</b> mein<b>em</b> Vater (Dat.)"],
    ["Two-way preposition + Wo? → DATIV", "The action happens <b>in one place</b>: being, staying, lying, standing, also moving around <b>inside</b> a place.", "Ich bin <b>im</b> Park. · Ich laufe <b>im</b> Park. (I run around in the park.)"],
    ["Two-way preposition + Wohin? → AKKUSATIV", "Movement or action <b>towards a new place</b>: going, putting, laying, hanging something somewhere.", "Ich laufe <b>in den</b> Park. (I run into the park.) · Ich lege das Buch <b>auf den</b> Tisch."],
    ["Position verbs come in pairs", "Action verbs (legen, stellen, setzen, hängen – Wohin? + Akk.) and result verbs (liegen, stehen, sitzen, hängen – Wo? + Dat.).", "Ich <b>stelle</b> die Vase <b>auf den</b> Tisch. → Die Vase <b>steht auf dem</b> Tisch."],
    ["Places: nach, zu, in, an, auf, bei", "Destinations need different prepositions: cities/countries without article → <b>nach</b>; people, shops, institutions → <b>zu</b>; buildings you enter, countries with article → <b>in</b>; water and edges → <b>an</b>; open areas, events → <b>auf</b>. These are typical patterns with fixed exceptions (zur Post, zum Bahnhof, in die Stadt).", "<b>nach</b> Rom · <b>zum</b> Arzt · <b>ins</b> Kino · <b>in die</b> Schweiz · <b>ans</b> Meer · <b>auf den</b> Markt"]
  ],
  how: [
    "<b>Identify the preposition</b> and its group (lists in the tables below).",
    "<b>Fixed group?</b> → take that case.",
    "<b>Two-way preposition?</b> → ask: does the sentence describe a <b>place</b> (Wo?) → dative, or a <b>destination / direction</b> (Wohin?) → accusative.",
    "<b>Build the form</b> (dem/der/den+n or den/die/das) and use the contraction if possible: in dem → <b>im</b>, in das → <b>ins</b>, an dem → <b>am</b>, an das → <b>ans</b>, zu dem → <b>zum</b>, zu der → <b>zur</b>, bei dem → <b>beim</b>, von dem → <b>vom</b>.",
    "<b>Destination or place?</b> Use the right pair: nach / in, zu / bei, ins / im, ans / am, nach Hause / zu Hause."
  ],
  mistakes: [
    ["Ich gehe zu Hause.", "Ich gehe nach Hause.", "Direction home = nach Hause; at home = zu Hause."],
    ["Ich fahre nach die Schweiz.", "Ich fahre in die Schweiz.", "Countries with an article: in + accusative."],
    ["Ich komme von Spanien.", "Ich komme aus Spanien.", "Origin (country, city) = aus."],
    ["Ich lege das Buch auf dem Tisch.", "Ich lege das Buch auf den Tisch.", "legen = action towards a place (Wohin?) → accusative."],
    ["Ich gehe zu der Arzt.", "Ich gehe zum Arzt.", "zu + dative: der Arzt → dem Arzt → zum."],
    ["seit zwei Jahre", "seit zwei Jahren", "seit is dative → plural + n."]
  ]
},

perfekt: {
  idea: "<p>The <b>Perfekt</b> is the normal past tense in <b>spoken German</b>, in messages and e-mails. It has two parts: a helping verb – <b>haben</b> or <b>sein</b> – conjugated in position 2, and the <b>past participle</b> at the end of the clause.</p><p>Although it looks like the English present perfect (I have eaten), it simply means a <b>completed past action</b>: <i>Ich habe gestern Pizza gegessen</i> = I ate pizza yesterday.</p>",
  whenTitle: "When do you use the Perfekt – and which helper?",
  when: [
    ["Talking about the past in conversation", "", "Was <b>hast</b> du am Wochenende <b>gemacht</b>? – Ich <b>bin</b> ins Kino <b>gegangen</b>."],
    ["haben – most verbs", "Verbs with an accusative object (with very few exceptions), all reflexive verbs, all modal verbs, and most others.", "Ich <b>habe</b> einen Film <b>gesehen</b>. · Ich <b>habe</b> mich <b>gefreut</b>."],
    ["sein – movement from A to B", "Verbs that describe a change of place, without an accusative object.", "Ich <b>bin</b> nach Berlin <b>gefahren</b>. · Wir <b>sind</b> spazieren <b>gegangen</b>."],
    ["sein – change of state", "Something begins, ends or becomes different.", "Er <b>ist</b> eingeschlafen. · Das Kind <b>ist</b> groß <b>geworden</b>. · Sie <b>ist</b> gestorben."],
    ["sein – sein, bleiben, passieren, werden", "", "Ich <b>bin</b> zu Hause <b>geblieben</b>. · Was <b>ist</b> <b>passiert</b>?"],
    ["NOT for sein, haben, modals in speech", "These usually use the Präteritum even when speaking.", "Ich <b>war</b> krank. · Ich <b>hatte</b> keine Zeit. · Ich <b>musste</b> arbeiten."]
  ],
  how: [
    "<b>haben or sein?</b> Movement A → B or change of state (or sein/bleiben/werden/passieren) → <b>sein</b>; everything else → <b>haben</b>.",
    "<b>Conjugate the helper</b> and put it in <b>position 2</b>: ich habe / bin, du hast / bist, er hat / ist …",
    "<b>Build the participle:</b> regular verbs <b>ge- + stem + -t</b> (gemacht); irregular verbs <b>ge- + (changed) stem + -en</b> (getrunken) – learn these as a list.",
    "<b>Special cases:</b> separable → prefix + ge + verb (<b>ein</b>ge<b>kauft</b>); inseparable (be-, ver-, er- …) and -ieren → <b>no ge-</b> (besucht, verstanden, studiert).",
    "<b>Put the participle at the very end</b> of the clause. In a subordinate clause the helper goes after it: <i>…, weil ich den Bus <b>verpasst habe</b>.</i>"
  ],
  mistakes: [
    ["Ich habe nach Hause gegangen.", "Ich bin nach Hause gegangen.", "Movement A → B → sein."],
    ["Ich bin Pizza gegessen.", "Ich habe Pizza gegessen.", "essen has an accusative object → haben."],
    ["Ich habe Medizin gestudiert.", "Ich habe Medizin studiert.", "Verbs in -ieren: no ge-."],
    ["Ich habe eingekaufen.", "Ich habe eingekauft.", "einkaufen is regular → -t."],
    ["Ich habe gekauft ein Auto.", "Ich habe ein Auto gekauft.", "Participle at the end."]
  ]
},

reflexive: {
  idea: "<p>A verb is <b>reflexive</b> when the subject and the object are the <b>same person</b>: <i>Ich wasche <b>mich</b></i> (I wash myself). The reflexive pronouns are like the normal object pronouns, except for the third person: always <b>sich</b>.</p><p>Many German verbs are reflexive where English is not: <i>sich freuen</i> (be happy), <i>sich beeilen</i> (hurry), <i>sich erinnern</i> (remember). In the dictionary they are listed with <b>sich</b>.</p>",
  whenTitle: "When do you need a reflexive pronoun?",
  when: [
    ["Real reflexive actions: you do something to yourself", "These verbs can also be used with another object.", "Ich wasche <b>mich</b>. ↔ Ich wasche das Auto. · Er zieht <b>sich</b> an. ↔ Er zieht das Kind an."],
    ["Verbs that are always reflexive", "There is no version without sich.", "Ich beeile <b>mich</b>. · Wir erholen <b>uns</b>. · Er bedankt <b>sich</b>."],
    ["Each other (reciprocal)", "With plural subjects, sich / uns / euch can mean „each other“.", "Wir treffen <b>uns</b> um acht. · Die beiden kennen <b>sich</b> seit Jahren."],
    ["Dative reflexive: when there is ANOTHER accusative object", "If something else is the direct object (often a body part or clothing), the reflexive pronoun moves to the dative. Only ich (mir) and du (dir) look different.", "Ich wasche <b>mir</b> die Hände. · Ich ziehe <b>mir</b> eine Jacke an. · Ich wünsche <b>mir</b> ein Fahrrad."],
    ["Reflexive verbs with a preposition", "Many reflexive verbs have a fixed preposition (see Verbs with Prepositions).", "Ich freue <b>mich auf</b> den Urlaub. · Er interessiert <b>sich für</b> Musik."]
  ],
  how: [
    "<b>Check the dictionary:</b> is the verb listed with <i>sich</i>?",
    "<b>Choose the pronoun for the subject:</b> ich → mich, du → dich, er/sie/es → sich, wir → uns, ihr → euch, sie/Sie → sich.",
    "<b>Is there another accusative object?</b> → use the dative form: <b>mir / dir</b> (all other persons stay the same).",
    "<b>Position:</b> usually directly after the conjugated verb – or after a pronoun subject that follows the verb: <i>Heute ziehe ich <b>mich</b> warm an. · Morgen trifft <b>sich</b> das Team.</i>",
    "<b>Perfekt</b> always with <b>haben</b>: <i>Ich habe mich gefreut.</i>"
  ],
  mistakes: [
    ["Ich freue auf den Urlaub.", "Ich freue mich auf den Urlaub.", "sich freuen always needs the pronoun."],
    ["Ich wasche mich die Hände.", "Ich wasche mir die Hände.", "die Hände is the accusative object → reflexive in the dative."],
    ["Wir treffen sich.", "Wir treffen uns.", "sich only for er/sie/es and sie/Sie."],
    ["Ich bin mich gefreut.", "Ich habe mich gefreut.", "Reflexive verbs form the Perfekt with haben."],
    ["Ich erinnere an dich.", "Ich erinnere mich an dich.", "sich erinnern an + accusative."]
  ]
},

comparison: {
  idea: "<p>Adjectives have three degrees: <b>positive</b> (schnell), <b>comparative</b> (schnell<b>er</b>) and <b>superlative</b> (am schnell<b>sten</b> / der schnell<b>ste</b>). German uses endings even for long adjectives – not „mehr“ + adjective like English „more interesting“: <i>interessant<b>er</b></i>.</p>",
  whenTitle: "Which structure for which comparison?",
  when: [
    ["Equal: so … wie", "", "Tom ist <b>so</b> groß <b>wie</b> Max."],
    ["Not equal: nicht so … wie", "", "Bonn ist <b>nicht so</b> groß <b>wie</b> Berlin."],
    ["Different: comparative + als", "", "Ein Auto ist schnell<b>er als</b> ein Fahrrad."],
    ["The most – after the verb: am …sten", "When the superlative stands alone (predicate) or is an adverb.", "Der Zug ist <b>am schnellsten</b>. · Ich laufe <b>am schnellsten</b>."],
    ["The most – before a noun: der/die/das …ste", "With adjective endings.", "Das ist <b>der schnellste</b> Zug. · Sie ist <b>die beste</b> Schülerin."],
    ["Growing: immer + comparative", "", "Es wird <b>immer</b> kälter. (colder and colder)"],
    ["Preferences: gern – lieber – am liebsten", "", "Ich trinke <b>gern</b> Tee, <b>lieber</b> Kaffee und <b>am liebsten</b> Kakao."]
  ],
  how: [
    "<b>Comparative:</b> adjective + <b>-er</b>. Many short adjectives with a/o/u take an <b>umlaut</b> (alt → älter, groß → größer, jung → jünger).",
    "<b>Superlative:</b> <b>am</b> + adjective + <b>-sten</b>. After -d, -t, -s, -ß, -sch, -z usually <b>-esten</b> (am ältesten, am heißesten; but: am größten, am spannendsten).",
    "<b>Learn the irregular ones</b>: gut – besser – am besten, viel – mehr – am meisten, gern – lieber – am liebsten, hoch – höher – am höchsten, nah – näher – am nächsten.",
    "<b>Choose the comparison word:</b> after a comparative → <b>als</b>; after so → <b>wie</b>.",
    "<b>Before a noun</b> add normal adjective endings: <i>ein größer<b>es</b> Auto, der best<b>e</b> Freund</i>."
  ],
  mistakes: [
    ["Er ist mehr schnell.", "Er ist schneller.", "No „mehr“ – use -er."],
    ["Berlin ist größer wie Köln.", "Berlin ist größer als Köln.", "Comparative + als (wie is only after so)."],
    ["Das ist am besten Film.", "Das ist der beste Film.", "Before a noun: der/die/das + -ste."],
    ["Ich trinke gerner Kaffee.", "Ich trinke lieber Kaffee.", "gern – lieber – am liebsten."],
    ["Er ist der älter.", "Er ist der ältere / der älteste.", "Comparatives and superlatives before (an implied) noun take endings."]
  ]
},

subordinate: {
  idea: "<p>A <b>subordinate clause</b> (Nebensatz) is a part of a sentence that cannot stand alone – it gives a reason, a condition, a content … It starts with a <b>conjunction</b> (weil, dass, wenn, ob, obwohl …) and has one big rule: the <b>conjugated verb goes to the very end</b>.</p><p>It is always separated from the main clause by a <b>comma</b>. If the subordinate clause comes first, it counts as position 1 – so the main clause begins with its <b>verb</b>: <i>Wenn ich Zeit habe, <b>komme</b> ich.</i></p>",
  whenTitle: "Which conjunction for which meaning?",
  when: [
    ["weil – reason (Warum?)", "", "Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>."],
    ["dass – content after say, think, know, hope …", "", "Ich glaube, <b>dass</b> er recht <b>hat</b>. · Es ist wichtig, <b>dass</b> du kommst."],
    ["wenn – condition (if), a present or future time (when), or repeated time (whenever)", "", "<b>Wenn</b> es regnet, <b>nehme</b> ich den Bus. · <b>Wenn</b> ich in Berlin bin, rufe ich dich an."],
    ["ob – indirect yes/no question (whether)", "", "Weißt du, <b>ob</b> der Laden heute offen <b>ist</b>?"],
    ["W-word – indirect W-question", "The question word works like a conjunction.", "Kannst du mir sagen, <b>wo</b> der Bahnhof <b>ist</b>?"],
    ["obwohl – contrast (although)", "", "Er geht joggen, <b>obwohl</b> es <b>regnet</b>."],
    ["als, bevor, nachdem, während, seit, bis – time", "→ B1 Temporal clauses", "<b>Als</b> ich klein <b>war</b>, …"],
    ["damit – purpose (so that)", "→ B1 Infinitive with zu", "Ich spreche langsam, <b>damit</b> du mich <b>verstehst</b>."]
  ],
  how: [
    "<b>Write the main clause</b> normally and put a <b>comma</b>.",
    "<b>Start the subordinate clause with the conjunction</b>, then the <b>subject</b> directly after it.",
    "<b>Add the rest</b> (objects, time, place) in the normal order.",
    "<b>Put the conjugated verb last.</b> If there are more verbs, the conjugated one is the very last: <i>…, weil ich arbeiten <b>muss</b> / …, weil ich gearbeitet <b>habe</b></i>. Separable verbs stay together: <i>…, weil ich früh <b>aufstehe</b></i>.",
    "<b>Subordinate clause first?</b> Then the main clause starts with its verb: <i>Weil ich krank bin, <b>bleibe</b> ich zu Hause.</i> (verb – comma – verb)"
  ],
  mistakes: [
    ["…, weil ich bin krank.", "…, weil ich krank bin.", "Verb at the end."],
    ["Wenn ich habe Zeit, ich komme.", "Wenn ich Zeit habe, komme ich.", "Verb at the end of the Nebensatz, then the main verb right after the comma."],
    ["…, dass er hat gearbeitet.", "…, dass er gearbeitet hat.", "The conjugated helper is last."],
    ["Ich weiß nicht, wenn er kommt.", "Ich weiß nicht, ob er kommt.", "„whether“ = ob."],
    ["…, weil ich muss arbeiten.", "…, weil ich arbeiten muss.", "Modal verb last."]
  ]
},

verbprep: {
  idea: "<p>Many verbs (and some adjectives and nouns) come with a <b>fixed preposition</b>: <i>warten <b>auf</b></i>, <i>denken <b>an</b></i>, <i>sich interessieren <b>für</b></i>. The preposition has lost its normal meaning – it is simply part of the verb. It usually <b>cannot be translated word for word</b>: English „wait <u>for</u>“ is German „warten <u>auf</u>“.</p><p>The preposition also fixes the <b>case</b>. With two-way prepositions in these combinations, <b>auf</b> and <b>über</b> almost always take the <b>accusative</b>.</p>",
  whenTitle: "How do you talk about people and things?",
  when: [
    ["The verb + preposition + noun", "", "Ich warte <b>auf den</b> Bus. · Ich denke <b>an meine</b> Familie."],
    ["Person → preposition + pronoun", "", "Ich warte <b>auf ihn</b>. · Ich denke oft <b>an dich</b>."],
    ["Thing or idea → da- + preposition", "Add -r- before a vowel: dar-auf, dar-an, dar-über.", "Ich warte <b>darauf</b>. · Ich denke oft <b>daran</b>."],
    ["Asking about a person → preposition + wen/wem", "", "<b>Auf wen</b> wartest du? · <b>Mit wem</b> sprichst du?"],
    ["Asking about a thing → wo- + preposition", "", "<b>Worauf</b> wartest du? · <b>Wofür</b> interessierst du dich?"],
    ["da-word pointing to a whole clause", "", "Ich freue mich <b>darauf, dass</b> du kommst."]
  ],
  how: [
    "<b>Learn the verb as a unit</b> with preposition and case: <i>warten auf + Akk.</i>, <i>träumen von + Dat.</i>",
    "<b>Use the case of the preposition</b> for the noun after it.",
    "<b>Replacing the noun?</b> Person → preposition + pronoun (auf ihn). Thing → da(r)- + preposition (darauf).",
    "<b>Asking?</b> Person → preposition + wen/wem. Thing → wo(r)- + preposition.",
    "<b>Word order:</b> the prepositional object usually comes late in the middle field, after the other objects: <i>Ich habe <b>mich</b> gestern <b>über den Lärm</b> beschwert.</i>"
  ],
  mistakes: [
    ["Ich warte für den Bus.", "Ich warte auf den Bus.", "warten auf – not für."],
    ["Ich interessiere mich in Musik.", "Ich interessiere mich für Musik.", "sich interessieren für."],
    ["Auf wem wartest du?", "Auf wen wartest du?", "auf here takes the accusative."],
    ["Ich freue mich auf es.", "Ich freue mich darauf.", "Things: da-word, not preposition + es."],
    ["Woran denkst du? – An Peter. Ich denke daran.", "Ich denke an ihn.", "Persons are not replaced by da-words."]
  ]
},

connectors: {
  idea: "<p>Linking words connect sentences and make your speaking and writing clear. Each linking word belongs to one of <b>three types</b>, and the type decides the <b>word order</b> of the clause that follows:</p><p><b>Position 0</b> (und, aber, oder, denn, sondern) – no change. <b>Position 1</b> (deshalb, trotzdem, dann, sonst …) – when they come first, the verb follows directly (they can also stand after the verb). <b>Verb at the end</b> (weil, obwohl, dass …) – subordinate clause.</p>",
  whenTitle: "Which linking word for which meaning?",
  when: [
    ["Adding: und, außerdem, auch", "", "Die Wohnung ist hell. <b>Außerdem hat</b> sie einen Balkon."],
    ["Reason: denn (pos. 0), weil (end)", "", "Ich bleibe zu Hause, <b>denn</b> ich bin krank."],
    ["Consequence: deshalb, deswegen, darum, also (pos. 1)", "", "Ich bin krank, <b>deshalb bleibe</b> ich zu Hause."],
    ["Contrast: aber (pos. 0), trotzdem (pos. 1), obwohl (end)", "", "Es regnet, <b>trotzdem gehe</b> ich spazieren."],
    ["Correction after a negative: sondern", "", "Ich trinke nicht Tee, <b>sondern</b> Kaffee."],
    ["Alternative and warning: oder, sonst", "", "Beeil dich, <b>sonst verpassen</b> wir den Zug."],
    ["Order of events: zuerst, dann, danach, zum Schluss", "", "<b>Zuerst</b> kochen wir, <b>dann essen</b> wir."]
  ],
  how: [
    "<b>Choose the meaning</b> (reason, consequence, contrast …).",
    "<b>Check the type</b> of the word you chose.",
    "<b>Position 0</b> (und, aber, oder, denn, sondern): continue with a normal sentence: <i>…, aber <b>ich gehe</b> …</i>",
    "<b>Position 1</b> (deshalb, trotzdem, dann, sonst, außerdem, also): if the word starts the clause, the verb comes next, then the subject: <i>…, deshalb <b>gehe ich</b> …</i> It can also stand later: <i>…, ich gehe deshalb …</i>",
    "<b>Subordinate</b> (weil, obwohl, dass, wenn): verb at the end: <i>…, weil ich müde <b>bin</b>.</i>"
  ],
  mistakes: [
    ["Ich bin müde, deshalb ich gehe ins Bett.", "Ich bin müde, deshalb gehe ich ins Bett.", "deshalb takes position 1 → verb directly after."],
    ["Ich bleibe hier, denn ich krank bin.", "Ich bleibe hier, denn ich bin krank.", "denn is position 0 → normal order."],
    ["Es regnet, trotzdem ich gehe raus.", "Es regnet, trotzdem gehe ich raus.", "trotzdem is position 1."],
    ["Ich komme also. (= too)", "Ich komme auch.", "also = so/therefore; too = auch."],
    ["Ich trinke keinen Tee, aber Kaffee. (correction)", "Ich trinke keinen Tee, sondern Kaffee.", "Correction of a negative → sondern."]
  ]
}
});
