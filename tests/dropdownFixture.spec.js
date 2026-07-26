import { test, expect } from "../fixtures/login.fixture";

test("The user can sort the price from low to high", async ({ loginPage:page }) => {
 await page.locator("data-test=product-sort-container").selectOption("lohi");
 await expect(page.locator("data-test=active-option")).toContainText('Price (low to high)');

});

test("The user can sort the price from high to low", async ({ loginPage:page }) => {
 await page.locator("data-test=product-sort-container").selectOption("hilo");
 await expect(page.locator("data-test=active-option")).toContainText('Price (high to low)');

});

test("The user can sort the product by ascending", async ({ loginPage:page }) => {
 await page.locator("data-test=product-sort-container").selectOption("az");
 await expect(page.locator("data-test=active-option")).toContainText('Name (A to Z)');
});

test("The user can sort the product by descending", async ({ loginPage:page }) => {
await page.locator("data-test=product-sort-container").selectOption("za");
await expect(page.locator("data-test=active-option")).toContainText('Name (Z to A)');
});
