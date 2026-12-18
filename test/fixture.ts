// Type-checked by `tsc -p test` and linted by the shared typescript() ESLint config,
// so a broken tsconfig or ESLint preset fails CI. tokens.json must stay importable.
import tokens from "../dist/tokens.json" with { type: "json" };

type Theme = "light" | "dark";

export function colorFor(theme: Theme, name: keyof typeof tokens.color.light): string {
  return tokens.color[theme][name];
}

export const pageBackground = colorFor("light", "bg");
