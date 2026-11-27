import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: env.isCI,
  /* Retry on CI only */
  retries: env.isCI ? 2 : 0,
  globalSetup: './src/config/clear-allure-results.ts',
  /* Opt out of parallel tests on CI. */
  workers: env.isCI ? 4 : 3,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['list'],
  ['./src/reporter/allure-reporter.ts', { resultsDir: './allure-results', suiteTitle: true }]
  ],
  timeout: 60000, // Set the global timeout for each test to 60 seconds
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    baseURL: env.baseURL,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chrome',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: '**/api/**'
    },
    {
      name: 'api',
      testDir: './tests/api'
    },


  ]
});
