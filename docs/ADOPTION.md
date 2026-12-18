# Adopting @libre-aquatics/style

One small task per kind of project, in the recommended order. Each should be a single pull
request that changes nothing visible apart from the contrast fixes listed in the
CHANGELOG. Start after `0.1.0` is on npm.

## 1. Libre Aquatics Wiki (Astro)

The source of the values, so it goes first and proves the tokens match.

- Install the package and import `tokens.css` before the site's own stylesheet in the base
  layout.
- Replace the site's light, dark and system-dark palette blocks with aliases to the new
  names, for example `--wiki-fg: var(--la-color-fg);`. Keep site-only tokens such as
  layout widths.
- Later, separately: import `base.css` and `print.css` and delete the rules they replace.

## 2. Browser extensions with no build step

- Add an npm script that copies `dist/tokens.css` and `dist/base.css` into the extension.
- Link them from each extension page before its own stylesheet.
- Delete local copies of the palette and the button, input and focus rules that `base.css`
  covers, and rename variables to `--la-color-*`.

## 3. Vite + React + TypeScript apps

- Point Prettier at `@libre-aquatics/style/prettier`.
- Make the base tsconfig extend `@libre-aquatics/style/tsconfig.json` and keep only what
  differs.
- Build `eslint.config.js` on `typescript()` and keep project-specific rules after it.
- Import `tokens.css` and `base.css` in the entry file.

## 4. Desktop apps (SvelteKit in Tauri)

- Import `tokens.css` and `base.css` in the root layout, delete any local copy of the
  palette, and rename variables to `--la-color-*`.

## 5. Generated PDF reports (Rust, LaTeX)

- Generate the LaTeX colour definitions from `tokens.json` at build time, using the `light`
  values, instead of hard-coding them.
- Fonts are out of scope; the package ships none.

## 6. Organisation-wide contributing guide

- Add one line: UI work uses `@libre-aquatics/style`, and new colours go into this package.

## 7. New repositories

Start with the shared configs, and with `tokens.css` and `base.css` if there is an
interface, so they never need migrating.
