# Lights Off

[![Tests](https://github.com/nsalin/toc_game/actions/workflows/test.yml/badge.svg)](https://github.com/nsalin/toc_game/actions/workflows/test.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)
[![Texts: CC BY 4.0](https://img.shields.io/badge/texts-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

An educational game about the Theory of Change and saving energy on campus, built on the course “Transformarea Verde” (Green Transformation) of the Erasmus+ project GreenToC.

**Play online:** <https://nsalin.github.io/toc_game/> · Romanian, English and Spanish · desktop, tablet and phone · installable, and playable offline once visited.

![Lights Off: a level being played, with the Theory of Change band, the consumption chart, the three student groups and the cards](docs/images/play.png)

> **Status:** version 0.4.0, a test version. All 7 levels can be played. Next: testing with classmates and a proofreading of the texts (the Spanish especially), then version 1.0.

**Game map:** the concept, what the game is for and the checked solution of every level, one file per language (they contain the answers): [Română](map/ro_explicatii.md) · [English](map/en_explanations.md) · [Español](map/es_explicaciones.md).

## Features

- **Seven levels, about 30 minutes:** from building the chain of a Theory of Change (impact → outcomes → outputs → activities → inputs) to a two-year plan for a whole campus, with surprises.
- **A behaviour simulation:** three groups of students react to the measures you pick, with the side effects the studies describe (boomerang, rebound, reactance, crowding out); every effect shows its source.
- **Thinking like a planner:** you predict what will happen, mark your assumptions as solid or fragile, get graded on the 0–3 rubric of GreenToC and, when a level is lost, answer “Why didn’t it work?”.
- **Your own campus:** your university, number of students and electricity use turn each result into MWh, money and tonnes of CO₂e a year.
- **A one-page Theory of Change** at the end of level 7, to print, save as PDF or download as text.
- **It remembers where you are:** a reload keeps your place, the browser’s Back and Forward work, and a link can open a level.

![Seven steps of a game: the menu, a mission, picking cards, the result of a quarter, the end of a level and the one-page Theory of Change](docs/images/gameplay.gif)

## How to play

Play online, or open `index.html` in a browser with a double-click. No server is needed; opened from the file, the game also works offline. The language follows the browser (Romanian or Spanish, otherwise English) and can be changed from the 🌐 language menu in the top bar. On a phone or a computer, the browser can install the game as an app (“Install” or “Add to Home screen”); once visited, it opens without a connection too.

On first launch you fill in your profile (every field is optional; “Skip” keeps the game’s values): your name, faculty and group, university, number of students, yearly electricity use, price per kWh and currency (€ or lei). The game uses them in its texts, in the figures it shows (students, posters, bulbs, rooms), in the report to the rector and on the export page. Budgets, goals and effects stay the same, so the difficulty does not change; in lei, amounts are shown at the rounded rate of €1 = 5 lei. You can change the profile from the menu with “Edit profile”.

Every level can be played at any time; the map suggests the first level not yet won. In level 1 you drag the chips into the chain with the mouse or a finger, or tap a chip and then a link; with the keyboard, use Tab, Enter and the arrow keys.

In levels 6 and 7 you can consult the people on campus (the students, the technical staff, the guards and cleaners, the management). Consulting is free, but it takes one of the quarter’s 2 slots and only counts if it comes in time.

When you lose a level, you first choose why you think it did not work, then you see what the game shows. From level 2 on, the end screen also shows what your result would mean for the campus in your profile over a year: MWh, money and tonnes of CO₂e (an illustrative estimate; the emission factor is that of electricity generated in Romania in 2023, from the European Environment Agency). Each level grades you on the criteria of the 0–3 rubric it can observe. In level 7 you can open your Theory of Change on one page: print it, save it as a PDF from the browser or download it as text.

The game remembers where you are. A reload brings you back to the same quarter, with the cards you picked and the result window if it was open. Each page has its own address (`…/toc_game/#level-3`), so the browser’s Back and Forward move between the menu and the levels, and a link can open a level directly. Every level you start is saved: the menu offers to continue the one you left last, the map marks the levels in progress, and a level’s mission screen lets you continue it or start over (the stars you won stay). A finished level keeps its result, so the one-page Theory of Change of level 7 can be opened again without replaying it.

Stuck, or showing the game to a class? The game hides a shortcut to the solutions; the game map explains it, at the end of each file. The solutions are never saved: reloading the page hides them again.

<img src="docs/images/phone.png" alt="Lights Off on a phone: the second quarter of level 7, with the consumption chart and the student groups" width="260">

## Privacy

Nothing is collected and nothing leaves your browser: no accounts, no tracking, no network requests while you play. The chosen language, the stars won, the levels played and the profile stay in this browser only (`localStorage`).

“Reset the game”, under the level map, clears either the progress (stars and levels played) or everything, profile included, for another player; the language stays. On a shared computer, use “Everything” when you finish. The profile alone goes back to the game’s values from “Edit profile”, with “Game values”. The name on the export page comes from the profile; what you change there is kept for that page only.

## Accessibility

The game is built to be played with a keyboard, a mouse, a finger or a screen reader: every action has a button, focus stays where you are when the screen changes, results are announced, colours are doubled by icons, and the text meets the WCAG AA contrast ratios. Each change is checked with [axe-core](https://github.com/dequelabs/axe-core) on the main screens. Animations stop when the system asks for reduced motion. If something does not work with your setup, please [open an issue](https://github.com/nsalin/toc_game/issues).

## Development

The game itself has no dependencies and no build step: plain HTML, CSS and classic JavaScript files, so it also runs when opened straight from the file (`file://`). The development tools need Node.js 22 or newer.

```text
npm ci                      installs the development tools (ESLint, Playwright, axe-core)
npm test                    unit tests, data tests and solver checks (node --test)
npm run lint                ESLint
npm run test:browser        the game in a real browser, opened from the file and over http (Playwright, with Edge)
npm run check               all three
npm run balance             the balance report for levels 2–7 (level 7 on a sample of 20,000 games)
node tools/balance.js 3 4   the report for levels 3 and 4 only
```

Every push runs the same checks on GitHub (Node 22 and 24, then the browser tests in Chromium). How the code fits together is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md); how to add a card, a level or a language is in [docs/CONTENT.md](docs/CONTENT.md). The changes of each version are in [CHANGELOG.md](CHANGELOG.md).

```text
index.html             the game page: the security policy, the link preview, the scripts in order
manifest.webmanifest   the installable app; sw.js keeps the offline copy
map/                   the game map, one file per language: the concept, the rules and the checked solutions
css/                   the styles, including the tablet, phone and print layouts
assets/                the icons and the link preview image (own artwork)
js/data/               the student groups, the cards (with their assumptions), the levels, the level 1 chain, the events, the GreenToC rubric and the hidden solutions, in Romanian, English and Spanish
js/engine/             the simulation, the explanations, the score, rubric and diagnosis, and the level 1 puzzle, with no DOM
js/                    the texts and formats (i18n.js), saved settings, a playthrough, progress, the profile, the export, the hidden solutions, the saved levels and addresses (resume.js) and the application (main.js)
js/ui/                 the screens, the solution panel and drag and drop
tests/                 the unit tests (node --test); tests/browser: the browser tests (Playwright)
tools/                 the solver, which tries every way to play a level, and the balance report
docs/                  the architecture, the content guide and the README images
```

The figures on the cards are illustrative: from the studies the game only takes the direction of the effects, and the source sits next to each card.

## Reporting a problem

Bugs, typos and ideas: [open an issue](https://github.com/nsalin/toc_game/issues). Security problems: please report them privately, as described in [SECURITY.md](SECURITY.md).

## How this was made

Lights Off was made by Alin-Stelian Nițu for the course “Transformarea Verde”. The idea, the decisions about what the game teaches and the final review are the author’s. Much of the code, the Spanish translation and parts of the texts were written with an AI coding assistant (GitHub Copilot), then played, checked and tested; the commits made that way say so (`Co-authored-by: Copilot`).

## Citing

If you use Lights Off in teaching or research, please cite it: GitHub shows “Cite this repository” from [CITATION.cff](CITATION.cff).

## Credits, permissions and license

The 0–3 rubric, the checklist for a credible Theory of Change, the 5 causes and the 8 principles come from GreenToC Module 2 (Stella Timotheou, IRESET); the chain of a Theory of Change, the “University X” example and the terms in Romanian come from the course C0–C4 (D. L. Lacrămă). Both are cited with their source; we have asked prof. D. L. Lacrămă for his agreement to use them, including our Romanian and Spanish translations (December 2026). The studies and data behind the game are listed in [CREDITS.md](CREDITS.md).

The code is released under the MIT license (see [LICENSE](LICENSE)); keep the notice at the top of each file when you reuse it. The game’s own texts are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Material quoted from the course, from the GreenToC project and from studies remains its authors’. Lights Off is not an official product of the GreenToC project.

Made by Alin-Stelian Nițu · [LinkedIn](https://www.linkedin.com/in/alinstelian/)
