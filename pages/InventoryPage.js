// @ts-check

// Products list shown after login
export class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().click();
  }

  /**
   * Adds a specific product, so the test doesn't depend on sort order.
   * filter({ hasText }) narrows to the one product card, then we find its button inside it.
   * @param {string} productName e.g. 'Sauce Labs Backpack'
   */
  async addProductToCart(productName) {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
