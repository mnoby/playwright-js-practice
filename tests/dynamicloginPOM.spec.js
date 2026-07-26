import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login using valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login( 'visual_user', 'secret_sauce');
});