# @libre-aquatics/style

The shared look for Libre Aquatics projects: design tokens, base CSS, print CSS, and lint
configs. Each part is a separate export, so a project takes only what it needs.

- Plain CSS. No framework, no components.
- No network requests: no web fonts, no CDN, no scripts. Works offline, in Tauri, and in
  Chrome extensions under their default Content-Security-Policy.
- Every text colour meets WCAG 2.2 AA (4.5:1) and every control edge, focus ring and chart
  colour meets 3:1, in both themes. CI checks this.

## What's in it

| Export                                | What it is                                                              |
| ------------------------------------- | ----------------------------------------------------------------------- |
| `@libre-aquatics/style/tokens.css`    | CSS variables, all prefixed `--la-`, with light and dark themes         |
| `@libre-aquatics/style/tokens.json`   | The same values for anything that can't read CSS (Rust, LaTeX, scripts) |
| `@libre-aquatics/style/base.css`      | Text, links, buttons, forms, tables, focus rings. Needs tokens.css      |
| `@libre-aquatics/style/print.css`     | Heat sheets and reports. Already wrapped in `@media print`              |
| `@libre-aquatics/style/eslint`        | Flat ESLint configs: `javascript()` and type-checked `typescript()`     |
| `@libre-aquatics/style/prettier`      | Prettier config (print width 100)                                       |
| `@libre-aquatics/style/tsconfig.json` | Strict TypeScript base                                                  |
| `@libre-aquatics/style/logo.svg`      | Logo mark, 32×32                                                        |
| `@libre-aquatics/style/favicon.ico`   | Favicon, 32×32                                                          |

Load order: `tokens.css`, then `base.css`, then `print.css`, then your own styles.
`base.css` rules use `:where()`, so they have no specificity and your styles always win.

## Tokens

Colours: `--la-color-<name>`, where name is one of `bg`, `panel`, `titlebar`, `fg`, `muted`,
`link`, `visited`, `divider`, `border`, `border-control`, `accent`, `accent-hover`,
`on-accent`, `focus`, `ok`, `warn`, `error`, `layer-1` to `layer-6`.

- `border` and `divider` are decorative. Use `border-control` for the edge of anything a user
  operates (inputs, buttons, checkboxes drawn by hand).
- `layer-1` to `layer-6` are for lines and swatches in charts and diagrams, never text.

Everything else: `--la-font-{sans,serif,mono}`, `--la-size-{xs,sm,base,lg,xl,2xl}`,
`--la-leading-{body,tight}`, `--la-weight-{normal,bold}`, `--la-space-{1,2,3,4,6,8}`,
`--la-radius-{sm,md,full}`, `--la-focus-{width,offset}`, `--la-measure-text`.

The full list with values is in `dist/tokens.json` after a build, and on the demo page.

## Themes

Light is the default. With no choice made, the system setting decides. To force a theme, set
`data-theme="light"` or `data-theme="dark"` on `<html>`. The attribute also works on any
element, to show one panel in the other theme.

```js
document.documentElement.dataset.theme = "dark"; // or "light"; delete it to follow the system
```

Set the attribute before first paint if you store the user's choice, so the page doesn't flash.

## Classes in base.css and print.css

A few optional classes, all prefixed `la-`:

- Buttons: `la-button` (a link styled as a button), `la-button-primary`. A `type="submit"`
  button is primary automatically.
- Text: `la-muted`, `la-hint`, `la-ok`, `la-warn`, `la-error`.
- Tables: `la-num` (right-aligned figures), `la-table-scroll` (wrapper that scrolls sideways).
  Every table uses tabular figures so times line up.
- Access: `la-visually-hidden`, `la-skip-link`.
- Print: `la-no-print`, `la-print-only`, `la-keep-together`, `la-page-break`,
  `la-columns-2`, `la-columns-3`, `la-print-urls`. Header rows repeat on every page.

## Usage by stack

Install once in any project that has a `package.json`:

```sh
npm install @libre-aquatics/style
```

