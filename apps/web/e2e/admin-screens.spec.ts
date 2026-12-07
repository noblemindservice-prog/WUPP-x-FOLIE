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

test("an enquiry's wished appointment is on the board", async ({ page }) => {
  await page.getByRole('link', { name: 'Anfragen' }).click();
  // The booking page asks for a wished time and promises the studio will confirm it. The studio
  // cannot confirm what the board does not show.
  const slot = page.locator('[data-inquiry]').first().locator('[data-wish-slot]');
  await expect(slot).toBeVisible();
  await expect(slot).not.toBeEmpty();
});

test('an inspection without a phone number shows no dead link', async ({ page }) => {
  // The public form marks the phone optional, so an enquiry with none is an ordinary state.
  await page.evaluate(() => {
    const today = new Date();
    const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
      today.getDate(),
    ).padStart(2, '0')}`;
    localStorage.setItem(
      'wf_demo_v1',
      JSON.stringify({
        customers: [],
        vehicles: [],
        jobs: [],
        inquiries: [
          {
            id: 'q-nophone',
            name: 'Ohne Telefon',
            email: 'ohne@example.de',
            phone: '',
            vehicle: { make: 'VW', model: 'Polo', year: '2015', plate: '' },
            wish: 'Dach schwarz folieren.',
            slot: `${ymd}T11:00`,
            status: 'neu',
            createdAt: `${ymd}T08:00`,
          },
        ],
      }),
    );
  });
  await page.getByRole('link', { name: 'Kalender' }).click();
  await page.getByRole('link', { name: 'Heute' }).click();
  await expect(page.locator('[data-inspection]').first()).toBeVisible();
  await expect(page.locator('a[href="tel:"]')).toHaveCount(0);
});
