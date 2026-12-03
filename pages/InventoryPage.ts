import { Page, Locator } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly firstItem: Locator;
  readonly firstItemName: Locator;
  readonly firstItemAddButton: Locator;
  readonly firstItemRemoveButton: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly productSort: Locator;
  readonly allProductNames: Locator;
  readonly allProductPrices: Locator;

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
    this.productSort = page.locator('[data-test="product-sort-container"]');
    this.allProductNames = page.locator('[data-test="inventory-item-name"]');
    this.allProductPrices = page.locator('[data-test="inventory-item-price"]');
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

  async chooseSortingType(sortingType: string) {
    await this.productSort.selectOption(sortingType);
  }

  async getAllProductNames(): Promise<string[]> {
    return await this.allProductNames.allInnerTexts();
  }

  async getAllProductPrices(): Promise<number[]> {
    const priceTexts = await this.allProductPrices.allInnerTexts();
    return priceTexts.map((price) => Number(price.replace('$', '')));
  }
}