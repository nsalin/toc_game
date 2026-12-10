# Lights Off

An educational game about the Theory of Change and saving energy on campus, built on the course “Transformarea Verde” (Green Transformation) of the Erasmus+ project GreenToC.

> **Status:** test version. All 7 levels play in the browser, in Romanian, English and Spanish, on desktop, tablet and phone, with the player profile, the “Why didn’t it work?” diagnosis, the impact on your campus, the grade on the GreenToC 0–3 rubric and the one-page Theory of Change. Next: testing with classmates and proofreading the texts.

**Play online:** https://nsalin.github.io/toc_game/

**Game map:** the concept, what the game is for and the checked solution of every level, one file per language (they contain the answers): [Română](map/ro_explicatii.md) · [English](map/en_explanations.md) · [Español](map/sp_explicaciones.md).

## How to play

Play online, or open `index.html` in a browser with a double-click. No server is needed; opened from the file, the game also works offline. The language follows the browser (Romanian or Spanish, otherwise English) and can be changed from the 🌐 language menu in the top bar.

On first launch you fill in your profile (every field is optional; “Skip” keeps the game’s values): your name, faculty and group, university, number of students, yearly electricity use, price per kWh and currency (€ or lei). The game uses them in its texts, in the figures it shows (students, posters, bulbs, rooms), in the report to the rector and on the export page. Budgets, goals and effects stay the same, so the difficulty does not change; in lei, amounts are shown at the rounded rate of €1 = 5 lei. You can change the profile from the menu with “Edit profile”.

Every level can be played at any time; the map suggests the first level not yet won. In level 1 you drag the chips into the chain with the mouse or a finger, or tap a chip and then a link; with the keyboard, use Tab, Enter and the arrow keys.

In levels 6 and 7 you can consult the people on campus (the students, the technical staff, the guards and cleaners, the management). Consulting is free, but it takes one of the quarter’s 2 slots and only counts if it comes in time.

When you lose a level, you first choose why you think it did not work, then you see what the game shows. From level 2 on, the end screen also shows what your result would mean for the campus in your profile over a year: MWh, money and tonnes of CO₂e (an illustrative estimate; the emission factor is that of electricity generated in Romania in 2023, from the European Environment Agency). Each level grades you on the criteria of the 0–3 rubric it can observe. In level 7 you can open your Theory of Change on one page: print it, save it as a PDF from the browser or download it as text.

Stuck, or showing the game to a class? The game hides a shortcut to the solutions; the game map explains it, at the end of each file. The solutions are never saved: reloading the page hides them again.

The game remembers where you are. A reload brings you back to the same quarter, with the cards you picked and the result window if it was open. Each page has its own address (`…/toc_game/#level-3`), so the browser’s Back and Forward move between the menu and the levels, and a link can open a level directly. Every level you start is saved: the menu offers to continue the one you left last, the map marks the levels in progress, and a level’s mission screen lets you continue it or start over (the stars you won stay). A finished level keeps its result, so the one-page Theory of Change of level 7 can be opened again without replaying it.

The chosen language, the stars won, the levels played and the profile stay in this browser only (localStorage) and are never sent anywhere. “Reset the game”, under the level map, clears either the progress (stars and levels played) or everything, profile included, for another player; the language stays. The profile goes back to the game’s values from “Edit profile”, with “Game values”. The name on the export page comes from the profile; what you change there is kept for that page only.

## Running the tests

You only need Node.js 20 or newer. The project has no dependencies.

```text
npm test                    unit tests, data tests and solver checks
npm run balance             the balance report for levels 2–7 (level 7 on a sample of 20,000 games)
node tools/balance.js 3 4   the report for levels 3 and 4 only
```

## Structure

```text
index.html   the game page; loads the scripts in order
map/         the game map, one file per language: the concept, the rules and the checked solutions
css/         the styles, including the tablet, phone and print layouts
js/data/     the student groups, the cards (with their assumptions), the levels, the level 1 chain, the events, the GreenToC rubric (rubric.js) and the hidden solutions (solutions.js), in Romanian, English and Spanish
js/engine/   the simulation (sim.js), the explanations (explain.js), the score, rubric and diagnosis (score.js) and the level 1 puzzle (puzzle.js), with no DOM
js/          the interface texts and the number and money formats (i18n.js), saved settings (storage.js), a playthrough (game.js), progress (progress.js), the player profile (player.js), the one-page export (export.js), the hidden solutions (solution.js), the saved levels, page addresses and reset (resume.js) and the application (main.js)
js/ui/       the screens (profile, map, mission, quarter, result, report, puzzle, level end, export), the solution panel and drag and drop
tests/       the tests (node --test)
tools/       the solver, which tries every way to play a level, and the balance report
```

The scripts are classic scripts, not ES modules, so that the game also works when opened straight from the file (`file://`).

The figures on the cards are illustrative: from the studies the game only takes the direction of the effects, and the source sits next to each card. The 0–3 rubric, the checklist for a credible Theory of Change, the 5 causes and the 8 principles come from GreenToC Module 2 (Stella Timotheou, IRESET) and from course C4.

## License

The code is released under the MIT license (see [LICENSE](LICENSE)). The game’s own texts are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Material quoted from the course, from the GreenToC project and from studies remains its authors’; the sources are listed in [CREDITS.md](CREDITS.md) (in Romanian). Lights Off is not an official product of the GreenToC project.
