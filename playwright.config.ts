import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:8787';
const env = { WRANGLER_SEND_METRICS: 'false', WRANGLER_HIDE_BANNER: 'true' };

export default defineConfig({
  testDir: './tests/e2e',
  outputDir: './test-results',
  reporter: 'list',
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  globalTimeout: process.env.CI ? 15 * 60_000 : 0,
  use: {
    baseURL,
    serviceWorkers: 'block',
    colorScheme: 'light',
    trace: 'retain-on-failure',
  },
  webServer: [
    { command: 'npm run preview', url: baseURL, env },
    {
      command: 'wrangler dev --local --ip 127.0.0.1 --port 8791 --assets .local/fixtures/dist',
      url: 'http://127.0.0.1:8791/word-counter/',
      env,
    },
    {
      command: 'wrangler dev --local --ip 127.0.0.1 --port 8792 --assets .local/fixtures/ga-dist',
      url: 'http://127.0.0.1:8792/word-counter/',
      env,
    },
  ],
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'mobile', use: devices['Pixel 5'] },
  ],
});
