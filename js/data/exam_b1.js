/* =========================================================
   Mock exam B1 – original tasks modelled on the structure of
   the Goethe-Zertifikat B1. Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS.B1 = {
  level: "B1", set: 1,
  title: "Übungstest B1 · Modellsatz 1",
  pass: 60,
  intro: "Four modules like the real B1 exam: Lesen (65 min), Hören (~40 min), Schreiben (60 min), Sprechen (~15 min, with a partner). Topics: work, education, environment, media, relationships, health, living.",
  tips: [
    "<b>Lesen Teil 3:</b> 7 situations, 10 ads – one situation has no ad (in the real exam you write 0, here you choose x). Look at <i>all</i> conditions: price, time, place, age.",
    "<b>Lesen Teil 4:</b> decide only whether each person is <b>for</b> the idea (Ja) or <b>against</b> it (Nein). Watch for <i>zwar … aber</i>.",
    "<b>Hören Teil 4:</b> you hear a radio discussion twice. Note <i>who</i> says what: moderator or guest.",
    "<b>Schreiben:</b> 3 texts in 60 minutes. Plan 20 / 25 / 15 minutes. Aufgabe 1 is informal (du), Aufgabe 3 formal (Sie).",
    "<b>Sprechen Teil 2:</b> the presentation has 5 slides: topic, your experience, situation in your country, pros & cons, conclusion."
  ],
  modules: {
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 65,
    intro: "Five parts: blog post, newspaper articles, ads, opinions, and rules/information.",
    parts: [
      { title: "Teil 1 · Blog", type: "rf",
        instr: "Lesen Sie den Text und die Aufgaben 1–6 dazu. Sind die Aussagen richtig oder falsch?",
        text: `<div class="letter"><h4>Mein Jahr ohne Neukauf</h4><p>Liebe Leserinnen und Leser, vor genau einem Jahr habe ich beschlossen, zwölf Monate lang nichts Neues zu kaufen – außer Lebensmitteln und Hygieneartikeln natürlich. Auslöser war mein Umzug: Beim Packen habe ich gemerkt, wie viele Dinge ich besitze, die ich nie benutze. Allein elf Taschen und drei Paar Wanderschuhe, obwohl ich seit Jahren nicht mehr wandern war!</p><p>Die ersten Wochen waren schwieriger als gedacht. Besonders beim Online-Shopping musste ich mich beherrschen. Geholfen hat mir eine einfache Regel: Wenn ich etwas haben wollte, habe ich es auf eine Liste geschrieben und dreißig Tage gewartet. Fast immer war der Wunsch danach verschwunden.</p><p>Wenn ich wirklich etwas brauchte, habe ich es gebraucht gekauft, ausgeliehen oder repariert. Meine Nachbarin hat mir zum Beispiel ihre Bohrmaschine geliehen, und ich habe ihr dafür Nachhilfe in Mathe für ihren Sohn gegeben. So habe ich nebenbei die Menschen in meinem Haus viel besser kennengelernt.</p><p>Am Ende des Jahres hatte ich fast 2.000 Euro gespart. Ich habe davon eine Reise nach Portugal gemacht. Werde ich so weitermachen? Nicht ganz so streng – aber ich kaufe heute viel bewusster ein.</p><p>Eure Mara</p></div>`,
        items: [
          { q: "Mara hat ein Jahr lang auch keine Lebensmittel gekauft.", a: false },
          { q: "Beim Umzug hat Mara gemerkt, dass sie zu viele Sachen hat.", a: true },
          { q: "Am Anfang fiel es Mara leicht, nichts zu kaufen.", a: false },
          { q: "Nach dreißig Tagen wollte Mara die Dinge meistens nicht mehr haben.", a: true },
          { q: "Mara hat ihrer Nachbarin eine Bohrmaschine geliehen.", a: false, e: "Die Nachbarin hat Mara die Bohrmaschine geliehen." },
          { q: "Mara will in Zukunft genauso streng weitermachen.", a: false }
        ] },
      { title: "Teil 2 · Zeitungsartikel", type: "mc", start: 7,
        instr: "Lesen Sie die Texte und die Aufgaben 7–12. Wählen Sie die richtige Lösung a, b oder c.",
        items: [
          { text: `<h4>Wenn der Hund mit ins Büro darf</h4><p>Immer mehr Unternehmen in Deutschland erlauben ihren Mitarbeitenden, den Hund mit zur Arbeit zu bringen. Eine Umfrage unter 500 Firmen zeigt: Bereits jedes fünfte Unternehmen ist „bürohundfreundlich“. Die Firmen erhoffen sich ein besseres Arbeitsklima und weniger Stress. Tatsächlich berichten viele Beschäftigte, dass sie durch die Spaziergänge in der Mittagspause entspannter sind. Allerdings gibt es klare Regeln: Alle Kolleginnen und Kollegen müssen einverstanden sein, und der Hund darf nicht stören. Wer eine Allergie hat, hat immer Vorrang.</p>`,
            q: "In dem Text geht es darum, dass …", o: ["Hunde in Büros immer häufiger erlaubt sind.", "Hunde in Firmen verboten werden.", "Firmen Hunde für ihre Mitarbeiter kaufen."], a: 0 },
          { q: "Laut der Umfrage …", o: ["erlauben 500 Firmen Hunde.", "haben 20 % der Mitarbeiter einen Hund.", "erlauben 20 % der Firmen Hunde im Büro."], a: 2, e: "jedes fünfte Unternehmen = 20 %" },
          { q: "Wenn ein Kollege allergisch ist, …", o: ["muss er in ein anderes Büro.", "darf der Hund trotzdem kommen.", "hat seine Gesundheit Priorität."], a: 2 },
          { text: `<h4>Schüler retten Lebensmittel</h4><p>An der Gesamtschule Bergheim landen keine Reste mehr im Müll. Eine Gruppe von Schülerinnen und Schülern der neunten Klasse holt seit dem letzten Herbst zweimal pro Woche Lebensmittel von Supermärkten und Bäckereien ab, die nicht mehr verkauft werden können, aber noch gut sind. In der großen Pause werden Brot, Obst und Joghurt kostenlos verteilt. Die Idee entstand im Biologieunterricht beim Thema Lebensmittelverschwendung. Inzwischen machen sechs Geschäfte mit. Die Schulleitung ist begeistert und hat das Projekt für einen Umweltpreis vorgeschlagen.</p>`,
            q: "Die Schülerinnen und Schüler …", o: ["verteilen Lebensmittel, die sonst weggeworfen würden.", "kaufen Lebensmittel für die Schule.", "verkaufen Brot und Obst in der Pause."], a: 0 },
          { q: "Die Idee kam …", o: ["von einem Supermarkt.", "von der Schulleitung.", "aus dem Unterricht."], a: 2 },
          { q: "Die Schulleitung …", o: ["hat das Projekt für einen Preis vorgeschlagen.", "hat einen Preis gewonnen.", "möchte das Projekt beenden."], a: 0 }
        ] },
      { title: "Teil 3 · Anzeigen", type: "match", none: true, start: 13,
        instr: "Lesen Sie die Situationen 13–19 und die Anzeigen a–j. Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Für eine Situation gibt es keine passende Anzeige: markieren Sie dann x.",
        options: [
          "<b>Sprachtandem gesucht!</b> Spanierin (28) möchte Deutsch üben und bietet Spanisch. Treffen 1× pro Woche im Café.",
          "<b>Volkshochschule:</b> Abendkurs „Bewerbungstraining“ – Lebenslauf, Anschreiben, Vorstellungsgespräch. 3 Abende, 45 €.",
          "<b>Fahrradtour für Familien</b> – 25 km am Fluss entlang, Kinder ab 8 Jahren. Sonntag, 10 Uhr, Treffpunkt Rathaus. Kostenlos.",
          "<b>Möbel zu verschenken:</b> Sofa, Schreibtisch und Regal – nur Abholung, Samstag 9–12 Uhr.",
          "<b>Erste-Hilfe-Kurs</b> für den Führerschein – Samstag 8–16 Uhr, 40 €. Mit Bescheinigung.",
          "<b>Studentenjob:</b> Café im Zentrum sucht Aushilfe am Wochenende, 14 € pro Stunde, keine Erfahrung nötig.",
          "<b>Online-Kochkurs vegetarisch</b> – 5 Videos, jederzeit abrufbar, 29 €.",
          "<b>Wanderverein Edelweiß:</b> Anspruchsvolle Bergtouren für Erfahrene, jedes zweite Wochenende, Mitgliedsbeitrag 60 €/Jahr.",
          "<b>Computerhilfe für Senioren</b> – Wir erklären Smartphone, Tablet und E-Mail. Hausbesuche möglich. 20 € pro Stunde.",
          "<b>Gebrauchte Kinderfahrräder</b> – repariert und geprüft, ab 35 €. Fahrradladen Kettenblatt."
        ],
        items: [
          { q: "Ihr Großvater (78) möchte lernen, mit seinem neuen Handy Fotos zu verschicken.", a: "i" },
          { q: "Sie machen gerade den Führerschein und brauchen noch einen Nachweis über einen Erste-Hilfe-Kurs.", a: "e" },
          { q: "Sie haben bald ein Vorstellungsgespräch und möchten sich gut vorbereiten.", a: "b" },
          { q: "Sie haben gerade eine leere Wohnung und wenig Geld für Möbel.", a: "d" },
          { q: "Ihre Tochter (9) braucht ein Fahrrad, aber ein neues ist zu teuer.", a: "j" },
          { q: "Sie möchten am Sonntag mit Ihren Kindern (10 und 12) etwas draußen unternehmen.", a: "c" },
          { q: "Sie möchten in einem Kurs vor Ort Italienisch lernen.", a: "x", e: "Es gibt nur ein Spanisch-Tandem (a), keinen Italienischkurs." }
        ] },
      { title: "Teil 4 · Meinungen: Sollte das Handy in Schulen verboten werden?", type: "yn", start: 20,
        instr: "Lesen Sie die Texte 20–26. Wählen Sie: Ist die Person <b>für</b> ein Handyverbot in Schulen (Ja) oder <b>dagegen</b> (Nein)?",
        items: [
          { q: "<b>Petra, 45, Lehrerin:</b> Ich erlebe jeden Tag, wie Schüler in der Pause nur auf ihre Bildschirme starren, statt miteinander zu reden. Seit wir die Geräte morgens einsammeln, spielen die Kinder wieder Fußball. Für mich ist klar, was richtig ist.", a: true },
          { q: "<b>Murat, 17, Schüler:</b> Ein Verbot ist der falsche Weg. Wir sollen doch lernen, verantwortungsvoll mit Medien umzugehen. Das lernt man nicht, wenn man sie einfach wegnimmt.", a: false },
          { q: "<b>Sabine, 39, Mutter:</b> Zwar finde ich es beruhigend, dass mein Sohn mich im Notfall erreichen kann. Aber ehrlich gesagt überwiegen die Nachteile: Cybermobbing, Ablenkung, ständiger Druck. Die Schule sollte ein handyfreier Raum sein.", a: true },
          { q: "<b>Jörg, 52, Schulpsychologe:</b> Studien zeigen, dass schon die bloße Anwesenheit eines Smartphones die Konzentration senkt. Deshalb unterstütze ich klare Regeln, die private Handys im Unterricht ausschließen.", a: true },
          { q: "<b>Lina, 16, Schülerin:</b> Wir nutzen das Handy im Unterricht oft für Recherchen oder Vokabel-Apps. Ein Verbot würde gute Lernmöglichkeiten zerstören.", a: false },
          { q: "<b>Anton, 70, Großvater:</b> Früher hatten wir auch keine Handys und es ging uns gut. Trotzdem: Die Welt hat sich verändert, und Verbote haben noch nie ein Problem gelöst. Lieber sollten Lehrer und Eltern Vorbilder sein.", a: false },
          { q: "<b>Dana, 33, IT-Beraterin:</b> Ich arbeite den ganzen Tag mit digitalen Medien und weiß, wie süchtig sie machen. Kinder sind dagegen nicht geschützt. Ich wäre froh, wenn Schulen konsequent handyfrei wären.", a: true }
        ] },
      { title: "Teil 5 · Hausordnung", type: "mc", start: 27,
        instr: "Lesen Sie die Aufgaben 27–30 und den Text dazu. Wählen Sie die richtige Lösung a, b oder c.",
        text: `<div class="sign" style="text-align:left"><b>Benutzungsordnung der Stadtbibliothek</b><br><br>
          <b>Ausweis:</b> Für die Ausleihe benötigen Sie einen Bibliotheksausweis. Er kostet für Erwachsene 15 € pro Jahr. Kinder, Jugendliche bis 18 Jahre und Studierende erhalten ihn kostenlos.<br>
          <b>Leihfristen:</b> Bücher können vier Wochen ausgeliehen werden, DVDs und Spiele eine Woche. Eine Verlängerung ist online zweimal möglich, wenn keine Vormerkung vorliegt.<br>
          <b>Gebühren:</b> Bei Überschreitung der Leihfrist berechnen wir 0,50 € pro Medium und Öffnungstag. Für verlorene oder beschädigte Medien müssen Sie Ersatz leisten.<br>
          <b>Aufenthalt:</b> Essen ist in den Lesesälen nicht gestattet; Getränke in verschließbaren Flaschen sind erlaubt. Bitte schalten Sie Ihr Handy auf lautlos. Telefonieren ist nur im Eingangsbereich möglich.</div>`,
        items: [
          { q: "Wer muss für den Ausweis bezahlen?", o: ["eine Studentin, 24", "ein Schüler, 16", "eine Lehrerin, 35"], a: 2 },
          { q: "Eine DVD …", o: ["kann man eine Woche ausleihen.", "kann man vier Wochen behalten.", "kann man nicht verlängern."], a: 0 },
          { q: "Wenn man ein Buch zu spät zurückbringt, …", o: ["muss man ein neues Buch kaufen.", "verliert man den Ausweis.", "zahlt man eine Gebühr pro Tag."], a: 2 },
          { q: "Im Lesesaal darf man …", o: ["Wasser aus einer Flasche trinken.", "ein Brötchen essen.", "leise telefonieren."], a: 0 }
        ] }
    ]
  },
  /* ---------------------------------------------------------- HÖREN */
  hoeren: {
    title: "Hören", time: 40,
    intro: "Four parts. Teil 1 and 4: you hear the texts twice. Teil 2 and 3: once.",
    parts: [
      { title: "Teil 1 · Kurze Texte", type: "mc", plays: 2,
        instr: "Sie hören fünf kurze Texte. Zu jedem Text lösen Sie zwei Aufgaben. Sie hören jeden Text zweimal.",
        items: [
          { q: "Text 1: Herr Neumann soll die Werkstatt zurückrufen.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "F", t: "Guten Tag, Herr Neumann, hier ist das Autohaus Berger. Bei der Inspektion haben wir gesehen, dass die Bremsen erneuert werden müssen. Das kostet ungefähr dreihundertzwanzig Euro. Wenn Sie einverstanden sind, müssen Sie nichts tun, dann machen wir das gleich. Ihr Auto ist dann morgen Nachmittag fertig." }],
            e: "Wenn er einverstanden ist, muss er nichts tun." },
          { q: "Text 1: Wann ist das Auto fertig?", o: ["heute Nachmittag", "morgen früh", "morgen Nachmittag"], a: 2 },
          { q: "Text 2: Die Sendung informiert über Verkehrsprobleme.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "N", t: "Und nun die Verkehrsmeldungen. Auf der A drei zwischen Würzburg und Nürnberg gibt es nach einem Unfall zwölf Kilometer Stau. Die Polizei empfiehlt, die Autobahn bei Kitzingen zu verlassen. Auf der A neun ist die Baustelle bei Ingolstadt seit heute Morgen beendet." }] },
          { q: "Text 2: Was empfiehlt die Polizei?", o: ["auf der A3 zu bleiben", "bei Kitzingen abzufahren", "die A9 zu meiden"], a: 1 },
          { q: "Text 3: Die Frau ruft an, um einen Termin abzusagen.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "F", t: "Hallo Johanna, hier ist Silke. Du, wegen Freitag: Das Restaurant hat angerufen, unser Tisch ist erst um acht frei, nicht um sieben. Sollen wir vorher noch etwas trinken gehen? Dann treffen wir uns um halb sieben in der Bar am Markt. Schreib mir einfach kurz." }],
            e: "Sie verschiebt den Termin, sie sagt ihn nicht ab." },
          { q: "Text 3: Was schlägt Silke vor?", o: ["sich vorher in einer Bar zu treffen", "ein anderes Restaurant zu suchen", "am Samstag essen zu gehen"], a: 0 },
          { q: "Text 4: Im Museum gibt es heute eine besondere Führung.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "N", t: "Liebe Besucherinnen und Besucher, heute um fünfzehn Uhr bietet unser Museum eine Sonderführung mit dem Kurator der Ausstellung „Licht und Farbe“ an. Die Teilnahme ist kostenlos, die Teilnehmerzahl ist aber auf zwanzig Personen begrenzt. Bitte melden Sie sich an der Kasse im Erdgeschoss an." }] },
          { q: "Text 4: Was müssen Besucher tun?", o: ["eine Karte kaufen", "sich an der Kasse anmelden", "um 15 Uhr im Erdgeschoss warten"], a: 1 },
          { q: "Text 5: Morgen wird es wärmer als heute.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "N", t: "Das Wetter: Heute bleibt es sonnig bei bis zu achtundzwanzig Grad. In der Nacht ziehen von Westen Gewitter auf. Morgen ist es deutlich kühler mit Höchstwerten um neunzehn Grad, und es regnet immer wieder." }] },
          { q: "Text 5: Wie wird das Wetter morgen?", o: ["sonnig und heiß", "kühl und regnerisch", "Schnee im Westen"], a: 1 }
        ] },
      { title: "Teil 2 · Führung", type: "mc", plays: 1, start: 11,
        instr: "Sie nehmen an einer Führung durch eine Schokoladenfabrik teil. Sie hören den Text einmal. Wählen Sie für die Aufgaben 11–15 die richtige Lösung a, b oder c.",
        audio: [
          { who: "F", t: "Herzlich willkommen in der Schokoladenmanufaktur Sommer! Mein Name ist Claudia Fink und ich begleite Sie heute durch unseren Betrieb." },
          { who: "F", t: "Unsere Firma wurde neunzehnhundertzweiundzwanzig von Wilhelm Sommer gegründet. Damals war es eine kleine Konditorei, heute arbeiten hier hundertvierzig Menschen. Die Firma ist aber immer noch ein Familienunternehmen, geleitet von der Urenkelin des Gründers." },
          { who: "F", t: "Unseren Kakao kaufen wir direkt bei Kooperativen in Ecuador und Ghana. Wir zahlen den Bauern einen fairen Preis, der deutlich über dem Weltmarktpreis liegt." },
          { who: "F", t: "Wir gehen jetzt in die Produktion. Bitte setzen Sie die Haarnetze auf, die Sie am Eingang bekommen haben. Fotografieren ist hier leider nicht erlaubt, das bitte ich zu beachten." },
          { who: "F", t: "Am Ende der Führung können Sie in unserer Probierstube alle Sorten kosten. Und im Fabrikladen bekommen Besucher heute zwanzig Prozent Rabatt auf alle Produkte." }
        ],
        items: [
          { q: "Die Firma …", o: ["gehört heute einem internationalen Konzern.", "wird immer noch von der Familie geführt.", "hat nur wenige Mitarbeiter."], a: 1 },
          { q: "Der Kakao …", o: ["kommt direkt von Bauern-Kooperativen.", "wird auf dem Weltmarkt gekauft.", "wird in Deutschland angebaut."], a: 0 },
          { q: "In der Produktion müssen die Besucher …", o: ["ihre Handys abgeben.", "ein Haarnetz tragen.", "Schutzschuhe anziehen."], a: 1 },
          { q: "In der Produktion …", o: ["darf man fotografieren.", "darf man Schokolade probieren.", "darf man keine Fotos machen."], a: 2 },
          { q: "Heute bekommen Besucher …", o: ["eine kostenlose Tafel Schokolade.", "Rabatt im Fabrikladen.", "einen Gutschein für eine Führung."], a: 1 }
        ] },
      { title: "Teil 3 · Gespräch", type: "rf", plays: 1, start: 16,
        instr: "Sie sitzen in einem Café und hören, wie sich zwei Bekannte unterhalten. Sie hören das Gespräch einmal. Sind die Aussagen 16–22 richtig oder falsch?",
        audio: [
          { who: "M", t: "Hey Lara! Lange nicht gesehen. Wie geht's dir?" },
          { who: "F", t: "Hallo Felix! Ganz gut, danke, nur ein bisschen müde. Ich habe vor zwei Monaten eine neue Stelle angefangen, in einem Krankenhaus in Mainz." },
          { who: "M", t: "In Mainz? Fährst du da jeden Tag hin?" },
          { who: "F", t: "Ja, mit dem Zug. Das dauert nur vierzig Minuten. Und im Zug kann ich lesen. Umziehen will ich nicht, meine ganze Familie wohnt ja hier in Frankfurt." },
          { who: "M", t: "Und gefällt dir die Arbeit?" },
          { who: "F", t: "Sehr! Ich arbeite jetzt auf der Kinderstation. Das ist anstrengend, aber man bekommt so viel zurück. Nur die Nachtdienste sind hart." },
          { who: "M", t: "Das kann ich mir vorstellen. Bei mir gibt es auch Neuigkeiten: Ich mache eine Weltreise! Im September geht es los, ein halbes Jahr." },
          { who: "F", t: "Wahnsinn! Und dein Job?" },
          { who: "M", t: "Mein Chef war zum Glück einverstanden. Ich nehme unbezahlten Urlaub und kann danach zurückkommen." },
          { who: "F", t: "Toll! Schick mir unbedingt Fotos." }
        ],
        items: [
          { q: "Lara hat vor Kurzem eine neue Arbeit begonnen.", a: true },
          { q: "Lara möchte nach Mainz umziehen.", a: false },
          { q: "Die Fahrt zur Arbeit dauert weniger als eine Stunde.", a: true },
          { q: "Lara arbeitet mit Kindern.", a: true },
          { q: "Lara findet die Nachtdienste einfach.", a: false },
          { q: "Felix reist ein Jahr lang um die Welt.", a: false, e: "ein halbes Jahr" },
          { q: "Felix hat seinen Job gekündigt.", a: false, e: "Er nimmt unbezahlten Urlaub." }
        ] },
      { title: "Teil 4 · Radiodiskussion", type: "match", plays: 2, start: 23,
        instr: "Sie hören eine Diskussion im Radio zum Thema „Vier-Tage-Woche“. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Ordnen Sie die Aussagen 23–30 zu: Wer sagt was?",
        options: ["die Moderatorin", "Herr Kessler (Unternehmer)", "Frau Doğan (Gewerkschaft)"],
        audio: [
          { who: "N", t: "Willkommen zu unserer Sendung „Pro und Contra“. Unser Thema heute: die Vier-Tage-Woche. Bei mir im Studio sind Herr Kessler, Inhaber einer Softwarefirma, und Frau Doğan von der Gewerkschaft. Herr Kessler, Sie haben die Vier-Tage-Woche in Ihrer Firma vor einem Jahr eingeführt. Warum?" },
          { who: "M", t: "Wir hatten große Probleme, Fachkräfte zu finden. Seit wir die Vier-Tage-Woche anbieten, bekommen wir dreimal so viele Bewerbungen. Und die Produktivität ist nicht gesunken, im Gegenteil." },
          { who: "N", t: "Frau Doğan, die Gewerkschaften fordern ja schon lange kürzere Arbeitszeiten. Sind Sie zufrieden?" },
          { who: "F", t: "Grundsätzlich ja. Aber wichtig ist: Die Vier-Tage-Woche darf nicht bedeuten, dass man an vier Tagen zehn Stunden arbeitet. Das macht krank. Wir wollen weniger Stunden bei gleichem Lohn." },
          { who: "M", t: "Da muss ich widersprechen. Nicht jede Branche kann sich das leisten. In einem Krankenhaus oder in der Pflege funktioniert das nicht so einfach." },
          { who: "N", t: "Das ist ein wichtiger Punkt. Wie sehen Sie das, Frau Doğan?" },
          { who: "F", t: "Gerade in der Pflege sind viele Menschen erschöpft. Wenn die Arbeitsbedingungen besser werden, kommen vielleicht auch Leute zurück, die den Beruf verlassen haben." },
          { who: "N", t: "Zum Schluss: Wird die Vier-Tage-Woche in zehn Jahren normal sein?" },
          { who: "M", t: "In meiner Branche bestimmt. Insgesamt glaube ich aber, es wird viele verschiedene Modelle geben." },
          { who: "F", t: "Ich hoffe es. Wer ausgeruht ist, wird seltener krank. Davon profitieren am Ende auch die Arbeitgeber." }
        ],
        items: [
          { q: "Die Gewerkschaften verlangen seit Langem kürzere Arbeitszeiten.", a: "a", e: "Die Moderatorin sagt: „Die Gewerkschaften fordern ja schon lange kürzere Arbeitszeiten.“" },
          { q: "Die Vier-Tage-Woche hilft, neue Mitarbeiter zu gewinnen.", a: "b" },
          { q: "Lange Arbeitstage sind schlecht für die Gesundheit.", a: "c" },
          { q: "Der Lohn soll bei kürzerer Arbeitszeit gleich bleiben.", a: "c" },
          { q: "Nicht alle Branchen können die Vier-Tage-Woche einführen.", a: "b" },
          { q: "Bessere Bedingungen könnten Pflegekräfte zurückholen.", a: "c" },
          { q: "Es wird in Zukunft unterschiedliche Arbeitszeitmodelle geben.", a: "b" },
          { q: "Auch die Unternehmen haben Vorteile, wenn die Beschäftigten erholt sind.", a: "c" }
        ]
        }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 60,
    intro: "Three tasks: an informal e-mail (~80 words), an opinion in an online forum (~80 words), and a short formal message (~40 words).",
    parts: [
      { title: "Aufgabe 1 · E-Mail an einen Freund (ca. 80 Wörter)", type: "write", words: "80", greeting: true, informal: true,
        task: "Sie haben letzte Woche an einem Sprachkurs im Ausland teilgenommen. Ihr Freund Daniel möchte nächstes Jahr auch so einen Kurs machen. Schreiben Sie Daniel eine E-Mail.",
        points: ["Beschreiben Sie: Wie war der Kurs?", "Begründen Sie: Was hat Ihnen besonders gut gefallen?", "Machen Sie Daniel einen Vorschlag, wie er einen guten Kurs findet."],
        model: "Lieber Daniel,\nich bin gerade aus Wien zurück und muss dir unbedingt von meinem Sprachkurs erzählen! Der Kurs war intensiv: Wir hatten jeden Tag vier Stunden Unterricht und am Nachmittag ein Freizeitprogramm. Besonders gut hat mir gefallen, dass ich bei einer Gastfamilie gewohnt habe, denn so musste ich auch abends Deutsch sprechen. Wenn du einen guten Kurs suchst, solltest du im Internet Bewertungen lesen und auf kleine Gruppen achten. Ich kann dir auch die Adresse von meiner Schule schicken.\nViele Grüße\nSofia" },
      { title: "Aufgabe 2 · Meinung im Forum (ca. 80 Wörter)", type: "write", words: "80",
        task: "Sie haben im Fernsehen eine Diskussionssendung zum Thema „Sollten Kinder schon in der Grundschule ein eigenes Smartphone haben?“ gesehen. Im Online-Gästebuch der Sendung finden Sie folgende Meinung:<blockquote>„Ein Smartphone gehört nicht in Kinderhände. Kinder sollten draußen spielen und echte Freunde treffen.“ – Monika</blockquote>Schreiben Sie nun Ihre Meinung (ca. 80 Wörter).",
        model: "Ich kann Monika teilweise zustimmen. Es stimmt, dass Kinder viel draußen spielen und echte Freunde treffen sollten. Trotzdem finde ich ein Verbot nicht sinnvoll. Ein Handy kann zum Beispiel für die Sicherheit wichtig sein, wenn ein Kind allein zur Schule geht. Außerdem müssen Kinder lernen, verantwortungsvoll mit Medien umzugehen. Meiner Meinung nach sollten Eltern klare Regeln machen: Das Handy gibt es nur für eine Stunde am Tag und nie beim Essen. So haben Kinder die Vorteile, aber nicht die Nachteile." },
      { title: "Aufgabe 3 · Formelle Nachricht (ca. 40 Wörter)", type: "write", words: "40", greeting: true, formal: true,
        task: "Sie haben morgen einen Termin bei Ihrer Ärztin, Frau Dr. Wolf. Sie können aber nicht kommen. Schreiben Sie der Praxis eine E-Mail: Entschuldigen Sie sich höflich, erklären Sie den Grund und bitten Sie um einen neuen Termin.",
        model: "Sehr geehrte Frau Dr. Wolf,\nleider kann ich meinen Termin morgen um 10 Uhr nicht wahrnehmen, weil ich kurzfristig eine Dienstreise machen muss. Das tut mir sehr leid. Könnten Sie mir bitte einen neuen Termin in der nächsten Woche geben?\nMit freundlichen Grüßen\nPeter Novak" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "Three parts: plan something with a partner, give a short presentation, and react to feedback and questions.",
    parts: [
      { title: "Teil 1 · Gemeinsam etwas planen", type: "speak", prep: 2, talk: 3,
        task: "Ein Kollege aus Ihrer Firma, Herr Albers, geht in Rente. Sie möchten mit Ihrem Gesprächspartner / Ihrer Gesprächspartnerin eine Abschiedsfeier organisieren. Sprechen Sie über die Punkte unten, machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihres Partners. Planen und entscheiden Sie gemeinsam, was Sie tun möchten.",
        points: ["Wann und wo feiern?", "Wen einladen?", "Essen und Getränke?", "Geschenk?"],
        phrases: ["Was hältst du davon, wenn wir …?", "Ich schlage vor, dass …", "Das ist eine gute Idee, aber …", "Wie wäre es, wenn …?", "Ich bin nicht sicher, ob …", "Einverstanden! Dann kümmere ich mich um …", "Und du könntest …"],
        examiner: [{ who: "M", t: "Also, wir müssen die Feier für Herrn Albers planen. Ich dachte, wir könnten im Büro feiern. Was meinst du?" }],
        model: "– Ich finde, das Büro ist ein bisschen langweilig. Was hältst du davon, wenn wir in das italienische Restaurant um die Ecke gehen?\n– Gute Idee, aber das ist vielleicht zu teuer für alle. Wie wäre es mit einem Buffet im Besprechungsraum?\n– Einverstanden. Dann laden wir die ganze Abteilung und seine Frau ein.\n– Und als Geschenk? Herr Albers wandert doch gern. Vielleicht ein Gutschein für ein Wanderhotel?\n– Super! Ich sammle das Geld und kümmere mich um den Gutschein. Kannst du das Buffet bestellen?\n– Ja, mache ich. Dann feiern wir am Freitag, den 30., um 15 Uhr." },
      { title: "Teil 2 · Ein Thema präsentieren", type: "speak", prep: 3, talk: 4,
        task: "Wählen Sie ein Thema (A oder B) und halten Sie eine kurze Präsentation (ca. 3 Minuten). Thema A: <b>„Leben auf dem Land oder in der Stadt?“</b> · Thema B: <b>„Arbeiten im Homeoffice – ja oder nein?“</b>. Ihre Präsentation hat fünf Folien (das Modell unten ist zu Thema A):",
        points: ["Folie 1: Thema vorstellen und Struktur nennen", "Folie 2: Ihre persönlichen Erfahrungen", "Folie 3: Die Situation in Ihrem Heimatland", "Folie 4: Vor- und Nachteile, Ihre Meinung", "Folie 5: Abschluss und Dank"],
        phrases: ["Ich möchte euch heute etwas über … erzählen.", "Meine Präsentation besteht aus vier Teilen: Zuerst …, dann …", "Ich habe selbst … erlebt.", "In meinem Heimatland ist es so, dass …", "Ein Vorteil ist …, ein Nachteil ist …", "Meiner Meinung nach …", "Zum Schluss möchte ich sagen, dass …", "Vielen Dank für eure Aufmerksamkeit. Habt ihr Fragen?"],
        model: "Ich möchte heute über das Thema „Leben auf dem Land oder in der Stadt?“ sprechen. Zuerst erzähle ich von meinen Erfahrungen, dann beschreibe ich die Situation in Brasilien, und am Ende nenne ich Vor- und Nachteile.\nIch bin in einem kleinen Dorf aufgewachsen und wohne jetzt in Hamburg. Am Anfang war die Stadt für mich sehr laut und hektisch.\nIn Brasilien ziehen viele junge Menschen in die großen Städte, weil es dort mehr Arbeit gibt. Deshalb sind die Städte sehr voll und die Mieten hoch.\nDie Stadt hat viele Vorteile: Man hat mehr Jobs, Kultur und öffentliche Verkehrsmittel. Ein Nachteil ist aber, dass das Leben teuer ist. Auf dem Land ist die Natur schöner und es ist ruhiger, aber man braucht ein Auto. Meiner Meinung nach ist eine kleine Stadt die beste Lösung.\nZum Schluss: Wo man glücklich ist, hängt von der Lebensphase ab. Vielen Dank fürs Zuhören!" },
      { title: "Teil 3 · Über ein Thema sprechen (Fragen und Feedback)", type: "speak", prep: 0, talk: 2,
        task: "Ihr Partner / Ihre Partnerin hat eine Präsentation zu Thema B („Arbeiten im Homeoffice“) gehalten. Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie dann die Frage der Prüferin zu Ihrer eigenen Präsentation (Thema A).",
        points: ["Rückmeldung zur Präsentation geben", "eine Frage stellen", "auf eine Frage antworten"],
        phrases: ["Vielen Dank für deine interessante Präsentation.", "Besonders interessant fand ich …", "Ich hätte eine Frage: …", "Das ist eine gute Frage. Ich denke, …", "Da bin ich nicht ganz sicher, aber …"],
        examiner: [{ who: "F", t: "Sie haben gesagt, auf dem Land braucht man ein Auto. Könnten Sie sich vorstellen, ohne Auto auf dem Land zu leben?" }],
        model: "Vielen Dank für deine Präsentation, das Thema war sehr interessant. Besonders spannend fand ich, wie du über das Arbeiten von zu Hause gesprochen hast. Ich hätte eine Frage: Wie viele Tage pro Woche arbeitest du selbst im Homeoffice?\n– Das ist eine gute Frage. Ohne Auto auf dem Land zu leben, ist schwierig, aber nicht unmöglich. Wenn es einen guten Bus gibt und man ein E-Bike hat, könnte ich mir das vorstellen. Für den Einkauf gibt es heute auch Lieferdienste." }
    ]
  }
  }
};
