import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/admin?code=demo');
});

test("Heute lists today's inspections and the cars in the shop", async ({ page }) => {
  await expect(page.locator('[data-inspection]').first()).toBeVisible();
  await expect(page.locator('[data-in-shop]').first()).toBeVisible();
});

test('marking a job finished sticks across a reload', async ({ page }) => {
  const card = page.locator('[data-in-shop]').first();
  const plate = await card.getAttribute('data-in-shop');
  await card.getByRole('button', { name: /fertig/i }).click();
  await page.reload();
  await expect(page.locator(`[data-in-shop="${plate}"]`)).toContainText('fertig');
});

test('Kalender draws each job as one bar spanning its days', async ({ page }) => {
  await page.getByRole('link', { name: 'Kalender' }).click();
  const bar = page.locator('[data-job-bar]').first();
  await expect(bar).toBeVisible();
  expect(Number(await bar.getAttribute('data-days'))).toBeGreaterThanOrEqual(3);
});

test('an inquiry moves to the next status and stays there', async ({ page }) => {
  await page.getByRole('link', { name: 'Anfragen' }).click();
  const row = page.locator('[data-inquiry]').first();
  await row.getByRole('button', { name: /besichtigt/i }).click();
  await page.reload();
  await page.getByRole('link', { name: 'Anfragen' }).click();
  await expect(page.locator('[data-inquiry]').first()).toContainText('besichtigt');
});

test('every board screen survives an empty store', async ({ page }) => {
  await page.evaluate(() =>
    localStorage.setItem(
      'wf_demo_v1',
      JSON.stringify({
        customers: [],
        vehicles: [],
        jobs: [],
        inquiries: [],
        empty: true,
      }),
    ),
  );
  for (const name of ['Heute', 'Kalender', 'Anfragen', 'Fahrzeuge', 'Umsatz']) {
    await page.getByRole('link', { name }).click();
    await expect(page.locator('[data-empty]')).toBeVisible();
  }
});
