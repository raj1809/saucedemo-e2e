import { BasePage } from "./BasePage.js";

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.getByTestId("title");
    this.items = page.getByTestId("inventory-item");
    this.sortDropdown = page.getByTestId("product-sort-container");
    this.prices = page.getByTestId("inventory-item-price");
  }

  async open() {
    await this.page.goto("/inventory.html");
  }

  // option is the dropdown value: "az", "za", "lohi" or "hilo"
  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }

  // Returns the prices on the page as numbers, e.g. "$7.99" becomes 7.99
  async getPrices() {
    const texts = await this.prices.allTextContents();
    return texts.map((text) => Number(text.replace("$", "")));
  }

  productCard(name) {
    return this.items.filter({ hasText: name });
  }

  async addToCart(name) {
    await this.productCard(name)
      .getByRole("button", { name: "Add to cart" })
      .click();
  }
}
