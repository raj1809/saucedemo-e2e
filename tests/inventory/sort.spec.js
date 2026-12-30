import { test, expect } from '../../fixtures/index.js';

test('sorting by price low to high shows prices in ascending order', async ({
  inventoryPage,
}) => {
  await inventoryPage.open();
  await expect(inventoryPage.items).toHaveCount(6);

  await inventoryPage.sortBy('lohi');
  await expect(inventoryPage.sortDropdown).toHaveValue('lohi');

  const prices = await inventoryPage.getPrices();
  expect(prices).toHaveLength(6);
  // Two products cost the same, so "ascending" means each price is >= the one before.
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});
