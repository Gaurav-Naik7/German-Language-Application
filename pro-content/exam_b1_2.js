/* =========================================================
   Mock exam B1 – set 2. Original tasks that follow the
   structure of the Goethe-Zertifikat B1 (Lesen 6/6/7/7/4,
   Hören 10/5/7/8, Schreiben 3 tasks, Sprechen 3 parts).
   Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS['B1-2'] = {
  level: "B1", set: 2,
  title: "Übungstest B1 · Satz 2",
  pass: 60,
  intro: "A second complete B1 exam: Lesen (65 min), Hören (~40 min), Schreiben (60 min), Sprechen (~15 min, with a partner). Topics: moving to the country, libraries, canteens, travel, shopping on Sundays, school and media, volunteering.",
  tips: [
    "<b>Lesen Teil 1:</b> statements often paraphrase the text (<i>Miete sehr hoch</i> = <i>fast die Hälfte des Einkommens</i>). Look for the meaning, not the same words.",
    "<b>Lesen Teil 4:</b> a person can mention the other side (<i>Zugegeben …</i>, <i>Trotzdem …</i>) – what counts is the final position.",
    "<b>Hören Teil 1:</b> the first task of each text asks about the general topic or situation, the second about a detail.",
    "<b>Hören Teil 3:</b> you hear the conversation only once. Note who says what; statements follow the order of the conversation.",
    "<b>Schreiben Aufgabe 2:</b> start by reacting to the guest-book post (<i>Ich stimme … zu / Ich sehe das anders</i>), then give reasons and an example."
  ],
  modules: {
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 65,
    intro: "Five parts: a blog post, two newspaper articles, ads, opinions, and a set of rules.",
    parts: [
      { title: "Teil 1 · Blog", type: "rf",
        instr: "Lesen Sie den Text und die Aufgaben 1 bis 6 dazu. Wählen Sie: Sind die Aussagen richtig oder falsch?",
        text: `<div class="letter"><h4>Ein halbes Jahr auf dem Land</h4><p>Hallo zusammen, viele von euch haben gefragt, wie es uns nach dem Umzug geht – hier also endlich ein Bericht! Vor sechs Monaten sind mein Mann Kai, unsere Tochter Ella und ich von München in ein kleines Dorf in Niederbayern gezogen. Der Grund war ganz einfach: Für unsere Dreizimmerwohnung in der Stadt haben wir fast die Hälfte unseres Einkommens bezahlt. Hier wohnen wir in einem alten Bauernhaus mit großem Garten und zahlen weniger als die Hälfte.</p><p>Natürlich gab es auch Bedenken. Meine Eltern dachten, wir würden uns auf dem Dorf langweilen. Das Gegenteil ist der Fall! Schon in der ersten Woche hat uns die Nachbarin zum Kaffee eingeladen. Inzwischen singe ich im Chor, und Kai ist Mitglied bei der Freiwilligen Feuerwehr. Ella geht in den Kindergarten im Nachbarort und hat schon viele Freundinnen.</p><p>Der einzige Nachteil: Ohne Auto geht hier fast nichts. Der Bus fährt nur zweimal am Tag, am Wochenende gar nicht. Wir haben deshalb ein gebrauchtes Auto gekauft, obwohl wir in München nie eins gebraucht haben.</p><p>Beruflich hat sich für mich wenig geändert: Ich arbeite als Grafikerin fast nur von zu Hause aus. Nur einmal im Monat fahre ich für ein Teammeeting nach München. Kai hatte mehr Glück als gedacht: Er hat eine Stelle als Lehrer an der Schule in der Kreisstadt bekommen.</p><p>Würden wir es wieder tun? Auf jeden Fall!</p><p>Eure Nina</p></div>`,
        items: [
          { q: "Nina und ihre Familie wohnen seit einem halben Jahr auf dem Land.", a: true },
          { q: "Die Miete in München war für die Familie sehr hoch.", a: true, e: "fast die Hälfte des Einkommens" },
          { q: "Ninas Eltern fanden die Idee von Anfang an gut.", a: false, e: "Sie dachten, die Familie würde sich langweilen." },
          { q: "Die Familie hat im Dorf schnell Kontakte gefunden.", a: true },
          { q: "Auf dem Land braucht die Familie kein Auto.", a: false },
          { q: "Nina muss jede Woche nach München fahren.", a: false, e: "Nur einmal im Monat." }
        ] },
      { title: "Teil 2 · Zeitungsartikel", type: "mc", start: 7,
        instr: "Lesen Sie die Texte aus der Presse und die Aufgaben 7 bis 12 dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        items: [
          { text: `<h4>Die Bibliothek als Wohnzimmer der Stadt</h4><p>Lange galten öffentliche Bibliotheken als verstaubt. Doch die Zahl der Besucher steigt wieder – allerdings aus anderen Gründen als früher. In vielen Stadtbibliotheken kann man heute nicht nur Bücher und Filme ausleihen, sondern auch Nähmaschinen, Werkzeug oder Musikinstrumente. In einem Raum mit 3D-Druckern können Besucher kostenlos eigene Ideen ausprobieren. „Viele Menschen kommen gar nicht wegen der Bücher“, sagt Bibliotheksleiterin Hannah Ritter. „Sie suchen einen ruhigen Ort zum Lernen oder Arbeiten, an dem man nichts kaufen muss.“ Besonders beliebt sind die sogenannten „Open Libraries“: In einigen kleineren Städten können Leserinnen und Leser die Bibliothek auch abends und sonntags nutzen, wenn kein Personal da ist. Sie öffnen die Tür einfach mit ihrem Bibliotheksausweis. Kritiker befürchten, dass so langfristig Arbeitsplätze verloren gehen. Ritter sieht das anders: Das Personal habe nun mehr Zeit für Beratung und Veranstaltungen.</p>`,
            q: "In dem Text geht es darum, dass Bibliotheken …", o: ["immer weniger Besucher haben.", "heute viele neue Angebote machen.", "nur noch digitale Medien anbieten."], a: 1 },
          { q: "Viele Besucher kommen in die Bibliothek, weil …", o: ["sie dort günstig Bücher kaufen können.", "sie Hilfe bei der Arbeitssuche bekommen.", "sie einen ruhigen Platz suchen, an dem man nichts bezahlen muss."], a: 2 },
          { q: "In einer „Open Library“ …", o: ["kann man auch ohne Personal hinein.", "arbeiten abends mehr Mitarbeiter.", "gibt es keine Bibliotheksausweise mehr."], a: 0 },
          { text: `<h4>Zweimal pro Woche ohne Fleisch</h4><p>Seit Januar gibt es in der Kantine eines großen Autozulieferers in Stuttgart montags und donnerstags nur vegetarische Gerichte. Die Idee kam nicht von der Geschäftsführung, sondern von einer Gruppe von Auszubildenden, die in einem Umweltprojekt den CO₂-Ausstoß des Unternehmens untersucht hatten. Anfangs gab es heftige Proteste: Fast 300 Beschäftigte unterschrieben eine Liste gegen den Plan. Inzwischen hat sich die Aufregung gelegt. Laut Küchenchef Markus Pohl essen an den fleischfreien Tagen nur etwa zehn Prozent weniger Menschen in der Kantine als sonst. „Wichtig war, dass wir nicht einfach das Fleisch weggelassen, sondern neue Rezepte entwickelt haben“, erklärt Pohl. Besonders gut kommt ein Linsencurry an, das inzwischen auch an anderen Tagen auf der Karte steht. Wer trotzdem nicht auf Fleisch verzichten möchte, kann sich ein Brötchen mit Wurst aus dem Automaten holen.</p>`,
            q: "Der Vorschlag für die vegetarischen Tage kam von …", o: ["der Firmenleitung.", "dem Küchenchef.", "jungen Leuten, die im Betrieb eine Ausbildung machen."], a: 2 },
          { q: "An den fleischfreien Tagen …", o: ["kommen kaum noch Gäste in die Kantine.", "essen nur etwas weniger Menschen in der Kantine.", "protestieren immer noch viele Beschäftigte."], a: 1 },
          { q: "Der Küchenchef meint, dass …", o: ["neue Gerichte für den Erfolg wichtig waren.", "Linsen bei den Gästen nicht beliebt sind.", "es in der Kantine bald gar kein Fleisch mehr gibt."], a: 0 }
        ] },
      { title: "Teil 3 · Anzeigen", type: "match", none: true, start: 13,
        instr: "Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j. Wählen Sie: Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Für eine Situation gibt es keine passende Anzeige: markieren Sie dann x (in der Prüfung: 0).<br><i>Ihre Bekannten suchen Angebote rund um Urlaub und Reisen.</i>",
        options: [
          "<b>Sprachreisen nach Malta</b> – Englisch lernen am Meer, zwei Wochen inkl. Unterkunft in einer Gastfamilie, ab 990 €.",
          "<b>Fahrradverleih am Bodensee</b> – E-Bikes und Tourenräder ab 15 € pro Tag, Kinderanhänger kostenlos.",
          "<b>Wohnungstausch international</b> – Tauschen Sie Ihre Wohnung für den Urlaub! Keine Hotelkosten. Mitgliedschaft 120 € im Jahr.",
          "<b>Wandern ohne Stress</b> – Leichte Touren in den Alpen für Senioren, Gepäcktransport inklusive, Reiseleitung mit Erste-Hilfe-Ausbildung.",
          "<b>Last-Minute-Flüge</b> – Kurzentschlossene fliegen günstiger! Abflug innerhalb von 7 Tagen, Ziele in ganz Europa.",
          "<b>Urlaub auf dem Bauernhof im Allgäu</b> – Kinder füttern die Tiere und reiten auf Ponys. Ferienwohnungen für Familien.",
          "<b>Kochreise Toskana</b> – Eine Woche italienisch kochen lernen mit Profiköchen, Weinprobe inklusive.",
          "<b>Tiersitter Müller</b> – Wir versorgen Ihre Katze oder Ihren Hund bei Ihnen zu Hause, während Sie verreist sind.",
          "<b>Busreisen zum Weihnachtsmarkt</b> – Tagesfahrten nach Nürnberg und Dresden, Abfahrt 7 Uhr ab Busbahnhof.",
          "<b>Reiseversicherung online</b> – Krankenversicherung für Reisen ins Ausland ab 9 € im Jahr. Sofortiger Schutz."
        ],
        items: [
          { q: "Herr und Frau Lehmann (72 und 75) möchten in den Bergen wandern, aber nicht zu anstrengend.", a: "d" },
          { q: "Frau Kim fährt zwei Wochen weg und weiß nicht, wer sich um ihre Katze kümmert.", a: "h" },
          { q: "Familie Braun möchte mit ihren Kindern (5 und 7) Ferien machen, bei denen die Kinder Tiere erleben.", a: "f" },
          { q: "Paul möchte im Urlaub lernen, wie man Pasta und Risotto selbst macht.", a: "g" },
          { q: "Sandra reist nach Kanada und braucht eine Krankenversicherung für das Ausland.", a: "j" },
          { q: "Tobias hat wenig Geld und möchte in den Ferien in Paris wohnen, ohne ein Hotel zu bezahlen.", a: "c" },
          { q: "Marina möchte im Urlaub einen Tauchkurs machen.", a: "x", e: "Keine Anzeige bietet einen Tauchkurs an." }
        ] },
      { title: "Teil 4 · Meinungen: Sollen Geschäfte auch sonntags öffnen?", type: "yn", start: 20,
        instr: "Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person <b>für</b> die Öffnung der Geschäfte am Sonntag?<br><i>In einer Zeitung lesen Sie Kommentare zu einem Artikel über verkaufsoffene Sonntage.</i>",
        items: [
          { q: "<b>Erik, 34, Verkäufer:</b> Ich arbeite schon jeden Samstag bis 20 Uhr. Wenn die Geschäfte auch sonntags öffnen, habe ich gar keine Zeit mehr für meine Familie. Der Sonntag muss frei bleiben.", a: false },
          { q: "<b>Larissa, 27, Krankenschwester:</b> Ich arbeite im Schichtdienst und habe oft nur am Sonntag frei. Für mich wäre es eine große Erleichterung, wenn ich dann einkaufen könnte. In vielen anderen Ländern ist das ganz normal.", a: true },
          { q: "<b>Herbert, 66, Rentner:</b> Zugegeben, manchmal fehlt mir am Sonntag auch etwas im Kühlschrank. Aber dafür gibt es Tankstellen und Bäckereien am Bahnhof. Mehr brauchen wir nicht. Der Sonntag ist ein Tag der Ruhe.", a: false },
          { q: "<b>Melanie, 41, Buchhändlerin:</b> Wir kleinen Läden verlieren jedes Jahr Kunden an den Onlinehandel. Das Internet hat sieben Tage die Woche geöffnet – warum sollen wir das nicht dürfen? Natürlich nur freiwillig.", a: true },
          { q: "<b>Dominik, 22, Student:</b> Für Studenten wären Sonntagsjobs eine gute Möglichkeit, Geld zu verdienen. Trotzdem bin ich skeptisch: Am Ende profitieren nur die großen Ketten, und die Angestellten können nicht wählen, ob sie arbeiten wollen. Deshalb lieber nicht.", a: false },
          { q: "<b>Sophie, 38, Mutter von drei Kindern:</b> Unter der Woche schaffe ich es kaum, mit den Kindern Schuhe oder Kleidung zu kaufen. Am Sonntag hätten wir endlich Zeit, in Ruhe gemeinsam einkaufen zu gehen.", a: true },
          { q: "<b>Klaus, 53, Gewerkschafter:</b> Studien zeigen, dass längere Öffnungszeiten nicht zu mehr Umsatz führen. Die Menschen geben ihr Geld nur an anderen Tagen aus. Die Nachteile hätten am Ende nur die Beschäftigten.", a: false }
        ] },
      { title: "Teil 5 · Badeordnung", type: "mc", start: 27,
        instr: "Lesen Sie die Aufgaben 27 bis 30 und den Text dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.<br><i>Sie informieren sich über die Regeln im Hallenbad Ihrer Stadt.</i>",
        text: `<div class="sign" style="text-align:left"><b>Badeordnung – Hallenbad Am Stadtpark</b><br><br>
          <b>Öffnungszeiten:</b> Mo–Fr 6:30–21:00 Uhr, Sa/So 8:00–18:00 Uhr. Einlass bis eine Stunde vor Schließung. Das Becken muss 15 Minuten vor Schließung verlassen werden.<br>
          <b>Kinder:</b> Kinder unter 7 Jahren dürfen das Bad nur in Begleitung einer erwachsenen Person besuchen. Kinder, die nicht schwimmen können, müssen Schwimmhilfen tragen.<br>
          <b>Hygiene:</b> Vor dem Betreten des Beckens ist gründlich zu duschen. Straßenschuhe sind im Barfußbereich nicht erlaubt.<br>
          <b>Wertsachen:</b> Für Wertsachen stehen Schließfächer zur Verfügung (Pfand: 1-Euro-Münze). Für Wertsachen, die in den Umkleiden liegen gelassen werden, übernimmt das Bad keine Haftung.<br>
          <b>Sonstiges:</b> Das Fotografieren und Filmen anderer Badegäste ist verboten. Speisen dürfen nur im Bistro verzehrt werden.</div>`,
        items: [
          { q: "Am Samstag …", o: ["kann man bis 18 Uhr ins Bad hineingehen.", "muss man um 17:45 Uhr aus dem Wasser.", "ist das Bad geschlossen."], a: 1, e: "Schließung 18 Uhr – Becken 15 Minuten vorher verlassen; Einlass nur bis 17 Uhr." },
          { q: "Ein sechsjähriges Kind …", o: ["muss mit einem Erwachsenen kommen.", "darf allein schwimmen gehen.", "muss immer Schwimmhilfen tragen."], a: 0 },
          { q: "Für ein Schließfach …", o: ["braucht man einen eigenen Schlüssel.", "zahlt man jeden Tag eine Gebühr.", "braucht man eine Münze als Pfand."], a: 2 },
          { q: "Was ist im Bad verboten?", o: ["andere Gäste zu fotografieren", "im Bistro zu essen", "barfuß zu gehen"], a: 0 }
        ] }
    ]
  },
  /* ---------------------------------------------------------- HÖREN */
  hoeren: {
    title: "Hören", time: 40,
    intro: "Four parts. Teil 1 and 4: you hear the texts twice. Teil 2 and 3: once.",
    parts: [
      { title: "Teil 1 · Kurze Texte", type: "mc", plays: 2,
        instr: "Sie hören nun fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung.",
        items: [
          { q: "Text 1: Herr Wagner kann morgen nicht zu Frau Dr. Klein.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "F", t: "Guten Tag, Herr Wagner, hier ist die Zahnarztpraxis Dr. Klein. Sie haben morgen um neun Uhr einen Termin bei uns. Leider ist Frau Doktor Klein krank. Wir können Ihnen aber einen Termin bei ihrem Kollegen, Herrn Doktor Martens, zur gleichen Zeit anbieten. Wenn Sie lieber bei Frau Doktor Klein bleiben möchten, rufen Sie uns bitte bis heute um achtzehn Uhr an. Sonst gehen wir davon aus, dass der Termin bei Doktor Martens in Ordnung ist." }] },
          { q: "Text 1: Was soll Herr Wagner tun, wenn er zu Dr. Martens gehen möchte?", o: ["nichts", "bis 18 Uhr anrufen", "einen neuen Termin vereinbaren"], a: 0, e: "Nur wer bei Dr. Klein bleiben möchte, soll anrufen." },
          { q: "Text 2: Sie hören Tipps für Veranstaltungen am Wochenende.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "N", t: "Und hier unsere Tipps fürs Wochenende: Am Samstag findet auf dem Marktplatz das große Stadtfest statt, mit Musik, Essen aus aller Welt und einem Flohmarkt für Kinder. Wer lieber Kultur mag: Das Stadtmuseum zeigt ab Sonntag die Ausstellung „Hundert Jahre Fußball“. Der Eintritt ist am Eröffnungstag frei. Und für Sportliche: Der Stadtlauf am Sonntagmorgen startet um neun Uhr am Rathaus. Anmeldung noch bis Freitag online." }] },
          { q: "Text 2: Für den Stadtlauf kann man sich …", o: ["am Sonntagmorgen am Rathaus anmelden.", "bis Freitag im Internet anmelden.", "im Stadtmuseum anmelden."], a: 1 },
          { q: "Text 3: Reisende nach Würzburg müssen eine neue Fahrkarte kaufen.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "N", t: "Achtung am Gleis fünf: Der Regionalexpress nach Würzburg, planmäßige Abfahrt zehn Uhr zwölf, fällt heute wegen einer technischen Störung aus. Reisende nach Würzburg nehmen bitte den ICE um zehn Uhr achtundzwanzig von Gleis sieben. Ihre Fahrkarten gelten auch im ICE. Wir bitten um Entschuldigung." }],
            e: "Die Fahrkarten gelten auch im ICE." },
          { q: "Text 3: Von welchem Gleis fährt der Ersatzzug?", o: ["Gleis 5", "Gleis 12", "Gleis 7"], a: 2 },
          { q: "Text 4: Sandra sagt den Ausflug ab.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "F", t: "Hallo Tim, hier ist Sandra. Wegen unseres Ausflugs am Sonntag: Der Wetterbericht sagt Regen voraus, deshalb ist die Fahrradtour keine gute Idee. Was hältst du davon, wenn wir stattdessen ins Thermalbad fahren? Ich habe gelesen, dass es sonntags bis zweiundzwanzig Uhr geöffnet ist. Ruf mich doch heute Abend kurz zurück." }],
            e: "Sie schlägt ein anderes Ziel vor." },
          { q: "Text 4: Was schlägt Sandra vor?", o: ["einen Besuch im Thermalbad", "eine Fahrradtour im Regen", "den Ausflug zu verschieben"], a: 0 },
          { q: "Text 5: Im Westen wird es morgen regnen.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "N", t: "Das Wetter: In der Nacht ziehen von Westen Regenwolken auf. Morgen ist es im Westen und in der Mitte Deutschlands nass und windig bei Höchstwerten um zwölf Grad. Im Osten bleibt es dagegen noch trocken und mit bis zu sechzehn Grad etwas milder. Am Wochenende wird es dann überall kühler." }] },
          { q: "Text 5: Wie wird das Wetter morgen im Osten?", o: ["nass und windig", "trocken und etwas wärmer", "kühl mit Schnee"], a: 1 }
        ] },
      { title: "Teil 2 · Führung", type: "mc", plays: 1, start: 11,
        instr: "Sie hören nun einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.<br><i>Sie nehmen an einer Führung durch ein Freilichtmuseum teil.</i>",
        audio: [
          { who: "M", t: "Herzlich willkommen im Museumsdorf Lindenhof! Ich bin Thomas Berg und führe Sie heute durch unser Dorf. Die Führung dauert etwa neunzig Minuten. Hier sehen Sie, wie die Menschen auf dem Land vor zweihundert Jahren gelebt und gearbeitet haben." },
          { who: "M", t: "Alle Häuser, die Sie hier sehen, standen früher an anderen Orten. Sie wurden dort abgebaut und hier Stein für Stein wieder aufgebaut. Das älteste Gebäude ist die Mühle aus dem Jahr sechzehnhundertachtzig." },
          { who: "M", t: "Bitte bleiben Sie auf den Wegen. Die Tiere auf den Weiden sind zwar friedlich, aber füttern Sie sie bitte nicht. Sie bekommen von uns spezielles Futter." },
          { who: "M", t: "Um zwölf Uhr können Sie in der Backstube zusehen, wie Brot im alten Holzofen gebacken wird. Das Brot können Sie danach im Hofladen kaufen." },
          { who: "M", t: "Wir treffen uns am Ende der Führung wieder hier am Eingang. Wer möchte, kann am Nachmittag noch an einem Kurs teilnehmen: Heute zeigen wir, wie man früher Körbe geflochten hat. Der Kurs kostet fünf Euro, die Anmeldung ist an der Kasse." }
        ],
        items: [
          { q: "Im Museumsdorf …", o: ["wurden neue Häuser im alten Stil gebaut.", "stehen Häuser, die von anderen Orten hierher gebracht wurden.", "sind alle Häuser genau zweihundert Jahre alt."], a: 1 },
          { q: "Das älteste Gebäude ist …", o: ["die Mühle.", "die Backstube.", "der Hofladen."], a: 0 },
          { q: "Die Besucher sollen die Tiere …", o: ["mit eigenem Brot füttern.", "nur mit speziellem Futter füttern.", "nicht füttern."], a: 2 },
          { q: "Um 12 Uhr …", o: ["gibt es Mittagessen im Hofladen.", "kann man beim Brotbacken zuschauen.", "beginnt der Korbflechtkurs."], a: 1 },
          { q: "Für den Kurs am Nachmittag …", o: ["muss man sich an der Kasse anmelden.", "muss man nichts bezahlen.", "meldet man sich beim Museumsführer an."], a: 0 }
        ] },
      { title: "Teil 3 · Gespräch", type: "rf", plays: 1, start: 16,
        instr: "Sie hören nun ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben. Wählen Sie: Sind die Aussagen richtig oder falsch?<br><i>Sie sitzen im Zug und hören, wie sich eine Frau und ein Mann unterhalten.</i>",
        audio: [
          { who: "M", t: "Entschuldigung, ist der Platz hier noch frei?" },
          { who: "F", t: "Ja, bitte. … Moment mal, Jan? Jan Hoffmann aus der Schule?" },
          { who: "M", t: "Melanie! Das gibt's doch nicht! Wie lange ist das her – fünfzehn Jahre?" },
          { who: "F", t: "Mindestens! Was machst du denn im Zug nach Hamburg?" },
          { who: "M", t: "Ich fahre zu einem Vorstellungsgespräch. Ich bin Ingenieur und habe mich bei einer Firma für Windenergie beworben." },
          { who: "F", t: "Super! Und wo arbeitest du jetzt?" },
          { who: "M", t: "Bei einem Autohersteller in Wolfsburg. Die Arbeit ist eigentlich interessant, aber ich möchte lieber etwas für die Umwelt tun. Und meine Freundin wohnt in Hamburg – wir führen seit zwei Jahren eine Fernbeziehung." },
          { who: "F", t: "Verstehe. Ich bin übrigens auf dem Weg nach Hause. Ich wohne seit fünf Jahren in Hamburg und arbeite als Ärztin in einer Klinik." },
          { who: "M", t: "Ärztin! Du wolltest doch immer Tierärztin werden." },
          { who: "F", t: "Stimmt, aber für Tiermedizin war meine Abiturnote nicht gut genug. Am Ende war ich froh darüber. Jetzt habe ich einen Hund, das reicht mir an Tieren." },
          { who: "M", t: "Ha! Wollen wir uns mal treffen, wenn ich die Stelle bekomme?" },
          { who: "F", t: "Unbedingt. Hier ist meine Nummer. Und viel Glück morgen!" }
        ],
        items: [
          { q: "Jan und Melanie kennen sich von der Arbeit.", a: false, e: "Sie kennen sich aus der Schule." },
          { q: "Jan fährt nach Hamburg, weil er sich um eine Stelle bewirbt.", a: true },
          { q: "Jan ist mit seiner jetzigen Arbeit sehr unzufrieden.", a: false, e: "Die Arbeit ist „eigentlich interessant“." },
          { q: "Jans Freundin lebt in einer anderen Stadt als Jan.", a: true },
          { q: "Melanie arbeitet als Tierärztin.", a: false },
          { q: "Melanie konnte nicht Tiermedizin studieren, weil ihre Note zu schlecht war.", a: true },
          { q: "Jan und Melanie verabreden sich für morgen.", a: false, e: "Sie wollen sich treffen, wenn Jan die Stelle bekommt." }
        ] },
      { title: "Teil 4 · Radiodiskussion", type: "match", plays: 2, start: 23,
        instr: "Sie hören nun eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Ordnen Sie die Aussagen 23 bis 30 zu: Wer sagt was?<br><i>Die Moderatorin der Sendung „Thema am Abend“ diskutiert mit der Grundschullehrerin Sabine Krämer und dem Vater Jens Baumann über die Frage: „Sollen Grundschulkinder mit Tablets lernen?“</i>",
        options: ["die Moderatorin", "Frau Krämer (Lehrerin)", "Herr Baumann (Vater)"],
        audio: [
          { who: "N", t: "Guten Abend und willkommen zu „Thema am Abend“. Immer mehr Grundschulen arbeiten mit Tablets. In einigen Bundesländern bekommt sogar jedes Kind ab der dritten Klasse ein eigenes Gerät. Bei mir sind Frau Krämer, Grundschullehrerin in Kassel, und Herr Baumann, Vater von zwei Kindern und IT-Berater. Frau Krämer, Ihre Schule arbeitet seit zwei Jahren mit Tablets. Wie sind Ihre Erfahrungen?" },
          { who: "F", t: "Überwiegend positiv. Die Kinder sind motiviert, und ich kann Aufgaben viel besser an das Niveau jedes einzelnen Kindes anpassen. Ein Kind, das schneller rechnet, bekommt schwierigere Aufgaben, ohne dass die anderen es merken." },
          { who: "M", t: "Das klingt gut, aber ich sehe das kritisch. Meine Tochter ist in der zweiten Klasse. Sie verbringt zu Hause schon genug Zeit vor dem Bildschirm. In der Schule sollte sie lieber lernen, mit der Hand zu schreiben und sich zu konzentrieren." },
          { who: "N", t: "Diese Sorge haben viele Eltern. Die Studien dazu sind übrigens nicht eindeutig." },
          { who: "F", t: "Wir schreiben ja weiterhin mit der Hand! Das Tablet ist bei uns nur ein Werkzeug unter vielen, höchstens eine Stunde am Tag." },
          { who: "M", t: "Ein anderes Problem ist der Datenschutz. Viele Lernprogramme kommen von großen Firmen, die die Daten der Kinder sammeln. Als IT-Berater weiß ich, wie wertvoll diese Daten sind." },
          { who: "N", t: "Frau Krämer, wer bezahlt eigentlich die Geräte?" },
          { who: "F", t: "Bei uns die Stadt. Aber das ist leider nicht überall so. Es darf nicht sein, dass nur Kinder aus reichen Familien ein gutes Gerät haben." },
          { who: "M", t: "Da stimme ich Ihnen völlig zu. Und ich bin auch nicht grundsätzlich gegen Tablets – vielleicht ab der fünften Klasse, wenn die Grundlagen sitzen." }
        ],
        items: [
          { q: "In manchen Bundesländern bekommen alle Kinder ab einer bestimmten Klasse ein Tablet.", a: "a" },
          { q: "Mit Tablets können Kinder auf unterschiedlichem Niveau lernen.", a: "b" },
          { q: "Kinder verbringen zu Hause schon viel Zeit am Bildschirm.", a: "c" },
          { q: "Wissenschaftliche Untersuchungen kommen zu keinem klaren Ergebnis.", a: "a" },
          { q: "Das Tablet wird nur einen kleinen Teil des Schultages benutzt.", a: "b" },
          { q: "Die Daten der Kinder sind für Firmen interessant.", a: "c" },
          { q: "Die Ausstattung darf nicht vom Geld der Eltern abhängen.", a: "b" },
          { q: "Mit Tablets sollte man erst später in der Schulzeit beginnen.", a: "c" }
        ] }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 60,
    intro: "Three tasks: an informal e-mail (~80 words), an opinion in an online guest book (~80 words), and a short formal message (~40 words).",
    parts: [
      { title: "Aufgabe 1 · E-Mail an eine Freundin (ca. 80 Wörter)", type: "write", words: "80", greeting: true, informal: true,
        task: "Sie sind vor Kurzem in eine neue Wohnung umgezogen. Ihre Freundin Clara konnte Ihnen beim Umzug nicht helfen, weil sie im Urlaub war. Schreiben Sie Clara eine E-Mail. Schreiben Sie etwas zu allen drei Punkten. Denken Sie an eine passende Begrüßung und einen Gruß am Ende und bringen Sie die drei Punkte in eine sinnvolle Reihenfolge.",
        points: ["Beschreiben Sie: Wie ist die neue Wohnung?", "Begründen Sie: Warum sind Sie umgezogen?", "Machen Sie einen Vorschlag für einen Besuch."],
        model: "Liebe Clara,\nwie war dein Urlaub? Ich hoffe, du hattest schönes Wetter! Ich habe es geschafft: Seit zwei Wochen wohne ich in meiner neuen Wohnung. Sie hat drei Zimmer, eine große Küche und einen Balkon mit Blick auf den Park. Umgezogen bin ich, weil meine alte Wohnung zu klein und zu laut war. Außerdem kann ich jetzt mit dem Fahrrad zur Arbeit fahren. Hast du Lust, mich nächsten Samstag zu besuchen? Dann koche ich für dich und zeige dir mein neues Viertel.\nViele Grüße\nAnna" },
      { title: "Aufgabe 2 · Meinung im Gästebuch (ca. 80 Wörter)", type: "write", words: "80",
        task: "Sie haben im Fernsehen eine Diskussionssendung zum Thema „Ein soziales Jahr nach der Schule?“ gesehen. Im Online-Gästebuch der Sendung finden Sie folgende Meinung:<blockquote>„Ein Jahr für die Gesellschaft tut jedem jungen Menschen gut. Man lernt dabei mehr fürs Leben als in jeder Schule.“ – Robert</blockquote>Schreiben Sie nun Ihre Meinung zum Thema (ca. 80 Wörter).",
        model: "Ich stimme Robert teilweise zu. In einem sozialen Jahr, zum Beispiel in einem Krankenhaus oder einem Kindergarten, lernt man Verantwortung und sieht, wie andere Menschen leben. Viele junge Leute wissen nach der Schule auch noch nicht, was sie studieren wollen. Für sie ist ein solches Jahr eine gute Orientierung. Trotzdem finde ich, dass es freiwillig bleiben sollte. Wer schon genau weiß, welchen Beruf er lernen möchte, sollte nicht ein Jahr verlieren. Außerdem müsste die Arbeit besser bezahlt werden." },
      { title: "Aufgabe 3 · Formelle Nachricht (ca. 40 Wörter)", type: "write", words: "40", greeting: true, formal: true,
        task: "Sie haben sich für einen Kochkurs an der Volkshochschule angemeldet. Der Kursleiter, Herr Neumann, hat Sie zum ersten Termin am Montag eingeladen. Sie können aber nicht kommen. Schreiben Sie an Herrn Neumann. Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können. Vergessen Sie nicht die Anrede und den Gruß am Schluss.",
        model: "Sehr geehrter Herr Neumann,\nleider kann ich am Montag nicht zum ersten Kurstermin kommen, weil ich an diesem Abend länger arbeiten muss. Das tut mir sehr leid. Könnten Sie mir bitte die Rezepte und Informationen per E-Mail schicken? Ab nächster Woche bin ich dabei.\nMit freundlichen Grüßen\nJan Novak" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "Three parts: plan something with a partner, give a short presentation, and react to feedback and questions.",
    parts: [
      { title: "Teil 1 · Gemeinsam etwas planen", type: "speak", prep: 2, talk: 3,
        task: "Ihr Deutschkurs ist bald zu Ende. Sie möchten zusammen mit Ihrem Gesprächspartner / Ihrer Gesprächspartnerin einen Ausflug für die ganze Gruppe organisieren. Sprechen Sie über die Punkte unten, machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihres Partners. Planen und entscheiden Sie gemeinsam, was Sie tun möchten.",
        points: ["Wohin fahren?", "Wann und wie fahren?", "Was mitnehmen?", "Kosten?"],
        phrases: ["Hast du eine Idee, wohin wir fahren könnten?", "Ich fände es schön, wenn …", "Das ist keine schlechte Idee, aber …", "Was hältst du von …?", "Wir könnten doch …", "Gut, dann machen wir es so: …", "Wer kümmert sich um …?"],
        examiner: [{ who: "F", t: "Ich habe gedacht, wir könnten mit der ganzen Gruppe einen Ausflug nach Heidelberg machen. Da gibt es das Schloss und die Altstadt. Was meinst du?" }],
        model: "– Heidelberg finde ich schön, aber es ist ziemlich weit. Wir bräuchten fast zwei Stunden mit dem Zug. Was hältst du von einer Schifffahrt auf dem Rhein? Das ist nicht so weit.\n– Gute Idee! Und wann? Am besten an einem Samstag, dann haben alle Zeit.\n– Einverstanden, am letzten Samstag im Juni. Wir könnten mit dem Gruppenticket der Bahn zum Hafen fahren, das ist billiger.\n– Und was nehmen wir mit? Im Restaurant auf dem Schiff ist es bestimmt teuer.\n– Jeder könnte etwas für ein Picknick mitbringen. Ich mache einen Kartoffelsalat.\n– Super. Dann kostet der Ausflug nur etwa 25 Euro pro Person für Schiff und Zug. Ich frage die anderen, und du reservierst die Schiffstickets, okay?" },
      { title: "Teil 2 · Ein Thema präsentieren", type: "speak", prep: 3, talk: 3,
        task: "Wählen Sie ein Thema (A oder B) und halten Sie eine kurze Präsentation (ca. 3 Minuten). Thema A: <b>„Sollten Kinder ein Haustier haben?“</b> · Thema B: <b>„Online einkaufen oder im Geschäft?“</b>. Ihre Präsentation hat fünf Folien (das Modell unten ist zu Thema A):",
        points: ["Folie 1: Thema vorstellen und Inhalt / Struktur der Präsentation nennen", "Folie 2: Ihre persönlichen Erfahrungen", "Folie 3: Die Situation in Ihrem Heimatland", "Folie 4: Vor- und Nachteile & Ihre Meinung (mit Beispielen)", "Folie 5: Abschluss & Dank"],
        phrases: ["Ich möchte euch heute etwas zum Thema … erzählen.", "Zuerst …, dann …, danach … und zum Schluss …", "Als Kind hatte ich …", "In meinem Heimatland ist es so, dass …", "Ein Vorteil ist …; ein Nachteil ist …", "Ich persönlich finde, dass …", "Zum Schluss möchte ich sagen, dass …", "Vielen Dank fürs Zuhören! Habt ihr Fragen?"],
        model: "Ich möchte euch heute etwas zum Thema „Sollten Kinder ein Haustier haben?“ erzählen. Zuerst spreche ich über meine eigenen Erfahrungen, dann über die Situation in der Türkei, danach über Vor- und Nachteile, und zum Schluss sage ich meine Meinung.\nAls Kind hatte ich eine Katze. Ich musste sie jeden Tag füttern, und als sie gestorben ist, war ich sehr traurig. Trotzdem war es eine schöne Zeit.\nIn der Türkei haben viele Familien in der Stadt keine Haustiere, weil die Wohnungen klein sind. Aber auf dem Land gibt es fast überall Hunde und Katzen.\nEin Vorteil ist, dass Kinder Verantwortung lernen. Außerdem sind Tiere gute Freunde, und Hunde bringen Kinder dazu, draußen zu spielen. Ein Nachteil ist, dass Tiere Geld und Zeit kosten. Oft verlieren Kinder nach ein paar Monaten das Interesse, und dann müssen die Eltern sich kümmern. Ich persönlich finde, dass ein Haustier eine gute Idee ist – aber nur, wenn die ganze Familie dafür Zeit hat.\nZum Schluss möchte ich sagen: Ein Tier ist kein Spielzeug. Vielen Dank fürs Zuhören! Habt ihr Fragen?" },
      { title: "Teil 3 · Über ein Thema sprechen (Fragen und Feedback)", type: "speak", prep: 0, talk: 2,
        task: "Ihr Partner / Ihre Partnerin hat eine Präsentation zu Thema B („Online einkaufen oder im Geschäft?“) gehalten. Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie dann die Frage der Prüferin zu Ihrer eigenen Präsentation (Thema A).",
        points: ["Rückmeldung zur Präsentation geben", "eine Frage stellen", "auf eine Frage antworten"],
        phrases: ["Vielen Dank für deine Präsentation. Sie war sehr informativ.", "Besonders gut fand ich …", "Mich würde noch interessieren, …", "Das ist eine gute Frage. Ich glaube, …", "Darüber habe ich noch nicht nachgedacht, aber …"],
        examiner: [{ who: "F", t: "Sie haben gesagt, dass ein Haustier nur eine gute Idee ist, wenn die Familie Zeit hat. Was sollten Familien machen, die wenig Zeit haben, aber deren Kinder unbedingt ein Tier möchten?" }],
        model: "Vielen Dank für deine Präsentation, sie war sehr informativ. Besonders gut fand ich deine Beispiele für Probleme beim Online-Einkauf, zum Beispiel die vielen Rücksendungen. Mich würde noch interessieren, was du selbst häufiger machst: online kaufen oder im Geschäft?\n– Das ist eine gute Frage. Ich glaube, solche Familien könnten zuerst mit einem kleinen Tier anfangen, zum Beispiel mit Fischen. Die brauchen nicht so viel Zeit. Oder das Kind kann einem Nachbarn helfen und manchmal mit seinem Hund spazieren gehen. So merkt man, ob das Interesse wirklich groß ist." }
    ]
  }
  }
};
