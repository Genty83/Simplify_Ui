import { configDefaults, coverageConfigDefaults, defineConfig, mergeConfig } from "vitest/config";
import sharedConfig from "./vitest.shared.mjs";

export default mergeConfig(
  sharedConfig,
  defineConfig({
    test: {
      include: ["**/*.test.ts"],
      exclude: [...configDefaults.exclude, "apps/**", "packages/**"],
      coverage: {
        provider: "v8",
        reporter: ["text", "html", "lcov"],
        exclude: [
          ...coverageConfigDefaults.exclude,
          "**/*.test.{ts,tsx}",
          "**/*.integration.test.{ts,tsx}",
          "**/tests/**",
          "**/e2e/**",
          "**/dist/**",
        ],
      },
    },
  }),
);
