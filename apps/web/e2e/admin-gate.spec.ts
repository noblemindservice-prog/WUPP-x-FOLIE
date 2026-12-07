import { expect, test } from '@playwright/test';

test('a stranger sees the gate and no workshop data', async ({ page }) => {
  const res = await page.goto('/admin');
  expect(res?.status()).toBe(200);
  await expect(page.getByLabel(/Zugangscode/)).toBeVisible();
  const html = await page.content();
  for (const leak of ['W-', 'Vollfolierung', 'Anfragen']) expect(html).not.toContain(leak);
});

test('the demo link opens straight through', async ({ page }) => {
  await page.goto('/admin?code=demo');
  await expect(page.getByLabel(/Zugangscode/)).toBeHidden();
  await expect(page.getByRole('link', { name: 'Heute' })).toBeVisible();
});

test('the board asks search engines to stay out', async ({ page }) => {
  await page.goto('/admin?code=demo');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});
