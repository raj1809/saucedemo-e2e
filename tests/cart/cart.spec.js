import { test, expect } from '../../fixtures/index.js';

const product = 'Sauce Labs Backpack';

test('adding a product updates the badge and the cart', async ({
  inventoryPage,
  cartPage,
}) => {
  await inventoryPage.open();
  await inventoryPage.addToCart(product);
  await expect(inventoryPage.header.cartBadge).toHaveText('1');

  await inventoryPage.header.openCart();
  await expect(cartPage.itemNamed(product)).toBeVisible();
});

test('user can log out from the header', async ({
  inventoryPage,
  loginPage,
}) => {
  await inventoryPage.open();
  await inventoryPage.header.logout();
  await expect(loginPage.loginButton).toBeVisible();
});

test('Add a product to the cart, remove it, and check that the cart is empty', async ({
  inventoryPage,
  cartPage,
}) => {
  await inventoryPage.open();
  await inventoryPage.addToCart(product);
  await expect(inventoryPage.header.cartBadge).toHaveText('1');
  await inventoryPage.header.openCart();
  await expect(cartPage.itemNamed(product)).toBeVisible();

  await cartPage.removeItem(product);
  await expect(cartPage.items).toHaveCount(0);
  await expect(inventoryPage.header.cartBadge).toBeHidden();
});
