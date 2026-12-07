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
    // The pinned @playwright/test wants a Chromium build this machine does not carry; CI and the
    // container both provide one at PLAYWRIGHT_CHROMIUM_PATH. Unset, Playwright uses its own.
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH }
      : {},
    trace: 'retain-on-failure',
    // video needs an ffmpeg build this machine does not carry, and a trace says more
    video: 'off',
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    // the board and the booking flow are checked once, on desktop; mobile covers the public pages,
    // which is where the studio owner will actually look at this
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'] },
      testIgnore: /(booking|admin-.*)\.spec\.ts/,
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
