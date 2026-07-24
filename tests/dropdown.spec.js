import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await expect(page.locator(".login_logo")).toContainText("Swag Labs")

  // await page.locator('#user-name').waitFor({ state: 'visible' });
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();

  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
  await expect(page.locator("data-test=title")).toContainText("Products")
});

test("The user can sort the price from low to high", async ({ page }) => {
 await page.locator("data-test=product-sort-container").selectOption("lohi");
 await expect(page.locator("data-test=active-option")).toContainText('Price (low to high)');

});

test("The user can sort the price from high to low", async ({ page }) => {
 await page.locator("data-test=product-sort-container").selectOption("hilo");
 await expect(page.locator("data-test=active-option")).toContainText('Price (high to low)');

});

test("The user can sort the product by ascending", async ({ page }) => {
 await page.locator("data-test=product-sort-container").selectOption("az");
 await expect(page.locator("data-test=active-option")).toContainText('Name (A to Z)');
});

test("The user can sort the product by descending", async ({ page }) => {
await page.locator("data-test=product-sort-container").selectOption("za");
await expect(page.locator("data-test=active-option")).toContainText('Name (Z to A)');
});
