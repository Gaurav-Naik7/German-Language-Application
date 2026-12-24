/* =========================================================
   Schnell Deutsch – Pro: account sign-up / sign-in (Firebase)
   Pro sections: everything for B1 and B2 (grammar, vocabulary, stories,
   listening, speaking, plan, Exam Center, mock exams) and the A2 mock exams.
   Everything else stays open without an account.
   The Firebase config comes from js/firebase-config.js, which is
   not in the repo: the deploy workflow writes it from the
   FIREBASE_CONFIG repository secret. An optional appCheckSiteKey
   in that config (reCAPTCHA v3 site key) turns on Firebase App Check.
   The Pro content is not part of the site: after sign-in it is
   loaded from Firestore (collection proContent, readable only when
   signed in) and filled into the catalog (DL.applyProContent).
   ========================================================= */
(function () {
  'use strict';
  const DL = window.DL;
  const { $, esc } = DL;

  const PRO_EXAM_LEVELS = ['A2', 'B1', 'B2'];
  const PRO_TOPIC_LEVELS = DL.PRO_LEVELS; // B1, B2: every page of these levels
  DL.isProTopic = t => !!t && PRO_TOPIC_LEVELS.includes(t.level);
  DL.isProExam = key => PRO_EXAM_LEVELS.includes(DL.examLevel(key));
  DL.isProExamLevel = lvl => PRO_EXAM_LEVELS.includes(lvl);
  /* called at the top of a level page: for B1/B2 without the Pro content, show the
     sign-in (or loading) page instead and return true; again() reopens the page */
  DL.proLevelGate = (lvl, again) => {
    if (!DL.isProLevel(lvl) || DL.proReady()) return false;
    DL.proGate(again);
    return true;
  };

  const SITE_URL = 'https://gaurav-naik7.github.io/German-Language-Application/';
  /* content: none | loading | ready | error (the Pro content from Firestore) */
  const pro = DL.pro = { enabled: false, ready: false, user: null, busy: false, content: 'none' };
  /* Firebase sign-in needs a web address: it does not run when index.html is opened as a local file */
  const isLocalFile = location.protocol === 'file:';
  DL.isPro = () => !!pro.user;
  DL.proReady = () => !!pro.user && pro.content === 'ready';
  /* first name for greetings: display name, else the part of the email before @ */
  DL.proName = () => {
    const u = pro.user;
    if (!u) return '';
    return (u.displayName || '').trim().split(/\s+/)[0] || (u.email || '').split('@')[0];
  };
  /* small "PRO" pill for locked items, only while signed out */
  DL.proPill = locked => locked && !pro.user ? '<span class="pro-pill" title="Free account needed">PRO</span>' : '';
  /* the signed-in user's Firebase ID token (Firebase renews it when needed), or null. It proves the
     sign-in to our own servers, e.g. the Schreiben feedback (server/auth.js checks it). */
  DL.authToken = () => pro.user && typeof pro.user.getIdToken === 'function' ? pro.user.getIdToken() : Promise.resolve(null);

  let auth = null, db = null;
  try {
    if (!isLocalFile && window.firebase && window.FIREBASE_CONFIG) {
      const cfg = Object.assign({}, window.FIREBASE_CONFIG);
      const appCheckKey = cfg.appCheckSiteKey;
      delete cfg.appCheckSiteKey;
      firebase.initializeApp(cfg);
      /* App Check: Firebase only answers requests from this website (blocks scripts that copy
         content with the config). On localhost a debug token is printed in the console: add it
         in Firebase console → App Check → Manage debug tokens. */
      if (appCheckKey && firebase.appCheck) {
        if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
        firebase.appCheck().activate(new firebase.appCheck.ReCaptchaV3Provider(appCheckKey), true);
      }
      auth = firebase.auth();
      db = firebase.firestore();
      pro.enabled = true;
      auth.onAuthStateChanged(u => {
        const first = !pro.ready || !pro.enabled; // also when the 10 s fallback gave up too early
        pro.ready = true;
        pro.enabled = true;
        if (pro.busy) return; // sign-up in progress: it routes itself when done
        const changed = (u && u.uid) !== (pro.user && pro.user.uid);
        setUser(u);
        if ((first || changed) && DL.route) DL.route();
      });
    }
  } catch (e) { console.error('Firebase init failed', e); pro.enabled = false; }
  if (!pro.enabled) pro.ready = true;
  else setTimeout(() => { // no answer from Firebase (blocked or offline): stop waiting
    if (pro.ready) return;
    pro.enabled = false;
    pro.ready = true;
    if (DL.route) DL.route();
  }, 10000);

  const proCounts = () => ({
    exams: Object.keys(DL.EXAMS).filter(DL.isProExam).length,
    topics: DL.TOPICS.filter(DL.isProTopic).length,
    words: DL.PRO_LEVELS.reduce((a, L) => a + DL.wordCount(L), 0),
    stories: DL.STORIES.filter(s => DL.isProLevel(s.level)).length
  });

  /* signed in: load the Pro content; signed out: remove it again */
  let ticket = 0;
  function setUser(u) {
    pro.user = u;
    if (u) return loadContent();
    ticket++; // a load still running is ignored
    if (pro.content !== 'none') DL.resetProContent();
    pro.content = 'none';
  }
  function loadContent() {
    if (!db || pro.content === 'loading' || pro.content === 'ready') return;
    const my = ++ticket;
    pro.content = 'loading';
    db.collection('proContent').get().then(snap => {
      if (my !== ticket) return;
      DL.applyProContent(snap.docs.map(d => JSON.parse(d.data().data)));
      pro.content = 'ready';
    }).catch(e => {
      if (my !== ticket) return;
      console.error('Pro content could not be loaded', e);
      pro.content = 'error';
    }).then(() => {
      // re-render only a Pro page that is waiting for the content, never a page in use
      if (my === ticket && document.querySelector('#main .pro-wait') && DL.route) DL.route();
    });
  }

  /* router helper: render the page if signed in, otherwise show the sign-up / sign-in page */
  DL.proGate = render => {
    if (pro.user) {
      if (pro.content === 'ready') return render();
      if (pro.content === 'error') {
        $('#main').innerHTML = `<div class="card pro-wait"><p>The Pro content could not be loaded. Check your internet connection and try again.</p>
          <button class="btn primary" id="proRetry">Try again</button></div>`;
        $('#proRetry').onclick = () => { pro.content = 'none'; DL.route(); };
        return;
      }
      $('#main').innerHTML = `<div class="card pro-wait"><p class="muted">Loading the Pro content…</p></div>`;
      loadContent();
      return;
    }
    if (!pro.ready) {
      $('#main').innerHTML = `<div class="card pro-wait"><p class="muted">Checking your account…</p></div>`;
      return;
    }
    showAuth(true);
  };

  /* #/pro: account page */
  DL.showPro = () => pro.user ? showAccount() : (pro.ready ? showAuth(false) : DL.proGate(() => {}));

  function showAccount() {
    const u = pro.user;
    const c = proCounts();
    $('#main').innerHTML = DL.pageHead(DL.icon('star'), 'Pro account', '', '', 'Pro account') + `
      <div class="card pro-account">
        <p>Signed in as <b>${esc(u.displayName || u.email)}</b>${u.displayName ? ` <span class="muted">· ${esc(u.email)}</span>` : ''}</p>
        <p class="muted">Your account opens everything for B1 and B2 (${c.topics} grammar topics, ${c.words} words, ${c.stories} stories, listening, speaking and your study plan) and ${c.exams} mock exams for A2, B1 and B2.</p>
        <div class="actions">
          <a class="btn primary" href="#/prep/B1">${DL.icon('graduation-cap')} Exam Center</a>
          <a class="btn" href="#/grammar/B1">${DL.icon('book-open-text')} B1 grammar</a>
          <button class="btn ghost" id="proOut">Sign out</button>
        </div>
      </div>
      <div class="card pro-delete" id="proDel">
        <p class="muted">Your data and rights: <a href="privacy.html">Privacy Policy</a></p>
        <button type="button" class="btn ghost danger" id="proDelOpen">Delete my account</button>
      </div>`;
    $('#proOut').onclick = () => auth.signOut();
    $('#proDelOpen').onclick = showDelete;
  }

  /* delete account: removes the profile document (users/{uid}) and the sign-in.
     Always asks for the password again: Firebase only deletes after a recent sign-in,
     and it keeps someone else at an unattended computer from deleting the account. */
  function showDelete() {
    const box = $('#proDel');
    box.innerHTML = `
      <h3>Delete my account</h3>
      <p>This deletes your name, email address, contact number and sign-in for good. You will lose access to the Pro sections. This cannot be undone.</p>
      <p class="muted small">Your learning progress is stored in this browser, not in your account, so it stays here. You can remove it under Settings → Reset all progress.</p>
      <form id="pDelForm" novalidate>
        <label>Enter your password to confirm
          <input id="pDelPass" type="password" autocomplete="current-password" required></label>
        <p class="pro-msg" id="pMsg" role="alert"></p>
        <div class="actions">
          <button type="submit" class="btn danger-solid" id="pGo">Delete my account for good</button>
          <button type="button" class="btn" id="pDelCancel">Cancel</button>
        </div>
      </form>`;
    $('#pDelPass').focus();
    $('#pDelCancel').onclick = showAccount;
    $('#pDelForm').onsubmit = e => { e.preventDefault(); deleteAccount(); };
  }

  async function deleteAccount() {
    const u = auth && auth.currentUser;
    const pass = $('#pDelPass').value;
    if (!u) return msg('You are not signed in any more. Please reload the page.');
    if (!pass) return msg('Please enter your password.');
    busy(true); msg('');
    pro.busy = true; // the sign-out that follows routes from here
    try {
      await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, pass));
      await db.collection('users').doc(u.uid).delete();
      await u.delete();
    } catch (e) {
      console.error(e);
      pro.busy = false;
      busy(false);
      return msg(e && e.code && e.code.startsWith('auth/') ? errText(e)
        : 'Your account could not be deleted. Please try again, or write to us and we will delete it for you.');
    }
    pro.busy = false;
    setUser(null); // the auth listener then sees no change and does not re-render
    $('#main').innerHTML = DL.pageHead(DL.icon('star'), 'Account deleted', '', '', 'Pro account') + `
      <div class="card">
        <p>Your account and the details stored with it have been deleted.</p>
        <div class="actions"><a class="btn primary" href="#/">Go to the overview</a></div>
      </div>`;
  }

  function showAuth(gated) {
    const c = proCounts();
    $('#main').innerHTML = DL.pageHead(DL.icon('star'), gated ? 'This is a Pro section' : 'Pro account',
      'Create a free account to open the Pro sections. If you already have one, sign in.', '', 'Pro') + `
      <div class="pro-wrap">
        <div class="card pro-what">
          <h3>Pro sections</h3>
          <ul>
            <li>${DL.icon('graduation-cap')} <b>${c.exams} mock exams</b> for A2, B1 and B2, including single-part training</li>
            <li>${DL.icon('book-open-text')} <b>Everything for B1 and B2</b>: ${c.topics} grammar topics, ${c.words} words, ${c.stories} stories, listening, speaking, and your study plan</li>
          </ul>
          <p class="muted small">Everything for A1, and everything for A2 except its mock exams, stays open without an account.</p>
        </div>
        <div class="card pro-form">
          ${pro.enabled ? `<div class="pro-tabs" role="tablist">
            <button type="button" data-m="up" class="active">Create account</button>
            <button type="button" data-m="in">Sign in</button>
          </div>
          <form id="proForm" novalidate></form>` :
          (isLocalFile
            ? `<p>Pro sign-in works on the website. Open <a href="${SITE_URL}">${SITE_URL.replace('https://', '')}</a> to create an account or sign in.</p>`
            : `<p>Sign-in isn't available right now. Check your internet connection and reload the page.</p>`)}
        </div>
      </div>`;
    if (!pro.enabled) return;
    let mode = 'up';
    const tabs = document.querySelectorAll('.pro-tabs button');
    tabs.forEach(b => b.onclick = () => {
      mode = b.dataset.m;
      tabs.forEach(x => x.classList.toggle('active', x === b));
      renderForm(mode);
    });
    renderForm(mode);
  }

  function renderForm(mode) {
    const f = $('#proForm');
    const field = (id, label, type, ac, extra = '') =>
      `<label>${label}<input id="${id}" type="${type}" autocomplete="${ac}" ${extra}></label>`;
    f.innerHTML = (mode === 'up'
      ? field('pName', 'Name', 'text', 'name', 'maxlength="100" required') +
        field('pEmail', 'Email', 'email', 'email', 'required') +
        field('pPhone', 'Contact number', 'tel', 'tel', 'maxlength="30" placeholder="+91 98765 43210" required') +
        field('pPass', 'Password <small class="muted">(at least 6 characters)</small>', 'password', 'new-password', 'minlength="6" required') +
        `<label class="pro-consent"><input id="pConsent" type="checkbox" required> <span>I am 18 or older and agree that Schnell Deutsch stores my name, email and contact number for my account, as described in the <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>`
      : field('pEmail', 'Email', 'email', 'email', 'required') +
        field('pPass', 'Password', 'password', 'current-password', 'required') +
        `<button type="button" class="pro-link" id="pForgot">Forgot password?</button>`) +
      `<p class="pro-msg" id="pMsg" role="alert"></p>
      <button type="submit" class="btn primary big" id="pGo">${mode === 'up' ? 'Create account' : 'Sign in'}</button>`;
    f.onsubmit = e => { e.preventDefault(); mode === 'up' ? signUp() : signIn(); };
    // consent is mandatory: the button stays disabled until the box is ticked
    const cb = $('#pConsent');
    if (cb) {
      const sync = () => { $('#pGo').disabled = !cb.checked; };
      cb.onchange = sync;
      sync();
    }
    const fg = $('#pForgot');
    if (fg) fg.onclick = forgot;
  }

  const val = id => ($('#' + id) ? $('#' + id).value.trim() : '');
  function msg(text, ok) {
    const m = $('#pMsg');
    if (!m) return;
    m.textContent = text;
    m.classList.toggle('ok', !!ok);
  }
  function busy(on) {
    const b = $('#pGo');
    if (b) b.disabled = on;
  }
  const ERRORS = {
    'auth/email-already-in-use': 'An account with this email already exists. Use "Sign in" instead.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/weak-password': 'The password needs at least 6 characters.',
    'auth/invalid-credential': 'Email or password is wrong.',
    'auth/invalid-login-credentials': 'Email or password is wrong.',
    'auth/wrong-password': 'Email or password is wrong.',
    'auth/user-not-found': 'Email or password is wrong.',
    'auth/too-many-requests': 'Too many attempts. Please wait a few minutes and try again.',
    'auth/network-request-failed': 'No connection. Check your internet and try again.'
  };
  const errText = e => ERRORS[e && e.code] || 'Something went wrong. Please try again.';

  async function signUp() {
    const name = val('pName'), email = val('pEmail'), phone = val('pPhone'), pass = $('#pPass').value;
    if (!name) return msg('Please enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return msg('Please enter a valid email address.');
    if (!/^\+?[0-9 ()\-]{6,30}$/.test(phone) || phone.replace(/\D/g, '').length < 6) return msg('Please enter a valid contact number (digits, spaces and + only).');
    if (pass.length < 6) return msg('The password needs at least 6 characters.');
    if (!$('#pConsent').checked) return msg('Please tick the box to confirm you are 18 or older and agree that your details are stored.');
    busy(true); msg('');
    pro.busy = true;
    let cred = null;
    try {
      cred = await auth.createUserWithEmailAndPassword(email, pass);
      await cred.user.updateProfile({ displayName: name });
      await db.collection('users').doc(cred.user.uid).set({
        name, email: cred.user.email, phone, consent: true,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    } catch (e) {
      console.error(e);
      // if the account was created but the details could not be saved, remove it so sign-up can be retried
      if (cred && cred.user) { try { await cred.user.delete(); } catch (_) { /* ignore */ } }
      pro.busy = false;
      busy(!$('#pConsent').checked);
      return msg(e && e.code && e.code.startsWith('auth/') ? errText(e) : 'Your details could not be saved. Please try again.');
    }
    pro.busy = false;
    setUser(auth.currentUser);
    DL.route();
  }

  async function signIn() {
    const email = val('pEmail'), pass = $('#pPass').value;
    if (!email || !pass) return msg('Please enter your email and password.');
    busy(true); msg('');
    try { await auth.signInWithEmailAndPassword(email, pass); }
    catch (e) { busy(false); msg(errText(e)); }
  }

  async function forgot() {
    const email = val('pEmail');
    if (!/^\S+@\S+\.\S+$/.test(email)) return msg('Enter your email above first, then click "Forgot password?".');
    try {
      await auth.sendPasswordResetEmail(email);
      msg('If an account exists for this email, a link to reset the password is on its way.', true);
    } catch (e) {
      msg(e && e.code === 'auth/user-not-found'
        ? 'If an account exists for this email, a link to reset the password is on its way.'
        : errText(e), e && e.code === 'auth/user-not-found');
    }
  }
})();
