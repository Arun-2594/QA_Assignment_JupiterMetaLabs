import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Home Page', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.open();
  });

  test('TC-001: Homepage loads with correct title', async () => {
    const title = await homePage.getTitle();
    expect(title).toContain('Hercules');
  });

  test('TC-002: Hero heading is visible and non-empty', async () => {
    await expect(homePage.heroHeading).toBeVisible();
    const text = await homePage.heroHeading.innerText();
    expect(text.length).toBeGreaterThan(0);
  });

  test('TC-003: Hercules AI CTA link is present on homepage', async () => {
    await expect(homePage.heroCTALink).toBeVisible();
  });

  test('TC-004: Pricing nav link has correct href', async () => {
    await expect(homePage.navPricing).toBeVisible();
    const href = await homePage.navPricing.getAttribute('href');
    expect(href).toBe('/pricing');
  });

  test('TC-005: About nav link has correct href', async () => {
    await expect(homePage.navAbout).toBeVisible();
    const href = await homePage.navAbout.getAttribute('href');
    expect(href).toBe('/about');
  });

  test('TC-006: Blog nav link has correct href', async () => {
    await expect(homePage.navBlog).toBeVisible();
    const href = await homePage.navBlog.getAttribute('href');
    expect(href).toBe('/blog');
  });

  test('TC-007: Hercules AI nav link has correct href', async () => {
    await expect(homePage.navHerculesAI).toBeVisible();
    const href = await homePage.navHerculesAI.getAttribute('href');
    expect(href).toBe('/ai');
  });

  test('TC-008: Multiple pricing links exist on homepage', async ({ page }) => {
    const count = await page.locator('a[href="/pricing"]').count();
    expect(count).toBeGreaterThan(0);
  });

  test('TC-009: Page loads without critical console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('https://hercules.works/', { waitUntil: 'domcontentloaded' });

    const criticalErrors = errors.filter(
      (e) => !e.includes('gtm') && !e.includes('analytics')
        && !e.includes('favicon') && !e.includes('google')
    );
    expect(criticalErrors.length).toBe(0);
  });

  test('TC-010: All key pages return HTTP 200', async ({ request }) => {
    const paths = ['/pricing', '/about', '/blog', '/help', '/ai'];
    for (const path of paths) {
      const response = await request.get(`https://hercules.works${path}`);
      expect(response.status(), `${path} should return 200`).toBe(200);
    }
  });
});
