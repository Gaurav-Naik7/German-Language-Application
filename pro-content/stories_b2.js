/* =========================================================
   Stories B2 – Pro content (format: see js/data/stories.js).
   Not deployed: uploaded to Firestore and loaded after sign-in.
   After editing run: node scripts/build-pro-catalog.js
   ========================================================= */
window.STORIES = window.STORIES || [];
window.STORIES.push(
/* ============================ B2 ============================ */
{
  id: "autofrei", level: "B2", icon: "🚲", title: "Ein Sommer ohne Autos",
  summary: "Eine Stadt sperrt ihre Innenstadt drei Monate lang für Autos. Ein Bericht über Erwartungen, Widerstand und überraschende Ergebnisse.",
  pages: [
    { scene: { bg: "city", caption: "Das Experiment beginnt.", items: [["🚫", 20, 22, 3], ["🚗", 20, 22, 1.8], ["🚲", 40, 60, 2.8, "drive"], ["🛴", 62, 64, 2.4, "drive"], ["🌳", 80, 40, 4], ["🏛️", 54, 22, 4.4]] },
      text: "Als der Stadtrat von Lindau im Frühjahr ankündigte, die Altstadt von Juni bis August für den privaten Autoverkehr zu sperren, war die Empörung groß. Einzelhändler befürchteten erhebliche Umsatzeinbußen, Anwohner sorgten sich um ihre Parkplätze. Die Bürgermeisterin hingegen sprach von einer „einmaligen Chance, die Stadt neu zu denken“.",
      en: "When Lindau city council announced in spring that it would close the old town to private car traffic from June to August, there was great outrage. Retailers feared considerable losses in sales, residents worried about their parking spaces. The mayor, on the other hand, spoke of a \"unique opportunity to rethink the city\"." },
    { scene: { bg: "city", caption: "Widerstand im Rathaus", items: [["🏛️", 50, 24, 5], ["🧑‍💼", 26, 54, 3, "sway"], ["👩‍💼", 72, 54, 3, "sway"], ["📢", 40, 40, 2.2, "bob"], ["😠", 22, 34, 1.8, "fade"]] },
      text: "Ein Sprecher des Einzelhandelsverbands erklärte damals, viele Geschäfte seien auf Kunden aus dem Umland angewiesen. Diese kämen nun einmal mit dem Auto. Wenn die Stadt sie aussperre, würden sie künftig im Einkaufszentrum am Stadtrand einkaufen. Eine Unterschriftensammlung gegen das Projekt erreichte innerhalb von zwei Wochen über dreitausend Stimmen.",
      en: "A spokesperson for the retail association explained at the time that many shops depended on customers from the surrounding area. These customers, he said, simply came by car. If the city shut them out, they would shop at the shopping centre on the edge of town in future. A petition against the project collected over three thousand signatures within two weeks." },
    { scene: { bg: "day", caption: "Die Straßen verändern sich.", items: [["🌳", 14, 40, 3.6], ["🪑", 34, 64, 2.2], ["☕", 40, 58, 1.8], ["👨‍👩‍👧", 56, 56, 3, "bob"], ["🎪", 78, 34, 3.4], ["🚌", 88, 66, 2.4, "drive"]] },
      text: "Doch bereits nach wenigen Wochen veränderte sich das Bild. Wo früher Autos parkten, standen nun Bänke, Pflanzkübel und Tische von Cafés. Kinder malten mit Kreide auf dem Asphalt. Kostenlose Shuttlebusse verbanden die Altstadt im Zehn-Minuten-Takt mit großen Parkplätzen am Stadtrand. Auffällig war, dass deutlich mehr Menschen zu Fuß oder mit dem Rad in die Innenstadt kamen als zuvor.",
      en: "But after only a few weeks the picture changed. Where cars used to park, there were now benches, planters and café tables. Children drew with chalk on the asphalt. Free shuttle buses connected the old town at ten-minute intervals with large car parks on the edge of town. It was striking that significantly more people came into the city centre on foot or by bike than before." },
    { scene: { bg: "office", caption: "Die Zahlen", items: [["📊", 36, 40, 4.4, "bob"], ["📈", 62, 40, 3.6], ["🧾", 80, 60, 2.4], ["🔍", 20, 60, 2.4, "sway"]] },
      text: "Die Ergebnisse der wissenschaftlichen Begleitstudie überraschten selbst die Befürworter. Die Lärmbelastung sank um durchschnittlich acht Dezibel, die Zahl der Besucher stieg um fast ein Viertel. Zwar meldeten einige Fachgeschäfte, etwa für Möbel und Elektrogeräte, tatsächlich Verluste. Cafés, Restaurants und kleine Läden verzeichneten dagegen teilweise Rekordumsätze.",
      en: "The results of the accompanying scientific study surprised even the supporters. Noise pollution fell by an average of eight decibels, and the number of visitors rose by almost a quarter. Admittedly some specialist shops, for example for furniture and electrical appliances, did report losses. Cafés, restaurants and small shops, on the other hand, sometimes recorded record sales." },
    { scene: { bg: "evening", caption: "Und jetzt?", items: [["🌇", 76, 16, 3.4], ["🗳️", 48, 50, 3.4, "bob"], ["🧑", 24, 54, 2.8], ["👩", 70, 56, 2.8], ["❓", 50, 24, 2.2, "fade"]] },
      text: "Ende August stimmte der Stadtrat darüber ab, wie es weitergehen solle. Das Ergebnis war ein Kompromiss: Die Altstadt bleibt an Wochenenden und in den Sommermonaten autofrei, Lieferverkehr ist morgens erlaubt. Selbst der Einzelhandelsverband räumte ein, man habe die Vorteile unterschätzt. Ein Ladenbesitzer brachte es auf den Punkt: „Ich war dagegen. Heute möchte ich die alten Zeiten nicht zurück.“",
      en: "At the end of August the city council voted on how to proceed. The result was a compromise: the old town will remain car-free at weekends and in the summer months, deliveries are allowed in the mornings. Even the retail association admitted that it had underestimated the advantages. One shop owner summed it up: \"I was against it. Today I wouldn't want the old times back.\"", voice: "M" }
  ],
  glossary: { "Stadtrat": "city council", "ankündigte": "announced (ankündigen)", "sperren": "to close off", "Empörung": "outrage", "Einzelhändler": "retailers", "Umsatzeinbußen": "losses in sales", "Anwohner": "residents", "angewiesen": "dependent (angewiesen sein auf)", "Umland": "surrounding area", "Unterschriftensammlung": "petition", "Pflanzkübel": "planters", "Takt": "interval (timetable)", "Auffällig": "striking, noticeable", "Begleitstudie": "accompanying study", "Befürworter": "supporters", "Lärmbelastung": "noise pollution", "verzeichneten": "recorded (verzeichnen)", "räumte": "admitted (einräumen)", "unterschätzt": "underestimated", "auf den Punkt": "to the point (auf den Punkt bringen = sum up)" },
  quiz: [
    { q: "Was plante der Stadtrat?", o: ["die Altstadt drei Monate für private Autos zu sperren", "ein neues Einkaufszentrum zu bauen", "mehr Parkplätze zu schaffen", "die Busse abzuschaffen"] },
    { q: "Was befürchteten die Einzelhändler?", o: ["weniger Umsatz", "mehr Lärm", "zu viele Touristen", "höhere Mieten"] },
    { q: "Laut Einzelhandelsverband kamen viele Kunden aus dem Umland mit dem Fahrrad.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Wie kamen Autofahrer trotzdem in die Altstadt?", o: ["mit kostenlosen Shuttlebussen von Parkplätzen am Stadtrand", "mit einer Sondergenehmigung", "über eine neue Umgehungsstraße", "gar nicht"] },
    { q: "Was zeigte die Studie?", o: ["weniger Lärm und mehr Besucher", "mehr Lärm und weniger Besucher", "keine Veränderungen", "mehr Unfälle"] },
    { q: "Welche Geschäfte hatten Verluste?", o: ["einige Fachgeschäfte, z. B. für Möbel", "vor allem Cafés", "alle Restaurants", "kleine Läden"] },
    { q: "Wie entschied der Stadtrat am Ende?", o: ["Kompromiss: autofrei an Wochenenden und im Sommer", "Das Experiment wird sofort beendet.", "Die Stadt wird für immer komplett autofrei.", "Die Bürger sollen in fünf Jahren abstimmen."] },
    { q: "Der Einzelhandelsverband blieb bis zum Schluss bei seiner Kritik.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "In „viele Geschäfte seien auf Kunden angewiesen“ zeigt der Konjunktiv I, dass …", o: ["der Autor eine Aussage des Sprechers wiedergibt", "der Autor sich etwas wünscht", "es um die Zukunft geht", "es eine höfliche Bitte ist"] }
  ]
},
{
  id: "algorithmus", level: "B2", icon: "🤖", title: "Die perfekte Woche",
  summary: "Hanna lässt eine KI ihren Alltag planen. Alles wird effizienter – bis sie merkt, was dabei verloren geht.",
  pages: [
    { scene: { bg: "indoor", caption: "Ein neuer Assistent", items: [["👩", 30, 50, 3.4], ["📱", 52, 46, 2.6, "bob"], ["🤖", 68, 30, 3, "fade"], ["🗓️", 78, 58, 2.6]] },
      text: "Hanna war Projektmanagerin, zweifache Mutter und chronisch überlastet. Als ihre Krankenkasse eine App anbot, die mithilfe künstlicher Intelligenz den gesamten Alltag organisieren sollte, zögerte sie nicht lange. Die App versprach, Termine, Einkäufe, Sport und sogar Freizeit so zu planen, dass „kein Augenblick verschwendet“ werde.",
      en: "Hanna was a project manager, a mother of two and chronically overworked. When her health insurance offered an app that was supposed to organise her entire daily life with the help of artificial intelligence, she didn't hesitate for long. The app promised to plan appointments, shopping, sport and even free time so that \"not a moment\" would be wasted." },
    { scene: { bg: "day", caption: "Alles läuft nach Plan.", items: [["⏰", 18, 22, 2.4, "sway"], ["🏃‍♀️", 40, 54, 3, "drive"], ["🥗", 62, 62, 2.2], ["✅", 78, 30, 2.4, "bob"], ["✅", 84, 44, 2, "bob"]] },
      text: "Die ersten Tage waren beeindruckend. Der Wecker klingelte genau dann, wenn Hanna laut Schlafanalyse am ausgeruhtesten war. Die Einkaufsliste wurde automatisch erstellt und geliefert, Besprechungen wurden so gelegt, dass keine Leerlaufzeiten entstanden. Sogar ihre Joggingrunde war bis auf die Minute durchgeplant. Zum ersten Mal seit Jahren hatte Hanna das Gefühl, alles im Griff zu haben.",
      en: "The first few days were impressive. The alarm rang exactly when, according to her sleep analysis, Hanna was most rested. The shopping list was created and delivered automatically, meetings were arranged so that there was no idle time. Even her jogging route was planned down to the minute. For the first time in years Hanna had the feeling that she had everything under control." },
    { scene: { bg: "indoor", caption: "Ein unerwarteter Anruf", items: [["👩", 34, 50, 3.2], ["📞", 50, 34, 2.4, "sway"], ["👵", 74, 46, 3, "fade"], ["🚫", 56, 58, 2]] },
      text: "In der zweiten Woche rief ihre Großmutter an und fragte, ob Hanna am Sonntag spontan zum Kaffee vorbeikommen könne. Hanna öffnete die App. Diese schlug vor, den Besuch auf zwanzig Minuten zu begrenzen und die Fahrtzeit „produktiv“ für Sprachnachrichten zu nutzen. Hanna starrte auf den Bildschirm. Seit wann ließ sie sich vorschreiben, wie lange sie ihre Großmutter besuchen durfte?",
      en: "In the second week her grandmother called and asked whether Hanna could spontaneously come over for coffee on Sunday. Hanna opened the app. It suggested limiting the visit to twenty minutes and using the travel time \"productively\" for voice messages. Hanna stared at the screen. Since when did she let herself be told how long she was allowed to visit her grandmother?" },
    { scene: { bg: "evening", caption: "Sonntag bei der Großmutter", items: [["👵", 62, 46, 3.4], ["👩", 34, 48, 3.2], ["🧒", 46, 62, 2.4, "bob"], ["👦", 24, 64, 2.4, "bob"], ["🍰", 50, 58, 2], ["📵", 80, 22, 2.2]] },
      text: "Am Sonntag schaltete Hanna ihr Handy aus. Sie blieb vier Stunden bei ihrer Großmutter, die alte Fotos zeigte und Geschichten aus ihrer Jugend erzählte, die Hanna noch nie gehört hatte. Die Kinder spielten im Garten, niemand schaute auf die Uhr. Auf der Heimfahrt wurde Hanna klar, dass gerade diese ungeplanten Stunden die schönsten der ganzen Woche gewesen waren.",
      en: "On Sunday Hanna switched off her phone. She stayed four hours with her grandmother, who showed old photos and told stories from her youth that Hanna had never heard. The children played in the garden, nobody looked at the clock. On the drive home Hanna realised that precisely these unplanned hours had been the most beautiful of the whole week." },
    { scene: { bg: "night", caption: "Eine Entscheidung", items: [["👩", 40, 50, 3.2], ["📱", 58, 52, 2.2, "fade"], ["🌙", 82, 14, 2.6], ["✍️", 26, 30, 2.2, "sway"]] },
      text: "Hanna löschte die App nicht vollständig, denn für Einkäufe und Termine war sie durchaus nützlich. Sie legte jedoch eine Regel fest: Abende und Wochenenden gehören nicht dem Algorithmus. In einem Leserbrief an eine Zeitung schrieb sie später, Effizienz sei kein Selbstzweck. Eine Technik, die Zeit spare, sei nur dann sinnvoll, wenn man die gewonnene Zeit auch für das nutze, was einem wirklich wichtig sei.",
      en: "Hanna didn't delete the app completely, because it was quite useful for shopping and appointments. However, she set a rule: evenings and weekends don't belong to the algorithm. In a letter to a newspaper she later wrote that efficiency was not an end in itself. A technology that saves time only makes sense if you also use the time gained for what really matters to you." }
  ],
  glossary: { "überlastet": "overloaded, overworked", "Krankenkasse": "health insurance company", "zögerte": "hesitated (zögern)", "verschwendet": "wasted", "beeindruckend": "impressive", "ausgeruhtesten": "most rested", "Leerlaufzeiten": "idle time", "im Griff": "under control (im Griff haben)", "spontan": "spontaneously", "begrenzen": "to limit", "starrte": "stared (starren)", "vorschreiben": "to dictate, prescribe", "wurde Hanna klar": "Hanna realised (jemandem wird klar)", "löschte": "deleted (löschen)", "durchaus": "quite, definitely", "Leserbrief": "letter to the editor", "Selbstzweck": "an end in itself" },
  quiz: [
    { q: "Warum installierte Hanna die App?", o: ["Sie war ständig überlastet.", "Ihr Chef verlangte es.", "Ihre Kinder wünschten es sich.", "Sie war neugierig auf KI-Spiele."] },
    { q: "Wer bot die App an?", o: ["ihre Krankenkasse", "ihr Arbeitgeber", "die Schule der Kinder", "ihre Großmutter"] },
    { q: "In der ersten Woche war Hanna mit der App unzufrieden.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Was schlug die App für den Besuch bei der Großmutter vor?", o: ["ihn auf zwanzig Minuten zu begrenzen", "ihn abzusagen", "die Großmutter einzuladen", "ein Geschenk zu kaufen"] },
    { q: "Wie lange blieb Hanna am Ende bei ihrer Großmutter?", o: ["vier Stunden", "zwanzig Minuten", "eine Stunde", "das ganze Wochenende"] },
    { q: "Was wurde Hanna auf der Heimfahrt klar?", o: ["Die ungeplanten Stunden waren die schönsten.", "Sie sollte die App öfter benutzen.", "Ihre Großmutter braucht Hilfe.", "Sie hatte zu viel Zeit verschwendet."] },
    { q: "Hanna hat die App komplett gelöscht.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Welche Aussage passt zu Hannas Leserbrief?", o: ["Zeit sparen ist nur sinnvoll, wenn man die Zeit für Wichtiges nutzt.", "Effizienz ist das wichtigste Ziel im Leben.", "KI sollte verboten werden.", "Krankenkassen sollten keine Apps anbieten."] }
  ]
}
);
