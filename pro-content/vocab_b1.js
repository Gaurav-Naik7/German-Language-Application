/* =========================================================
   Vocabulary B1 – Pro content (format: see js/data/vocab.js).
   Not deployed: uploaded to Firestore and loaded after sign-in.
   After editing run: node scripts/build-pro-catalog.js
   ========================================================= */
window.VOCAB = window.VOCAB || [];
window.VOCAB.push(
/* ======================= B1 ======================= */
{ level: "B1", theme: "Arbeitswelt", icon: "🏢", words: [
  ["die Bewerbung, -en", "application", "Ich habe zehn Bewerbungen geschrieben.", "I've written ten applications."],
  ["das Vorstellungsgespräch, -e", "job interview", "Morgen habe ich ein Vorstellungsgespräch.", "Tomorrow I have a job interview."],
  ["die Erfahrung, -en", "experience", "Haben Sie Erfahrung im Verkauf?", "Do you have experience in sales?"],
  ["die Voraussetzung, -en", "requirement", "Gute Deutschkenntnisse sind Voraussetzung.", "Good German is a requirement."],
  ["der Vertrag, ¨-e", "contract", "Ich habe den Vertrag unterschrieben.", "I've signed the contract."],
  ["befristet / unbefristet", "fixed-term / permanent", "Die Stelle ist auf ein Jahr befristet.", "The position is limited to one year."],
  ["die Arbeitszeit, -en", "working hours", "Wir haben flexible Arbeitszeiten.", "We have flexible working hours."],
  ["das Homeoffice", "working from home", "Zweimal pro Woche arbeite ich im Homeoffice.", "Twice a week I work from home."],
  ["der Arbeitgeber, - / der Arbeitnehmer, -", "employer / employee", "Der Arbeitgeber zahlt die Fortbildung.", "The employer pays for the training."],
  ["die Kündigung, -en", "notice, dismissal", "Die Kündigungsfrist beträgt drei Monate.", "The notice period is three months."],
  ["zuständig sein (für)", "to be responsible (for)", "Wer ist für die Bestellungen zuständig?", "Who is responsible for orders?"],
  ["die Fortbildung, -en", "further training", "Ich mache eine Fortbildung im Marketing.", "I'm doing further training in marketing."],
  ["selbstständig", "self-employed", "Seit 2020 ist sie selbstständig.", "She's been self-employed since 2020."],
  ["die Aufgabe, -n", "task", "Zu meinen Aufgaben gehört die Planung.", "Planning is one of my tasks."]
]},
{ level: "B1", theme: "Umwelt", icon: "🌍", words: [
  ["die Umwelt", "environment", "Wir müssen die Umwelt schützen.", "We have to protect the environment."],
  ["schützen", "to protect", "Bäume schützen vor Lärm.", "Trees protect against noise."],
  ["der Müll", "rubbish, waste", "Bitte trennen Sie den Müll.", "Please separate the rubbish."],
  ["recyceln", "to recycle", "Glas kann man gut recyceln.", "Glass is easy to recycle."],
  ["die Energie, -n", "energy", "Wir sparen Energie.", "We save energy."],
  ["der Klimawandel", "climate change", "Der Klimawandel ist ein großes Problem.", "Climate change is a big problem."],
  ["umweltfreundlich", "environmentally friendly", "Das Fahrrad ist umweltfreundlich.", "The bicycle is eco-friendly."],
  ["die Verpackung, -en", "packaging", "Ich kaufe Obst ohne Verpackung.", "I buy fruit without packaging."],
  ["verschmutzen", "to pollute", "Plastik verschmutzt die Meere.", "Plastic pollutes the oceans."],
  ["der Verbrauch", "consumption", "Unser Stromverbrauch ist gesunken.", "Our electricity consumption has fallen."],
  ["öffentliche Verkehrsmittel (Pl.)", "public transport", "Ich nutze öffentliche Verkehrsmittel.", "I use public transport."],
  ["die Luft", "air", "In der Stadt ist die Luft schlecht.", "The air in the city is bad."],
  ["nachhaltig", "sustainable", "Wir wollen nachhaltiger leben.", "We want to live more sustainably."],
  ["verschwenden", "to waste", "Wir verschwenden zu viele Lebensmittel.", "We waste too much food."]
]},
{ level: "B1", theme: "Gefühle & Beziehungen", icon: "💞", words: [
  ["sich freuen (auf / über)", "to look forward to / be happy about", "Ich freue mich auf dich!", "I'm looking forward to seeing you!"],
  ["sich ärgern (über)", "to be annoyed (about)", "Ärgere dich nicht!", "Don't get annoyed!"],
  ["enttäuscht", "disappointed", "Ich bin sehr enttäuscht von ihm.", "I'm very disappointed in him."],
  ["stolz (auf)", "proud (of)", "Meine Eltern sind stolz auf mich.", "My parents are proud of me."],
  ["eifersüchtig", "jealous", "Er ist schnell eifersüchtig.", "He gets jealous quickly."],
  ["die Beziehung, -en", "relationship", "Sie haben eine gute Beziehung.", "They have a good relationship."],
  ["sich verlieben (in)", "to fall in love (with)", "Sie hat sich in ihren Nachbarn verliebt.", "She fell in love with her neighbour."],
  ["sich trennen", "to separate, break up", "Sie haben sich letztes Jahr getrennt.", "They broke up last year."],
  ["der Streit", "argument, quarrel", "Wir hatten einen Streit.", "We had an argument."],
  ["sich streiten", "to argue", "Die Kinder streiten sich oft.", "The children often argue."],
  ["vertrauen", "to trust", "Ich vertraue dir.", "I trust you."],
  ["die Sorge, -n", "worry", "Mach dir keine Sorgen!", "Don't worry!"],
  ["einsam", "lonely", "Im Alter sind viele Menschen einsam.", "Many people are lonely in old age."],
  ["sich entschuldigen", "to apologise", "Ich möchte mich entschuldigen.", "I'd like to apologise."]
]},
{ level: "B1", theme: "Bildung & Lernen", icon: "🎓", words: [
  ["die Schule, -n", "school", "Sie geht noch zur Schule.", "She is still at school."],
  ["das Studium, Studien", "university studies", "Nach dem Studium will ich reisen.", "After my studies I want to travel."],
  ["die Prüfung, -en", "exam", "Ich habe die Prüfung bestanden!", "I passed the exam!"],
  ["bestehen / durchfallen", "to pass / to fail", "Er ist durch die Prüfung gefallen.", "He failed the exam."],
  ["das Zeugnis, -se", "report, certificate", "Sie hat ein sehr gutes Zeugnis.", "She has a very good report."],
  ["die Note, -n", "grade, mark", "In Mathe hatte ich eine Zwei.", "In maths I had a 2 (good)."],
  ["der Abschluss, ¨-e", "qualification, degree", "Welchen Abschluss haben Sie?", "Which qualification do you have?"],
  ["die Kenntnisse (Pl.)", "knowledge, skills", "Er hat gute EDV-Kenntnisse.", "He has good IT skills."],
  ["sich vorbereiten (auf)", "to prepare (for)", "Ich bereite mich auf den Test vor.", "I'm preparing for the test."],
  ["sich anmelden (für)", "to register (for)", "Hast du dich für den Kurs angemeldet?", "Have you registered for the course?"],
  ["die Gebühr, -en", "fee", "Die Kursgebühr beträgt 300 Euro.", "The course fee is 300 euros."],
  ["wiederholen", "to repeat, revise", "Wir wiederholen die Grammatik.", "We're revising the grammar."],
  ["der Wortschatz", "vocabulary", "Lesen erweitert den Wortschatz.", "Reading expands your vocabulary."],
  ["die Ausbildung, -en", "vocational training", "Die Ausbildung dauert drei Jahre.", "The training takes three years."]
]},
{ level: "B1", theme: "Wohnen & Ämter", icon: "🏛️", words: [
  ["der Vermieter, - / der Mieter, -", "landlord / tenant", "Der Vermieter repariert die Heizung.", "The landlord is repairing the heating."],
  ["die Kaution, -en", "deposit", "Die Kaution beträgt drei Monatsmieten.", "The deposit is three months' rent."],
  ["die Nebenkosten (Pl.)", "additional costs (utilities)", "Die Nebenkosten sind sehr hoch.", "The utility costs are very high."],
  ["umziehen", "to move (house)", "Wir ziehen nächsten Monat um.", "We're moving next month."],
  ["der Umzug, ¨-e", "move (house)", "Hilfst du mir beim Umzug?", "Will you help me with the move?"],
  ["die Behörde, -n", "authority, public office", "Die Behörde hat meinen Antrag abgelehnt.", "The authority rejected my application."],
  ["das Formular, -e", "form", "Füllen Sie bitte dieses Formular aus.", "Please fill in this form."],
  ["ausfüllen", "to fill in", "Ich habe das Formular ausgefüllt.", "I've filled in the form."],
  ["der Antrag, ¨-e", "application (official)", "Ich muss einen Antrag stellen.", "I have to submit an application."],
  ["die Unterschrift, -en", "signature", "Hier fehlt noch Ihre Unterschrift.", "Your signature is still missing here."],
  ["sich anmelden (beim Bürgeramt)", "to register (address)", "Nach dem Umzug muss man sich anmelden.", "After moving you have to register."],
  ["der Ausweis, -e", "ID card", "Bitte zeigen Sie Ihren Ausweis.", "Please show your ID."],
  ["gültig", "valid", "Der Pass ist noch bis 2030 gültig.", "The passport is valid until 2030."],
  ["die Frist, -en", "deadline", "Die Frist endet am 31. März.", "The deadline ends on 31 March."]
]},
{ level: "B1", theme: "Medien & Gesellschaft", icon: "📺", words: [
  ["die Gesellschaft, -en", "society", "Die Gesellschaft wird immer älter.", "Society is getting older and older."],
  ["die Meinung, -en", "opinion", "Meiner Meinung nach ist das falsch.", "In my opinion that's wrong."],
  ["der Vorteil, -e / der Nachteil, -e", "advantage / disadvantage", "Ein Vorteil ist, dass es billig ist.", "One advantage is that it's cheap."],
  ["diskutieren (über)", "to discuss", "Wir haben lange darüber diskutiert.", "We discussed it for a long time."],
  ["die Werbung", "advertising", "Im Fernsehen gibt es zu viel Werbung.", "There's too much advertising on TV."],
  ["soziale Medien (Pl.)", "social media", "Viele Jugendliche nutzen soziale Medien.", "Many young people use social media."],
  ["der Beitrag, ¨-e", "post; contribution", "Ich habe einen Beitrag im Forum geschrieben.", "I wrote a post in the forum."],
  ["die Umfrage, -n", "survey", "Laut einer Umfrage lesen Kinder weniger.", "According to a survey, children read less."],
  ["informieren (über)", "to inform (about)", "Die Zeitung informiert über Politik.", "The newspaper informs about politics."],
  ["die Sendung, -en", "broadcast, programme", "Ich habe eine Sendung über Japan gesehen.", "I watched a programme about Japan."],
  ["die Generation, -en", "generation", "Die junge Generation denkt anders.", "The young generation thinks differently."],
  ["der Rentner, - / die Rentnerin, -nen", "pensioner", "Meine Oma ist Rentnerin.", "My grandma is retired."],
  ["ehrenamtlich", "voluntary (unpaid)", "Er arbeitet ehrenamtlich im Sportverein.", "He volunteers at the sports club."],
  ["die Gleichberechtigung", "equal rights", "Gleichberechtigung ist wichtig.", "Equality is important."]
]}
);
