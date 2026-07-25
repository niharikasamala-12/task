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

test.describe('Delete Task', () => {
  test('a user can delete a task', async ({ page }) => {
    const username = `delete_user_${Date.now()}`;
    await registerAndLogin(page, username);

    await page.goto('/tasks');
    await page.getByTestId('task-title-input').fill('Task to delete');
    await page.getByTestId('task-submit').click();
    await expect(page.getByText('Task to delete')).toBeVisible();

    // Accept the confirm() dialog that TaskList triggers before deleting.
    page.once('dialog', (dialog) => dialog.accept());

    const taskItem = page.locator('[data-testid^="task-item-"]').first();
    const testId = await taskItem.getAttribute('data-testid');
    const taskId = testId?.replace('task-item-', '');
    await page.getByTestId(`task-delete-${taskId}`).click();

    await expect(page.getByText('Task to delete')).not.toBeVisible();
  });
});
