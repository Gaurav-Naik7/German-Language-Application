/* =========================================================
   Mock exam A1 – set 3. Original tasks in the same structure as
   sets 1 and 2 (Hören 6/4/5 items, Lesen 5/5/5, Schreiben form +
   message, Sprechen 3 parts). Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS['A1-3'] = {
  level: "A1", set: 3,
  title: "Übungstest A1 · Satz 3",
  pass: 60,
  intro: "A third complete A1 exam: Hören (~20 min), Lesen (25 min), Schreiben (20 min), Sprechen (~15 min, in a group). Topics: courses, the doctor's, shopping, leisure, a new job, moving house. The message in Schreiben Teil 2 is informal (du).",
  tips: [
    "<b>Hören Teil 1:</b> listen for corrections such as <i>nein, nicht …, sondern …</i> or <i>dann nehme ich …</i>. The final choice is what counts.",
    "<b>Hören Teil 3:</b> before you listen, look at the question word: <i>Wann? Wo? Was?</i> Then listen for exactly that.",
    "<b>Lesen Teil 3:</b> dates and times on signs are a frequent trap. Compare the date in the sentence with the date on the sign.",
    "<b>Schreiben Teil 2:</b> to a friend: <i>Lieber … / Liebe …</i>, <i>du</i>, and <i>Viele Grüße</i> at the end. Write something about every point."
  ],
  modules: {
  /* ---------------------------------------------------------- HÖREN */
  hoeren: {
    title: "Hören", time: 20,
    intro: "Three parts. Read the questions first. Teil 1 and 3: you hear each text twice. Teil 2: you hear each text once.",
    parts: [
      { title: "Teil 1 · Kurze Gespräche", type: "mc", plays: 2,
        instr: "Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.",
        items: [
          { q: "Wann beginnt der Deutschkurs?", o: ["am Montag", "am Dienstag", "am Mittwoch"], a: 1,
            audio: [{ who: "F", t: "Hallo Paul, beginnt der Deutschkurs am Montag?" }, { who: "M", t: "Nein, am Montag ist ein Feiertag. Der Kurs beginnt erst am Dienstag, um sechs Uhr abends." }, { who: "F", t: "Ah, am Dienstag. Danke!" }],
            e: "Montag ist ein Feiertag; der Kurs beginnt am Dienstag." },
          { q: "Was trinkt die Frau?", o: ["Kaffee", "Tee", "Saft"], a: 2,
            audio: [{ who: "M", t: "Möchtest du einen Kaffee?" }, { who: "F", t: "Nein danke, Kaffee trinke ich abends nicht. Hast du Tee?" }, { who: "M", t: "Tee habe ich leider nicht. Aber ich habe Orangensaft." }, { who: "F", t: "Gut, dann nehme ich einen Saft." }] },
          { q: "Wo arbeitet Herr Schmidt?", o: ["in einem Hotel", "in einer Bank", "in einem Krankenhaus"], a: 0,
            audio: [{ who: "F", t: "Herr Schmidt, arbeiten Sie hier im Krankenhaus?" }, { who: "M", t: "Nein, nein. Ich bin nur Besucher. Meine Frau liegt hier. Ich arbeite in einem Hotel, an der Rezeption." }, { who: "F", t: "Ach so! Gute Besserung für Ihre Frau." }] },
          { q: "Wie viel kosten die Schuhe?", o: ["49 €", "59 €", "95 €"], a: 1,
            audio: [{ who: "F", t: "Entschuldigung, was kosten die Schuhe hier? Neunundvierzig Euro?" }, { who: "M", t: "Nein, die kosten neunundfünfzig Euro. Die Schuhe für neunundvierzig Euro sind dort links." }, { who: "F", t: "Hm, die hier sind schöner. Ich nehme sie." }] },
          { q: "Welche Telefonnummer hat die Praxis?", o: ["0341 27 18", "0341 72 18", "0341 27 81"], a: 0,
            audio: [{ who: "M", t: "Wie ist die Telefonnummer von Doktor Weber?" }, { who: "F", t: "Null drei vier eins, siebenundzwanzig, achtzehn." }, { who: "M", t: "Null drei vier eins, siebenundzwanzig, achtzehn. Danke!" }] },
          { q: "Wohin fährt Familie Berger im Sommer?", o: ["ans Meer", "in die Berge", "nach Berlin"], a: 1,
            audio: [{ who: "F", t: "Fahrt ihr im Sommer wieder ans Meer?" }, { who: "M", t: "Nein, dieses Jahr nicht. Die Kinder wollen wandern. Wir fahren in die Berge, nach Österreich." }, { who: "F", t: "Schön! Und Berlin?" }, { who: "M", t: "Nach Berlin fahren wir vielleicht im Herbst." }] }
        ] },
      { title: "Teil 2 · Durchsagen", type: "rf", plays: 1, start: 7,
        instr: "Kreuzen Sie an: Richtig oder Falsch. Sie hören jeden Text einmal.",
        items: [
          { q: "Der Zug nach München fährt heute von Gleis 5.", a: false,
            audio: [{ who: "N", t: "Achtung an Gleis fünf: Der Zug nach München fährt heute nicht von Gleis fünf, sondern von Gleis sieben ab. Bitte beachten Sie die Gleisänderung." }],
            e: "Der Zug fährt heute von Gleis 7." },
          { q: "Das Kaufhaus schließt in 15 Minuten.", a: true,
            audio: [{ who: "N", t: "Liebe Kundinnen und Kunden, unser Haus schließt in fünfzehn Minuten. Bitte gehen Sie jetzt zu den Kassen. Wir wünschen Ihnen einen schönen Abend." }] },
          { q: "Kinder bezahlen am Samstag im Museum nichts.", a: true,
            audio: [{ who: "N", t: "Am Samstag ist Familientag im Stadtmuseum. Kinder bis zwölf Jahre bezahlen keinen Eintritt. Erwachsene bezahlen nur fünf Euro." }] },
          { q: "Die Passagiere nach Wien sollen zu Gate A 4 gehen.", a: false,
            audio: [{ who: "N", t: "Information für Passagiere nach Wien: Ihr Flug hat dreißig Minuten Verspätung. Bitte warten Sie weiter an Gate B zwölf." }],
            e: "Sie warten weiter an Gate B 12." }
        ] },
      { title: "Teil 3 · Telefonansagen", type: "mc", plays: 2, start: 11,
        instr: "Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.",
        items: [
          { q: "Wann soll Frau Neumann morgen kommen?", o: ["um 8 Uhr", "um 9:30 Uhr", "um 10 Uhr"], a: 1,
            audio: [{ who: "F", t: "Guten Tag, Frau Neumann, hier ist die Praxis Doktor Lang. Ihr Termin ist morgen nicht um acht Uhr, sondern um halb zehn. Bitte bringen Sie Ihre Versichertenkarte mit. Auf Wiederhören!" }] },
          { q: "Was soll Simon mitbringen?", o: ["einen Kuchen", "Getränke", "Teller"], a: 1,
            audio: [{ who: "M", t: "Hallo Simon, hier ist Felix. Für die Party am Samstag haben wir schon Kuchen und Salat. Kannst du bitte Getränke mitbringen? Teller haben wir genug. Bis Samstag!" }] },
          { q: "Wo wartet Lisa?", o: ["am Bahnhof", "vor dem Kino", "im Café"], a: 2,
            audio: [{ who: "F", t: "Hallo Carla, hier ist Lisa. Ich bin schon in der Stadt. Es regnet so stark! Ich warte nicht vor dem Kino, sondern im Café Mozart, direkt neben dem Kino. Bis gleich!" }] },
          { q: "Warum ruft Herr Klein an?", o: ["Er kann heute nicht zum Kurs kommen.", "Er möchte einen neuen Kurs buchen.", "Sein Kurs beginnt später."], a: 0,
            audio: [{ who: "M", t: "Guten Tag, hier ist Thomas Klein aus dem Kurs A1. Ich kann heute Abend leider nicht kommen, mein Sohn ist krank. Können Sie mir bitte die Hausaufgaben per E-Mail schicken? Vielen Dank!" }] },
          { q: "Wann schließt die Bibliothek am Samstag?", o: ["um 14 Uhr", "um 18 Uhr", "um 20 Uhr"], a: 0,
            audio: [{ who: "N", t: "Hier ist die Stadtbibliothek. Unsere Öffnungszeiten: Montag bis Freitag von zehn bis zwanzig Uhr, Samstag von zehn bis vierzehn Uhr. Am Sonntag ist die Bibliothek geschlossen." }] }
        ] }
    ]
  },
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 25,
    intro: "Three parts: two short messages, choosing the right ad or website, and signs and notices.",
    parts: [
      { title: "Teil 1 · Zwei Nachrichten", type: "rf",
        instr: "Lesen Sie die beiden Texte und die Aufgaben 1 bis 5. Kreuzen Sie an: Richtig oder Falsch.",
        text: `<div class="letter"><p>Hallo Jana,</p><p>ich habe tolle Neuigkeiten: Ich habe einen neuen Job! Ich bin jetzt Koch in einem italienischen Restaurant am Marktplatz. Ich arbeite von Dienstag bis Samstag, immer von 15 bis 23 Uhr. Am Sonntag und am Montag habe ich frei. Möchtest du am Sonntag mit mir frühstücken? Ich lade dich ein!</p><p>Viele Grüße<br>Kemal</p></div>
          <div class="letter"><p>Liebe Familie Petrović,</p><p>am Samstag feiert mein Mann seinen 60. Geburtstag. Wir machen ab 18 Uhr eine Party im Garten. Es wird vielleicht ein bisschen laut. Kommen Sie doch auch! Bitte bringen Sie nichts mit, wir haben genug Essen und Getränke.</p><p>Herzliche Grüße<br>Monika Roth</p></div>`,
        items: [
          { q: "Kemal arbeitet jetzt in einem Restaurant.", a: true },
          { q: "Kemal arbeitet am Vormittag.", a: false, e: "Er arbeitet von 15 bis 23 Uhr." },
          { q: "Kemal möchte am Sonntag mit Jana frühstücken.", a: true },
          { q: "Familie Roth macht am Samstag eine Party.", a: true },
          { q: "Familie Petrović soll Getränke mitbringen.", a: false, e: "„Bitte bringen Sie nichts mit.“" }
        ] },
      { title: "Teil 2 · Anzeigen und Internetseiten", type: "mc", start: 6,
        instr: "Lesen Sie die Texte und die Aufgaben 6 bis 10. Wo finden Sie Informationen? Kreuzen Sie an: a oder b.",
        items: [
          { q: "Sie möchten am Sonntag schwimmen gehen.",
            text: "<b>a</b> Hallenbad Nord · Mo–Sa 7–21 Uhr · Sonntag geschlossen<br><b>b</b> Freizeitbad Aqua · täglich 9–22 Uhr, auch an Sonn- und Feiertagen",
            o: ["Hallenbad Nord", "Freizeitbad Aqua"], a: 1 },
          { q: "Sie arbeiten tagsüber und suchen einen Deutschkurs am Abend.",
            text: "<b>a</b> Volkshochschule · Deutsch A1 · Mo und Mi 18:30–20:00 Uhr<br><b>b</b> Sprachschule Lingo · Deutsch intensiv · Mo–Fr 9–13 Uhr",
            o: ["Volkshochschule", "Sprachschule Lingo"], a: 0 },
          { q: "Sie möchten ein gebrauchtes Fahrrad kaufen.",
            text: "<b>a</b> www.radhaus.de · Neue E-Bikes · Beratung und Probefahrt<br><b>b</b> www.zweite-hand.de · Fahrräder, Möbel und Kleidung aus zweiter Hand – günstig!",
            o: ["radhaus.de", "zweite-hand.de"], a: 1 },
          { q: "Sie möchten am Freitagabend mit Freunden essen gehen.",
            text: "<b>a</b> Restaurant Lindenhof · Mittagstisch Mo–Fr 11:30–14:30 Uhr<br><b>b</b> Pizzeria Bella · täglich 17–23 Uhr · Tisch reservieren: 0621 44 39",
            o: ["Restaurant Lindenhof", "Pizzeria Bella"], a: 1 },
          { q: "Ihr Sohn (5 Jahre) hat Fieber. Sie brauchen einen Arzt.",
            text: "<b>a</b> Dr. Ina Busch · Kinderärztin · Sprechstunde Mo–Fr 8–12 Uhr<br><b>b</b> Dr. Paul Wendt · Zahnarzt · Termine nach Vereinbarung",
            o: ["Dr. Ina Busch", "Dr. Paul Wendt"], a: 0 }
        ] },
      { title: "Teil 3 · Schilder und Zettel", type: "rf", start: 11,
        instr: "Lesen Sie die Texte und die Aufgaben 11 bis 15. Kreuzen Sie an: Richtig oder Falsch.",
        items: [
          { text: "<div class='sign'>An der Bäckerei<br>Wir machen Urlaub! Vom 1. bis 14. August geschlossen. Ab 15. August sind wir wieder für Sie da.</div>", q: "Am 10. August können Sie in der Bäckerei Brötchen kaufen.", a: false },
          { text: "<div class='sign'>Im Zug<br>Ruhebereich – Bitte nicht telefonieren und keine laute Musik.</div>", q: "In diesem Bereich dürfen Sie telefonieren.", a: false },
          { text: "<div class='sign'>An der Arztpraxis<br>Wir sind umgezogen! Unsere neue Adresse: Gartenstraße 12, 2. Stock.</div>", q: "Die Praxis ist jetzt in der Gartenstraße.", a: true },
          { text: "<div class='sign'>Im Supermarkt<br>Leere Pfandflaschen bitte hier zurückgeben. Den Bon bekommen Sie am Automaten.</div>", q: "Hier können Sie leere Flaschen zurückgeben.", a: true },
          { text: "<div class='sign'>An der Bushaltestelle<br>Wegen Bauarbeiten hält die Linie 4 diese Woche nicht hier. Bitte gehen Sie zur Haltestelle am Rathaus (200 m).</div>", q: "Diese Woche können Sie hier in die Linie 4 einsteigen.", a: false, e: "Die Linie 4 hält diese Woche am Rathaus." }
        ] }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 20,
    intro: "Teil 1: fill in a form with information from a text. Teil 2: write a short message to a friend (about 30 words).",
    parts: [
      { title: "Teil 1 · Formular", type: "form",
        instr: "Ihre Freundin Mei Lin Chen möchte im Schwimmverein einen Kurs machen. In dem Formular fehlen fünf Informationen. Helfen Sie Ihrer Freundin und schreiben Sie die fünf fehlenden Informationen in das Formular.",
        text: "<p>Mei Lin Chen ist 29 Jahre alt und kommt aus China. Seit März wohnt sie in Bremen, Am Wall 23, 28195 Bremen. Sie kann noch nicht schwimmen und möchte einen Kurs für Anfänger machen. Von Montag bis Freitag arbeitet sie, sie hat nur am Wochenende Zeit.</p><div class='sign'>Schwimmverein Bremen · Anmeldung<br>Name, Vorname: Chen, Mei Lin · PLZ, Wohnort: 28195 Bremen</div>",
        fields: [
          { label: "Alter", a: ["29", "29 Jahre"] },
          { label: "Herkunftsland", a: ["China"] },
          { label: "Straße, Hausnummer", a: ["Am Wall 23"] },
          { label: "Kurs (Anfänger / Fortgeschrittene)", a: ["Anfänger", "für Anfänger", "Anfängerkurs"] },
          { label: "Kurszeit (Wochentag / Wochenende)", a: ["Wochenende", "am Wochenende"] }
        ] },
      { title: "Teil 2 · Eine kurze Nachricht (informell)", type: "write", words: "30", greeting: true, informal: true,
        task: "Sie ziehen am Samstag in eine neue Wohnung. Schreiben Sie Ihrem Freund Daniel:",
        points: ["Warum schreiben Sie?", "Bitten Sie Daniel um Hilfe.", "Wann und wo treffen Sie sich?"],
        model: "Lieber Daniel,\nam Samstag ziehe ich in meine neue Wohnung in der Goethestraße. Ich habe viele Kartons und einen großen Schrank. Kannst du mir bitte helfen? Wir treffen uns um neun Uhr vor meiner alten Wohnung.\nViele Grüße\nSara" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "You practise alone: prepare, speak, record yourself, then compare with the model.",
    parts: [
      { title: "Teil 1 · Sich vorstellen", type: "speak", prep: 1, talk: 1,
        task: "Stellen Sie sich vor. Sprechen Sie über diese Punkte. Danach buchstabieren Sie etwas und sagen eine Nummer.",
        points: ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
        phrases: ["Ich heiße …", "Ich bin … Jahre alt.", "Ich komme aus …", "Ich wohne in …", "Ich spreche …", "Ich bin … von Beruf.", "In meiner Freizeit … ich gern …"],
        examiner: [{ who: "M", t: "Wie heißt Ihre Stadt? Können Sie den Namen bitte buchstabieren?" }, { who: "M", t: "Und wie ist Ihre Telefonnummer?" }],
        model: "Ich heiße Rahul Verma. Ich bin 31 Jahre alt. Ich komme aus Indien, aus Bengaluru, und wohne jetzt in Hamburg. Ich spreche Hindi, Englisch und ein bisschen Deutsch. Ich bin Ingenieur von Beruf. In meiner Freizeit spiele ich gern Cricket und koche.\nH-A-M-B-U-R-G. Meine Telefonnummer ist 0176 52 48 91 30." },
      { title: "Teil 2 · Um Informationen bitten und Informationen geben", type: "speak", prep: 1, talk: 2,
        task: "Es gibt <b>zwei Themen</b>. Zu jedem Thema ziehen Sie eine Karte mit einem Wort. Stellen Sie mit dem Wort eine Frage an Ihren Partner / Ihre Partnerin. Er / Sie antwortet. Dann fragt er / sie Sie.<br><b>Thema 1: Freizeit</b> · <b>Thema 2: Essen und Trinken</b>",
        points: ["Thema 1: Wochenende", "Thema 1: Sport", "Thema 1: Kino", "Thema 1: Urlaub", "Thema 2: Frühstück", "Thema 2: Lieblingsessen", "Thema 2: Restaurant", "Thema 2: Getränk"],
        phrases: ["Was machst du am Wochenende?", "Welchen Sport machst du?", "Gehst du oft ins Kino?", "Wohin fährst du im Urlaub?", "Was isst du zum Frühstück?", "Was ist dein Lieblingsessen?", "Gehst du gern ins Restaurant?", "Was trinkst du gern?"],
        model: "Thema 1: Freizeit\nWas machst du am Wochenende? – Am Samstag kaufe ich ein, und am Sonntag besuche ich Freunde.\nWelchen Sport machst du? – Ich schwimme zweimal pro Woche.\nGehst du oft ins Kino? – Nein, nicht so oft. Ich sehe Filme meistens zu Hause.\nWohin fährst du im Urlaub? – Im Sommer fahre ich nach Spanien ans Meer.\nThema 2: Essen und Trinken\nWas isst du zum Frühstück? – Ich esse Brot mit Käse und trinke Tee.\nWas ist dein Lieblingsessen? – Mein Lieblingsessen ist Reis mit Gemüse.\nGehst du gern ins Restaurant? – Ja, aber es ist teuer. Ich gehe einmal im Monat.\nWas trinkst du gern? – Ich trinke gern Apfelsaft." },
      { title: "Teil 3 · Bitten formulieren und darauf reagieren", type: "speak", prep: 1, talk: 2,
        task: "Sie sehen Bildkarten. Formulieren Sie zu jeder Karte eine Bitte. Ihr Partner / Ihre Partnerin reagiert. Zum Beispiel: Karte mit einem Fenster → <i>Kannst du bitte das Fenster öffnen? – Ja, natürlich.</i>",
        points: ["🪟 Fenster", "☕ Kaffee", "🔑 Schlüssel", "📱 Handy", "✏️ Bleistift", "💡 Licht"],
        phrases: ["Kannst du bitte das Fenster aufmachen?", "Ich möchte bitte einen Kaffee.", "Gibst du mir bitte den Schlüssel?", "Darf ich kurz dein Handy benutzen?", "Haben Sie einen Bleistift für mich?", "Mach bitte das Licht an.", "Ja, gern. / Natürlich. / Hier, bitte. / Tut mir leid, das geht nicht."],
        model: "Kannst du bitte das Fenster aufmachen? Es ist so warm. – Ja, natürlich.\nIch möchte bitte einen Kaffee mit Milch. – Gern, kommt sofort.\nGibst du mir bitte den Schlüssel? – Hier, bitte.\nDarf ich kurz dein Handy benutzen? Mein Akku ist leer. – Ja, kein Problem.\nHaben Sie einen Bleistift für mich? – Tut mir leid, ich habe nur einen Kuli.\nMach bitte das Licht an. Ich kann nichts lesen. – Okay, mache ich." }
    ]
  }
  }
};
