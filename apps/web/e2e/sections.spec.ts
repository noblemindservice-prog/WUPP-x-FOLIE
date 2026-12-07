import { expect, test } from '@playwright/test';

// A deep link lands the browser mid-page, so every reveal above the fold is already past its
// start when its ScrollTrigger is created. GSAP 3.15's `once: true` kills such a trigger from
// inside its own first refresh, and the trigger created next walks a shortened _triggers array
// and throws — which killed hydration and emptied the page. Hence this guard.
test('a deep link into a section leaves the page working', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/#faq');
  // The reveals only run once the intro curtain is gone; the crash this guards against
  // happened a few hundred milliseconds in, while the first reveal was being built.
  await expect(page.locator('[data-testid="intro"]')).toHaveCount(0);
  await page.waitForTimeout(1500);
  await expect(page.locator('[data-step]')).toHaveCount(3);
  await expect(page.locator('[data-faq]').first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('the three steps are on the home page in order', async ({ page }) => {
  await page.goto('/#ablauf');
  const steps = page.locator('[data-step]');
  await expect(steps).toHaveCount(3);
  await expect(steps.first()).toContainText('Beratung');
  await expect(steps.nth(2)).toContainText('Übergabe');
});

test('an answer opens and closes', async ({ page }) => {
  await page.goto('/#faq');
  const first = page.locator('[data-faq] button').first();
  const answer = page.locator('[data-faq] [role="region"]').first();
  await expect(answer).toBeHidden();
  await first.click();
  await expect(answer).toBeVisible();
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await first.click();
  await expect(answer).toBeHidden();
});

test('only one answer is open at a time', async ({ page }) => {
  await page.goto('/#faq');
  const buttons = page.locator('[data-faq] button');
  await buttons.first().click();
  await expect(page.locator('[data-faq] [role="region"]').first()).toBeVisible();
  await buttons.nth(1).click();
  await expect(page.locator('[data-faq] [role="region"]').first()).toBeHidden();
  await expect(page.locator('[data-faq] [role="region"]').nth(1)).toBeVisible();
});

test('the keyboard alone can open an answer', async ({ page }) => {
  await page.goto('/#faq');
  const first = page.locator('[data-faq] button').first();
  await first.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-faq] [role="region"]').first()).toBeVisible();
});
