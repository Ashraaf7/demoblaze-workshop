import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';
import { environmentInfo } from './src/config/environment.config';

/* Run settings, hoisted so they can also be reported in the Allure environment section. */
const workers = env.isCI ? 4 : 3;
const retries = env.isCI ? 2 : 0;
const fullyParallel = true;
const testTimeout = 60_000;
const actionTimeout = 15_000;
const trace = 'on' as const;
const screenshot = 'on' as const;
const video = 'on' as const;
const projectNames = ['chrome', 'api'];

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: env.isCI,
  /* Retry on CI only */
  retries,
  /* Only clears the Allure results directory, never other artifacts. */
  globalSetup: './src/config/clear-allure-results.ts',
  /* Opt out of parallel tests on CI. */
  workers,
  timeout: testTimeout,
  /* Playwright's list reporter plus the custom Allure reporter. */
  reporter: [
    ['list'],
    [
      "./src/reporter/allure-reporter.ts",
      {
        environmentInfo: {
          ...environmentInfo,
          /* Playwright run settings, kept in sync with the values below. */
          playwright_workers: String(workers),
          playwright_retries: String(retries),
          playwright_fully_parallel: String(fullyParallel),
          playwright_test_timeout: `${testTimeout}ms`,
          playwright_action_timeout: `${actionTimeout}ms`,
          playwright_trace: trace,
          playwright_screenshot: screenshot,
          playwright_video: video,
          playwright_projects: projectNames.join(', '),
        },
        resultsDir: './allure-results', suiteTitle: true
      },
    ],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    baseURL: env.baseURL,
    screenshot,
    video,
    actionTimeout,
    trace,
  },
  projects: [
    {
      name: 'chrome',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: '**/api/**',
    },
    {
      name: 'api',
      testDir: './tests/api',
    },
  ],
});
