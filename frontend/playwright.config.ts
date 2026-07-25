import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration.
 * Assumes the React dev server (http://localhost:3000) and the Django API
 * (http://localhost:8000) are already running - see README for setup.
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  fullyParallel: false, // tests share a backend DB, so run sequentially
  retries: 0,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
