import { test, expect } from '../Fixtures';


test('Contact us',async({page,contactPage})=>{

   await expect(contactPage.titleContactUs).toBeVisible();
   await contactPage.validateSuccessfullyMsg();
   console.log("I have validated successfully message");
});