### Astro

In the base layout's frontmatter:

```astro
---
import "@libre-aquatics/style/tokens.css";
import "@libre-aquatics/style/base.css";
import "@libre-aquatics/style/print.css";
import "../styles/wiki.css";
---
```

### Vite + React + TypeScript

In `src/main.tsx`:

```ts
import "@libre-aquatics/style/tokens.css";
import "@libre-aquatics/style/base.css";
```

Configs:

```js
// eslint.config.js
import { typescript } from "@libre-aquatics/style/eslint";
export default [
  ...(await typescript({ tsconfigRootDir: import.meta.dirname })),
  // project-specific rules after this
];
```

```jsonc
// package.json
"prettier": "@libre-aquatics/style/prettier"
```

```jsonc
// tsconfig.base.json
{ "extends": "@libre-aquatics/style/tsconfig.json", "compilerOptions": { "noEmit": true } }
```

The ESLint presets need `eslint`, `@eslint/js` and `globals`, and `typescript()` also needs
`typescript` and `typescript-eslint`. Install them in your project; they are optional peer
dependencies here, so CSS-only users don't get them.

### SvelteKit in Tauri

In `src/routes/+layout.svelte` (or `+layout.ts`):

```js
import "@libre-aquatics/style/tokens.css";
import "@libre-aquatics/style/base.css";
```

Tauri serves the files from the app bundle, so nothing is fetched at run time.

### Rust and LaTeX reports

Read `tokens.json` at build time rather than copying hex values by hand:

```rust
// build.rs: tokens.json copied in by your build, or read from node_modules
let tokens: serde_json::Value = serde_json::from_str(include_str!("../tokens.json"))?;
let muted = tokens["color"]["light"]["muted"].as_str().unwrap(); // "#595959"
// write: \definecolor{lamuted}{HTML}{595959}
```

Reports are printed, so use the `light` values.

### Chrome extension with no build step

Copy the CSS into the extension, because an extension can only load its own files:

```sh
cp node_modules/@libre-aquatics/style/dist/{tokens,base}.css extension/vendor/
```

```html
<link rel="stylesheet" href="vendor/tokens.css" /> <link rel="stylesheet" href="vendor/base.css" />
```

Run the copy from an npm script so updates are one command. The CSS has no `url()` or
`@import`, so it passes the default extension CSP.

### Plain HTML, or any project without npm

Download the release tarball, or copy `dist/*.css` from the package, and link the files as
above. Nothing else is needed.

## Demo

```sh
npm install
npm run build
```

Then open `demo/index.html` in a browser, straight from disk. Use the Theme menu, the Print
preview button, or open `demo/index.html#dark` or `#light`.

## Development

```sh
npm run check   # build, ESLint, Prettier, tsc, WCAG AA contrast
```

All values live in `src/tokens.mjs`. `npm run build` writes `dist/`; never edit `dist/` by
hand. See [CLAUDE.md](CLAUDE.md) for the rules.

## Versions

This package follows [semantic versioning](https://semver.org/). The public API is every
export path, every `--la-` variable name, every `la-` class, every key in `tokens.json`, and
the rules the shared configs turn on.

- **Major** (breaking): removing or renaming an export, a token, a class or a JSON key;
  changing what a token means (for example `border` used for controls); turning on a lint
  rule or compiler option that makes previously passing code fail; raising the minimum Node
  version.
- **Minor**: new tokens, classes, exports or config presets; new rules only as warnings.
- **Patch**: changing a colour, size or spacing value that still passes the contrast check
  and keeps its meaning; fixes to CSS that make it match this README; docs.

Look changes that keep every name are not breaking, even if they are visible. Pin with `~`
if a project must never change appearance without a review.

Changes are listed in [CHANGELOG.md](CHANGELOG.md).

## Licence

[MIT](LICENSE). Colour values and the logo come from the Libre Aquatics Wiki
(MIT, copyright 2026 Ethan Herstedt and Libre Aquatics Wiki contributors).
