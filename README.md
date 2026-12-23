# Playwright + JavaScript Practice

Hands-on learning log: moving from Selenium + Java + Cucumber to **Playwright with JavaScript**.

## Tech
- [Playwright Test](https://playwright.dev/) (`@playwright/test`)
- JavaScript (Node.js)
- Browsers: Chromium, Firefox, WebKit

## Run
```bash
npm install
npx playwright install
cp .env.example .env               # then fill in the values
npx playwright test                 # all tests, all browsers
npx playwright test --project=chromium
npx playwright show-report          # open HTML report
```

## Structure
```
fixtures/    Custom Playwright fixtures (page objects injected into tests)
js-basics/   JavaScript fundamentals practice
pages/       Page Object classes (one per screen)
test-data/   JSON test data (customers, products, login cases)
tests/       Playwright test specs
```

## Day-by-day progress
| Day | Topic | Files |
|-----|-------|-------|
| 1 | JS basics (`let`/`const`), first end-to-end checkout test on saucedemo.com | `js-basics/day1-let-const.js`, `tests/payment-method.spec.js` |
| 2 | Page Object Model: `LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`; `test.describe` + `beforeEach`; negative tests | `pages/`, `tests/checkout-pom.spec.js` |
| 3 | Custom fixtures with `test.extend` (page objects + `loggedIn` setup fixture); select product by name with `filter({ hasText })` | `fixtures/test.js`, `tests/checkout-fixtures.spec.js` |
| 4 | Test data & config: `.env` + `dotenv` for credentials, `baseURL`, JSON test data, data-driven tests (loop over rows) | `.env.example`, `test-data/`, `tests/login-data-driven.spec.js` |
| 5 | Login once with `storageState`: setup project + `dependencies`, `test.use({ storageState })`; fixed a SPA race (URL changes before the page renders) | `tests/auth.setup.js`, `tests/cart-storage-state.spec.js` |
