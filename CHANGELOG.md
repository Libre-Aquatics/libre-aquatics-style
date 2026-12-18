# Changelog

All notable changes to `@libre-aquatics/style`. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[semantic versioning](https://semver.org/) as described in the README.

## [Unreleased]

## [0.1.0] - 2026-12-18

### Added

- `tokens.css` and `tokens.json`, generated from `src/tokens.mjs`: colours with light and
  dark themes, fonts, sizes, line heights, weights, spacing, radius and focus ring. Values
  come from the Libre Aquatics Wiki skin.
- `--la-color-border-control` (`#72777d` light, `#80868b` dark), so control edges meet
  3:1. The wiki's `#a2a9b1` border is 2.37:1, so it is kept for decorative use only.
- `base.css`: text, links, buttons, forms, tables, focus rings, and helper classes.
- `print.css`: black on white, repeating table headers, heat sheet columns, page breaks.
- Shared ESLint (`javascript()`, `typescript()`), Prettier and strict tsconfig.
- Logo and favicon.
- Licensed MIT, the same as the wiki the values come from.

### Changed from the wiki values

- `warn` text in light theme is `#ad4f08` (was `#b45309`), because the old value was
  4.49:1 on the titlebar tint. `layer-2` keeps `#b45309`.
- The dark titlebar is solid `#1f293c`, which is the wiki's `rgba(51, 102, 204, 0.18)`
  over the dark background.
