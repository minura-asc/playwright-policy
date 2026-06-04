import { test, expect } from '@playwright/test';

// Bad: module-level mutable state
let loggedInUser = null;
var sessionToken = '';

test('user can log in', async ({ page }) => {

  // Bad: locator defined in test block
  const usernameField = page.locator('#username-input');
  const passwordField = page.locator('#password-field');
  const submitBtn = page.locator('.btn-submit-47');

  // Bad: direct page actions in test block
  await page.goto('/login');
  await page.fill('#username-input', 'admin');
  await page.fill('#password-field', 'password123');
  await page.fill('[name="firstName"]', 'John');
  await page.fill('[name="lastName"]', 'Doe');
  await page.fill('[name="email"]', 'john@test.com');
  await page.fill('[name="phone"]', '555-1234');
  await page.fill('[name="address"]', '123 Main St');
  await page.fill('[name="city"]', 'Springfield');
  await page.fill('[name="zip"]', '62701');
  await page.click('.btn-submit-47');

  loggedInUser = 'admin';
  sessionToken = 'abc123';

  await expect(page).toHaveURL('/dashboard');
});