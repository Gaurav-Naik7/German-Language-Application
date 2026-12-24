/* =========================================================
   Illustrated stories A1–A2, part 2 (format: see js/data/stories.js)
   A1: present tense, short main clauses. A2: Perfekt, weil/dass/wenn.
   ========================================================= */
window.STORIES = window.STORIES || [];
window.STORIES.push(
/* ============================ A1 ============================ */
{
  id: "kurs", level: "A1", icon: "📝", title: "Der erste Tag im Kurs",
  summary: "Priya kommt aus Indien nach Leipzig. Heute beginnt ihr Deutschkurs – und sie ist zu spät.",
  pages: [
    { scene: { bg: "city", caption: "Montagmorgen in Leipzig", items: [["🏢", 18, 30, 5], ["🏫", 70, 30, 5.4], ["👩🏽", 42, 52, 3.4, "bob"], ["⏰", 56, 30, 2, "sway"]] },
      text: "Das ist Priya. Sie ist 27 Jahre alt und kommt aus Pune in Indien. Seit einer Woche wohnt sie in Leipzig. Heute ist Montag. Um neun Uhr beginnt ihr Deutschkurs. Aber es ist schon Viertel vor neun, und Priya sucht die Sprachschule.",
      en: "This is Priya. She is 27 years old and comes from Pune in India. She has been living in Leipzig for a week. Today is Monday. Her German course starts at nine o'clock. But it is already quarter to nine, and Priya is looking for the language school." },
    { scene: { bg: "city", caption: "Wo ist die Sprachschule?", items: [["👩🏽", 30, 52, 3.2, "sway"], ["👴", 58, 52, 3.2], ["🗺️", 44, 34, 2.2, "bob"], ["🚋", 82, 64, 3, "drive"]] },
      text: "Priya fragt einen Mann: „Entschuldigung, wo ist die Sprachschule Lingua?“ Der Mann lächelt. „Das ist nicht weit. Gehen Sie hier geradeaus und dann links. Die Schule ist neben der Post.“ – „Vielen Dank!“, sagt Priya und läuft los.",
      en: "Priya asks a man: \"Excuse me, where is the Lingua language school?\" The man smiles. \"It's not far. Go straight on here and then left. The school is next to the post office.\" – \"Thank you very much!\" says Priya and runs off.", voice: "M" },
    { scene: { bg: "indoor", caption: "Im Kursraum", items: [["🚪", 14, 42, 4.4], ["👩🏽", 26, 54, 3], ["👩‍🏫", 62, 48, 3.4], ["📋", 74, 34, 2], ["🪑", 46, 66, 2.4], ["🪑", 56, 66, 2.4]] },
      text: "Es ist fünf nach neun. Priya öffnet die Tür. Zwölf Leute sitzen im Kursraum. Die Lehrerin sagt: „Guten Morgen! Ich bin Frau Weber. Und wie heißen Sie?“ – „Ich heiße Priya Sharma. Entschuldigung, ich bin zu spät.“ – „Kein Problem. Setzen Sie sich bitte.“",
      en: "It is five past nine. Priya opens the door. Twelve people are sitting in the classroom. The teacher says: \"Good morning! I'm Ms Weber. And what is your name?\" – \"My name is Priya Sharma. Sorry, I'm late.\" – \"No problem. Please sit down.\"" },
    { scene: { bg: "indoor", caption: "Wir stellen uns vor.", items: [["👩🏽", 24, 54, 3], ["👨🏻", 44, 54, 3, "bob"], ["👩🏼", 64, 54, 3], ["💬", 44, 30, 2.2, "fade"]] },
      text: "Alle stellen sich vor. Neben Priya sitzt Marco. Er kommt aus Brasilien und ist Koch. Daneben sitzt Olena aus der Ukraine. Sie ist Ärztin. Priya sagt: „Ich bin Ingenieurin. Ich arbeite bald bei einer Firma hier in Leipzig.“",
      en: "Everyone introduces themselves. Marco is sitting next to Priya. He comes from Brazil and is a cook. Next to him sits Olena from Ukraine. She is a doctor. Priya says: \"I'm an engineer. Soon I'll be working for a company here in Leipzig.\"" },
    { scene: { bg: "cafe", caption: "Pause im Café", items: [["☕", 34, 58, 2.2], ["☕", 50, 58, 2.2], ["☕", 66, 58, 2.2], ["👩🏽", 26, 46, 3], ["👨🏻", 50, 44, 3], ["👩🏼", 74, 46, 3], ["😊", 50, 22, 2, "bob"]] },
      text: "Um halb elf machen sie Pause. Priya, Marco und Olena gehen zusammen ins Café. Sie trinken Kaffee und sprechen Deutsch. Das ist schwer, aber lustig. Marco sagt: „Morgen bin ich auch pünktlich!“ Alle lachen. Priya denkt: Der Kurs ist gut.",
      en: "At half past ten they have a break. Priya, Marco and Olena go to the café together. They drink coffee and speak German. That's difficult, but fun. Marco says: \"Tomorrow I'll be on time too!\" Everyone laughs. Priya thinks: the course is good.", voice: "M" }
  ],
  glossary: { "seit": "since, for", "Sprachschule": "language school", "lächelt": "smiles (lächeln)", "geradeaus": "straight on", "neben": "next to", "läuft los": "runs off (loslaufen)", "Kursraum": "classroom", "zu spät": "late, too late", "Setzen Sie sich": "sit down", "stellen sich vor": "introduce themselves (sich vorstellen)", "Ärztin": "doctor (f.)", "pünktlich": "on time" },
  quiz: [
    { q: "Woher kommt Priya?", o: ["aus Indien", "aus Brasilien", "aus der Ukraine", "aus Leipzig"] },
    { q: "Wann beginnt der Kurs?", o: ["um neun Uhr", "um Viertel vor neun", "um halb elf", "um fünf nach neun"] },
    { q: "Die Sprachschule ist neben der Post.", o: ["Richtig", "Falsch"], a: 0, keep: true },
    { q: "Wie heißt die Lehrerin?", o: ["Frau Weber", "Frau Sharma", "Olena", "Frau Lingua"] },
    { q: "Was ist Marco von Beruf?", o: ["Koch", "Arzt", "Ingenieur", "Lehrer"] },
    { q: "Olena ist Ingenieurin.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Was machen die drei in der Pause?", o: ["Sie gehen ins Café.", "Sie gehen nach Hause.", "Sie lernen Wörter.", "Sie gehen zur Post."] }
  ]
},
{
  id: "geschenk", level: "A1", icon: "🎁", title: "Ein Geschenk für Oma",
  summary: "Oma Hilde hat Geburtstag. Jonas und Emma suchen ein Geschenk – aber sie haben nur 20 Euro.",
  pages: [
    { scene: { bg: "indoor", caption: "Was schenken wir Oma?", items: [["👦", 34, 54, 3, "bob"], ["👧", 58, 54, 2.8], ["📅", 74, 30, 2.2], ["💶", 46, 30, 2, "sway"]] },
      text: "Jonas ist zwölf, seine Schwester Emma ist neun. Am Samstag hat Oma Hilde Geburtstag. Sie wird 75 Jahre alt. „Was schenken wir Oma?“, fragt Emma. Jonas zählt das Geld. „Wir haben zusammen zwanzig Euro.“",
      en: "Jonas is twelve, his sister Emma is nine. On Saturday it's Grandma Hilde's birthday. She is turning 75. \"What shall we give Grandma?\" asks Emma. Jonas counts the money. \"Together we have twenty euros.\"", voice: "K" },
    { scene: { bg: "city", caption: "Im Kaufhaus", items: [["🏬", 50, 30, 6], ["🧣", 30, 56, 2.4], ["👦", 62, 54, 2.8], ["👧", 72, 58, 2.6], ["🏷️", 38, 40, 1.8, "sway"]] },
      text: "Die Kinder gehen ins Kaufhaus. Emma findet einen Schal. Er ist rot und sehr schön. Aber er kostet fünfunddreißig Euro. „Das ist zu teuer“, sagt Jonas. Dann sehen sie eine Tasse mit Blumen. Sie kostet acht Euro. „Hm, nicht so schön“, sagt Emma.",
      en: "The children go to the department store. Emma finds a scarf. It is red and very nice. But it costs thirty-five euros. \"That's too expensive,\" says Jonas. Then they see a cup with flowers. It costs eight euros. \"Hm, not so nice,\" says Emma." },
    { scene: { bg: "day", caption: "Emma hat eine Idee.", items: [["👧", 44, 56, 2.8, "bob"], ["💡", 46, 30, 2.2, "flip"], ["👦", 66, 54, 2.8], ["🌸", 22, 64, 2], ["🌼", 30, 68, 1.8]] },
      text: "Vor dem Kaufhaus ist ein Blumenladen. Emma hat eine Idee: „Oma liebt Blumen und Kuchen. Wir kaufen Blumen und backen einen Kuchen!“ Jonas findet die Idee super. Die Blumen kosten zwölf Euro. Für acht Euro kaufen sie Mehl, Eier, Zucker und Äpfel.",
      en: "In front of the department store there is a flower shop. Emma has an idea: \"Grandma loves flowers and cake. Let's buy flowers and bake a cake!\" Jonas thinks the idea is great. The flowers cost twelve euros. For eight euros they buy flour, eggs, sugar and apples.", voice: "K" },
    { scene: { bg: "indoor", caption: "In der Küche", items: [["🥧", 50, 58, 3, "bob"], ["🥚", 34, 64, 1.8], ["🍎", 64, 64, 2], ["👦", 24, 50, 2.8], ["👧", 76, 52, 2.6], ["💨", 50, 34, 2, "fade"]] },
      text: "Am Freitag backen die Kinder einen Apfelkuchen. Papa hilft ein bisschen. Die Küche ist sehr schmutzig, aber der Kuchen ist fertig. Er riecht gut. Emma schreibt eine Karte: „Liebe Oma, alles Gute zum Geburtstag!“",
      en: "On Friday the children bake an apple cake. Dad helps a little. The kitchen is very dirty, but the cake is ready. It smells good. Emma writes a card: \"Dear Grandma, happy birthday!\"" },
    { scene: { bg: "evening", caption: "Alles Gute, Oma!", items: [["👵", 50, 48, 3.4, "bob"], ["💐", 34, 54, 2.4], ["🥧", 64, 60, 2.4], ["👦", 20, 52, 2.8], ["👧", 80, 54, 2.6], ["❤️", 50, 24, 2, "fade"]] },
      text: "Am Samstag besuchen Jonas und Emma Oma Hilde. Sie singen „Zum Geburtstag viel Glück“. Oma bekommt die Blumen und den Kuchen. Sie ist sehr glücklich. „Ein Kuchen von euch – das ist mein schönstes Geschenk!“",
      en: "On Saturday Jonas and Emma visit Grandma Hilde. They sing \"Happy birthday to you\". Grandma gets the flowers and the cake. She is very happy. \"A cake from you – that's my nicest present!\"" }
  ],
  glossary: { "schenken": "to give as a present", "wird … alt": "is turning … (werden)", "zählt": "counts (zählen)", "Kaufhaus": "department store", "Schal": "scarf", "Tasse": "cup", "Blumenladen": "flower shop", "backen": "to bake", "Mehl": "flour", "fertig": "ready, finished", "riecht": "smells (riechen)", "Alles Gute": "all the best" },
  quiz: [
    { q: "Wie alt wird Oma Hilde?", o: ["75 Jahre", "57 Jahre", "70 Jahre", "85 Jahre"] },
    { q: "Wie viel Geld haben die Kinder?", o: ["20 Euro", "35 Euro", "12 Euro", "8 Euro"] },
    { q: "Der Schal ist zu teuer.", o: ["Richtig", "Falsch"], a: 0, keep: true },
    { q: "Was kostet die Tasse?", o: ["8 Euro", "12 Euro", "20 Euro", "35 Euro"] },
    { q: "Wer hat die Idee mit dem Kuchen?", o: ["Emma", "Jonas", "Papa", "Oma"] },
    { q: "Die Kinder backen den Kuchen am Samstag.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Was bekommt Oma?", o: ["Blumen und einen Apfelkuchen", "einen Schal und eine Tasse", "eine Tasse und Blumen", "nur eine Karte"] }
  ]
},

/* ============================ A2 ============================ */
{
  id: "wg", level: "A2", icon: "🔑", title: "Ein Zimmer in der WG",
  summary: "Arjun studiert in Köln und sucht seit Wochen ein Zimmer. Heute hat er eine Besichtigung.",
  pages: [
    { scene: { bg: "indoor", caption: "Die Suche im Internet", items: [["👨🏽", 36, 52, 3.2], ["💻", 54, 58, 2.6], ["😩", 38, 28, 2, "fade"], ["📱", 66, 50, 2, "sway"]] },
      text: "Arjun studiert seit Oktober Informatik in Köln. Er wohnt noch bei einem Freund auf dem Sofa, weil er kein Zimmer gefunden hat. In den letzten drei Wochen hat er über dreißig E-Mails geschrieben. Die meisten Vermieter haben nicht geantwortet. Aber gestern hat eine WG angerufen.",
      en: "Arjun has been studying computer science in Cologne since October. He is still sleeping on a friend's sofa because he hasn't found a room. In the last three weeks he has written over thirty emails. Most landlords haven't replied. But yesterday a shared flat called." },
    { scene: { bg: "city", caption: "Vor dem Haus", items: [["🏠", 50, 30, 6], ["👨🏽", 34, 56, 3, "bob"], ["🔔", 56, 44, 1.8, "sway"], ["🚲", 74, 64, 2.6]] },
      text: "Die Wohnung liegt im Stadtteil Ehrenfeld, im dritten Stock. Arjun klingelt pünktlich um sechs Uhr. Eine junge Frau öffnet die Tür. „Hallo, ich bin Lisa. Komm rein! Die anderen sind in der Küche.“ In der WG wohnen schon drei Leute: Lisa, Ben und Mehmet.",
      en: "The flat is in the Ehrenfeld district, on the third floor. Arjun rings the bell at six o'clock on the dot. A young woman opens the door. \"Hi, I'm Lisa. Come in! The others are in the kitchen.\" Three people already live in the shared flat: Lisa, Ben and Mehmet." },
    { scene: { bg: "indoor", caption: "Das Zimmer", items: [["🛏️", 30, 58, 3.4], ["🪟", 62, 30, 3.4], ["📏", 70, 60, 2], ["👨🏽", 48, 52, 3], ["☀️", 64, 18, 2, "sway"]] },
      text: "Lisa zeigt ihm das Zimmer. Es hat vierzehn Quadratmeter und ein großes Fenster. Ein Bett und ein Schrank sind schon da. „Die Miete ist 450 Euro warm“, sagt Lisa. „Das Internet bezahlen wir zusammen.“ Arjun findet das Zimmer hell und ruhig. Es gefällt ihm sehr.",
      en: "Lisa shows him the room. It is fourteen square metres and has a big window. A bed and a wardrobe are already there. \"The rent is 450 euros including heating,\" says Lisa. \"We pay for the internet together.\" Arjun finds the room bright and quiet. He likes it very much." },
    { scene: { bg: "indoor", caption: "Fragen in der Küche", items: [["🍲", 50, 60, 2.4], ["👨🏽", 26, 50, 3], ["👩", 44, 50, 3], ["👨", 62, 50, 3], ["🧔", 80, 50, 3], ["❓", 52, 24, 2, "bob"]] },
      text: "In der Küche stellen die drei viele Fragen. „Kochst du gern?“, fragt Mehmet. „Ja, ich koche oft indisch“, antwortet Arjun. „Und was machst du in deiner Freizeit?“, fragt Ben. „Ich spiele Cricket. Aber das kennt in Köln fast niemand!“ Alle lachen. Dann erklärt Lisa den Putzplan: Jede Woche putzt eine andere Person das Bad.",
      en: "In the kitchen the three ask lots of questions. \"Do you like cooking?\" asks Mehmet. \"Yes, I often cook Indian food,\" answers Arjun. \"And what do you do in your free time?\" asks Ben. \"I play cricket. But hardly anyone in Cologne knows it!\" Everyone laughs. Then Lisa explains the cleaning rota: every week a different person cleans the bathroom.", voice: "M" },
    { scene: { bg: "evening", caption: "Die gute Nachricht", items: [["👨🏽", 44, 50, 3.2, "bob"], ["📱", 58, 40, 2.2, "sway"], ["🎉", 30, 26, 2.4, "fade"], ["🔑", 66, 60, 2]] },
      text: "Am Abend hat Arjun eine Nachricht bekommen: „Hallo Arjun, wir haben uns für dich entschieden! Du kannst am ersten November einziehen. Aber du musst einmal für uns indisch kochen. Liebe Grüße, Lisa.“ Arjun hat sofort zugesagt – und schon das Rezept für sein Curry gesucht.",
      en: "In the evening Arjun received a message: \"Hi Arjun, we've decided on you! You can move in on the first of November. But you have to cook Indian food for us once. Best wishes, Lisa.\" Arjun accepted straight away – and already looked up the recipe for his curry." }
  ],
  glossary: { "WG (Wohngemeinschaft)": "shared flat", "Vermieter": "landlords", "Stadtteil": "district", "klingelt": "rings the bell", "pünktlich": "on time", "Quadratmeter": "square metres", "warm (Miete)": "including heating and service charges", "gefällt ihm": "he likes it", "Putzplan": "cleaning rota", "sich entschieden": "decided (sich entscheiden)", "einziehen": "to move in", "zugesagt": "accepted (zusagen)" },
  quiz: [
    { q: "Was studiert Arjun?", o: ["Informatik", "Medizin", "Deutsch", "Kochen"] },
    { q: "Warum schläft Arjun bei einem Freund?", o: ["Weil er noch kein Zimmer gefunden hat.", "Weil seine Wohnung zu teuer ist.", "Weil er nicht allein wohnen möchte.", "Weil er bald nach Indien fährt."] },
    { q: "Arjun hat über dreißig E-Mails geschrieben.", o: ["Richtig", "Falsch"], a: 0, keep: true },
    { q: "Wie viele Leute wohnen schon in der WG?", o: ["drei", "zwei", "vier", "fünf"] },
    { q: "Was kostet das Zimmer?", o: ["450 Euro warm", "450 Euro kalt, ohne Heizung", "300 Euro", "14 Euro pro Quadratmeter"] },
    { q: "Im Zimmer gibt es noch keine Möbel.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Was ist Arjuns Hobby?", o: ["Cricket", "Fußball", "Kochen", "Putzen"] },
    { q: "Was muss Arjun einmal für die WG machen?", o: ["indisch kochen", "das Bad putzen", "das Internet bezahlen", "Cricket spielen"] }
  ]
},
{
  id: "katze", level: "A2", icon: "🐈", title: "Wo ist Minka?",
  summary: "Frau Bauer ist im Krankenhaus, und Tim passt auf ihre Katze auf. Dann ist die Katze weg.",
  pages: [
    { scene: { bg: "indoor", caption: "Eine Bitte", items: [["👵", 30, 50, 3.2], ["👦🏻", 58, 52, 3], ["🐈", 44, 64, 2.4, "bob"], ["🔑", 70, 40, 1.8, "sway"]] },
      text: "Tim ist sechzehn und wohnt im zweiten Stock. Seine Nachbarin, Frau Bauer, muss für eine Woche ins Krankenhaus. Sie hat Tim gefragt, ob er auf ihre Katze Minka aufpassen kann. Tim hat sofort ja gesagt, weil er Tiere liebt. Frau Bauer hat ihm den Schlüssel gegeben und alles erklärt.",
      en: "Tim is sixteen and lives on the second floor. His neighbour, Mrs Bauer, has to go into hospital for a week. She asked Tim if he could look after her cat Minka. Tim said yes straight away because he loves animals. Mrs Bauer gave him the key and explained everything." },
    { scene: { bg: "indoor", caption: "Das offene Fenster", items: [["🪟", 50, 30, 4.4, "sway"], ["🍽️", 30, 64, 2], ["👦🏻", 64, 52, 3], ["😱", 66, 28, 2, "fade"]] },
      text: "Die ersten drei Tage ist alles gut gegangen. Tim hat Minka jeden Morgen und jeden Abend Futter gegeben. Aber am Donnerstag hat er einen Fehler gemacht: Er hat das Küchenfenster offen gelassen. Als er am Abend gekommen ist, war Minka weg.",
      en: "The first three days everything went well. Tim fed Minka every morning and every evening. But on Thursday he made a mistake: he left the kitchen window open. When he came in the evening, Minka was gone." },
    { scene: { bg: "night", caption: "Die Suche", items: [["🔦", 40, 44, 2.4, "sway"], ["👦🏻", 30, 54, 3], ["👨‍👩‍👧", 64, 54, 3.4], ["🌙", 82, 14, 2.4], ["🌳", 14, 44, 4]] },
      text: "Tim hat überall gesucht: im Hof, im Keller und im Park. Dann hat er bei allen Nachbarn geklingelt. Die Familie Okafor aus dem Erdgeschoss hat sofort geholfen. Zusammen haben sie Zettel geschrieben: „Katze vermisst! Grau, weiße Pfoten, heißt Minka.“ Die Zettel haben sie an alle Bäume in der Straße gehängt.",
      en: "Tim searched everywhere: in the courtyard, in the basement and in the park. Then he rang all the neighbours' bells. The Okafor family from the ground floor helped immediately. Together they wrote notes: \"Cat missing! Grey, white paws, called Minka.\" They hung the notes on all the trees in the street." },
    { scene: { bg: "day", caption: "Ein Anruf", items: [["📱", 46, 40, 2.4, "sway"], ["👦🏻", 32, 52, 3], ["🏪", 70, 34, 4.4], ["🐈", 72, 62, 2.2, "bob"]] },
      text: "Am Samstagmorgen hat Tims Handy geklingelt. „Hallo, hier ist Herr Schulz von der Bäckerei an der Ecke. Ich glaube, ich habe Ihre Katze gefunden. Sie sitzt seit einer Stunde vor meiner Tür und möchte unbedingt ein Croissant!“ Tim ist sofort losgelaufen.",
      en: "On Saturday morning Tim's phone rang. \"Hello, this is Mr Schulz from the bakery on the corner. I think I've found your cat. She has been sitting in front of my door for an hour and really wants a croissant!\" Tim ran off immediately.", voice: "M" },
    { scene: { bg: "indoor", caption: "Alles ist wieder gut.", items: [["👵", 60, 50, 3.2, "bob"], ["🐈", 46, 60, 2.4], ["👦🏻", 30, 52, 3], ["🍰", 72, 62, 2], ["❤️", 46, 30, 1.8, "fade"]] },
      text: "Es war wirklich Minka. Seitdem hat Tim das Fenster immer zugemacht. Als Frau Bauer aus dem Krankenhaus gekommen ist, hat er ihr alles erzählt. Er hatte Angst, dass sie böse ist. Aber Frau Bauer hat nur gelacht: „Minka liebt die Bäckerei. Sie war schon oft dort!“ Dann hat sie Tim und die Okafors zu Kaffee und Kuchen eingeladen.",
      en: "It really was Minka. Since then Tim has always closed the window. When Mrs Bauer came home from hospital, he told her everything. He was afraid that she would be angry. But Mrs Bauer just laughed: \"Minka loves the bakery. She's been there many times!\" Then she invited Tim and the Okafors for coffee and cake." }
  ],
  glossary: { "aufpassen auf": "to look after", "Futter": "(animal) food", "Fehler": "mistake", "offen gelassen": "left open (offen lassen)", "weg": "gone", "Hof": "courtyard", "Zettel": "note, piece of paper", "vermisst": "missing", "Pfoten": "paws", "unbedingt": "absolutely, really", "seitdem": "since then", "böse": "angry", "eingeladen": "invited (einladen)" },
  quiz: [
    { q: "Warum braucht Frau Bauer Hilfe?", o: ["Sie muss ins Krankenhaus.", "Sie fährt in Urlaub.", "Sie zieht um.", "Sie arbeitet in der Bäckerei."] },
    { q: "Warum hat Tim ja gesagt?", o: ["Weil er Tiere liebt.", "Weil er Geld bekommt.", "Weil er keine Zeit hat.", "Weil seine Mutter es möchte."] },
    { q: "Am Donnerstag war die Küchentür offen.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Wer hat Tim bei der Suche geholfen?", o: ["die Familie Okafor", "Frau Bauer", "Herr Schulz", "niemand"] },
    { q: "Wo war Minka?", o: ["vor der Bäckerei", "im Keller", "im Park", "im Krankenhaus"] },
    { q: "Frau Bauer war sehr böse.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Was hat Frau Bauer am Ende gemacht?", o: ["Sie hat alle zu Kaffee und Kuchen eingeladen.", "Sie hat eine neue Katze gekauft.", "Sie hat das Fenster repariert.", "Sie hat Tim den Schlüssel weggenommen."] }
  ]
}
);
