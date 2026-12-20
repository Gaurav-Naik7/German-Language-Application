# Deutsch Unlocked – Learn German A1–B2, with exam preparation

An offline app for people who **need** to pass a German exam. It prepares for the Goethe-Zertifikat A1, A2, B1 and B2. It combines the learning (grammar, vocabulary, stories, listening, speaking) with **exam preparation built around your exam date**. It runs in any modern browser and needs no installation or server. Your progress is saved in the browser on this PC.

## Start it

- Double-click **`Start Deutsch Unlocked.bat`**, or
- double-click **`index.html`** (opens in Edge, Chrome or Firefox).

Edge or Chrome is recommended. They have the best German voices, and only they support speech recognition, which also needs an internet connection. Everything else works offline.

## What's inside

| Section | What it does |
|---|---|
| 🧭 **Overview** | The start page: what the app does, the four levels with their content (grammar topics, words, mock exams, exam parts, stories) and your readiness. From here you set, switch or continue your exam goal. The logo always leads here. |
| 🏠 **Today** | Your exam plan: which exam (A1–B2), the exam date and your daily time; change or remove the goal at any time. The home page then shows a **countdown**, the current **study phase** (Foundation → Exam technique → Final sprint), an **exam-readiness score** per skill (Lesen, Hören, Schreiben, Sprechen from your mock results, plus grammar and vocabulary) against the 60% pass line, and **today's plan**: 4 short tasks that adapt to your weakest skill. |
| 🎓 **Exam Center** | Per level: the two full mock exams, **single-part training** (every Teil of every mock as a short focused session, e.g. only B1 Lesen Teil 2) and the format at a glance. |
| 📋 **Strategies & phrases** | Per level: the format, how to approach each module and a **phrase toolkit (Redemittel)** for writing and speaking with audio. |
| 📈 **Progress** | The former dashboard: daily goal ring, streak, Word of the Day, progress from A1 to B2, 4-week activity heatmap. |
| ⚡ **Daily Mix** | A short mixed session: weak grammar topics, vocabulary that is due, items from your mistake notebook and a bit of listening. Mixing topics (*interleaving*) makes learning stick. |
| 📘 **Grammar** | **36 topics** (A1: 11 · A2: 9 · B1: 9 · B2: 7), including **Die vier Fälle** (when to use which case: lists of the case prepositions and verbs) and **Satzbau** (sentence construction: verb positions, the Mittelfeld order, combining clauses). Each **Learn** tab starts with **🧭 Understand it first**: the core idea, *when* the rule applies (with examples you can listen to), the word lists you need (prepositions, verbs …), a step-by-step method and typical mistakes. Then come the tables and ~12 examples with audio and translation, three exercise levels (**🟢 Leicht · 🟡 Mittel · 🔴 Schwer**) and a **game**. |
| 🃏 **Vocabulary** | 24 themed decks (~340 words with article, plural and example sentence). Modes: flashcards with spaced repetition (Leitner boxes), reverse cards, quiz, spelling dictation, memory and an article sorting game. |
| 📖 **Stories** | 8 illustrated stories (2 per level), read aloud with sentence highlighting, translation, listen-only mode, word help on click, and a quiz at the end. |
| 🎧 **Listening** | Numbers, prices, times, phone numbers, timetables, the clock, and dictation of sentences from your level. |
| 🎤 **Speaking** | Shadowing (listen and repeat) and question-and-answer drills with model answers. Uses speech recognition if available, otherwise you record yourself and compare. |
| 📒 **Mistakes** | Every wrong answer is saved and can be practised again until you get it right. |
| 🏆 **Challenges** | A boss fight per level (mixed medium and hard questions, 25 seconds each, 3 lives) and a Blitz round across all topics. |
| 🧪 **Mock exams** | **Two complete mock exams per level (A1, A2, B1, B2)**, eight in total, each with Lesen, Hören, Schreiben and Sprechen. They follow the publicly documented exam format: the same parts, task types, number of items, timing and replay rules (e.g. B1 Hören 10/5/7/8 items, B2 Lesen 9/6/6/6/3). **All texts and tasks are original.** Exam conditions mode adds a countdown timer and limits how often you can play the audio. |
| 🗺️ **Study guide** | The CEFR levels, the grammar topics of each level and the learning methods behind the app. |
| ⭐ **Pro** | **Everything for B1 and B2** (grammar, vocabulary, stories, listening, speaking, study plan, Exam Center, strategies, mock exams) and the **A2 mock exams** open with a free account (name, email, contact number, password). A1, and A2 apart from its mock exams, is open without an account. Sign-in works on the website, not when `index.html` is opened as a local file. |
| ⚙️ **Settings** | Your level, daily goal, speech speed (exam goal and date: 🎯 *Exam goal*); export and import of your progress (backup or move to another PC); reset. |

