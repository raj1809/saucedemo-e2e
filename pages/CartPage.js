import { BasePage } from './BasePage.js';

export class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.items = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
  }

  itemNamed(name) {
    return this.items.filter({ hasText: name });
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
