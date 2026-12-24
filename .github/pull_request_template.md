## What changes

<!-- One or two sentences: what and why. -->

## Checklist

- [ ] `npm run check` passes (the commit hook runs it; GitHub runs it again).
- [ ] Content: answers checked, original wording (nothing copied from official papers), no pass/fail or "like the real exam" claims.
- [ ] Pro content edited? Ran `node scripts/build-pro-catalog.js`; nothing from `pro-content/` added to `index.html`.
- [ ] Interface: icons with `DL.icon(...)` (no emoji), colours from the tokens in `css/style.css`; checked on a phone-sized screen.
- [ ] New data collected or new external service? `privacy.html` and the Content-Security-Policy in `index.html` updated.
- [ ] `firestore.rules` changed? Tests in `tests/rules.test.js` updated, and the rules published in the Firebase console after merging.
- [ ] No keys, tokens or personal data in the change (they go in repository secrets or variables).
