import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/admin?code=demo');
});

test('a vehicle profile shows the car, not a loyalty card', async ({ page }) => {
  await page.getByRole('link', { name: 'Fahrzeuge' }).click();
  await page.locator('[data-vehicle]').first().click();
  const detail = page.locator('[data-vehicle-detail]');
  for (const label of ['Marke', 'Modell', 'Kennzeichen', 'Folie', 'Farbe']) {
    await expect(detail.getByText(label, { exact: true })).toBeVisible();
  }
  for (const gone of ['Treue', 'Guthaben', 'No-Show', 'Fade']) {
    await expect(page.locator('body')).not.toContainText(gone);
  }
});

test('an edit in Einstellungen sticks across a reload', async ({ page }) => {
  await page.getByRole('link', { name: 'Einstellungen' }).click();
  await page.getByLabel('Telefon').fill('0202 1234567');
  await page.getByRole('button', { name: /Speichern/ }).click();
  await page.reload();
  await page.getByRole('link', { name: 'Einstellungen' }).click();
  await expect(page.getByLabel('Telefon')).toHaveValue('0202 1234567');
});

test('Umsatz shows figures and claims no payment provider', async ({ page }) => {
  await page.getByRole('link', { name: 'Umsatz' }).click();
  await expect(page.locator('[data-kpi]').first()).toBeVisible();
  await expect(page.locator('body')).not.toContainText('Stripe');
});

test('resetting the demo asks before it throws the work away', async ({ page }) => {
  await page.getByRole('link', { name: 'Einstellungen' }).click();
  await page.getByLabel('Telefon').fill('0202 777777');
  await page.getByRole('button', { name: /Speichern/ }).click();

  // One click beside "Speichern" must not be able to wipe every enquiry the demo has taken.
  await page.getByRole('button', { name: 'Demo zurücksetzen' }).click();
  await expect(page.getByLabel('Telefon')).toHaveValue('0202 777777');
  await expect(page.getByRole('button', { name: /Wirklich zurücksetzen/ })).toBeVisible();

  await page.getByRole('button', { name: /Wirklich zurücksetzen/ }).click();
  await expect(page.getByLabel('Telefon')).toHaveValue('');
});
