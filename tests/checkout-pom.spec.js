// @ts-check
// Day 2: same checkout flow as payment-method.spec.js, rewritten with Page Object Model
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout (POM)', () => {
  // Runs before every test in this describe block (like @BeforeMethod in TestNG)
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('user can place an order', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.title).toHaveText('Products');

    await inventoryPage.addFirstProductToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);
    await cartPage.checkout();

    await checkoutPage.fillCustomerInfo({
      firstName: 'Subeesh',
      lastName: 'Kumar',
      postalCode: '641001',
    });
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('locked out user sees an error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.errorMessage).toContainText('this user has been locked out');
  });

  test('checkout requires first name', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addFirstProductToCart();
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillCustomerInfo({ firstName: '', lastName: 'Kumar', postalCode: '641001' });

    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
  });
});
