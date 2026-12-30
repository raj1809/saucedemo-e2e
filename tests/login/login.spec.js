import { test, expect } from '../../fixtures/index.js';
import { env } from '../../config/env.js';

test.describe('Login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('valid user lands on the products page', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    const { username, password } = env.users.standard;
    await loginPage.login(username, password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('wrong password shows an error', async ({ loginPage }) => {
    await loginPage.login(env.users.standard.username, 'wrong_password');
    await expect(loginPage.errorMessage).toContainText('do not match');
  });

  test('locked out user cannot log in', async ({ loginPage }) => {
    await loginPage.login(
      env.users.locked.username,
      env.users.standard.password,
    );
    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  test('empty username shows a required error', async ({ loginPage }) => {
    await loginPage.login('', 'any_password');
    await expect(loginPage.errorMessage).toContainText('Username is required');
  });
});
