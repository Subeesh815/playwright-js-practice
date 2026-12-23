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

  // Open the products page directly (only works when already logged in, e.g. via storageState)
  async goto() {
    await this.page.goto('/inventory.html');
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
    // saucedemo is a single-page app: the URL changes to /cart.html INSTANTLY, but the cart
    // is drawn a moment later. Both pages use data-test="inventory-item", so without this
    // wait the next step can see the 6 products instead of the cart items.
    // waitForURL is NOT enough here - wait for something that only the cart page has.
    await this.page.waitForURL('**/cart.html');
    await this.title.filter({ hasText: 'Your Cart' }).waitFor();
  }
}
