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