### Learning principles used

- **Spaced repetition**: words come back just before you would forget them (Leitner boxes: 0, 1, 3, 7, 16, 35 days).
- **Retrieval practice**: recalling an answer strengthens memory more than rereading. That is why there are so many short quizzes.
- **Interleaving**: the Daily Mix and the challenges mix topics.
- **Comprehensible input**: stories at your level, with audio and word help.
- **Immediate feedback**: every exercise is explained, and mistakes are collected for review.
- **Motivation**: XP, levels, a streak, a daily goal, trophies and games.

## Grading

- Every exercise is scored in % and given a German school grade: **1 sehr gut** (≥92%), **2 gut** (≥81%), **3 befriedigend** (≥67%), **4 ausreichend** (≥50%), **5 mangelhaft** (≥30%), **6 ungenügend**.
- A topic is **mastered ★** when Leicht, Mittel, Schwer and the game are all at 80% or more.
- An exam module is passed at **60%**, as in the real exam.
- Reading and listening are checked automatically. **Writing and speaking cannot be judged offline.** The app checks length, greeting and closing, connectors and register (du/Sie). You then compare with the model answer and rate yourself on four criteria.

## Files

```
index.html               app shell
css/style.css            all styles
js/core.js               state, storage, XP and streak, speech, helpers
js/engines.js            exercise session (multiple choice, gaps, word order, dictation) and games
js/features.js           vocabulary, stories, listening, speaking, daily mix, mistakes, challenges
js/exam.js               mock exam engine, Exam Center, single-part training
js/plan.js               exam goal, readiness, today's plan, home page, strategies & phrases
js/app.js                navigation, router, progress page, topic pages, study guide, settings
js/pro.js                Pro accounts: sign-up / sign-in with Firebase, App Check, gate for the Pro
                         sections; loads the Pro content from Firestore after sign-in
js/firebase-config.example.js  template for js/firebase-config.js (git-ignored; written at deploy time
                         from the FIREBASE_CONFIG repository secret)
firestore.rules          Firestore security rules (users; proContent readable only when signed in)
pro-content/             Pro content (B1–B2 grammar, explanations, vocabulary and stories; A2–B2 mock
                         exams). NOT deployed:
                         uploaded to Firestore by the deploy workflow
js/data/pro_catalog.js   generated list of the Pro topics, decks, stories and exams (titles, counts,
                         structure; no content)
scripts/                 build-pro-catalog.js (regenerates the catalog), upload-pro-content.js
.github/workflows/       tests on pull requests; deploy to GitHub Pages after the tests pass
                         (uploads the Pro content, injects the analytics token and Firebase config)
tests/                   unit and content tests (npm test)
package.json             test runner setup only (jsdom); not needed to run the app
js/data/a1.js, a2.js     grammar topics A1, A2 (B1, B2: pro-content/)
js/data/explain_*.js     "Understand it first" explanations per topic (window.EXPLAIN)
js/data/vocab.js         vocabulary decks A1, A2 (B1, B2: pro-content/vocab_b1.js …)
js/data/stories.js       illustrated stories A1, A2 (B1, B2: pro-content/stories_b1.js …)
js/data/exam_a1.js …     mock exams, set 1 per level
js/data/exam_a1_2.js …   mock exams, set 2 per level
backup/v1/               the previous version of the app
```

## Adding or editing content

All content is plain JavaScript data in `js/data/`. Add an object to a list and it appears in the app automatically. The format of each file is described in a comment at the top of the file:

