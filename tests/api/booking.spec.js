import { test, expect } from '../../fixtures/index.js';

test('a created booking can be read back', async ({ bookingApi, booking }) => {
  const response = await bookingApi.get(booking.bookingid);

  expect(response.status()).toBe(200);
  // const body = await response.json();
  // expect(body.firstname).toBe(booking.booking.firstname);
  // expect(body.totalprice).toBe(booking.booking.totalprice);
  expect(await response.json()).toEqual(booking.booking);
 
});

test('reading a booking that does not exist returns 404', async ({ bookingApi }) => {
  const response = await bookingApi.get(999999999);
  expect(response.status()).toBe(404);
});