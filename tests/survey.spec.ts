import { test, expect } from '@playwright/test';
import { SurveyPage } from '../pages/SurveyPage';

test.describe('Survey Model - AI Page', () => {
  let surveyPage: SurveyPage;

  test.beforeEach(async ({ page }) => {
    surveyPage = new SurveyPage(page);
    await surveyPage.open();
  });

  test('TC-011: Survey/AI page loads correctly', async ({ page }) => {
    expect(page.url()).toContain('/ai');
    const title = await surveyPage.getTitle();
    expect(title.toLowerCase()).toContain('hercules');
  });

  test('TC-012: Survey page main heading is visible', async () => {
    await expect(surveyPage.pageHeading).toBeVisible();
    const text = await surveyPage.getHeadingText();
    expect(text.length).toBeGreaterThan(0);
  });

  test('TC-013: Survey page body describes the AI product', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toMatch(/survey|research|insights|AI/i);
  });
});

test.describe('Survey Creation Flow', () => {
  let surveyPage: SurveyPage;

  test.beforeEach(async ({ page }) => {
    surveyPage = new SurveyPage(page);
    await surveyPage.open();
  });

  test('TC-014: AI page describes survey creation capability', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText.toLowerCase()).toMatch(/survey|research|insights/i);
  });

  test('TC-015: AI page mentions prompt-based survey creation', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText.toLowerCase()).toMatch(/plain english|prompt|describe/i);
  });

  test('TC-016: AI page mentions verified respondents (validation)', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText.toLowerCase()).toMatch(/verified|bot-free|zero knowledge/i);
  });

  test('TC-017: Survey creation page (/ai) link exists on homepage', async ({ page }) => {
    await page.goto('https://hercules.works/', { waitUntil: 'domcontentloaded' });
    const aiLink = page.locator('a[href="/ai"]').first();
    await expect(aiLink).toBeVisible();
    const href = await aiLink.getAttribute('href');
    expect(href).toBe('/ai');
  });
});

test.describe('Questions Flow', () => {
  let surveyPage: SurveyPage;

  test.beforeEach(async ({ page }) => {
    surveyPage = new SurveyPage(page);
    await surveyPage.open();
  });

  test('TC-018: AI page lists feature items (question types / capabilities)', async () => {
    const count = await surveyPage.getFeatureCount();
    expect(count).toBeGreaterThan(0);
  });

  test('TC-019: AI page mentions different research types (question variety)', async ({ page }) => {
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toMatch(/A\/B|NPS|concept testing|brand tracking|sentiment/i);
  });

  test('TC-020: Survey AI page returns HTTP 200', async ({ request }) => {
    const response = await request.get('https://hercules.works/ai');
    expect(response.status()).toBe(200);
  });
});
