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
    this.firstItem = page.getByTestId("inventory-item").first();
    this.firstItemName = this.firstItem.getByTestId("inventory-item-name");
    this.firstItemAddButton = this.firstItem.getByRole("button", {
      name: "Add to cart",
    });
    this.firstItemRemoveButton = this.firstItem.getByRole("button", {
      name: "Remove",
    });
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.cartLink = page.getByTestId("shopping-cart-link");
    this.productSort = page.getByTestId("product-sort-container");
    this.allProductNames = page.getByTestId("inventory-item-name");
    this.allProductPrices = page.getByTestId("inventory-item-price");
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

  async chooseSortingType(sortingType: ('az' | 'za' | 'lohi' | 'hilo')) {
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