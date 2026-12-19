/* =========================================================
   Mock exam A2 – Modellsatz 2. Original tasks that follow the
   structure of the Goethe-Zertifikat A2 (Lesen 4×5, Hören 4×5,
   Schreiben SMS + e-mail, Sprechen 3 parts). Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS['A2-2'] = {
  level: "A2", set: 2,
  title: "Übungstest A2 · Modellsatz 2",
  pass: 60,
  intro: "A second complete A2 exam: Lesen (30 min), Hören (~30 min), Schreiben (30 min), Sprechen (~15 min, with a partner). Topics: village life, city hall, training and work, hobbies, parties, health.",
  tips: [
    "<b>Lesen Teil 2:</b> the answer <i>anderer Stock</i> is right surprisingly often. Check the whole board before you choose a or b.",
    "<b>Hören Teil 2:</b> you hear the conversation only once. Plans change (<i>Er bringt doch keinen Wein …</i>) – wait for the final decision.",
    "<b>Hören Teil 4:</b> the statements follow the order of the interview. Read all five before you listen.",
    "<b>Sprechen Teil 3:</b> say <i>why</i> a time does not suit you (<i>Um vier kann ich nicht, da …</i>) and suggest a new one."
  ],
  modules: {
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 30,
    intro: "Four parts: a newspaper article, an information board, an e-mail, and matching ads to people.",
    parts: [
      { title: "Teil 1 · Zeitungsartikel", type: "mc",
        instr: "Sie lesen in einer Zeitung diesen Text. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung a, b oder c.",
        text: `<h4>Ein Dorf kauft seinen Laden</h4><p>In Oberweiler, einem kleinen Dorf mit 600 Einwohnern im Schwarzwald, gab es bis vor drei Jahren nur einen einzigen Laden. Als der Besitzer, Herr Haas, in Rente ging, wollte niemand das Geschäft übernehmen. „Plötzlich mussten wir für jede Packung Milch zwölf Kilometer in die Stadt fahren“, erzählt Elke Maurer. „Für die älteren Leute ohne Auto war das ein großes Problem.“</p><p>Elke Maurer hatte dann eine Idee: Die Dorfbewohner sollten den Laden zusammen kaufen. Über 200 Familien gaben je 100 Euro oder mehr. Heute gehört der Laden allen. Zwei Verkäuferinnen arbeiten fest im Laden und bekommen ein normales Gehalt. Am Wochenende helfen Freiwillige.</p><p>Neben Lebensmitteln gibt es auch eine kleine Post und ein Café mit fünf Tischen. „Das Café ist inzwischen der wichtigste Treffpunkt im Dorf“, sagt Maurer. Andere Dörfer haben schon angerufen und wollen wissen, wie das funktioniert.</p>`,
        items: [
          { q: "Vor drei Jahren …", o: ["hat Herr Haas einen zweiten Laden eröffnet.", "hat der Besitzer des Ladens aufgehört zu arbeiten.", "gab es in Oberweiler viele Geschäfte."], a: 1 },
          { q: "Ohne den Laden …", o: ["hatten besonders ältere Menschen Probleme.", "haben die Leute keine Milch mehr getrunken.", "sind viele Familien in die Stadt gezogen."], a: 0 },
          { q: "Die Dorfbewohner …", o: ["arbeiten alle im Laden.", "bekommen jeden Monat 100 Euro.", "haben den Laden gemeinsam gekauft."], a: 2 },
          { q: "Im Laden …", o: ["arbeiten nur Freiwillige.", "arbeiten zwei Frauen mit Gehalt.", "kann man nur Lebensmittel kaufen."], a: 1 },
          { q: "Dieser Text informiert über …", o: ["eine gute Idee für einen Dorfladen.", "ein neues Café in der Stadt.", "die Probleme von Rentnern auf dem Land."], a: 0 }
        ] },
      { title: "Teil 2 · Informationstafel", type: "mc", start: 6,
        instr: "Sie sind im Rathaus. Lesen Sie die Aufgaben 6 bis 10 und den Wegweiser. In welchen Stock gehen Sie? Wählen Sie die richtige Lösung a, b oder c.",
        text: `<div class="sign" style="text-align:left"><b>Rathaus Neustadt – Wegweiser</b><br>
          <b>3. Stock</b>: Standesamt (Heirat, Geburt) · Büro des Bürgermeisters · Sitzungssaal<br>
          <b>2. Stock</b>: Ausländerbehörde · Wohngeldstelle · Jobberatung<br>
          <b>1. Stock</b>: Bürgerbüro (Personalausweis, Reisepass, Anmeldung der Wohnung) · Fundbüro<br>
          <b>Erdgeschoss</b>: Information · Touristeninformation · Kasse · Café<br>
          <b>Untergeschoss</b>: Tiefgarage · Fahrradkeller · Toiletten</div>`,
        items: [
          { q: "Sie sind gerade nach Neustadt gezogen und müssen Ihre neue Adresse melden.", o: ["Erdgeschoss", "2. Stock", "anderer Stock"], a: 2, e: "Anmeldung der Wohnung: Bürgerbüro, 1. Stock." },
          { q: "Sie möchten bald heiraten.", o: ["3. Stock", "1. Stock", "anderer Stock"], a: 0 },
          { q: "Sie haben im Bus Ihre Tasche verloren.", o: ["Erdgeschoss", "1. Stock", "anderer Stock"], a: 1, e: "Fundbüro = lost property office, 1. Stock." },
          { q: "Sie möchten einen Stadtplan und Tipps für Ausflüge.", o: ["Untergeschoss", "3. Stock", "anderer Stock"], a: 2, e: "Touristeninformation: Erdgeschoss." },
          { q: "Ihre Aufenthaltserlaubnis muss verlängert werden.", o: ["2. Stock", "1. Stock", "anderer Stock"], a: 0, e: "Ausländerbehörde: 2. Stock." }
        ] },
      { title: "Teil 3 · E-Mail", type: "mc", start: 11,
        instr: "Sie lesen eine E-Mail. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung a, b oder c.",
        text: `<div class="letter"><p>Lieber Jonas,</p><p>wie geht es dir? Ich hoffe, dein Knie ist wieder gesund! Bei mir gibt es große Neuigkeiten: Seit dem 1. Oktober mache ich eine Ausbildung als Hotelfachfrau in Lübeck. Es ist ein großes Hotel direkt am Meer mit 120 Zimmern.</p><p>In den ersten drei Monaten arbeite ich an der Rezeption. Dort muss ich viel Englisch sprechen, weil viele Gäste aus Skandinavien kommen. Das ist anstrengend, aber ich lerne viel. Danach komme ich in die Küche und später ins Restaurant.</p><p>Die Arbeitszeiten sind nicht immer leicht. Manchmal fange ich schon um sechs Uhr morgens an, manchmal arbeite ich bis elf Uhr abends. Dafür habe ich oft unter der Woche frei, und das finde ich eigentlich gut: Dann sind die Geschäfte und das Schwimmbad nicht so voll.</p><p>Ein Zimmer habe ich auch gefunden. Ich wohne mit zwei anderen Azubis in einer WG, nur zehn Minuten zu Fuß vom Hotel. Im November habe ich eine Woche Urlaub. Hast du Lust, mich zu besuchen? Wir könnten mit dem Rad an der Küste fahren – wenn dein Knie das erlaubt!</p><p>Viele Grüße<br>Mia</p></div>`,
        items: [
          { q: "Mia …", o: ["arbeitet seit Oktober in einem Hotel.", "hat ein Hotel in Lübeck gekauft.", "macht Urlaub am Meer."], a: 0 },
          { q: "An der Rezeption …", o: ["spricht Mia nur Deutsch.", "braucht Mia oft eine Fremdsprache.", "arbeitet Mia ein ganzes Jahr."], a: 1 },
          { q: "Mia findet es gut, dass …", o: ["sie früh am Morgen anfangen kann.", "sie abends lange arbeitet.", "sie oft an Wochentagen frei hat."], a: 2 },
          { q: "Mia wohnt …", o: ["allein in einer kleinen Wohnung.", "mit anderen Auszubildenden zusammen.", "im Hotel."], a: 1, e: "Azubis = Auszubildende." },
          { q: "Im November …", o: ["möchte Mia Jonas besuchen.", "hat Jonas eine Knieoperation.", "kann Jonas zu Mia kommen."], a: 2 }
        ] },
      { title: "Teil 4 · Anzeigen", type: "match", none: true, start: 16,
        instr: "Fünf Personen suchen im Internet nach Kursen und Angeboten. Lesen Sie die Aufgaben 16 bis 20 und die Anzeigen a bis f. Welche Anzeige passt zu welcher Person? Für eine Aufgabe gibt es keine Lösung: markieren Sie dann x.",
        options: [
          "<b>Fotokurs für Anfänger</b> – Lernen Sie in vier Wochen, mit Ihrer Kamera oder Ihrem Handy bessere Fotos zu machen. Samstags 10–13 Uhr, 80 €.",
          "<b>Tanzschule Rhythmus</b> – Der Hochzeitstanz in nur drei Stunden! Termine für Paare nach Vereinbarung, auch abends.",
          "<b>Kinderkochkurs</b> – Kinder von 8 bis 12 Jahren kochen gesund und lecker. Jeden Mittwoch 15–17 Uhr.",
          "<b>Hundeschule Pfote</b> – Ihr Hund hört nicht? Gruppentraining am Wochenende, Einzeltraining auch bei Ihnen zu Hause.",
          "<b>Schwimmkurs für Erwachsene</b> – Keine Angst mehr vor dem Wasser! Kleine Gruppen, nur für Frauen, dienstags 19 Uhr.",
          "<b>Gitarrengruppe im Park</b> – Wir spielen und singen jeden Sonntag zusammen. Mitmachen ist kostenlos, bitte eigene Gitarre mitbringen."
        ],
        items: [
          { q: "Herr Albers heiratet im Mai und möchte mit seiner Frau auf der Feier gut tanzen.", a: "b" },
          { q: "Frau Nowak (45) kann nicht schwimmen und möchte es endlich lernen.", a: "e" },
          { q: "Ben möchte mit seinem neuen Handy schönere Urlaubsbilder machen.", a: "a" },
          { q: "Familie Schulz sucht für ihren Sohn (10) eine Beschäftigung am Nachmittag.", a: "c" },
          { q: "Frau Lange sucht einen Yogakurs am frühen Morgen.", a: "x", e: "Es gibt keinen Yogakurs." }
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
          { q: "Was ist heute im Supermarkt billiger?", o: ["Kaffee", "Käse", "Obst"], a: 1,
            audio: [{ who: "N", t: "Liebe Kundinnen und Kunden, nur heute im Angebot: alle Käsesorten zwanzig Prozent billiger! Und vergessen Sie nicht: Ab morgen gibt es frischen Kaffee aus Kolumbien zum Sonderpreis." }],
            e: "Kaffee ist erst ab morgen billiger." },
          { q: "Wo soll Frau Weber warten?", o: ["am Haupteingang", "an der Information", "vor dem Café"], a: 2,
            audio: [{ who: "M", t: "Hallo Frau Weber, hier ist Thomas Kurz von der Firma Brandt. Ich hole Sie morgen am Flughafen ab. Bitte warten Sie nicht an der Information, da ist es immer sehr voll. Ich warte vor dem Café neben dem Ausgang B. Bis morgen!" }] },
          { q: "Wie wird das Wetter morgen im Süden?", o: ["sonnig", "regnerisch", "windig"], a: 0,
            audio: [{ who: "N", t: "Das Wetter für morgen: Im Norden Wolken und Wind, an der Küste auch Regen. Im Süden bleibt es freundlich, mit viel Sonne und bis zu vierundzwanzig Grad." }] },
          { q: "Was soll Peter mitbringen?", o: ["Getränke", "einen Salat", "Musik"], a: 2,
            audio: [{ who: "F", t: "Hi Peter, hier ist Jana. Für das Grillfest am Samstag haben wir schon genug Getränke und Salate. Kannst du deine Lautsprecher mitbringen? Wir brauchen noch Musik!" }] },
          { q: "Was sollen die Hörerinnen und Hörer tun?", o: ["ein Foto schicken", "im Studio anrufen", "eine Postkarte schreiben"], a: 0,
            audio: [{ who: "N", t: "Und jetzt unser Fotowettbewerb: Was ist Ihr Lieblingsplatz in unserer Stadt? Machen Sie ein Foto und schicken Sie es an Radio Sonne. Bitte rufen Sie nicht im Studio an – senden Sie Ihr Foto nur über unsere Internetseite! Das schönste Foto gewinnt einen Ballonflug." }] }
        ] },
      { title: "Teil 2 · Ein Gespräch", type: "match", plays: 1, start: 6,
        instr: "Sie hören ein Gespräch. Sie hören den Text einmal. Wer bringt was zu Leons Geburtstagsparty mit? Wählen Sie für die Aufgaben 6 bis 10 ein passendes Bild aus a bis i. Wählen Sie jeden Buchstaben nur einmal.",
        options: ["🍷 Wein", "🪑 Stühle", "🎈 Luftballons", "🥗 Salat", "📷 Kamera", "🍰 Kuchen", "🍕 Pizza", "🎵 Musik", "🎲 Spiele"],
        audio: [
          { who: "M", t: "Also, für Leons Geburtstag am Samstag: Wer bringt was mit?" },
          { who: "F", t: "Meine Mutter backt wie immer einen Kuchen. Sie fragt, ob Schokolade oder Apfel." },
          { who: "M", t: "Schokolade natürlich! Und dein Bruder Peter? Er wollte doch Wein mitbringen." },
          { who: "F", t: "Nein, Peter trinkt keinen Alkohol mehr. Er bringt seine Gartenstühle mit, wir haben doch zu wenige." },
          { who: "M", t: "Gut. Und Clara?" },
          { who: "F", t: "Clara macht ihren großen Nudelsalat. Fotos macht sie dieses Jahr nicht, sagt sie, sie will auch mal feiern." },
          { who: "M", t: "Und die Nachbarn, die Simons?" },
          { who: "F", t: "Die machen die Musik. Herr Simon hat so eine tolle Musikanlage." },
          { who: "M", t: "Super. Bleibt noch Kim." },
          { who: "F", t: "Kim kauft die Luftballons. Und Pizza bestellen wir dann einfach am Abend." }
        ],
        items: [
          { q: "Oma (Leons Großmutter)", a: "f" },
          { q: "Onkel Peter", a: "b" },
          { q: "Clara", a: "d" },
          { q: "Familie Simon", a: "h" },
          { q: "Kim", a: "c" }
        ],
        e: "Wein, Kamera und Pizza werden genannt, aber niemand bringt sie mit." },
      { title: "Teil 3 · Kurze Gespräche", type: "mc", plays: 1, start: 11,
        instr: "Sie hören fünf kurze Gespräche. Sie hören jeden Text einmal. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung a, b oder c.",
        items: [
          { q: "Wann fährt der nächste Bus zum Krankenhaus?", o: ["um 10:05 Uhr", "um 10:15 Uhr", "um 10:50 Uhr"], a: 1,
            audio: [{ who: "F", t: "Entschuldigung, fährt hier der Bus zum Krankenhaus?" }, { who: "M", t: "Ja, die Linie sieben. Der Bus um zehn Uhr fünf ist leider gerade weg. Der nächste kommt um Viertel nach zehn." }, { who: "F", t: "Danke schön!" }] },
          { q: "Was isst die Frau?", o: ["Fischsuppe", "Fisch mit Kartoffeln", "Nudeln"], a: 2,
            audio: [{ who: "M", t: "Was möchten Sie essen?" }, { who: "F", t: "Ich hätte gern die Fischsuppe." }, { who: "M", t: "Die ist leider schon aus. Aber wir haben heute frischen Fisch mit Kartoffeln oder Nudeln mit Tomatensoße." }, { who: "F", t: "Hm, Fisch esse ich eigentlich nicht so gern. Dann die Nudeln, bitte." }] },
          { q: "Wohin geht der Mann zuerst?", o: ["zur Bank", "zur Post", "zur Apotheke"], a: 0,
            audio: [{ who: "F", t: "Wohin gehst du?" }, { who: "M", t: "Ich muss zur Post, ein Paket abholen. Aber vorher brauche ich Geld. Ich gehe zuerst schnell zur Bank." }, { who: "F", t: "Kannst du danach in der Apotheke Tabletten für mich holen?" }, { who: "M", t: "Klar, mache ich." }] },
          { q: "Wie ist das neue Zimmer?", o: ["groß und hell", "klein und dunkel", "klein, aber hell"], a: 2,
            audio: [{ who: "M", t: "Und, wie ist dein neues WG-Zimmer?" }, { who: "F", t: "Es ist nicht sehr groß, nur zwölf Quadratmeter. Aber es hat zwei große Fenster und ist schön hell." }] },
          { q: "Was hat die Frau verloren?", o: ["ihren Ausweis", "ihr Portemonnaie", "ihre Fahrkarte"], a: 1,
            audio: [{ who: "F", t: "Ich finde meine Fahrkarte nicht … Ach, hier ist sie, in der Jacke. Aber wo ist mein Portemonnaie? Es war doch in der Tasche!" }, { who: "M", t: "Hast du deinen Ausweis noch?" }, { who: "F", t: "Ja, der ist hier." }] }
        ] },
      { title: "Teil 4 · Interview", type: "yn", plays: 2, start: 16,
        instr: "Sie hören ein Interview. Sie hören den Text zweimal. Wählen Sie für die Aufgaben 16 bis 20 Ja oder Nein. Lesen Sie jetzt die Aufgaben.",
        audio: [
          { who: "M", t: "Heute bei uns im Studio: Clara Vogt. Clara, Sie haben Bienen – mitten in Berlin. Wie ist das passiert?" },
          { who: "F", t: "Das war eigentlich ein Zufall. Vor fünf Jahren habe ich mit meinem Freund einen Kurs an der Volkshochschule gemacht, weil er das wollte. Er hat nach zwei Wochen aufgehört, aber ich war sofort begeistert." },
          { who: "M", t: "Und wo stehen Ihre Bienen?" },
          { who: "F", t: "Auf dem Dach von einem Hotel im Zentrum. Der Hotelchef verkauft den Honig an seine Gäste, zum Frühstück." },
          { who: "M", t: "Gibt es denn genug Blumen in der Stadt?" },
          { who: "F", t: "Ja, sogar mehr als auf dem Land! In Berlin gibt es viele Parks und Gärten, und auf den Balkonen blühen auch viele Blumen." },
          { who: "M", t: "Ist das Ihr Beruf?" },
          { who: "F", t: "Nein, leider nicht. Ich arbeite als Krankenschwester. Die Bienen sind mein Hobby. Aber im Sommer verbringe ich fast jedes Wochenende auf dem Dach." },
          { who: "M", t: "Und haben Sie schon Pläne?" },
          { who: "F", t: "Ja, nächstes Jahr möchte ich Kurse für Kinder anbieten. Viele Kinder in der Stadt haben noch nie eine Biene aus der Nähe gesehen." }
        ],
        items: [
          { q: "Claras Freund hat den Kurs bis zum Ende gemacht.", a: false, e: "Er hat nach zwei Wochen aufgehört." },
          { q: "Claras Bienen stehen auf einem Hoteldach.", a: true },
          { q: "In der Stadt finden Bienen weniger Blumen als auf dem Land.", a: false, e: "„Sogar mehr als auf dem Land.“" },
          { q: "Clara verdient ihr Geld mit Honig.", a: false, e: "Sie ist Krankenschwester; die Bienen sind ihr Hobby." },
          { q: "Clara möchte bald mit Kindern arbeiten.", a: true }
        ] }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 30,
    intro: "Two short texts: an informal SMS (20–30 words) and a semi-formal e-mail (30–40 words).",
    parts: [
      { title: "Teil 1 · SMS an eine Freundin", type: "write", words: "20–30", informal: true,
        task: "Sie sind krank und können morgen nicht mit Ihrer Freundin Lea ins Kino gehen. Schreiben Sie Lea eine SMS. Schreiben Sie zu allen drei Punkten.",
        points: ["Sagen Sie, dass Sie nicht kommen können.", "Schreiben Sie, warum.", "Machen Sie einen Vorschlag für einen anderen Tag."],
        model: "Hallo Lea, leider kann ich morgen nicht ins Kino kommen. Ich habe Fieber und muss im Bett bleiben. Hast du nächsten Freitag Zeit? Dann sehen wir den Film zusammen. Liebe Grüße, Ana" },
      { title: "Teil 2 · E-Mail an die Kursleiterin", type: "write", words: "30–40", greeting: true, formal: true,
        task: "Sie haben einen Deutschkurs am Abend gebucht. Jetzt haben Sie eine neue Arbeit und können abends nicht mehr. Schreiben Sie Ihrer Kursleiterin, Frau Engel, eine E-Mail. Schreiben Sie zu allen drei Punkten.",
        points: ["Erklären Sie Ihre Situation.", "Fragen Sie, ob es einen Kurs am Vormittag gibt.", "Bitten Sie um eine Antwort bis Freitag."],
        model: "Liebe Frau Engel,\nich habe eine neue Stelle gefunden und arbeite ab Montag bis 20 Uhr. Deshalb kann ich leider nicht mehr in den Abendkurs kommen. Gibt es auch einen Kurs am Vormittag? Bitte antworten Sie mir bis Freitag.\nViele Grüße\nAna Costa" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "In the real exam you speak with a partner. Here you practise both roles: prepare, speak, record and compare.",
    parts: [
      { title: "Teil 1 · Fragen zur Person", type: "speak", prep: 1, talk: 2,
        task: "Sie bekommen vier Karten <b>„Fragen zur Person“</b> und stellen mit diesen Karten vier Fragen. Ihr Partner / Ihre Partnerin antwortet. Dann stellt Ihr Partner / Ihre Partnerin vier Fragen und Sie antworten.",
        points: ["Familie?", "Arbeit?", "Reisen?", "Sport?"],
        phrases: ["Wie groß ist deine Familie?", "Was bist du von Beruf? / Wo arbeitest du?", "Reist du gern? Wohin?", "Machst du Sport?", "Ich arbeite als … bei …", "Letztes Jahr war ich in …"],
        examiner: [{ who: "F", t: "Wie groß ist deine Familie?" }, { who: "F", t: "Was bist du von Beruf?" }, { who: "F", t: "Reist du gern?" }, { who: "F", t: "Machst du Sport?" }],
        model: "Wie groß ist deine Familie? – Meine Familie ist nicht so groß. Ich habe eine Schwester, und meine Eltern wohnen in Krakau.\nWas bist du von Beruf? – Ich bin Krankenpfleger. Ich arbeite in einem Krankenhaus in Dresden.\nReist du gern? – Ja, sehr gern. Letzten Sommer war ich mit Freunden in Italien.\nMachst du Sport? – Ja, ich fahre jeden Tag mit dem Fahrrad zur Arbeit und gehe am Wochenende joggen." },
      { title: "Teil 2 · Über sich sprechen", type: "speak", prep: 1, talk: 2,
        task: "Sie bekommen eine Karte und erzählen etwas über Ihr Leben. Thema: <b>Wie wohnen Sie?</b> Die Wörter auf der Karte helfen Ihnen.",
        points: ["Haus oder Wohnung?", "Zimmer?", "Nachbarn?", "Was gefällt Ihnen (nicht)?"],
        phrases: ["Ich wohne in einer Wohnung / in einem Haus in …", "Die Wohnung hat … Zimmer.", "Am liebsten bin ich in …, weil …", "Meine Nachbarn sind …", "Mir gefällt besonders, dass …", "Leider ist … ein bisschen …"],
        model: "Ich wohne mit meinem Mann und meiner Tochter in einer Wohnung in Köln. Die Wohnung ist im vierten Stock und hat drei Zimmer, eine Küche, ein Bad und einen kleinen Balkon. Am liebsten bin ich in der Küche, weil wir dort zusammen kochen und essen. Unsere Nachbarn sind sehr freundlich. Die alte Dame neben uns passt manchmal auf meine Tochter auf. Mir gefällt besonders, dass ein Park in der Nähe ist. Leider gibt es keinen Aufzug, und die Miete ist ziemlich hoch." },
      { title: "Teil 3 · Gemeinsam etwas planen", type: "speak", prep: 1, talk: 3,
        task: "Ihre Freundin Maria liegt im Krankenhaus. Sie möchten sie am Freitag zusammen mit Ihrem Partner / Ihrer Partnerin besuchen. Die Besuchszeit ist von 14 bis 20 Uhr. Finden Sie einen Termin. Hier ist Ihr Kalender (Freitag). Ihr Partner hat einen anderen Kalender – hören Sie ihm zu.",
        points: ["8:00 – 13:00 Arbeit", "13:30 Mittagessen mit Kollegen", "15:00 – 17:00 frei", "17:30 Kinder vom Sport abholen", "19:00 – 20:00 frei", "ab 20:00 Geburtstag von Ali"],
        phrases: ["Wann hast du am Freitag Zeit?", "Geht es bei dir um …?", "Da kann ich leider nicht, da muss ich …", "Wie wäre es mit … Uhr?", "Das passt mir gut.", "Sollen wir Blumen oder Schokolade mitbringen?", "Gut, dann treffen wir uns um … vor dem Krankenhaus."],
        examiner: [{ who: "M", t: "Hallo! Wann wollen wir Maria am Freitag besuchen? Ich arbeite bis vier Uhr, und um fünf habe ich einen Termin beim Arzt. Danach muss ich einkaufen. Ab sieben bin ich frei." }],
        model: "– Wann hast du am Freitag Zeit?\n– Ich arbeite bis vier, und um fünf bin ich beim Arzt. Ab sieben bin ich frei.\n– Um drei hätte ich Zeit, aber da arbeitest du noch. Und um halb sechs muss ich meine Kinder vom Sport abholen.\n– Wie wäre es dann um sieben? Die Besuchszeit geht bis acht.\n– Ja, das passt mir gut. Um acht gehe ich zu Alis Geburtstag, das ist kein Problem.\n– Super. Soll ich Blumen kaufen?\n– Ja, gern. Und ich bringe Schokolade mit. Dann treffen wir uns um sieben vor dem Krankenhaus." }
    ]
  }
  }
};
