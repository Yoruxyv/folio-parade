import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import globals from "globals";
import ts from "typescript-eslint";

export default defineConfig(
  globalIgnores(["**/dist/**", "**/.astro/**", "**/node_modules/**", "showcase/.collection-build/**"]),
  js.configs.recommended,
  {
    files: ["**/*.mjs"],
    languageOptions: { globals: globals.nodeBuiltin },
  },
  {
    // The test runner and banner generator also evaluate callbacks in Playwright.
    files: ["**/*.js", "tests/**/*.mjs", "scripts/banner.mjs"],
    languageOptions: { globals: globals.browser },
  },
  {
    // screen.html loads the drawing functions through a classic script tag.
    files: ["templates/screen-test/src/artwork/horizon.js"],
    languageOptions: { sourceType: "script" },
  },
  {
    files: ["**/*.ts", "**/*.astro"],
    extends: [ts.configs.recommended],
  },
  astro.configs.recommended,
  {
    files: ["**/*.astro"],
    languageOptions: { parserOptions: { parser: ts.parser } },
    rules: {
      "astro/jsx-a11y/alt-text": "error",
      "astro/jsx-a11y/aria-props": "error",
      "astro/jsx-a11y/aria-role": "error",
      "astro/jsx-a11y/role-has-required-aria-props": "error",
    },
  },
  {
    rules: {
      eqeqeq: ["error", "always", { null: "ignore" }],
      "no-duplicate-imports": ["error", { allowSeparateTypeImports: true }],
    },
  },
);
