// Checks every pair in src/tokens.mjs against WCAG 2.2 AA in both themes:
// 4.5:1 for text pairs, 3:1 for non-text pairs (borders, focus, series colours).
// Exits 1 on any failure. No dependencies.
import { color, textPairs, uiPairs } from "../src/tokens.mjs";

const luminance = (hex) => {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match) throw new Error(`Not a 6-digit hex colour: ${hex}`);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(match[1].slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failures = 0;
for (const [pairs, min, kind] of [
  [textPairs, 4.5, "text"],
  [uiPairs, 3, "non-text"],
]) {
  for (const theme of ["light", "dark"]) {
    for (const [fg, bg] of pairs) {
      if (!color[fg] || !color[bg]) throw new Error(`Unknown token in pair: ${fg} on ${bg}`);
      const value = ratio(color[fg][theme], color[bg][theme]);
      const ok = value >= min;
      if (!ok) failures++;
      console.log(
        `${ok ? "pass" : "FAIL"}  ${theme.padEnd(5)}  ${kind.padEnd(8)}  ${`${fg} on ${bg}`.padEnd(28)}  ${value.toFixed(2)}:1 (min ${min})`,
      );
    }
  }
}

if (failures) {
  console.error(`\n${failures} pair(s) below WCAG AA.`);
  process.exit(1);
}
console.log(`\nAll ${(textPairs.length + uiPairs.length) * 2} pairs meet WCAG AA.`);
