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
  // plan wrote is ambiguous: the success screen's own heading is what it meant.
  await expect(page.getByRole('heading', { name: /Anfrage/ })).toBeVisible();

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
