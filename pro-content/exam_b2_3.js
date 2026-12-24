/* =========================================================
   Mock exam B2 – set 3. Original tasks in the same structure as
   sets 1 and 2 (Lesen 5 parts, Hören 4 parts, Schreiben 2 tasks,
   Sprechen 2 parts). Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS['B2-3'] = {
  level: "B2", set: 3,
  title: "Übungstest B2 · Satz 3",
  pass: 60,
  intro: "A third complete B2 exam: Lesen (65 min), Hören (~40 min), Schreiben (75 min), Sprechen (~15 min, with a partner). Topics: the four-day week, night trains, loneliness, voting at 16, car sharing, cities of short distances, the price of meat, how we learn and forget.",
  tips: [
    "<b>Lesen Teil 1:</b> the statements paraphrase the texts (<i>weniger verdienen</i> = <i>mit weniger Gehalt</i>). Mark the key idea of each person first.",
    "<b>Lesen Teil 2:</b> look for signal words at the start of the missing sentences (<i>Doch</i>, <i>Diese Kosten</i>, <i>So</i>) and check what they refer back to.",
    "<b>Lesen Teil 4:</b> one opinion fits no heading. It usually talks about a related but different question.",
    "<b>Hören Teil 3:</b> the moderator can also be the answer. Note who first says each idea.",
    "<b>Schreiben Teil 2:</b> a formal complaint stays polite: describe the facts, express disappointment, make a clear demand, set a time frame."
  ],
  modules: {
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 65,
    intro: "Five parts: forum opinions, a gap text, an article with questions, opinions with headings, and terms of use.",
    parts: [
      { title: "Teil 1 · Vier Meinungen", type: "match",
        instr: "Sie lesen in einem Forum, was Menschen über die <b>Vier-Tage-Woche</b> denken. Auf welche der vier Personen (a–d) treffen die Aussagen 1–9 zu? Die Personen können mehrmals gewählt werden.",
        text: `<p><b>a · Sophie:</b> Unsere Agentur hat die Vier-Tage-Woche vor einem Jahr eingeführt, bei vollem Gehalt. Ich war zuerst skeptisch, weil ich dachte, wir schaffen unsere Arbeit nie in vier Tagen. Tatsächlich mussten wir vieles ändern: weniger Meetings, klarere Absprachen. Heute bin ich konzentrierter als früher, und der freie Freitag gehört ganz meinen Kindern.</p>
          <p><b>b · Bernd:</b> Ich führe eine Bäckerei mit acht Angestellten. Für uns ist das Modell schlicht nicht umsetzbar: Die Kundschaft will an sechs Tagen frische Brötchen. Wenn alle nur vier Tage arbeiten, müsste ich zusätzliches Personal einstellen, das ich auf dem Arbeitsmarkt aber gar nicht finde. Ich verstehe den Wunsch nach mehr Freizeit, doch nicht jede Branche funktioniert gleich.</p>
          <p><b>c · Leyla:</b> Ich arbeite in der Pflege und habe meine Stunden vor zwei Jahren auf eigenen Wunsch reduziert, allerdings mit entsprechend weniger Gehalt. Das war die beste Entscheidung meines Lebens. Vorher war ich ständig erschöpft und oft krank. Jetzt habe ich Zeit für Sport und für Freunde. Natürlich muss ich sparsamer leben, aber Gesundheit kann man nicht kaufen.</p>
          <p><b>d · Matthias:</b> In unserer Firma wird die Vier-Tage-Woche gerade getestet, und ich habe gemischte Gefühle. Die Arbeitstage sind jetzt zehn Stunden lang, und abends bin ich völlig erledigt. Der zusätzliche freie Tag ist schön, doch eigentlich brauche ich ihn, um mich zu erholen. Für jüngere Kollegen ohne Familie mag das Modell passen; für mich ist es eher anstrengend.</p>`,
        options: ["Sophie", "Bernd", "Leyla", "Matthias"],
        items: [
          { q: "Wer verdient wegen der kürzeren Arbeitszeit weniger?", a: "c" },
          { q: "Wer hält das Modell in seiner Branche für nicht machbar?", a: "b" },
          { q: "Wer arbeitet an den vier Tagen länger als früher?", a: "d" },
          { q: "Wer hat die Arbeitszeit selbst verkürzt?", a: "c" },
          { q: "Wer hatte am Anfang Zweifel, die sich nicht bestätigt haben?", a: "a" },
          { q: "Wer weist auf fehlende Arbeitskräfte hin?", a: "b" },
          { q: "Wer braucht den freien Tag vor allem zur Erholung?", a: "d" },
          { q: "Wer verbringt den zusätzlichen freien Tag mit der Familie?", a: "a" },
          { q: "Wer ist seit der Veränderung seltener krank?", a: "c" }
        ] },
      { title: "Teil 2 · Lückentext", type: "match", start: 10,
        instr: "Sie lesen in einer Zeitschrift einen Artikel über Nachtzüge. Welche Sätze (a–h) passen in die Lücken 10–15? <b>Zwei Sätze passen nicht.</b>",
        text: `<h4>Schlafend durch Europa</h4>
          <p>Lange Zeit sah es so aus, als hätten Nachtzüge in Europa keine Zukunft. Billigflieger brachten Reisende in wenigen Stunden von Berlin nach Barcelona, und viele Bahnunternehmen strichen ihre Nachtverbindungen. <b>(10)</b> ____ Inzwischen fahren wieder Schlafwagen zwischen zahlreichen europäischen Großstädten.</p>
          <p>Ein wichtiger Grund für das Comeback ist das wachsende Umweltbewusstsein. <b>(11)</b> ____ Wer abends einsteigt und morgens ausgeruht am Ziel ankommt, spart außerdem eine Hotelübernachtung und verliert keinen Urlaubstag.</p>
          <p>Doch so beliebt die Züge sind, so groß sind die Herausforderungen. Die Wagen sind teuer in der Anschaffung, und auf vielen Strecken müssen die Betreiber in jedem Land eigene Gebühren für die Nutzung der Schienen bezahlen. <b>(12)</b> ____ Hinzu kommt, dass in einem Schlafwagen deutlich weniger Menschen Platz finden als in einem normalen Zug.</p>
          <p>Auch die Fahrgäste sind nicht immer zufrieden. <b>(13)</b> ____ Bei manchen Verbindungen kommt es zudem regelmäßig zu Verspätungen, weil Nachtzüge Baustellen und Güterzügen den Vortritt lassen müssen.</p>
          <p>Verkehrsexpertinnen und -experten fordern daher mehr politische Unterstützung. <b>(14)</b> ____ Dann, so ihre Hoffnung, könnten die Tickets günstiger werden. Einige Länder haben bereits reagiert und fördern neue Verbindungen.</p>
          <p>Ob der Nachtzug zur echten Alternative zum Flugzeug wird, ist trotzdem offen. <b>(15)</b> ____ Fest steht: Für viele Reisende ist die Fahrt selbst längst zu einem Teil des Urlaubs geworden.</p>`,
        options: [
          "Pro Person verursacht eine Bahnfahrt nur einen Bruchteil der Emissionen eines Flugs auf derselben Strecke.",
          "Die meisten Fahrgäste sind Geschäftsreisende, die früh am Ziel sein müssen.",
          "Viele klagen über ausgebuchte Züge, hohe Preise oder enge Abteile.",
          "Doch seit einigen Jahren erleben die rollenden Hotels eine erstaunliche Rückkehr.",
          "Das hängt vor allem davon ab, ob genügend neue Wagen gebaut werden.",
          "Diese Kosten machen die Tickets oft teurer als einen Flug.",
          "Auch im Güterverkehr setzen Unternehmen wieder stärker auf die Schiene.",
          "So sollten etwa die Gebühren für die Nutzung der Schienen gesenkt werden."
        ],
        items: [
          { q: "Lücke 10", a: "d" },
          { q: "Lücke 11", a: "a" },
          { q: "Lücke 12", a: "f" },
          { q: "Lücke 13", a: "c" },
          { q: "Lücke 14", a: "h" },
          { q: "Lücke 15", a: "e" }
        ],
        e: "Signale: (10) „Doch“ widerspricht dem Bild vom Ende der Nachtzüge. (11) erklärt das „Umweltbewusstsein“. (12) „Diese Kosten“ nimmt die Gebühren auf. (13) nennt, worüber die Fahrgäste unzufrieden sind. (14) „So … etwa“ gibt ein Beispiel für politische Unterstützung. (15) „Das hängt … ab“ greift „ist offen“ auf. Sätze b und g passen nicht." },
      { title: "Teil 3 · Zeitungsartikel", type: "mc", start: 16,
        instr: "Sie lesen in einer Zeitung einen Artikel über Einsamkeit. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        text: `<h4>Allein unter vielen</h4>
          <p>Einsamkeit galt lange als Problem älterer Menschen. Neuere Befragungen zeichnen jedoch ein anderes Bild: Auch viele junge Erwachsene geben an, sich häufig einsam zu fühlen – obwohl sie über soziale Netzwerke ständig mit anderen verbunden sind. Fachleute betonen, dass es dabei nicht um die Zahl der Kontakte geht. Einsam ist, wer die eigenen Beziehungen als unzureichend empfindet. Man kann also allein leben, ohne einsam zu sein, und sich umgekehrt in einer Partnerschaft einsam fühlen.</p>
          <p>Dass dauerhafte Einsamkeit der Gesundheit schaden kann, gilt in der Forschung als gut belegt. Studien bringen sie unter anderem mit Schlafstörungen, Depressionen und Herz-Kreislauf-Erkrankungen in Verbindung. Wie genau dieser Zusammenhang zustande kommt, ist allerdings noch nicht vollständig geklärt. Eine mögliche Erklärung lautet, dass der Körper bei andauernder Einsamkeit in einem Zustand von Stress bleibt.</p>
          <p>Einige Länder haben das Thema inzwischen zur politischen Aufgabe gemacht. Großbritannien etwa ernannte 2018 eine Ministerin, die sich unter anderem um Einsamkeit kümmern sollte. Viele Gemeinden setzen außerdem auf Projekte vor Ort: Nachbarschaftscafés, Telefonketten für Seniorinnen und Senioren oder sogenannte „Plauderbänke“, auf die sich setzt, wer ins Gespräch kommen möchte.</p>
          <p>Was können Betroffene selbst tun? Psychologinnen und Psychologen raten, nicht auf den perfekten Freundeskreis zu warten, sondern mit kleinen Schritten anzufangen: einen Kurs besuchen, sich ehrenamtlich engagieren, alte Bekannte anrufen. Wichtig sei vor allem, regelmäßige Begegnungen zu schaffen, denn Vertrautheit entsteht durch Wiederholung. Wer allerdings über längere Zeit stark leidet, sollte sich nicht scheuen, professionelle Hilfe in Anspruch zu nehmen.</p>`,
        items: [
          { q: "Neuere Befragungen zeigen, dass …", o: ["Einsamkeit vor allem ältere Menschen betrifft.", "sich auch viele junge Menschen einsam fühlen.", "soziale Netzwerke vor Einsamkeit schützen."], a: 1 },
          { q: "Ob jemand einsam ist, hängt laut Fachleuten vor allem davon ab, …", o: ["wie viele Kontakte er hat.", "ob er allein lebt.", "wie er seine Beziehungen bewertet."], a: 2 },
          { q: "Über den Zusammenhang zwischen Einsamkeit und Krankheiten …", o: ["weiß man noch nicht alles.", "gibt es keine Studien.", "sind sich die Forschenden völlig uneinig."], a: 0 },
          { q: "In Großbritannien …", o: ["wurden die ersten Plauderbänke aufgestellt.", "wurde Einsamkeit auch zu einem Thema der Regierung.", "wurden Telefonketten für Senioren verboten."], a: 1 },
          { q: "Fachleute empfehlen Betroffenen, …", o: ["auf den richtigen Freundeskreis zu warten.", "regelmäßig Begegnungen mit anderen zu schaffen.", "in jedem Fall sofort professionelle Hilfe zu suchen."], a: 1 },
          { q: "Ziel des Textes ist es, …", o: ["über ein unterschätztes Problem und mögliche Lösungen zu informieren.", "vor sozialen Netzwerken zu warnen.", "eine neue Therapie vorzustellen."], a: 0 }
        ] },
      { title: "Teil 4 · Meinungsäußerungen", type: "match", start: 22,
        instr: "Sie lesen in einer Zeitschrift Meinungsäußerungen zu der Frage, ob <b>das Wahlalter bei Bundestagswahlen auf 16 Jahre gesenkt</b> werden sollte. Welche Äußerung (a–g) passt zu welcher Überschrift (22–27)? <b>Eine Äußerung passt zu keiner Überschrift.</b>",
        options: [
          "Viele Jugendliche übernehmen einfach die Meinung ihrer Eltern oder lassen sich von kurzen Videos im Netz beeinflussen. Ich bezweifle, dass sie sich mit 16 schon eine eigene, unabhängige Meinung bilden können. <i>(Petra, 52)</i>",
          "In meiner Klasse diskutieren wir viel über Politik, vor allem über Klima und Bildung. Diese Entscheidungen betreffen uns viel länger als ältere Menschen. Es ist nur fair, dass wir mitbestimmen dürfen. <i>(Lena, 16)</i>",
          "Mich stört vor allem, dass so wenige junge Menschen im Parlament sitzen. Die Parteien sollten bei Wahlen mehr junge Kandidatinnen und Kandidaten aufstellen. <i>(Deniz, 23)</i>",
          "Statt über das Wahlalter zu streiten, sollte man dafür sorgen, dass in den Schulen mehr politische Bildung stattfindet. Viele junge Menschen wissen nicht einmal, wie eine Wahl genau funktioniert. <i>(Monika, 59)</i>",
          "Mit 16 darf man noch keinen größeren Vertrag ohne Zustimmung der Eltern unterschreiben. Warum sollte man dann über die Zukunft des ganzen Landes mitentscheiden? Rechte und Pflichten sollten zusammenpassen. <i>(Gerhard, 67)</i>",
          "In einigen Bundesländern dürfen Jugendliche bei Kommunalwahlen schon ab 16 wählen. Diese Erfahrungen sollte man gründlich auswerten, bevor man auch bei Bundestagswahlen etwas ändert. <i>(Jan, 35)</i>",
          "Ich unterrichte Sozialkunde und erlebe, dass das Interesse an Politik steigt, sobald Jugendliche wissen, dass ihre Stimme zählt. Ich glaube, wer früh anfängt zu wählen, behält diese Gewohnheit auch später. <i>(Herr Ahmadi, 44)</i>"
        ],
        items: [
          { q: "Rechte und Pflichten passen nicht zusammen", a: "e" },
          { q: "Die Jungen leben am längsten mit den Entscheidungen", a: "b" },
          { q: "Früh wählen als Gewohnheit fürs Leben", a: "g" },
          { q: "Junge Menschen sind zu leicht beeinflussbar", a: "a" },
          { q: "Vorhandene Erfahrungen zuerst prüfen", a: "f" },
          { q: "Mehr politische Bildung statt neuer Regeln", a: "d" }
        ],
        e: "Äußerung c passt zu keiner Überschrift: Sie spricht über junge Kandidaten im Parlament, nicht über das Wahlalter." },
      { title: "Teil 5 · Regeln", type: "match", start: 28,
        instr: "Sie möchten Mitglied bei einem Carsharing-Anbieter werden und lesen die Nutzungsbedingungen. Welche Überschrift (a–g) passt zu welchem Paragrafen (28–30)? <b>Vier Überschriften werden nicht gebraucht.</b>",
        text: `<div class="sign" style="text-align:left"><b>Nutzungsbedingungen – Carsharing „StadtFlitzer“</b>
          <p><b>§ 28</b> Die Fahrzeuge dürfen nur von registrierten Mitgliedern gefahren werden, die seit mindestens einem Jahr einen gültigen Führerschein besitzen. Die Weitergabe des Fahrzeugs an andere Personen ist auch dann nicht gestattet, wenn diese ebenfalls einen Führerschein haben.</p>
          <p><b>§ 29</b> Vor Fahrtantritt ist das Fahrzeug auf sichtbare Schäden zu prüfen. Neue Schäden müssen vor Beginn der Fahrt über die App gemeldet und fotografiert werden. Andernfalls haftet das zuletzt fahrende Mitglied für die Kosten der Reparatur.</p>
          <p><b>§ 30</b> Bei der Rückgabe muss der Tank oder Akku mindestens zu einem Viertel gefüllt sein. Mitglieder, die das Fahrzeug tanken oder laden, erhalten eine Gutschrift von 15 Freiminuten. Die Kosten für Kraftstoff und Strom sind im Minutenpreis enthalten; bezahlt wird ausschließlich mit der Tankkarte im Fahrzeug.</p></div>`,
        options: ["Tanken und Laden", "Kündigung der Mitgliedschaft", "Wer das Fahrzeug fahren darf", "Mitnahme von Haustieren", "Parken in der Innenstadt", "Zustand des Fahrzeugs vor der Fahrt", "Kosten bei Unfällen mit Verletzten"],
        items: [
          { q: "§ 28", a: "c" },
          { q: "§ 29", a: "f" },
          { q: "§ 30", a: "a" }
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
          { q: "Text 1: Die Frau hat ihren Beruf gewechselt.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "F", t: "Ich habe zwölf Jahre in einer Bank gearbeitet, mit gutem Gehalt und sicherem Arbeitsplatz. Aber ich saß den ganzen Tag vor dem Bildschirm und hatte das Gefühl, nichts Bleibendes zu schaffen. Mit vierzig habe ich dann eine Ausbildung zur Tischlerin angefangen. Meine Familie hielt mich für verrückt, und finanziell war die Ausbildungszeit wirklich hart. Heute habe ich meine eigene kleine Werkstatt. Ich verdiene weniger als früher, aber abends sehe ich, was ich mit meinen Händen geschaffen habe. Das ist mir mehr wert." }] },
          { q: "Text 1: Was war für die Frau während der Ausbildung schwierig?", o: ["die körperliche Arbeit", "das Geld", "die jungen Mitschüler"], a: 1 },
          { q: "Text 2: Der Kunde lehnt die Entwürfe ab.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "M", t: "Hallo Frau Seidel, hier ist Martin Kühn. Kurz zum Termin mit der Firma Hellwig am Donnerstag: Der Kunde hat sich unsere Entwürfe angesehen und ist grundsätzlich zufrieden, möchte aber noch eine zweite Variante mit weniger Text sehen. Ich schlage deshalb vor, dass wir das Treffen auf nächsten Dienstag verschieben, damit wir genug Zeit dafür haben. Könnten Sie das bitte mit Herrn Hellwig abstimmen? Danke!" }],
            e: "Der Kunde ist grundsätzlich zufrieden und wünscht nur eine zweite Variante." },
          { q: "Text 2: Was soll Frau Seidel tun?", o: ["eine zweite Variante entwerfen", "Herrn Kühn zurückrufen", "einen neuen Termin mit dem Kunden abstimmen"], a: 2 },
          { q: "Text 3: Über die Pläne der Stadt ist bereits entschieden.", o: ["Richtig", "Falsch"], a: 1,
            audio: [{ who: "N", t: "Die Stadt Heidenfeld will bis zum Jahr zweitausenddreißig ihr Radwegenetz verdoppeln. Dafür sollen auf mehreren Hauptstraßen Parkplätze wegfallen. Während Umweltverbände die Pläne begrüßen, befürchten viele Geschäftsleute in der Innenstadt, dass weniger Kundschaft kommt. Der Stadtrat will im Herbst entscheiden. Bis dahin können Bürgerinnen und Bürger online eigene Vorschläge einreichen." }],
            e: "Der Stadtrat entscheidet erst im Herbst." },
          { q: "Text 3: Was befürchten die Geschäftsleute?", o: ["dass weniger Kunden kommen", "dass die Mieten steigen", "dass die Bauarbeiten zu lange dauern"], a: 0 },
          { q: "Text 4: Der Mann hatte am Anfang Schwierigkeiten im Ausland.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "M", t: "Mein Auslandssemester in Seoul war die intensivste Zeit meines Studiums. Am Anfang war ich ehrlich gesagt überfordert: Alles ging unglaublich schnell, und ich habe mich oft fremd gefühlt. Geholfen hat mir vor allem ein Buddy-Programm der Universität. Eine koreanische Studentin hat mir in den ersten Wochen alles gezeigt, vom Bankkonto bis zum besten Imbiss in der Nähe. Heute sind wir befreundet, und nächsten Sommer besucht sie mich in Leipzig." }] },
          { q: "Text 4: Was hat ihm besonders geholfen?", o: ["ein Sprachkurs vor der Abreise", "die Unterstützung durch eine Studentin vor Ort", "seine Erfahrungen von früheren Reisen"], a: 1 },
          { q: "Text 5: Die Ärztin rät, das Handy vor dem Schlafen aus dem Schlafzimmer zu bringen.", o: ["Richtig", "Falsch"], a: 0,
            audio: [{ who: "F", t: "Viele meiner Patientinnen und Patienten klagen über schlechten Schlaf. Oft sehe ich dasselbe Muster: Das Handy ist bis kurz vor dem Einschlafen in der Hand. Ich glaube, das Problem ist dabei nicht nur das Licht des Bildschirms, sondern auch der Inhalt: Nachrichten, Diskussionen im Chat, das nächste Video. All das hält das Gehirn wach. Mein Rat: Eine Stunde vor dem Schlafen das Handy aus dem Schlafzimmer bringen und stattdessen etwas lesen. Das klingt einfach, ist aber für viele eine große Umstellung." }] },
          { q: "Text 5: Was hält das Gehirn laut der Ärztin wach?", o: ["nur das Licht des Bildschirms", "zu viel Lesen am Abend", "auch die Inhalte auf dem Handy"], a: 2 }
        ] },
      { title: "Teil 2 · Interview", type: "mc", plays: 2, start: 11,
        instr: "Sie hören im Radio ein Interview mit einer Stadtplanerin. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        audio: [
          { who: "M", t: "Frau Doktor Falk, Sie beschäftigen sich als Stadtplanerin mit der sogenannten Stadt der kurzen Wege. Was ist damit gemeint?" },
          { who: "F", t: "Die Idee ist ganz einfach: Die wichtigsten Dinge des Alltags, also Einkaufen, Schule, Arzt, Grünflächen, vielleicht sogar der Arbeitsplatz, sollen zu Fuß oder mit dem Fahrrad in etwa einer Viertelstunde erreichbar sein. Neu ist das eigentlich nicht. Viele Altstädte funktionierten genau so, bevor das Auto die Planung bestimmt hat." },
          { who: "M", t: "Warum ist das Thema gerade jetzt so aktuell?" },
          { who: "F", t: "Da kommen mehrere Dinge zusammen. Der Klimaschutz natürlich, aber auch die Erfahrungen der letzten Jahre: Viele Menschen arbeiten zumindest teilweise von zu Hause und verbringen mehr Zeit in ihrem Viertel. Sie merken plötzlich, was dort fehlt." },
          { who: "M", t: "Kritiker sagen, das Konzept funktioniere nur in wohlhabenden Innenstadtvierteln." },
          { who: "F", t: "Diese Kritik nehme ich ernst. Gerade in Vierteln am Stadtrand gibt es oft keine Arztpraxen und kaum Geschäfte. Genau dort müsste man ansetzen. Wenn man das Konzept nur in Vierteln umsetzt, die ohnehin gut versorgt sind, verstärkt man die Ungleichheit." },
          { who: "M", t: "Wie kann eine Stadt das konkret umsetzen?" },
          { who: "F", t: "Oft sind es kleine Schritte. Erdgeschosse in Wohnhäusern können für Läden oder Praxen reserviert werden. Schulhöfe können nachmittags für alle geöffnet werden. Und Parkplätze lassen sich in Grünflächen oder Radwege umwandeln. Das ist allerdings meistens der Punkt, an dem der Streit beginnt." },
          { who: "M", t: "Warum gerade da?" },
          { who: "F", t: "Weil Menschen Veränderungen vor ihrer Haustür sehr genau wahrnehmen. Deshalb halte ich es für entscheidend, die Bewohnerinnen und Bewohner früh einzubeziehen. Projekte, die sie mitgeplant haben, werden viel eher akzeptiert." },
          { who: "M", t: "Was wünschen Sie sich für die Zukunft?" },
          { who: "F", t: "Dass wir Städte wieder vom Menschen aus denken, nicht vom Auto. Das heißt nicht, dass Autos verschwinden sollen. Aber sie sollten nicht mehr das Maß aller Dinge sein." }
        ],
        items: [
          { q: "Die Stadt der kurzen Wege bedeutet, dass …", o: ["Autos in der Stadt verboten werden.", "wichtige Ziele schnell auch ohne Auto erreichbar sind.", "alle Menschen in der Innenstadt wohnen."], a: 1 },
          { q: "Laut Frau Falk ist die Idee …", o: ["völlig neu.", "in vielen Altstädten früher schon Wirklichkeit gewesen.", "nur in großen Städten möglich."], a: 1 },
          { q: "Ein Grund für die Aktualität des Themas ist, dass …", o: ["viele Menschen mehr Zeit in ihrem Wohnviertel verbringen.", "die Mieten in den Innenstädten sinken.", "immer mehr Menschen ein Auto besitzen."], a: 0 },
          { q: "Zur Kritik am Konzept meint Frau Falk, dass …", o: ["sie unbegründet ist.", "man vor allem schlecht versorgte Viertel verbessern muss.", "man zuerst die wohlhabenden Viertel umbauen sollte."], a: 1 },
          { q: "Streit entsteht vor allem, wenn …", o: ["Schulhöfe geöffnet werden.", "Parkplätze anders genutzt werden sollen.", "in Erdgeschossen Läden eröffnen."], a: 1 },
          { q: "Frau Falk hält es für wichtig, …", o: ["die Bewohner früh an der Planung zu beteiligen.", "Autos ganz aus den Städten zu verbannen.", "schnell und ohne lange Diskussion zu handeln."], a: 0 }
        ] },
      { title: "Teil 3 · Gespräch mit mehreren Personen", type: "match", plays: 1, start: 17,
        instr: "Sie hören im Radio eine Diskussion zum Thema <b>„Sollten Fleisch und Milch teurer werden?“</b>. Sie hören den Text einmal. Wählen Sie bei jeder Aufgabe: Wer sagt das?",
        options: ["die Moderatorin", "Frau Albers (Landwirtin)", "Herr Yilmaz (Ernährungswissenschaftler)"],
        audio: [
          { who: "N", t: "Willkommen bei „Streitfrage“. Fleisch, Milch und Käse gehören für viele Menschen zum Alltag. Immer wieder wird gefordert, diese Produkte teurer zu machen, aus Gründen des Tierwohls und des Klimas. Bei mir sind Frau Albers, die einen Milchviehbetrieb in Niedersachsen führt, und Herr Yilmaz, Ernährungswissenschaftler. Frau Albers, was halten Sie davon?" },
          { who: "F", t: "Grundsätzlich bin ich nicht dagegen, im Gegenteil. Wir Bauern bekommen für einen Liter Milch oft so wenig, dass es kaum die Kosten deckt. Aber höhere Preise im Supermarkt bedeuten nicht automatisch, dass mehr Geld bei uns ankommt. Das müsste sichergestellt sein." },
          { who: "N", t: "Herr Yilmaz, aus Sicht der Ernährung: Essen wir zu viel Fleisch?" },
          { who: "M", t: "Viele Menschen in Deutschland essen deutlich mehr Fleisch, als Fachgesellschaften empfehlen. Weniger wäre für die Gesundheit vieler also eher gut. Ich bin aber skeptisch, ob höhere Preise der richtige Weg sind. Sie treffen vor allem Familien mit wenig Geld." },
          { who: "N", t: "Was wäre die Alternative?" },
          { who: "M", t: "Man könnte zum Beispiel gesunde pflanzliche Lebensmittel günstiger machen, etwa durch eine niedrigere Steuer auf Obst und Gemüse. Und Kantinen in Schulen und Betrieben sollten mehr gute vegetarische Gerichte anbieten." },
          { who: "F", t: "Da stimme ich zu, aber ich möchte etwas ergänzen: Auf Grünland, wo kein Getreide wächst, ist Tierhaltung oft die einzige sinnvolle Nutzung. Ich wünsche mir, dass man genauer hinschaut, statt alle Betriebe über einen Kamm zu scheren." },
          { who: "N", t: "Zum Schluss eine Frage, die uns viele Hörer gestellt haben: Was kann ich als Verbraucher tun?" },
          { who: "M", t: "Weniger, aber bewusster. Wer Fleisch isst, kann zum Beispiel auf Herkunft und Haltungsform achten." },
          { who: "F", t: "Und wenn es geht, direkt beim Hof kaufen. Dann wissen Sie genau, woher Ihre Lebensmittel kommen." }
        ],
        items: [
          { q: "Es wird immer wieder verlangt, tierische Produkte teurer zu machen.", a: "a" },
          { q: "Höhere Preise sollten auch bei den Erzeugern ankommen.", a: "b" },
          { q: "Höhere Preise würden besonders ärmere Familien belasten.", a: "c" },
          { q: "Obst und Gemüse sollten günstiger werden.", a: "c" },
          { q: "Man sollte nicht alle landwirtschaftlichen Betriebe gleich beurteilen.", a: "b" },
          { q: "Es ist sinnvoll, Lebensmittel direkt beim Erzeuger zu kaufen.", a: "b" }
        ] },
      { title: "Teil 4 · Vortrag", type: "mc", plays: 2, start: 23,
        instr: "Sie hören einen kurzen Vortrag zum Thema <b>„Wie wir lernen – und warum wir vergessen“</b>. Sie hören den Text zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        audio: [
          { who: "M", t: "Guten Tag, meine Damen und Herren. In meinem Vortrag geht es um eine Frage, die alle betrifft, die etwas lernen: Warum vergessen wir so viel, und was können wir dagegen tun? Zunächst spreche ich über das Vergessen selbst, dann über zwei Lernstrategien, die in der Forschung besonders gut untersucht sind, und zum Schluss über einige verbreitete Irrtümer." },
          { who: "M", t: "Schon im neunzehnten Jahrhundert hat der Psychologe Hermann Ebbinghaus versucht, das Vergessen zu messen. Er lernte Reihen von sinnlosen Silben auswendig und prüfte, wie viel er nach Stunden und Tagen noch wusste. Das Ergebnis ist als Vergessenskurve bekannt: Ein großer Teil des Gelernten geht schon in den ersten Stunden und Tagen verloren, danach wird das Vergessen langsamer." },
          { who: "M", t: "Die gute Nachricht ist: Wir können diese Kurve beeinflussen. Die erste Strategie heißt verteiltes Lernen. Wer den Stoff auf mehrere kürzere Einheiten über Tage oder Wochen verteilt, behält ihn deutlich länger als jemand, der dieselbe Zeit an einem einzigen Abend lernt. Für die Prüfung am nächsten Morgen mag das nächtliche Pauken funktionieren, langfristig bleibt davon aber wenig hängen." },
          { who: "M", t: "Die zweite Strategie ist das Abrufen, also das aktive Wiederholen aus dem Gedächtnis. Viele Lernende lesen ihre Notizen immer wieder durch. Das fühlt sich gut an, weil uns der Text bekannt vorkommt. Wirksamer ist es aber, sich selbst zu testen: mit Karteikarten, mit Übungsaufgaben oder indem man das Buch zuklappt und aufschreibt, was man noch weiß. Gerade die Anstrengung beim Erinnern stärkt das Gedächtnis." },
          { who: "M", t: "Nun zu den Irrtümern. Sehr verbreitet ist die Vorstellung, jeder Mensch habe einen bestimmten Lerntyp, zum Beispiel einen visuellen oder einen auditiven, und lerne nur dann gut, wenn der Unterricht genau dazu passt. Für diese Annahme gibt es bisher keine überzeugenden Belege. Sinnvoller ist es, Inhalte auf verschiedene Weise zu verarbeiten. Das hilft praktisch allen." },
          { who: "M", t: "Ein zweiter Irrtum betrifft das Multitasking. Wer beim Lernen nebenbei Nachrichten beantwortet, glaubt oft, beides gleichzeitig zu schaffen. Tatsächlich springt die Aufmerksamkeit hin und her, und das Lernen wird weniger wirksam. Mein Rat: das Handy während der Lernzeit in einen anderen Raum legen." },
          { who: "M", t: "Zum Schluss: Vergessen ist kein Zeichen von Schwäche, sondern ganz normal. Unser Gedächtnis sortiert aus, was wir scheinbar nicht brauchen. Unsere Aufgabe ist es, ihm zu zeigen, was wichtig ist, und zwar durch regelmäßiges Wiederholen. Vielen Dank für Ihre Aufmerksamkeit." }
        ],
        items: [
          { q: "Im ersten Teil des Vortrags geht es um …", o: ["das Vergessen.", "Lerntypen.", "Multitasking."], a: 0 },
          { q: "Ebbinghaus fand heraus, dass …", o: ["das Vergessen mit der Zeit schneller wird.", "man am Anfang besonders viel vergisst.", "man sinnlose Silben nie vergisst."], a: 1 },
          { q: "Beim verteilten Lernen …", o: ["lernt man an einem einzigen Abend sehr intensiv.", "verteilt man das Lernen auf mehrere Einheiten.", "lernt man nur am Morgen vor der Prüfung."], a: 1 },
          { q: "Nächtliches Pauken vor der Prüfung …", o: ["ist die beste Methode.", "schadet immer dem Prüfungsergebnis.", "hilft langfristig wenig."], a: 2 },
          { q: "Notizen immer wieder durchzulesen …", o: ["ist die wirksamste Methode.", "fühlt sich gut an, ist aber weniger wirksam als ein Selbsttest.", "sollte man ganz vermeiden."], a: 1 },
          { q: "Zur Theorie der Lerntypen sagt der Redner, dass …", o: ["sie wissenschaftlich gut belegt ist.", "es bisher keine überzeugenden Belege für sie gibt.", "sie nur für Kinder gilt."], a: 1 },
          { q: "Beim Multitasking …", o: ["lernt man schneller.", "wechselt die Aufmerksamkeit ständig.", "kann man zwei Dinge gleich gut machen."], a: 1 },
          { q: "Am Ende betont der Redner, dass Vergessen …", o: ["sich nicht beeinflussen lässt.", "ein Zeichen von Krankheit ist.", "ein normaler Vorgang ist."], a: 2 }
        ] }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 75,
    intro: "Teil 1 (50 min): a forum post, about 150 words. Teil 2 (25 min): a formal message, about 100 words.",
    parts: [
      { title: "Teil 1 · Forumsbeitrag (ca. 150 Wörter)", type: "write", words: "150",
        task: "Sie schreiben einen Forumsbeitrag zum Thema <b>Arbeiten im Homeoffice</b>. Bearbeiten Sie <b>alle vier</b> Punkte. Beginnen Sie mit einer kurzen Hinführung zum Thema und schreiben Sie einen passenden Schluss. Achten Sie auf Textaufbau (Einleitung, Reihenfolge der Inhaltspunkte, Schluss) und auf die Verbindung der Sätze und Absätze.",
        points: ["Äußern Sie Ihre Meinung dazu, dass immer mehr Menschen von zu Hause aus arbeiten.", "Nennen Sie Gründe, warum Unternehmen Homeoffice anbieten oder ablehnen.", "Nennen Sie Probleme, die im Homeoffice entstehen können.", "Nennen Sie Möglichkeiten, diese Probleme zu lösen."],
        model: "Seit einigen Jahren arbeiten viele Menschen zumindest an manchen Tagen von zu Hause aus. Ich halte diese Entwicklung grundsätzlich für positiv, denn wer nicht pendeln muss, gewinnt Zeit und kann Beruf und Familie besser verbinden.\nFür Unternehmen hat das Homeoffice ebenfalls Vorteile: Sie sparen Bürofläche und finden leichter Fachkräfte, auch wenn diese weiter entfernt wohnen. Manche Firmen lehnen es dennoch ab, weil sie befürchten, dass die Zusammenarbeit leidet oder sie ihre Mitarbeitenden schlechter kontrollieren können.\nTatsächlich gibt es Probleme. Viele fühlen sich isoliert, und die Grenze zwischen Arbeit und Freizeit verschwimmt leicht. Hinzu kommt, dass nicht jeder zu Hause einen ruhigen Arbeitsplatz hat.\nLösungen gibt es durchaus: feste Arbeitszeiten, regelmäßige Teamtreffen im Büro und ein eigener Bereich in der Wohnung, der nur zum Arbeiten dient.\nZusammenfassend bin ich überzeugt, dass eine Mischung aus Büro und Homeoffice für die meisten am besten funktioniert." },
      { title: "Teil 2 · Formelle Nachricht (ca. 100 Wörter)", type: "write", words: "100", greeting: true, formal: true,
        task: "Sie haben bei der Sprachschule „Lingua Plus“ einen Intensivkurs für die erste Augusthälfte gebucht und bereits bezahlt. Eine Woche vor Kursbeginn erhalten Sie eine kurze E-Mail: Der Kurs wird ohne Begründung auf September verschoben. Schreiben Sie an die Leiterin der Sprachschule, Frau Keller. Behandeln Sie darin die folgenden Punkte:",
        points: ["Beschreiben Sie Ihre Situation und warum der neue Termin für Sie ein Problem ist.", "Äußern Sie Ihre Enttäuschung über die Art der Information.", "Fordern Sie eine Lösung.", "Bitten Sie um eine schnelle Antwort."],
        model: "Sehr geehrte Frau Keller,\nam 3. Juli habe ich bei Ihnen einen Intensivkurs für die erste Augusthälfte gebucht und die Kursgebühr sofort überwiesen. Gestern habe ich erfahren, dass der Kurs auf September verschoben wird. Das ist für mich ein großes Problem, denn ich habe extra für diese zwei Wochen Urlaub genommen und kann ihn nicht mehr verschieben.\nBesonders enttäuscht bin ich darüber, dass ich so kurzfristig und ohne jede Begründung informiert wurde.\nIch bitte Sie daher, mir entweder einen gleichwertigen Kurs im August anzubieten oder mir die Gebühr vollständig zu erstatten.\nÜber eine Antwort bis Ende dieser Woche würde ich mich freuen.\nMit freundlichen Grüßen\nAnil Kapoor" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "Teil 1: a short talk (about 4 minutes) on one of two topics, then questions. Teil 2: a discussion with your partner (about 5 minutes).",
    parts: [
      { title: "Teil 1 · Vortrag halten", type: "speak", prep: 15, talk: 4,
        task: "Sie nehmen an einem Seminar teil und halten einen kurzen Vortrag (ca. 4 Minuten). Wählen Sie ein Thema. Strukturieren Sie Ihren Vortrag mit Einleitung, Hauptteil und Schluss. Danach stellt Ihnen Ihr Partner / Ihre Partnerin eine Frage.",
        points: ["Thema 1: Beschreiben Sie mehrere Möglichkeiten, eine Fremdsprache zu lernen.", "Thema 1: Beschreiben Sie eine Möglichkeit genauer.", "Thema 1: Nennen Sie Vor- und Nachteile und bewerten Sie diese.", "Thema 2: Beschreiben Sie mehrere Möglichkeiten, zur Arbeit zu kommen.", "Thema 2: Beschreiben Sie eine Möglichkeit genauer.", "Thema 2: Nennen Sie Vor- und Nachteile und bewerten Sie diese."],
        phrases: ["In meinem Vortrag möchte ich über … sprechen.", "Zunächst stelle ich …, danach gehe ich auf … ein, und zum Schluss …", "Es gibt verschiedene Möglichkeiten: …", "Etwas genauer möchte ich auf … eingehen.", "Ein großer Vorteil besteht darin, dass …", "Dem steht gegenüber, dass …", "Wenn ich alles abwäge, komme ich zu dem Ergebnis, dass …", "Vielen Dank für Ihre Aufmerksamkeit."],
        examiner: [{ who: "F", t: "Vielen Dank. Sie haben gesagt, dass ein Sprachtandem oft wirkungsvoller ist als ein Kurs. Was macht man, wenn man in seiner Stadt keinen passenden Tandempartner findet?" }],
        model: "In meinem Vortrag möchte ich über verschiedene Möglichkeiten sprechen, eine Fremdsprache zu lernen. Zunächst stelle ich einige Wege vor, danach gehe ich genauer auf das Sprachtandem ein, und zum Schluss bewerte ich Vor- und Nachteile.\nEs gibt heute viele Möglichkeiten: klassische Kurse an Sprachschulen oder Volkshochschulen, Lern-Apps, Online-Unterricht mit Lehrkräften, Aufenthalte im Ausland und Sprachtandems.\nEtwas genauer möchte ich auf das Tandem eingehen. Dabei treffen sich zwei Menschen mit unterschiedlichen Muttersprachen, zum Beispiel eine Deutsche, die Hindi lernt, und ein Inder, der Deutsch lernt. Sie sprechen jeweils die Hälfte der Zeit in einer Sprache und korrigieren sich gegenseitig.\nEin großer Vorteil besteht darin, dass man echte Alltagssprache lernt und kostenlos sehr viel spricht. Außerdem entstehen oft Freundschaften. Dem steht gegenüber, dass ein Tandempartner keine Lehrkraft ist und Grammatik selten gut erklären kann.\nWenn ich alles abwäge, komme ich zu dem Ergebnis, dass ein Tandem einen Kurs nicht ersetzt, ihn aber sehr gut ergänzt. Vielen Dank für Ihre Aufmerksamkeit." },
      { title: "Teil 2 · Diskussion führen", type: "speak", prep: 0, talk: 5,
        task: "In Ihrem Sprachkurs gibt es eine Gesprächsrunde. Heute geht es um die Frage: <b>„Sollten Innenstädte autofrei werden?“</b><br>· Tauschen Sie Ihren Standpunkt und Ihre Argumente aus.<br>· Reagieren Sie auf die Argumente Ihres Gesprächspartners / Ihrer Gesprächspartnerin.<br>· Fassen Sie am Ende zusammen: Sind Sie dafür oder dagegen?",
        points: ["Umwelt und Gesundheit?", "Geschäfte und Wirtschaft?", "Menschen, die schlecht zu Fuß sind?", "Alternativen zum Auto?"],
        phrases: ["Ich bin eher dafür / dagegen, weil …", "Ein wichtiges Argument ist für mich, dass …", "Da muss ich widersprechen: …", "Das mag stimmen, aber man sollte auch bedenken, dass …", "Wie sehen Sie das?", "In diesem Punkt gebe ich Ihnen recht.", "Wenn ich zusammenfassen darf: …"],
        examiner: [{ who: "M", t: "Ich halte autofreie Innenstädte für eine schlechte Idee. Viele Geschäfte leben von Kunden aus dem Umland, die mit dem Auto kommen. Wenn sie nicht mehr in die Stadt fahren dürfen, kaufen sie eben online oder im Einkaufszentrum am Stadtrand ein." }],
        model: "Ich verstehe Ihre Sorge um die Geschäfte, aber da muss ich teilweise widersprechen. In vielen Städten, die Straßen für Autos gesperrt haben, kommen danach mehr Menschen zu Fuß in die Innenstadt, weil es dort angenehmer ist. Wer in Ruhe bummeln kann, bleibt oft länger.\nEin wichtiges Argument ist für mich außerdem die Gesundheit: weniger Lärm, bessere Luft und mehr Platz für Kinder.\nDas mag stimmen, wenn es gute Alternativen gibt. Deshalb sollte man nicht einfach alles sperren, sondern zuerst Busse und Bahnen ausbauen und große Parkplätze am Stadtrand mit guter Verbindung ins Zentrum schaffen.\nIn einem Punkt gebe ich Ihnen recht: Menschen, die schlecht zu Fuß sind, Lieferdienste und Handwerker brauchen Ausnahmen.\nWenn ich zusammenfassen darf: Ich bin für autofreie Innenstädte, aber nur schrittweise und mit guten Alternativen." }
    ]
  }
  }
};
