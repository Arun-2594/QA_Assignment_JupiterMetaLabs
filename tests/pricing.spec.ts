import { test, expect } from '@playwright/test';
import { PricingPage } from '../pages/PricingPage';

test.describe('Pricing Page', () => {
  let pricingPage: PricingPage;

  test.beforeEach(async ({ page }) => {
    pricingPage = new PricingPage(page);
    await pricingPage.open();
  });

  test('TC-021: Pricing page loads with correct title', async ({ page }) => {
    expect(page.url()).toContain('/pricing');
    const title = await pricingPage.getTitle();
    expect(title.toLowerCase()).toContain('pricing');
  });

  test('TC-022: Pricing page body contains the word "Pricing"', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toMatch(/Pricing/i);
  });

  test('TC-023: Free plan is displayed on pricing page', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toContain('Free');
  });

  test('TC-024: Starter plan is displayed on pricing page', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toContain('Starter');
  });

  test('TC-025: Pro plan is displayed on pricing page', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toMatch(/\bPro\b/);
  });

  test('TC-026: Free plan price shows ₹0', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toContain('₹0');
  });

  test('TC-027: Starter plan price (₹1,119) is displayed', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toContain('1,119');
  });

  test('TC-028: Pro plan price (₹30,000) is displayed', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toContain('30,000');
  });

  test('TC-029: CTA link to Hercules AI is visible', async ({ page }) => {
    await expect(pricingPage.aiCTALink).toBeVisible();
  });

  test('TC-030: CTA link href correctly points to /ai', async ({ page }) => {
    const href = await pricingPage.aiCTALink.getAttribute('href');
    expect(href).toBe('/ai');
  });

  test('TC-031: FAQ section text is present on pricing page', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toMatch(/Frequently Asked|FAQ/i);
  });

  test('TC-032: FAQ contains answer to cost question', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toContain('How much does Hercules cost');
  });

  test('TC-033: All 3 plans appear in correct order (Free → Starter → Pro)', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    const freeIdx    = bodyText.indexOf('Free');
    const starterIdx = bodyText.indexOf('Starter');
    const proIdx     = bodyText.indexOf('Pro');
    expect(freeIdx, 'Free plan not found').toBeGreaterThan(-1);
    expect(starterIdx, 'Starter should appear after Free').toBeGreaterThan(freeIdx);
    expect(proIdx, 'Pro should appear after Starter').toBeGreaterThan(starterIdx);
  });
});
