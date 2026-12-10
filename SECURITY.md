# Security policy

Lights Off is a static web page: no server, no accounts, no data sent anywhere while you play. What the game remembers (the language, your profile, the stars and the levels you started) stays in your browser, in `localStorage`.

## Supported version

Only the latest version, the one published at <https://nsalin.github.io/toc_game/>, receives fixes.

## Reporting a problem

Please report security problems privately, not in a public issue: open the repository's **Security** tab and choose **Report a vulnerability**. If that option is not available, write to the author on [LinkedIn](https://www.linkedin.com/in/alinstelian/). You can expect an answer within a week.

For anything else (a bug, a typo, an idea), open an [issue](https://github.com/nsalin/toc_game/issues).

## What is in place

- Text is always inserted as text, never parsed as HTML (`js/ui/dom.js`); the code has no `innerHTML` and no `eval`.
- A Content Security Policy (`index.html`) lets the page run and load only its own files.
- Saved data is checked when it is read back; anything unexpected is ignored, and a saved level that no longer fits the game is dropped.
- No runtime dependencies, no third-party scripts, no tracking. The development tools (ESLint, Playwright, axe-core) are kept up to date by Dependabot.
- Every change runs the unit tests, the browser tests (including the policy above) and an accessibility check.
