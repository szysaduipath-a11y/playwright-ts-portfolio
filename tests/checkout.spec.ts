import { test, expect } from "../fixtures/pomFixtures";
import { CHECKOUT_DATA, USERS } from "../test-data/testData";

test.describe("SauceDemo - Checkout", () => {

  test.beforeEach(async ({ page, loginPage, inventoryPage, cartPage }) => {

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/.*inventory.html/);
    await inventoryPage.addFirstItemToCart();
    await expect(inventoryPage.cartBadge).toHaveText("1");
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/.*cart.html/);
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test("should complete checkout successfully", async ({ page, checkoutPage }) => {
    await checkoutPage.fillCheckoutForm(CHECKOUT_DATA.valid.fistName, CHECKOUT_DATA.valid.lastName, CHECKOUT_DATA.valid.zipCode);
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await checkoutPage.finishPurchase();
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(checkoutPage.completeHeader).toContainText('Thank you for your order!')
  });

  test("should display error for empty first name", async ({ checkoutPage }) => {
    await checkoutPage.fillCheckoutForm(CHECKOUT_DATA.missingFirstName.fistName, CHECKOUT_DATA.missingFirstName.lastName, CHECKOUT_DATA.missingFirstName.zipCode);
    await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
  });
});