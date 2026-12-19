/* =========================================================
   Mock exam A1 – set 2. Original tasks that follow the
   structure of the Goethe-Zertifikat A1: Start Deutsch 1
   (Hören 6/4/5 items, Lesen 5/5/5, Schreiben form + message,
   Sprechen 3 parts). Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS['A1-2'] = {
  level: "A1", set: 2,
  title: "Übungstest A1 · Satz 2",
  pass: 60,
  intro: "A second complete A1 exam: Hören (~20 min), Lesen (25 min), Schreiben (20 min), Sprechen (~15 min, in a group). Topics: travel, shopping, living, appointments, free time. This time the message in Schreiben Teil 2 is formal (Sie).",
  tips: [
    "<b>Hören Teil 1:</b> often two or three numbers, times or things are mentioned. The <i>last</i> correction (<i>nein, …</i>, <i>doch lieber …</i>) is usually the answer.",
    "<b>Hören Teil 2:</b> you hear each announcement only <b>once</b> – read the sentence before you listen and listen for the one key fact.",
    "<b>Lesen Teil 2:</b> think about the situation: <i>Wann? Wo? Für wen?</i> Only one of the two texts really fits.",
    "<b>Schreiben Teil 2:</b> a letter to an institution = <i>Sehr geehrte Damen und Herren, … Mit freundlichen Grüßen</i>, and <i>Sie</i> everywhere."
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
          { q: "Wann kommt der Zug aus Hamburg an?", o: ["um 14:15 Uhr", "um 14:50 Uhr", "um 15:40 Uhr"], a: 1,
            audio: [{ who: "M", t: "Entschuldigung, wann kommt der Zug aus Hamburg an? Um Viertel nach zwei?" }, { who: "F", t: "Nein, heute hat er leider Verspätung. Er kommt erst um vierzehn Uhr fünfzig." }, { who: "M", t: "Also zehn vor drei. Danke schön!" }],
            e: "14:50 Uhr = zehn vor drei. Viertel nach zwei (14:15) war der Plan." },
          { q: "Was kauft der Mann?", o: ["Tomaten", "Äpfel", "Kartoffeln"], a: 0,
            audio: [{ who: "F", t: "Guten Tag, was darf es sein?" }, { who: "M", t: "Ein Kilo Äpfel, bitte. Ach nein, Äpfel habe ich noch zu Hause. Ich nehme ein Kilo Tomaten." }, { who: "F", t: "Gern. Sonst noch etwas?" }, { who: "M", t: "Nein, danke. Das ist alles." }] },
          { q: "Wo ist die Brille?", o: ["auf dem Tisch", "im Bad", "in der Tasche"], a: 2,
            audio: [{ who: "M", t: "Schatz, hast du meine Brille gesehen? Auf dem Tisch ist sie nicht." }, { who: "F", t: "Vielleicht im Bad?" }, { who: "M", t: "Nein, da habe ich schon gesucht." }, { who: "F", t: "Und in deiner Tasche?" }, { who: "M", t: "Ah ja, hier ist sie! Danke!" }] },
          { q: "Welches Zimmer hat Frau Peters?", o: ["Zimmer 13", "Zimmer 30", "Zimmer 33"], a: 1,
            audio: [{ who: "F", t: "Guten Abend, mein Name ist Peters. Ich habe ein Zimmer reserviert." }, { who: "M", t: "Ja, Frau Peters, für zwei Nächte. Sie haben Zimmer dreißig, im dritten Stock. Hier ist Ihr Schlüssel." }, { who: "F", t: "Zimmer dreißig, dritter Stock. Vielen Dank." }] },
          { q: "Was macht Jonas am Wochenende?", o: ["Er besucht seine Oma.", "Er spielt Fußball.", "Er arbeitet."], a: 0,
            audio: [{ who: "F", t: "Jonas, spielst du am Samstag wieder Fußball?" }, { who: "M", t: "Nein, diesmal nicht. Ich fahre am Wochenende zu meiner Oma nach Kiel. Sie hat Geburtstag." }, { who: "F", t: "Schön! Und am Montag arbeitest du wieder?" }, { who: "M", t: "Ja, genau." }] },
          { q: "Wie viel kostet die Fahrkarte?", o: ["2,40 €", "12,40 €", "4,20 €"], a: 2,
            audio: [{ who: "M", t: "Eine Fahrkarte nach Bonn, bitte." }, { who: "F", t: "Einfach oder hin und zurück?" }, { who: "M", t: "Nur einfach." }, { who: "F", t: "Das macht vier Euro zwanzig, bitte." }] }
        ] },
      { title: "Teil 2 · Durchsagen", type: "rf", plays: 1, start: 7,
        instr: "Kreuzen Sie an: Richtig oder Falsch. Sie hören jeden Text einmal.",
        items: [
          { q: "An Kasse 3 müssen die Kunden nicht warten.", a: true,
            audio: [{ who: "N", t: "Liebe Kundinnen und Kunden, unsere Kasse drei ist jetzt für Sie geöffnet. Bitte kommen Sie zur Kasse drei, hier gibt es keine Wartezeit." }] },
          { q: "Der Bus fährt heute nicht bis zum Bahnhof.", a: true,
            audio: [{ who: "N", t: "Liebe Fahrgäste, wegen einer Baustelle fährt dieser Bus heute nur bis zum Marktplatz. Zum Bahnhof nehmen Sie bitte die Straßenbahn, Linie zwei." }],
            e: "Der Bus fährt nur bis zum Marktplatz." },
          { q: "Das Flugzeug nach Rom startet von Gate B 12.", a: false,
            audio: [{ who: "N", t: "Passagiere des Fluges AZ vierhundertfünf nach Rom: Ihr Flug startet heute nicht von Gate B zwölf, sondern von Gate C zwanzig. Bitte gehen Sie jetzt zu Gate C zwanzig." }],
            e: "Gate C 20, nicht B 12." },
          { q: "Alle Fahrgäste müssen in Kassel aussteigen.", a: false,
            audio: [{ who: "N", t: "Sehr geehrte Fahrgäste, in wenigen Minuten erreichen wir Kassel-Wilhelmshöhe. Reisende nach Erfurt steigen bitte hier um. Dieser Zug fährt weiter nach Frankfurt." }],
            e: "Nur die Reisenden nach Erfurt steigen um; der Zug fährt weiter nach Frankfurt." }
        ] },
      { title: "Teil 3 · Telefonansagen", type: "mc", plays: 2, start: 11,
        instr: "Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.",
        items: [
          { q: "Wann ist der neue Termin beim Friseur?", o: ["am Dienstag um 9 Uhr", "am Donnerstag um 9 Uhr", "am Donnerstag um 10 Uhr"], a: 1,
            audio: [{ who: "F", t: "Guten Tag, Frau Lindner, hier ist der Salon Schön. Sie haben am Dienstag um neun Uhr einen Termin. Leider ist die Friseurin krank. Können Sie am Donnerstag kommen, auch um neun Uhr? Bitte rufen Sie uns zurück. Danke!" }] },
          { q: "Was soll Max kaufen?", o: ["Brot und Milch", "Brot und Butter", "Milch und Eier"], a: 0,
            audio: [{ who: "F", t: "Hallo Max, hier ist Mama. Kannst du bitte nach der Schule einkaufen? Wir brauchen Brot und Milch. Butter und Eier haben wir noch. Danke, bis später!" }] },
          { q: "Wo ist Herr Wolf jetzt?", o: ["im Büro", "zu Hause", "beim Arzt"], a: 2,
            audio: [{ who: "M", t: "Hallo Frau Krüger, hier ist Wolf. Ich kann heute leider nicht ins Büro kommen. Ich bin gerade beim Arzt, mein Rücken tut sehr weh. Morgen bin ich wieder da." }] },
          { q: "Wann ist die Party?", o: ["am Freitag", "am Samstag", "am Sonntag"], a: 1,
            audio: [{ who: "M", t: "Hi Anna, hier ist Ben. Meine Party ist nicht am Freitag, sondern am Samstag, um acht Uhr. Am Sonntag muss ich nämlich früh aufstehen. Kommst du? Ruf mich an!" }] },
          { q: "Was ist das Problem?", o: ["Das Auto ist kaputt.", "Der Zug hat Verspätung.", "Der Schlüssel ist weg."], a: 0,
            audio: [{ who: "M", t: "Hallo Lena, hier ist Papa. Ich kann dich heute leider nicht vom Bahnhof abholen. Mein Auto ist kaputt, es ist in der Werkstatt. Nimm bitte ein Taxi. Ich bezahle!" }] }
        ] }
    ]
  },
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 25,
    intro: "Three parts: two short messages, choosing the right website or ad, and signs and notices.",
    parts: [
      { title: "Teil 1 · Zwei Nachrichten", type: "rf",
        instr: "Lesen Sie die beiden Texte und die Aufgaben 1 bis 5. Kreuzen Sie an: Richtig oder Falsch.",
        text: `<div class="letter"><p>Hallo Sara,</p><p>ich bin jetzt in Wien! Die Stadt ist sehr schön, aber das Wetter ist schlecht: Es regnet jeden Tag. Mein Hotel ist klein, aber es liegt direkt im Zentrum. Morgen gehe ich ins Museum und am Abend in ein Konzert. Am Sonntag komme ich zurück. Kannst du mich vom Bahnhof abholen? Mein Zug kommt um 17:40 Uhr an.</p><p>Liebe Grüße<br>Tom</p></div>
          <div class="letter"><p>Liebe Frau Yilmaz,</p><p>ich fahre morgen für zwei Wochen in Urlaub. Können Sie bitte meine Blumen gießen? Den Schlüssel bekommen Sie von Herrn Schmitt im Erdgeschoss. Die Post können Sie einfach auf den Küchentisch legen.</p><p>Vielen Dank!<br>Ihre Hanna Berg</p></div>`,
        items: [
          { q: "In Wien ist das Wetter schön.", a: false, e: "Es regnet jeden Tag." },
          { q: "Toms Hotel ist in der Stadtmitte.", a: true, e: "direkt im Zentrum = in der Stadtmitte" },
          { q: "Sara soll Tom am Sonntag abholen.", a: true },
          { q: "Frau Berg ist zwei Wochen nicht zu Hause.", a: true },
          { q: "Frau Yilmaz bekommt den Schlüssel von Frau Berg.", a: false, e: "Sie bekommt ihn von Herrn Schmitt." }
        ] },
      { title: "Teil 2 · Anzeigen und Internetseiten", type: "mc", start: 6,
        instr: "Lesen Sie die Texte und die Aufgaben 6 bis 10. Wo finden Sie Informationen? Kreuzen Sie an: a oder b.",
        items: [
          { q: "Sie möchten am Samstagabend tanzen gehen.",
            text: "<b>a</b> Tanzschule Weber · Tanzkurse für Anfänger · Mo–Fr 18–21 Uhr<br><b>b</b> Club Mondschein · Party jeden Freitag und Samstag ab 22 Uhr",
            o: ["Tanzschule Weber", "Club Mondschein"], a: 1 },
          { q: "Sie suchen eine Wohnung mit Balkon.",
            text: "<b>a</b> 2-Zimmer-Wohnung, Küche, Bad, Balkon, 3. Stock, 650 € warm<br><b>b</b> WG-Zimmer, 15 m², ohne Balkon, nur für Studenten, 320 €",
            o: ["2-Zimmer-Wohnung", "WG-Zimmer"], a: 0 },
          { q: "Ihr Fahrrad ist kaputt.",
            text: "<b>a</b> www.radreisen.de · Fahrradtouren an der Donau, 5 Tage, mit Hotel<br><b>b</b> www.radwerk.de · Wir reparieren Ihr Fahrrad – schnell und günstig",
            o: ["radreisen.de", "radwerk.de"], a: 1 },
          { q: "Sie möchten am Wochenende mit Ihren Kindern Tiere sehen.",
            text: "<b>a</b> Tierpark Sonnenhof · täglich 9–18 Uhr · Kinder 4 €, Erwachsene 9 €<br><b>b</b> Tierarztpraxis Dr. Kühn · Sprechstunde Mo–Fr 8–12 Uhr",
            o: ["Tierpark Sonnenhof", "Tierarztpraxis Dr. Kühn"], a: 0 },
          { q: "Sie sind in Köln und möchten am Vormittag in Berlin sein.",
            text: "<b>a</b> www.bahn.de · ab Berlin 06:10 Uhr → an Köln 10:50 Uhr<br><b>b</b> www.bahn.de · ab Köln 05:43 Uhr → an Berlin 10:21 Uhr",
            o: ["Verbindung a", "Verbindung b"], a: 1, e: "a fährt in die falsche Richtung (von Berlin nach Köln)." }
        ] },
      { title: "Teil 3 · Schilder und Zettel", type: "rf", start: 11,
        instr: "Lesen Sie die Texte und die Aufgaben 11 bis 15. Kreuzen Sie an: Richtig oder Falsch.",
        items: [
          { text: "<div class='sign'>An der Apotheke<br>Notdienst heute: Stern-Apotheke, Bahnhofstraße 5, von 0 bis 24 Uhr geöffnet</div>", q: "Heute Abend können Sie in der Stern-Apotheke Medikamente kaufen.", a: true },
          { text: "<div class='sign'>Im Kaufhaus<br>Heute alle Schuhe 20 % billiger! Nur im 2. Stock.</div>", q: "Die Schuhe im Erdgeschoss sind heute billiger.", a: false },
          { text: "<div class='sign'>Am Kindergarten<br>Liebe Eltern, am Freitag schließen wir schon um 12 Uhr. Bitte holen Sie Ihre Kinder pünktlich ab.</div>", q: "Am Freitagnachmittag ist der Kindergarten geöffnet.", a: false },
          { text: "<div class='sign'>Im Schwimmbad<br>Bitte vor dem Schwimmen duschen!</div>", q: "Sie müssen duschen, bevor Sie ins Wasser gehen.", a: true },
          { text: "<div class='sign'>An der Sprachschule<br>Neuer Kurs A1 · Beginn: 3. März · Anmeldung im Büro, Zimmer 12</div>", q: "Für den Kurs melden Sie sich im Internet an.", a: false, e: "Anmeldung im Büro, Zimmer 12." }
        ] }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 20,
    intro: "Teil 1: fill in a form with information from a text. Teil 2: write a short formal letter (about 30 words).",
    parts: [
      { title: "Teil 1 · Formular", type: "form",
        instr: "Ihr Freund Paolo Rossi möchte einen Ausweis für die Stadtbibliothek. In dem Formular fehlen fünf Informationen. Helfen Sie Ihrem Freund und schreiben Sie die fünf fehlenden Informationen in das Formular.",
        text: "<p>Paolo Rossi ist 34 Jahre alt und kommt aus Italien. Er wohnt seit Januar in Hamburg, in der Hafenstraße 7, 20359 Hamburg. Er ist Koch von Beruf. In der Bibliothek möchte er vor allem Bücher auf Deutsch lesen. Er bezahlt den Ausweis bar.</p><div class='sign'>Stadtbibliothek Hamburg · Anmeldung<br>Name, Vorname: Rossi, Paolo · Wohnort: 20359 Hamburg</div>",
        fields: [
          { label: "Alter", a: ["34", "34 Jahre"] },
          { label: "Staatsangehörigkeit", a: ["italienisch", "Italien", "Italiener"] },
          { label: "Straße, Hausnummer", a: ["Hafenstraße 7", "Hafenstr. 7", "Hafenstr 7"] },
          { label: "Beruf", a: ["Koch"] },
          { label: "Zahlungsweise (bar / Überweisung)", a: ["bar", "in bar"] }
        ] },
      { title: "Teil 2 · Ein kurzer Brief (formell)", type: "write", words: "30", greeting: true, formal: true,
        task: "Sie möchten im Sommer einen Deutschkurs an der Sprachschule „Lingua“ in Leipzig machen. Schreiben Sie an die Sprachschule:",
        points: ["Warum schreiben Sie?", "Fragen Sie nach dem Preis.", "Bitten Sie um Informationen über Zimmer (Wohnen)."],
        model: "Sehr geehrte Damen und Herren,\nich möchte im Juli einen Deutschkurs A1 in Ihrer Sprachschule machen. Wie viel kostet der Kurs? Bitte schicken Sie mir auch Informationen über Zimmer in Leipzig, denn ich brauche ein Zimmer für vier Wochen.\nMit freundlichen Grüßen\nMaria López" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "In the real exam you speak in a small group. Here you practise alone: prepare, speak, record yourself, then compare with the model.",
    parts: [
      { title: "Teil 1 · Sich vorstellen", type: "speak", prep: 1, talk: 1,
        task: "Stellen Sie sich vor. Sprechen Sie über diese Punkte. Danach buchstabieren Sie etwas und sagen eine Nummer.",
        points: ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
        phrases: ["Mein Name ist …", "Ich bin … Jahre alt.", "Ich komme aus …", "Ich lebe in …", "Ich spreche …", "Ich arbeite als … / Ich bin Student(in).", "Meine Hobbys sind … und …"],
        examiner: [{ who: "F", t: "Sie wohnen in der Lindenstraße. Können Sie das bitte buchstabieren?" }, { who: "F", t: "Und wie ist Ihre Hausnummer und Ihre Postleitzahl?" }],
        model: "Mein Name ist Amina Haddad. Ich bin 26 Jahre alt. Ich komme aus Marokko und lebe jetzt in Stuttgart. Ich spreche Arabisch, Französisch und ein bisschen Deutsch. Ich bin Studentin, ich studiere Informatik. Meine Hobbys sind Lesen und Schwimmen.\nL-I-N-D-E-N-S-T-R-A-ß-E. Meine Hausnummer ist 14, die Postleitzahl ist 70173." },
      { title: "Teil 2 · Um Informationen bitten und Informationen geben", type: "speak", prep: 1, talk: 2,
        task: "Es gibt <b>zwei Themen</b>. Zu jedem Thema ziehen Sie eine Karte mit einem Wort. Stellen Sie mit dem Wort eine Frage an Ihren Partner / Ihre Partnerin. Er / Sie antwortet. Dann fragt er / sie Sie.<br><b>Thema 1: Einkaufen</b> · <b>Thema 2: Wohnen</b>",
        points: ["Thema 1: Supermarkt", "Thema 1: Kleidung", "Thema 1: Geschenk", "Thema 1: Markt", "Thema 2: Zimmer", "Thema 2: Balkon", "Thema 2: Nachbarn", "Thema 2: Miete"],
        phrases: ["Wo kaufst du ein?", "Kaufst du gern Kleidung?", "Was schenkst du deiner Mutter zum Geburtstag?", "Gehst du gern auf den Markt?", "Wie viele Zimmer hat deine Wohnung?", "Hast du einen Balkon?", "Kennst du deine Nachbarn?", "Ist deine Miete teuer?"],
        model: "Thema 1: Einkaufen\nWo kaufst du ein? – Ich kaufe meistens im Supermarkt neben meiner Wohnung ein.\nKaufst du gern Kleidung? – Nein, nicht so gern. Ich kaufe Kleidung oft im Internet.\nWas schenkst du deiner Mutter zum Geburtstag? – Ich schenke ihr Blumen und ein Buch.\nGehst du gern auf den Markt? – Ja, am Samstag kaufe ich dort Obst und Gemüse.\nThema 2: Wohnen\nWie viele Zimmer hat deine Wohnung? – Meine Wohnung hat zwei Zimmer, eine Küche und ein Bad.\nHast du einen Balkon? – Ja, aber er ist sehr klein.\nKennst du deine Nachbarn? – Ja, meine Nachbarin ist sehr nett.\nIst deine Miete teuer? – Ja, ich bezahle 700 Euro im Monat." },
      { title: "Teil 3 · Bitten formulieren und darauf reagieren", type: "speak", prep: 1, talk: 2,
        task: "Sie sehen Bildkarten. Formulieren Sie zu jeder Karte eine Bitte. Ihr Partner / Ihre Partnerin reagiert. Zum Beispiel: Karte mit einem Stift → <i>Können Sie mir bitte Ihren Kuli geben? – Ja, gern. Hier, bitte.</i>",
        points: ["📞 Telefon", "🚪 Tür", "📖 Buch", "🎵 Musik", "🍞 Brot", "🚲 Fahrrad"],
        phrases: ["Darf ich bitte kurz Ihr Telefon benutzen?", "Machen Sie bitte die Tür zu.", "Kannst du mir bitte das Buch geben?", "Mach bitte die Musik leiser!", "Ich möchte bitte ein Brot.", "Kann ich bitte dein Fahrrad haben?", "Ja, gern. / Natürlich. / Kein Problem. / Tut mir leid, das geht nicht."],
        model: "Darf ich bitte kurz Ihr Telefon benutzen? – Ja, natürlich. Hier, bitte.\nMachen Sie bitte die Tür zu. Es ist kalt. – Ja, gern.\nKannst du mir bitte das Buch geben? – Hier ist es.\nMach bitte die Musik leiser! Ich lerne. – Oh, Entschuldigung!\nIch möchte bitte ein Brot. – Gern. Das macht 3 Euro 20.\nKann ich morgen dein Fahrrad haben? – Tut mir leid, morgen brauche ich es selbst." }
    ]
  }
  }
};
