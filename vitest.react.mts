import { fileURLToPath } from "node:url";
import { configDefaults, defineConfig, mergeConfig } from "vitest/config";
import sharedConfig from "./vitest.shared.mjs";

const setupFile = fileURLToPath(new URL("./vitest.setup.react.ts", import.meta.url));

export default mergeConfig(
  sharedConfig,
  defineConfig({
    test: {
      include: ["**/*.test.tsx"],
      exclude: [...configDefaults.exclude, "apps/**", "packages/**"],
      environment: "jsdom",
      setupFiles: [setupFile],
    },
  }),
);
