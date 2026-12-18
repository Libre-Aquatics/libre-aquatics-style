# CLAUDE.md

Shared style package for all Libre Aquatics projects, published publicly as
`@libre-aquatics/style`. Keep it small.

## Layout

- `src/tokens.mjs`: the only place values are defined, plus the contrast pairs.
- `src/css/base.css`, `src/css/print.css`: hand-written CSS. `print.css` is not wrapped; the
  build wraps it in `@media print`.
- `scripts/build.mjs`: writes `dist/` (tokens.css, tokens.json, base.css, print.css). `dist/`
  is gitignored and built on `npm pack`/`npm publish`.
- `scripts/check-contrast.mjs`: WCAG AA check over the pairs in `src/tokens.mjs`.
- `config/`: shared ESLint, Prettier and tsconfig. `eslint.config.js` and `test/` use them on
  this repo, which is how they are tested.
- `demo/`: static page, opened from disk after a build. Not published.

## Commands

- `npm run check`: build, lint (ESLint, Prettier, `tsc -p test`), contrast. Run before every
  commit; CI runs the same.
- `npm run format`: Prettier write.

## Rules

- Plain CSS only. No preprocessors, frameworks, components, web fonts, `@import`, `url()` to
  remote hosts, or inline scripts. The output must work offline and under a Chrome
  extension's default CSP.
- Change values only in `src/tokens.mjs`. Colours are 6-digit hex (no rgba) so they can be
  measured. Never edit `dist/`.
- Every new colour that is used for text gets a text pair (4.5:1); every colour for borders,
  focus or charts gets a non-text pair (3:1). Fix a failing pair by changing the value, never
  by removing the pair.
- Base styles go inside `:where()` so apps can override them without `!important`.
- Public names: variables `--la-`, classes `la-`. Renaming or removing one is a major
  version; follow the semver section of README.md and add a CHANGELOG entry for every change.
- This repo is public. Some Libre Aquatics repos are private: never copy their code, data,
  meet or swimmer details, internal names, or file contents here. Use made-up sample data.
- Don't publish, push, or edit other repos without asking.
