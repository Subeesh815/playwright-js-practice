// @ts-check
// Day 5: these tests start ALREADY LOGGED IN, using the session saved by tests/auth.setup.js.
// No login screen, no `loggedIn` fixture -> faster, and a broken login page fails only the setup.
import { test, expect, STORAGE_STATE } from '../fixtures/test';
import data from '../test-data/checkout.json';

const { customer, products } = data;

// Every test in this file gets the saved cookies/localStorage
test.use({ storageState: STORAGE_STATE });

test.describe('Cart (logged in via storageState)', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto(); // straight to /inventory.html, no login
  });

  test('products page opens without logging in', async ({ page, inventoryPage }) => {
    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('user can place an order', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addProductToCart(products.backpack);
    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toContainText(products.backpack);
    await cartPage.checkout();

    await checkoutPage.fillCustomerInfo(customer);
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});

// Shows the opposite: an EMPTY storage state = a fresh, logged-out browser
test.describe('Without session', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('products page redirects to login when not logged in', async ({ page, inventoryPage }) => {
    await inventoryPage.goto();

    await expect(page).not.toHaveURL(/inventory/);
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});
