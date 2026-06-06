import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SettingsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly accountManagementLink: Locator;
  readonly faqLink: Locator;
  readonly creditPricingLink: Locator;
  readonly aboutHerculesLink: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading           = page.locator('h1, h2').first();
    this.accountManagementLink = page.locator('a[href="/help/accountsmanagement"]').first();
    this.faqLink               = page.locator('a[href="/help/faq"]').first();
    this.creditPricingLink     = page.locator('a[href="/help/creditspricing"]').first();
    this.aboutHerculesLink     = page.locator('a[href="/help/abouthercules"]').first();
  }

  async open() {
    await this.navigate('/help');
  }
}
