import { defineConfig, devices } from '@playwright/test';

const port = 3000;
const baseURL = process.env.E2E_BASE_URL ?? `http://localhost:${port}`;

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  // motion timings are wall-clock based; too many workers starve the CPU and skew them
  workers: process.env.CI ? 2 : 4,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    // the booking flow writes to the real database; run it once (desktop) so workers don't race for a slot
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'] },
      testIgnore:
        /(booking|phase3|phase4|ux|screens|calendar|notifications|offers|revenue|insights|digest|retention|waitlist|extras|payments|legal|parfums|screens-umsatz)\.spec\.ts/,
    },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: 'pnpm start',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
