import { test, expect } from '../../fixtures/index.js';
import { buildBooking } from '../../data/factories.js';

test('a created booking can be read back', async ({ bookingApi, booking }) => {
  const response = await bookingApi.get(booking.bookingid);

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual(booking.booking);
});

test('reading a booking that does not exist returns 404', async ({
  bookingApi,
}) => {
  const response = await bookingApi.get(999999999);
  expect(response.status()).toBe(404);
});

test('a booking can be updated', async ({ bookingApi, booking }) => {
  const changes = buildBooking({ additionalneeds: 'Late checkout' });

  const response = await bookingApi.update(booking.bookingid, changes);
  expect(response.status()).toBe(200);

  const saved = await bookingApi.get(booking.bookingid);
  expect(await saved.json()).toEqual(changes);
});

test('a deleted booking can no longer be read', async ({ bookingApi }) => {
  // The booking fixture would delete it a second time, so create one here.
  const { bookingid } = await bookingApi.create(buildBooking());

  const deleted = await bookingApi.delete(bookingid);
  expect(deleted.status()).toBe(201);

  const response = await bookingApi.get(bookingid);
  expect(response.status()).toBe(404);
});

test('a guest cannot update a booking', async ({
  guestApi,
  bookingApi,
  booking,
}) => {
  const response = await guestApi.update(booking.bookingid, buildBooking());
  expect(response.status()).toBe(403);

  const saved = await bookingApi.get(booking.bookingid);
  expect(await saved.json()).toEqual(booking.booking);
});

test('a guest cannot delete a booking', async ({
  guestApi,
  bookingApi,
  booking,
}) => {
  const response = await guestApi.delete(booking.bookingid);
  expect(response.status()).toBe(403);

  const saved = await bookingApi.get(booking.bookingid);
  expect(saved.status()).toBe(200);
});

for (const field of ['firstname', 'lastname', 'totalprice', 'depositpaid']) {
  test(`an update without ${field} is rejected`, async ({
    bookingApi,
    booking,
  }) => {
    const incomplete = buildBooking({ [field]: undefined });
    const response = await bookingApi.update(booking.bookingid, incomplete);
    expect(response.status()).toBe(400);
  });
}
