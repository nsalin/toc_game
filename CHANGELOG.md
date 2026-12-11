# Changelog

All notable changes to Lights Off. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the versions follow [Semantic Versioning](https://semver.org/): until 1.0, a new minor version may change how the game plays.

## [Unreleased]

### Changed

- The language menu opens a list drawn in the game’s style, the same in every browser, instead of the browser’s own list. It works with a mouse, a finger or the keyboard (arrows, Home, End, Enter, Escape), and screen readers announce it as a menu with the current language checked.
- The Spanish game map is now `map/es_explicaciones.md` (it was `sp_explicaciones.md`), named with the language code the game uses, like the Romanian and English files.
- The README and CREDITS now say that the agreement of prof. D. L. Lacrămă to use the course and GreenToC materials has been requested; they wrongly said it had been given.

## [0.4.0] – 2026-12-10

### Added

- The author’s notice at the top of every code file, with the MIT license identifier.
- A Content Security Policy in `index.html` and a security policy (`SECURITY.md`).
- An installable app that also works offline once visited (`manifest.webmanifest`, `sw.js`, icons), and a preview image for shared links.
- A message with a way out (reload, or reset the progress) after an unexpected error.
- A note in the profile form about shared computers.
- Development tools: ESLint, browser tests with Playwright (the game opened from the file and over http), an accessibility check with axe-core, GitHub Actions and Dependabot.
- README screenshots and animation, `CITATION.cff`, this changelog, `docs/ARCHITECTURE.md` and `docs/CONTENT.md`; `CREDITS.md` in English, with a Romanian summary and the permissions.

### Changed

- Accessibility: the level map and the level 1 drop buttons are named after their visible text; the goal in the quarter result has enough contrast.
- The “◀ Back” buttons step back in the browser history; the menu button adds an entry, so Back returns to the level.
- The copyright holder is written “Alin-Stelian Nițu”. The development tools need Node.js 22 or newer.

## [0.3.0] – 2026-12-10

### Added

- Saved levels: each level keeps the player’s choices and plays them again on load, so a reload returns to the same place.
- Page addresses (`#level-3`, `#level-7/export`, `#profile`): Back and Forward, and links that open a level.
- “Reset the game”: the progress, or everything including the profile.

### Changed

- The mission screen of a started level offers to continue it or start over; the menu continues the level left last.

## [0.2.1] – 2026-12-10

### Changed

- A language menu (🌐) instead of the RO/EN/ES buttons.

## [0.2.0] – 2026-12-10

### Added

- Spanish.
- Hidden solutions: seven quick clicks on the logo during a level, or typing “greenchange”.
- The game map as a folder (`map/`), one file per language; the README in English.

## [0.1.0] – 2026-12-06

### Added

- Levels 1–7, the player profile, the GreenToC 0–3 rubric, “Why didn’t it work?”, the impact on your campus and the one-page Theory of Change, in Romanian and English.

[Unreleased]: https://github.com/nsalin/toc_game/compare/v0.4.0...HEAD
[0.4.0]: https://github.com/nsalin/toc_game/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/nsalin/toc_game/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/nsalin/toc_game/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/nsalin/toc_game/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/nsalin/toc_game/releases/tag/v0.1.0
