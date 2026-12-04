import { test, expect } from "../fixtures/pomFixtures";
import { USERS } from "../test-data/testData";

test.describe("SauceDemo - Sorting", () => {

  test.beforeEach(async ({ page, loginPage }) => {

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test("should sort products by price low to high", async ({ inventoryPage }) => {
    let prices = await inventoryPage.getAllProductPrices();
    prices.sort((a,b) => a - b);
    await inventoryPage.chooseSortingType('lohi');
    const sortedNames = await inventoryPage.getAllProductPrices();
    await expect(sortedNames).toEqual(prices);
  });

    test("should sort products by name Z to A", async ({ inventoryPage }) => {
    let names = await inventoryPage.getAllProductNames();
    console.log(names);
    names.sort().reverse();
    console.log(names);
    await inventoryPage.chooseSortingType('za');
    const sortedNames = await inventoryPage.getAllProductNames();
    await expect(sortedNames).toEqual(names);
  });
});
