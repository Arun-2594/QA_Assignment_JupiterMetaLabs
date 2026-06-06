import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class PricingPage extends BasePage {
  readonly aiCTALink: Locator;   // "Try Hercules AI" / Free plan onboarding link

  constructor(page: Page) {
    super(page);
    this.aiCTALink = page.locator('a[href="/ai"]').first();
  }

  async open() {
    await this.navigate('/pricing');
  }
}
