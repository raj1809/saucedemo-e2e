import { test, expect } from '../../fixtures/index.js';

test('logged-in user sees 6 products', async ({ inventoryPage }) => {
  await inventoryPage.open();
  await expect(inventoryPage.title).toHaveText('Products');
  await expect(inventoryPage.items).toHaveCount(6);
});
