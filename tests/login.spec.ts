import { test } from '@playwright/test';

test('user logs in', async ({ page }) => {
  const username = page.locator('[data-testid="username"]');
  await page.goto('/login');
  await page.fill('#password', 'secret');
  await page.click('button[type="submit"]');
});