import { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;
  readonly itemNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.getByRole("button", { name: "Checkout" });
    this.itemNames = page.getByTestId("inventory-item-name");
  }

  getItemByName(name: string): Locator {
    return this.itemNames.filter({ hasText: name });
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}