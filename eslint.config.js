// This package lints itself with its own shared configs, which also tests them.
import globals from "globals";
import { javascript, typescript } from "./config/eslint.js";

export default [
  ...javascript({ browser: false, node: true }),
  { files: ["demo/**/*.js"], languageOptions: { globals: globals.browser } },
  ...(await typescript({ tsconfigRootDir: import.meta.dirname })),
  { files: ["scripts/**"], rules: { "no-console": "off" } },
];
