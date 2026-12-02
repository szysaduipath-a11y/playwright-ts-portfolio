import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";

test.describe("SauceDemo - Checkout", () => {
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");
    await expect(page).toHaveURL(/.*inventory.html/);
    await inventoryPage.addFirstItemToCart();
    await expect(inventoryPage.cartBadge).toHaveText("1");
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/.*cart.html/);
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test("should complete checkout successfully", async ({ page }) => {
    await checkoutPage.fillCheckoutForm('Bob', 'Marley', '02108');
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await checkoutPage.finishPurchase();
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(checkoutPage.completeHeader).toContainText('Thank you for your order!')
  });

  test("should display error for empty first name", async () => {
    await checkoutPage.fillCheckoutForm('', 'Stalone', '10001');
    await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
  });
});