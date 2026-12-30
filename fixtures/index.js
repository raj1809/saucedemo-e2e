import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { BookingApi } from '../api/BookingApi.js';
import { buildBooking } from '../data/factories.js';
import { env } from '../config/env.js';

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  bookingApi: async ({ request }, use) => {
    const api = new BookingApi(request);
    await api.login(env.api.username, env.api.password);
    await use(api);
  },

  guestApi: async ({ request }, use) => {
    await use(new BookingApi(request));
  },

  booking: async ({ bookingApi }, use) => {
    const created = await bookingApi.create(buildBooking());
    await use(created);
    const deleted = await bookingApi.delete(created.bookingid);
    if (!deleted.ok()) {
      throw new Error(`Booking cleanup failed: ${deleted.status()}`);
    }
  },
});

export { expect };
