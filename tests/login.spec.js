// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

const PASSWORD = 'secret_sauce';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('standard_user logs in successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('standard_user', PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  test('shows an error for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('standard_user', 'wrong_password');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service'
    );
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('shows an error for locked out user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('locked_out_user', PASSWORD);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
  });

  test('shows an error when username is missing', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.passwordInput.fill(PASSWORD);
    await loginPage.loginButton.click();

    await expect(loginPage.errorMessage).toContainText('Username is required');
  });

  test('shows an error when password is missing', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.usernameInput.fill('standard_user');
    await loginPage.loginButton.click();

    await expect(loginPage.errorMessage).toContainText('Password is required');
  });

  test('dismiss button clears the error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('standard_user', 'wrong_password');
    await expect(loginPage.errorMessage).toBeVisible();

    await loginPage.errorDismissButton.click();
    await expect(loginPage.errorMessage).toBeHidden();
  });
});
