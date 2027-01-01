import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests for the main journeys.
 * Locally they use the installed Chrome (`channel: "chrome"`), so no browser
 * download is needed. In CI, set PW_CHROMIUM=1 to use Playwright's Chromium
 * (install it with `npx playwright install chromium`).
 */
export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  fullyParallel: false,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop-chrome",
      use: {
        ...devices["Desktop Chrome"],
        ...(process.env.PW_CHROMIUM ? {} : { channel: "chrome" }),
      },
    },
  ],
});
