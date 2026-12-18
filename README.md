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
npx playwright test                 # all tests, all browsers
npx playwright test --project=chromium
npx playwright show-report          # open HTML report
```

## Structure
```
js-basics/   JavaScript fundamentals practice
pages/       Page Object classes (one per screen)
tests/       Playwright test specs
```

## Day-by-day progress
| Day | Topic | Files |
|-----|-------|-------|
| 1 | JS basics (`let`/`const`), first end-to-end checkout test on saucedemo.com | `js-basics/day1-let-const.js`, `tests/payment-method.spec.js` |
| 2 | Page Object Model: `LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`; `test.describe` + `beforeEach`; negative tests | `pages/`, `tests/checkout-pom.spec.js` |
