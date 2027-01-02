import { enterText, clickOn, selectValue, verifyVisible } from '../utils/actions';
import {Locator,Page} from '@playwright/test';

export class ContactPage{

    readonly btnContactUs:Locator;
    readonly titleContactUs:Locator;
    readonly drpSubjectHeading:Locator;
    readonly txtEmail:Locator;
    readonly txtMessage:Locator;
    readonly txtSuccessfullyMsg:Locator;
    readonly btnSend:Locator;

    constructor(page:Page){
        this.btnContactUs = page.locator("#contact-link");
        this.titleContactUs = page.locator(".page-heading");
        this.drpSubjectHeading =page.locator("#id_contact");
        this.txtEmail = page.locator("#email");
        this.txtMessage = page.getByRole('textbox',{name:'message'});
        this.txtSuccessfullyMsg = page.locator("p.alert.alert-success");
        this.btnSend = page.locator("#submitMessage");
    }

    async clickContactUs():Promise<void>{
        await clickOn(this.btnContactUs, 'Contact us link');
    }

    async enterDetailsContactUs(subjectHeading:string, email:string,message:string):Promise<void>{
        await verifyVisible(this.titleContactUs, 'Contact us page title');
        await selectValue(this.drpSubjectHeading, { label: "Customer service" }, 'subject heading');
        await enterText(this.txtEmail, email, 'email');
        await enterText(this.txtMessage, message, 'message');
        await clickOn(this.btnSend, 'Send button');
    }

    async validateSuccessfullyMsg():Promise<void>{
        await verifyVisible(this.txtSuccessfullyMsg, 'success message');
    }
}

