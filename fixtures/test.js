// @ts-check
// Day 3: custom fixtures
// We extend Playwright's built-in `test` so tests can ask for page objects directly:
//   test('...', async ({ loginPage, cartPage }) => { ... })
// Selenium-Java equivalent: a BaseTest class that creates page objects in @BeforeMethod,
// except here each test gets ONLY what it asks for, and each test gets fresh objects.
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// Day 5: where auth.setup.js saves the logged-in session (folder is in .gitignore)
export const STORAGE_STATE = 'playwright/.auth/user.json';

/**
 * @typedef {{
 *   loginPage: LoginPage,
 *   inventoryPage: InventoryPage,
 *   cartPage: CartPage,
 *   checkoutPage: CheckoutPage,
 *   loggedIn: void,
 * }} MyFixtures
 */

/** @type {import('@playwright/test').TestType<import('@playwright/test').PlaywrightTestArgs & import('@playwright/test').PlaywrightTestOptions & MyFixtures, import('@playwright/test').PlaywrightWorkerArgs & import('@playwright/test').PlaywrightWorkerOptions>} */
export const test = base.extend({
  // Every fixture has the same shape:
  //   async ({ other fixtures it needs }, use) => {
  //     setup ...
  //     await use(value);   <- the test runs HERE
  //     teardown ...        <- runs after the test, even if it failed
  //   }

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto(); // setup: open the site
    await use(loginPage);
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  // A fixture can depend on another fixture (here: loginPage).
  // It gives no value back; asking for it just means "start this test logged in".
  loggedIn: async ({ loginPage }, use) => {
    // Credentials come from .env (loaded in playwright.config.js), not hardcoded
    await loginPage.login(process.env.STANDARD_USER ?? '', process.env.PASSWORD ?? '');
    await expect(loginPage.page, 'Login failed - check STANDARD_USER / PASSWORD in .env').toHaveURL(/inventory/);
    await use();
    // teardown example: nothing to clean up here, but e.g. you could delete
    // test data created through an API.
  },
});

export { expect };
