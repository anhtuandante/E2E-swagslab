import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 2,
  workers: 1, // Limit workers to avoid race conditions in this complex setup
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    baseURL: 'https://www.saucedemo.com',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'Chrome-Desktop',
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'Mobile-Safari-Slow3G',
      use: {
        ...devices['iPhone 14'],
        storageState: '.auth/user.json',
        // Network throttling for "Slow 3G"
        // Playwright doesn't have direct "slow 3G" constant in config, 
        // we simulate it via client options or context options if testing strictly,
        // but for config-level, we can check if we want to use 'launchOptions' with devtools and network conditions.
        // However, a simpler way in Playwright is to use page.route or CDP session to throttle.
        // For this config, we will mark it and implement throttling in the test fixture for this project name.
      },
      dependencies: ['setup'],
    },
  ],
});
