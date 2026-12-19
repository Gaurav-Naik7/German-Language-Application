/* =========================================================
   Mock exam A1 – original tasks modelled on the structure of
   the Goethe-Zertifikat A1 (Start Deutsch 1). Format: see js/exam.js
   ========================================================= */
window.EXAMS = window.EXAMS || {};
window.EXAMS.A1 = {
  title: "Übungstest A1 · Start Deutsch 1",
  pass: 60,
  intro: "Four modules like the real A1 exam: Hören (~20 min), Lesen (25 min), Schreiben (20 min), Sprechen (~15 min, in a group). Topics: everyday life, family, shopping, time, travel, housing.",
  tips: [
    "<b>Hören:</b> read the questions <i>before</i> you listen. In Teil 2 you hear each text only <b>once</b>.",
    "<b>Lesen:</b> you don't need to understand every word. Look for the key information (time, place, price).",
    "<b>Schreiben:</b> answer <b>all three</b> points of the message, and don't forget greeting and closing.",
    "<b>Sprechen:</b> learn the self-introduction by heart: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby."
  ],
  modules: {
  /* ---------------------------------------------------------- HÖREN */
  hoeren: {
    title: "Hören", time: 20,
    intro: "Three parts. Read the questions first. Teil 1 and 3: you hear each text twice. Teil 2: you hear each text once.",
    parts: [
      { title: "Teil 1 · Kurze Gespräche", type: "mc", plays: 2,
        instr: "Sie hören sechs kurze Gespräche. Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.",
        items: [
          { q: "Wie viel kostet der Pullover?", o: ["19 Euro", "29 Euro", "39 Euro"], a: 1,
            audio: [{ who: "F", t: "Entschuldigung, was kostet dieser Pullover?" }, { who: "M", t: "Der blaue? Der kostet neununddreißig Euro. Aber heute ist alles zehn Euro billiger." }, { who: "F", t: "Oh, dann kostet er nur neunundzwanzig Euro. Den nehme ich!" }],
            e: "39 € minus 10 € = 29 €." },
          { q: "Wann beginnt der Deutschkurs?", o: ["am Montag", "am Dienstag", "am Mittwoch"], a: 2,
            audio: [{ who: "M", t: "Hallo Anna, beginnt unser Deutschkurs am Montag?" }, { who: "F", t: "Nein, am Montag ist doch Feiertag. Der Kurs beginnt erst am Mittwoch um sechs Uhr." }, { who: "M", t: "Gut, dann sehen wir uns am Mittwoch." }] },
          { q: "Was trinkt der Mann?", o: ["Kaffee", "Tee", "Wasser"], a: 1,
            audio: [{ who: "F", t: "Möchtest du einen Kaffee?" }, { who: "M", t: "Nein danke, ich trinke abends keinen Kaffee. Hast du Tee?" }, { who: "F", t: "Ja, Pfefferminztee oder Früchtetee." }, { who: "M", t: "Pfefferminze, bitte." }] },
          { q: "Wo ist die Toilette?", o: ["im Erdgeschoss", "im ersten Stock", "im zweiten Stock"], a: 0,
            audio: [{ who: "M", t: "Entschuldigung, wo ist hier die Toilette?" }, { who: "F", t: "Im ersten Stock ist sie leider kaputt. Aber unten im Erdgeschoss, neben dem Eingang, gibt es auch eine." }] },
          { q: "Wie fährt die Frau zur Arbeit?", o: ["mit dem Bus", "mit dem Fahrrad", "mit dem Auto"], a: 1,
            audio: [{ who: "M", t: "Fährst du mit dem Auto zur Arbeit?" }, { who: "F", t: "Nein, ich habe kein Auto. Im Winter fahre ich mit dem Bus, aber im Sommer immer mit dem Fahrrad." }, { who: "M", t: "Und jetzt im Juli?" }, { who: "F", t: "Jetzt natürlich mit dem Fahrrad." }] },
          { q: "Welche Telefonnummer hat Herr Schulz?", o: ["34 87 12", "34 78 21", "43 87 12"], a: 0,
            audio: [{ who: "F", t: "Herr Schulz, wie ist Ihre Telefonnummer?" }, { who: "M", t: "Vierunddreißig, siebenundachtzig, zwölf." }, { who: "F", t: "Also drei vier, acht sieben, eins zwei?" }, { who: "M", t: "Ja, richtig." }] }
        ] },
      { title: "Teil 2 · Durchsagen", type: "rf", plays: 1,
        instr: "Sie hören vier Durchsagen. Kreuzen Sie an: Richtig oder Falsch. Sie hören jeden Text einmal.",
        items: [
          { q: "Der Zug nach München fährt heute von Gleis 7.", a: false,
            audio: [{ who: "N", t: "Achtung an Gleis drei. Der ICE nach München fährt heute nicht von Gleis drei, sondern von Gleis acht. Ich wiederhole: Abfahrt heute von Gleis acht." }],
            e: "Gleis 8, nicht 7." },
          { q: "Im Supermarkt gibt es heute Bananen billiger.", a: true,
            audio: [{ who: "N", t: "Liebe Kundinnen und Kunden, heute im Angebot: ein Kilo Bananen für nur neunundneunzig Cent. Besuchen Sie unsere Obstabteilung!" }] },
          { q: "Das Flugzeug nach Wien hat Verspätung.", a: true,
            audio: [{ who: "N", t: "Information zum Flug LH 214 nach Wien: Der Abflug ist heute nicht um vierzehn Uhr zehn, sondern erst um fünfzehn Uhr dreißig. Wir bitten um Ihr Verständnis." }] },
          { q: "Das Schwimmbad ist heute bis 22 Uhr geöffnet.", a: false,
            audio: [{ who: "N", t: "Liebe Badegäste, unser Hallenbad schließt heute schon um achtzehn Uhr. Morgen sind wir wieder von acht bis zweiundzwanzig Uhr für Sie da." }],
            e: "Heute bis 18 Uhr; morgen bis 22 Uhr." }
        ] },
      { title: "Teil 3 · Telefonansagen", type: "mc", plays: 2,
        instr: "Sie hören fünf Nachrichten auf dem Anrufbeantworter. Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.",
        items: [
          { q: "Wann soll Lisa kommen?", o: ["um 7 Uhr", "um halb 8", "um 8 Uhr"], a: 1,
            audio: [{ who: "F", t: "Hallo Lisa, hier ist Mama. Wir essen heute nicht um sieben, sondern erst um halb acht. Papa kommt später von der Arbeit. Bis heute Abend!" }] },
          { q: "Was soll Herr Becker mitbringen?", o: ["seinen Pass", "ein Foto", "seine Versicherungskarte"], a: 2,
            audio: [{ who: "F", t: "Guten Tag Herr Becker, hier ist die Praxis Dr. Lang. Ihr Termin ist am Donnerstag um zehn Uhr. Bitte bringen Sie Ihre Versicherungskarte mit. Vielen Dank, auf Wiederhören." }] },
          { q: "Wo treffen sich Tom und Jan?", o: ["vor dem Kino", "im Café", "am Bahnhof"], a: 0,
            audio: [{ who: "M", t: "Hi Jan, hier ist Tom. Der Film beginnt um acht. Wir treffen uns um Viertel vor acht direkt vor dem Kino, okay? Ich habe die Karten schon." }] },
          { q: "Was ist kaputt?", o: ["die Heizung", "die Waschmaschine", "der Kühlschrank"], a: 1,
            audio: [{ who: "M", t: "Guten Tag, hier ist Müller vom Kundenservice. Wir kommen morgen zwischen acht und zwölf Uhr und reparieren Ihre Waschmaschine. Bitte seien Sie zu Hause." }] },
          { q: "Wohin fährt Petra am Wochenende?", o: ["nach Berlin", "nach Hamburg", "an die Ostsee"], a: 2,
            audio: [{ who: "F", t: "Hallo Sabine, hier ist Petra. Am Wochenende fahre ich nicht nach Berlin, das ist zu teuer. Ich fahre mit meiner Schwester an die Ostsee. Kommst du mit? Ruf mich an!" }] }
        ] }
    ]
  },
  /* ---------------------------------------------------------- LESEN */
  lesen: {
    title: "Lesen", time: 25,
    intro: "Three parts: two short messages, choosing websites/ads, and signs and notices.",
    parts: [
      { title: "Teil 1 · Zwei Nachrichten", type: "rf",
        instr: "Lesen Sie die zwei Texte. Sind die Sätze richtig oder falsch?",
        text: `<div class="letter"><p>Liebe Carla,</p><p>vielen Dank für deine Einladung! Ich komme sehr gern zu deiner Geburtstagsparty am Samstag. Aber ich kann erst um neun Uhr kommen, denn ich arbeite bis acht. Soll ich etwas mitbringen? Ich kann einen Salat machen. Mein Freund Marco kommt leider nicht mit, er ist krank.</p><p>Bis Samstag!<br>Deine Julia</p></div>
          <div class="letter"><p>Hallo Herr Krause,</p><p>morgen ist das Büro geschlossen, denn wir bekommen neue Computer. Sie können also zu Hause arbeiten. Am Donnerstag treffen wir uns um 8:30 Uhr im Konferenzraum. Bitte bringen Sie die Zahlen vom Mai mit.</p><p>Viele Grüße<br>Birgit Hahn</p></div>`,
        items: [
          { q: "Julia kommt um 20 Uhr zur Party.", a: false, e: "Sie arbeitet bis acht und kommt erst um neun." },
          { q: "Julia möchte etwas zum Essen mitbringen.", a: true },
          { q: "Marco kommt auch zur Party.", a: false },
          { q: "Herr Krause kann morgen nicht im Büro arbeiten.", a: true },
          { q: "Am Donnerstag gibt es eine Besprechung.", a: true }
        ] },
      { title: "Teil 2 · Anzeigen und Internetseiten", type: "mc",
        instr: "Lesen Sie die Aufgaben und die Texte. Wo finden Sie Informationen? Kreuzen Sie an: a oder b.",
        items: [
          { q: "Sie möchten am Sonntag einkaufen. Wo können Sie das?",
            text: "<b>a</b> Supermarkt Frischmarkt · Mo–Sa 7–21 Uhr · Sonntag geschlossen<br><b>b</b> Bahnhofs-Shop · täglich 6–23 Uhr · auch an Sonn- und Feiertagen",
            o: ["Supermarkt Frischmarkt", "Bahnhofs-Shop"], a: 1 },
          { q: "Sie möchten ein Zimmer für eine Nacht in Bremen.",
            text: "<b>a</b> www.wohnen-bremen.de · Wohnungen ab 6 Monate, 2–4 Zimmer<br><b>b</b> www.hostel-bremen.de · Zimmer ab 1 Nacht, mit Frühstück",
            o: ["wohnen-bremen.de", "hostel-bremen.de"], a: 1 },
          { q: "Ihr Kind (8 Jahre) möchte schwimmen lernen.",
            text: "<b>a</b> Schwimmschule Delfin · Kurse für Kinder von 5 bis 10 Jahren, montags 16 Uhr<br><b>b</b> Fitness-Club Aqua · Aqua-Fitness für Erwachsene, abends",
            o: ["Schwimmschule Delfin", "Fitness-Club Aqua"], a: 0 },
          { q: "Sie möchten einen gebrauchten Kühlschrank kaufen.",
            text: "<b>a</b> Elektro Kraus · Neue Geräte, 2 Jahre Garantie, Lieferung gratis<br><b>b</b> Kleinanzeigen: „Kühlschrank, 3 Jahre alt, sehr gut, 80 €. Tel. 0171 445566“",
            o: ["Elektro Kraus", "Kleinanzeigen"], a: 1 },
          { q: "Sie möchten am Abend Deutsch lernen.",
            text: "<b>a</b> Volkshochschule · Deutschkurse A1: Mo + Mi 18:30–20:45 Uhr<br><b>b</b> Sprachschule Lingua · Intensivkurs A1: Mo–Fr 9–13 Uhr",
            o: ["Volkshochschule", "Sprachschule Lingua"], a: 0 }
        ] },
      { title: "Teil 3 · Schilder und Zettel", type: "rf",
        instr: "Lesen Sie die Texte. Sind die Sätze richtig oder falsch?",
        items: [
          { text: "<div class='sign'>Praxis Dr. Meier<br>Sprechzeiten: Mo, Di, Do 8–12 Uhr · Mi 14–18 Uhr<br>Freitag keine Sprechstunde</div>", q: "Sie können am Freitagvormittag zum Arzt gehen.", a: false },
          { text: "<div class='sign'>Liebe Mieter, am Dienstag von 9 bis 13 Uhr gibt es kein Wasser. Wir reparieren die Leitung. Die Hausverwaltung</div>", q: "Am Dienstagnachmittag gibt es wieder Wasser.", a: true },
          { text: "<div class='sign'>Bäckerei Sommer · Wir sind im Urlaub vom 1. bis 14. August. Ab 15. August sind wir wieder für Sie da!</div>", q: "Die Bäckerei ist im August zwei Wochen geschlossen.", a: true },
          { text: "<div class='sign'>Museum für Kunst · Eintritt 8 € · Schüler und Studenten 4 € · Kinder unter 6 Jahren frei</div>", q: "Ein Student bezahlt 8 Euro.", a: false },
          { text: "<div class='sign'>Zettel an der Tür: Bin gleich zurück! Pakete bitte bei Familie Öztürk, 2. Stock, abgeben.</div>", q: "Der Postbote soll das Paket im zweiten Stock abgeben.", a: true }
        ] }
    ]
  },
  /* ---------------------------------------------------------- SCHREIBEN */
  schreiben: {
    title: "Schreiben", time: 20,
    intro: "Teil 1: fill in a form with information from a text. Teil 2: write a short message (about 30 words).",
    parts: [
      { title: "Teil 1 · Formular", type: "form",
        instr: "Ihre Freundin Mei Lin Chen möchte im Sportverein schwimmen. Sie hat wenig Deutsch gelernt. Helfen Sie ihr und füllen Sie das Formular aus.",
        text: "<p>Mei Lin Chen ist 29 Jahre alt und kommt aus Taiwan. Sie wohnt jetzt mit ihrem Mann und ihrer Tochter (4 Jahre) in der Gartenstraße 12 in 50667 Köln. Sie möchte nur am Wochenende schwimmen. Sie bezahlt mit Kreditkarte.</p><div class='sign'>Sportverein Blau-Weiß · Anmeldung<br>Name: Chen, Mei Lin · Alter: 29 · Straße: Gartenstraße 12<br>Kurs: ☐ Schwimmen ☐ Tennis ☐ Yoga</div>",
        fields: [
          { label: "Herkunftsland", a: ["Taiwan"] },
          { label: "Postleitzahl, Wohnort", a: ["50667 Köln", "50667 Koeln", "Köln 50667"] },
          { label: "Familienstand", a: ["verheiratet"] },
          { label: "Kurs: Wann? (wochentags / am Wochenende)", a: ["am Wochenende", "Wochenende"] },
          { label: "Zahlungsweise (bar / Überweisung / Kreditkarte)", a: ["Kreditkarte", "mit Kreditkarte"] }
        ] },
      { title: "Teil 2 · Eine kurze Nachricht", type: "write", words: "30", greeting: true, informal: true,
        task: "Ihr Freund Paul hat Sie am Samstag zum Grillen eingeladen. Sie können nicht kommen. Schreiben Sie Paul eine E-Mail.",
        points: ["Danken Sie für die Einladung.", "Warum können Sie nicht kommen?", "Machen Sie einen neuen Termin."],
        model: "Lieber Paul,\nvielen Dank für deine Einladung zum Grillen! Leider kann ich am Samstag nicht kommen, denn meine Eltern besuchen mich. Hast du am nächsten Samstag Zeit? Dann koche ich für dich.\nViele Grüße\nAna" }
    ]
  },
  /* ---------------------------------------------------------- SPRECHEN */
  sprechen: {
    title: "Sprechen", time: 15,
    intro: "In the real exam you speak in a small group. Here you practise alone: prepare, speak, record yourself, then compare with the model.",
    parts: [
      { title: "Teil 1 · Sich vorstellen", type: "speak", prep: 1, talk: 1,
        task: "Stellen Sie sich vor. Sprechen Sie über diese Punkte. Danach buchstabieren Sie Ihren Namen und sagen Ihre Telefonnummer.",
        points: ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
        phrases: ["Ich heiße …", "Ich bin … Jahre alt.", "Ich komme aus …", "Ich wohne in …", "Ich spreche … und ein bisschen Deutsch.", "Ich bin … von Beruf.", "Mein Hobby ist …"],
        examiner: [{ who: "F", t: "Wie heißen Sie? Bitte buchstabieren Sie Ihren Namen." }, { who: "F", t: "Und wie ist Ihre Telefonnummer?" }],
        model: "Ich heiße Carlos Silva. Ich bin 31 Jahre alt. Ich komme aus Portugal und wohne jetzt in Frankfurt. Ich spreche Portugiesisch, Englisch und ein bisschen Deutsch. Ich bin Ingenieur von Beruf. Mein Hobby ist Fußball. S-I-L-V-A. Meine Telefonnummer ist 0176 23 45 89." },
      { title: "Teil 2 · Um Informationen bitten (Thema: Essen und Trinken)", type: "speak", prep: 1, talk: 2,
        task: "Sie ziehen Karten mit Wörtern zum Thema „Essen und Trinken“. Stellen Sie mit jedem Wort eine Frage. Beantworten Sie dann die Fragen.",
        points: ["Frühstück", "Lieblingsessen", "Restaurant", "Obst", "Getränke", "Kochen"],
        phrases: ["Was isst du zum Frühstück?", "Was ist dein Lieblingsessen?", "Gehst du oft ins Restaurant?", "Welches Obst isst du gern?", "Was trinkst du gern?", "Kochst du gern?"],
        model: "Was isst du zum Frühstück? – Ich esse Brot mit Käse und trinke Kaffee.\nWas ist dein Lieblingsessen? – Mein Lieblingsessen ist Pizza.\nGehst du oft ins Restaurant? – Nein, nur am Wochenende.\nWelches Obst isst du gern? – Ich esse gern Äpfel und Bananen.\nWas trinkst du gern? – Ich trinke gern Tee.\nKochst du gern? – Ja, ich koche jeden Abend." },
      { title: "Teil 3 · Bitten formulieren und reagieren", type: "speak", prep: 1, talk: 2,
        task: "Sie sehen Bildkarten. Formulieren Sie eine Bitte und reagieren Sie auf die Bitte Ihres Partners.",
        points: ["🪟 Fenster", "🧂 Salz", "🖊️ Kugelschreiber", "🚬✖ Rauchen", "🔇 leise sein", "☕ Kaffee"],
        phrases: ["Kannst du bitte das Fenster öffnen?", "Können Sie mir bitte das Salz geben?", "Hast du einen Kuli für mich?", "Bitte rauchen Sie hier nicht.", "Könnt ihr bitte leise sein?", "Ja, gern. / Natürlich. / Hier, bitte. / Tut mir leid, das geht nicht."],
        model: "Kannst du bitte das Fenster öffnen? – Ja, gern.\nKönnen Sie mir bitte das Salz geben? – Hier, bitte.\nHast du einen Kugelschreiber für mich? – Tut mir leid, ich habe keinen.\nBitte rauchen Sie hier nicht. – Oh, Entschuldigung!\nKönnt ihr bitte leise sein? – Ja, natürlich.\nMöchten Sie einen Kaffee? – Ja, sehr gern." }
    ]
  }
  }
};
