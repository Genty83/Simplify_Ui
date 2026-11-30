import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

const jsxFiles = ["**/*.{jsx,tsx}"];

export default tseslint.config(
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/build/**",
      "**/out/**",
      "**/.turbo/**",
      "**/coverage/**",
      "**/.next/**",
      "**/*.min.js",
      "**/*.min.mjs",
    ],
  },
  {
    files: ["**/*.{js,mjs,cjs,jsx,ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    ...js.configs.recommended,
  },
  ...tseslint.configs.recommended,
  {
    ...react.configs.flat.recommended,
    files: jsxFiles,
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  {
    ...react.configs.flat["jsx-runtime"],
    files: jsxFiles,
  },
  {
    ...reactHooks.configs.flat.recommended,
    files: jsxFiles,
  },
  {
    ...jsxA11y.flatConfigs.recommended,
    files: jsxFiles,
  },
  eslintConfigPrettier,
);
