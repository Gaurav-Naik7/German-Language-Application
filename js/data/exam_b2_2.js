/* =========================================================
   Mock exam B2 – Modellsatz 2. Original tasks that follow the
   structure of the Goethe-Zertifikat B2 (Lesen 9/6/6/6/3,
   Hören 10/6/6/8, Schreiben 2 tasks, Sprechen 2 parts).
   Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS['B2-2'] = {
  level: "B2", set: 2,
  title: "Übungstest B2 · Modellsatz 2",
  pass: 60,
  intro: "A second complete B2 exam: Lesen (65 min), Hören (~40 min), Schreiben (75 min), Sprechen (~15 min, with a partner). Topics: sharing economy, boredom and creativity, heat in cities, public transport, AI and work, volunteering, procrastination.",
  tips: [
    "<b>Lesen Teil 1:</b> the nine statements paraphrase the texts. Underline the key idea of each person first (e.g. <i>earns money</i>, <i>new friends</i>).",
    "<b>Lesen Teil 4:</b> each heading sums up the <i>main</i> point of one opinion. One opinion does not fit any heading – often it is about a related but different topic.",
    "<b>Hören Teil 1:</b> once only. The true/false task asks about the topic, the multiple-choice task about a detail or the speaker's opinion.",
    "<b>Hören Teil 3:</b> note who represents which position before you listen: moderator, guest 1, guest 2.",
    "<b>Schreiben Teil 1:</b> four points, ~150 words, introduction and conclusion. Linking words (<i>zudem, allerdings, daher, zusammenfassend</i>) count for coherence."
  ],
  modules: {
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 65,
    intro: "Five parts: forum opinions, a gap text, an article with questions, opinions with headings, and rules.",
    parts: [
      { title: "Teil 1 · Vier Meinungen", type: "match",
        instr: "Sie lesen in einem Forum, wie Menschen über das <b>Teilen statt Besitzen</b> denken. Auf welche der vier Personen (a–d) treffen die Aussagen 1–9 zu? Die Personen können mehrmals gewählt werden.",
        text: `<p><b>a · Miriam:</b> Ich besitze seit sechs Jahren kein Auto mehr. In der Stadt nutze ich Carsharing, und für Ausflüge leihe ich mir ein Lastenrad vom Nachbarschaftsverein. Dadurch spare ich nicht nur Geld, sondern muss mich auch nicht mehr um Reparaturen, Versicherung und Parkplatzsuche kümmern. Was ich mir allerdings nicht vorstellen kann: Kleidung oder Werkzeug zu teilen. Bei manchen Dingen möchte ich einfach wissen, wer sie vorher benutzt hat.</p>
          <p><b>b · Konstantin:</b> Ich halte den ganzen Hype für übertrieben. Viele sogenannte Sharing-Angebote sind in Wahrheit ganz normale Vermietungen großer Konzerne, die mit dem Gedanken des Teilens wenig zu tun haben. Wenn in meiner Stadt Hunderte E-Roller kreuz und quer auf den Gehwegen liegen, hat das nichts mit Umweltschutz zu tun. Ich kaufe lieber hochwertige Produkte, die lange halten, und pflege sie gut.</p>
          <p><b>c · Aylin:</b> Als alleinerziehende Mutter mit kleinem Budget ist Teilen für mich keine Mode, sondern eine Notwendigkeit. Kinderkleidung tauschen wir in einer Elterngruppe, Spielzeug leihen wir in der „Bibliothek der Dinge“. Das Schönste daran ist aber etwas anderes: Ich habe dadurch viele Menschen in meinem Viertel kennengelernt, die mir heute auch sonst helfen, etwa wenn mein Sohn krank ist.</p>
          <p><b>d · Werner:</b> Ich bin in einer Zeit aufgewachsen, in der man vieles mit den Nachbarn geteilt hat – die Bohrmaschine, den Rasenmäher, manchmal sogar den Fernseher. Insofern ist das für mich nichts Neues. Heute vermiete ich meine Ferienwohnung über eine Internetplattform, und ehrlich gesagt ist das ein angenehmes Zusatzeinkommen zur Rente. Dass dadurch in manchen Städten Wohnungen für Einheimische knapp werden, sehe ich durchaus kritisch; in meinem kleinen Ort ist das aber kein Thema.</p>`,
        options: ["Miriam", "Konstantin", "Aylin", "Werner"],
        items: [
          { q: "Wer verdient mit dem Teilen Geld?", a: "d" },
          { q: "Wer hat durch das Teilen soziale Kontakte gewonnen?", a: "c" },
          { q: "Wer meint, dass viele Angebote eigentlich Geschäfte großer Unternehmen sind?", a: "b" },
          { q: "Wer möchte bestimmte Gegenstände nicht mit Fremden teilen?", a: "a" },
          { q: "Für wen ist Teilen vor allem aus finanziellen Gründen notwendig?", a: "c" },
          { q: "Wer kennt das Teilen schon aus seiner Jugend?", a: "d" },
          { q: "Wer sieht in bestimmten Angeboten eine Belastung für den öffentlichen Raum?", a: "b" },
          { q: "Wer schätzt, dass er sich um bestimmte Pflichten nicht mehr kümmern muss?", a: "a" },
          { q: "Wer erkennt negative Folgen für den Wohnungsmarkt?", a: "d" }
        ] },
      { title: "Teil 2 · Lückentext", type: "match", start: 10,
        instr: "Sie lesen in einer Zeitschrift einen Artikel über Langeweile. Welche Sätze (a–h) passen in die Lücken 10–15? <b>Zwei Sätze passen nicht.</b>",
        text: `<h4>Lob der Langeweile</h4>
          <p>Warten an der Bushaltestelle, eine lange Zugfahrt, ein verregneter Sonntag: Früher waren das typische Momente der Langeweile. Heute greifen die meisten Menschen in solchen Situationen sofort zum Smartphone. <b>(10)</b> ____ Dabei hat die Langeweile einen schlechteren Ruf, als sie verdient.</p>
          <p>Psychologinnen und Psychologen unterscheiden verschiedene Formen der Langeweile. <b>(11)</b> ____ Eine andere Form dagegen kann sehr produktiv sein: Wenn das Gehirn keine Aufgabe von außen bekommt, beginnt es, eigene Gedanken zu entwickeln.</p>
          <p>In einem häufig zitierten Experiment mussten Versuchspersonen zunächst eine besonders monotone Aufgabe erledigen: Sie sollten eine Viertelstunde lang Telefonnummern aus einem Telefonbuch abschreiben. <b>(12)</b> ____ Die Gruppe, die sich vorher gelangweilt hatte, hatte deutlich mehr und originellere Ideen als eine Vergleichsgruppe.</p>
          <p>Fachleute erklären das so: In Phasen ohne äußere Reize wird im Gehirn ein Netzwerk aktiv, das für Tagträume und Erinnerungen zuständig ist. <b>(13)</b> ____ Viele Menschen berichten, dass ihnen die besten Einfälle unter der Dusche oder beim Spazierengehen kommen.</p>
          <p>Besonders für Kinder sei es wichtig, auch einmal nichts zu tun zu haben, betonen Erziehungsexperten. <b>(14)</b> ____ Wer jede freie Minute mit Kursen und Medien füllt, nimmt ihnen diese Möglichkeit.</p>
          <p>Das bedeutet nicht, dass man sich absichtlich stundenlang langweilen sollte. <b>(15)</b> ____ Wer das Handy an der Bushaltestelle einmal in der Tasche lässt, wird vielleicht überrascht sein, worauf er dabei kommt.</p>`,
        options: [
          "So vermeiden wir zwar jede Minute ohne Beschäftigung, verpassen aber möglicherweise etwas Wertvolles.",
          "Die Ergebnisse des Experiments konnten jedoch nie bestätigt werden.",
          "Anschließend sollten sie sich möglichst viele Verwendungsmöglichkeiten für zwei Plastikbecher ausdenken.",
          "Wer chronisch gelangweilt ist, etwa weil die Arbeit ihn dauerhaft unterfordert, fühlt sich oft erschöpft und unzufrieden.",
          "Es genügt oft schon, kleine Pausen nicht sofort mit neuen Reizen zu füllen.",
          "Dieses Netzwerk verknüpft Informationen auf neue Weise und ist deshalb für kreative Lösungen wichtig.",
          "Deshalb raten Ärzte inzwischen dazu, das Smartphone ganz abzuschaffen.",
          "Gerade in solchen Momenten lernen sie, sich selbst etwas auszudenken und eigene Interessen zu entdecken."
        ],
        items: [
          { q: "Lücke 10", a: "a" },
          { q: "Lücke 11", a: "d" },
          { q: "Lücke 12", a: "c" },
          { q: "Lücke 13", a: "f" },
          { q: "Lücke 14", a: "h" },
          { q: "Lücke 15", a: "e" }
        ],
        e: "Signale: (11) „verschiedene Formen“ → eine Form wird genannt, dann „Eine andere Form dagegen“. (12) „Anschließend“ setzt das Experiment fort. (13) „Dieses Netzwerk“ nimmt das Netzwerk aus dem Satz davor auf. (14) „sie“ = die Kinder. b widerspricht dem Absatz, g passt nicht zum Ton des Textes." },
      { title: "Teil 3 · Zeitungsartikel", type: "mc", start: 16,
        instr: "Sie lesen in einer Zeitung einen Artikel über Hitze in Städten. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        text: `<h4>Die Stadt der Zukunft ist grün</h4>
          <p>Sommer mit mehr als dreißig Grad sind in Deutschland längst keine Ausnahme mehr. Besonders in Großstädten wird die Hitze zum Problem: Asphalt und Beton speichern die Wärme des Tages und geben sie nachts wieder ab. In dicht bebauten Innenstädten kann es deshalb nachts um bis zu zehn Grad wärmer sein als im Umland. Für ältere Menschen, Kleinkinder und Kranke ist das gefährlich.</p>
          <p>Viele Städte reagieren mit sogenannten Hitzeaktionsplänen. Dazu gehören kurzfristige Maßnahmen wie Trinkwasserbrunnen, kühle Räume in öffentlichen Gebäuden oder Telefonketten, bei denen Freiwillige allein lebende Senioren anrufen. Langfristig setzen die Planer jedoch vor allem auf mehr Grün.</p>
          <p>„Ein großer Stadtbaum wirkt wie eine natürliche Klimaanlage“, erklärt die Landschaftsarchitektin Dr. Sabine Hölzl. „Er spendet nicht nur Schatten, sondern verdunstet an heißen Tagen mehrere hundert Liter Wasser und kühlt so seine Umgebung.“ Das Problem: Viele Straßenbäume leiden selbst unter der Trockenheit. Gerade junge Bäume vertrocknen oft, wenn sie im Sommer nicht regelmäßig gegossen werden. Einige Städte rufen deshalb die Bevölkerung auf, Patenschaften für Bäume vor der eigenen Haustür zu übernehmen.</p>
          <p>Ein weiteres Konzept ist die „Schwammstadt“. Statt Regenwasser möglichst schnell in die Kanalisation zu leiten, soll es dort gespeichert werden, wo es fällt – in begrünten Dächern, Mulden und unterirdischen Speichern. So steht es in Trockenzeiten den Pflanzen zur Verfügung, und bei Starkregen werden Überschwemmungen vermieden.</p>
          <p>Kritiker bemängeln, dass solche Projekte viel zu langsam umgesetzt würden. Ein Baum braucht zwanzig Jahre und mehr, bis er seine volle Kühlwirkung entfaltet. Zudem konkurrieren Grünflächen in wachsenden Städten mit dem dringend benötigten Wohnungsbau. Hölzl sieht darin keinen unlösbaren Widerspruch: „Wir müssen nicht zwischen Wohnungen und Bäumen wählen. Wir müssen nur lernen, beides von Anfang an zusammen zu planen.“</p>`,
        items: [
          { q: "In Innenstädten ist es nachts oft wärmer, weil …", o: ["dort mehr Menschen leben.", "Gebäude und Straßen tagsüber Wärme speichern.", "dort weniger Wind weht."], a: 1 },
          { q: "Zu den kurzfristigen Maßnahmen gehört, dass …", o: ["ältere Menschen, die allein wohnen, angerufen werden.", "in allen Straßen Bäume gepflanzt werden.", "öffentliche Gebäude im Sommer schließen."], a: 0 },
          { q: "Laut Dr. Hölzl kühlen Bäume ihre Umgebung, indem sie …", o: ["nur Schatten spenden.", "Regenwasser in den Boden leiten.", "große Mengen Wasser verdunsten."], a: 2 },
          { q: "Bürgerinnen und Bürger werden gebeten, …", o: ["selbst neue Bäume zu pflanzen.", "sich um Bäume in ihrer Straße zu kümmern.", "im Sommer weniger Wasser zu verbrauchen."], a: 1 },
          { q: "Das Prinzip der „Schwammstadt“ bedeutet, dass Regenwasser …", o: ["vor Ort gesammelt und genutzt wird.", "schneller abgeleitet wird.", "als Trinkwasser verwendet wird."], a: 0 },
          { q: "Wie sieht Dr. Hölzl den Konflikt zwischen Grünflächen und Wohnungsbau?", o: ["Wohnungen sind wichtiger als Bäume.", "Der Konflikt lässt sich nicht lösen.", "Man kann beides gleichzeitig planen."], a: 2 }
        ] },
      { title: "Teil 4 · Meinungsäußerungen", type: "match", start: 22,
        instr: "Sie lesen in einer Zeitschrift Meinungsäußerungen zu der Frage, ob <b>Busse und Bahnen kostenlos</b> sein sollten. Welche Äußerung (a–g) passt zu welcher Überschrift (22–27)? <b>Eine Äußerung passt nicht.</b>",
        options: [
          "Ich wohne auf dem Land, hier fährt der Bus dreimal am Tag. Was nützt mir ein kostenloses Ticket, wenn gar kein Bus kommt? Bevor man über Preise spricht, muss das Angebot außerhalb der Städte ausgebaut werden. – <i>Gerda, Uckermark</i>",
          "Busse und Bahnen werden von allen Steuerzahlern mitfinanziert, auch von denen, die sie nie benutzen. Wenn die Tickets komplett wegfallen, zahlen am Ende Menschen für etwas, wovon andere profitieren. Das finde ich ungerecht. – <i>Holger, Düsseldorf</i>",
          "In Luxemburg ist der Nahverkehr seit einigen Jahren kostenlos. Ich pendle jeden Tag dorthin und sehe, dass die Züge zwar voller geworden sind, die Straßen aber genauso verstopft sind wie vorher. Gratis allein bringt die Leute offenbar nicht aus dem Auto. – <i>Pascal, Trier</i>",
          "Für Menschen mit wenig Geld ist Mobilität ein echtes Problem. Ich kenne Familien, die sich den Weg zum Amt oder zum Arzt kaum leisten können. Kostenloser Nahverkehr würde ihnen echte Teilhabe ermöglichen. – <i>Svenja, Sozialarbeiterin, Bremen</i>",
          "Schon jetzt sind die Züge im Berufsverkehr hoffnungslos überfüllt, und Verspätungen sind normal. Wenn noch mehr Menschen einsteigen, bricht das System zusammen. Zuerst brauchen wir mehr Personal und mehr Fahrzeuge. – <i>Murat, Zugbegleiter, Hannover</i>",
          "Ich arbeite von zu Hause aus und fahre kaum noch Bus. Neulich habe ich zum ersten Mal seit Monaten ein Ticket gekauft und war überrascht, dass man jetzt alles bequem per App bezahlen kann. Das finde ich wirklich praktisch. – <i>Lena, Köln</i>",
          "Wenn wir die Klimaziele erreichen wollen, muss der Autoverkehr deutlich sinken. Ein kostenloser Nahverkehr wäre ein starkes Signal – vor allem, wenn gleichzeitig das Parken in den Innenstädten teurer wird. Beides zusammen kann funktionieren. – <i>Prof. Ute Lang, Verkehrsforscherin</i>"
        ],
        items: [
          { q: "Die Kosten wären ungerecht verteilt", a: "b" },
          { q: "Mehr Fahrgäste würden das System überfordern", a: "e" },
          { q: "Im Nachbarland hat es den Autoverkehr nicht verringert", a: "c" },
          { q: "Wichtiger als der Preis ist ein ausreichendes Angebot", a: "a" },
          { q: "Gratis-Tickets wirken, wenn auch Autofahren teurer wird", a: "g" },
          { q: "Kostenlose Mobilität hilft Menschen mit geringem Einkommen", a: "d" }
        ],
        e: "Äußerung f passt zu keiner Überschrift: Sie spricht über das Bezahlen per App, nicht über kostenlosen Nahverkehr." },
      { title: "Teil 5 · Regeln", type: "match", start: 28,
        instr: "Sie möchten in einem Coworking-Space arbeiten und lesen die Nutzungsbedingungen. Welche Überschrift (a–g) passt zu welchem Paragrafen (28–30)? <b>Vier Überschriften werden nicht gebraucht.</b>",
        text: `<div class="sign" style="text-align:left"><b>Nutzungsbedingungen – Coworking-Space „Werkhaus“</b>
          <p><b>§ 28</b> Mitglieder erhalten nach Abschluss des Vertrags eine persönliche Chipkarte, mit der sie das Gebäude rund um die Uhr betreten können. Die Weitergabe der Karte an Dritte ist nicht gestattet. Bei Verlust ist unverzüglich die Verwaltung zu informieren; für eine Ersatzkarte wird eine Gebühr von 25 Euro erhoben.</p>
          <p><b>§ 29</b> Besprechungsräume können über das Online-Buchungssystem für maximal vier Stunden pro Tag reserviert werden. Wird ein gebuchter Raum nicht spätestens 15 Minuten nach Beginn der Reservierung genutzt, wird er automatisch für andere Mitglieder freigegeben.</p>
          <p><b>§ 30</b> Die Mitgliedschaft kann von beiden Seiten mit einer Frist von einem Monat zum Monatsende gekündigt werden. Die Kündigung muss in Textform erfolgen; eine E-Mail ist ausreichend. Bereits gezahlte Beiträge für angefangene Monate werden nicht erstattet.</p></div>`,
        options: ["Hausrecht und Ausschluss", "Zugang zum Gebäude", "Beendigung der Mitgliedschaft", "Internet und Datenschutz", "Reservierung von Räumen", "Preise und Zahlungsweise", "Lärm und Telefonate"],
        items: [
          { q: "§ 28", a: "b" },
          { q: "§ 29", a: "e" },
          { q: "§ 30", a: "c" }
        ] }
    ]
  },
  /* ---------------------------------------------------------- HÖREN */
  hoeren: {
    title: "Hören", time: 40,
    intro: "Four parts. Teil 1 and 3: you hear each text once. Teil 2 and 4: twice.",
    parts: [
      { title: "Teil 1 · Gespräche und Äußerungen", type: "mc", plays: 1,
        instr: "Sie hören fünf Gespräche und Äußerungen. Sie hören jeden Text einmal. Zu jedem Text lösen Sie zwei Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung.",
        items: [
          { q: "Text 1: Die Frau berichtet über ihre ehrenamtliche Tätigkeit.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "F", t: "Ich engagiere mich seit drei Jahren bei der Tafel hier in Augsburg. Angefangen habe ich eigentlich nur, weil mein Arzt mir nach der Pensionierung geraten hat, mir eine Aufgabe zu suchen. Heute ist das für mich viel mehr als eine Beschäftigung. Natürlich ist es körperlich anstrengend, die schweren Kisten zu schleppen. Aber was mich wirklich belastet, ist etwas anderes: dass immer mehr junge Familien zu uns kommen, weil das Geld trotz Arbeit nicht reicht." }] },
          { q: "Text 1: Was belastet die Frau am meisten?", o: ["die wachsende Zahl junger Familien unter den Kunden", "die körperliche Arbeit", "der Rat ihres Arztes"], a: 0 },
          { q: "Text 2: Der Bericht stellt die Vorteile von Großraumbüros dar.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "N", t: "Eine Studie aus Dänemark zeigt: In Großraumbüros sind Beschäftigte deutlich häufiger krank als in Einzelbüros. Die Forscher führen das unter anderem auf den ständigen Geräuschpegel zurück, der zu Stress und Konzentrationsproblemen führt. Die Autoren empfehlen jedoch nicht, Großraumbüros abzuschaffen. Vielmehr sollten Unternehmen Rückzugsräume für konzentriertes Arbeiten und für Telefonate einrichten." }],
            e: "Der Bericht nennt vor allem Nachteile." },
          { q: "Text 2: Was empfehlen die Autoren der Studie?", o: ["Großraumbüros abzuschaffen", "ruhige Räume für bestimmte Tätigkeiten anzubieten", "mehr Homeoffice zu erlauben"], a: 1 },
          { q: "Text 3: Die Frau hat die Präsentation bereits fertiggestellt.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "M", t: "Sag mal, hast du die Präsentation für den Kunden morgen schon fertig?" }, { who: "F", t: "Fast. Mir fehlen noch die aktuellen Verkaufszahlen. Die Buchhaltung hat versprochen, sie mir bis heute Mittag zu schicken, aber bisher ist nichts gekommen." }, { who: "M", t: "Typisch. Soll ich mal bei Herrn Kraus anrufen? Ich kenne ihn ganz gut." }, { who: "F", t: "Das wäre super. Und wenn die Zahlen bis drei Uhr nicht da sind, nehme ich die vom letzten Quartal und weise den Kunden darauf hin." }] },
          { q: "Text 3: Was will die Frau tun, wenn die Zahlen nicht rechtzeitig kommen?", o: ["ältere Zahlen verwenden", "den Termin mit dem Kunden verschieben", "selbst bei der Buchhaltung anrufen"], a: 0 },
          { q: "Text 4: Der Mann spricht darüber, wie er als Erwachsener ein Instrument gelernt hat.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "M", t: "Mit zweiundfünfzig habe ich angefangen, Cello zu spielen. Meine Familie hat am Anfang ziemlich gelacht. Ich hatte das Gefühl, dass mein Kopf viel schneller ist als meine Finger: Theoretisch wusste ich genau, was ich spielen sollte, aber die Hände wollten nicht. Inzwischen spiele ich in einem Laienorchester. Was ich jedem raten würde: Nehmen Sie Unterricht bei einer guten Lehrerin, auch wenn es teurer ist. Mit Videos aus dem Internet habe ich mir anfangs viele Fehler angewöhnt, die ich mühsam wieder verlernen musste." }] },
          { q: "Text 4: Was rät der Mann?", o: ["mit Videos aus dem Internet zu lernen", "möglichst früh in einem Orchester zu spielen", "professionellen Unterricht zu nehmen"], a: 2 },
          { q: "Text 5: Die beiden Studierenden sprechen über ein Gespräch mit einem Professor.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "F", t: "Hast du schon mit Professor Lenz über das Thema für die Hausarbeit gesprochen?" }, { who: "M", t: "Ja, heute in der Sprechstunde. Mein Vorschlag war ihm zu breit. Ich soll mich auf ein Land konzentrieren, statt ganz Europa zu vergleichen." }, { who: "F", t: "Und, welches nimmst du?" }, { who: "M", t: "Wahrscheinlich Dänemark, dazu gibt es die meisten Studien. Und die Abgabe ist übrigens nicht Ende März, wie wir dachten, sondern schon am fünfzehnten." }, { who: "F", t: "Was? Dann muss ich mich auch beeilen." }] },
          { q: "Text 5: Was hat der Student erfahren?", o: ["Er soll mehrere Länder vergleichen.", "Die Hausarbeit muss früher abgegeben werden als gedacht.", "Die Sprechstunde fällt aus."], a: 1 }
        ] },
      { title: "Teil 2 · Interview", type: "mc", plays: 2, start: 11,
        instr: "Sie hören im Radio ein Interview mit einer Arbeitsforscherin. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        audio: [
          { who: "M", t: "Frau Professor Brandt, Sie beschäftigen sich mit der Frage, wie künstliche Intelligenz unsere Arbeitswelt verändert. Viele Menschen haben Angst, ihren Job zu verlieren. Zu Recht?" },
          { who: "F", t: "Teilweise. Ganze Berufe werden in den nächsten Jahren eher selten komplett verschwinden. Was sich aber stark verändern wird, sind einzelne Tätigkeiten innerhalb der Berufe. Eine Sachbearbeiterin schreibt vielleicht keine Standardbriefe mehr, hat dafür aber mehr Zeit für komplizierte Fälle." },
          { who: "M", t: "Welche Berufe sind denn besonders betroffen?" },
          { who: "F", t: "Interessanterweise nicht mehr nur einfache Tätigkeiten, wie man lange dachte. Früher hat die Automatisierung vor allem die Arbeit in Fabriken verändert. Heute betrifft sie auch gut ausgebildete Menschen im Büro, etwa in der Übersetzung, im Rechnungswesen oder in der Rechtsberatung. Handwerk und Pflege dagegen sind vergleichsweise sicher, weil dort körperliches Geschick und menschlicher Kontakt nötig sind." },
          { who: "M", t: "Was bedeutet das für die Ausbildung junger Menschen?" },
          { who: "F", t: "Ich halte es für einen Fehler, wenn jetzt alle nur noch Programmieren lernen sollen. Viel wichtiger sind Fähigkeiten, die Maschinen schwer nachahmen können: kritisches Denken, Kreativität und die Fähigkeit, mit anderen zusammenzuarbeiten." },
          { who: "M", t: "Und die Menschen, die heute schon im Beruf stehen?" },
          { who: "F", t: "Für sie ist Weiterbildung entscheidend. Und hier sehe ich vor allem die Unternehmen in der Pflicht. Es kann nicht sein, dass Beschäftigte sich in ihrer Freizeit und auf eigene Kosten fortbilden müssen, damit die Firma moderner wird." },
          { who: "M", t: "Zum Schluss: Sind Sie optimistisch?" },
          { who: "F", t: "Vorsichtig optimistisch. Technik ist kein Schicksal. Wie sie eingesetzt wird, entscheiden wir als Gesellschaft – durch Gesetze, durch Tarifverträge, aber auch durch unser eigenes Verhalten als Kundinnen und Kunden." }
        ],
        items: [
          { q: "Laut Frau Brandt wird künstliche Intelligenz vor allem …", o: ["viele Berufe vollständig ersetzen.", "bestimmte Aufgaben innerhalb von Berufen verändern.", "keinen Einfluss auf Büroberufe haben."], a: 1 },
          { q: "Anders als früher betrifft die Automatisierung heute auch …", o: ["hoch qualifizierte Büroberufe.", "die Arbeit in Fabriken.", "vor allem Pflegekräfte."], a: 0 },
          { q: "Handwerk und Pflege sind relativ sicher, weil …", o: ["dort kaum Computer benutzt werden.", "dort Fachkräfte fehlen.", "dort Geschick und Kontakt zu Menschen wichtig sind."], a: 2 },
          { q: "Was hält Frau Brandt für die Ausbildung am wichtigsten?", o: ["dass alle Jugendlichen programmieren lernen", "Fähigkeiten, die schwer zu automatisieren sind", "mehr Technikunterricht in der Schule"], a: 1 },
          { q: "Wer sollte nach Meinung von Frau Brandt für Weiterbildung sorgen?", o: ["vor allem die Arbeitgeber", "die Beschäftigten selbst", "der Staat"], a: 0 },
          { q: "Frau Brandt meint, dass die Entwicklung …", o: ["nicht aufzuhalten ist.", "vor allem negative Folgen haben wird.", "von gesellschaftlichen Entscheidungen abhängt."], a: 2 }
        ] },
      { title: "Teil 3 · Gespräch mit mehreren Personen", type: "match", plays: 1, start: 17,
        instr: "Sie hören im Radio ein Gespräch über <b>ehrenamtliches Engagement</b>. Sie hören den Text einmal. Wählen Sie bei jeder Aufgabe: Wer sagt das?",
        options: ["der Moderator", "Frau Becker (Freiwillige Feuerwehr)", "Herr Tran (Student, Sprachpate)"],
        audio: [
          { who: "N", t: "Herzlich willkommen zu „Treffpunkt Gesellschaft“. Fast dreißig Millionen Menschen in Deutschland engagieren sich ehrenamtlich – im Sportverein, in der Nachbarschaftshilfe oder bei der Feuerwehr. Bei mir sind heute Frau Becker, die seit zwanzig Jahren bei der Freiwilligen Feuerwehr ist, und Herr Tran, Student und Sprachpate für Geflüchtete. Herr Tran, wie sind Sie zu Ihrem Ehrenamt gekommen?" },
          { who: "M", t: "Meine Eltern sind selbst als Flüchtlinge aus Vietnam nach Deutschland gekommen. Sie haben mir oft erzählt, wie sehr ihnen damals Nachbarn geholfen haben. Ich wollte davon etwas zurückgeben." },
          { who: "F", t: "Bei mir war es eher Zufall. In unserem Dorf gehört die Feuerwehr einfach dazu. Mein Vater war dabei, meine Brüder auch – irgendwann bin ich mitgegangen und geblieben." },
          { who: "N", t: "Viele Vereine klagen, dass sie keinen Nachwuchs mehr finden. Woran liegt das?" },
          { who: "F", t: "Die Leute haben heute weniger Zeit, und sie wollen sich nicht mehr für viele Jahre verpflichten. Bei der Feuerwehr geht es aber nicht anders: Die Ausbildung dauert lange, und im Notfall muss man auch nachts raus." },
          { who: "M", t: "Ich glaube, die Organisationen müssen flexibler werden. Viele junge Leute würden gern helfen, aber eben projektbezogen, zum Beispiel für ein paar Monate. Wer das anbietet, findet auch Freiwillige." },
          { who: "N", t: "Sollte der Staat Ehrenamtliche stärker unterstützen, etwa mit Geld?" },
          { who: "M", t: "Eine kleine Aufwandsentschädigung fände ich fair, gerade für Studierende, die sonst jobben müssten." },
          { who: "F", t: "Da bin ich skeptisch. Wenn man für alles bezahlt wird, geht der Gedanke des Ehrenamts verloren. Viel wichtiger wäre, dass Arbeitgeber Ehrenamtliche für Einsätze freistellen, ohne dass sie Nachteile haben." },
          { who: "N", t: "Zum Schluss: Was bringt Ihnen das Ehrenamt persönlich?" },
          { who: "F", t: "Freunde fürs Leben. Wer zusammen bei einem Brand im Einsatz war, kennt sich danach sehr gut." },
          { who: "M", t: "Mir hat es geholfen, geduldiger zu werden. Das hilft mir auch im Studium." }
        ],
        items: [
          { q: "Viele Millionen Menschen in Deutschland arbeiten freiwillig und ohne Bezahlung.", a: "a" },
          { q: "Er/Sie wollte anderen Menschen etwas zurückgeben.", a: "c" },
          { q: "Langfristige Verpflichtungen schrecken viele Menschen ab.", a: "b" },
          { q: "Organisationen sollten zeitlich begrenzte Einsätze anbieten.", a: "c" },
          { q: "Bezahlung könnte den Charakter des Ehrenamts verändern.", a: "b" },
          { q: "Das Engagement hat ihm/ihr enge Freundschaften gebracht.", a: "b" }
        ] },
      { title: "Teil 4 · Vortrag", type: "mc", plays: 2, start: 23,
        instr: "Sie hören einen kurzen Vortrag zum Thema <b>„Warum wir Dinge aufschieben“</b>. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        audio: [
          { who: "M", t: "Guten Tag, meine Damen und Herren. Ich möchte heute über ein Thema sprechen, das wahrscheinlich jeder von Ihnen kennt: das Aufschieben, in der Fachsprache Prokrastination. Sie wissen, dass die Steuererklärung fällig ist, und räumen stattdessen den Keller auf." },
          { who: "M", t: "Lange hat man Aufschieben für ein Problem der Zeitplanung gehalten. Die Forschung zeigt aber: Es handelt sich in erster Linie um ein Problem der Gefühlsregulation. Wir schieben nicht die Aufgaben auf, sondern die unangenehmen Gefühle, die mit ihnen verbunden sind – Langeweile, Unsicherheit oder die Angst zu versagen." },
          { who: "M", t: "Interessant ist, dass Aufschieben nichts mit Faulheit zu tun hat. Viele Betroffene sind sehr fleißig – sie erledigen eben nur andere, angenehmere Dinge. Besonders häufig betroffen sind übrigens Perfektionisten: Wer glaubt, eine Aufgabe perfekt erledigen zu müssen, fängt lieber gar nicht erst an." },
          { who: "M", t: "Gelegentliches Aufschieben ist harmlos. Problematisch wird es, wenn es zum Dauerzustand wird. Studien zeigen, dass chronisches Aufschieben mit Schlafproblemen und Stress zusammenhängt und auf Dauer der Gesundheit schaden kann." },
          { who: "M", t: "Was kann man tun? Erstens: Teilen Sie große Aufgaben in sehr kleine Schritte. „Hausarbeit schreiben“ wirkt abschreckend, „die ersten drei Quellen notieren“ nicht. Zweitens: Arbeiten Sie mit festen Zeitfenstern, zum Beispiel fünfundzwanzig Minuten konzentriert, dann fünf Minuten Pause. Drittens – und das überrascht viele: Seien Sie nachsichtig mit sich selbst. In einer Studie mit Studierenden schoben diejenigen, die sich ihr Aufschieben verziehen hatten, vor der nächsten Prüfung weniger auf als diejenigen, die sich Vorwürfe machten." },
          { who: "M", t: "Lassen Sie mich mit einem Gedanken schließen: Das Ziel ist nicht, nie wieder etwas aufzuschieben. Das Ziel ist, bewusst zu entscheiden, was man wann tut. Vielen Dank." }
        ],
        items: [
          { q: "Als typisches Beispiel für Aufschieben nennt der Redner, dass man …", o: ["den Keller aufräumt, statt die Steuererklärung zu machen.", "die Steuererklärung zu früh abgibt.", "zu wenig schläft."], a: 0 },
          { q: "Nach heutiger Forschung ist Aufschieben vor allem …", o: ["ein Zeichen schlechter Zeitplanung.", "eine Art, unangenehmen Gefühlen auszuweichen.", "eine Folge von zu viel Arbeit."], a: 1 },
          { q: "Menschen, die viel aufschieben, sind …", o: ["oft durchaus fleißig.", "meistens faul.", "selten Perfektionisten."], a: 0 },
          { q: "Perfektionisten schieben häufig auf, weil sie …", o: ["zu viele Aufgaben gleichzeitig haben.", "keine Freude an der Arbeit haben.", "fürchten, ihren hohen Ansprüchen nicht zu genügen."], a: 2 },
          { q: "Chronisches Aufschieben kann …", o: ["die Kreativität fördern.", "der Gesundheit schaden.", "den Schlaf verbessern."], a: 1 },
          { q: "Große Aufgaben sollte man …", o: ["möglichst schnell auf einmal erledigen.", "an andere abgeben.", "in kleine Teilschritte zerlegen."], a: 2 },
          { q: "In der erwähnten Studie schoben Studierende weniger auf, die …", o: ["sich streng kritisiert hatten.", "sich ihr Aufschieben verziehen hatten.", "mehr Pausen gemacht hatten."], a: 1 },
          { q: "Das Ziel ist laut dem Redner, …", o: ["bewusst über die eigene Zeit zu entscheiden.", "nie mehr etwas aufzuschieben.", "nur noch angenehme Aufgaben zu erledigen."], a: 0 }
        ] }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 75,
    intro: "Teil 1 (50 min): a forum post, about 150 words. Teil 2 (25 min): a formal message, about 100 words.",
    parts: [
      { title: "Teil 1 · Forumsbeitrag (ca. 150 Wörter)", type: "write", words: "150",
        task: "Sie schreiben einen Forumsbeitrag zum Thema <b>Lebensmittelverschwendung</b>. Bearbeiten Sie <b>alle vier</b> Punkte. Denken Sie an eine Einleitung und einen Schluss. Bei der Bewertung wird darauf geachtet, wie genau die Inhaltspunkte bearbeitet sind, wie korrekt der Text ist und wie gut die Sätze und Abschnitte miteinander verknüpft sind.",
        points: ["Äußern Sie Ihre Meinung dazu, dass so viele Lebensmittel weggeworfen werden.", "Nennen Sie Gründe, warum private Haushalte Lebensmittel wegwerfen.", "Nennen Sie Möglichkeiten, weniger Lebensmittel zu verschwenden.", "Nennen Sie Vorteile, die das für Verbraucherinnen und Verbraucher hat."],
        model: "In Deutschland landen jedes Jahr Millionen Tonnen Lebensmittel im Müll – ein großer Teil davon in privaten Haushalten. Ich finde das erschreckend, denn gleichzeitig hungern weltweit viele Menschen, und für jedes weggeworfene Produkt wurden Wasser, Energie und Arbeit verschwendet.\nDie Gründe sind vielfältig. Viele kaufen mehr, als sie brauchen, weil Sonderangebote locken. Außerdem wird das Mindesthaltbarkeitsdatum oft missverstanden: Joghurt ist nach diesem Datum meist noch lange genießbar.\nDabei gibt es einfache Lösungen. Wer vor dem Einkauf einen Plan macht, kauft gezielter ein. Reste lassen sich kreativ weiterverwenden, und über Apps oder Foodsharing-Initiativen kann man überschüssige Lebensmittel an andere weitergeben.\nDavon profitieren Verbraucher auch selbst: Sie sparen Geld, weil sie weniger kaufen, und sie lernen, bewusster zu kochen.\nZusammenfassend bin ich überzeugt, dass jeder Einzelne einen Beitrag leisten kann – oft genügen schon kleine Veränderungen im Alltag." },
      { title: "Teil 2 · Formelle Nachricht (ca. 100 Wörter)", type: "write", words: "100", greeting: true, formal: true,
        task: "Sie sind Mitglied in einem Sportverein. Der Vorstand möchte die Mitgliedsbeiträge um 30 Prozent erhöhen. Schreiben Sie eine Nachricht an die Vorsitzende, Frau Dr. Hartmann. Überlegen Sie sich eine passende Reihenfolge für die Inhaltspunkte. Vergessen Sie nicht Anrede und Gruß.",
        points: ["Zeigen Sie Verständnis für die Situation des Vereins.", "Beschreiben Sie, welche Folgen die Erhöhung für Sie hat.", "Machen Sie einen Vorschlag für eine andere Lösung.", "Bitten Sie darum, das Thema auf der nächsten Mitgliederversammlung zu besprechen."],
        model: "Sehr geehrte Frau Dr. Hartmann,\nmit großem Interesse habe ich gelesen, dass der Vorstand die Mitgliedsbeiträge um 30 Prozent erhöhen möchte. Ich kann gut verstehen, dass die Kosten für Energie und Hallenmiete stark gestiegen sind und der Verein neue Einnahmen braucht.\nFür meine Familie wäre die Erhöhung allerdings ein Problem: Meine beiden Kinder und ich sind Mitglieder, sodass wir im Jahr über 200 Euro mehr bezahlen müssten.\nWäre es nicht möglich, einen günstigeren Familientarif einzuführen oder zusätzliche Sponsoren zu suchen? Gern würde ich mich auch bei der Organisation eines Vereinsfestes beteiligen, um Geld zu sammeln.\nIch möchte Sie daher bitten, das Thema auf der nächsten Mitgliederversammlung zu besprechen.\nMit freundlichen Grüßen\nDaniel Weber" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "Teil 1: a short talk (about 4 minutes) on one of two topics, then questions. Teil 2: a discussion with your partner (about 5 minutes).",
    parts: [
      { title: "Teil 1 · Vortrag halten", type: "speak", prep: 15, talk: 4,
        task: "Sie nehmen an einem Seminar teil und halten einen kurzen Vortrag (ca. 4 Minuten). Wählen Sie ein Thema. Strukturieren Sie Ihren Vortrag mit Einleitung, Hauptteil und Schluss. Danach stellt Ihnen Ihr Partner / die Prüferin Fragen.<br><b>Thema 1: Wohnen im Alter</b> · <b>Thema 2: Reisen mit dem Flugzeug</b> (Das Modell unten ist zu Thema 1.)",
        points: ["Thema 1: Beschreiben Sie mehrere Wohnformen für ältere Menschen.", "Thema 1: Beschreiben Sie eine Wohnform genauer.", "Thema 1: Nennen Sie Vor- und Nachteile und bewerten Sie diese.", "Thema 2: Beschreiben Sie mehrere Gründe, warum Menschen fliegen.", "Thema 2: Beschreiben Sie einen Grund genauer.", "Thema 2: Nennen Sie Vor- und Nachteile und bewerten Sie diese."],
        phrases: ["Ich möchte heute über … sprechen.", "Mein Vortrag besteht aus drei Teilen: …", "Zunächst möchte ich einige Möglichkeiten vorstellen: …", "Genauer eingehen möchte ich auf …", "Ein wesentlicher Vorteil ist, dass …", "Allerdings darf man nicht vergessen, dass …", "Alles in allem halte ich … für …", "Vielen Dank für Ihre Aufmerksamkeit. Gibt es Fragen?"],
        examiner: [{ who: "M", t: "Vielen Dank für den Vortrag. Sie haben gesagt, dass Mehrgenerationenhäuser für alle Beteiligten Vorteile haben. Gibt es nicht auch Konflikte zwischen Jung und Alt?" }],
        model: "Ich möchte heute über das Thema „Wohnen im Alter“ sprechen. Mein Vortrag besteht aus drei Teilen: Zuerst stelle ich verschiedene Wohnformen vor, danach gehe ich genauer auf das Mehrgenerationenhaus ein, und zum Schluss wäge ich Vor- und Nachteile ab.\nÄltere Menschen haben heute viele Möglichkeiten. Die meisten möchten so lange wie möglich in der eigenen Wohnung bleiben, oft mit Unterstützung eines Pflegedienstes. Andere ziehen in betreutes Wohnen, wo sie selbstständig leben, aber im Notfall Hilfe bekommen. Daneben gibt es Pflegeheime und immer häufiger Wohngemeinschaften für Senioren.\nGenauer eingehen möchte ich auf das Mehrgenerationenhaus. Dort wohnen Familien, Singles und ältere Menschen unter einem Dach. Jeder hat seine eigene Wohnung, aber es gibt Gemeinschaftsräume, und man hilft sich gegenseitig: Die Jüngeren gehen einkaufen, die Älteren passen auf die Kinder auf.\nEin wesentlicher Vorteil ist, dass ältere Menschen nicht vereinsamen und sich gebraucht fühlen. Allerdings darf man nicht vergessen, dass solche Projekte viel Organisation erfordern und es nicht genügend Plätze gibt. Für Menschen, die intensive Pflege brauchen, sind sie außerdem nicht geeignet.\nAlles in allem halte ich das Mehrgenerationenhaus für ein sehr sinnvolles Modell, das stärker gefördert werden sollte. Vielen Dank für Ihre Aufmerksamkeit. Gibt es Fragen?" },
      { title: "Teil 2 · Diskussion führen", type: "speak", prep: 0, talk: 5,
        task: "Sie sind Teilnehmende eines Debattierclubs und diskutieren über die Frage: <b>„Sollten Hausaufgaben in der Schule abgeschafft werden?“</b><br>· Tauschen Sie Ihren Standpunkt und Ihre Argumente aus.<br>· Reagieren Sie auf die Argumente Ihres Gesprächspartners / Ihrer Gesprächspartnerin.<br>· Fassen Sie am Ende zusammen: Sind Sie dafür oder dagegen?<br>Sie können diese Stichpunkte zu Hilfe nehmen:",
        points: ["Lernerfolg wird größer / kleiner?", "Chancengleichheit?", "Freizeit und Familie?", "Rolle der Lehrkräfte?"],
        phrases: ["Meiner Ansicht nach sollten …, weil …", "Da bin ich anderer Meinung. …", "Das mag sein, aber bedenken Sie, dass …", "Ein wichtiges Argument ist für mich …", "Wie sehen Sie das?", "Da gebe ich Ihnen recht.", "Fassen wir zusammen: …"],
        examiner: [{ who: "F", t: "Ich bin klar dafür, Hausaufgaben abzuschaffen. Kinder, deren Eltern helfen können, haben einen riesigen Vorteil. Die anderen sitzen allein vor Aufgaben, die sie nicht verstehen. Das ist ungerecht. Wie sehen Sie das?" }],
        model: "Das ist ein wichtiges Argument, und ich gebe Ihnen recht, dass nicht alle Kinder zu Hause die gleiche Unterstützung bekommen. Trotzdem bin ich gegen eine komplette Abschaffung. Durch Hausaufgaben lernen Schülerinnen und Schüler, selbstständig zu arbeiten und sich die Zeit einzuteilen – das brauchen sie später im Studium und im Beruf.\nDas mag sein, aber dann sollte das in der Schule passieren, zum Beispiel in Lernzeiten mit Lehrkräften, die bei Fragen helfen.\nDas wäre tatsächlich eine gute Lösung, allerdings nur, wenn es genug Personal gibt. Und manche Dinge, etwa Vokabeln, muss man einfach regelmäßig wiederholen, auch zu Hause.\nDa haben Sie recht. Kurze Wiederholungsaufgaben sind etwas anderes als stundenlange Projekte, bei denen am Ende die Eltern die Arbeit machen.\nFassen wir zusammen: Sie sind für die Abschaffung, ich bin dagegen. Wir sind uns aber einig, dass Hausaufgaben kurz sein sollten und die Schule mehr Lernzeit mit Betreuung anbieten muss." }
    ]
  }
  }
};
