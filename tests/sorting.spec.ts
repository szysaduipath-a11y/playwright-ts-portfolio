import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";

test.describe("SauceDemo - Sorting", () => {
  let checkoutPage: CheckoutPage;
let inventoryPage: InventoryPage;
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test("should sort products by price low to high", async ({ page }) => {
    let prices = await inventoryPage.getAllProductPrices();
    prices.sort((a,b) => a - b);
    await inventoryPage.chooseSortingType('lohi');
    const sortedNames = await inventoryPage.getAllProductPrices();
    await expect(sortedNames).toEqual(prices);
  });

    test("should sort products by name Z to A", async ({ page }) => {
    let names = await inventoryPage.getAllProductNames();
    console.log(names);
    names.sort().reverse();
    console.log(names);
    await inventoryPage.chooseSortingType('za');
    const sortedNames = await inventoryPage.getAllProductNames();
    await expect(sortedNames).toEqual(names);
  });
});
