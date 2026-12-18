// Shared ESLint flat configs for Libre Aquatics projects.
//
//   import { typescript, javascript } from "@libre-aquatics/style/eslint";
//   export default [...typescript({ tsconfigRootDir: import.meta.dirname }), ...];
//
// Needs eslint, @eslint/js and globals; typescript() also needs typescript and
// typescript-eslint. They are optional peer dependencies of this package.
import js from "@eslint/js";
import globals from "globals";

const ignores = { ignores: ["dist/", "build/", "coverage/", "node_modules/", ".wrangler/"] };

/** Plain JavaScript (for example a Chrome extension with no build step). */
export function javascript({ browser = true, node = false } = {}) {
  return [
    ignores,
    js.configs.recommended,
    {
      languageOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        globals: { ...(browser ? globals.browser : {}), ...(node ? globals.node : {}) },
      },
      rules: {
        eqeqeq: ["error", "always"],
        "no-console": ["warn", { allow: ["warn", "error"] }],
        "prefer-const": "error",
        "no-var": "error",
      },
    },
  ];
}

/** Type-checked TypeScript. Pass your project root so typed rules find your tsconfig. */
export async function typescript({ tsconfigRootDir, browser = true, node = false } = {}) {
  if (!tsconfigRootDir) throw new Error("typescript() needs { tsconfigRootDir }");
  const { default: tseslint } = await import("typescript-eslint");
  return [
    ...javascript({ browser, node }),
    ...tseslint.configs.strictTypeChecked.map((config) => ({
      ...config,
      files: ["**/*.{ts,tsx,mts,cts}"],
    })),
    {
      files: ["**/*.{ts,tsx,mts,cts}"],
      languageOptions: { parserOptions: { projectService: true, tsconfigRootDir } },
    },
  ];
}
