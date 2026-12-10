# How Lights Off is built

Lights Off is a single page with no server and no build step: `index.html` loads classic scripts in a fixed order, and each one adds itself to one global object, `SL`. Classic scripts (not ES modules) let the game run when it is opened straight from the file, where browsers block modules. Every file that does not touch the page also exports itself to Node (`if (typeof module !== 'undefined' && module.exports)`), so the tests load the very same files.

## The layers

| Layer | Files | What it does |
|---|---|---|
| Data | `js/data/*.js` | the student groups, the cards (with their assumptions and sources), the levels, the level 1 chain, the events, the GreenToC rubric and the hidden solutions; every text as `{ ro, en, es }` |
| Engine | `js/engine/sim.js`, `explain.js`, `score.js`, `puzzle.js` | the simulation of a quarter, what each card contributed, the result, rubric and diagnosis, and the level 1 puzzle; pure functions, no page access |
| Game | `js/game.js`, `progress.js`, `player.js`, `export.js`, `solution.js`, `resume.js` | a playthrough (picks, predictions, marks), the best stars, the profile, the one-page Theory of Change, the hidden solutions, the saved levels and the page addresses |
| Texts | `js/i18n.js`, `js/storage.js` | the interface texts and the number and money formats of each language; the settings kept in `localStorage` |
| Interface | `js/ui/*.js`, `js/main.js` | the screens, built with `SL.ui.dom.h()`; the application state, the player’s actions and the rendering |

The engine never calls the interface, and nothing below `js/ui/` touches the page, which is why the Node tests can play whole levels.

## One action, from click to screen

1. A button calls an action of `SL.app.actions` (`main.js`), for example `play()`.
2. The action calls the game (`SL.game.play(session)`), which asks the engine for the next state; states are copied, never changed in place.
3. The action notes the step (`['play', cards, prediction]`) and calls `render()`.
4. `render()` rebuilds the screen from the state, keeps the focus and the scroll where they were, saves the level and updates the address.

## Saved levels and addresses (`resume.js`)

A level is not saved as a snapshot of its state but as the list of the player’s choices. On load the list is played again through the engine, which has no randomness, so the game comes back exactly as it was; a list that no longer fits the game (an older version, a changed level) is dropped and the level starts again. The address names the page: `#level-3`, `#level-7/export`, `#profile`, or nothing for the menu. Moving to another page adds a history entry; the game’s “◀ Back” buttons step back instead, when the entry before is where they lead.

## Texts and languages (`i18n.js`)

`t('key', vars)` reads an interface text in the current language, `pick({ ro, en, es }, vars)` a data text; `{name}` placeholders are filled from `vars` or from global values such as `{university}` (the profile). Numbers and money follow the language (`13.000 €` in Romanian and Spanish, `€13,000` in English).

## Security and privacy

Text always goes into the page as text (`dom.js` never parses HTML) and styles go through the CSSOM, so the Content Security Policy in `index.html` can allow only the game’s own files. Everything the game keeps stays in `localStorage` and is checked when read back. See [SECURITY.md](../SECURITY.md).

## Offline and installable

`manifest.webmanifest` describes the app; `sw.js` keeps a copy of every file. It works network first: online, files come fresh from the site and refresh the copy; offline, the copy is used. The worker is registered only over http(s); opened from a file, the game runs without it. `FILES` in `sw.js` must list everything `index.html` loads; a test checks it.

## Tests

- `npm test` (Node’s test runner): the engine and each level’s lessons (`sim`, `solver`), a playthrough and the rubric (`game`), level 1 (`puzzle`), the profile (`player`), the hidden solutions (`solution`), the saved levels and addresses (`resume`), and the data (`data`): every text in every language with the same placeholders, every key the code uses, the load order, the offline file list.
- `npm run test:browser` (Playwright, `tests/browser/`): the game in a real browser, opened from the file and over http: reloads, Back and Forward, the reset, the hidden solutions, the language menu, accessibility (axe-core), the error message, the offline copy and phones. Any console error or security-policy violation fails a test.
- `npm run lint` (ESLint) and, in `tools/`, the solver and the balance report.
