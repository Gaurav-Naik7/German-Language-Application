/* =========================================================
   Mock exam A2 – set 3. Original tasks in the same structure as
   sets 1 and 2 (Lesen 4×5, Hören 4×5, Schreiben SMS + e-mail,
   Sprechen 3 parts). Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS['A2-3'] = {
  level: "A2", set: 3,
  title: "Übungstest A2 · Satz 3",
  pass: 60,
  intro: "A third complete A2 exam: Lesen (30 min), Hören (~30 min), Schreiben (30 min), Sprechen (~15 min, with a partner). Topics: a repair café, a department store, a language course abroad, services, transport, work.",
  tips: [
    "<b>Lesen Teil 1:</b> the questions follow the order of the article. If you cannot find an answer, go on and come back later.",
    "<b>Lesen Teil 4:</b> read each person carefully: <i>ohne Auto</i>, <i>günstig</i>, <i>am Abend</i> are small details that decide the answer.",
    "<b>Hören Teil 2:</b> plans are often changed in the conversation (<i>Ach, das kann ich auch am Samstag machen</i>). Note the final plan for each day.",
    "<b>Schreiben Teil 2:</b> formal e-mail: <i>Sehr geehrte Damen und Herren</i>, <i>Sie</i>, and <i>Mit freundlichen Grüßen</i>. Write something about all three points."
  ],
  modules: {
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 30,
    intro: "Four parts: a newspaper article, a store guide, an e-mail, and matching ads to people.",
    parts: [
      { title: "Teil 1 · Zeitungsartikel", type: "mc",
        instr: "Sie lesen in einer Zeitung diesen Text. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung a, b oder c.",
        text: `<h4>Reparieren statt wegwerfen</h4><p>Jeden ersten Samstag im Monat ist im Gemeindehaus von Kassel-Wehlheiden viel los. Dann kommen Menschen mit kaputten Toastern, Lampen, Fahrrädern und Hosen. Seit vier Jahren gibt es hier ein Repair-Café. Zwölf Freiwillige helfen den Besuchern, ihre Sachen selbst zu reparieren. „Wir reparieren nicht für die Leute, sondern mit ihnen“, sagt der Organisator Werner Pohl (67). Er war früher Elektriker.</p><p>Die Hilfe kostet nichts. Wer möchte, kann aber etwas Geld in eine Kasse legen. Davon kauft das Team Werkzeug und Ersatzteile. Außerdem gibt es Kaffee und Kuchen, den Nachbarinnen backen.</p><p>Nicht alles kann man reparieren. „Bei Handys ist es oft schwierig, weil wir keine Ersatzteile bekommen“, erklärt Pohl. Trotzdem funktionieren am Ende etwa sieben von zehn Sachen wieder. Viele Besucher kommen auch, weil sie Leute treffen und etwas lernen möchten. Die Studentin Hanna (19) zum Beispiel hat hier gelernt, wie man eine Nähmaschine benutzt. Jetzt hilft sie selbst mit.</p>`,
        items: [
          { q: "Das Repair-Café ist …", o: ["jeden Samstag geöffnet.", "einmal im Monat geöffnet.", "seit einem Jahr geöffnet."], a: 1 },
          { q: "Die Freiwilligen …", o: ["reparieren die Sachen zusammen mit den Besuchern.", "verkaufen reparierte Sachen.", "sind alle Elektriker."], a: 0 },
          { q: "Die Besucher …", o: ["müssen für die Hilfe bezahlen.", "können Geld geben, wenn sie möchten.", "bekommen Werkzeug geschenkt."], a: 1 },
          { q: "Bei Handys …", o: ["gibt es oft keine Ersatzteile.", "ist die Reparatur immer einfach.", "hilft Hanna."], a: 0 },
          { q: "Hanna …", o: ["hat im Repair-Café etwas gelernt und hilft jetzt mit.", "organisiert das Repair-Café.", "backt Kuchen für das Café."], a: 0 }
        ] },
      { title: "Teil 2 · Informationstafel", type: "mc", start: 6,
        instr: "Sie sind im Kaufhaus. Lesen Sie die Aufgaben 6 bis 10 und den Wegweiser. In welchen Stock gehen Sie? Wählen Sie die richtige Lösung a, b oder c.",
        text: `<div class="sign" style="text-align:left"><b>Kaufhaus Brenner – Wegweiser</b><br>
          <b>4. Stock</b>: Restaurant mit Dachterrasse · Kundenservice · Geschenkverpackung<br>
          <b>3. Stock</b>: Elektronik · Handys · Computer · Fotoservice<br>
          <b>2. Stock</b>: Herrenmode · Sportbekleidung · Sportschuhe · Fahrräder<br>
          <b>1. Stock</b>: Damenmode · Kinderkleidung · Spielwaren<br>
          <b>Erdgeschoss</b>: Kosmetik · Schmuck · Uhren · Taschen · Zeitschriften<br>
          <b>Untergeschoss</b>: Lebensmittel · Haushaltswaren · Bäckerei</div>`,
        items: [
          { q: "Sie möchten Ihrer Tochter (6) ein Spiel kaufen.", o: ["1. Stock", "Erdgeschoss", "anderer Stock"], a: 0 },
          { q: "Sie brauchen neue Laufschuhe.", o: ["1. Stock", "3. Stock", "anderer Stock"], a: 2, e: "Sportschuhe: 2. Stock." },
          { q: "Sie möchten Fotos ausdrucken lassen.", o: ["3. Stock", "4. Stock", "anderer Stock"], a: 0, e: "Fotoservice: 3. Stock." },
          { q: "Sie möchten Brot und Milch kaufen.", o: ["Erdgeschoss", "4. Stock", "anderer Stock"], a: 2, e: "Lebensmittel und Bäckerei: Untergeschoss." },
          { q: "Sie möchten nach dem Einkaufen etwas essen.", o: ["2. Stock", "4. Stock", "anderer Stock"], a: 1 }
        ] },
      { title: "Teil 3 · E-Mail", type: "mc", start: 11,
        instr: "Sie lesen eine E-Mail. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung a, b oder c.",
        text: `<div class="letter"><p>Liebe Ayşe,</p><p>endlich habe ich Zeit, dir zu schreiben! Seit drei Wochen bin ich jetzt in Freiburg und mache einen Sprachkurs an der Universität. Der Kurs ist sehr intensiv: Wir haben jeden Tag von neun bis halb eins Unterricht, und am Nachmittag gibt es Ausflüge oder Workshops. In meiner Klasse sind vierzehn Leute aus elf Ländern, die meisten sind Studenten.</p><p>Ich wohne bei einer Gastfamilie, Familie Wolf. Sie haben zwei Kinder, Lukas (8) und Marie (11). Mit Marie spiele ich oft Karten, und so lerne ich viele Wörter, die nicht im Kursbuch stehen! Das Essen ist sehr gut, aber am Anfang war es ein Problem für mich, dass Familie Wolf schon um halb sieben zu Abend isst.</p><p>Am Wochenende war ich mit zwei Freundinnen aus dem Kurs im Schwarzwald. Wir sind zum Titisee gefahren und um den See gewandert. Leider hat es den ganzen Tag geregnet.</p><p>Der Kurs dauert noch einen Monat. Danach möchte ich eine Woche durch die Schweiz reisen. Hast du Lust mitzukommen?</p><p>Viele Grüße<br>Elena</p></div>`,
        items: [
          { q: "Elena …", o: ["macht einen Sprachkurs in Freiburg.", "studiert in Freiburg.", "arbeitet an der Universität."], a: 0 },
          { q: "Am Nachmittag …", o: ["hat Elena immer frei.", "gibt es Ausflüge oder Workshops.", "hat Elena Unterricht."], a: 1 },
          { q: "Von Marie lernt Elena …", o: ["Karten spielen.", "Wörter, die nicht im Kursbuch stehen.", "kochen."], a: 1 },
          { q: "Am Anfang fand Elena schwierig, dass …", o: ["die Familie früh zu Abend isst.", "das Essen nicht gut war.", "die Kinder laut sind."], a: 0 },
          { q: "Am Wochenende …", o: ["war das Wetter schlecht.", "ist Elena in die Schweiz gefahren.", "hat Elena allein eine Wanderung gemacht."], a: 0 }
        ] },
      { title: "Teil 4 · Anzeigen", type: "match", none: true, start: 16,
        instr: "Fünf Personen suchen Hilfe oder einen Kurs. Lesen Sie die Aufgaben 16 bis 20 und die Anzeigen a bis f. Welche Anzeige passt zu welcher Person? Für eine Aufgabe gibt es keine Lösung: markieren Sie dann x.",
        options: [
          "<b>Nachhilfe Mathe & Physik</b> – Studentin hilft Schülerinnen und Schülern der Klassen 5–10. 15 € pro Stunde, auch online.",
          "<b>Umzugshilfe Schnell</b> – Zwei starke Männer und ein Transporter. Auch am Wochenende. Kostenloses Angebot unter 0711 23 45 67.",
          "<b>Babysitter-Service</b> – Erfahrene Babysitter für Abende und Wochenenden. Alle mit Erste-Hilfe-Kurs.",
          "<b>Computerkurs 60 plus</b> – E-Mails schreiben, im Internet suchen, Fotos verschicken. Kleine Gruppen, viel Geduld. Dienstags 10 Uhr.",
          "<b>Gartenservice Grün</b> – Wir mähen Ihren Rasen und schneiden Ihre Hecke. Regelmäßig oder einmalig.",
          "<b>Fahrradwerkstatt im Jugendzentrum</b> – Bring dein Fahrrad und repariere es mit unserer Hilfe selbst. Mittwochs 16–19 Uhr, kostenlos."
        ],
        items: [
          { q: "Herr Becker (68) möchte lernen, wie er seinem Enkel Fotos schicken kann.", a: "d" },
          { q: "Familie Yıldız zieht nächsten Samstag um und hat kein Auto.", a: "b" },
          { q: "Paul (14) hat schlechte Noten in Mathematik.", a: "a" },
          { q: "Frau Morris möchte am Freitagabend ins Theater gehen. Ihre Kinder sind drei und fünf Jahre alt.", a: "c" },
          { q: "Jana sucht einen günstigen Kurs, um Gitarre zu lernen.", a: "x", e: "Es gibt keinen Gitarrenkurs." }
        ] }
    ]
  },
  /* ---------------------------------------------------------- HÖREN */
  hoeren: {
    title: "Hören", time: 30,
    intro: "Four parts. Teil 1 and 4: you hear each text twice. Teil 2 and 3: once.",
    parts: [
      { title: "Teil 1 · Ansagen und Nachrichten", type: "mc", plays: 2,
        instr: "Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung a, b oder c.",
        items: [
          { q: "Welche Linie fährt heute zum Stadion?", o: ["Linie 3", "Linie 6", "Linie 8"], a: 2,
            audio: [{ who: "N", t: "Liebe Fahrgäste, wegen des Fußballspiels fahren heute Abend zusätzliche Busse zum Stadion. Bitte nehmen Sie nicht die Linie drei, sie fährt heute nur bis zum Hauptbahnhof. Zum Stadion fährt die Linie acht, alle zehn Minuten." }],
            e: "Die Linie 3 fährt heute nur bis zum Hauptbahnhof." },
          { q: "Was soll Herr Fischer mitbringen?", o: ["seinen alten Ausweis", "ein Foto", "seine Versichertenkarte"], a: 0,
            audio: [{ who: "F", t: "Guten Tag, Herr Fischer, hier ist das Bürgerbüro. Ihr neuer Reisepass ist fertig. Sie können ihn ab Montag abholen. Bitte bringen Sie Ihren alten Ausweis mit. Ein Foto brauchen wir nicht mehr." }] },
          { q: "Wie wird das Wetter am Wochenende?", o: ["warm und sonnig", "kühl und regnerisch", "windig, aber trocken"], a: 1,
            audio: [{ who: "N", t: "Und nun das Wetter. Heute ist es noch einmal sonnig und warm, bis zu zweiundzwanzig Grad. Am Wochenende wird es kühler: Am Samstag und am Sonntag gibt es viel Regen, und die Temperaturen liegen nur bei zehn Grad." }] },
          { q: "Wohin soll Marie kommen?", o: ["zum Eingang vom Zoo", "zur Kasse", "zum Café"], a: 2,
            audio: [{ who: "F", t: "Hallo Marie, hier ist Sabine. Wir sind schon im Zoo, bei den Elefanten. An der Kasse war es so voll! Komm bitte nicht zum Eingang, sondern direkt zum Café neben den Elefanten. Da warten wir auf dich." }] },
          { q: "Was gibt es heute im Möbelhaus?", o: ["ein kostenloses Frühstück", "20 Prozent Rabatt auf Sofas", "eine kostenlose Lieferung"], a: 0,
            audio: [{ who: "N", t: "Willkommen im Möbelhaus Wohnwelt! Nur heute: Bis elf Uhr bekommen alle Kundinnen und Kunden ein kostenloses Frühstück in unserem Restaurant. Und ab Montag gibt es zwanzig Prozent Rabatt auf alle Sofas." }],
            e: "Den Rabatt auf Sofas gibt es erst ab Montag." }
        ] },
      { title: "Teil 2 · Ein Gespräch", type: "match", plays: 1, start: 6,
        instr: "Sie hören ein Gespräch. Sie hören den Text einmal. Was macht Jakob in der nächsten Woche? Wählen Sie für die Aufgaben 6 bis 10 ein passendes Bild aus a bis i. Wählen Sie jeden Buchstaben nur einmal.",
        options: ["🏊 Schwimmbad", "🦷 Zahnarzt", "🎂 Geburtstag", "🎬 Kino", "🛒 Einkaufen", "📚 Bibliothek", "⚽ Fußball", "🍝 Kochen", "🚗 Werkstatt"],
        audio: [
          { who: "F", t: "Jakob, hast du nächste Woche mal einen Abend Zeit? Ich möchte so gern mit dir ins Kino gehen." },
          { who: "M", t: "Hm, lass mal sehen. Am Montag gehe ich zum Zahnarzt, der Termin ist um fünf. Danach habe ich bestimmt keine Lust auf Kino." },
          { who: "F", t: "Verstehe. Und am Dienstag?" },
          { who: "M", t: "Am Dienstag spiele ich Fußball, wie immer." },
          { who: "F", t: "Und am Mittwoch?" },
          { who: "M", t: "Am Mittwoch muss ich mein Auto in die Werkstatt bringen und danach mit dem Bus nach Hause fahren. Das dauert. Am Donnerstag koche ich für meine Nachbarn, sie haben mir beim Umzug geholfen." },
          { who: "F", t: "Und am Freitag? Ich kann nur Freitag, am Donnerstag hat meine Schwester Geburtstag." },
          { who: "M", t: "Am Freitag wollte ich eigentlich schwimmen gehen … Ach, das kann ich auch am Samstag machen. Gut, am Freitag gehen wir ins Kino!" }
        ],
        items: [
          { q: "Montag", a: "b" },
          { q: "Dienstag", a: "g" },
          { q: "Mittwoch", a: "i" },
          { q: "Donnerstag", a: "h" },
          { q: "Freitag", a: "d" }
        ],
        e: "Schwimmen verschiebt Jakob auf Samstag. Den Geburtstag feiert die Schwester der Frau." },
      { title: "Teil 3 · Kurze Gespräche", type: "mc", plays: 1, start: 11,
        instr: "Sie hören fünf kurze Gespräche. Sie hören jeden Text einmal. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung a, b oder c.",
        items: [
          { q: "Wo ist die Apotheke?", o: ["neben der Post", "gegenüber vom Bahnhof", "an der Kreuzung"], a: 0,
            audio: [{ who: "F", t: "Entschuldigung, gibt es hier in der Nähe eine Apotheke?" }, { who: "M", t: "Ja, gehen Sie hier geradeaus bis zur Kreuzung. Dann sehen Sie links die Post. Die Apotheke ist direkt daneben." }, { who: "F", t: "Also neben der Post. Vielen Dank!" }] },
          { q: "Was kauft der Mann?", o: ["einen Pullover", "eine Jacke", "ein Hemd"], a: 0,
            audio: [{ who: "M", t: "Ich suche eine warme Jacke für den Winter." }, { who: "F", t: "Die Winterjacken sind leider fast alle verkauft. Aber wir haben schöne warme Pullover." }, { who: "M", t: "Hm, meine alte Jacke ist eigentlich noch gut. Dann nehme ich den blauen Pullover." }] },
          { q: "Wann treffen sich die beiden morgen?", o: ["um 14 Uhr", "um 15 Uhr", "um 16 Uhr"], a: 1,
            audio: [{ who: "F", t: "Wann treffen wir uns morgen? Um zwei?" }, { who: "M", t: "Um zwei habe ich noch einen Termin. Geht es um vier?" }, { who: "F", t: "Um vier muss ich meine Tochter abholen. Wie wäre es um drei?" }, { who: "M", t: "Gut, dann um drei." }] },
          { q: "Was ist das Problem?", o: ["Die Heizung ist kaputt.", "Es gibt kein warmes Wasser.", "Das Fenster ist kaputt."], a: 0,
            audio: [{ who: "F", t: "Hausmeisterin Kraus, guten Tag." }, { who: "M", t: "Guten Tag, hier ist Okoro aus dem zweiten Stock. In meiner Wohnung ist es so kalt. Die Heizung funktioniert seit gestern nicht. Warmes Wasser habe ich zum Glück." }, { who: "F", t: "Oh, das tut mir leid. Ich komme heute Nachmittag vorbei." }] },
          { q: "Wie fährt die Frau normalerweise zur Arbeit?", o: ["mit dem Auto", "mit dem Fahrrad", "mit der Straßenbahn"], a: 1,
            audio: [{ who: "M", t: "Fährst du immer noch mit dem Auto zur Arbeit?" }, { who: "F", t: "Nein, seit dem Sommer fahre ich mit dem Fahrrad. Nur wenn es regnet, nehme ich die Straßenbahn." }] }
        ] },
      { title: "Teil 4 · Interview", type: "yn", plays: 2, start: 16,
        instr: "Sie hören ein Interview. Sie hören den Text zweimal. Wählen Sie für die Aufgaben 16 bis 20 Ja oder Nein. Lesen Sie jetzt die Aufgaben.",
        audio: [
          { who: "M", t: "Heute bei uns im Studio: Leonie Hartwig. Frau Hartwig, Sie sind vierundzwanzig und fahren seit einem Jahr Bus in Freiburg. Wollten Sie das schon immer machen?" },
          { who: "F", t: "Nein, gar nicht. Ich habe zuerst eine Ausbildung als Friseurin gemacht. Aber ich bin immer gern Auto gefahren, und mein Onkel ist auch Busfahrer. Er hat gesagt: Probier das doch mal!" },
          { who: "M", t: "Wie lange hat die Ausbildung gedauert?" },
          { who: "F", t: "Ungefähr sechs Monate. Die Firma hat den Führerschein für den Bus bezahlt. Das war super, denn er ist ziemlich teuer." },
          { who: "M", t: "Was gefällt Ihnen an Ihrer Arbeit?" },
          { who: "F", t: "Der Kontakt mit den Menschen. Viele Fahrgäste kenne ich schon. Eine alte Dame bringt mir jeden Freitag einen Apfel mit!" },
          { who: "M", t: "Und was ist schwierig?" },
          { who: "F", t: "Die Arbeitszeiten. Manchmal fange ich schon um halb fünf am Morgen an. Und im Winter, wenn es schneit, ist der Verkehr oft sehr stressig." },
          { who: "M", t: "Was möchten Sie in Zukunft machen?" },
          { who: "F", t: "Ich bleibe bestimmt Busfahrerin. Aber später möchte ich auch neue Kolleginnen und Kollegen ausbilden." }
        ],
        items: [
          { q: "Leonie wollte schon immer Busfahrerin werden.", a: false, e: "Sie hat zuerst eine Ausbildung als Friseurin gemacht." },
          { q: "Die Firma hat den Busführerschein bezahlt.", a: true },
          { q: "Leonie kennt viele Fahrgäste.", a: true },
          { q: "Leonie beginnt ihre Arbeit nie vor acht Uhr.", a: false, e: "Manchmal fängt sie um halb fünf an." },
          { q: "Leonie möchte später einen anderen Beruf lernen.", a: false, e: "Sie bleibt Busfahrerin und möchte neue Kollegen ausbilden." }
        ] }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 30,
    intro: "Two short texts: an informal SMS (20–30 words) and a formal e-mail (30–40 words).",
    parts: [
      { title: "Teil 1 · SMS an einen Freund", type: "write", words: "20–30", informal: true,
        task: "Sie sind mit Ihrem Freund Max um 18 Uhr vor dem Kino verabredet. Ihr Bus steht im Stau. Schreiben Sie Max eine SMS. Schreiben Sie zu allen drei Punkten.",
        points: ["Entschuldigen Sie sich.", "Schreiben Sie, warum Sie zu spät kommen.", "Machen Sie einen Vorschlag."],
        model: "Hallo Max, es tut mir leid, ich komme zu spät! Mein Bus steht im Stau, ich bin erst um Viertel nach sechs da. Geh doch schon rein und kauf die Karten. Bis gleich! Leyla" },
      { title: "Teil 2 · E-Mail an ein Fitnessstudio", type: "write", words: "30–40", greeting: true, formal: true,
        task: "Sie sind Mitglied im Fitnessstudio „FitPlus“. Sie ziehen bald in eine andere Stadt. Schreiben Sie eine E-Mail an das Fitnessstudio. Schreiben Sie zu allen drei Punkten.",
        points: ["Erklären Sie Ihre Situation.", "Fragen Sie, ob Sie den Vertrag früher beenden können.", "Bitten Sie um eine schriftliche Bestätigung."],
        model: "Sehr geehrte Damen und Herren,\nich bin seit Januar Mitglied bei FitPlus. Nächsten Monat ziehe ich nach Hamburg, weil ich dort eine neue Stelle habe. Kann ich meinen Vertrag früher beenden? Bitte schicken Sie mir eine schriftliche Bestätigung.\nMit freundlichen Grüßen\nLeyla Aksoy" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "You practise both roles: prepare, speak, record and compare.",
    parts: [
      { title: "Teil 1 · Fragen zur Person", type: "speak", prep: 1, talk: 2,
        task: "Sie bekommen vier Karten <b>„Fragen zur Person“</b> und stellen mit diesen Karten vier Fragen. Ihr Partner / Ihre Partnerin antwortet. Dann stellt Ihr Partner / Ihre Partnerin vier Fragen und Sie antworten.",
        points: ["Geburtstag?", "Wohnung?", "Lieblingsessen?", "Wochenende?"],
        phrases: ["Wann hast du Geburtstag? Wie feierst du?", "Wo wohnst du? Wie ist deine Wohnung?", "Was ist dein Lieblingsessen?", "Was hast du letztes Wochenende gemacht?", "Am liebsten esse ich …", "Letztes Wochenende habe ich …"],
        examiner: [{ who: "M", t: "Wann hast du Geburtstag?" }, { who: "M", t: "Wie ist deine Wohnung?" }, { who: "M", t: "Was ist dein Lieblingsessen?" }, { who: "M", t: "Was hast du letztes Wochenende gemacht?" }],
        model: "Wann hast du Geburtstag? – Im Oktober, am zwölften. Ich feiere meistens mit Freunden in einem Restaurant.\nWie ist deine Wohnung? – Sie ist klein, nur zwei Zimmer, aber sie hat einen schönen Balkon.\nWas ist dein Lieblingsessen? – Mein Lieblingsessen ist Biryani. Meine Mutter kocht es am besten.\nWas hast du letztes Wochenende gemacht? – Am Samstag habe ich meine Wohnung geputzt, und am Sonntag bin ich mit Freunden an den See gefahren." },
      { title: "Teil 2 · Über sich sprechen", type: "speak", prep: 1, talk: 2,
        task: "Sie bekommen eine Karte und erzählen etwas über Ihr Leben. Thema: <b>Was machen Sie in Ihrer Freizeit?</b> Die Wörter auf der Karte helfen Ihnen.",
        points: ["Hobbys?", "Mit wem?", "Wie oft?", "Was möchten Sie gern lernen?"],
        phrases: ["In meiner Freizeit … ich gern …", "Am Wochenende …", "Meistens mit …", "Ein- oder zweimal pro Woche …", "Ich möchte gern … lernen, weil …"],
        model: "In meiner Freizeit mache ich gern Sport. Ich gehe zweimal pro Woche ins Fitnessstudio, meistens mit meiner Kollegin Sara. Am Wochenende fahre ich oft mit dem Fahrrad an den Fluss. Außerdem lese ich gern, vor allem Krimis. Abends sehe ich manchmal Serien, aber nicht so oft. Ich möchte gern tanzen lernen, weil meine Schwester im Sommer heiratet und ich auf der Hochzeit nicht nur zusehen möchte." },
      { title: "Teil 3 · Gemeinsam etwas planen", type: "speak", prep: 1, talk: 3,
        task: "Ihr Deutschkurs macht am Sonntag ein Sommerfest. Sie möchten am Samstag zusammen mit Ihrem Partner / Ihrer Partnerin einen Kuchen backen. Finden Sie einen Termin. Das Backen dauert etwa zwei Stunden. Hier ist Ihr Kalender (Samstag). Ihr Partner hat einen anderen Kalender – hören Sie ihm zu.",
        points: ["8:00 – 9:00 Joggen", "9:30 – 12:00 Arbeit im Café", "12:00 – 15:00 frei", "15:30 Fußballspiel von meinem Sohn", "17:00 – 19:00 frei", "ab 19:30 Kino mit Lisa"],
        phrases: ["Wann hast du am Samstag Zeit?", "Am Vormittag geht es bei mir leider nicht, da …", "Wie wäre es mit … Uhr?", "Da kann ich nicht, ich muss …", "Das passt mir gut.", "Wer kauft die Zutaten?", "Bei wem backen wir, bei dir oder bei mir?"],
        examiner: [{ who: "M", t: "Hallo! Wann wollen wir am Samstag backen? Am Vormittag gehe ich einkaufen und um zwölf essen wir bei meinen Eltern. Bis halb drei bin ich dort. Am Abend habe ich frei." }],
        model: "– Wann hast du am Samstag Zeit?\n– Am Vormittag gehe ich einkaufen, und bis halb drei bin ich bei meinen Eltern. Am Abend habe ich frei.\n– Am Mittag hätte ich Zeit, aber da bist du ja bei deinen Eltern. Um halb vier spielt mein Sohn Fußball.\n– Und um fünf? Bist du dann wieder zu Hause?\n– Ja, von fünf bis sieben habe ich Zeit. Danach gehe ich ins Kino.\n– Super, das passt. Zwei Stunden reichen.\n– Kaufst du die Zutaten? Du gehst ja am Vormittag sowieso einkaufen.\n– Klar, mache ich. Backen wir bei dir?\n– Ja, gern. Ich habe einen großen Ofen." }
    ]
  }
  }
};
