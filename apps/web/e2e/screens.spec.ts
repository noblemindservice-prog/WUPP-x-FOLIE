import { expect, test } from '@playwright/test';

const routes = ['/', '/leistungen', '/galerie', '/ueber'];

for (const path of routes) {
  test(`${path} renders without a console error`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1, h2').first()).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test('the retired pages are gone', async ({ page }) => {
  for (const path of ['/parfums', '/impressum', '/datenschutz', '/agb']) {
    expect((await page.goto(path))?.status(), path).toBe(404);
  }
});

test('reduced motion still settles the hero on its final state', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByText('WUPP × FOLIE').first()).toBeVisible();
  await expect(page.locator('[data-hero-sub]')).toBeVisible();
  await context.close();
});

test('the studio address reaches the footer', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer')).toContainText('Vor d. Beule 9');
  await expect(page.locator('footer')).toContainText('42277');
});

test('the hero runs a clip behind the wordmark', async ({ page }) => {
  await page.goto('/');
  const clip = page.locator('.hero [data-hero-video]');
  await expect(clip).toHaveCount(1);
  // A frozen first frame is not animation: the clip has to actually run. It is muted, looped
  // and inline, which is what a browser needs before it will autoplay anything at all.
  await expect
    .poll(() => clip.evaluate((v) => (v as HTMLVideoElement).currentTime), { timeout: 15_000 })
    .toBeGreaterThan(0.2);
  expect(await clip.evaluate((v) => (v as HTMLVideoElement).muted)).toBe(true);
  expect(await clip.evaluate((v) => (v as HTMLVideoElement).loop)).toBe(true);
});

test('reduced motion leaves the hero clip still', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  const clip = page.locator('.hero [data-hero-video]');
  await expect(clip).toHaveCount(1);
  // The poster carries the frame, so the section is never blank — it simply does not move.
  await page.waitForTimeout(2000);
  expect(await clip.evaluate((v) => (v as HTMLVideoElement).paused)).toBe(true);
  expect(await clip.evaluate((v) => (v as HTMLVideoElement).currentTime)).toBe(0);
  await context.close();
});
