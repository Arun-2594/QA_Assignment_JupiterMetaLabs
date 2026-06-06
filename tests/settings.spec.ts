import { test, expect } from '@playwright/test';
import { SettingsPage } from '../pages/SettingsPage';

test.describe('Settings & Help Page', () => {
  let settingsPage: SettingsPage;

  test.beforeEach(async ({ page }) => {
    settingsPage = new SettingsPage(page);
    await settingsPage.open();
  });

  test('TC-041: Help/Settings page loads correctly', async ({ page }) => {
    expect(page.url()).toContain('/help');
    const title = await settingsPage.getTitle();
    expect(title.length).toBeGreaterThan(0);
  });

  test('TC-042: Settings page heading is visible', async () => {
    await expect(settingsPage.pageHeading).toBeVisible();
  });

  test('TC-043: Account Management link is visible on help page', async () => {
    await expect(settingsPage.accountManagementLink).toBeVisible();
  });

  test('TC-044: Account Management link has correct href', async () => {
    const href = await settingsPage.accountManagementLink.getAttribute('href');
    expect(href).toContain('accountsmanagement');
  });

  test('TC-045: FAQ link is visible on settings/help page', async () => {
    await expect(settingsPage.faqLink).toBeVisible();
  });

  test('TC-046: FAQ link has correct href', async () => {
    const href = await settingsPage.faqLink.getAttribute('href');
    expect(href).toContain('/faq');
  });

  test('TC-047: Credit Pricing link is visible', async () => {
    await expect(settingsPage.creditPricingLink).toBeVisible();
  });

  test('TC-048: Credit Pricing link has correct href', async () => {
    const href = await settingsPage.creditPricingLink.getAttribute('href');
    expect(href).toContain('creditspricing');
  });

  test('TC-049: About Hercules link is accessible from help page', async () => {
    await expect(settingsPage.aboutHerculesLink).toBeVisible();
  });

  test('TC-050: Help page responds with HTTP 200', async ({ request }) => {
    const response = await request.get('https://hercules.works/help');
    expect(response.status()).toBe(200);
  });
});
