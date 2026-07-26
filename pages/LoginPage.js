import { expect, test } from '@playwright/test';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.logo = page.locator('.login_logo');
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.title = page.locator('data-test=title');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
    await expect(this.logo).toContainText('Swag Labs');
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async loginstandardUser() {
    await this.goto();
    await this.login('standard_user', 'secret_sauce');
    await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(this.title).toContainText('Products');
  }
}