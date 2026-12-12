import { fileURLToPath } from "node:url";
import { defineConfig, mergeConfig } from "vitest/config";
import sharedConfig from "./vitest.shared.mjs";

const setupFile = fileURLToPath(new URL("./vitest.setup.react.ts", import.meta.url));

export default mergeConfig(
  sharedConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      setupFiles: [setupFile],
    },
  }),
);
