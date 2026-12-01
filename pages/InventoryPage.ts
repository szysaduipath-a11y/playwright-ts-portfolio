import { Page, Locator } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly firstItem: Locator;
  readonly firstItemName: Locator;
  readonly firstItemAddButton: Locator;
  readonly firstItemRemoveButton: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstItem = page.locator(".inventory_item").first();
    this.firstItemName = this.firstItem.locator(".inventory_item_name");
    this.firstItemAddButton = this.firstItem.getByRole("button", {
      name: "Add to cart",
    });
    this.firstItemRemoveButton = this.firstItem.getByRole("button", {
      name: "Remove",
    });
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.cartLink = page.locator(".shopping_cart_link");
  }

  async getFirstItemName(): Promise<string> {
    return await this.firstItemName.innerText();
  }

  async addFirstItemToCart() {
    await this.firstItemAddButton.click();
  }

  async removeFirstItemFromCart() {
    await this.firstItemRemoveButton.click();
  }

  async goToCart() {
    await this.cartLink.click();
  }
}