import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login using valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

 await loginPage.loginstandardUser();
});