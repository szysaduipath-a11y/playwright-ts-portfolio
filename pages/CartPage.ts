import { Page, Locator, expect } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.getByRole("button", { name: "Checkout" });
  }

  getItemByName(name: string): Locator {
    return this.page.getByText(name);
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
