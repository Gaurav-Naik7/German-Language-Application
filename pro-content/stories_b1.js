/* =========================================================
   Stories B1 – Pro content (format: see js/data/stories.js).
   Not deployed: uploaded to Firestore and loaded after sign-in.
   After editing run: node scripts/build-pro-catalog.js
   ========================================================= */
window.STORIES = window.STORIES || [];
window.STORIES.push(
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
}
);
