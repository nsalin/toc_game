# Changing the content of Lights Off

The game’s content lives in `js/data/`. Each file starts with a comment that explains its fields; read it first. The tests check most mistakes (a missing translation, a placeholder that differs between languages, a card or a group that does not exist), so run `npm test` after every change.

## A card

1. Add an object to the list in `js/data/cards.js`, with an `id`, its `kind`, `cost`, `effect` on each group and an `assumption` (`holds`: `'solid'` or `'fragile'`, with `why`). Write every text in `ro`, `en` and `es`.
2. Give the direction of the effect a `source` from a study, and add the study to `CREDITS.md`.
3. Add the card’s `id` to the `cards` of the levels that offer it (`js/data/levels.js`).
4. Run `npm run balance`: a card that wins on its own, or that no winning strategy uses, needs other values.

## A level

1. Add the level to `js/data/levels.js` (mission, quarters, budget, target, cards, rubric criteria, lesson, sources).
2. Add its checked plan to `js/data/solutions.js`; `tests/solution.test.js` checks that the plan wins with three stars.
3. Check the balance (`npm run balance`) and add the lessons the solver should confirm to `tests/solver.test.js`.
4. Describe the level and its solution in the three files of `map/`.

## A text or a translation

Interface texts are in `js/i18n.js`, one block per language with the same keys; data texts are `{ ro, en, es }` objects. A text may use placeholders such as `{n}` or `{university}`; every language must use the same ones. Keep the terms of the glossary below.

| Română | English | Español |
|---|---|---|
| Teoria Schimbării | Theory of Change | Teoría del Cambio |
| resurse → activități → rezultate directe → rezultate → impact | inputs → activities → outputs → outcomes → impact | insumos → actividades → productos → resultados → impacto |
| verigă | link | eslabón |
| ipoteză: solidă, fragilă, de verificat | assumption: solid, fragile, to check | supuesto: sólido, frágil, por comprobar |
| cartonaș (nivelul 1) | chip (level 1) | ficha (nivel 1) |
| carte | card | carta |
| trimestru (T1), menținere | quarter (Q1), maintenance | trimestre (T1), mantenimiento |
| actori (părți interesate) | stakeholders | actores |
| grila 0–3 | the 0–3 rubric | la rúbrica 0–3 |
| Uitucul, Conformistul, Economul | The Forgetful, The Conformist, The Saver | El Olvidadizo, El Conformista, El Ahorrador |

## A language

1. Add its code to `LANGS` in `js/i18n.js`, a block of texts with every key, and its number and money format.
2. Add it to every data text (the data test lists the ones missing) and to `LANG_NAMES` in `js/ui/parts.js`, under its own name.
3. Add a game map file to `map/` and a link to it from the README.

## Before publishing

1. `npm run check`: lint, unit tests and browser tests.
2. A new file? Load it in `index.html` (and `tests/load.js` for the game’s scripts) and add it to `FILES` in `sw.js`; the tests point out what is missing.
3. Add the changes to `CHANGELOG.md`, raise the version in `package.json` and `CITATION.cff`, commit, tag (`git tag -a v0.5.0`) and push.
