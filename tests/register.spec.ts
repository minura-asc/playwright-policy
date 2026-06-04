import { test } from '@playwright/test';

test('user registers', async ({ page }) => {
  await page.fill('[name="firstName"]', 'John');
  await page.fill('[name="lastName"]', 'Doe');
  await page.fill('[name="email"]', 'john@test.com');
  await page.fill('[name="phone"]', '555-1234');
  await page.fill('[name="address"]', '123 Main St');
  await page.fill('[name="city"]', 'Springfield');
  await page.fill('[name="state"]', 'IL');
  await page.fill('[name="zip"]', '62701');
  await page.fill('[name="country"]', 'US');
});