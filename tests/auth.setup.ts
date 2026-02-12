import { test as setup, expect } from '@playwright/test';

const authFile = '.auth/user.json';

setup('authenticate as standard_user', async ({ page }) => {
    // Discovery & Auth Setup
    await page.goto('https://www.saucedemo.com/');

    // Using reliable data-test selectors as discovered
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Verify login by checking inventory container
    await expect(page.locator('#inventory_container').first()).toBeVisible();

    // Save storage state
    await page.context().storageState({ path: authFile });
});
