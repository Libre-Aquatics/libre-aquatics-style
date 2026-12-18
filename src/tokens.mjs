// The one source of truth. `npm run build` turns this into dist/tokens.css and
// dist/tokens.json, and `npm run check:contrast` tests the pairs listed at the end.
// Values start from the Libre Aquatics Wiki skin. Colours are solid hex only, so every
// pair can be measured; no rgba().

/** Light and dark values for each colour. Names become --la-color-<name>. */
export const color = {
  // Surfaces
  bg: { light: "#ffffff", dark: "#1b1c1d", note: "Page background" },
  panel: { light: "#f8f9fa", dark: "#26282e", note: "Boxes, table headers, code" },
  titlebar: { light: "#eaf3ff", dark: "#1f293c", note: "Tinted heading strip" },
  // Text
  fg: { light: "#202122", dark: "#e8e8e8", note: "Body text" },
  muted: { light: "#595959", dark: "#b0b0b0", note: "Secondary text" },
  link: { light: "#3366cc", dark: "#6699ff", note: "Links" },
  visited: { light: "#795cb2", dark: "#a48be0", note: "Visited links" },
  // Lines
  divider: { light: "#e4e7eb", dark: "#33373c", note: "Decorative rules, never the only cue" },
  border: { light: "#a2a9b1", dark: "#3a3f44", note: "Decorative borders around boxes" },
  "border-control": {
    light: "#72777d",
    dark: "#80868b",
    note: "Edges of inputs and buttons (3:1 non-text)",
  },
  // Actions
  accent: { light: "#3366cc", dark: "#6699ff", note: "Primary buttons, selected states" },
  "accent-hover": { light: "#2a4b8d", dark: "#88b0ff", note: "Primary button hover" },
  "on-accent": { light: "#ffffff", dark: "#1b1c1d", note: "Text on accent" },
  focus: { light: "#3366cc", dark: "#6699ff", note: "Focus ring" },
  // Status text
  ok: { light: "#2a7d4f", dark: "#5cc08a", note: "Success" },
  warn: { light: "#ad4f08", dark: "#e0a050", note: "Warning" },
  error: { light: "#b32424", dark: "#ee7070", note: "Error" },
  // Chart and diagram series (lines and swatches only, never text)
  "layer-1": { light: "#3366cc", dark: "#6699ff", note: "Series 1" },
  "layer-2": { light: "#b45309", dark: "#e0a050", note: "Series 2" },
  "layer-3": { light: "#2a7d4f", dark: "#5cc08a", note: "Series 3" },
  "layer-4": { light: "#795cb2", dark: "#b39ae8", note: "Series 4" },
  "layer-5": { light: "#b32424", dark: "#ee7070", note: "Series 5" },
  "layer-6": { light: "#a3307e", dark: "#e07ac0", note: "Series 6" },
};

/** Theme-independent tokens. Each group becomes --la-<group>-<name>. */
export const scale = {
  font: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    serif: '"Linux Libertine", Georgia, "Times New Roman", serif',
    mono: 'ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace',
  },
  size: {
    xs: "0.8125rem",
    sm: "0.875rem",
    base: "0.9375rem",
    lg: "1.125rem",
    xl: "1.4375rem",
    "2xl": "1.75rem",
  },
  leading: { body: "1.6", tight: "1.25" },
  weight: { normal: "400", bold: "700" },
  space: {
    1: "0.25rem",
    2: "0.5rem",
    3: "0.75rem",
    4: "1rem",
    6: "1.5rem",
    8: "2rem",
  },
  radius: { sm: "2px", md: "4px", full: "9999px" },
  focus: { width: "2px", offset: "2px" },
  measure: { text: "70ch" },
};

/** Text pairs: WCAG AA 4.5:1 in both themes. [foreground, background]. */
export const textPairs = [
  ...["fg", "muted", "link", "visited", "ok", "warn", "error"].flatMap((fg) =>
    ["bg", "panel", "titlebar"].map((bg) => [fg, bg]),
  ),
  ["on-accent", "accent"],
  ["on-accent", "accent-hover"],
];

/** Non-text pairs: WCAG 1.4.11 3:1 in both themes. [foreground, background]. */
export const uiPairs = [
  "border-control",
  "focus",
  "accent",
  "layer-1",
  "layer-2",
  "layer-3",
  "layer-4",
  "layer-5",
  "layer-6",
].flatMap((fg) => ["bg", "panel"].map((bg) => [fg, bg]));
