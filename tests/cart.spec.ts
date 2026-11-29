import { test, expect } from "@playwright/test";

test.describe("SauceDemo - Cart", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/.*inventory.html/);
  });
  
  test("should add a product to the cart", async ({ page }) => {
    const item = page.locator(".inventory_item").first();
    const itemName = await item.locator(".inventory_item_name").innerText();
    await item.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
    await page.locator(".shopping_cart_link").click();
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(page.getByText(itemName)).toBeVisible();
  });

  test("should add a product to the cart and remove it", async ({ page }) => {
    const item = page.locator(".inventory_item").first();
    const cartBadge = page.locator(".shopping_cart_badge");
    const addButton = item.getByRole("button", { name: "Add to cart" });
    await addButton.click();
    await expect(cartBadge).toHaveText("1");
    await item.getByRole("button", { name: "Remove" }).click();
    await expect(cartBadge).not.toBeVisible();
    await expect(addButton).toBeVisible();
  });
});
