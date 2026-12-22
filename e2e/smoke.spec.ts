import { expect, test } from '@playwright/test';

test('app starts on Home with the disclaimer', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Not a medical device')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add Reading' })).toBeVisible();
});

test('bottom tabs and the Add Reading modal navigate', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('tab', { name: /History/ }).click();
  await expect(page).toHaveURL(/\/history$/);
  await expect(page.getByText('Your Readings will appear here.')).toBeVisible();

  await page.getByRole('tab', { name: /Settings/ }).click();
  await expect(page).toHaveURL(/\/settings$/);
  await expect(page.getByText('Settings will appear here.')).toBeVisible();

  await page.getByRole('tab', { name: /Home/ }).click();
  await page.getByRole('button', { name: 'Add Reading' }).click();
  await expect(page).toHaveURL(/\/add-reading$/);
  await expect(page.getByText('The Reading form will appear here.')).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page).toHaveURL(/\/$/);
});
