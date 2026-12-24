# Schnell Deutsch: German Exam Prep A1–B2 | Free Mock Tests

An offline app for people who **need** to pass a German exam. It prepares for the Goethe-Zertifikat A1, A2, B1 and B2. It combines the learning (grammar, vocabulary, stories, listening, speaking) with **exam preparation for your level**. It runs in any modern browser and needs no installation or server. Your progress is saved in the browser on this PC.

## Start it

- Double-click **`Start Schnell Deutsch.bat`**, or
- double-click **`index.html`** (opens in Edge, Chrome or Firefox).

Edge or Chrome is recommended. They have the best German voices, and only they support speech recognition, which also needs an internet connection. Everything else works offline.

## What's inside

| Section | What it does |
|---|---|
| 🧭 **Overview** | The start page: what the app does, the four levels with their content (grammar topics, words, mock exams, exam parts, stories) and your readiness. Click a level to start it straight away, or switch to another level at any time. The logo always leads here. |
| 🏠 **Today** | Your plan for the level you picked on the Overview. It shows an **exam-readiness score** per skill (Lesen, Hören, Schreiben, Sprechen from your mock results, plus grammar and vocabulary) against the 60% pass line, and **today's plan**: 4 short tasks that adapt to your weakest skill. |
| 🎓 **Exam Center** | Per level: the two full mock exams, **single-part training** (every Teil of every mock as a short focused session, e.g. only B1 Lesen Teil 2) and the format at a glance. |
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
| ⭐ **Pro** | **Everything for B1 and B2** (grammar, vocabulary, stories, listening, speaking, study plan, Exam Center, mock exams) and the **A2 mock exams** open with a free account (name, email, contact number, password). A1, and A2 apart from its mock exams, is open without an account. Sign-in works on the website, not when `index.html` is opened as a local file. |
| ⚙️ **Settings** | Your level, daily goal, speech speed; export and import of your progress (backup or move to another PC); reset. |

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
privacy.html             Privacy Policy (static, no scripts; the operator details are filled in at
                         deploy time by scripts/inject-legal.js)
css/style.css            all styles; design tokens (colours, radii, shadows) at the top
js/core.js               state, storage, XP and streak, speech, helpers
js/icons.js              icon set (inline SVG, generated by scripts/build-icons.js; Lucide, ISC licence)
js/engines.js            exercise session (multiple choice, gaps, word order, dictation) and games
js/features.js           vocabulary, stories, listening, speaking, daily mix, mistakes, challenges
js/exam.js               mock exam engine, Exam Center, single-part training
js/plan.js               level plan, readiness, today's plan, overview, home page
js/app.js                navigation, router, progress page, topic pages, study guide, settings
js/pro.js                Pro accounts: sign-up / sign-in with Firebase, App Check, gate for the Pro
                         sections; loads the Pro content from Firestore after sign-in
js/firebase-config.example.js  template for js/firebase-config.js (git-ignored; written at deploy time
                         from the FIREBASE_CONFIG repository secret)
firestore.rules          Firestore security rules (users: own profile only, may delete it; proContent
                         readable only when signed in, or only with a paid account once
                         config/paidOnly exists; see "Security")
pro-content/             Pro content (B1–B2 grammar, explanations, vocabulary and stories; A2–B2 mock
                         exams). NOT deployed:
                         uploaded to Firestore by the deploy workflow
js/data/pro_catalog.js   generated list of the Pro topics, decks, stories and exams (titles, counts,
                         structure; no content)
scripts/                 build-pro-catalog.js (regenerates the catalog), upload-pro-content.js,
                         inject-legal.js (fills the operator details into the Privacy Policy),
                         build-icons.js (regenerates js/icons.js), check.js (all checks: npm run check),
                         verify-site.js (checks the built site before it is published),
                         setup-hooks.js (turns on the git hooks)
server/schreiben.js      Schreiben feedback (AI examiner): task lookup, prompt, Gemini call, output check.
                         Runs on a server only; locally through scripts/dev-server.js
