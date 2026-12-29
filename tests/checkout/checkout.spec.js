import { test, expect } from '../../fixtures/index.js';
import { buildCustomer } from '../../data/factories.js';

test('user can buy a product end to end', async ({ inventoryPage, cartPage, checkoutPage }) => {
  await inventoryPage.open();
  await inventoryPage.addToCart('Sauce Labs Bike Light');
  await inventoryPage.header.openCart();
  await cartPage.checkout();

  //await checkoutPage.fillCustomer({ firstName: 'Test', lastName: 'User', postalCode: '2000' });
  await checkoutPage.fillCustomer(buildCustomer());
  await checkoutPage.finish();

  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});