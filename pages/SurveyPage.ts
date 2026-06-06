import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
export class SurveyPage extends BasePage {
  readonly pageHeading: Locator;
  readonly featureListItems: Locator;
  readonly pricingLink: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading      = page.locator('h1').first();
    this.featureListItems = page.locator('ul li');
    this.pricingLink      = page.locator('a[href="/pricing"]').first();
  }

  async open() {
    await this.navigate('/ai');
  }

  async getHeadingText(): Promise<string> {
    return this.pageHeading.innerText();
  }

  async getFeatureCount(): Promise<number> {
    return this.featureListItems.count();
  }
}
