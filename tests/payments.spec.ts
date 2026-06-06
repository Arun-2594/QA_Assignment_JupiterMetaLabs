import { test, expect } from '@playwright/test';

test.describe('Payment Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://hercules.works/pricing', { waitUntil: 'domcontentloaded' });
  });

  test('TC-034: Pricing page (payment entry point) loads without errors', async ({ page }) => {
    expect(page.url()).toContain('/pricing');
    const title = await page.title();
    expect(title.toLowerCase()).toContain('pricing');
  });

  test('TC-035: At least one plan CTA link is present on pricing page', async ({ page }) => {
    const count = await page.locator('a[href="/ai"]').count();
    expect(count).toBeGreaterThan(0);
  });

  test('TC-036: Free plan does not require payment (₹0 and no credit card text shown)', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toContain('₹0');
    expect(bodyText.toLowerCase()).toContain('no credit card');
  });

  test('TC-037: Pro plan price is displayed correctly for checkout reference', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toContain('30,000');
    expect(bodyText.toLowerCase()).toMatch(/quarter/i);
  });

  test('TC-038: Payment entry CTA link points correctly to /ai', async ({ page }) => {
    const aiLink = page.locator('a[href="/ai"]').first();
    await expect(aiLink).toBeVisible();
    const href = await aiLink.getAttribute('href');
    expect(href).toBe('/ai');
  });

  test('TC-039: Page does not expose payment error messages', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    const errorKeywords = ['payment failed', 'transaction error', 'card declined', '402'];
    for (const keyword of errorKeywords) {
      expect(bodyText.toLowerCase()).not.toContain(keyword);
    }
  });

  test('TC-040: Pricing page responds HTTP 200', async ({ request }) => {
    const response = await request.get('https://hercules.works/pricing');
    expect(response.status()).toBe(200);
  });
});
