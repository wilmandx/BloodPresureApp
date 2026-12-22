import { expect, test } from '@playwright/test';

test('app starts and shows the home screen', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('BP Tracker')).toBeVisible();
});
