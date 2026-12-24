/* =========================================================
   Mock exam B1 – set 3. Original tasks in the same structure as
   sets 1 and 2 (Lesen 5 parts, Hören 4 parts, Schreiben 3 tasks,
   Sprechen 3 parts). Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS['B1-3'] = {
  level: "B1", set: 3,
  title: "Übungstest B1 · Satz 3",
  pass: 60,
  intro: "A third complete B1 exam: Lesen (65 min), Hören (~40 min), Schreiben (60 min), Sprechen (~15 min, with a partner). Topics: buying less, living together across generations, food sharing, phones at school, a botanical garden, a sabbatical, being reachable after work.",
  tips: [
    "<b>Lesen Teil 1:</b> words like <i>fast</i>, <i>einmal</i> or <i>trotzdem</i> in the text often decide whether a statement is right or wrong.",
    "<b>Lesen Teil 3:</b> one situation has no matching ad. Check every detail of a situation (age, time, price) before you decide.",
    "<b>Lesen Teil 4:</b> many people first admit the other side (<i>Zugegeben …</i>, <i>Natürlich …</i>). Their final position counts.",
    "<b>Hören Teil 4:</b> the moderator also says things that are asked about. Note who introduces which idea.",
    "<b>Schreiben Aufgabe 3:</b> formal and short: apologise, give a reason, suggest a solution. About 40 words is enough."
  ],
  modules: {
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 65,
    intro: "Five parts: a blog post, two newspaper articles, ads, opinions, and library rules.",
    parts: [
      { title: "Teil 1 · Blog", type: "rf",
        instr: "Lesen Sie den Text und die Aufgaben 1 bis 6 dazu. Wählen Sie: Sind die Aussagen richtig oder falsch?",
        text: `<div class="letter"><h4>Ein Jahr ohne neue Kleidung</h4><p>Hallo zusammen,</p><p>vor genau einem Jahr habe ich hier angekündigt, dass ich zwölf Monate lang keine neue Kleidung kaufen werde. Viele von euch haben damals geschrieben, dass ich das nie schaffe. Heute kann ich sagen: Ich habe es geschafft – fast.</p><p>Angefangen hat alles mit einem Umzug. Beim Packen habe ich gemerkt, dass in meinem Schrank über zwanzig Teile hingen, die ich nie getragen hatte, manche sogar noch mit Preisschild. Das war mir richtig peinlich. Danach habe ich ausgerechnet, dass ich im Jahr davor fast 1500 Euro für Kleidung ausgegeben hatte.</p><p>Die ersten zwei Monate waren am schwierigsten. Immer wenn ich in der Stadt war, bin ich automatisch in Geschäfte gegangen. Deshalb habe ich mir eine Regel gemacht: Einkaufsstraßen nur noch, wenn ich dort wirklich etwas anderes erledigen muss. Außerdem habe ich alle Newsletter von Onlineshops abbestellt. Das hat sehr geholfen.</p><p>Einmal habe ich die Regel gebrochen: Im Herbst sind meine Winterschuhe kaputtgegangen, und gebrauchte Schuhe in meiner Größe habe ich nicht gefunden. Ohne warme Schuhe wollte ich nicht durch den Winter gehen.</p><p>Was ich stattdessen gemacht habe? Ich habe mit Freundinnen zwei Kleidertausch-Partys organisiert. Jede bringt Sachen mit, die sie nicht mehr trägt, und nimmt andere mit nach Hause. Außerdem habe ich gelernt, Knöpfe anzunähen und kleine Löcher zu reparieren – das hat mir meine Oma per Videoanruf gezeigt.</p><p>Werde ich jetzt wieder so viel kaufen wie früher? Sicher nicht. Aber ein zweites Jahr mache ich auch nicht. Mein Plan: Ich kaufe nur noch, was ich wirklich brauche, und wenn möglich gebraucht.</p><p>Eure Paula</p></div>`,
        items: [
          { q: "Paula hat ihr Ziel ohne eine einzige Ausnahme erreicht.", a: false, e: "Sie hat einmal neue Winterschuhe gekauft." },
          { q: "Beim Umzug hat Paula Kleidungsstücke gefunden, die sie nie getragen hatte.", a: true },
          { q: "Am Anfang fiel es Paula besonders schwer, nichts zu kaufen.", a: true },
          { q: "Paula liest weiterhin die Newsletter von Onlineshops.", a: false, e: "Sie hat alle Newsletter abbestellt." },
          { q: "Paulas Großmutter hat ihr gezeigt, wie man Kleidung repariert.", a: true },
          { q: "Paula möchte das Experiment noch ein Jahr weitermachen.", a: false }
        ] },
      { title: "Teil 2 · Zeitungsartikel", type: "mc", start: 7,
        instr: "Lesen Sie die Texte aus der Presse und die Aufgaben 7 bis 12 dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        items: [
          { text: `<h4>Unter einem Dach</h4><p>Als Ingrid Behrens (74) nach dem Tod ihres Mannes allein in ihrem großen Haus in Lüneburg lebte, fühlte sie sich oft einsam. Heute wohnt sie in einem Mehrgenerationenhaus am Stadtrand: zwölf Wohnungen, in denen Familien, Studierende und Rentner leben. Jeder hat seine eigene Wohnung, aber es gibt einen großen Gemeinschaftsraum, einen Garten und eine Werkstatt, die alle nutzen.</p><p>„Niemand muss hier etwas tun, aber fast alle machen mit“, erzählt Behrens. Sie liest zweimal pro Woche den Kindern der Nachbarn vor. Dafür hilft ihr ein Student beim Einkaufen und erklärt ihr das Smartphone. Einmal im Monat gibt es eine Hausversammlung, bei der gemeinsam entschieden wird, zum Beispiel über neue Anschaffungen oder Feste.</p><p>Ganz ohne Konflikte geht es nicht. Lärm von spielenden Kindern oder die Frage, wer den Garten pflegt, sorgen manchmal für Streit. „Aber wir reden darüber, statt uns zu ärgern“, sagt Behrens. Die Nachfrage ist groß: Auf der Warteliste stehen über vierzig Interessenten.</p>`,
            q: "In dem Text geht es um …", o: ["ein Haus, in dem verschiedene Generationen zusammen wohnen.", "ein Altenheim am Stadtrand.", "eine Wohngemeinschaft für Studierende."], a: 0 },
          { q: "Ingrid Behrens …", o: ["bekommt Hilfe und hilft selbst anderen.", "muss jede Woche im Garten arbeiten.", "hat im Haus keine eigene Wohnung."], a: 0 },
          { q: "Konflikte …", o: ["gibt es im Haus überhaupt nicht.", "werden im Gespräch gelöst.", "führen dazu, dass viele Bewohner ausziehen."], a: 1 },
          { text: `<h4>Zu gut für die Tonne</h4><p>Jeden Abend um 20 Uhr steht Jonas Wendt (31) vor einer Bäckerei in Dresden. Was dort nicht verkauft wurde – Brot, Brötchen, manchmal Kuchen –, packt er in große Taschen. Jonas ist einer von rund 300 Freiwilligen einer Foodsharing-Gruppe in der Stadt. Die Gruppe hat Vereinbarungen mit über 60 Geschäften, Restaurants und Kantinen: Lebensmittel, die nicht mehr verkauft werden können, aber noch gut sind, werden abgeholt und kostenlos weitergegeben.</p><p>Verteilt wird das Essen über sogenannte „Fair-Teiler“: Regale und Kühlschränke an öffentlichen Orten, an denen sich jeder bedienen kann. „Viele denken, das ist nur etwas für arme Menschen“, sagt Jonas. „Aber es geht vor allem darum, dass gutes Essen nicht im Müll landet.“</p><p>Auch für die Geschäfte lohnt sich die Zusammenarbeit: Sie haben weniger Müll und zahlen deshalb weniger für die Entsorgung. Strenge Regeln gibt es trotzdem: Fleisch und Fisch dürfen in den öffentlichen Kühlschränken nicht abgegeben werden, und alle Freiwilligen müssen eine kurze Schulung zur Hygiene machen.</p>`,
            q: "Jonas Wendt …", o: ["holt Lebensmittel ab, die nicht verkauft wurden.", "arbeitet als Bäcker in Dresden.", "verkauft Brot zu günstigen Preisen."], a: 0 },
          { q: "Laut Jonas ist das wichtigste Ziel der Gruppe, …", o: ["armen Menschen zu helfen.", "dass keine guten Lebensmittel weggeworfen werden.", "neue Freiwillige zu finden."], a: 1 },
          { q: "In den öffentlichen Kühlschränken …", o: ["darf man alle Lebensmittel abgeben.", "darf man kein Fleisch abgeben.", "gibt es nur Brot und Kuchen."], a: 1 }
        ] },
      { title: "Teil 3 · Anzeigen", type: "match", none: true, start: 13,
        instr: "Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j. Wählen Sie: Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Für eine Situation gibt es keine passende Anzeige: markieren Sie dann x.",
        options: [
          "<b>Saisonjobs in Irland</b> – Hotels und Cafés an der Westküste suchen für Juli und August Servicekräfte ab 18 Jahren. Unterkunft wird gestellt.",
          "<b>Erlebnisbauernhof Sonnental</b> – Tiere füttern, Traktor fahren, Brot backen. Für Familien mit Kindern ab 4 Jahren, Sa und So 10–17 Uhr.",
          "<b>Rückenfit</b> – Gymnastik für einen gesunden Rücken. Für Einsteigerinnen und Einsteiger jeden Alters. Volkshochschule, donnerstags 18 Uhr.",
          "<b>Webdesign für Einsteiger</b> – In sechs Abenden zur eigenen Homepage. Keine Vorkenntnisse nötig. Bitte eigenen Laptop mitbringen.",
          "<b>Ferienwohnung „Möwennest“</b> – 3 Zimmer, 200 m zum Ostseestrand. Juli und August 85 € pro Nacht für bis zu 5 Personen.",
          "<b>Biete – Suche – Verschenke</b> – Das Online-Portal für Ihre Nachbarschaft. Möbel, Kleidung, Spielzeug: Anzeigen kostenlos aufgeben.",
          "<b>Italienisch kochen mit Giulia</b> – Pasta, Risotto und Tiramisu selbst gemacht. Freitags 18–21 Uhr, 45 € pro Abend inklusive Zutaten.",
          "<b>Englisch-Sprachreise nach London</b> – Zwei Wochen Intensivkurs, Unterkunft in Gastfamilien. Für Schülerinnen und Schüler von 14 bis 17 Jahren.",
          "<b>Alpen-Wanderwoche</b> – Geführte Touren für geübte Bergwanderer, sechs Tage, Übernachtung auf Hütten. Mindestalter 16 Jahre.",
          "<b>Möbel-Abholservice</b> – Wir holen Ihre alten Möbel ab und entsorgen sie fachgerecht. 40 € pro Stück."
        ],
        items: [
          { q: "Lina (22) möchte im Sommer zwei Monate im Ausland arbeiten und dabei ihr Englisch verbessern.", a: "a" },
          { q: "Herr Demir möchte am Wochenende mit seinen Kindern (6 und 9) einen Tag auf dem Land verbringen.", a: "b" },
          { q: "Frau Schulte (58) hat oft Rückenschmerzen und sucht einen passenden Sportkurs.", a: "c" },
          { q: "Mehmet möchte lernen, wie man eine eigene Internetseite erstellt.", a: "d" },
          { q: "Familie Kovač sucht für die Sommerferien eine Unterkunft am Meer für vier Personen.", a: "e" },
          { q: "Sandra möchte ihr altes Sofa kostenlos an jemanden abgeben.", a: "f" },
          { q: "Tom (35) möchte lernen, wie man indisch kocht.", a: "x", e: "Es gibt nur einen italienischen Kochkurs." }
        ] },
      { title: "Teil 4 · Meinungen: Handyverbot an Schulen?", type: "yn", start: 20,
        instr: "Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person <b>für</b> ein Handyverbot an Schulen?<br><i>In einer Zeitung lesen Sie Kommentare zu einem Artikel über Smartphones in Schulen.</i>",
        items: [
          { q: "<b>Petra, 45, Lehrerin:</b> Seit unsere Schule die Handys während des Unterrichts einsammelt, ist die Konzentration in meinen Klassen deutlich besser. In den Pausen spielen die Kinder wieder miteinander, statt auf Bildschirme zu starren. Ich würde mir wünschen, dass das überall so wäre.", a: true },
          { q: "<b>Malik, 17, Schüler:</b> Natürlich lenkt das Handy manchmal ab. Aber wir nutzen es auch im Unterricht, zum Beispiel für Recherchen oder Vokabel-Apps. Ein Verbot wäre ein Schritt zurück. Besser wäre es, wenn wir lernen, vernünftig damit umzugehen.", a: false },
          { q: "<b>Sabine, 39, Mutter:</b> Ich möchte, dass meine Tochter mich nach der Schule erreichen kann, besonders wenn sich Pläne ändern. Wenn das Handy im Unterricht ausgeschaltet in der Tasche bleibt, habe ich nichts dagegen. Ein komplettes Verbot auf dem Schulgelände halte ich aber für übertrieben.", a: false },
          { q: "<b>Henrik, 52, Kinderarzt:</b> In meiner Praxis sehe ich immer mehr Kinder mit Schlafproblemen und Rückenschmerzen. Die Schule ist ein Ort, an dem man Kinder wenigstens ein paar Stunden am Tag vom Bildschirm fernhalten kann. Diese Chance sollten wir nutzen.", a: true },
          { q: "<b>Jana, 15, Schülerin:</b> Zugegeben, als unser Direktor das Verbot eingeführt hat, war ich richtig sauer. Ich war in jeder Pause am Handy. Aber inzwischen finde ich es gut: Man redet einfach mehr miteinander.", a: true },
          { q: "<b>Thomas, 48, Schulleiter:</b> Verbote lösen das Problem nicht, sie verschieben es nur nach Hause. Wir haben stattdessen gemeinsam mit den Schülerinnen und Schülern klare Regeln erarbeitet. Das funktioniert besser, weil die Jugendlichen mitbestimmen durften.", a: false },
          { q: "<b>Elif, 33, Sozialarbeiterin:</b> Viele Fälle von Mobbing beginnen heute im Klassenchat und gehen während des Unterrichts weiter. Ohne Handys in der Schule hätten die Betroffenen zumindest dort ihre Ruhe. Deshalb bin ich klar dafür.", a: true }
        ] },
      { title: "Teil 5 · Benutzungsordnung", type: "mc", start: 27,
        instr: "Lesen Sie die Aufgaben 27 bis 30 und den Text dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.<br><i>Sie möchten die Stadtbibliothek benutzen und lesen die Benutzungsordnung.</i>",
        text: `<div class="sign" style="text-align:left"><b>Benutzungsordnung – Stadtbibliothek Am Markt</b><br><br>
          <b>Ausweis:</b> Den Bibliotheksausweis erhalten Sie gegen Vorlage eines Personalausweises. Kinder und Jugendliche unter 16 Jahren brauchen die Unterschrift eines Erziehungsberechtigten. Die Jahresgebühr beträgt 20 €, für Schüler und Studierende 10 €.<br><br>
          <b>Ausleihe:</b> Bücher können für vier Wochen ausgeliehen werden, DVDs und Spiele für eine Woche. Die Leihfrist kann zweimal verlängert werden, wenn das Medium nicht von einer anderen Person vorgemerkt ist – online, telefonisch oder an der Theke.<br><br>
          <b>Gebühren:</b> Bei verspäteter Rückgabe werden pro Medium und Öffnungstag 0,20 € berechnet. Beschädigte oder verlorene Medien müssen ersetzt werden.<br><br>
          <b>In der Bibliothek:</b> Essen ist nur im Café im Erdgeschoss erlaubt. Getränke in verschlossenen Flaschen dürfen mitgenommen werden. Bitte schalten Sie Ihr Handy in den Lesesälen auf lautlos. Taschen und Rucksäcke sind in den Schließfächern im Eingangsbereich abzulegen.</div>`,
        items: [
          { q: "Ein 14-jähriger Schüler …", o: ["braucht für den Ausweis die Unterschrift von Mutter oder Vater.", "bekommt den Ausweis kostenlos.", "darf nur DVDs ausleihen."], a: 0 },
          { q: "Ein Buch …", o: ["kann man höchstens acht Wochen behalten.", "kann man unter Umständen insgesamt zwölf Wochen behalten.", "muss man immer nach vier Wochen zurückgeben."], a: 1, e: "Vier Wochen plus zweimal verlängern – wenn niemand das Buch vorgemerkt hat." },
          { q: "Wer ein Buch zu spät zurückgibt, …", o: ["muss das Buch ersetzen.", "zahlt für jeden Öffnungstag eine Gebühr.", "verliert seinen Ausweis."], a: 1 },
          { q: "In den Lesesälen …", o: ["darf man aus einer verschlossenen Flasche trinken.", "darf man telefonieren.", "darf man seinen Rucksack mitnehmen."], a: 0 }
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
          { q: "Text 1: Herr Lorenz kann sein Auto abholen.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "F", t: "Guten Tag, Herr Lorenz, hier ist die Autowerkstatt Brandt. Ihr Wagen ist fertig. Allerdings mussten wir nicht nur die Bremsen erneuern, wie besprochen, sondern auch die Batterie. Die Rechnung ist deshalb etwas höher, insgesamt vierhundertachtzig Euro. Sie können das Auto heute bis achtzehn Uhr oder morgen ab sieben Uhr abholen. Samstags haben wir geschlossen." }] },
          { q: "Text 1: Was wurde zusätzlich repariert?", o: ["die Batterie", "die Bremsen", "das Licht"], a: 0, e: "Die Bremsen waren geplant; die Batterie kam dazu." },
          { q: "Text 2: Auf der Autobahn sind alle Spuren gesperrt.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "N", t: "Und hier die Verkehrsmeldungen. Auf der Autobahn sieben zwischen Kassel und Göttingen ist nach einem Unfall die rechte Spur gesperrt. Es gibt acht Kilometer Stau. Wir empfehlen, ab Kassel auf die Bundesstraße drei auszuweichen. In der Innenstadt von Kassel bleibt die Wilhelmshöher Allee wegen Bauarbeiten noch bis Freitag gesperrt." }],
            e: "Nur die rechte Spur ist gesperrt." },
          { q: "Text 2: Was wird den Autofahrern empfohlen?", o: ["eine andere Strecke zu nehmen", "bis Freitag zu warten", "mit dem Zug zu fahren"], a: 0 },
          { q: "Text 3: Der Zug nach Stuttgart fährt heute später ab.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "N", t: "Information zum ICE nach Stuttgart, planmäßige Abfahrt vierzehn Uhr achtundzwanzig. Wegen einer technischen Störung fällt dieser Zug heute leider aus. Reisende nach Stuttgart nutzen bitte den Intercity um vierzehn Uhr fünfundvierzig von Gleis neun. Ihre Fahrkarten bleiben gültig. Wir bitten um Entschuldigung." }],
            e: "Der Zug fällt aus." },
          { q: "Text 3: Was sollen die Reisenden tun?", o: ["einen anderen Zug nehmen", "eine neue Fahrkarte kaufen", "bis morgen warten"], a: 0 },
          { q: "Text 4: Am Sonntag kann man in der Kletterhalle kostenlos klettern.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "M", t: "Sie wollten schon immer klettern lernen? Dann kommen Sie am Sonntag zum Tag der offenen Tür in die Kletterhalle Vertikal! Von zehn bis sechzehn Uhr können Sie kostenlos ausprobieren. Schuhe und Ausrüstung bekommen Sie bei uns. Für Kinder unter zwölf gibt es einen eigenen Bereich. Eine Anmeldung ist nicht nötig – kommen Sie einfach vorbei!" }] },
          { q: "Text 4: Was muss man mitbringen?", o: ["nichts", "Kletterschuhe", "eine Anmeldung"], a: 0 },
          { q: "Text 5: Das Treffen am Samstag fällt ganz aus.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "F", t: "Hallo Sven, hier ist Katrin. Du, wegen Samstag: Das Grillen im Park fällt leider ins Wasser, es soll den ganzen Tag regnen. Wir kochen stattdessen bei mir. Kannst du einen Nachtisch mitbringen? Um den Salat kümmert sich Lena, und Getränke habe ich genug. Sag mir bitte bis Freitag Bescheid, ob du kommst!" }],
            e: "Sie treffen sich trotzdem, aber bei Katrin zu Hause." },
          { q: "Text 5: Was soll Sven mitbringen?", o: ["einen Nachtisch", "einen Salat", "Getränke"], a: 0 }
        ] },
      { title: "Teil 2 · Führung", type: "mc", plays: 1, start: 11,
        instr: "Sie hören nun einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.<br><i>Sie nehmen an einer Führung durch einen Botanischen Garten teil.</i>",
        audio: [
          { who: "F", t: "Herzlich willkommen im Botanischen Garten! Mein Name ist Sabine Krüger, ich arbeite hier als Gärtnerin. Unsere Führung dauert etwa eine Stunde. Bitte bleiben Sie auf den Wegen und pflücken Sie keine Pflanzen, auch wenn es manchmal schwerfällt." },
          { who: "F", t: "Der Garten wurde vor über hundertfünfzig Jahren gegründet, damals vor allem für Studenten der Medizin. Sie sollten hier die Heilpflanzen kennenlernen. Heute kommen vor allem Schulklassen und Familien zu uns, aber Studierende forschen hier natürlich immer noch." },
          { who: "F", t: "Wir beginnen im Tropenhaus. Hier ist es das ganze Jahr über achtundzwanzig Grad warm, und die Luft ist sehr feucht. Wer eine Brille trägt, muss sie am Anfang vielleicht kurz putzen. Unser bekanntester Bewohner ist die Riesenseerose. Ihre Blätter können über zwei Meter groß werden." },
          { who: "F", t: "Danach gehen wir in den Steingarten mit Pflanzen aus den Alpen. Viele davon sind selten geworden, weil ihre Lebensräume kleiner werden. Wir sammeln deshalb ihre Samen und geben sie kostenlos an andere Botanische Gärten weiter." },
          { who: "F", t: "Zum Schluss noch ein Hinweis: Unser Café am Ausgang ist heute leider geschlossen. Im Shop daneben können Sie aber Samen und kleine Pflanzen kaufen. Und jeden ersten Sonntag im Monat gibt es einen Kurs für Kinder. Dort lernen sie, eigene Kräuter zu ziehen." }
        ],
        items: [
          { q: "Während der Führung sollen die Besucher …", o: ["auf den Wegen bleiben.", "keine Fotos machen.", "ihre Fragen am Ende stellen."], a: 0 },
          { q: "Früher war der Garten vor allem …", o: ["für Studenten der Medizin gedacht.", "für Schulklassen gedacht.", "für Familien gedacht."], a: 0 },
          { q: "Im Tropenhaus …", o: ["ist es im Winter kühler.", "ist die Luft sehr feucht.", "darf man keine Brille tragen."], a: 1 },
          { q: "Mit den Samen der Alpenpflanzen …", o: ["verdient der Garten Geld.", "unterstützt der Garten andere Gärten.", "pflanzt der Garten neue Wälder."], a: 1 },
          { q: "Heute …", o: ["kann man im Café etwas essen.", "kann man Pflanzen kaufen.", "ist der Shop geschlossen."], a: 1 }
        ] },
      { title: "Teil 3 · Gespräch", type: "rf", plays: 1, start: 16,
        instr: "Sie hören nun ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben. Wählen Sie: Sind die Aussagen richtig oder falsch?<br><i>Sie sitzen in der Kantine und hören, wie zwei Kollegen sich unterhalten.</i>",
        audio: [
          { who: "M", t: "Hallo Aylin, ist hier noch frei? Du siehst aber gut gelaunt aus!" },
          { who: "F", t: "Hallo Daniel, setz dich! Ja, ich habe gerade gute Nachrichten bekommen: Mein Antrag auf eine Auszeit ist genehmigt. Ab März bin ich sechs Monate weg." },
          { who: "M", t: "Wahnsinn! Und was hat der Chef gesagt? Ich dachte, er findet so etwas schwierig." },
          { who: "F", t: "Am Anfang war er skeptisch, weil wir im Frühling viele Projekte haben. Aber ich habe ihm gezeigt, wer meine Aufgaben übernimmt, und dann war er einverstanden." },
          { who: "M", t: "Und wohin geht's?" },
          { who: "F", t: "Zuerst nach Peru. Dort arbeite ich drei Monate in einem Projekt, das Kindern in den Bergen Englisch beibringt. Danach reise ich mit dem Rucksack durch Bolivien und Chile." },
          { who: "M", t: "Und wie finanzierst du das? Du bekommst in der Zeit ja kein Gehalt, oder?" },
          { who: "F", t: "Doch, aber weniger. Ich habe in den letzten zwei Jahren nur einen Teil meines Gehalts bekommen, der Rest wurde gespart. Dieses Geld bekomme ich jetzt während der Auszeit. Und meine Wohnung vermiete ich unter, an eine Studentin aus Frankreich." },
          { who: "M", t: "Clever. Hast du keine Angst, dass es nach der Rückkehr schwer wird, wieder anzufangen?" },
          { who: "F", t: "Ein bisschen schon. Aber ich glaube, ich komme mit neuen Ideen zurück. Und ehrlich gesagt war ich in letzter Zeit ziemlich erschöpft." },
          { who: "M", t: "Das kann ich verstehen. Ich beneide dich! Vielleicht mache ich das auch irgendwann, wenn die Kinder größer sind." }
        ],
        items: [
          { q: "Aylin ist ab März ein ganzes Jahr nicht im Büro.", a: false, e: "Sie ist sechs Monate weg." },
          { q: "Der Chef war sofort mit Aylins Plan einverstanden.", a: false, e: "Am Anfang war er skeptisch." },
          { q: "In Peru arbeitet Aylin in einem Projekt für Kinder.", a: true },
          { q: "Während der Auszeit bekommt Aylin gar kein Geld.", a: false, e: "Sie bekommt das Geld, das sie gespart hat." },
          { q: "Eine Studentin wohnt in dieser Zeit in Aylins Wohnung.", a: true },
          { q: "Aylin hofft, mit neuen Ideen zurückzukommen.", a: true },
          { q: "Daniel möchte im nächsten Jahr auch eine Auszeit nehmen.", a: false, e: "Vielleicht irgendwann, wenn seine Kinder größer sind." }
        ] },
      { title: "Teil 4 · Radiodiskussion", type: "match", plays: 2, start: 23,
        instr: "Sie hören nun eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Ordnen Sie die Aussagen 23 bis 30 zu: Wer sagt was?<br><i>Die Moderatorin der Radiosendung „Thema am Abend“ diskutiert mit Frau Lehmann, Personalleiterin, und Herrn Okonkwo, Krankenpfleger, über das Thema „Erreichbar nach Feierabend?“.</i>",
        options: ["die Moderatorin", "Frau Lehmann (Personalleiterin)", "Herr Okonkwo (Krankenpfleger)"],
        audio: [
          { who: "N", t: "Guten Abend und herzlich willkommen zu „Thema am Abend“. Viele Beschäftigte lesen auch nach Feierabend noch dienstliche E-Mails. Darüber spreche ich heute mit Frau Lehmann, Personalleiterin bei einem großen Versicherungsunternehmen, und mit Herrn Okonkwo, Krankenpfleger und Mitglied im Betriebsrat einer Klinik. Frau Lehmann, wie ist das bei Ihnen?" },
          { who: "F", t: "Bei uns gilt seit zwei Jahren eine klare Regel: Zwischen neunzehn Uhr abends und sieben Uhr morgens werden keine E-Mails an die Mitarbeitenden zugestellt. Der Server hält sie einfach zurück. Am Anfang gab es Kritik, aber inzwischen sind die meisten froh darüber." },
          { who: "N", t: "Herr Okonkwo, in einem Krankenhaus ist es sicher schwieriger, solche Regeln zu finden." },
          { who: "M", t: "Natürlich. Wenn jemand krank wird, muss ein Kollege einspringen. Das Problem ist, dass immer dieselben Leute angerufen werden, meistens die, die nicht Nein sagen können. Das führt auf Dauer zu Erschöpfung." },
          { who: "N", t: "Was haben Sie dagegen getan?" },
          { who: "M", t: "Wir haben einen Bereitschaftsplan eingeführt. Wer an einem bestimmten Tag bereit ist einzuspringen, bekommt dafür einen Zuschlag zum Gehalt. Alle anderen werden nicht angerufen. Das ist viel fairer." },
          { who: "N", t: "Frau Lehmann, es gibt aber doch auch Mitarbeitende, die gern abends arbeiten, weil sie tagsüber ihre Kinder betreuen." },
          { who: "F", t: "Ja, für sie haben wir eine Ausnahme: Sie können selbst entscheiden, ob sie E-Mails auch abends bekommen möchten. Flexibilität ist wichtig. Aber sie darf nicht bedeuten, dass man immer erreichbar sein muss." },
          { who: "N", t: "Zum Schluss eine Frage an Sie beide: Was kann jeder Einzelne tun?" },
          { who: "M", t: "Nach der Arbeit das Handy wirklich ausschalten. Ich weiß, das klingt banal, aber es hilft. Und offen mit der Chefin oder dem Chef darüber reden." },
          { who: "F", t: "Ich möchte ergänzen: Führungskräfte müssen ein Vorbild sein. Wenn die Chefin um dreiundzwanzig Uhr E-Mails schreibt, fühlen sich alle unter Druck gesetzt, sofort zu antworten." },
          { who: "N", t: "Vielen Dank Ihnen beiden für das Gespräch." }
        ],
        items: [
          { q: "Viele Beschäftigte lesen auch nach Feierabend berufliche E-Mails.", a: "a" },
          { q: "Abends und nachts werden in der Firma keine E-Mails zugestellt.", a: "b" },
          { q: "Im Krankenhaus ist es schwieriger, Regeln für die Erreichbarkeit zu finden.", a: "a" },
          { q: "Oft müssen dieselben Personen für kranke Kollegen einspringen.", a: "c" },
          { q: "Wer bereit ist einzuspringen, bekommt dafür mehr Geld.", a: "c" },
          { q: "Manche Mitarbeitende dürfen selbst entscheiden, ob sie abends E-Mails bekommen.", a: "b" },
          { q: "Man sollte nach der Arbeit sein Handy ausschalten.", a: "c" },
          { q: "Wenn Vorgesetzte spät abends E-Mails schreiben, setzen sie andere unter Druck.", a: "b" }
        ] }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 60,
    intro: "Three tasks: an informal e-mail (~80 words), an opinion in an online guest book (~80 words), and a short formal message (~40 words).",
    parts: [
      { title: "Aufgabe 1 · E-Mail an eine Freundin (ca. 80 Wörter)", type: "write", words: "80", greeting: true, informal: true,
        task: "Sie haben am letzten Wochenende an einem Stadtlauf über zehn Kilometer teilgenommen. Ihre Freundin Mira wollte auch mitlaufen, konnte aber nicht kommen. Schreiben Sie Mira eine E-Mail. Schreiben Sie etwas zu allen drei Punkten. Überlegen Sie sich eine passende Reihenfolge der Punkte. Vergessen Sie nicht Anrede und Gruß.",
        points: ["Beschreiben Sie: Wie war der Lauf?", "Begründen Sie: Warum haben Sie mitgemacht?", "Machen Sie einen Vorschlag für ein gemeinsames Training."],
        model: "Liebe Mira,\nschade, dass du am Sonntag nicht dabei sein konntest! Der Stadtlauf war super: Über dreitausend Leute sind mitgelaufen, und überall standen Zuschauer und haben uns angefeuert. Ich habe für die zehn Kilometer 58 Minuten gebraucht – für mich ein tolles Ergebnis. Mitgemacht habe ich, weil ich nach dem Winter endlich wieder fitter werden wollte, und ein festes Ziel motiviert mich einfach mehr. Hast du Lust, ab nächster Woche zusammen zu trainieren? Wir könnten dienstags und donnerstags nach der Arbeit im Park laufen.\nViele Grüße\nNadia" },
      { title: "Aufgabe 2 · Meinung im Gästebuch (ca. 80 Wörter)", type: "write", words: "80",
        task: "Sie haben im Fernsehen eine Diskussionssendung zum Thema „Urlaub ohne Flugzeug?“ gesehen. Im Online-Gästebuch der Sendung finden Sie folgende Meinung:<blockquote>Ich fliege drei- bis viermal im Jahr in den Urlaub. Das ist meine Erholung, und ich arbeite hart dafür. Wenn die Politik das Fliegen teurer macht, können sich nur noch reiche Menschen Reisen leisten. Das finde ich ungerecht. <i>(Marco)</i></blockquote>Schreiben Sie nun Ihre Meinung (circa 80 Wörter).",
        model: "Ich kann Marco teilweise verstehen. Reisen ist wichtig, man lernt andere Länder und Menschen kennen, und jeder sollte sich das leisten können. Trotzdem finde ich drei oder vier Flüge im Jahr zu viel, denn Fliegen schadet dem Klima sehr. Viele Ziele in Europa kann man auch gut mit dem Zug erreichen, zum Beispiel Wien oder Paris. Das dauert länger, aber die Reise ist schon ein Teil des Urlaubs. Ich selbst fliege nur noch selten und mache dafür längere Reisen." },
      { title: "Aufgabe 3 · Formelle Nachricht (ca. 40 Wörter)", type: "write", words: "40", greeting: true, formal: true,
        task: "Ihr Vermieter, Herr Lange, hat geschrieben, dass am Donnerstag zwischen 8 und 12 Uhr ein Techniker die Heizung in Ihrer Wohnung prüfen soll. Sie sind an diesem Vormittag nicht zu Hause. Schreiben Sie Herrn Lange. Entschuldigen Sie sich höflich und schlagen Sie eine Lösung vor. Vergessen Sie nicht Anrede und Gruß.",
        model: "Sehr geehrter Herr Lange,\nvielen Dank für Ihre Nachricht. Leider bin ich am Donnerstagvormittag bei der Arbeit und kann nicht zu Hause sein. Meine Nachbarin, Frau Ilić, hat einen Schlüssel und könnte dem Techniker die Tür öffnen. Wäre das für Sie in Ordnung?\nMit freundlichen Grüßen\nPedro Alves" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "Three parts: plan something with a partner, give a short presentation, and react to feedback and questions.",
    parts: [
      { title: "Teil 1 · Gemeinsam etwas planen", type: "speak", prep: 2, talk: 3,
        task: "Ihre Kollegin Svenja hat ein Baby bekommen. Sie möchten zusammen mit Ihrem Gesprächspartner / Ihrer Gesprächspartnerin im Namen des ganzen Teams ein Geschenk organisieren. Sprechen Sie über die Punkte unten, machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihres Gesprächspartners / Ihrer Gesprächspartnerin. Planen und entscheiden Sie gemeinsam, was Sie tun möchten.",
        points: ["Was schenken?", "Wie viel Geld? Wer sammelt?", "Karte?", "Wann und wie übergeben?"],
        phrases: ["Was meinst du, was könnten wir schenken?", "Ich fände es gut, wenn …", "Das ist eine gute Idee, aber …", "Wie wäre es, wenn jeder … Euro gibt?", "Wer kümmert sich um …?", "Sollen wir sie besuchen oder das Geschenk schicken?", "Gut, dann machen wir es so: …"],
        examiner: [{ who: "F", t: "Ich habe gedacht, wir könnten Svenja einen Gutschein für ein Babygeschäft schenken. Dann kann sie selbst aussuchen, was sie braucht. Was meinst du?" }],
        model: "– Ein Gutschein ist praktisch, aber ein bisschen unpersönlich. Was hältst du davon, wenn wir einen Gutschein und eine kleine persönliche Sache schenken, zum Beispiel ein Fotoalbum für das erste Jahr?\n– Gute Idee! Wie viel Geld sollte jeder geben?\n– Wir sind zwölf Leute im Team. Wenn jeder zehn Euro gibt, haben wir hundertzwanzig Euro. Das reicht für beides.\n– Einverstanden. Ich kann das Geld sammeln, ich sehe ja alle in der Teambesprechung am Montag.\n– Super. Dann kümmere ich mich um eine Karte, auf der alle unterschreiben.\n– Sollen wir Svenja besuchen?\n– Ich glaube, in den ersten Wochen ist das zu viel. Wir könnten das Geschenk mit der Post schicken und sie fragen, ob sie uns später mit dem Baby im Büro besucht.\n– Gut, dann machen wir es so." },
      { title: "Teil 2 · Ein Thema präsentieren", type: "speak", prep: 3, talk: 3,
        task: "Wählen Sie ein Thema (A oder B) und halten Sie eine kurze Präsentation (ca. 3 Minuten). Thema A: <b>„Mit Freunden zusammenwohnen – eine gute Idee?“</b> · Thema B: <b>„Ehrenamtlich arbeiten – sinnvoll für jeden?“</b>",
        points: ["Folie 1: Thema vorstellen und Inhalt / Struktur der Präsentation nennen", "Folie 2: Ihre persönlichen Erfahrungen", "Folie 3: Die Situation in Ihrem Heimatland", "Folie 4: Vor- und Nachteile & Ihre Meinung (mit Beispielen)", "Folie 5: Abschluss & Dank"],
        phrases: ["In meiner Präsentation geht es um …", "Ich spreche zuerst über …, dann …, und am Ende …", "Ich habe selbst … Erfahrungen mit … gemacht.", "In meinem Heimatland ist es üblich, dass …", "Ein großer Vorteil ist, dass …", "Allerdings gibt es auch Nachteile: …", "Meiner Meinung nach …", "Danke fürs Zuhören! Habt ihr noch Fragen?"],
        model: "In meiner Präsentation geht es um die Frage, ob es eine gute Idee ist, mit Freunden zusammenzuwohnen. Ich spreche zuerst über meine eigenen Erfahrungen, dann über die Situation in Indien, danach über Vor- und Nachteile, und am Ende sage ich meine Meinung.\nWährend meines Studiums habe ich zwei Jahre mit drei Freunden in einer Wohnung gewohnt. Das war eine schöne Zeit, aber es gab auch Streit, zum Beispiel über das Putzen.\nIn Indien wohnen junge Leute oft bei ihren Eltern, bis sie heiraten. In großen Städten wie Bengaluru oder Pune teilen sich aber immer mehr Studierende und Berufstätige eine Wohnung, weil die Mieten so hoch sind.\nEin großer Vorteil ist, dass man Geld spart und nicht allein ist. Ein Nachteil ist, dass man weniger Ruhe hat und Freundschaften durch kleine Konflikte leiden können. Meiner Meinung nach funktioniert es gut, wenn man von Anfang an klare Regeln macht.\nDanke fürs Zuhören! Habt ihr noch Fragen?" },
      { title: "Teil 3 · Über ein Thema sprechen (Fragen und Feedback)", type: "speak", prep: 0, talk: 2,
        task: "Ihr Partner / Ihre Partnerin hat eine Präsentation zu Thema B („Ehrenamtlich arbeiten – sinnvoll für jeden?“) gehalten. Geben Sie eine Rückmeldung und stellen Sie eine Frage. Beantworten Sie danach eine Frage zu Ihrer eigenen Präsentation.",
        points: ["Rückmeldung zur Präsentation geben", "eine Frage stellen", "auf eine Frage antworten"],
        phrases: ["Danke für deine Präsentation, sie war sehr interessant.", "Besonders gut gefallen hat mir …", "Ich habe noch eine Frage: …", "Das ist eine gute Frage. Ich denke, …", "Darüber habe ich noch nicht nachgedacht, aber …"],
        examiner: [{ who: "M", t: "Du hast gesagt, dass klare Regeln in einer Wohngemeinschaft wichtig sind. Was macht man, wenn sich jemand nicht an die Regeln hält?" }],
        model: "Danke für deine Präsentation, sie war sehr interessant. Besonders gut gefallen hat mir dein Beispiel von der Hausaufgabenhilfe für Kinder. Ich habe noch eine Frage: Wie viele Stunden pro Woche sollte man ehrenamtlich arbeiten, damit es nicht zu viel wird?\nZu deiner Frage: Das ist eine gute Frage. Ich denke, man sollte zuerst ruhig miteinander sprechen. Oft gibt es einen Grund, zum Beispiel Stress im Studium. Wenn das nichts hilft, kann man die Regeln gemeinsam ändern. Und wenn es gar nicht funktioniert, muss vielleicht jemand ausziehen." }
    ]
  }
  }
};
