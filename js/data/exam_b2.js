/* =========================================================
   Mock exam B2 – original tasks modelled on the structure of
   the Goethe-Zertifikat B2. Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS.B2 = {
  level: "B2", set: 1,
  title: "Übungstest B2 · Modellsatz 1",
  pass: 60,
  intro: "Four modules like the real B2 exam: Lesen (65 min), Hören (~40 min), Schreiben (75 min), Sprechen (~15 min, with a partner). Topics: work and careers, society, science, media, environment, education.",
  tips: [
    "<b>Lesen Teil 2 (gap text):</b> check the words <i>around</i> each gap: pronouns (dies, sie, dabei), connectors (jedoch, daher) and repeated nouns show which sentence fits.",
    "<b>Lesen Teil 3:</b> the answers follow the order of the text. Wrong options often use words from the text with a different meaning.",
    "<b>Hören Teil 1:</b> you hear each text <b>only once</b>. Read both questions before you listen.",
    "<b>Schreiben Teil 1:</b> ~150 words, four points, <b>in your own order</b>. Use a clear structure: introduction, argument, counter-argument, conclusion.",
    "<b>Schreiben Teil 2:</b> formal register, all four points in a sensible order, a polite request, and greeting/closing.",
    "<b>Sprechen:</b> in the discussion, react to your partner (<i>Da stimme ich zu, aber …</i>) – it's not two monologues."
  ],
  modules: {
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 65,
    intro: "Five parts: opinions, a gap text, an article with questions, comments with headlines, and a set of rules.",
    parts: [
      { title: "Teil 1 · Vier Meinungen", type: "match",
        instr: "Sie lesen in einem Forum Beiträge zum Thema <b>„Sollte man im Urlaub erreichbar sein?“</b>. Auf welche Person (a–d) treffen die Aussagen 1–9 zu? Die Personen können mehrmals gewählt werden.",
        text: `<p><b>a · Gregor:</b> Als Abteilungsleiter in einem mittelständischen Betrieb kann ich mir nicht leisten, zwei Wochen komplett abzutauchen. Ich schaue morgens zehn Minuten in mein Postfach, beantworte das Dringendste und habe dann den Rest des Tages frei. Das ist für mich entspannter, als nach dem Urlaub vor 600 ungelesenen Mails zu sitzen. Meine Familie hat sich daran gewöhnt.</p>
          <p><b>b · Yasemin:</b> Ich habe jahrelang im Urlaub gearbeitet und irgendwann einen Burn-out bekommen. Heute schalte ich das Diensthandy am letzten Arbeitstag aus und lege es in die Schublade. Mein Arbeitgeber unterstützt das ausdrücklich, es gibt eine klare Vertretungsregelung. Wenn ein Unternehmen ohne einen einzelnen Mitarbeiter nicht zwei Wochen funktioniert, ist das ein Organisationsproblem.</p>
          <p><b>c · Henrik:</b> Ich bin selbstständig und habe keine Vertretung. Wenn ich nicht erreichbar bin, verliere ich Kunden. Ich habe allerdings gelernt, klare Erwartungen zu formulieren: In meiner Abwesenheitsnotiz steht, dass ich nur in Notfällen und nur werktags zwischen 17 und 18 Uhr antworte. Erstaunlicherweise respektieren das fast alle.</p>
          <p><b>d · Ute:</b> In Frankreich gibt es ein „Recht auf Nichterreichbarkeit“. So etwas bräuchten wir auch in Deutschland, und zwar gesetzlich geregelt. Solange es nur auf freiwilliger Basis funktioniert, fühlen sich gerade junge Beschäftigte unter Druck gesetzt, ständig verfügbar zu sein, um ihre Karriere nicht zu gefährden.</p>`,
        options: ["Gregor", "Yasemin", "Henrik", "Ute"],
        items: [
          { q: "Wer hat negative gesundheitliche Erfahrungen gemacht?", a: "b" },
          { q: "Wer fordert eine gesetzliche Lösung?", a: "d" },
          { q: "Wer findet kurze tägliche Kontrolle weniger belastend als die Arbeit danach?", a: "a" },
          { q: "Wer legt feste Zeiten für die Erreichbarkeit fest?", a: "c" },
          { q: "Wer sieht die Verantwortung bei der Organisation des Unternehmens?", a: "b" },
          { q: "Wer verweist auf ein anderes Land als Vorbild?", a: "d" },
          { q: "Wer hat niemanden, der ihn vertreten kann?", a: "c" },
          { q: "Wer glaubt, dass vor allem Berufseinsteiger Angst um ihre Karriere haben?", a: "d" },
          { q: "Wessen Angehörige haben sich mit der Situation abgefunden?", a: "a" }
        ] },
      { title: "Teil 2 · Lückentext", type: "match", start: 10,
        instr: "Lesen Sie den Text. Welcher Satz (a–h) passt in welche Lücke (10–15)? Zwei Sätze passen nicht.",
        text: `<h4>Warum wir so schlecht schätzen können, wie lange etwas dauert</h4>
          <p>Wer kennt das nicht: Für die Steuererklärung plant man einen Nachmittag ein, am Ende sind es drei Wochenenden. <b>(10)</b> ____ Psychologen nennen dieses Phänomen den „Planungsfehlschluss“. Er wurde bereits in den 1970er-Jahren von den Forschern Daniel Kahneman und Amos Tversky beschrieben.</p>
          <p>Bemerkenswert ist, dass der Fehler auch dann auftritt, wenn Menschen aus Erfahrung wissen, dass ähnliche Aufgaben früher länger gedauert haben. <b>(11)</b> ____ Wir stellen uns vor, wie alles reibungslos funktioniert, und blenden mögliche Störungen aus.</p>
          <p>In einer bekannten Studie wurden Studierende gefragt, wann sie ihre Abschlussarbeit fertigstellen würden. <b>(12)</b> ____ Tatsächlich brauchten sie im Durchschnitt 55 Tage – also deutlich länger als selbst im ungünstigsten Fall angenommen.</p>
          <p>Interessanterweise schätzen Außenstehende die Dauer oft realistischer ein. <b>(13)</b> ____ Sie orientieren sich eher an der Frage, wie lange vergleichbare Projekte anderer gedauert haben.</p>
          <p>Was hilft also gegen den Planungsfehlschluss? Experten empfehlen, große Aufgaben in kleine Schritte zu zerlegen. <b>(14)</b> ____ Außerdem lohnt es sich, Puffer einzuplanen – als Faustregel gilt, die geschätzte Zeit um die Hälfte zu verlängern.</p>
          <p>Ganz vermeiden lässt sich der Fehler wohl nie. <b>(15)</b> ____ Wer davon überzeugt ist, eine Aufgabe schaffen zu können, fängt sie überhaupt erst an.</p>`,
        options: [
          "Ihre durchschnittliche Schätzung lag bei 34 Tagen, im schlimmsten Fall rechneten sie mit 49 Tagen.",
          "Und bei Bauprojekten ist es nicht anders: Kaum ein Flughafen wird rechtzeitig fertig.",
          "Das liegt daran, dass wir bei der Planung vor allem an den idealen Ablauf denken.",
          "Für jeden Teilschritt lässt sich die Dauer genauer bestimmen.",
          "Sie sind emotional weniger beteiligt und neigen nicht zu übertriebenem Optimismus.",
          "Vielleicht ist das auch gut so, denn ein gewisser Optimismus motiviert.",
          "Deshalb sollte man am besten gar keine Zeitpläne mehr machen.",
          "Die Studierenden waren mit ihren Ergebnissen sehr zufrieden."
        ],
        items: [
          { q: "Lücke 10", a: "b" },
          { q: "Lücke 11", a: "c" },
          { q: "Lücke 12", a: "a" },
          { q: "Lücke 13", a: "e" },
          { q: "Lücke 14", a: "d" },
          { q: "Lücke 15", a: "f" }
        ],
        e: "Distractors: g contradicts the following advice; h does not fit any gap." },
      { title: "Teil 3 · Zeitungsartikel", type: "mc", start: 16,
        instr: "Lesen Sie den Text. Wählen Sie für die Aufgaben 16–21 die richtige Lösung a, b oder c.",
        text: `<h4>Die Rückkehr der Reparatur</h4>
          <p>Jahrzehntelang galt: Wenn etwas kaputtgeht, kauft man es neu. Reparaturen lohnten sich kaum, weil Ersatzteile teuer oder gar nicht erhältlich waren und viele Geräte so gebaut wurden, dass man sie nicht öffnen konnte. Doch dieser Trend kehrt sich langsam um. Seit 2024 schreibt eine EU-Richtlinie vor, dass Hersteller bestimmter Haushaltsgeräte Ersatzteile über viele Jahre bereithalten und Reparaturanleitungen zur Verfügung stellen müssen.</p>
          <p>Profitiert haben davon unter anderem die sogenannten Repair-Cafés. In diesen ehrenamtlich organisierten Treffpunkten helfen Freiwillige dabei, Toaster, Fahrräder oder Kleidung wieder instand zu setzen. Allein in Deutschland gibt es inzwischen mehr als tausend davon. „Viele Besucher kommen zunächst nur wegen eines kaputten Geräts“, berichtet Martina Ruhland, die ein Repair-Café in Kassel leitet. „Aber sie bleiben, weil sie die Atmosphäre schätzen und merken, dass sie selbst etwas können.“</p>
          <p>Auch einige Bundesländer haben die Bedeutung der Reparatur erkannt. In Thüringen und Sachsen etwa übernahm der Staat zeitweise die Hälfte der Reparaturkosten für Elektrogeräte bis zu einer bestimmten Höhe. Das Programm war so beliebt, dass die Mittel bereits nach wenigen Monaten aufgebraucht waren.</p>
          <p>Kritiker geben allerdings zu bedenken, dass Reparaturen nicht immer die umweltfreundlichere Lösung seien. Bei sehr alten Kühlschränken etwa könne ein neues, energiesparendes Gerät die Umwelt langfristig weniger belasten. Zudem fehle es dem Handwerk an Fachkräften: Wer heute einen Fernseher reparieren lassen möchte, wartet oft wochenlang auf einen Termin.</p>
          <p>Dennoch sind sich die meisten Experten einig, dass die Reparatur eine wichtige Rolle in einer Kreislaufwirtschaft spielt, in der Rohstoffe möglichst lange genutzt werden.</p>`,
        items: [
          { q: "Früher wurden Geräte selten repariert, weil …", o: ["Reparaturen oft unwirtschaftlich oder unmöglich waren.", "die Menschen kein Interesse an Technik hatten.", "Reparaturen gesetzlich verboten waren."], a: 0 },
          { q: "Die EU-Richtlinie verpflichtet Hersteller, …", o: ["alle Geräte kostenlos zu reparieren.", "Repair-Cafés zu finanzieren.", "Ersatzteile langfristig anzubieten."], a: 2 },
          { q: "Laut Martina Ruhland bleiben viele Besucher im Repair-Café, weil …", o: ["die Reparaturen dort kostenlos sind.", "sie dort neue Geräte kaufen können.", "sie die Gemeinschaft und das eigene Können erleben."], a: 2 },
          { q: "Das Förderprogramm in Thüringen und Sachsen …", o: ["war schnell ausgeschöpft.", "wurde von wenigen Menschen genutzt.", "bezahlte alle Reparaturen vollständig."], a: 0 },
          { q: "Kritiker meinen, dass …", o: ["Reparaturen immer zu teuer sind.", "Repair-Cafés dem Handwerk schaden.", "ein Neukauf in manchen Fällen ökologisch sinnvoller ist."], a: 2 },
          { q: "Ein Problem für Reparaturen ist auch, dass …", o: ["es zu wenige qualifizierte Handwerker gibt.", "Fernseher nicht mehr verkauft werden.", "die Kunden zu ungeduldig sind."], a: 0 }
        ] },
      { title: "Teil 4 · Meinungsäußerungen", type: "match", start: 22,
        instr: "Sie lesen in einer Zeitschrift Meinungsäußerungen zu einem Artikel über <b>Homeschooling</b> (Unterricht zu Hause statt in der Schule – in Deutschland verboten). Welche Äußerung (a–g) passt zu welcher Überschrift (22–27)? <b>Eine Äußerung passt nicht.</b>",
        options: [
          "Natürlich lernen Kinder auch zu Hause Mathe und Lesen. Aber wo sollen sie lernen, mit Menschen auszukommen, die ganz anders denken als ihre Eltern? Die Schule ist der Ort, an dem man Konflikte aushalten und Kompromisse schließen lernt. – <i>Ralf, Bremen</i>",
          "Die Schulpflicht sorgt dafür, dass Lehrkräfte Kinder regelmäßig sehen und merken, wenn zu Hause etwas nicht stimmt. Ohne diesen Kontakt würden Fälle von Vernachlässigung noch später entdeckt. – <i>Dr. Peter M., Kinderarzt, Halle</i>",
          "Ich finde die Diskussion etwas abgehoben. In unserem Dorf fährt seit zwei Jahren kein Schulbus mehr, die Kinder sind jeden Tag über eine Stunde unterwegs. Bevor wir über Unterricht zu Hause reden, sollten wir dafür sorgen, dass alle Kinder ihre Schule gut erreichen. – <i>Monika, Uckermark</i>",
          "In Österreich, Großbritannien und vielen anderen Ländern ist häuslicher Unterricht erlaubt, und es gibt jährliche Prüfungen, die den Lernfortschritt kontrollieren. Diese Länder haben keine schlechteren Bildungsergebnisse als wir. – <i>Nadja, Passau</i>",
          "Ich unterrichte seit zwanzig Jahren. Selbst gebildete Eltern unterschätzen, wie viel Fachwissen dazugehört, Kindern Inhalte altersgerecht zu vermitteln. Das ist ein Beruf, den man studieren muss. – <i>Sabine, Gymnasiallehrerin, Kiel</i>",
          "Während der Schulschließungen in der Pandemie haben wir alle erlebt, wie schwer Unterricht zu Hause ist: Eltern zwischen Homeoffice und Hausaufgabenhilfe, Kinder ohne Struktur. Ich war froh, als meine Kinder endlich wieder in die Schule durften. – <i>Jana, Dortmund</i>",
          "Wir sind beide Akademiker, haben Zeit und Ideen, um unsere Kinder individuell zu fördern. Warum zwingt uns der Staat, sie in eine überfüllte Klasse mit dreißig Kindern zu schicken? – <i>Familie Lorenz, Leipzig</i>"
        ],
        items: [
          { q: "Andere Staaten zeigen, dass es auch anders geht", a: "d" },
          { q: "Unterrichten erfordert eine professionelle Ausbildung", a: "e" },
          { q: "Engagierte Eltern sollten selbst entscheiden dürfen", a: "g" },
          { q: "In der Schule lernt man auch, mit Unterschieden umzugehen", a: "a" },
          { q: "Eine Ausnahmesituation hat die Grenzen gezeigt", a: "f" },
          { q: "Die Schule als Schutz für gefährdete Kinder", a: "b" }
        ],
        e: "Äußerung c passt zu keiner Überschrift: Sie spricht über den Schulweg auf dem Land, nicht über Homeschooling." },
      { title: "Teil 5 · Regeln", type: "match", start: 28,
        instr: "Sie möchten einen Online-Sprachkurs buchen und lesen die Teilnahmebedingungen. Welche Überschrift (a–g) passt zu welchem Paragrafen (28–30)? <b>Vier Überschriften werden nicht gebraucht.</b>",
        text: `<div class="sign" style="text-align:left">
          <p><b>§ 28</b> Die Kursgebühr ist spätestens zwei Wochen vor Kursbeginn zu überweisen. Bei Zahlung bis vier Wochen vor Kursbeginn gewähren wir einen Frühbucherrabatt von 10 %. Eine Zahlung in Raten ist nach Absprache möglich.</p>
          <p><b>§ 29</b> Eine kostenlose Abmeldung ist bis 14 Tage vor Kursbeginn möglich. Bei späterer Abmeldung werden 50 % der Gebühr fällig. Wird eine Ersatzperson gestellt, entstehen keine Kosten.</p>
          <p><b>§ 30</b> Wer an mindestens 80 % der Unterrichtseinheiten teilnimmt und den Abschlusstest besteht, erhält ein Zertifikat. Fehlzeiten können durch das Nachholen der Aufgaben auf der Lernplattform ausgeglichen werden.</p></div>`,
        options: ["Haftung", "Rücktritt vom Vertrag", "Vertragsabschluss", "Teilnahmebescheinigung", "Kursdauer und Unterrichtszeiten", "Zahlungsbedingungen", "Technische Voraussetzungen"],
        items: [
          { q: "§ 28", a: "f" },
          { q: "§ 29", a: "b" },
          { q: "§ 30", a: "d" }
        ] }
    ]
  },
  /* ---------------------------------------------------------- HÖREN */
  hoeren: {
    title: "Hören", time: 40,
    intro: "Four parts. Teil 1 and 3: you hear each text once. Teil 2 and 4: twice.",
    parts: [
      { title: "Teil 1 · Kurze Texte", type: "mc", plays: 1,
        instr: "Sie hören fünf kurze Texte. Zu jedem Text lösen Sie zwei Aufgaben. Sie hören jeden Text einmal.",
        items: [
          { q: "Text 1: Die Sprecherin informiert über eine Änderung im Fahrplan.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "N", t: "Liebe Fahrgäste, aufgrund von Bauarbeiten zwischen Göttingen und Kassel verkehren die Züge der Linie RE neun vom kommenden Montag bis einschließlich Freitag nur im Zweistundentakt. Zwischen den Zügen richten wir einen Ersatzverkehr mit Bussen ein. Bitte beachten Sie, dass die Busse etwa dreißig Minuten länger brauchen. Fahrräder können in den Bussen leider nicht mitgenommen werden." }] },
          { q: "Text 1: Was gilt für Fahrgäste mit Fahrrad?", o: ["Sie dürfen nicht im Bus fahren.", "Sie müssen eine Extra-Fahrkarte kaufen.", "Sie können ihr Fahrrad im Bus nicht mitnehmen."], a: 2 },
          { q: "Text 2: Der Mann ist mit seiner neuen Wohnung zufrieden.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "M", t: "Ja, also ich bereue den Umzug aufs Land überhaupt nicht. Klar, ich brauche jetzt ein Auto, und der nächste Supermarkt ist acht Kilometer entfernt. Aber dafür zahle ich für eine Wohnung mit Garten weniger als früher für zwei Zimmer in der Stadt. Und seit ich drei Tage pro Woche im Homeoffice arbeite, spielt die Entfernung zur Firma kaum noch eine Rolle." }] },
          { q: "Text 2: Warum ist die Entfernung zur Firma kein großes Problem?", o: ["Er arbeitet oft von zu Hause.", "Er hat einen Firmenwagen.", "Er fährt mit dem Zug."], a: 0 },
          { q: "Text 3: Die Wissenschaftlerin hält die Ergebnisse der Studie für endgültig.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "F", t: "Unsere Untersuchung deutet darauf hin, dass Kinder, die regelmäßig musizieren, sich besser konzentrieren können. Allerdings muss man vorsichtig sein: Kinder, die ein Instrument lernen, kommen oft aus Familien, die auch sonst viel in Bildung investieren. Ob die Musik selbst die Ursache ist, müssen weitere Studien zeigen." }] },
          { q: "Text 3: Was ist laut der Wissenschaftlerin unklar?", o: ["ob Musik wirklich die Ursache für die bessere Konzentration ist", "ob Kinder gern musizieren", "welche Instrumente am besten sind"], a: 0 },
          { q: "Text 4: Die Anruferin möchte einen Termin verschieben.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "F", t: "Guten Tag, hier spricht Katrin Ebert von der Firma Hansen Logistik. Ich rufe wegen Ihrer Bewerbung als Projektkoordinator an. Wir würden Sie sehr gern zu einem Vorstellungsgespräch einladen. Hätten Sie am Dienstag, dem vierzehnten, um zehn Uhr Zeit? Bitte bestätigen Sie den Termin kurz per E-Mail und bringen Sie Ihre Arbeitszeugnisse im Original mit." }],
            e: "Sie lädt zu einem Termin ein." },
          { q: "Text 4: Was soll der Bewerber mitbringen?", o: ["einen Lebenslauf", "ein Foto", "die Original-Arbeitszeugnisse"], a: 2 },
          { q: "Text 5: In dem Beitrag geht es um einen neuen Trend in der Arbeitswelt.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "N", t: "Immer mehr Unternehmen setzen auf sogenannte Jobsharing-Modelle, bei denen sich zwei Personen eine Führungsposition teilen. Nach einer aktuellen Umfrage bieten bereits zwölf Prozent der großen Unternehmen in Deutschland diese Möglichkeit an. Besonders gefragt ist das Modell bei Eltern, die Karriere und Familie verbinden möchten. Kritiker bemängeln jedoch einen höheren Abstimmungsaufwand." }] },
          { q: "Text 5: Welchen Nachteil nennen Kritiker?", o: ["Die Partner müssen sich mehr absprechen.", "Die Kosten sind zu hoch.", "Eltern verdienen weniger."], a: 0 }
        ] },
      { title: "Teil 2 · Interview", type: "mc", plays: 2, start: 11,
        instr: "Sie hören ein Interview mit einer Expertin für Schlafforschung. Wählen Sie für die Aufgaben 11–16 die richtige Lösung a, b oder c. Sie hören den Text zweimal.",
        audio: [
          { who: "M", t: "Frau Dr. Seidel, Sie erforschen seit zwanzig Jahren den Schlaf. Schlafen wir heute schlechter als früher?" },
          { who: "F", t: "Das lässt sich so pauschal nicht sagen. Wir schlafen im Durchschnitt etwa eine halbe Stunde weniger als vor fünfzig Jahren. Das Problem ist aber weniger die Dauer als die Regelmäßigkeit. Viele Menschen gehen unter der Woche spät ins Bett und versuchen dann, am Wochenende nachzuschlafen. Das bringt die innere Uhr durcheinander." },
          { who: "M", t: "Man hört ja oft, dass Smartphones im Schlafzimmer schaden. Stimmt das?" },
          { who: "F", t: "Das blaue Licht der Bildschirme spielt eine Rolle, wird aber überschätzt. Viel wichtiger ist, was man auf dem Handy macht. Wer abends noch berufliche Mails liest oder in sozialen Netzwerken diskutiert, ist innerlich angespannt und kann schlecht abschalten." },
          { who: "M", t: "Was empfehlen Sie Menschen, die schlecht einschlafen?" },
          { who: "F", t: "Zunächst: nicht stundenlang wach im Bett liegen. Wer nach zwanzig Minuten nicht eingeschlafen ist, sollte aufstehen und etwas Ruhiges tun, zum Beispiel lesen, bis er müde wird. Das Bett soll mit Schlaf verbunden werden, nicht mit Grübeln." },
          { who: "M", t: "Und Schlaftabletten?" },
          { who: "F", t: "Die können in akuten Krisen kurzfristig helfen, aber auf Dauer lösen sie das Problem nicht und können abhängig machen. Bei chronischen Schlafstörungen ist eine Verhaltenstherapie nachweislich wirksamer." },
          { who: "M", t: "Zum Schluss: Wie viel Schlaf braucht der Mensch?" },
          { who: "F", t: "Die meisten Erwachsenen brauchen zwischen sieben und neun Stunden. Es gibt aber große individuelle Unterschiede. Der beste Maßstab ist: Wenn Sie tagsüber fit sind, ohne Kaffee literweise zu trinken, schlafen Sie genug." }
        ],
        items: [
          { q: "Das Hauptproblem beim Schlaf ist heute laut Dr. Seidel …", o: ["die zu kurze Schlafdauer.", "zu viel Schlaf am Wochenende.", "ein unregelmäßiger Schlafrhythmus."], a: 2 },
          { q: "Was sagt Dr. Seidel über Smartphones?", o: ["Das blaue Licht ist das größte Problem.", "Smartphones haben keinen Einfluss auf den Schlaf.", "Entscheidend ist, wofür man das Handy abends nutzt."], a: 2 },
          { q: "Wer nicht einschlafen kann, sollte …", o: ["im Bett bleiben und sich entspannen.", "nach einiger Zeit aufstehen und sich ruhig beschäftigen.", "eine Tablette nehmen."], a: 1 },
          { q: "Schlaftabletten …", o: ["sind für kurze Zeit in Krisen geeignet.", "sind die beste Lösung bei chronischen Problemen.", "haben keine Nebenwirkungen."], a: 0 },
          { q: "Bei chronischen Schlafstörungen hilft am besten …", o: ["Sport am Abend.", "eine Verhaltenstherapie.", "mehr Kaffee am Tag."], a: 1 },
          { q: "Ob man genug schläft, erkennt man daran, …", o: ["dass man genau acht Stunden schläft.", "dass man tagsüber ohne viel Kaffee fit ist.", "dass man sofort einschläft."], a: 1 }
        ] },
      { title: "Teil 3 · Diskussion", type: "match", plays: 1, start: 17,
        instr: "Sie hören eine Diskussion zum Thema <b>„Sollte das Studium in Deutschland Studiengebühren kosten?“</b>. Wer sagt was? Ordnen Sie die Aussagen 17–22 zu. Sie hören die Diskussion einmal.",
        options: ["der Moderator", "Frau Prof. Albrecht", "Herr Yıldız (Studierendenvertreter)"],
        audio: [
          { who: "N", t: "Guten Abend und willkommen zu „Streitpunkt“. In Deutschland ist das Erststudium an staatlichen Hochschulen weitgehend gebührenfrei, anders als etwa in den USA oder in Großbritannien. Frau Professor Albrecht, Sie sind für die Wiedereinführung von Studiengebühren. Warum?" },
          { who: "F", t: "Unsere Hochschulen sind chronisch unterfinanziert. Die Hörsäle sind überfüllt, die Bibliotheken veraltet. Moderate Gebühren, etwa fünfhundert Euro pro Semester, würden direkt in die Qualität der Lehre fließen. Und wer studiert, verdient später im Durchschnitt deutlich mehr – da ist ein Beitrag gerecht." },
          { who: "M", t: "Das sehe ich völlig anders. Schon jetzt hängt der Studienerfolg stark vom Elternhaus ab. Gebühren würden gerade Kinder aus Nichtakademikerfamilien abschrecken. Viele von uns arbeiten neben dem Studium, um die Miete zu bezahlen." },
          { who: "N", t: "Man könnte ja Stipendien oder Darlehen anbieten, die erst nach dem Studium zurückgezahlt werden." },
          { who: "F", t: "Genau. Ein Modell wie in Australien, wo man erst ab einem bestimmten Einkommen zurückzahlt, wäre sozial verträglich." },
          { who: "M", t: "Darlehen bedeuten aber, dass junge Menschen mit Schulden ins Berufsleben starten. Bildung ist ein öffentliches Gut und sollte vom Staat finanziert werden. Wir profitieren doch alle von gut ausgebildeten Ärztinnen und Ingenieuren." },
          { who: "N", t: "Die Erfahrungen aus den Bundesländern, die zwischen 2006 und 2014 Gebühren erhoben haben, sind übrigens nicht eindeutig." }
        ],
        items: [
          { q: "In anderen Ländern ist ein Studium kostenpflichtig.", a: "a" },
          { q: "Gebühren würden die Lehre verbessern.", a: "b" },
          { q: "Gebühren würden Studierende aus ärmeren Familien abhalten.", a: "c" },
          { q: "Rückzahlung sollte vom späteren Einkommen abhängen.", a: "b" },
          { q: "Die Gesellschaft als Ganzes profitiert von Akademikern.", a: "c" },
          { q: "Frühere Erfahrungen mit Gebühren liefern kein klares Ergebnis.", a: "a" }
        ] },
      { title: "Teil 4 · Vortrag", type: "mc", plays: 2, start: 23,
        instr: "Sie hören einen Vortrag über <b>Mehrsprachigkeit</b>. Wählen Sie für die Aufgaben 23–30 die richtige Lösung a, b oder c. Sie hören den Text zweimal.",
        audio: [
          { who: "F", t: "Meine Damen und Herren, mehr als die Hälfte der Weltbevölkerung spricht mehr als eine Sprache. Einsprachigkeit ist also eher die Ausnahme als die Regel, auch wenn das in Deutschland oft anders wahrgenommen wird." },
          { who: "F", t: "Lange Zeit glaubte man, dass Kinder durch zwei Sprachen überfordert würden. Eltern wurde deshalb geraten, mit ihren Kindern nur die Landessprache zu sprechen. Heute wissen wir: Das ist falsch. Kinder können problemlos mehrere Sprachen gleichzeitig erwerben. Es kann zwar vorkommen, dass sie Wörter aus beiden Sprachen mischen, aber das ist ein normaler Teil der Entwicklung und kein Zeichen von Verwirrung." },
          { who: "F", t: "Wie sieht es mit den Vorteilen aus? Studien deuten darauf hin, dass mehrsprachige Menschen besser zwischen Aufgaben wechseln können, weil ihr Gehirn ständig entscheiden muss, welche Sprache gerade gefragt ist. Allerdings sind diese Effekte kleiner, als populärwissenschaftliche Bücher oft behaupten, und nicht alle Studien konnten sie bestätigen." },
          { who: "F", t: "Gut belegt ist dagegen ein anderer Befund: Bei mehrsprachigen Menschen treten die Symptome einer Demenz im Durchschnitt einige Jahre später auf. Die Krankheit wird dadurch nicht verhindert, aber das Gehirn kann die Schäden länger ausgleichen." },
          { who: "F", t: "Und Erwachsene? Ist es irgendwann zu spät? Nein. Erwachsene lernen in den ersten Monaten oft sogar schneller als Kinder, weil sie Regeln bewusst verstehen können. Nur bei der Aussprache haben Kinder einen klaren Vorteil: Wer nach der Pubertät eine Sprache lernt, wird sie meist mit Akzent sprechen. Doch ein Akzent ist kein Fehler, sondern Teil der persönlichen Geschichte." },
          { who: "F", t: "Abschließend ein Appell: Wir sollten die Sprachen, die Kinder aus ihren Familien mitbringen, nicht als Problem sehen, sondern als Ressource. Schulen, die Herkunftssprachen fördern, berichten von höherer Motivation und besseren Leistungen – auch im Deutschen." }
        ],
        items: [
          { q: "Weltweit ist Mehrsprachigkeit …", o: ["selten.", "häufiger als Einsprachigkeit.", "nur in Europa verbreitet."], a: 1 },
          { q: "Früher hat man Eltern geraten, …", o: ["mit Kindern nur eine Sprache zu sprechen.", "Kinder früh Englisch lernen zu lassen.", "zwei Sprachen zu mischen."], a: 0 },
          { q: "Wenn Kinder Sprachen mischen, …", o: ["sind sie verwirrt.", "sollte man das korrigieren.", "ist das ganz normal."], a: 2 },
          { q: "Die Vorteile beim Wechseln zwischen Aufgaben …", o: ["sind sehr groß und gut belegt.", "sind kleiner als oft behauptet.", "gibt es nur bei Kindern."], a: 1 },
          { q: "Bei Demenz zeigt sich, dass Mehrsprachigkeit …", o: ["die Krankheit verhindert.", "die Symptome verzögern kann.", "keinen Einfluss hat."], a: 1 },
          { q: "Erwachsene Lernende …", o: ["machen am Anfang oft schneller Fortschritte als Kinder.", "können keine neue Sprache mehr lernen.", "sprechen immer ohne Akzent."], a: 0 },
          { q: "Wie bewertet die Sprecherin einen Akzent?", o: ["als Zeichen schlechter Sprachkenntnisse", "als Teil der Biografie", "als Problem im Beruf"], a: 1 },
          { q: "Schulen, die Herkunftssprachen fördern, …", o: ["haben schlechtere Deutschergebnisse.", "berichten von besseren Leistungen.", "verzichten auf Deutschunterricht."], a: 1 }
        ] }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 75,
    intro: "Teil 1 (50 min): an opinion post in a forum, about 150 words. Teil 2 (25 min): a formal message, about 100 words.",
    parts: [
      { title: "Teil 1 · Forumsbeitrag (ca. 150 Wörter)", type: "write", words: "150",
        task: "Sie schreiben einen Forumsbeitrag zum Thema <b>„Sollten Städte den Autoverkehr in der Innenstadt verbieten?“</b>. Bearbeiten Sie <b>alle vier</b> Punkte. Denken Sie an eine Einleitung und einen Schluss. Bei der Bewertung wird darauf geachtet, wie genau die Inhaltspunkte bearbeitet sind, wie korrekt der Text ist und wie gut die Sätze und Abschnitte miteinander verknüpft sind.",
        points: ["Äußern Sie Ihre Meinung zu autofreien Innenstädten.", "Nennen Sie Gründe, die für ein Verbot sprechen.", "Nennen Sie andere Möglichkeiten, den Verkehr in der Stadt zu reduzieren.", "Beschreiben Sie, welche Folgen ein Verbot für den Einzelhandel haben könnte."],
        model: "Die Frage, ob Innenstädte autofrei werden sollten, wird in vielen Städten heftig diskutiert. Meiner Ansicht nach wäre ein Verbot ein großer Gewinn für die Lebensqualität.\nFür ein Verbot spricht vor allem, dass Lärm und Abgase deutlich zurückgehen würden. Darüber hinaus entstünde Platz für Grünflächen, Spielplätze und Cafés, wo heute Autos parken.\nAllerdings darf man die Sorgen des Einzelhandels nicht ignorieren. Wenn Kunden aus dem Umland nicht mehr bequem in die Stadt kommen, könnten kleine Geschäfte Umsatz verlieren. Daher müssten gute Alternativen geschaffen werden.\nStatt eines sofortigen Verbots könnte man den Verkehr auch schrittweise reduzieren, etwa durch günstigere Tickets für Busse und Bahnen, sichere Radwege und Park-and-Ride-Plätze am Stadtrand.\nZusammenfassend bin ich überzeugt, dass autofreie Innenstädte die Zukunft sind – vorausgesetzt, die Städte investieren gleichzeitig in einen attraktiven öffentlichen Nahverkehr." },
      { title: "Teil 2 · Formelle Nachricht (ca. 100 Wörter)", type: "write", words: "100", greeting: true, formal: true,
        task: "Sie arbeiten in einer Firma und haben an einer Weiterbildung teilgenommen. Der Kurs hat Ihre Erwartungen nicht erfüllt. Schreiben Sie eine Nachricht an die Leiterin der Personalabteilung, Frau Schuster. Überlegen Sie sich eine passende Reihenfolge für die Inhaltspunkte. Vergessen Sie nicht Anrede und Gruß.",
        points: ["Bedanken Sie sich für die Möglichkeit der Teilnahme.", "Beschreiben Sie, was nicht gut war.", "Machen Sie einen Vorschlag für künftige Weiterbildungen.", "Bitten Sie um ein Gespräch."],
        model: "Sehr geehrte Frau Schuster,\nzunächst möchte ich mich herzlich dafür bedanken, dass ich am Seminar „Projektmanagement kompakt“ teilnehmen durfte.\nLeider muss ich Ihnen mitteilen, dass der Kurs meine Erwartungen nicht erfüllt hat. Die Inhalte waren sehr allgemein und für unsere Arbeit kaum relevant. Außerdem war die Gruppe mit 30 Personen zu groß für praktische Übungen.\nFür künftige Weiterbildungen würde ich vorschlagen, kleinere Gruppen zu wählen und die Inhalte vorher mit den Abteilungen abzustimmen.\nGern würde ich meine Eindrücke in einem persönlichen Gespräch näher erläutern. Hätten Sie in der nächsten Woche Zeit?\nMit freundlichen Grüßen\nAndrea Kovač" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "Teil 1: a short talk (about 4 minutes) on one of two topics, then questions. Teil 2: a discussion with your partner (about 5 minutes).",
    parts: [
      { title: "Teil 1 · Vortrag halten", type: "speak", prep: 15, talk: 4,
        task: "Sie nehmen an einem Seminar teil und halten einen kurzen Vortrag (ca. 4 Minuten). Wählen Sie ein Thema. Strukturieren Sie Ihren Vortrag mit Einleitung, Hauptteil und Schluss. Danach stellt Ihnen Ihr Partner / die Prüferin Fragen. In der echten Prüfung haben Sie 15 Minuten Vorbereitungszeit für beide Teile zusammen.<br><b>Thema 1: Weiterbildung im Beruf</b> · <b>Thema 2: Ehrenamtliche Arbeit</b> (Das Modell unten ist zu Thema 1.)",
        points: ["Thema 1: Beschreiben Sie mehrere Formen der Weiterbildung.", "Thema 1: Beschreiben Sie eine Form genauer.", "Thema 1: Nennen Sie Vor- und Nachteile und bewerten Sie diese.", "Thema 2: Beschreiben Sie mehrere Bereiche (z. B. Sport, Soziales).", "Thema 2: Beschreiben Sie einen Bereich genauer.", "Thema 2: Nennen Sie Vor- und Nachteile und bewerten Sie diese."],
        phrases: ["In meinem Vortrag geht es um …", "Zunächst stelle ich …, danach gehe ich genauer auf … ein, und abschließend …", "Es gibt verschiedene Möglichkeiten, zum Beispiel …", "Genauer möchte ich auf … eingehen.", "Ein großer Vorteil besteht darin, dass …", "Dem steht gegenüber, dass …", "Wenn ich die Argumente abwäge, komme ich zu dem Schluss, dass …", "Damit komme ich zum Ende meines Vortrags. Haben Sie Fragen?"],
        examiner: [{ who: "F", t: "Vielen Dank. Sie haben gesagt, dass Weiterbildung vom Arbeitgeber bezahlt werden sollte. Was ist aber mit Menschen, die selbstständig sind?" }],
        model: "In meinem Vortrag geht es um das Thema „Weiterbildung im Beruf“. Zunächst stelle ich verschiedene Formen vor, danach gehe ich genauer auf Online-Kurse ein, und abschließend wäge ich Vor- und Nachteile ab.\nWer sich im Beruf weiterbilden möchte, hat viele Möglichkeiten: Es gibt Seminare, die der Arbeitgeber organisiert, Abendkurse an der Volkshochschule, berufsbegleitende Studiengänge und immer häufiger Online-Kurse.\nGenauer möchte ich auf die Online-Kurse eingehen, weil ich selbst gerade einen besuche. Man lernt mit Videos und Übungen auf einer Plattform und kann sich die Zeit frei einteilen. Einmal pro Woche gibt es eine Videokonferenz mit der Kursleiterin, in der man Fragen stellen kann.\nEin großer Vorteil besteht darin, dass man flexibel ist und keine Fahrtzeiten hat. Außerdem sind solche Kurse oft günstiger. Dem steht gegenüber, dass man sehr diszipliniert sein muss. Viele Teilnehmende brechen ab, weil ihnen nach einem langen Arbeitstag die Motivation fehlt, und der persönliche Austausch mit anderen kommt zu kurz.\nWenn ich die Argumente abwäge, komme ich zu dem Schluss, dass Weiterbildung eine große Chance ist – allerdings nur, wenn Arbeitgeber die Kosten übernehmen und Arbeitszeit dafür zur Verfügung stellen. Vielen Dank für Ihre Aufmerksamkeit." },
      { title: "Teil 2 · Diskussion führen", type: "speak", prep: 0, talk: 5,
        task: "Diskutieren Sie mit Ihrem Partner / Ihrer Partnerin über die Frage: <b>„Sollten soziale Netzwerke erst ab 16 Jahren erlaubt sein?“</b> Tauschen Sie Argumente aus, reagieren Sie auf die Argumente Ihres Partners und fassen Sie am Ende zusammen, ob Sie sich einig sind.",
        points: ["Schutz von Kindern und Jugendlichen", "Kontrolle und Umsetzbarkeit", "Medienkompetenz", "Rolle der Eltern und der Schule"],
        phrases: ["Ich bin der Ansicht, dass …", "Da muss ich Ihnen widersprechen, denn …", "Das ist ein berechtigter Einwand, aber …", "Wie sehen Sie das?", "Ich verstehe Ihren Standpunkt, trotzdem …", "Lassen Sie uns festhalten, dass …", "Wir sind uns also einig, dass …, aber unterschiedlicher Meinung bei …"],
        examiner: [{ who: "M", t: "Ich finde, ein Verbot unter sechzehn ist längst überfällig. Die Plattformen sind so programmiert, dass sie süchtig machen, und Kinder können sich dagegen nicht schützen. Wie sehen Sie das?" }],
        model: "Ich verstehe Ihren Standpunkt, und es stimmt, dass viele Plattformen bewusst so gestaltet sind, dass man möglichst lange online bleibt. Trotzdem bezweifle ich, dass ein Verbot das Problem löst. Wie wollen Sie das kontrollieren? Jugendliche geben einfach ein falsches Geburtsdatum an.\nDas ist ein berechtigter Einwand. Aber man könnte eine Altersprüfung, zum Beispiel über den Personalausweis, einführen.\nDann entstehen allerdings neue Probleme beim Datenschutz. Meiner Meinung nach wäre es wirksamer, Medienkompetenz in der Schule zu unterrichten, damit Jugendliche lernen, Risiken zu erkennen.\nDa stimme ich Ihnen teilweise zu. Die Schule allein reicht aber nicht, auch die Eltern müssen Regeln setzen.\nLassen Sie uns festhalten: Wir sind uns einig, dass Kinder besser geschützt werden müssen, aber wir sind unterschiedlicher Meinung, ob ein gesetzliches Verbot der richtige Weg ist." }
    ]
  }
  }
};
