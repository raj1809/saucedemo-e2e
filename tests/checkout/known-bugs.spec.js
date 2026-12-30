import { test, expect } from '../../fixtures/index.js';
import { buildCustomer } from '../../data/factories.js';
import { env } from '../../config/env.js';

// test.fail() means: we know this is broken, so we expect it to fail.

test('item total shows two decimal places', async ({
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {
  test.fail();
  await inventoryPage.open();
  await inventoryPage.addToCart('Sauce Labs Bike Light');
  await inventoryPage.addToCart('Sauce Labs Fleece Jacket');
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutPage.fillCustomer(buildCustomer());

  await expect(checkoutPage.itemTotal).toHaveText('Item total: $59.98');
});

test('an empty cart cannot be checked out', async ({
  inventoryPage,
  cartPage,
}) => {
  test.fail();
  await inventoryPage.open();
  await inventoryPage.header.openCart();

  await expect(cartPage.checkoutButton).toBeDisabled();
});

test.describe('visual_user', () => {
  // Start logged out, because this test uses a different user.
  test.use({ storageState: { cookies: [], origins: [] } });

  test('product price is the same in the list and the cart', async ({
    loginPage,
    inventoryPage,
    cartPage,
  }) => {
    test.fail();
    const product = 'Sauce Labs Bike Light';

    await loginPage.open();
    await loginPage.login(
      env.users.visual.username,
      env.users.standard.password,
    );

    const listedPrice = await inventoryPage
      .productCard(product)
      .getByTestId('inventory-item-price')
      .textContent();

    await inventoryPage.addToCart(product);
    await inventoryPage.header.openCart();

    await expect(
      cartPage.itemNamed(product).getByTestId('inventory-item-price'),
    ).toHaveText(listedPrice);
  });
});
