import { test, expect } from '../Fixtures';
import { ContactPage } from '../pages/ContactPage';
test('Contact Us', async ({ contactPage }) => {
	await contactPage.validateSuccessfullyMsg();
	console.log("I have validated successfully message");
})