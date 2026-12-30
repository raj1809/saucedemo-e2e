import { BasePage } from './BasePage.js';

export class CartPage extends BasePage {
  constructor(page) {
    super(page);
    // Look only inside the cart, because the products page uses the same test id.
    this.items = page
      .getByTestId('cart-contents-container')
      .getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
  }

  itemNamed(name) {
    return this.items.filter({ hasText: name });
  }

  async removeItem(name) {
    await this.itemNamed(name).getByRole('button', { name: 'Remove' }).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
