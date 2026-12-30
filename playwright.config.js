// @ts-check
import { defineConfig, devices } from "@playwright/test";
import { env } from "./config/env.js";

export default defineConfig({
  testDir: "./tests",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "html",
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: env.baseURL,

    /* saucedemo.com exposes test hooks via data-test instead of Playwright's default data-testid. */
    testIdAttribute: "data-test",

    /* Keep a trace when a test fails. */
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },

  /* Configure projects for major browsers */
  projects: [
    { name: "setup", testMatch: /.*\.setup\.js/ },
    {
      name: "chromium",
      testIgnore: "**/api/**",
      use: {
        ...devices["Desktop Chrome"],
        storageState: ".auth/standard.json",
      },
      dependencies: ["setup"],
    },
    {
      name: "api",
      testMatch: "**/api/**/*.spec.js",
      use: {
        baseURL: env.api.baseURL,
        extraHTTPHeaders: { Accept: "application/json" },
      },
    },
    {
      name: "firefox",
      testIgnore: "**/api/**",
      use: {
        ...devices["Desktop Firefox"],
        storageState: ".auth/standard.json",
      },
      dependencies: ["setup"],
    },
    {
      name: "webkit",
      testIgnore: "**/api/**",
      use: {
        ...devices["Desktop Safari"],
        storageState: ".auth/standard.json",
      },
      dependencies: ["setup"],
    },
  ],
});
