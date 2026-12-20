/* =========================================================
   Illustrated stories A1–B2
   { id, level, icon, title, summary,
     pages: [{ scene:{bg, items:[[emoji,x%,y%,sizeRem,cls]], caption}, text, en, voice? }],
     glossary: { word: meaning }, quiz: [ mcq items ] }
   - Sentences that start with „ or – are read with a second voice (p.voice, default F).
   - Avoid abbreviations with dots (z. B.) and decimal numbers in text: the reader splits at dots.
   - Richtig/Falsch: { q, o:['Richtig','Falsch'], a:0|1, keep:true }
   ========================================================= */
window.STORIES = [
/* ============================ A1 ============================ */
{
  id: "nachbar", level: "A1", icon: "🏠", title: "Der neue Nachbar",
  summary: "Lena zieht nach Berlin. Am ersten Tag braucht sie Hilfe – und findet einen Freund.",
  pages: [
    { scene: { bg: "city", caption: "Lena kommt in Berlin an.", items: [["🏢", 12, 30, 5], ["🏢", 70, 25, 6], ["👩", 42, 52, 3.4, "bob"], ["🧳", 52, 62, 2.2], ["📦", 30, 64, 2.2], ["🚕", 78, 66, 2.6, "drive"]] },
      text: "Das ist Lena. Lena ist 24 Jahre alt und kommt aus Hamburg. Heute zieht sie nach Berlin. Sie hat eine kleine Wohnung in der Lindenstraße. Die Wohnung ist im dritten Stock. Es gibt leider keinen Aufzug.",
      en: "This is Lena. Lena is 24 years old and comes from Hamburg. Today she is moving to Berlin. She has a small flat on Lindenstraße. The flat is on the third floor. Unfortunately there is no lift." },
    { scene: { bg: "indoor", caption: "Viele Kartons und ein großer Schrank.", items: [["📦", 15, 60, 3], ["📦", 25, 50, 2.6], ["📦", 22, 66, 2.6], ["🗄️", 60, 45, 4.4], ["👩", 42, 52, 3.2, "sway"], ["😓", 46, 30, 1.8, "fade"]] },
      text: "Lena hat viele Kartons. Sie trägt alles allein nach oben. Dann kommt der Schrank. Der Schrank ist sehr groß und sehr schwer. „Oh nein“, sagt Lena. „Das schaffe ich nicht allein.“",
      en: "Lena has a lot of boxes. She carries everything upstairs alone. Then comes the wardrobe. The wardrobe is very big and very heavy. \"Oh no,\" says Lena. \"I can't manage that alone.\"" },
    { scene: { bg: "indoor", caption: "Herr Yilmaz von nebenan", items: [["🚪", 18, 40, 4.6], ["👩", 42, 52, 3.2], ["👨‍🦳", 64, 50, 3.4, "bob"], ["👋", 74, 36, 1.8, "sway"]] },
      text: "Da öffnet sich eine Tür. Ein Mann kommt heraus. Er ist ungefähr 60 Jahre alt. „Guten Tag! Ich bin Ahmet Yilmaz. Ich wohne hier nebenan. Brauchen Sie Hilfe?“ – „Ja, gern! Ich heiße Lena. Der Schrank ist so schwer!“",
      en: "Then a door opens. A man comes out. He is about 60 years old. \"Good afternoon! I'm Ahmet Yilmaz. I live next door. Do you need help?\" – \"Yes, please! My name is Lena. The wardrobe is so heavy!\"", voice: "M" },
    { scene: { bg: "indoor", caption: "Zusammen geht es leichter.", items: [["🗄️", 48, 42, 4.4, "bob"], ["👩", 30, 52, 3.2], ["👨‍🦳", 66, 52, 3.2], ["💪", 50, 22, 2]] },
      text: "Herr Yilmaz und Lena tragen den Schrank zusammen. Sie gehen langsam die Treppe hoch. Nach zehn Minuten steht der Schrank im Schlafzimmer. Lena ist sehr froh. „Vielen Dank, Herr Yilmaz! Möchten Sie einen Kaffee?“",
      en: "Mr Yilmaz and Lena carry the wardrobe together. They slowly go up the stairs. After ten minutes the wardrobe is in the bedroom. Lena is very happy. \"Thank you very much, Mr Yilmaz! Would you like a coffee?\"" },
    { scene: { bg: "evening", caption: "Kaffee und Kuchen auf dem Balkon", items: [["☕", 38, 56, 2.2], ["☕", 56, 56, 2.2], ["🍰", 47, 60, 2.2], ["👩", 28, 48, 3.2], ["👨‍🦳", 68, 48, 3.2], ["🌇", 80, 18, 3]] },
      text: "„Sehr gern!“, sagt Herr Yilmaz. „Aber ich habe eine bessere Idee. Meine Frau hat heute Kuchen gebacken. Kommen Sie doch zu uns!“ Am Abend sitzen Lena, Herr Yilmaz und seine Frau Elif auf dem Balkon. Sie trinken Kaffee und essen Kuchen. Lena denkt: Berlin ist schön.",
      en: "\"With pleasure!\" says Mr Yilmaz. \"But I have a better idea. My wife baked a cake today. Come over to us!\" In the evening Lena, Mr Yilmaz and his wife Elif sit on the balcony. They drink coffee and eat cake. Lena thinks: Berlin is lovely.", voice: "M" }
  ],
  glossary: { "zieht": "moves (umziehen/ziehen)", "Stock": "floor, storey", "Aufzug": "lift, elevator", "Kartons": "cardboard boxes", "trägt": "carries (tragen)", "schwer": "heavy", "schaffe": "manage (schaffen)", "nebenan": "next door", "ungefähr": "about, approximately", "Treppe": "staircase", "froh": "glad, happy", "gebacken": "baked (backen)" },
  quiz: [
    { q: "Woher kommt Lena?", o: ["aus Hamburg", "aus Berlin", "aus der Türkei", "aus München"] },
    { q: "Wo ist Lenas Wohnung?", o: ["im dritten Stock", "im Erdgeschoss", "im ersten Stock", "im zehnten Stock"] },
    { q: "Das Haus hat einen Aufzug.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Was ist das Problem?", o: ["Der Schrank ist zu schwer.", "Die Wohnung ist zu teuer.", "Lena hat keinen Schlüssel.", "Der Kuchen ist nicht gut."] },
    { q: "Herr Yilmaz wohnt neben Lena.", o: ["Richtig", "Falsch"], a: 0, keep: true },
    { q: "Wie lange tragen sie den Schrank?", o: ["zehn Minuten", "eine Stunde", "zwei Minuten", "den ganzen Tag"] },
    { q: "Was machen sie am Abend?", o: ["Sie trinken Kaffee und essen Kuchen.", "Sie gehen ins Kino.", "Sie kochen zusammen.", "Sie tragen Kartons."] },
    { q: "Wer hat den Kuchen gebacken?", o: ["Elif, die Frau von Herrn Yilmaz", "Lena", "Herr Yilmaz", "die Bäckerei"] }
  ]
},
{
  id: "markt", level: "A1", icon: "🍎", title: "Samstag auf dem Markt",
  summary: "Tom und seine Tochter Mia kaufen ein. Aber wo ist Toms Geldbeutel?",
  pages: [
    { scene: { bg: "day", caption: "Samstagmorgen in der Küche", items: [["👨", 30, 50, 3.4], ["👧", 55, 56, 2.8, "bob"], ["📝", 72, 40, 2.2], ["☀️", 85, 12, 3, "sway"]] },
      text: "Es ist Samstag. Tom und seine Tochter Mia frühstücken in der Küche. Mia ist acht Jahre alt. „Papa, gehen wir heute auf den Markt?“, fragt Mia. „Ja, gern“, sagt Tom. „Wir brauchen Obst, Gemüse und Käse.“ Mia schreibt einen Einkaufszettel.",
      en: "It is Saturday. Tom and his daughter Mia are having breakfast in the kitchen. Mia is eight years old. \"Dad, shall we go to the market today?\" asks Mia. \"Yes, gladly,\" says Tom. \"We need fruit, vegetables and cheese.\" Mia writes a shopping list.", voice: "K" },
    { scene: { bg: "day", caption: "Am Obststand", items: [["⛺", 50, 28, 6], ["🍎", 36, 60, 2], ["🍌", 46, 62, 2], ["🍓", 56, 60, 2], ["👩‍🌾", 70, 50, 3.2], ["👨", 18, 50, 3.2], ["👧", 26, 58, 2.6]] },
      text: "Auf dem Markt gibt es viele Stände. Am Obststand fragt Tom: „Was kosten die Äpfel?“ – „Ein Kilo kostet zwei Euro fünfzig“, sagt die Verkäuferin. „Dann nehme ich zwei Kilo. Und eine Schale Erdbeeren, bitte.“ – „Das macht zusammen acht Euro.“",
      en: "There are many stalls at the market. At the fruit stall Tom asks: \"How much are the apples?\" – \"One kilo costs two euros fifty,\" says the saleswoman. \"Then I'll take two kilos. And a punnet of strawberries, please.\" – \"That's eight euros altogether.\"" },
    { scene: { bg: "day", caption: "Wo ist der Geldbeutel?", items: [["👨", 40, 48, 3.4, "sway"], ["❓", 50, 22, 2.4, "bob"], ["👜", 60, 62, 2], ["👩‍🌾", 76, 50, 3]] },
      text: "Tom sucht seinen Geldbeutel. Er sucht in der Jacke. Er sucht in der Tasche. Nichts! „Oh nein, mein Geldbeutel ist weg!“ Die Verkäuferin lächelt. „Kein Problem. Sie können auch mit Karte zahlen.“ Aber die Karte ist auch im Geldbeutel.",
      en: "Tom looks for his wallet. He looks in his jacket. He looks in the bag. Nothing! \"Oh no, my wallet is gone!\" The saleswoman smiles. \"No problem. You can pay by card as well.\" But the card is in the wallet too." },
    { scene: { bg: "day", caption: "Mia hat eine Idee.", items: [["👧", 40, 56, 2.8, "bob"], ["🐷", 52, 62, 2.2], ["💶", 60, 40, 2, "fade"], ["👨", 22, 48, 3.2], ["💡", 42, 30, 2, "flip"]] },
      text: "„Papa, warte!“, ruft Mia. Sie öffnet ihren Rucksack. Darin ist ihr Sparschwein. „Ich habe zehn Euro. Ich bezahle!“ Tom lacht. „Danke, Mia! Du bekommst das Geld heute noch zurück.“",
      en: "\"Dad, wait!\" shouts Mia. She opens her backpack. Inside is her piggy bank. \"I have ten euros. I'll pay!\" Tom laughs. \"Thank you, Mia! You'll get the money back today.\"", voice: "K" },
    { scene: { bg: "indoor", caption: "Wieder zu Hause", items: [["🛋️", 50, 58, 4.4], ["👛", 56, 48, 2, "bob"], ["👨", 24, 50, 3.2], ["👧", 76, 56, 2.6], ["🍓", 40, 70, 2]] },
      text: "Zu Hause findet Tom seinen Geldbeutel. Er liegt auf dem Sofa. Tom gibt Mia zehn Euro und noch zwei Euro extra. „Für meine Heldin“, sagt er. Dann essen sie zusammen die Erdbeeren.",
      en: "At home Tom finds his wallet. It is lying on the sofa. Tom gives Mia ten euros and two euros extra. \"For my heroine,\" he says. Then they eat the strawberries together." }
  ],
  glossary: { "Einkaufszettel": "shopping list", "Stände": "stalls (der Stand)", "Verkäuferin": "saleswoman", "Schale": "bowl, punnet", "Erdbeeren": "strawberries", "Geldbeutel": "wallet", "weg": "gone", "lächelt": "smiles (lächeln)", "Sparschwein": "piggy bank", "Rucksack": "backpack", "Heldin": "heroine" },
  quiz: [
    { q: "Wie alt ist Mia?", o: ["acht Jahre", "zehn Jahre", "sechs Jahre", "zwölf Jahre"] },
    { q: "Was kostet ein Kilo Äpfel?", o: ["2,50 €", "8 €", "10 €", "5,20 €"] },
    { q: "Tom kauft drei Kilo Äpfel.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Was kostet alles zusammen?", o: ["8 Euro", "10 Euro", "12 Euro", "2,50 Euro"] },
    { q: "Warum kann Tom nicht mit Karte zahlen?", o: ["Die Karte ist im Geldbeutel.", "Der Markt nimmt keine Karten.", "Die Karte ist kaputt.", "Mia hat die Karte."] },
    { q: "Wer bezahlt auf dem Markt?", o: ["Mia", "Tom", "die Verkäuferin", "niemand"] },
    { q: "Wo ist der Geldbeutel?", o: ["auf dem Sofa", "in der Jacke", "auf dem Markt", "im Rucksack"] },
    { q: "Mia bekommt am Ende zwölf Euro.", o: ["Richtig", "Falsch"], a: 0, keep: true }
  ]
},

/* ============================ A2 ============================ */
{
  id: "zug", level: "A2", icon: "🚆", title: "Der verspätete Zug",
  summary: "Sara hat ein Vorstellungsgespräch in Hamburg. Dann hat ihr Zug Verspätung …",
  pages: [
    { scene: { bg: "station", caption: "Hauptbahnhof Köln, 7 Uhr morgens", items: [["🚉", 50, 22, 5], ["👩‍💼", 40, 52, 3.2, "bob"], ["🕖", 76, 18, 2.6], ["🧳", 50, 62, 2]] },
      text: "Sara ist sehr nervös. Heute hat sie ein Vorstellungsgespräch in Hamburg. Sie möchte bei einer großen Reederei arbeiten. Das Gespräch beginnt um 12 Uhr. Ihr Zug fährt um sieben Uhr in Köln ab und kommt um elf Uhr in Hamburg an. Das ist genug Zeit, hat sie gedacht.",
      en: "Sara is very nervous. Today she has a job interview in Hamburg. She would like to work for a big shipping company. The interview starts at 12 o'clock. Her train leaves Cologne at seven and arrives in Hamburg at eleven. That's enough time, she thought." },
    { scene: { bg: "station", caption: "Eine Durchsage", items: [["📢", 70, 18, 2.6, "sway"], ["🚆", 30, 50, 4.2], ["👩‍💼", 60, 54, 3, "sway"], ["😟", 66, 34, 1.8, "fade"]] },
      text: "Dann hört sie eine Durchsage. „Achtung bitte! Der ICE nach Hamburg hat wegen einer Störung etwa 40 Minuten Verspätung. Wir bitten um Entschuldigung.“ Sara schaut auf ihr Handy. Wenn der Zug 40 Minuten später kommt, wird es sehr knapp.",
      en: "Then she hears an announcement. \"Attention please! The ICE to Hamburg is delayed by about 40 minutes due to a fault. We apologise.\" Sara looks at her phone. If the train arrives 40 minutes later, it will be very tight." },
    { scene: { bg: "station", caption: "Ein freundlicher Mann am Gleis", items: [["👩‍💼", 34, 52, 3], ["👴", 60, 50, 3.2], ["📱", 46, 38, 1.8, "bob"], ["🗺️", 72, 32, 2]] },
      text: "Neben ihr steht ein älterer Mann. Er hat das Problem bemerkt. „Sie müssen nach Hamburg? Nehmen Sie doch den Regionalzug nach Münster. Dort können Sie in den IC nach Hamburg umsteigen. Ich mache das oft.“ Sara prüft die Verbindung in der App. Der Mann hat recht! Sie kommt um halb zwölf an.",
      en: "Next to her stands an older man. He has noticed the problem. \"You need to get to Hamburg? Why don't you take the regional train to Münster. There you can change to the IC to Hamburg. I do that often.\" Sara checks the connection in the app. The man is right! She arrives at half past eleven.", voice: "M" },
    { scene: { bg: "city", caption: "Hamburg, 11:58", items: [["⚓", 18, 26, 3], ["🏢", 70, 24, 5.4], ["👩‍💼", 46, 52, 3.2, "drive"], ["⏱️", 80, 60, 2.2, "bob"]] },
      text: "In Hamburg läuft Sara schnell vom Bahnhof zur Firma. Um zwei Minuten vor zwölf steht sie an der Rezeption. Sie ist außer Atem, aber pünktlich. Eine Frau begrüßt sie. „Frau Lopez? Herzlich willkommen. Herr Brandt wartet schon auf Sie.“",
      en: "In Hamburg Sara runs quickly from the station to the company. At two minutes to twelve she is at reception. She is out of breath but on time. A woman greets her. \"Ms Lopez? Welcome. Mr Brandt is already waiting for you.\"" },
    { scene: { bg: "office", caption: "Eine Überraschung", items: [["👩‍💼", 30, 52, 3.2], ["👴", 64, 50, 3.4, "bob"], ["😲", 36, 32, 1.8, "fade"], ["🤝", 48, 46, 2]] },
      text: "Sara geht in das Büro und erschrickt. Hinter dem Schreibtisch sitzt der Mann vom Bahnhof! „Ah, wir kennen uns ja schon“, sagt Herr Brandt und lacht. „Sie haben schnell eine Lösung gefunden. Das gefällt mir. Flexibilität ist in unserem Job sehr wichtig.“ Eine Woche später bekommt Sara die Stelle.",
      en: "Sara goes into the office and gets a shock. Behind the desk sits the man from the station! \"Ah, we already know each other,\" says Mr Brandt and laughs. \"You found a solution quickly. I like that. Flexibility is very important in our job.\" A week later Sara gets the job.", voice: "M" }
  ],
  glossary: { "Vorstellungsgespräch": "job interview", "Reederei": "shipping company", "Durchsage": "announcement", "Störung": "fault, disruption", "Verspätung": "delay", "knapp": "tight, close", "bemerkt": "noticed (bemerken)", "umsteigen": "to change trains", "Verbindung": "connection", "außer Atem": "out of breath", "pünktlich": "on time", "erschrickt": "gets a fright (erschrecken)", "Lösung": "solution", "Stelle": "job, position" },
  quiz: [
    { q: "Warum fährt Sara nach Hamburg?", o: ["Sie hat ein Vorstellungsgespräch.", "Sie besucht ihre Familie.", "Sie macht Urlaub.", "Sie zieht um."] },
    { q: "Um wie viel Uhr beginnt das Gespräch?", o: ["um 12 Uhr", "um 11 Uhr", "um 7 Uhr", "um halb zwölf"] },
    { q: "Wie viel Verspätung hat der ICE?", o: ["etwa 40 Minuten", "etwa 4 Minuten", "zwei Stunden", "eine halbe Stunde"] },
    { q: "Der Mann empfiehlt, mit dem Bus zu fahren.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Wo muss Sara umsteigen?", o: ["in Münster", "in Köln", "in Bremen", "in Hamburg"] },
    { q: "Sara kommt zu spät zum Gespräch.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Wer ist Herr Brandt?", o: ["der Mann vom Bahnhof", "der Zugbegleiter", "Saras Vater", "der Taxifahrer"] },
    { q: "Was gefällt Herrn Brandt?", o: ["Sara hat schnell eine Lösung gefunden.", "Sara ist pünktlich um elf gekommen.", "Sara spricht viele Sprachen.", "Sara kommt aus Köln."] }
  ]
},
{
  id: "berge", level: "A2", icon: "⛰️", title: "Gewitter in den Bergen",
  summary: "Drei Freunde wandern in den Alpen. Das Wetter ändert sich schnell – und die Nacht wird unvergesslich.",
  pages: [
    { scene: { bg: "nature", caption: "Start am Morgen", items: [["🏔️", 30, 18, 6], ["🏔️", 66, 14, 7], ["🧑", 30, 58, 2.8, "bob"], ["👩", 42, 60, 2.8, "bob"], ["👨", 54, 58, 2.8, "bob"], ["☀️", 86, 10, 3]] },
      text: "Im August sind Jonas, Emma und Luca in die Alpen gefahren. Sie wollten auf einen Berg wandern und in einer Hütte übernachten. Am Morgen war das Wetter wunderbar. Die Sonne hat geschienen und es war warm. „Perfekt!“, hat Emma gesagt. „Heute brauchen wir keine Regenjacken.“",
      en: "In August Jonas, Emma and Luca went to the Alps. They wanted to hike up a mountain and spend the night in a hut. In the morning the weather was wonderful. The sun was shining and it was warm. \"Perfect!\" Emma said. \"We won't need rain jackets today.\"" },
    { scene: { bg: "nature", caption: "Mittagspause am See", items: [["🏞️", 50, 30, 6], ["🥪", 40, 62, 2], ["🧑", 26, 56, 2.6], ["👩", 50, 56, 2.6], ["👨", 66, 56, 2.6], ["☁️", 80, 14, 3, "drive"]] },
      text: "Mittags haben sie an einem kleinen See gepicknickt. Luca hat auf die Wetter-App geschaut. „Hier steht, dass es ab drei Uhr Gewitter geben kann“, hat er gesagt. Jonas hat gelacht. „Ach, die App hat nie recht. Schau mal, der Himmel ist blau!“",
      en: "At midday they had a picnic at a small lake. Luca looked at the weather app. \"It says here there could be thunderstorms from three o'clock,\" he said. Jonas laughed. \"Oh, the app is never right. Look, the sky is blue!\"" },
    { scene: { bg: "night", caption: "Plötzlich wird es dunkel.", items: [["⛈️", 30, 14, 4, "sway"], ["⚡", 56, 22, 3, "fade"], ["🌧️", 76, 14, 3.4, "sway"], ["🧑", 30, 58, 2.6, "drive"], ["👩", 44, 60, 2.6, "drive"], ["👨", 58, 58, 2.6, "drive"]] },
      text: "Um halb vier ist der Himmel plötzlich ganz dunkel geworden. Es hat gedonnert und dann hat es stark geregnet. Die drei sind schnell weitergelaufen. Sie waren völlig nass, denn sie hatten keine Regenjacken dabei. Emma hatte ein bisschen Angst.",
      en: "At half past three the sky suddenly turned completely dark. There was thunder and then it rained heavily. The three of them walked on quickly. They were soaking wet because they didn't have rain jackets with them. Emma was a little scared." },
    { scene: { bg: "evening", caption: "Endlich in der Hütte", items: [["🛖", 50, 36, 6], ["🔥", 50, 64, 2.4, "bob"], ["👵", 74, 54, 3], ["🍲", 32, 66, 2]] },
      text: "Nach einer Stunde haben sie endlich die Hütte erreicht. Die Wirtin, Frau Huber, hat ihnen trockene Handtücher gegeben. „Setzt euch an den Ofen“, hat sie gesagt. „Ich mache euch eine heiße Suppe.“ Die Suppe war die beste Suppe ihres Lebens.",
      en: "After an hour they finally reached the hut. The landlady, Mrs Huber, gave them dry towels. \"Sit by the stove,\" she said. \"I'll make you a hot soup.\" The soup was the best soup of their lives." },
    { scene: { bg: "night", caption: "Sterne über den Bergen", items: [["⭐", 20, 12, 1.6, "fade"], ["⭐", 46, 8, 1.4, "fade"], ["✨", 70, 16, 1.8, "fade"], ["🌙", 86, 10, 2.6], ["🏔️", 50, 40, 6], ["🧑", 34, 66, 2.4], ["👩", 50, 68, 2.4], ["👨", 66, 66, 2.4]] },
      text: "Am Abend war das Gewitter vorbei. Die drei Freunde sind vor die Hütte gegangen. Über den Bergen waren tausend Sterne. „Weißt du was, Jonas?“, hat Luca gesagt. „Nächstes Mal schauen wir auf die App.“ Alle haben gelacht.",
      en: "In the evening the storm was over. The three friends went outside the hut. Above the mountains there were a thousand stars. \"You know what, Jonas?\" Luca said. \"Next time we'll check the app.\" Everyone laughed." }
  ],
  glossary: { "Hütte": "mountain hut", "übernachten": "to stay the night", "geschienen": "shone (scheinen)", "gepicknickt": "had a picnic", "Gewitter": "thunderstorm", "Himmel": "sky", "gedonnert": "thundered", "völlig": "completely", "erreicht": "reached (erreichen)", "Wirtin": "landlady, hostess", "trockene": "dry", "Handtücher": "towels", "Ofen": "stove, oven", "vorbei": "over, past", "Sterne": "stars" },
  quiz: [
    { q: "Wann waren die Freunde in den Alpen?", o: ["im August", "im Winter", "im April", "im Oktober"] },
    { q: "Wie war das Wetter am Morgen?", o: ["sonnig und warm", "kalt und windig", "regnerisch", "neblig"] },
    { q: "Wer hat auf die Wetter-App geschaut?", o: ["Luca", "Jonas", "Emma", "Frau Huber"] },
    { q: "Jonas hat der App geglaubt.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Warum waren die Freunde so nass?", o: ["Sie hatten keine Regenjacken dabei.", "Sie sind in den See gefallen.", "Die Hütte war kaputt.", "Sie haben im Regen geschwommen."] },
    { q: "Wie lange sind sie im Regen bis zur Hütte gelaufen?", o: ["eine Stunde", "zehn Minuten", "drei Stunden", "den ganzen Tag"] },
    { q: "Was hat Frau Huber gekocht?", o: ["eine heiße Suppe", "Kaffee", "Pizza", "Kuchen"] },
    { q: "Am Abend hat es immer noch geregnet.", o: ["Richtig", "Falsch"], a: 1, keep: true }
  ]
}
];
