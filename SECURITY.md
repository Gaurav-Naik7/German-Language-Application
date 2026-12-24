# Security

## Reporting a problem

Please report security problems privately through GitHub: this repository's **Security** tab → **Report a vulnerability**. Do not open a public issue for them. You will get an answer as soon as possible; please give a reasonable time for a fix before telling others.

Helpful in a report: what an attacker could do, the steps to reproduce it, and the page or file concerned.

## Scope

- The website (`index.html`, `privacy.html`, `css/`, `js/`) and its Content-Security-Policy.
- The Firestore security rules (`firestore.rules`): access to accounts and to Pro content.
- The deploy workflows (`.github/workflows/`) and the scripts they run (`scripts/`).

Not in scope: reports that only show that the Firebase web config (`apiKey` etc.) is visible in the browser (it is public by design; the rules and App Check protect the data), missing headers that GitHub Pages does not allow to set, and denial-of-service through very high traffic.

## How the project is protected

See "Security" and "Checks and tests" in `README.md`.
