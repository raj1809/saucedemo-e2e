import { test, expect } from '../../fixtures/index.js';
import { buildCustomer } from '../../data/factories.js';

test('user can buy a product end to end', async ({
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {
  await inventoryPage.open();
  await inventoryPage.addToCart('Sauce Labs Bike Light');
  await inventoryPage.header.openCart();
  await cartPage.checkout();

  await checkoutPage.fillCustomer(buildCustomer());
  await checkoutPage.finish();

  await expect(checkoutPage.completeHeader).toHaveText(
    'Thank you for your order!',
  );
});

test('overview shows the correct item total, tax and total', async ({
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {
  await inventoryPage.open();
  await inventoryPage.addToCart('Sauce Labs Backpack'); // $29.99
  await inventoryPage.addToCart('Sauce Labs Bike Light'); // $9.99
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutPage.fillCustomer(buildCustomer());

  // Worked out by hand: 29.99 + 9.99 = 39.98, 8% tax = 3.20, total = 43.18
  await expect(checkoutPage.itemTotal).toHaveText('Item total: $39.98');
  await expect(checkoutPage.tax).toHaveText('Tax: $3.20');
  await expect(checkoutPage.total).toHaveText('Total: $43.18');
});

const requiredFields = [
  { field: 'firstName', message: 'First Name is required' },
  { field: 'lastName', message: 'Last Name is required' },
  { field: 'postalCode', message: 'Postal Code is required' },
];

for (const { field, message } of requiredFields) {
  test(`checkout stops when ${field} is empty`, async ({ checkoutPage }) => {
    await checkoutPage.open();
    await checkoutPage.fillCustomer(buildCustomer({ [field]: '' }));
    await expect(checkoutPage.errorMessage).toContainText(message);
  });
}
