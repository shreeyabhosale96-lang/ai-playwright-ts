import { test,expect } from '@playwright/test';
import { RegisterPage } from '../../pages/AutomationWebstiePages/RegisterPage';
import { readExcel } from '../../utils/excelReader';

type RegisterRow = {
    name: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    address: string;
    country: string;
    state: string;
    city: string;
    zipCode: string;
    mobileNumber: string;
};

const rows = readExcel<RegisterRow>('registerData.xlsx', 'Register');

// This site needs no saved login session
test.use({ storageState: { cookies: [], origins: [] } });

for (const row of rows) {
    test(`Register User: ${row.name}`, async ({ page }) => {
        // Add a timestamp so the email is new on every run
        const email = row.email.replace('@', `+${Date.now()}@`);

        await page.goto('https://automationexercise.com/');
        const registerPage = new RegisterPage(page);
        await registerPage.clickSignUpLogin();
        await registerPage.RegisterUser(
            row.name, email, row.password, row.firstName, row.lastName, row.address,
            row.country, row.state, row.city, row.zipCode, row.mobileNumber,
        );
        expect(await registerPage.lnkSignUpLogin).toHaveText(` Logged in as ${row.name} `);
    });
}
