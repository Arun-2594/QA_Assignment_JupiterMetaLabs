import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly heroHeading: Locator;
  readonly navPricing: Locator;
  readonly navAbout: Locator;
  readonly navBlog: Locator;
  readonly navHelp: Locator;
  readonly navHerculesAI: Locator;
  readonly heroCTALink: Locator;

  constructor(page: Page) {
    super(page);
    this.heroHeading    = page.getByRole('heading').first();
    this.navPricing     = page.locator('a[href="/pricing"]').first();
    this.navAbout       = page.locator('a[href="/about"]').first();
    this.navBlog        = page.locator('a[href="/blog"]').first();
    this.navHelp        = page.locator('a[href="/help"]').first();
    this.navHerculesAI  = page.locator('a[href="/ai"]').first();
    this.heroCTALink    = page.locator('a[href="/ai"]').first();
  }

  async open() {
    await this.navigate('/');
  }
}
