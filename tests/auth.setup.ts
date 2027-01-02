import { decrypt } from '../crypto';
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

setup('login' , async ({page}) =>{
   // await page.goto('/');
  await new LoginPage(page).login();
  await expect(page.getByRole('link', { name: 'Sign out' })).toBeVisible();  // adjust to your site
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
	console.log("Login successfully............");
});


