# Hercules Works - Automation Testing Suite

> Assessment submission for **Jupiter Meta Labs** QA Intern role  
> Website under test: [https://hercules.works](https://hercules.works)

---

## 🗂️ Project Structure

```
hercules-automation/
├── pages/                    # Page Object Model (POM) classes
│   ├── BasePage.ts           # Base class with shared helpers
│   ├── HomePage.ts           # Home page POM
│   ├── PricingPage.ts        # Pricing page POM
│   ├── SurveyPage.ts         # Survey / AI page POM
│   └── SettingsPage.ts       # Help / Settings page POM
├── tests/                    # Test specs (one file per flow)
│   ├── home.spec.ts          # TC-001 to TC-010: Home & Navigation
│   ├── survey.spec.ts        # TC-011 to TC-020: Survey Model & Creation
│   ├── pricing.spec.ts       # TC-021 to TC-033: Pricing Validation
│   ├── payments.spec.ts      # TC-034 to TC-040: Payment Flow
│   └── settings.spec.ts      # TC-041 to TC-050: Settings / Help
├── playwright.config.ts      # Playwright configuration
├── tsconfig.json             # TypeScript configuration
├── package.json              # Dependencies & run scripts
└── README.md                 # This file
```

---

## ✅ Test Coverage (50 Test Cases)

| Suite | File | TCs | Covers |
|-------|------|-----|--------|
| Home | `home.spec.ts` | TC-001 – TC-010 | Page load, UI elements, navigation links |
| Survey Model | `survey.spec.ts` | TC-011 – TC-020 | Survey listing, creation flow, question input |
| Pricing | `pricing.spec.ts` | TC-021 – TC-033 | Plans display, prices, features, FAQ |
| Payments | `payments.spec.ts` | TC-034 – TC-040 | Checkout entry, plan selection, error-free load |
| Settings | `settings.spec.ts` | TC-041 – TC-050 | Help center, account management, navigation |

---

## ⚙️ Prerequisites

- **Node.js** v18 or higher → [Download](https://nodejs.org/)
- **npm** v9 or higher (comes with Node.js)
- Internet connection (tests run against live site)

Check your versions:
```bash
node --version
npm --version
```

---

## 🚀 Setup & Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/hercules-automation.git
cd hercules-automation

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install chromium
```

---

## ▶️ Running Tests

### Run ALL tests
```bash
npm test
```

### Run a specific suite
```bash
npm run test:home       # Home & Navigation tests
npm run test:survey     # Survey Model & Creation tests
npm run test:pricing    # Pricing Validation tests
npm run test:payments   # Payment Flow tests
npm run test:settings   # Settings / Help tests
```

### Run tests in headed mode (see the browser)
```bash
npm run test:headed
```

### View HTML report after a run
```bash
npm run report
```

---

## 🏗️ Framework Design

### Page Object Model (POM)
Each page of the website has a dedicated class in `/pages/`:
- **`BasePage`** – common methods like `navigate()`, `clickAndWait()`, `isVisible()`
- Each page class defines **Locators** as class properties and **action methods** that tests call

This means if the UI changes, you update **one file** (the page class), not every test.

### Test File Structure
Each `*.spec.ts` file uses `test.describe` blocks to group related tests and `test.beforeEach` to set up the page before each test — keeping tests independent and repeatable.

---

## 📋 Key Design Decisions

| Decision | Reason |
|----------|--------|
| **Playwright + TypeScript** | Modern, fast, great TypeScript support, built-in assertions |
| **Page Object Model** | Maintainable — selectors live in one place |
| **`getByRole` selectors** | More resilient to UI changes than CSS selectors |
| **No real payments triggered** | Payment tests validate UI flow only (up to checkout entry), never execute real transactions |
| **HTTP checks via `request`** | Validates pages return 200 without full browser overhead |
| **`retries: 1`** | Handles occasional network flakiness on live site |

---

## 📝 Notes

- Tests run against the **live** `https://hercules.works` website
- Payment tests validate the UI and entry points only — no real transactions are made
- For authenticated flows (survey dashboard, settings save), a login fixture can be added in `/fixtures/` once credentials are available
