import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";

test.describe("SauceDemo - Cart", () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test("should add a product to the cart", async ({ page }) => {
    const itemName = await inventoryPage.getFirstItemName();

    await inventoryPage.addFirstItemToCart();
    await expect(inventoryPage.cartBadge).toHaveText("1");

    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(cartPage.getItemByName(itemName)).toBeVisible();
  });

  test("should add a product to the cart and remove it", async () => {
    await inventoryPage.addFirstItemToCart();
    await expect(inventoryPage.cartBadge).toHaveText("1");

    await inventoryPage.removeFirstItemFromCart();
    await expect(inventoryPage.cartBadge).not.toBeVisible();
    await expect(inventoryPage.firstItemAddButton).toBeVisible();
  });
});