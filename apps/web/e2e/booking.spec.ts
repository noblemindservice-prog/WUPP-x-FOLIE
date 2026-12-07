import { expect, test } from '@playwright/test';

// `exact: true`: the German deck has two names containing "Vollfolierung" — the service and the
// package "Vollfolierung komplett" — so a loose match is ambiguous. Each service button takes its
// accessible name from its own name span (aria-labelledby), which makes the exact match work.
const SERVICE = { name: 'Vollfolierung', exact: true } as const;

test('a visitor books an inspection and it lands on the board', async ({ page }) => {
  await page.goto('/termin');
  await page.getByRole('button', SERVICE).click();
  await page.locator('[data-slot]').first().click();
  await page.getByLabel('Marke').fill('Audi');
  await page.getByLabel('Modell').fill('RS5');
  await page.getByLabel('Kennzeichen').fill('W-XF 123');
  await page.getByLabel('Name').fill('Testfahrer');
  await page.getByLabel('E-Mail').fill('test@example.de');
  await page.getByRole('button', { name: /Anfrage senden/ }).click();
  // The footer carries "Öffnungszeiten auf Anfrage" on every page, so the plain text match the
  // plan wrote is ambiguous: the success screen itself is what it meant. Its heading is asserted
  // by the screen, not by its wording — the copy changed once already, when it stopped claiming
  // the enquiry had arrived somewhere.
  await expect(page.locator('[data-booking-done] h2')).toBeVisible();

  // The board reads the same store, so this is where "it landed" is actually true. Task 11
  // asserts the same enquiry through the Anfragen screen, once that screen exists.
  const saved = await page.evaluate(() => localStorage.getItem('wf_demo_v1'));
  expect(saved).toContain('W-XF 123');
  expect(saved).toContain('"status":"neu"');
});

test('the summary quotes no euro figure', async ({ page }) => {
  await page.goto('/termin');
  await page.getByRole('button', SERVICE).click();
  await expect(page.locator('body')).not.toContainText('€');
  await expect(page.getByText('Preis auf Anfrage')).toBeVisible();
});

test('paging to later days still offers times', async ({ page }) => {
  await page.goto('/termin');
  await page.getByRole('button', SERVICE).click();
  // Pick a day in the first week, the way anyone reading the strip does.
  await page.locator('.slot-day:not([disabled])').first().click();
  await expect(page.locator('[data-slot]').first()).toBeVisible();

  await page.getByRole('button', { name: /Spätere Tage|Later days/ }).click();
  // The day that was picked is now behind the window. The studio is not suddenly fully booked.
  await expect(page.locator('[data-slot]').first()).toBeVisible();
  await expect(page.locator('.slot-day[data-active="true"]')).toHaveCount(1);
});

test('the sent enquiry offers a way to actually reach the studio', async ({ page }) => {
  await page.goto('/termin');
  await page.getByRole('button', SERVICE).click();
  await page.locator('[data-slot]').first().click();
  await page.getByLabel('Marke').fill('Audi');
  await page.getByLabel('Modell').fill('RS5');
  await page.getByLabel('Name').fill('Testfahrer');
  await page.getByLabel('E-Mail').fill('test@example.de');
  await page.getByRole('button', { name: /Anfrage senden/ }).click();

  // Phase one posts nothing to a server: the enquiry only reaches the studio if the visitor is
  // handed a channel. A screen that says "we will be in touch" and offers none is a dead end.
  const channels = page.locator('[data-booking-done] a[data-channel]');
  await expect(channels.first()).toBeVisible();
  const hrefs = await channels.evaluateAll((els) => els.map((e) => e.getAttribute('href') ?? ''));
  expect(
    hrefs.some((h) => /^(mailto:|https:\/\/wa\.me\/|https:\/\/www\.instagram\.com\/)/.test(h)),
  ).toBe(true);
});
