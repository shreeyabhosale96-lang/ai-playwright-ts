import { enterText, clickOn } from '../utils/actions';
import {Page,Locator} from '@playwright/test';
import { decrypt } from '../crypto';

export class LoginPage{

    readonly btnSignIn:Locator;
    readonly txtEmail:Locator;
    readonly txtPassword:Locator;
    readonly btnSubmit:Locator

    constructor(page:Page){
        
          this.btnSignIn=page.getByRole('link', { name: 'Sign in' });
          this.txtEmail= page.locator('#email');
          this.txtPassword=page.getByRole('textbox', { name: 'Password' });
          this.btnSubmit=page.getByRole('button', { name: ' Sign in' });
    }

    async login():Promise<void>{
        await clickOn(this.btnSignIn, 'Sign in link');   
        await enterText(this.txtEmail, process.env.APP_USERNAME!, 'username');
        await enterText(this.txtPassword, decrypt(process.env.APP_PASSWORD_ENCRYPTED!), 'password');
        await clickOn(this.btnSubmit, 'Sign in button');
    }
}