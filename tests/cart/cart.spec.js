import { test, expect } from "../../fixtures/index.js";

const product = "Sauce Labs Backpack";

test.only("adding a product updates the badge and the cart", async ({
  inventoryPage,
  cartPage,
}) => {
  await inventoryPage.open();
  await inventoryPage.addToCart(product);
  await expect(inventoryPage.header.cartBadge).toHaveText("1");

  await inventoryPage.header.openCart();
  await expect(cartPage.itemNamed(product)).toBeVisible();
});

test("user can log out from the header", async ({ page, inventoryPage }) => {
  await inventoryPage.open();
  await inventoryPage.header.logout();
  await expect(page.getByTestId("login-button")).toBeVisible();
});
