import { test as base } from '@playwright/test';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
export { expect } from '@playwright/test';

export type MyFixtures = {
    contactPage: ContactPage;
    loginPage: LoginPage;
}

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        page.goto("/");
        const loginPage = new LoginPage(page);
        await loginPage.login();
        use(loginPage);
    },
    contactPage: async ({ page }, use) => {
        page.goto("/");
        const contactPage = new ContactPage(page);
        await contactPage.clickContactUs();
        await contactPage.enterDetailsContactUs("Customer service", "shreeyabhosale123@gmail.com", "I am the best");
        use(contactPage);
        console.log("I have enter details in contact Page");
    }
});
