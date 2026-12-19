/* =========================================================
   Mock exam A2 – original tasks modelled on the structure of
   the Goethe-Zertifikat A2. Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS.A2 = {
  level: "A2", set: 1,
  title: "Übungstest A2 · Modellsatz 1",
  pass: 60,
  intro: "Four modules like the real A2 exam: Lesen (30 min), Hören (~30 min), Schreiben (30 min), Sprechen (~15 min, with a partner). Topics: work, free time, health, travel, living, media.",
  tips: [
    "<b>Lesen Teil 4:</b> read the 5 situations first and underline the key words (Wer? Was? Wann? Wie viel?). One person has <b>no</b> matching ad.",
    "<b>Hören:</b> distractors are common: the first time/price mentioned is often <i>not</i> the right one. Listen for <i>aber, doch, nein, sondern</i>.",
    "<b>Schreiben:</b> SMS to a friend = <i>du</i>; e-mail to a teacher, boss or company = <i>Sie</i>. Answer every point with at least one sentence.",
    "<b>Sprechen Teil 3:</b> make suggestions, react to your partner's ideas, and agree on a result at the end."
  ],
  modules: {
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 30,
    intro: "Four parts: a newspaper article, an information board, an e-mail, and matching ads to people.",
    parts: [
      { title: "Teil 1 · Zeitungsartikel", type: "mc",
        instr: "Lesen Sie den Text aus der Zeitung. Wählen Sie für die Aufgaben 1–5 die richtige Lösung a, b oder c.",
        text: `<h4>Ein Café, in dem Senioren backen</h4><p>Seit einem Jahr gibt es in Freiburg ein besonderes Café: Im „Café Großmutter“ backen nicht Konditoren, sondern Rentnerinnen und Rentner. Die Idee hatte die 34-jährige Sozialarbeiterin Nina Brandt. „Viele ältere Menschen sind allein und langweilen sich. Gleichzeitig haben sie tolle Rezepte, die niemand mehr kennt“, erzählt sie.</p><p>Heute arbeiten zwölf Seniorinnen und drei Senioren im Café. Jeden Tag backen zwei von ihnen Kuchen nach ihren eigenen Rezepten. Sie bekommen dafür kein Gehalt, aber einen kleinen Betrag für die Fahrtkosten. Der älteste Bäcker ist der 87-jährige Heinrich Vogt. Seine Apfeltorte ist inzwischen in der ganzen Stadt bekannt.</p><p>Das Café ist von Dienstag bis Sonntag geöffnet. Am Montag ist Ruhetag, dann treffen sich alle zum gemeinsamen Frühstück und planen die nächste Woche. Nina Brandt möchte bald ein zweites Café in Stuttgart eröffnen.</p>`,
        items: [
          { q: "Im „Café Großmutter“ …", o: ["backen ältere Menschen die Kuchen.", "arbeiten nur junge Konditoren.", "gibt es nur Kaffee."], a: 0 },
          { q: "Nina Brandt hatte die Idee, weil …", o: ["viele ältere Menschen allein sind.", "sie selbst gern backt.", "sie Konditorin ist."], a: 0 },
          { q: "Die Seniorinnen und Senioren …", o: ["bekommen ein gutes Gehalt.", "arbeiten jeden Tag alle zusammen.", "bekommen Geld für die Fahrt."], a: 2 },
          { q: "Heinrich Vogt …", o: ["ist der Chef des Cafés.", "ist für seinen Apfelkuchen bekannt.", "arbeitet seit 87 Jahren als Bäcker."], a: 1 },
          { q: "Am Montag …", o: ["ist das Café für Gäste geschlossen.", "gibt es ein Frühstück für Gäste.", "öffnet ein Café in Stuttgart."], a: 0 }
        ] },
      { title: "Teil 2 · Informationstafel", type: "mc", start: 6,
        instr: "Sie sind im Kaufhaus. Lesen Sie die Informationstafel und die Aufgaben 6–10. In welches Stockwerk gehen Sie? Wählen Sie a, b oder c.",
        text: `<div class="sign"><b>Kaufhaus Zentral</b><br>
          <b>4. Stock</b>: Restaurant mit Dachterrasse · Kundenservice · Fundbüro<br>
          <b>3. Stock</b>: Elektronik · Handys · Computer · Fotoservice<br>
          <b>2. Stock</b>: Spielwaren · Kindermode · Babyausstattung · Schreibwaren<br>
          <b>1. Stock</b>: Damenmode · Herrenmode · Sportbekleidung · Schuhe<br>
          <b>Erdgeschoss</b>: Kosmetik · Schmuck · Uhren · Zeitschriften<br>
          <b>Untergeschoss</b>: Lebensmittel · Haushaltswaren · Bäckerei</div>`,
        items: [
          { q: "Sie brauchen eine Regenjacke für sich.", o: ["Erdgeschoss", "1. Stock", "andere Etage"], a: 1 },
          { q: "Sie haben gestern Ihren Schirm im Kaufhaus vergessen.", o: ["Erdgeschoss", "2. Stock", "andere Etage"], a: 2, e: "Fundbüro = lost property, 4. Stock." },
          { q: "Ihre Nichte hat Geburtstag. Sie suchen ein Spiel.", o: ["2. Stock", "3. Stock", "andere Etage"], a: 0 },
          { q: "Sie möchten Brot und Milch kaufen.", o: ["Erdgeschoss", "4. Stock", "andere Etage"], a: 2, e: "Lebensmittel: Untergeschoss." },
          { q: "Sie möchten Fotos für Ihren Pass machen lassen.", o: ["1. Stock", "3. Stock", "andere Etage"], a: 1 }
        ] },
      { title: "Teil 3 · E-Mail", type: "mc",
        instr: "Lesen Sie die E-Mail. Wählen Sie für die Aufgaben 11–15 die richtige Lösung a, b oder c.",
        start: 11,
        text: `<div class="letter"><p>Liebe Steffi,</p><p>endlich habe ich Zeit, dir zu schreiben! Seit drei Wochen wohne ich jetzt in Leipzig. Die Wohnung ist kleiner als meine alte in Dresden, aber sie hat einen Balkon und liegt direkt am Park. Leider ist sie im fünften Stock und es gibt keinen Aufzug – aber so mache ich jeden Tag Sport!</p><p>Mein neuer Job gefällt mir sehr gut. Die Kollegen sind nett und ich kann mit dem Fahrrad zur Arbeit fahren. Das dauert nur zehn Minuten. In Dresden musste ich jeden Tag eine Stunde mit dem Bus fahren.</p><p>Am 12. Juni möchte ich eine kleine Party machen, damit ich meine Nachbarn kennenlerne. Hast du Lust zu kommen? Du kannst gern bei mir schlafen, ich habe ein Gästebett. Bring doch deinen Freund Tobias mit! Bitte sag mir bis Ende Mai Bescheid.</p><p>Liebe Grüße<br>Deine Katja</p></div>`,
        items: [
          { q: "Katja wohnt jetzt …", o: ["in einer größeren Wohnung.", "in einer Wohnung am Park.", "im Erdgeschoss."], a: 1 },
          { q: "In Katjas Haus …", o: ["gibt es keinen Aufzug.", "ist ein Fitnessstudio.", "wohnt Steffi."], a: 0 },
          { q: "Zur Arbeit fährt Katja …", o: ["eine Stunde mit dem Bus.", "zehn Minuten mit dem Auto.", "mit dem Rad."], a: 2 },
          { q: "Katja macht eine Party, weil …", o: ["sie Geburtstag hat.", "sie die Nachbarn kennenlernen möchte.", "sie einen neuen Job hat."], a: 1 },
          { q: "Steffi soll …", o: ["bis Ende Mai antworten.", "ein Gästebett mitbringen.", "am 12. Mai kommen."], a: 0 }
        ] },
      { title: "Teil 4 · Anzeigen", type: "match", none: true, start: 16,
        instr: "Fünf Personen suchen im Internet nach Angeboten. Lesen Sie die Aufgaben 16–20 und die Anzeigen a–f. Welche Anzeige passt zu welcher Person? Für eine Aufgabe gibt es keine Lösung: markieren Sie dann x.",
        options: [
          "<b>Gitarre lernen!</b> Einzelunterricht für Anfänger und Fortgeschrittene, auch am Wochenende. 25 € pro Stunde.",
          "<b>Fahrradwerkstatt Speiche</b> – Reparatur in 24 Stunden, auch E-Bikes. Mo–Fr 9–18 Uhr.",
          "<b>Kinderbetreuung gesucht:</b> Familie sucht Babysitter für zwei Kinder, dienstags und donnerstags 15–19 Uhr.",
          "<b>Laufgruppe Stadtpark</b> – Wir joggen jeden Samstag um 8 Uhr. Alle sind willkommen, kostenlos!",
          "<b>Umzug? Wir helfen!</b> Transporter mit Fahrer ab 49 € pro Stunde. Auch am Wochenende.",
          "<b>Kochkurs Italienisch</b> – 4 Abende, jeweils mittwochs 18–21 Uhr, 120 €. Zutaten inklusive."
        ],
        items: [
          { q: "Herr Weber möchte am Wochenende mit anderen Menschen Sport machen, aber kein Geld ausgeben.", a: "d" },
          { q: "Lisa studiert und sucht einen Nebenjob am Nachmittag.", a: "c" },
          { q: "Familie Kaya zieht im März in eine neue Wohnung und hat kein Auto.", a: "e" },
          { q: "Frau Roth möchte abends lernen, wie man Pasta selbst macht.", a: "f" },
          { q: "Jonas möchte Klavier spielen lernen.", a: "x", e: "Es gibt nur Gitarrenunterricht (a) – kein Klavier." }
        ] }
    ]
  },
  /* ---------------------------------------------------------- HÖREN */
  hoeren: {
    title: "Hören", time: 30,
    intro: "Four parts. Teil 1 and 4: you hear each text twice. Teil 2 and 3: once.",
    parts: [
      { title: "Teil 1 · Ansagen und Nachrichten", type: "mc", plays: 2,
        instr: "Sie hören fünf kurze Texte. Wählen Sie für die Aufgaben 1–5 die richtige Lösung a, b oder c. Sie hören jeden Text zweimal.",
        items: [
          { q: "Wie wird das Wetter am Wochenende?", o: ["sonnig und warm", "Regen am Samstag, Sonne am Sonntag", "Schnee"], a: 1,
            audio: [{ who: "N", t: "Und nun das Wetter. Am Samstag ist es bewölkt und am Nachmittag regnet es im ganzen Land. Am Sonntag scheint dann wieder die Sonne bei Temperaturen bis zweiundzwanzig Grad." }] },
          { q: "Was soll Herr Ritter tun?", o: ["die Werkstatt anrufen", "das Auto heute abholen", "morgen früh vorbeikommen"], a: 2,
            audio: [{ who: "M", t: "Guten Tag Herr Ritter, hier ist Autowerkstatt Schmid. Ihr Wagen ist leider heute noch nicht fertig, wir brauchen noch ein Ersatzteil. Sie können ihn morgen ab neun Uhr abholen. Kommen Sie einfach vorbei, Sie müssen nicht anrufen." }] },
          { q: "Welcher Bus fährt heute nicht?", o: ["Linie 5", "Linie 15", "Linie 50"], a: 1,
            audio: [{ who: "N", t: "Wichtige Information für unsere Fahrgäste: Wegen einer Baustelle fährt die Linie fünfzehn heute nicht. Bitte nehmen Sie die Linie fünf oder die Linie fünfzig." }] },
          { q: "Was kostet der Eintritt für Kinder?", o: ["nichts", "3 Euro", "6 Euro"], a: 1,
            audio: [{ who: "N", t: "Besuchen Sie unser Sommerfest im Zoo! Erwachsene zahlen sechs Euro, Kinder ab sechs Jahren nur drei Euro. Für Kinder unter sechs ist der Eintritt frei." }] },
          { q: "Wann ist der Elternabend?", o: ["am Dienstag", "am Mittwoch", "am Donnerstag"], a: 2,
            audio: [{ who: "F", t: "Hallo Frau Ahmadi, hier spricht Frau Lehmann, die Klassenlehrerin von Leyla. Der Elternabend ist nicht wie geplant am Dienstag, sondern am Donnerstag um neunzehn Uhr. Ich hoffe, Sie haben Zeit." }] }
        ] },
      { title: "Teil 2 · Ein Gespräch", type: "match", plays: 1, start: 6,
        instr: "Sie hören ein Gespräch. Sie hören den Text einmal. Was macht Marie in dieser Woche? Wählen Sie für die Aufgaben 6–10 ein passendes Bild aus a–i. Wählen Sie jeden Buchstaben nur einmal.",
        options: ["🏊 Schwimmen", "🎂 Geburtstagsfeier", "🦷 Zahnarzt", "📚 Bibliothek", "🎬 Kino", "🛒 Einkaufen", "🎻 Musikunterricht", "🏠 Oma besuchen", "🎨 Malkurs"],
        audio: [
          { who: "M", t: "Marie, wollen wir diese Woche mal zusammen ins Kino gehen?" },
          { who: "F", t: "Gern, aber meine Woche ist total voll. Am Montag habe ich einen Termin beim Zahnarzt, das kann lange dauern. Und danach muss ich noch einkaufen – nein, warte, das mache ich am Sonntag." },
          { who: "M", t: "Und am Dienstag?" },
          { who: "F", t: "Dienstags habe ich immer Geigenunterricht. Am Mittwoch muss ich in die Bibliothek, ich schreibe doch eine Hausarbeit." },
          { who: "M", t: "Donnerstag vielleicht?" },
          { who: "F", t: "Da fahre ich zu meiner Oma, sie wohnt allein und freut sich immer. Und am Freitag feiert meine Kollegin Geburtstag." },
          { who: "M", t: "Und am Samstag?" },
          { who: "F", t: "Am Samstag habe ich Zeit! Dann gehen wir ins Kino." }
        ],
        items: [
          { q: "Montag", a: "c" },
          { q: "Dienstag", a: "g" },
          { q: "Mittwoch", a: "d" },
          { q: "Donnerstag", a: "h" },
          { q: "Freitag", a: "b" }
        ] },
      { title: "Teil 3 · Kurze Gespräche", type: "mc", plays: 1, start: 11,
        instr: "Sie hören fünf kurze Gespräche. Wählen Sie für die Aufgaben 11–15 die richtige Lösung a, b oder c. Sie hören jeden Text einmal.",
        items: [
          { q: "Was kauft die Frau?", o: ["ein Kleid", "eine Bluse", "einen Rock"], a: 1,
            audio: [{ who: "F", t: "Das Kleid ist schön, aber zu teuer." }, { who: "M", t: "Wie wäre es mit dem Rock hier?" }, { who: "F", t: "Nein, ich brauche eigentlich etwas für das Büro. Diese weiße Bluse nehme ich." }] },
          { q: "Wie kommt der Mann zum Bahnhof?", o: ["zu Fuß", "mit dem Taxi", "mit der U-Bahn"], a: 2,
            audio: [{ who: "M", t: "Ist der Bahnhof weit? Kann ich zu Fuß gehen?" }, { who: "F", t: "Das sind fast drei Kilometer. Nehmen Sie lieber die U-Bahn, die Station ist gleich hier vorne. Ein Taxi ist zu teuer." }, { who: "M", t: "Gut, danke." }] },
          { q: "Was ist das Problem?", o: ["Das Zimmer ist zu laut.", "Das Zimmer ist zu klein.", "Das Zimmer ist nicht sauber."], a: 0,
            audio: [{ who: "F", t: "Entschuldigung, ich habe Zimmer zwölf. Das Zimmer ist schön, aber man hört die ganze Nacht die Straße." }, { who: "M", t: "Das tut mir leid. Ich kann Ihnen ein Zimmer zum Garten geben, das ist ruhiger." }] },
          { q: "Wann treffen sich die beiden?", o: ["um 18 Uhr", "um 18:30 Uhr", "um 19 Uhr"], a: 2,
            audio: [{ who: "M", t: "Treffen wir uns um sechs?" }, { who: "F", t: "Um sechs schaffe ich es nicht, ich habe bis halb sieben einen Kurs. Sagen wir um sieben?" }, { who: "M", t: "Okay, um sieben." }] },
          { q: "Was hat der Mann vergessen?", o: ["seinen Schlüssel", "sein Handy", "seine Brille"], a: 0,
            audio: [{ who: "M", t: "Oh nein! Ich komme nicht in die Wohnung." }, { who: "F", t: "Hast du dein Handy? Dann ruf doch deine Frau an." }, { who: "M", t: "Ja, das Handy habe ich, aber der Schlüssel liegt auf dem Küchentisch." }] }
        ] },
      { title: "Teil 4 · Interview", type: "yn", plays: 2, start: 16,
        instr: "Sie hören ein Interview. Wählen Sie für die Aufgaben 16–20 Ja oder Nein. Sie hören den Text zweimal.",
        audio: [
          { who: "F", t: "Herzlich willkommen bei Radio Kompass. Heute ist Daniel Krüger bei uns. Daniel, Sie sind Busfahrer in Berlin. Wie lange machen Sie das schon?" },
          { who: "M", t: "Seit acht Jahren. Vorher war ich Koch, aber die Arbeitszeiten im Restaurant waren schrecklich." },
          { who: "F", t: "Und als Busfahrer sind sie besser?" },
          { who: "M", t: "Ja, ich arbeite zwar manchmal früh am Morgen, aber ich habe jedes zweite Wochenende frei. Das ist für meine Familie sehr wichtig." },
          { who: "F", t: "Was gefällt Ihnen an Ihrem Beruf?" },
          { who: "M", t: "Die Menschen! Ich fahre jeden Tag dieselbe Linie und kenne viele Fahrgäste. Eine ältere Dame bringt mir sogar manchmal Kekse mit." },
          { who: "F", t: "Gibt es auch Probleme?" },
          { who: "M", t: "Der Verkehr in Berlin ist manchmal sehr stressig. Und leider sind nicht alle Fahrgäste freundlich. Aber das ist die Ausnahme." },
          { who: "F", t: "Möchten Sie immer Busfahrer bleiben?" },
          { who: "M", t: "Nächstes Jahr möchte ich eine Weiterbildung machen. Dann kann ich auch neue Kolleginnen und Kollegen ausbilden." }
        ],
        items: [
          { q: "Daniel ist seit acht Jahren Busfahrer.", a: true },
          { q: "Er war früher Kellner.", a: false, e: "Er war Koch." },
          { q: "Er hat jedes Wochenende frei.", a: false, e: "Jedes zweite Wochenende." },
          { q: "Er kennt viele Fahrgäste.", a: true },
          { q: "Er möchte später andere Busfahrer ausbilden.", a: true }
        ] }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 30,
    intro: "Two short texts: an informal SMS (20–30 words) and a semi-formal e-mail (30–40 words).",
    parts: [
      { title: "Teil 1 · SMS an einen Freund", type: "write", words: "20–30", informal: true,
        task: "Sie sind mit Ihrem Freund Max im Café verabredet. Sie kommen später. Schreiben Sie Max eine SMS.",
        points: ["Entschuldigen Sie sich.", "Warum kommen Sie später?", "Wann sind Sie da?"],
        model: "Hallo Max, tut mir leid, ich komme etwas später. Mein Bus hat Verspätung, weil es einen Unfall gab. Ich bin in 20 Minuten da. Bestell dir schon einen Kaffee! Bis gleich, Ana" },
      { title: "Teil 2 · E-Mail an Ihre Kursleiterin", type: "write", words: "30–40", greeting: true, formal: true,
        task: "Ihre Kursleiterin, Frau Wagner, hat für Samstag einen Ausflug mit dem Deutschkurs organisiert. Schreiben Sie Frau Wagner eine E-Mail.",
        points: ["Bedanken Sie sich für die Organisation.", "Sie können erst um 11 Uhr kommen. Warum?", "Fragen Sie, wo Sie die Gruppe treffen können."],
        model: "Liebe Frau Wagner,\nvielen Dank, dass Sie den Ausflug organisiert haben! Leider kann ich erst um 11 Uhr kommen, weil ich am Samstagmorgen arbeiten muss. Wo kann ich die Gruppe treffen? Können Sie mir bitte eine Adresse schicken?\nMit freundlichen Grüßen\nAna Costa" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "In the real exam you speak with a partner. Here you practise both roles: prepare, speak, record and compare.",
    parts: [
      { title: "Teil 1 · Fragen zur Person", type: "speak", prep: 1, talk: 2,
        task: "Sie bekommen vier Karten <b>„Fragen zur Person“</b> und stellen mit diesen Karten vier Fragen. Ihr Partner / Ihre Partnerin antwortet. Dann stellt Ihr Partner / Ihre Partnerin vier Fragen und Sie antworten.",
        points: ["Geschwister?", "Sprachen?", "Wohnung?", "Lieblingsessen?"],
        phrases: ["Hast du Geschwister?", "Welche Sprachen sprichst du?", "Wie ist deine Wohnung?", "Was ist dein Lieblingsessen?", "Ich habe einen Bruder und eine Schwester.", "Ich wohne in einer Zweizimmerwohnung im Zentrum."],
        examiner: [{ who: "M", t: "Hast du Geschwister?" }, { who: "M", t: "Welche Sprachen sprichst du?" }, { who: "M", t: "Wie ist deine Wohnung?" }, { who: "M", t: "Was ist dein Lieblingsessen?" }],
        model: "Hast du Geschwister? – Ja, ich habe einen Bruder. Er ist 25 und wohnt in Lissabon.\nWelche Sprachen sprichst du? – Ich spreche Portugiesisch, Englisch und ein bisschen Deutsch.\nWie ist deine Wohnung? – Sie ist klein, aber hell. Sie hat zwei Zimmer und einen Balkon.\nWas ist dein Lieblingsessen? – Mein Lieblingsessen ist Fisch mit Reis. Das hat meine Mutter oft gekocht." },
      { title: "Teil 2 · Über sich sprechen", type: "speak", prep: 1, talk: 2,
        task: "Erzählen Sie etwas über Ihr Leben. Thema: <b>Was machen Sie gern in Ihrer Freizeit?</b> Die Karte hilft Ihnen.",
        points: ["Wann haben Sie Freizeit?", "Mit wem?", "Was machen Sie gern?", "Was haben Sie letztes Wochenende gemacht?"],
        phrases: ["Ich habe meistens am Abend / am Wochenende Freizeit.", "Ich verbringe meine Freizeit am liebsten mit …", "Besonders gern …", "Letztes Wochenende habe ich …", "Das hat mir sehr gut gefallen, weil …"],
        model: "Ich arbeite von Montag bis Freitag, deshalb habe ich meistens am Abend und am Wochenende Freizeit. Am liebsten bin ich mit meiner Familie oder mit Freunden zusammen. Ich koche gern und ich spiele Fußball in einem Verein. Letztes Wochenende habe ich mit meinen Freunden einen Ausflug an einen See gemacht. Wir sind geschwommen und haben gegrillt. Das hat mir sehr gut gefallen, weil das Wetter so schön war." },
      { title: "Teil 3 · Gemeinsam etwas planen", type: "speak", prep: 1, talk: 3,
        task: "Ihr Freund Tim aus dem Deutschkurs zieht am Samstag um. Sie möchten ihm zusammen mit Ihrem Partner / Ihrer Partnerin zwei Stunden helfen. Finden Sie einen Termin, an dem Sie beide Zeit haben. Hier ist Ihr Kalender (Samstag). Ihr Partner hat einen anderen Kalender – hören Sie ihm zu.",
        points: ["8:00 – 10:00 Frühstück mit Eltern", "10:00 – 12:00 frei", "12:00 – 14:00 Fußballtraining", "14:00 – 18:00 frei", "ab 19:00 Kino mit Lisa"],
        phrases: ["Wann hast du Zeit?", "Kannst du um … Uhr?", "Um … Uhr geht es bei mir leider nicht, da …", "Wie wäre es mit …?", "Ja, das passt mir gut.", "Gut, dann treffen wir uns um … Uhr bei …", "Sollen wir noch etwas mitbringen?"],
        examiner: [{ who: "M", t: "Hallo! Wann wollen wir am Samstag bei Tim helfen? Ich habe am Vormittag nur von neun bis elf Zeit, dann muss ich zur Arbeit. Ab drei Uhr bin ich wieder frei, aber um sechs gehe ich zu einer Party." }],
        model: "– Wann hast du am Samstag Zeit?\n– Am Vormittag von neun bis elf.\n– Das passt leider nicht so gut. Bis zehn frühstücke ich mit meinen Eltern. Dann hätten wir nur eine Stunde.\n– Das ist zu kurz. Wie wäre es am Nachmittag? Ab drei Uhr bin ich frei.\n– Am Nachmittag habe ich von zwei bis sechs Zeit. Um drei passt mir gut.\n– Super, dann helfen wir von drei bis fünf. Danach habe ich noch eine Stunde bis zur Party.\n– Gut, dann treffen wir uns um drei Uhr bei Tim. Ich bringe Kuchen mit!" }
    ]
  }
  }
};
