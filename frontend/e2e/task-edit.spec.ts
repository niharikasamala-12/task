import { test, expect, Page } from '@playwright/test';

async function registerAndLogin(page: Page, username: string) {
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

test.describe('Edit Task', () => {
  test('a user can edit an existing task', async ({ page }) => {
    const username = `edit_user_${Date.now()}`;
    await registerAndLogin(page, username);

    // Create a task first.
    await page.goto('/tasks');
    await page.getByTestId('task-title-input').fill('Original title');
    await page.getByTestId('task-submit').click();
    await expect(page.getByText('Original title')).toBeVisible();

    // Click Edit on the newly created task (grab its id from the row).
    const taskItem = page.locator('[data-testid^="task-item-"]').first();
    const testId = await taskItem.getAttribute('data-testid');
    const taskId = testId?.replace('task-item-', '');

    await page.getByTestId(`task-edit-${taskId}`).click();
    await page.getByTestId('task-title-input').fill('Updated title');
    await page.getByTestId('task-status-input').selectOption('DONE');
    await page.getByTestId('task-submit').click();

    await expect(page.getByText('Updated title')).toBeVisible();
    await expect(page.getByText('Done')).toBeVisible();
  });
});
