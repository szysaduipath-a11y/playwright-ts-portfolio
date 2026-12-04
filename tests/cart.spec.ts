import { test, expect } from "../fixtures/pomFixtures";
import { USERS } from "../test-data/testData";

test.describe("SauceDemo - Cart", () => {

  test.beforeEach(async ({ page, loginPage}) => {

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test("should add a product to the cart", async ({ page, inventoryPage, cartPage }) => {
    const itemName = await inventoryPage.getFirstItemName();

    await inventoryPage.addFirstItemToCart();
    await expect(inventoryPage.cartBadge).toHaveText("1");

    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(cartPage.getItemByName(itemName)).toBeVisible();
  });

  test("should add a product to the cart and remove it", async ({ inventoryPage }) => {
    await inventoryPage.addFirstItemToCart();
    await expect(inventoryPage.cartBadge).toHaveText("1");

    await inventoryPage.removeFirstItemFromCart();
    await expect(inventoryPage.cartBadge).not.toBeVisible();
    await expect(inventoryPage.firstItemAddButton).toBeVisible();
  });
});