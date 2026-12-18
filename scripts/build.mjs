// Builds dist/ from src/: tokens.css and tokens.json from src/tokens.mjs, base.css as is,
// and print.css wrapped in @media print. No dependencies.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { color, scale } from "../src/tokens.mjs";

const root = new URL("../", import.meta.url);
const dist = new URL("dist/", root);
const { version } = JSON.parse(await readFile(new URL("package.json", root), "utf8"));
const banner = `/* @libre-aquatics/style ${version} | MIT | generated, do not edit */\n`;

const colorVars = (theme) =>
  Object.entries(color)
    .map(([name, v]) => `  --la-color-${name}: ${v[theme]};`)
    .join("\n");

const scaleVars = Object.entries(scale)
  .flatMap(([group, values]) =>
    Object.entries(values).map(([name, value]) => `  --la-${group}-${name}: ${value};`),
  )
  .join("\n");

// Light by default. [data-theme] on <html> (or any element) forces a theme; with no
// choice made, the system setting decides. The dark values appear twice on purpose:
// once for the explicit choice and once for the system preference.
const tokensCss = `${banner}
:root {
${scaleVars}
}

:root,
[data-theme="light"] {
${colorVars("light")}
  color-scheme: light;
}

[data-theme="dark"] {
${colorVars("dark")}
  color-scheme: dark;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${colorVars("dark").replaceAll("\n  ", "\n    ").replace(/^ {2}/, "    ")}
    color-scheme: dark;
  }
}
`;

const tokensJson = {
  $description:
    "Libre Aquatics design tokens. Same values as tokens.css; colours have light and dark.",
  version,
  color: {
    light: Object.fromEntries(Object.entries(color).map(([k, v]) => [k, v.light])),
    dark: Object.fromEntries(Object.entries(color).map(([k, v]) => [k, v.dark])),
  },
  ...scale,
};

const print = await readFile(new URL("src/css/print.css", root), "utf8");
const indented = print
  .split("\n")
  .map((line) => (line ? `  ${line}` : line))
  .join("\n");

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await writeFile(new URL("tokens.css", dist), tokensCss);
await writeFile(new URL("tokens.json", dist), `${JSON.stringify(tokensJson, null, 2)}\n`);
await writeFile(
  new URL("base.css", dist),
  banner + (await readFile(new URL("src/css/base.css", root), "utf8")),
);
await writeFile(new URL("print.css", dist), `${banner}@media print {\n${indented}}\n`);
console.log("Built dist/: tokens.css, tokens.json, base.css, print.css");
