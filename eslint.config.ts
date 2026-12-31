import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import unicorn from "eslint-plugin-unicorn";

export default defineConfig([
  {
    ignores: ["dist/"],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js, tseslint: tseslint.plugin, unicorn },
    extends: ["js/recommended", "tseslint/recommended", "unicorn/recommended"],
    languageOptions: { globals: globals.node },
    rules: {
      "max-lines": [
        "error",
        {
          max: 400,
          skipBlankLines: true,
          skipComments: true,
        },
      ],
      "tseslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "tseslint/consistent-type-assertions": [
        "error",
        { assertionStyle: "never" },
      ],
      "tseslint/consistent-type-definitions": ["error", "type"],
      "tseslint/consistent-type-imports": [
        "error",
        {
          prefer: "type-imports",
          fixStyle: "inline-type-imports",
        },
      ],
      eqeqeq: ["error", "always"],
      curly: ["error", "all"],
    },
  },
  {
    files: ["**/*.test.ts"],
    rules: {
      "max-lines": "off",
      "tseslint/consistent-type-assertions": "off",
    },
  },
]);
