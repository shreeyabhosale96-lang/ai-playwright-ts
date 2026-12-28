import { test, expect } from '@playwright/test';
import { decrypt } from '../crypto';

test('Invalid Credentials', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.locator('#email').fill('shreeyabhosale96@gamil.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Iamthebest@96');
  await page.getByRole('button', { name: ' Sign in' }).click();
  await page.getByText('Authentication failed.').click();
  await expect(page.getByText('Authentication failed.')).toBeVisible();
  await page.getByText('Authentication failed.').click();
});

test('Valid Credentials', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.locator('#email').fill(process.env.APP_USERNAME!);
  await page.getByRole('textbox', { name: 'Password' }).fill(decrypt(process.env.APP_PASSWORD_ENCRYPTED!));
  await page.getByRole('button', { name: ' Sign in' }).click();
  await expect(page.getByRole('link', { name: 'Shreeya Bhosale' })).toBeVisible();
});



