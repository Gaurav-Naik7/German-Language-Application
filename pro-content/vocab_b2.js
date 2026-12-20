/* =========================================================
   Vocabulary B2 – Pro content (format: see js/data/vocab.js).
   Not deployed: uploaded to Firestore and loaded after sign-in.
   After editing run: node scripts/build-pro-catalog.js
   ========================================================= */
window.VOCAB = window.VOCAB || [];
window.VOCAB.push(
/* ======================= B2 ======================= */
{ level: "B2", theme: "Wirtschaft & Finanzen", icon: "📈", words: [
  ["die Wirtschaft", "economy", "Die Wirtschaft wächst wieder.", "The economy is growing again."],
  ["das Unternehmen, -", "company, enterprise", "Das Unternehmen beschäftigt 500 Mitarbeiter.", "The company employs 500 staff."],
  ["der Umsatz, ¨-e", "turnover, sales", "Der Umsatz ist um 5 % gestiegen.", "Sales rose by 5%."],
  ["der Gewinn, -e / der Verlust, -e", "profit / loss", "Die Firma machte einen hohen Verlust.", "The company made a big loss."],
  ["die Steuer, -n", "tax", "Die Steuern werden erhöht.", "Taxes are being raised."],
  ["die Arbeitslosigkeit", "unemployment", "Die Arbeitslosigkeit ist gesunken.", "Unemployment has fallen."],
  ["die Nachfrage / das Angebot", "demand / supply", "Die Nachfrage übersteigt das Angebot.", "Demand exceeds supply."],
  ["investieren (in)", "to invest (in)", "Wir müssen in Bildung investieren.", "We have to invest in education."],
  ["die Inflation", "inflation", "Die Inflation belastet die Haushalte.", "Inflation is a burden on households."],
  ["der Kredit, -e", "loan", "Für das Haus haben sie einen Kredit aufgenommen.", "They took out a loan for the house."],
  ["die Konkurrenz", "competition", "Die Konkurrenz ist sehr groß.", "The competition is very strong."],
  ["wirtschaftlich", "economic(al)", "Die wirtschaftliche Lage ist stabil.", "The economic situation is stable."],
  ["der Haushalt, -e", "household; budget", "Viele Haushalte müssen sparen.", "Many households have to save."],
  ["die Globalisierung", "globalisation", "Die Globalisierung hat Vor- und Nachteile.", "Globalisation has pros and cons."]
]},
{ level: "B2", theme: "Wissenschaft & Technik", icon: "🔬", words: [
  ["die Forschung, -en", "research", "Die Forschung macht große Fortschritte.", "Research is making great progress."],
  ["der Fortschritt, -e", "progress", "Technischer Fortschritt verändert die Arbeit.", "Technical progress is changing work."],
  ["die Studie, -n", "study", "Eine neue Studie zeigt, dass …", "A new study shows that …"],
  ["das Ergebnis, -se", "result", "Die Ergebnisse sind überraschend.", "The results are surprising."],
  ["die Entwicklung, -en", "development", "Die Entwicklung dauerte zehn Jahre.", "The development took ten years."],
  ["erfinden", "to invent", "Wer hat das Telefon erfunden?", "Who invented the telephone?"],
  ["die künstliche Intelligenz (KI)", "artificial intelligence (AI)", "KI wird in vielen Bereichen eingesetzt.", "AI is used in many areas."],
  ["die Digitalisierung", "digitalisation", "Die Digitalisierung der Schulen kommt langsam voran.", "The digitalisation of schools is progressing slowly."],
  ["der Datenschutz", "data protection", "Datenschutz ist in Deutschland sehr wichtig.", "Data protection is very important in Germany."],
  ["die Auswirkung, -en", "effect, impact", "Welche Auswirkungen hat das auf die Umwelt?", "What impact does that have on the environment?"],
  ["nachweisen", "to prove, demonstrate", "Der Effekt wurde wissenschaftlich nachgewiesen.", "The effect was scientifically proven."],
  ["zuverlässig", "reliable", "Die Daten sind nicht zuverlässig.", "The data is not reliable."],
  ["der Versuch, -e", "experiment; attempt", "Der Versuch ist gescheitert.", "The experiment failed."]
]},
{ level: "B2", theme: "Politik & Gesellschaft", icon: "🗳️", words: [
  ["die Regierung, -en", "government", "Die Regierung plant neue Gesetze.", "The government is planning new laws."],
  ["das Gesetz, -e", "law", "Das Gesetz tritt nächstes Jahr in Kraft.", "The law comes into force next year."],
  ["die Wahl, -en", "election; choice", "Die nächste Wahl ist im Herbst.", "The next election is in autumn."],
  ["die Partei, -en", "political party", "Welche Partei hast du gewählt?", "Which party did you vote for?"],
  ["die Bürgerin, -nen / der Bürger, -", "citizen", "Die Bürger sind unzufrieden.", "Citizens are dissatisfied."],
  ["die Integration", "integration", "Sprache ist der Schlüssel zur Integration.", "Language is the key to integration."],
  ["die Gerechtigkeit", "justice, fairness", "Es geht um soziale Gerechtigkeit.", "It's about social justice."],
  ["die Maßnahme, -n", "measure", "Die Regierung ergreift neue Maßnahmen.", "The government is taking new measures."],
  ["fordern", "to demand", "Die Gewerkschaft fordert mehr Lohn.", "The union is demanding higher pay."],
  ["die Demonstration, -en", "demonstration", "Tausende nahmen an der Demonstration teil.", "Thousands took part in the demonstration."],
  ["die Verantwortung", "responsibility", "Jeder trägt Verantwortung für die Umwelt.", "Everyone is responsible for the environment."],
  ["die Vielfalt", "diversity", "Kulturelle Vielfalt bereichert die Gesellschaft.", "Cultural diversity enriches society."],
  ["benachteiligt", "disadvantaged", "Benachteiligte Kinder brauchen mehr Förderung.", "Disadvantaged children need more support."],
  ["der Kompromiss, -e", "compromise", "Beide Seiten haben einen Kompromiss gefunden.", "Both sides found a compromise."]
]},
{ level: "B2", theme: "Psychologie & Gesundheit", icon: "🧘", words: [
  ["die Belastung, -en", "strain, burden", "Die psychische Belastung ist hoch.", "The psychological strain is high."],
  ["der Stress", "stress", "Ich stehe ständig unter Stress.", "I'm constantly under stress."],
  ["sich erholen", "to recover, relax", "Im Urlaub konnte ich mich gut erholen.", "I was able to recover well on holiday."],
  ["das Wohlbefinden", "well-being", "Bewegung steigert das Wohlbefinden.", "Exercise increases well-being."],
  ["die Ernährung", "nutrition, diet", "Eine ausgewogene Ernährung ist wichtig.", "A balanced diet is important."],
  ["vorbeugen", "to prevent", "Sport beugt vielen Krankheiten vor.", "Sport prevents many diseases."],
  ["die Sucht, ¨-e", "addiction", "Die Handysucht nimmt zu.", "Phone addiction is increasing."],
  ["die Ursache, -n", "cause", "Was ist die Ursache für die Kopfschmerzen?", "What is the cause of the headache?"],
  ["sich konzentrieren (auf)", "to concentrate (on)", "Ich kann mich nicht konzentrieren.", "I can't concentrate."],
  ["das Selbstbewusstsein", "self-confidence", "Erfolg stärkt das Selbstbewusstsein.", "Success boosts self-confidence."],
  ["die Gewohnheit, -en", "habit", "Alte Gewohnheiten zu ändern ist schwer.", "Changing old habits is hard."],
  ["überfordert", "overwhelmed", "Viele Eltern fühlen sich überfordert.", "Many parents feel overwhelmed."],
  ["die Behandlung, -en", "treatment", "Die Behandlung dauert einige Wochen.", "The treatment lasts a few weeks."],
  ["ausgeglichen", "balanced, calm", "Seit ich meditiere, bin ich ausgeglichener.", "Since I've been meditating I'm calmer."]
]},
{ level: "B2", theme: "Diskutieren & Argumentieren", icon: "💬", words: [
  ["meiner Ansicht nach", "in my view", "Meiner Ansicht nach ist das übertrieben.", "In my view that's exaggerated."],
  ["ich bin davon überzeugt, dass …", "I'm convinced that …", "Ich bin davon überzeugt, dass es funktioniert.", "I'm convinced it will work."],
  ["einerseits … andererseits", "on the one hand … on the other", "Einerseits ist es teuer, andererseits sehr praktisch.", "On the one hand it's expensive, on the other very practical."],
  ["das Argument, -e", "argument (reason)", "Das ist ein überzeugendes Argument.", "That's a convincing argument."],
  ["zustimmen", "to agree", "Da kann ich Ihnen nur zustimmen.", "I can only agree with you there."],
  ["widersprechen", "to contradict, disagree", "Da muss ich Ihnen widersprechen.", "I have to disagree with you there."],
  ["der Standpunkt, -e", "point of view", "Ich verstehe Ihren Standpunkt.", "I understand your point of view."],
  ["abwägen", "to weigh up", "Man muss die Vor- und Nachteile abwägen.", "You have to weigh up the pros and cons."],
  ["berücksichtigen", "to take into account", "Man sollte auch die Kosten berücksichtigen.", "One should also take the costs into account."],
  ["zusammenfassend", "in summary", "Zusammenfassend lässt sich sagen, dass …", "In summary it can be said that …"],
  ["darüber hinaus", "furthermore", "Darüber hinaus spart man Zeit.", "Furthermore you save time."],
  ["im Gegensatz zu", "in contrast to", "Im Gegensatz zu früher arbeiten viele von zu Hause.", "In contrast to the past many people work from home."],
  ["es kommt darauf an", "it depends", "Ob das sinnvoll ist, kommt darauf an.", "Whether it makes sense depends."],
  ["eine Rolle spielen", "to play a role", "Der Preis spielt eine große Rolle.", "The price plays a big role."]
]}
);