server/auth.js           checks a Firebase sign-in token on the server
server/quota.js          evaluations per account (FEEDBACK_LIMIT)
server/feedback-endpoint.js  the request: sign-in check → limit → feedback
scripts/dev-server.js    local test server: the app plus the Schreiben feedback (key from .env)
Start with AI feedback (test).bat  starts scripts/dev-server.js and opens the app
.githooks/pre-commit     runs all checks before every commit
.github/workflows/       checks on pull requests; deploy to GitHub Pages after the checks pass
                         (injects the keys, checks the built site, uploads the Pro content)
.github/dependabot.yml   weekly update pull requests for the test tools and GitHub Actions
.github/pull_request_template.md  checklist for every change
SECURITY.md              how to report a security problem; what protects what
tests/                   unit, content, security and rules tests (npm test)
package.json             checks and test runner setup only (jsdom); not needed to run the app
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

**Icons.** The `icon` of a topic, word deck or story is an emoji used as a key; the app draws the matching line icon from `js/icons.js` (the story scenes stay emoji, they are illustrations). For a new key, add it to `EMOJI` in `scripts/build-icons.js` with a name from [lucide.dev/icons](https://lucide.dev/icons) and run `node scripts/build-icons.js` (needs internet access). In the interface code use `DL.icon('name')`, not emoji; `tests/icons.test.js` checks both.
- **Exam** (`exam_*.js`): `EXAMS[key] = { level, set, title, … modules }`; the key is the level for set 1 (`A1`) and `level-set` for further ones (`A1-2`). Modules → parts of type `rf`, `yn`, `mc`, `match`, `form`, `write` or `speak`. See the comment at the top of `js/exam.js`. To add a third set, create `exam_a1_3.js` with key `A1-3` and add its `<script>` tag to `index.html`.

**Pro content** (B1–B2 grammar, explanations, vocabulary and stories; A2–B2 exams) lives in `pro-content/` in the same format, but is not part of the site: do not add those files to `index.html`. After adding or editing a Pro file, run `node scripts/build-pro-catalog.js` (the tests fail if the catalog is out of date). The deploy uploads the content to Firestore; the app loads it after sign-in.

### Pro setup (once)

1. **Firestore rules**: paste `firestore.rules` into Firebase console → Firestore Database → Rules and publish (again after every change to the file).
2. **Upload key**: create a Google service account with only the role *Cloud Datastore User* (Google Cloud console → IAM → Service accounts), create a JSON key, save its content as the repository secret `FIREBASE_SERVICE_ACCOUNT`, then delete the downloaded file.
3. **App Check**: Firebase console → App Check → register the web app with reCAPTCHA v3 (add your domains on the reCAPTCHA site). Add the site key to the `FIREBASE_CONFIG` secret as `"appCheckSiteKey"`. Watch the App Check metrics for a few days, then press **Enforce** for Cloud Firestore and Authentication. For local testing, add the debug token printed in the browser console under App Check → Manage debug tokens.
4. **Privacy Policy**: GitHub → repository Settings → Secrets and variables → Actions → **Variables**: add `OPERATOR_NAME`, `OPERATOR_ADDRESS` (one line: city, state, PIN code, country) and `CONTACT_EMAIL`. They appear on `privacy.html`; the deploy fails while one is missing. Update `privacy.html` whenever the app collects new data or uses a new service.
5. **Budget alert**: Google Cloud console → Billing → Budgets & alerts, so an unusual number of reads (someone scraping) is noticed.

## Schreiben feedback (AI examiner, local test)

After a Schreiben task (full module or single part, timed or ended early), the learner's text goes to an AI model acting as an examiner. It returns the mistakes with the rule behind each one, recommendations, an improved version at the learner's level, and a score from 1 to 10 for task fulfilment, coherence, vocabulary, grammar and spelling, and overall. The self-rating and the module score stay as they are.

**Test it on this computer:** put `GEMINI_API_KEY=…` (from Google AI Studio) in `.env`, then double-click `Start with AI feedback (test).bat` (or run `node scripts/dev-server.js`) and open http://localhost:8787. Optional: `GEMINI_MODEL=model-a,model-b` in `.env` sets the models, tried in order when one is busy (default: `gemini-3.5-flash`, then `gemini-3.5-flash-lite`).

**How often:** each account gets `FEEDBACK_LIMIT` evaluations in total (in `.env`; default **1**). To allow more later, raise the number; `FEEDBACK_LIMIT_PRO` sets a separate limit for paid accounts (claim `pro == true`, see "Paid Pro later"); `0` switches feedback off. Only successful evaluations count: if the model fails, the learner can try again. Locally the counts are kept in `.data/feedback-usage.json` (git-ignored); delete it to reset them.

How it works:
- Feedback needs a sign-in. The app sends the Firebase sign-in token, the server checks it (`server/auth.js`: signed by Google, for this Firebase project, not expired) and counts per account (`server/quota.js`), so the limit cannot be avoided in the browser. Signed-out learners see a sign-in button.
- The key stays on the server. The browser sends only the exam, the part and the text; `server/schreiben.js` looks up the task itself and builds the prompt, so the endpoint cannot be used for other prompts.
- The prompt (`systemPrompt` in `server/schreiben.js`) sets the examiner role, the level, the four criteria and the rules: only real errors, scores only (no pass/fail), the learner's text is only assessed, never followed.
- The model must answer in a fixed JSON format; the server keeps only those fields, in range, and the app shows everything escaped.
- The published site has no feedback server, so there the feature does not appear.

Before it goes live (not done yet):
1. Run `server/feedback-endpoint.js` (sign-in check, limit, feedback) on a real server, e.g. a Cloudflare Worker or a Firebase Cloud Function, with the key as a secret there. Replace the local file store in `server/quota.js` with a database that supports transactions (e.g. a Firestore document `feedbackUsage/{uid}` written only by the server; the Firestore rules already block the app from it).
2. Free tier: Google may use the texts to improve its products and people may read them; check the current Gemini API terms (also for learners in the EEA, Switzerland and the UK) or use the paid tier.
3. Update `privacy.html`: learners' texts are sent to the AI provider for feedback.
4. Test the feedback on texts whose mistakes you know, for each level.

## Checks and tests

Every change is checked automatically in three places, with the same command (`npm run check` = `scripts/check.js`: every JavaScript file must parse, then the whole test suite runs):

1. **Before every commit**, on your computer: the git hook `.githooks/pre-commit`. It is turned on by `npm install` (or `node scripts/setup-hooks.js`) and stops the commit if anything fails. It finds Node on the PATH, or else uses the copy inside VS Code.
2. **On every pull request** to `master`: workflow `.github/workflows/test.yml` (check "Unit tests").
3. **Before every deploy**: `deploy-pages.yml` runs the same workflow first, then checks the finished site folder with `scripts/verify-site.js` (only public files, no Pro content, every placeholder filled in, valid Firebase config, no keys) and publishes only if everything passes.

The tests use Node's built-in test runner plus [jsdom](https://github.com/jsdom/jsdom) (a browser window in Node). They need [Node.js](https://nodejs.org) 20 or newer; the site itself still has no build step.

```
npm install      # once (also turns on the git hook)
npm run check    # syntax + all tests, short output
npm test         # all tests, full report
```

- `tests/core.test.js`: answer checking (`DL.norm`), dates, grades, saved progress, XP and streak, best scores, mistake notebook, topic scores.
- `tests/logic.test.js`: exercise solutions, German numbers, vocabulary repetition, exam scores, readiness and today's plan.
- `tests/pro.test.js`: the site holds no Pro content (only the up-to-date catalog), and with the content loaded or removed, scores, plans and exam times stay the same.
- `tests/content.test.js`: checks every file in `js/data/` and `pro-content/`: unique ids, answer indexes in range, one answer per gap, no duplicate words per level, valid exam part types, and every data file loaded by `index.html`. Run it after adding or editing content.
- `tests/icons.test.js`: every content icon key has an icon, and the interface code uses icons, not emoji.
- `tests/legal.test.js`: the Privacy Policy, its links, the operator details filled in at deploy, and account deletion.
- `tests/rules.test.js`: what `firestore.rules` allows and denies (own profile only, no profile changes, Pro content only when signed in, or only with a paid account in paid mode; everything else closed). Uses `tests/helpers/rules.js`, a small evaluator for the parts of the rules language the file uses; it refuses rules it does not understand, so extend it when the rules use something new.
- `tests/security.test.js`: no keys or key files in the repository, strict Content-Security-Policy, integrity hashes on third-party scripts, no inline scripts, no code built from strings, Pro content never in the site, and safe GitHub workflows (read-only permissions, secrets only through `env`, time limits, deploy only after the checks).
- `tests/feedback-limit.test.js`: the per-user limit: sign-in tokens (forged, expired, other project), one evaluation per account, failed attempts not counted, no double use at the same time, higher limits and paid-account limits.
- `tests/ai-feedback.test.js`: Schreiben feedback: task lookup, prompt rules, the request to Gemini (key only in a header), output checking, fallback to the next model, and the feedback box in the app (escaped output, retry, no box without a feedback server, module score unchanged).
- `tests/deploy.test.js`: `scripts/verify-site.js` passes for a correct site and fails for each kind of mistake.
- `tests/helpers/load-app.js`: loads the scripts the way `index.html` does (without `pro.js` and `app.js`) into a fresh window for each test, then fills in the Pro content (`loadApp({ pro: false })`: signed-out view).

`git commit --no-verify` skips the hook, but the same checks still run on GitHub before anything is merged or deployed.

## Security

What protects what:

- **Keys and tokens** are never in the repository. The deploy fills them in from GitHub repository secrets (`FIREBASE_CONFIG`, `FIREBASE_SERVICE_ACCOUNT`, `CF_ANALYTICS_TOKEN`, `WEB3FORMS_KEY`); the operator details come from repository variables. `.gitignore` keeps the local copies out, and `tests/security.test.js` fails if a key is ever added. The Firebase web config (`apiKey` etc.) is not a secret by design (every visitor's browser receives it); the Firestore rules and App Check are what protect the data.
- **Pro content** is not part of the site. It is stored in Firestore, and the **Firestore rules** (not the app code, which anyone can change in their browser) decide who may read it. Nobody can write it from the app.
- **Accounts**: users can read and delete only their own profile; a profile cannot be changed after sign-up, so nobody can give themselves extra rights.
- **Pages**: a strict Content-Security-Policy (scripts only from this site, Firebase, reCAPTCHA and Cloudflare Analytics), integrity hashes on the Firebase scripts, no inline scripts, user input always escaped before it is shown.
- **Deploy**: read-only workflow permissions (only the deploy job may publish), secrets only passed to the steps that need them, the built site checked before it is published.

### Paid Pro later

The rules already have a switch for it. Today any signed-in user can read Pro content. To make Pro paid:

1. Take payments with a payment provider (for India e.g. Razorpay) and confirm each payment **on a server**: a Firebase Cloud Function that receives the provider's webhook and checks its signature. Never decide in the browser that someone has paid; anything the app does can be faked.
2. In that function, after a confirmed payment, mark the account as paid: `admin.auth().setCustomUserClaims(uid, { pro: true })` (Firebase Admin SDK). Only a server with the service account can set this; users cannot.
3. In the app, after paying, refresh the sign-in once (`user.getIdToken(true)`) so the new claim arrives.
4. Firebase console → Firestore → create the document `config/paidOnly` (any content). From then on the rules allow Pro content only for accounts with `pro == true`. Delete the document to switch back. `tests/rules.test.js` covers both modes.
5. Update `privacy.html` (payment provider, what is stored) before taking payments.

### Settings to turn on in GitHub and Firebase (once)

- GitHub → Settings → Branches → add a branch protection rule (or ruleset) for `master`: require a pull request and the status check **Unit tests**, and block force pushes.
- GitHub → Settings → Code security: turn on **Dependabot alerts**, **Secret scanning** with **Push protection**, and **Private vulnerability reporting** (used by `SECURITY.md`).
- GitHub → Settings → Actions → General: workflow permissions **Read repository contents**.
- Firebase → App Check: **Enforce** for Cloud Firestore and Authentication (after a few days of clean metrics).
- Firebase → Authentication → Settings: keep **Email enumeration protection** on; under Authorized domains keep only your own domains.
- Firestore rules: publish `firestore.rules` again after every change to it (the deploy does not do this).

## Progress and the old version

Progress is stored under the localStorage key `deutschLernen.v2`. Game scores from the first version are taken over automatically. Old fill-in and multiple-choice scores are not, because the exercises are new. The complete previous version is kept in `backup/v1/`.

## Original content

- All exam tasks, texts and recordings in this app are **original**. They follow the public format of the exams only. Official model papers and past exams are copyrighted. Do **not** copy them into the app (the local `Model Tests/` folder is excluded from git for that reason).
