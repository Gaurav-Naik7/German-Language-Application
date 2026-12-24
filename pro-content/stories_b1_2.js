/* =========================================================
   Illustrated stories B1, part 2 – Pro content (format: see js/data/stories.js).
   Präteritum, subordinate clauses, B1 vocabulary (Reklamation, Umzug, Pendeln).
   Not deployed: uploaded to Firestore and loaded after sign-in.
   After editing run: node scripts/build-pro-catalog.js
   ========================================================= */
window.STORIES = window.STORIES || [];
window.STORIES.push(
{
  id: "reklamation", level: "B1", icon: "📦", title: "Die Reklamation",
  summary: "Ravi bestellt eine teure Kaffeemaschine im Internet. Nach zwei Wochen ist sie kaputt – und der Kundenservice ist schwer zu erreichen.",
  pages: [
    { scene: { bg: "indoor", caption: "Ein Paket kommt an.", items: [["📦", 46, 60, 3, "bob"], ["👨🏽", 30, 50, 3.2], ["☕", 64, 56, 2.4], ["😊", 32, 26, 2, "fade"]] },
      text: "Ravi arbeitet seit einem Jahr als Programmierer in Frankfurt. Weil er jeden Morgen Kaffee trinkt, hatte er sich lange eine gute Kaffeemaschine gewünscht. Im März fand er endlich ein Sonderangebot in einem Onlineshop: Statt 400 Euro kostete die Maschine nur 279 Euro. Er bestellte sofort, und drei Tage später wurde das Paket geliefert.",
      en: "Ravi has been working as a programmer in Frankfurt for a year. Because he drinks coffee every morning, he had wanted a good coffee machine for a long time. In March he finally found a special offer in an online shop: instead of 400 euros, the machine cost only 279 euros. He ordered immediately, and three days later the parcel was delivered." },
    { scene: { bg: "indoor", caption: "Plötzlich ist sie still.", items: [["☕", 50, 56, 3], ["💧", 46, 70, 2, "fade"], ["👨🏽", 26, 50, 3.2], ["😠", 28, 26, 2, "sway"]] },
      text: "Zwei Wochen lang war Ravi sehr zufrieden. Doch an einem Montagmorgen machte die Maschine ein lautes Geräusch, und dann lief Wasser auf den Tisch. Danach funktionierte sie überhaupt nicht mehr. Ravi ärgerte sich, denn er hatte an diesem Tag ein wichtiges Meeting und musste ohne Kaffee ins Büro.",
      en: "For two weeks Ravi was very satisfied. But one Monday morning the machine made a loud noise, and then water ran onto the table. After that it didn't work at all any more. Ravi was annoyed, because he had an important meeting that day and had to go to the office without coffee." },
    { scene: { bg: "office", caption: "In der Warteschleife", items: [["📞", 44, 40, 2.6, "sway"], ["👨🏽", 30, 52, 3.2], ["🎵", 56, 26, 2, "fade"], ["⏳", 70, 50, 2.4, "flip"]] },
      text: "In der Mittagspause rief er beim Kundenservice an. Eine Stimme sagte: „Alle Mitarbeiter sind im Gespräch. Bitte haben Sie etwas Geduld.“ Nach zwanzig Minuten Musik in der Warteschleife legte Ravi auf. Am Abend versuchte er es noch zweimal, aber niemand meldete sich. Also beschloss er, eine schriftliche Reklamation zu schicken.",
      en: "In his lunch break he called customer service. A voice said: \"All our staff are busy. Please be patient.\" After twenty minutes of music on hold, Ravi hung up. In the evening he tried twice more, but nobody answered. So he decided to send a written complaint." },
    { scene: { bg: "indoor", caption: "Die E-Mail", items: [["💻", 50, 56, 3], ["👨🏽", 30, 50, 3.2], ["✉️", 66, 34, 2.4, "bob"], ["🧾", 70, 62, 2]] },
      text: "Ravi schrieb eine höfliche, aber klare E-Mail: „Sehr geehrte Damen und Herren, am zwölften März habe ich bei Ihnen eine Kaffeemaschine gekauft. Seit dem sechsundzwanzigsten März funktioniert sie nicht mehr. Da das Gerät noch Garantie hat, bitte ich Sie um eine Reparatur oder ein neues Gerät. Die Rechnung finden Sie im Anhang. Mit freundlichen Grüßen, Ravi Menon.“",
      en: "Ravi wrote a polite but clear email: \"Dear Sir or Madam, on 12 March I bought a coffee machine from you. Since 26 March it has not been working. As the appliance is still under warranty, I ask you to repair it or send a new one. Please find the invoice attached. Yours faithfully, Ravi Menon.\"", voice: "M" },
    { scene: { bg: "day", caption: "Eine Überraschung", items: [["📦", 40, 60, 3], ["☕", 58, 56, 2.6, "bob"], ["👨🏽", 26, 50, 3.2], ["🎁", 70, 34, 2, "sway"], ["😃", 28, 24, 2, "fade"]] },
      text: "Schon am nächsten Tag kam eine Antwort. Man entschuldigte sich für die Probleme und schickte ihm einen Paketschein, damit er die Maschine kostenlos zurückschicken konnte. Eine Woche später stand ein neues Gerät vor seiner Tür – und dazu ein Gutschein über 20 Euro für Kaffeebohnen. Ravi lernte daraus: Eine gute E-Mail ist manchmal schneller als jeder Anruf.",
      en: "An answer came the very next day. They apologised for the problems and sent him a return label so that he could send the machine back free of charge. A week later a new appliance was standing outside his door – and with it a voucher worth 20 euros for coffee beans. Ravi learned something from it: a good email is sometimes faster than any phone call." }
  ],
  glossary: { "Sonderangebot": "special offer", "geliefert": "delivered (liefern)", "zufrieden": "satisfied", "Geräusch": "noise, sound", "überhaupt nicht": "not at all", "sich ärgern": "to be annoyed", "Warteschleife": "(telephone) queue, on hold", "legte auf": "hung up (auflegen)", "beschloss": "decided (beschließen)", "Reklamation": "complaint (about a product)", "Anhang": "attachment", "Paketschein": "parcel label", "Gutschein": "voucher" },
  quiz: [
    { q: "Wie viel hat die Kaffeemaschine im Angebot gekostet?", o: ["279 Euro", "400 Euro", "20 Euro", "121 Euro"] },
    { q: "Was passierte an dem Montagmorgen?", o: ["Die Maschine machte ein Geräusch, und Wasser lief auf den Tisch.", "Das Paket kam nicht an.", "Ravi hat die Maschine fallen lassen.", "Die Maschine machte zu starken Kaffee."] },
    { q: "Ravi erreichte den Kundenservice in der Mittagspause.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Warum schrieb Ravi eine E-Mail?", o: ["Weil er telefonisch niemanden erreichte.", "Weil er kein Telefon hatte.", "Weil der Shop nur E-Mails akzeptiert.", "Weil sein Chef es ihm empfohlen hatte."] },
    { q: "Was wollte Ravi in seiner E-Mail?", o: ["eine Reparatur oder ein neues Gerät", "sein Geld zurück", "einen Gutschein", "eine Entschuldigung vom Chef"] },
    { q: "Ravi musste das Porto für die Rücksendung selbst bezahlen.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Was bekam Ravi zusätzlich zum neuen Gerät?", o: ["einen Gutschein für Kaffeebohnen", "eine zweite Maschine", "100 Euro", "eine Tasse"] }
  ]
},
{
  id: "landleben", level: "B1", icon: "🌾", title: "Raus aus der Stadt",
  summary: "Familie Hoffmann zieht von München aufs Land. Die Miete ist günstig – aber das Pendeln wird zum Problem.",
  pages: [
    { scene: { bg: "city", caption: "Zu eng, zu teuer", items: [["🏢", 20, 28, 5], ["🏢", 76, 26, 5.4], ["👨", 38, 54, 3], ["👩", 54, 54, 3], ["👧", 46, 62, 2.4], ["💸", 64, 30, 2, "sway"]] },
      text: "Jana und Markus Hoffmann wohnten mit ihrer Tochter Lea in einer kleinen Dreizimmerwohnung in München. Als die Vermieterin die Miete schon wieder erhöhte, beschlossen sie, etwas zu ändern. Sie suchten ein Haus auf dem Land, wo Lea einen Garten haben würde und sie trotzdem nicht zu weit von der Stadt entfernt wären.",
      en: "Jana and Markus Hoffmann lived with their daughter Lea in a small three-room flat in Munich. When the landlady raised the rent yet again, they decided to change something. They looked for a house in the country where Lea would have a garden and they would still not be too far from the city." },
    { scene: { bg: "nature", caption: "Das neue Zuhause", items: [["🏡", 50, 34, 6], ["🌳", 18, 40, 4.4], ["🐄", 80, 58, 3, "bob"], ["👧", 40, 62, 2.4, "bob"], ["🌼", 60, 70, 1.8]] },
      text: "Nach einigen Monaten fanden sie ein altes Haus in einem Dorf mit 900 Einwohnern, etwa 60 Kilometer von München entfernt. Die Miete war niedriger als in der Stadt, und das Haus hatte einen großen Garten. Lea war begeistert, weil die Nachbarn Hühner und sogar zwei Kühe hatten. In den ersten Wochen genossen alle die Ruhe und die frische Luft.",
      en: "After a few months they found an old house in a village of 900 inhabitants, about 60 kilometres from Munich. The rent was lower than in the city, and the house had a big garden. Lea was thrilled because the neighbours had chickens and even two cows. In the first weeks everyone enjoyed the peace and the fresh air." },
    { scene: { bg: "station", caption: "Jeden Tag pendeln", items: [["🚆", 70, 56, 4, "drive"], ["👨", 30, 52, 3], ["⏰", 44, 28, 2, "sway"], ["😩", 32, 24, 1.8, "fade"]] },
      text: "Doch bald zeigten sich die Nachteile. Markus musste jeden Tag mit dem Zug nach München pendeln. Wenn alles klappte, dauerte die Fahrt eine Stunde. Aber oft hatte der Regionalzug Verspätung, und einmal fiel er wegen eines Sturms ganz aus. Markus kam abends müde nach Hause und hatte kaum noch Zeit für seine Familie.",
      en: "But soon the disadvantages became clear. Markus had to commute to Munich by train every day. When everything went well, the journey took an hour. But the regional train was often late, and once it was cancelled completely because of a storm. Markus came home tired in the evenings and hardly had any time left for his family." },
    { scene: { bg: "office", caption: "Ein Gespräch mit der Chefin", items: [["👩‍💼", 64, 50, 3.2], ["👨", 34, 50, 3.2], ["💻", 50, 62, 2.4], ["💡", 50, 26, 2, "flip"]] },
      text: "Schließlich sprach Markus mit seiner Chefin. Er erklärte ihr, dass er seine Aufgaben auch von zu Hause erledigen könnte. Die Chefin war zuerst skeptisch, schlug dann aber einen Kompromiss vor: „Probieren wir es drei Monate lang aus. Sie arbeiten drei Tage pro Woche im Homeoffice und kommen zwei Tage ins Büro.“",
      en: "Finally Markus spoke to his boss. He explained to her that he could also do his work from home. At first the boss was sceptical, but then she suggested a compromise: \"Let's try it for three months. You work from home three days a week and come into the office two days.\"" },
    { scene: { bg: "evening", caption: "Ein neuer Alltag", items: [["🏡", 70, 34, 5], ["👨", 30, 52, 3], ["👧", 42, 58, 2.4, "bob"], ["👩", 54, 52, 3], ["⚽", 46, 70, 1.8, "bob"], ["🌅", 84, 16, 2.6]] },
      text: "Der Versuch war ein Erfolg. An den Homeoffice-Tagen holt Markus Lea von der Schule ab, und abends spielen sie zusammen im Garten Fußball. Jana, die als Krankenpflegerin im nächsten Ort arbeitet, fährt jetzt mit dem Fahrrad zur Arbeit. Natürlich vermissen sie manchmal die Kinos und Restaurants der Großstadt. Aber zurück wollen sie nicht mehr.",
      en: "The trial was a success. On his home-office days Markus picks Lea up from school, and in the evenings they play football together in the garden. Jana, who works as a nurse in the next town, now cycles to work. Of course they sometimes miss the cinemas and restaurants of the big city. But they don't want to go back any more." }
  ],
  glossary: { "erhöhte": "raised (erhöhen)", "beschlossen": "decided (beschließen)", "entfernt": "away, distant", "Einwohner": "inhabitants", "begeistert": "thrilled", "genossen": "enjoyed (genießen)", "Nachteile": "disadvantages", "pendeln": "to commute", "klappte": "worked out (klappen)", "fiel aus": "was cancelled (ausfallen)", "skeptisch": "sceptical", "Kompromiss": "compromise", "Versuch": "trial, attempt", "vermissen": "to miss" },
  quiz: [
    { q: "Warum wollten die Hoffmanns umziehen?", o: ["Die Miete in München wurde wieder teurer.", "Markus hatte eine neue Stelle auf dem Land.", "Lea wollte eine Kuh haben.", "Die Wohnung war zu groß."] },
    { q: "Wie weit ist das Dorf von München entfernt?", o: ["etwa 60 Kilometer", "etwa 900 Kilometer", "etwa 6 Kilometer", "eine Stunde zu Fuß"] },
    { q: "Das Haus auf dem Land ist teurer als die Wohnung in München.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Was war das Problem beim Pendeln?", o: ["Der Zug hatte oft Verspätung.", "Es gab keinen Bahnhof im Dorf.", "Das Ticket war zu teuer.", "Markus hatte keinen Führerschein."] },
    { q: "Was schlug die Chefin vor?", o: ["drei Tage Homeoffice und zwei Tage im Büro", "jeden Tag Homeoffice", "einen Umzug zurück nach München", "eine neue Stelle im Dorf"] },
    { q: "Jana fährt jetzt mit dem Fahrrad zur Arbeit.", o: ["Richtig", "Falsch"], a: 0, keep: true },
    { q: "Was vermisst die Familie manchmal?", o: ["die Kinos und Restaurants der Großstadt", "die alte Vermieterin", "den Regionalzug", "die kleine Wohnung"] }
  ]
}
);
