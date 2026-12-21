// @ts-check
// Day 4: data-driven tests
// One test body, many data rows -> Playwright creates one test per row.
// Selenium/TestNG equivalent: @DataProvider. Cucumber equivalent: Scenario Outline + Examples.
import { test, expect } from '../fixtures/test';
import invalidLogins from '../test-data/invalid-logins.json';

test.describe('Login - invalid credentials', () => {
  for (const row of invalidLogins) {
    // The test name must be unique, so we put the case name in it
    test(`shows error for ${row.case}`, async ({ loginPage }) => {
      await loginPage.login(row.username, row.password);

      await expect(loginPage.errorMessage).toHaveText(row.error);
    });
  }
});