- **Grammar topic** (`a1.js`): `{ id, level, icon, title, summary, rules (HTML), examples: [[German, English, note]], easy: [], medium: [], hard: [], game }`.
- **Explanation** (`explain_a1.js`): `EXPLAIN[topicId] = { idea, when: [[heading, text, example]], lists: [{title, note, items}], how: [steps], mistakes: [[wrong, right, why]] }`. Optional; topics without one show only the tables.
  Exercise items:
  - multiple choice: `{ q, o: [correct, wrong…], e }`, where the first option is the correct one;
  - fill in: `{ q: "… ___ …", a: [gap1, gap2], e }`, with alternatives as an array, e.g. `a: [["wärst", "wärest"]]`;
  - word order: `{ order: "Sentence.", en, alt: [] }`.
- **Vocabulary** (`vocab.js`): `{ level, theme, icon, words: [["der Tisch, -e", "table", example, translation]] }`.
- **Story** (`stories.js`): pages with an emoji scene, text and translation; a glossary; and quiz questions.
- **Exam** (`exam_*.js`): `EXAMS[key] = { level, set, title, … modules }`; the key is the level for set 1 (`A1`) and `level-set` for further ones (`A1-2`). Modules → parts of type `rf`, `yn`, `mc`, `match`, `form`, `write` or `speak`. See the comment at the top of `js/exam.js`. To add a third set, create `exam_a1_3.js` with key `A1-3` and add its `<script>` tag to `index.html`.

**Pro content** (B1–B2 grammar, explanations, vocabulary and stories; A2–B2 exams) lives in `pro-content/` in the same format, but is not part of the site: do not add those files to `index.html`. After adding or editing a Pro file, run `node scripts/build-pro-catalog.js` (the tests fail if the catalog is out of date). The deploy uploads the content to Firestore; the app loads it after sign-in.

### Pro setup (once)

1. **Firestore rules**: paste `firestore.rules` into Firebase console → Firestore Database → Rules and publish.
2. **Upload key**: create a Google service account with only the role *Cloud Datastore User* (Google Cloud console → IAM → Service accounts), create a JSON key, save its content as the repository secret `FIREBASE_SERVICE_ACCOUNT`, then delete the downloaded file.
3. **App Check**: Firebase console → App Check → register the web app with reCAPTCHA v3 (add your domains on the reCAPTCHA site). Add the site key to the `FIREBASE_CONFIG` secret as `"appCheckSiteKey"`. Watch the App Check metrics for a few days, then press **Enforce** for Cloud Firestore and Authentication. For local testing, add the debug token printed in the browser console under App Check → Manage debug tokens.
4. **Budget alert**: Google Cloud console → Billing → Budgets & alerts, so an unusual number of reads (someone scraping) is noticed.

## Tests

Unit tests live in `tests/` and use Node's built-in test runner plus [jsdom](https://github.com/jsdom/jsdom) (a browser window in Node). They need [Node.js](https://nodejs.org) 20 or newer; the site itself still has no build step.

```
npm install      # once
npm test
```

- `tests/core.test.js`: answer checking (`DL.norm`), dates, grades, saved progress, XP and streak, best scores, mistake notebook, topic scores.
- `tests/logic.test.js`: exercise solutions, German numbers, vocabulary repetition, exam scores, readiness and today's plan.
- `tests/pro.test.js`: the site holds no Pro content (only the up-to-date catalog), and with the content loaded or removed, scores, plans and exam times stay the same.
- `tests/content.test.js`: checks every file in `js/data/` and `pro-content/`: unique ids, answer indexes in range, one answer per gap, no duplicate words per level, valid exam part types, and every data file loaded by `index.html`. Run it after adding or editing content.
- `tests/helpers/load-app.js`: loads the scripts the way `index.html` does (without `pro.js` and `app.js`) into a fresh window for each test, then fills in the Pro content (`loadApp({ pro: false })`: signed-out view).

On GitHub the tests run on every pull request to `master` (workflow `.github/workflows/test.yml`), and the deploy to GitHub Pages runs only after they pass.

## Progress and the old version

Progress is stored under the localStorage key `deutschLernen.v2`. Game scores from the first version are taken over automatically. Old fill-in and multiple-choice scores are not, because the exercises are new. The complete previous version is kept in `backup/v1/`.

## Original content

- All exam tasks, texts and recordings in this app are **original**. They follow the public format of the exams only. Official model papers and past exams are copyrighted. Do **not** copy them into the app (the local `Model Tests/` folder is excluded from git for that reason).
