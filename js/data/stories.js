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
},

/* ============================ B1 ============================ */
{
  id: "notizbuch", level: "B1", icon: "📓", title: "Das verlorene Notizbuch",
  summary: "Jonas findet in einem Café ein altes Notizbuch. Er beschließt, die Besitzerin zu suchen.",
  pages: [
    { scene: { bg: "cafe", caption: "Ein Regentag im Café Morgenrot", items: [["☕", 40, 58, 2.2], ["📓", 56, 60, 2.2, "bob"], ["🧑", 28, 50, 3.2], ["🌧️", 82, 14, 2.8, "sway"], ["🪟", 80, 36, 3.6]] },
      text: "Es regnete schon den ganzen Vormittag, als Jonas das Café Morgenrot betrat. Er setzte sich an seinen Lieblingsplatz am Fenster und bestellte einen Cappuccino. Da bemerkte er ein kleines, rotes Notizbuch, das jemand auf dem Stuhl neben ihm vergessen hatte. Auf dem Umschlag stand nur ein Name: Margarete W.",
      en: "It had been raining all morning when Jonas entered Café Morgenrot. He sat down at his favourite spot by the window and ordered a cappuccino. Then he noticed a small red notebook that someone had left on the chair next to him. On the cover there was only a name: Margarete W." },
    { scene: { bg: "cafe", caption: "Gedichte und Zeichnungen", items: [["📓", 46, 46, 4], ["✏️", 62, 40, 2, "sway"], ["🌻", 30, 30, 2, "fade"], ["🐦", 66, 20, 2, "flip"]] },
      text: "Jonas wusste, dass man fremde Notizbücher eigentlich nicht liest. Trotzdem öffnete er es, weil er hoffte, eine Adresse zu finden. Statt einer Adresse fand er wunderschöne Gedichte und kleine Zeichnungen von Vögeln und Blumen. Auf der letzten Seite stand: „Für meinen Enkel, wenn er achtzehn wird.“",
      en: "Jonas knew that you're not really supposed to read other people's notebooks. Nevertheless he opened it because he hoped to find an address. Instead of an address he found beautiful poems and small drawings of birds and flowers. On the last page it said: \"For my grandson, when he turns eighteen.\"" },
    { scene: { bg: "cafe", caption: "Die Kellnerin erinnert sich.", items: [["👩‍🍳", 64, 50, 3.2], ["🧑", 30, 50, 3.2], ["📓", 46, 60, 2], ["💭", 70, 26, 2.4, "fade"]] },
      text: "Jonas fragte die Kellnerin, ob sie wisse, wem das Notizbuch gehöre. Sie überlegte kurz. „Das muss die alte Dame mit dem grünen Hut sein. Sie kommt jeden Donnerstag, aber ich kenne ihre Adresse nicht. Sie hat mal erzählt, dass sie früher Lehrerin am Goethe-Gymnasium war.“",
      en: "Jonas asked the waitress whether she knew who the notebook belonged to. She thought for a moment. \"That must be the old lady with the green hat. She comes every Thursday, but I don't know her address. She once said she used to be a teacher at the Goethe grammar school.\"" },
    { scene: { bg: "city", caption: "Auf der Suche", items: [["🏫", 66, 28, 5], ["🧑", 30, 54, 3, "drive"], ["📞", 46, 34, 2, "bob"], ["📓", 38, 62, 1.8]] },
      text: "Am nächsten Tag ging Jonas zur Schule. Die Sekretärin durfte ihm natürlich keine Adresse geben, aber sie versprach, einer ehemaligen Kollegin Bescheid zu sagen. Zwei Tage später klingelte sein Handy. „Hier spricht Margarete Weber. Sie haben mein Notizbuch gefunden? Ich habe schon geglaubt, es sei für immer verloren!“",
      en: "The next day Jonas went to the school. Of course the secretary was not allowed to give him an address, but she promised to let a former colleague know. Two days later his phone rang. \"This is Margarete Weber. You found my notebook? I already thought it was lost forever!\"", voice: "F" },
    { scene: { bg: "cafe", caption: "Donnerstag, 15 Uhr", items: [["👵", 64, 48, 3.4, "bob"], ["👒", 64, 30, 2.2], ["🧑", 30, 50, 3.2], ["📓", 48, 58, 2], ["🍰", 40, 64, 1.8], ["☕", 56, 64, 1.8]] },
      text: "Am Donnerstag trafen sie sich im Café Morgenrot. Frau Weber erzählte, dass sie seit vierzig Jahren Gedichte schreibe. Das Notizbuch sei ein Geschenk für ihren Enkel Felix, der nächsten Monat achtzehn werde. Als Dankeschön lud sie Jonas zu Kuchen ein. Seitdem treffen sich die beiden jeden Donnerstag.",
      en: "On Thursday they met at Café Morgenrot. Mrs Weber told him she had been writing poems for forty years. The notebook was a present for her grandson Felix, who would turn eighteen next month. To say thank you, she invited Jonas for cake. Since then the two of them have met every Thursday." }
  ],
  glossary: { "betrat": "entered (betreten)", "bemerkte": "noticed (bemerken)", "Umschlag": "cover", "fremde": "other people's, strange", "Gedichte": "poems", "Zeichnungen": "drawings", "Enkel": "grandson", "überlegte": "thought, considered (überlegen)", "Gymnasium": "grammar school (academic secondary school)", "ehemaligen": "former", "versprach": "promised (versprechen)", "Bescheid": "information (Bescheid sagen = let know)", "verloren": "lost", "Seitdem": "since then" },
  quiz: [
    { q: "Wo fand Jonas das Notizbuch?", o: ["auf einem Stuhl im Café", "auf der Straße", "in der Schule", "im Bus"] },
    { q: "Warum öffnete Jonas das Notizbuch?", o: ["Er hoffte, eine Adresse zu finden.", "Er war neugierig auf die Gedichte.", "Die Kellnerin bat ihn darum.", "Er wollte darin zeichnen."] },
    { q: "Im Notizbuch stand Margaretes Telefonnummer.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Was erzählte die Kellnerin über die Dame?", o: ["Sie war früher Lehrerin.", "Sie wohnt neben dem Café.", "Sie kommt jeden Montag.", "Sie hat einen roten Hut."] },
    { q: "Wie bekam Frau Weber die Nachricht?", o: ["über eine ehemalige Kollegin", "durch die Polizei", "durch eine Anzeige in der Zeitung", "durch die Kellnerin"] },
    { q: "Für wen war das Notizbuch bestimmt?", o: ["für ihren Enkel Felix", "für ihre Tochter", "für Jonas", "für die Schule"] },
    { q: "Seit wann schreibt Frau Weber Gedichte?", o: ["seit vierzig Jahren", "seit achtzehn Jahren", "seit vier Jahren", "seit ihrer Kindheit"] },
    { q: "Jonas und Frau Weber treffen sich jetzt regelmäßig.", o: ["Richtig", "Falsch"], a: 0, keep: true }
  ]
},
{
  id: "team", level: "B1", icon: "🏢", title: "Neu im Team",
  summary: "Amira beginnt ihren ersten Job in Deutschland – und lernt, dass nicht nur die Sprache neu ist.",
  pages: [
    { scene: { bg: "office", caption: "Der erste Arbeitstag", items: [["👩🏽‍💻", 40, 50, 3.4, "bob"], ["💻", 58, 58, 2.4], ["🪴", 80, 52, 2.6], ["🕗", 80, 16, 2.2]] },
      text: "Amira kommt aus Ägypten und hat in Kairo Informatik studiert. Seit Montag arbeitet sie als Softwareentwicklerin bei einer Firma in Stuttgart. Am ersten Tag war sie schon um halb acht im Büro, obwohl ihr Arbeitstag erst um neun beginnen sollte. Sie wollte unbedingt einen guten Eindruck machen.",
      en: "Amira comes from Egypt and studied computer science in Cairo. Since Monday she has been working as a software developer for a company in Stuttgart. On her first day she was in the office at half past seven, although her working day wasn't supposed to start until nine. She really wanted to make a good impression." },
    { scene: { bg: "office", caption: "Du oder Sie?", items: [["👩🏽‍💻", 30, 50, 3.2], ["🧔", 64, 48, 3.4], ["❓", 46, 26, 2.2, "bob"]] },
      text: "Ihr Teamleiter Markus begrüßte sie herzlich. „Hallo Amira, schön, dass du da bist! Bei uns duzen sich alle.“ Amira war überrascht. Im Deutschkurs hatte sie gelernt, dass man im Beruf immer „Sie“ sagt. „Das hängt von der Firma ab“, erklärte Markus. „In vielen IT-Firmen ist das Du ganz normal. Aber unseren Geschäftsführer siezen wir.“",
      en: "Her team leader Markus welcomed her warmly. \"Hi Amira, great to have you here! We all use 'du' here.\" Amira was surprised. In her German course she had learnt that you always say 'Sie' at work. \"It depends on the company,\" Markus explained. \"In many IT companies 'du' is quite normal. But we use 'Sie' with our managing director.\"", voice: "M" },
    { scene: { bg: "office", caption: "Die Mittagspause", items: [["🍱", 50, 60, 2.2], ["👩🏽‍💻", 28, 50, 3], ["👩‍🦰", 50, 46, 3], ["👨‍🦲", 72, 50, 3], ["🎂", 40, 64, 2, "bob"]] },
      text: "In der Mittagspause aß das ganze Team zusammen in der Kantine. Amira bemerkte, dass die Kollegen sehr direkt waren. Als sie eine Idee vorschlug, sagte ihre Kollegin Julia sofort: „Das funktioniert so nicht.“ Amira war zuerst gekränkt. Doch dann erklärte Julia ganz genau, warum, und machte einen besseren Vorschlag.",
      en: "At lunchtime the whole team ate together in the canteen. Amira noticed that her colleagues were very direct. When she suggested an idea, her colleague Julia said immediately: \"That won't work like that.\" At first Amira was hurt. But then Julia explained exactly why and made a better suggestion." },
    { scene: { bg: "evening", caption: "Feierabend um fünf", items: [["🌆", 70, 20, 4], ["👩🏽‍💻", 32, 52, 3], ["🚲", 56, 62, 2.8, "drive"], ["🏢", 14, 30, 4.6]] },
      text: "Um fünf Uhr packten die meisten Kollegen ihre Sachen und gingen nach Hause. Amira blieb noch zwei Stunden, um ihre Aufgaben zu beenden. Am nächsten Morgen sprach Markus sie darauf an. „Du musst nicht so lange bleiben. Überstunden sind bei uns die Ausnahme. Erholung ist genauso wichtig wie Arbeit.“",
      en: "At five o'clock most colleagues packed their things and went home. Amira stayed two more hours to finish her tasks. The next morning Markus brought it up with her. \"You don't have to stay so long. Overtime is the exception here. Rest is just as important as work.\"", voice: "M" },
    { scene: { bg: "office", caption: "Ein Monat später", items: [["👩🏽‍💻", 30, 50, 3.2], ["👩‍🦰", 52, 50, 3], ["🧔", 72, 50, 3.2], ["🥳", 50, 24, 2.6, "bob"], ["🍬", 42, 64, 2]] },
      text: "Nach einem Monat fühlte sich Amira im Team wohl. Sie hatte gelernt, dass Direktheit in Deutschland meistens nicht unhöflich gemeint ist, sondern ehrlich. An ihrem Geburtstag brachte sie ägyptische Süßigkeiten mit, denn in Deutschland lädt das Geburtstagskind die Kollegen ein, nicht umgekehrt. „Das ist die beste Tradition hier“, lachte Julia.",
      en: "After a month Amira felt at home in the team. She had learnt that directness in Germany is usually not meant to be rude but honest. On her birthday she brought Egyptian sweets, because in Germany the birthday person treats the colleagues, not the other way round. \"That's the best tradition here,\" laughed Julia." }
  ],
  glossary: { "Informatik": "computer science", "Softwareentwicklerin": "software developer (f.)", "Eindruck": "impression", "duzen": "to say du (informal)", "siezen": "to say Sie (formal)", "Geschäftsführer": "managing director", "Kantine": "canteen", "vorschlug": "suggested (vorschlagen)", "gekränkt": "hurt, offended", "Vorschlag": "suggestion", "Überstunden": "overtime", "Ausnahme": "exception", "Erholung": "rest, recovery", "unhöflich": "impolite", "umgekehrt": "the other way round" },
  quiz: [
    { q: "Was hat Amira studiert?", o: ["Informatik", "Wirtschaft", "Medizin", "Deutsch"] },
    { q: "Warum kam Amira am ersten Tag so früh?", o: ["Sie wollte einen guten Eindruck machen.", "Ihr Arbeitstag begann um halb acht.", "Sie hatte den Bus verpasst.", "Markus hatte sie darum gebeten."] },
    { q: "In Amiras Firma siezen sich alle Kollegen.", o: ["Richtig", "Falsch"], a: 1, keep: true },
    { q: "Wen siezt das Team?", o: ["den Geschäftsführer", "die Praktikanten", "Markus", "Julia"] },
    { q: "Wie reagierte Julia auf Amiras Idee?", o: ["Sie kritisierte sie direkt und machte einen besseren Vorschlag.", "Sie lobte die Idee sehr.", "Sie sagte nichts.", "Sie ging zum Chef."] },
    { q: "Was sagte Markus über Überstunden?", o: ["Sie sind die Ausnahme.", "Sie sind normal.", "Sie werden gut bezahlt.", "Sie sind verboten."] },
    { q: "Was ist in Deutschland am Geburtstag im Büro üblich?", o: ["Das Geburtstagskind bringt etwas für die Kollegen mit.", "Die Kollegen kaufen ein großes Geschenk.", "Man hat frei.", "Der Chef lädt alle zum Essen ein."] },
    { q: "Amira findet die Direktheit am Ende immer noch unhöflich.", o: ["Richtig", "Falsch"], a: 1, keep: true }
  ]
},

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
];
