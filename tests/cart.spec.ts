import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test.describe("SauceDemo - Cart", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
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
