import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      include: ["*.js"],
      exclude: ["vitest.config.js", "eslint.config.js"],
    },
  },
});
