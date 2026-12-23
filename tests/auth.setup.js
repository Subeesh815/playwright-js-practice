// @ts-check
// Day 5: runs ONCE before all browser projects (see `dependencies` in playwright.config.js).
// Logs in through the UI and saves cookies + localStorage to a file.
// Tests that use that file start already logged in -> no login screen, faster runs.
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { STORAGE_STATE } from '../fixtures/test';

setup('log in as standard user and save session', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(process.env.STANDARD_USER ?? '', process.env.PASSWORD ?? '');

  // Make sure login really worked BEFORE saving, otherwise we save a logged-out state
  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({ path: STORAGE_STATE });
});
