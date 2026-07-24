import { test, expect } from '@playwright/test';

test('Login using valid credentials', async ({ page }) => {
await page.goto('https://www.saucedemo.com/');

await expect(page.locator('.login_logo')).toContainText('Swag Labs');

// await page.locator('#user-name').waitFor({ state: 'visible' });
await page.locator('#user-name').fill('standard_user');
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click()

await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
await expect(page.locator('data-test=title')).toContainText('Products');


// await page.waitForTimeout(5000);
});
