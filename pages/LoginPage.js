// @ts-check

// Page Object for https://www.saucedemo.com/ (login screen)
// Selenium-Java equivalent: a class with @FindBy fields + a constructor taking WebDriver.
// In Playwright we take `page` instead, and locators are lazy (found only when used).
export class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async goto() {
    // '/' is added to baseURL from playwright.config.js
    await this.page.goto('/');
  }

  /**
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
