// @ts-check
import { test, expect } from '@playwright/test';

test('Payment Method Add Flow', async ({ page }) => {
  // 1. Login page ku po
  await page.goto('https://www.saucedemo.com/');

  // 2. Login pannu - getByLabel / placeholder use pannrom
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // 3. Login aacha nu check pannu
  await expect(page.getByText('Products')).toBeVisible();

  // 4. Oru product-a cart la add pannu - idhu thaan Payment ku munnadi step maathiri
  await page.getByRole('button', { name: 'Add to cart' }).first().click();

  // 5. Cart ku po
  await page.locator('[data-test="shopping-cart-link"]').click();

  // 6. Checkout ku po - idhu thaan Payment Method flow
  await page.getByRole('button', { name: 'Checkout' }).click();

  // 7. Payment details fill pannu
  await page.getByPlaceholder('First Name').fill('Subeesh');
  await page.getByPlaceholder('Last Name').fill('Kumar');
  await page.getByPlaceholder('Zip/Postal Code').fill('641001');
  await page.getByRole('button', { name: 'Continue' }).click();

  // 8. Finish pannu
  await page.getByRole('button', { name: 'Finish' }).click();

  // 9. Success message varutha nu paaru
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});