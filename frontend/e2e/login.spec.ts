import { test, expect } from '@playwright/test';

/**
 * End-to-end test: a brand new user can register, then log in, and lands
 * on the Dashboard.
 */
test.describe('Registration and Login', () => {
  test('a new user can register and then log in', async ({ page }) => {
    const uniqueUser = `user_${Date.now()}`;
    const password = 'StrongPass123';

    // --- Register ---
    await page.goto('/register');
    await page.getByTestId('register-username').fill(uniqueUser);
    await page.getByTestId('register-email').fill(`${uniqueUser}@example.com`);
    await page.getByTestId('register-password').fill(password);
    await page.getByTestId('register-password2').fill(password);
    await page.getByTestId('register-submit').click();

    // Registering redirects to the login page.
    await expect(page).toHaveURL(/.*login/);

    // --- Log in ---
    await page.getByTestId('login-username').fill(uniqueUser);
    await page.getByTestId('login-password').fill(password);
    await page.getByTestId('login-submit').click();

    // A successful login redirects to the dashboard.
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.getByText(`Hi, ${uniqueUser}`)).toBeVisible();
  });

  test('shows an error toast on invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.getByTestId('login-username').fill('nonexistent_user');
    await page.getByTestId('login-password').fill('wrongpassword');
    await page.getByTestId('login-submit').click();

    await expect(page.getByTestId('toast-container')).toBeVisible();
    await expect(page.getByText(/invalid username or password/i)).toBeVisible();
  });
});
