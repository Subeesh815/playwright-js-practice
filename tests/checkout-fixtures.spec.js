// @ts-check
// Day 3: same tests as checkout-pom.spec.js, but using custom fixtures.
// Compare the two files: no `new XxxPage(page)` lines, no beforeEach.
import { test, expect } from '../fixtures/test';

test.describe('Checkout (fixtures)', () => {
  test('user can place an order', async ({ loggedIn, inventoryPage, cartPage, checkoutPage }) => {
    await expect(inventoryPage.title).toHaveText('Products');

    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
    

    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.addProductToCart('Sauce Labs Fleece Jacket');
    await expect(inventoryPage.cartBadge).toHaveText('3');

    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(3);
   await expect(cartPage.cartItems).toContainText([
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Fleece Jacket',
]);
    await cartPage.checkout();

    await checkoutPage.fillCustomerInfo({ firstName: 'Subeesh', lastName: 'Kumar', postalCode: '641001' });
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  // This test does NOT ask for `loggedIn`, so it starts on the login page.
  test('locked out user sees an error', async ({ loginPage }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.errorMessage).toContainText('this user has been locked out');
  });

  test('checkout requires first name', async ({ loggedIn, inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillCustomerInfo({ firstName: '', lastName: 'Kumar', postalCode: '641001' });

    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
  });
});
