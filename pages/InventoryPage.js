import { BasePage } from "./BasePage.js";

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.getByTestId("title");
    this.items = page.getByTestId("inventory-item");
  }

  async open() {
    await this.page.goto("/inventory.html");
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
