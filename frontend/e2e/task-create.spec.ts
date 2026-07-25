import { test, expect } from '@playwright/test';

/**
 * Helper: registers a fresh user and logs in, leaving the browser on
 * /dashboard, authenticated. Each e2e file gets its own unique user so tests
 * don't interfere with each other's data.
 */
async function registerAndLogin(page: import('@playwright/test').Page, username: string) {
  const password = 'StrongPass123';
  await page.goto('/register');
  await page.getByTestId('register-username').fill(username);
  await page.getByTestId('register-email').fill(`${username}@example.com`);
  await page.getByTestId('register-password').fill(password);
  await page.getByTestId('register-password2').fill(password);
  await page.getByTestId('register-submit').click();

  await expect(page).toHaveURL(/.*login/);
  await page.getByTestId('login-username').fill(username);
  await page.getByTestId('login-password').fill(password);
  await page.getByTestId('login-submit').click();
  await expect(page).toHaveURL(/.*dashboard/);
}

test.describe('Create Task', () => {
  test('a logged-in user can create a new task', async ({ page }) => {
    const username = `create_user_${Date.now()}`;
    await registerAndLogin(page, username);

    await page.goto('/tasks');
    await page.getByTestId('task-title-input').fill('Finish e2e tests');
    await page.getByTestId('task-description-input').fill('Cover create/edit/delete flows');
    await page.getByTestId('task-priority-input').selectOption('HIGH');
    await page.getByTestId('task-status-input').selectOption('TODO');
    await page.getByTestId('task-submit').click();

    await expect(page.getByText('Finish e2e tests')).toBeVisible();
    await expect(page.getByText('HIGH')).toBeVisible();
  });
});
