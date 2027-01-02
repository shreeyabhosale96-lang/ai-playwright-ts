import { enterText, clickOn, selectValue, checkBox } from '../../utils/actions';
import {Locator,Page} from "@playwright/test";

export class RegisterPage{
    readonly lnkSignUpLogin: Locator;
    readonly txtnewPageSignUp:Locator;
    readonly txtName:Locator;
    readonly txtEmail:Locator;
    readonly btnSignUp:Locator;
    readonly radTitle:Locator;
    readonly txtPassword:Locator;
    readonly drpDOBDay:Locator;
    readonly drpDOBMonth:Locator;
    readonly drpDOBYear:Locator;
    readonly txtFirstName:Locator;
    readonly txtLastName:Locator
    readonly txtAddress:Locator;
    readonly drpCountry:Locator;
    readonly txtState:Locator;
    readonly txtCity:Locator;
    readonly txtZipCode:Locator;
    readonly txtMobileNumber:Locator
    readonly btnCreateAccount:Locator;
    readonly txtLoginName:Locator;

    constructor(page:Page){
        this.lnkSignUpLogin = page.getByRole('link',{name:'Signup / Login'});
        this.txtnewPageSignUp = page.getByRole('heading',{name:'New User Signup!'});
        this.txtName = page.locator('[data-qa="signup-name"]');
        this.txtEmail = page.locator('[data-qa="signup-email"]');
        this.btnSignUp = page.locator('[data-qa="signup-button"]');
        this.radTitle = page.locator('#id_gender1');
        this.txtPassword = page.locator('[data-qa="password"]');
        this.drpDOBDay = page.locator('[data-qa="days"]');
        this.drpDOBMonth = page.locator('[data-qa="months"]');
        this.drpDOBYear = page.locator('[data-qa="years"]');
        this.txtFirstName = page.locator('[data-qa="first_name"]');
        this.txtLastName = page.locator('[data-qa="last_name"]');
        this.txtAddress = page.locator('[data-qa="address"]');
        this.drpCountry = page.locator('[data-qa="country"]');
        this.txtState = page.locator('[data-qa="state"]');
        this.txtCity = page.locator('[data-qa="city"]');
        this.txtZipCode = page.locator('[data-qa="zipcode"]');
        this.txtMobileNumber = page.locator('[data-qa="mobile_number"]');
        this.btnCreateAccount = page.locator('[data-qa="create-account"]');
        this.txtLoginName = page.getByRole('link',{name:' Logged in as '});
    }

    async clickSignUpLogin():Promise<void>{
        await clickOn(this.lnkSignUpLogin, 'Signup / Login link');
    }

    async RegisterUser(name:string,email:string,password:string,firstName:string,lastName:string,address:string,country:string,state:string,city:string,zipCode:string,mobileNumber:string):Promise<void>{
        await enterText(this.txtName, name, 'name');
        await enterText(this.txtEmail, email, 'email');
        await clickOn(this.btnSignUp, 'Signup button');
        await checkBox(this.radTitle, 'title Mr');
        await enterText(this.txtPassword, password, 'password');
        await selectValue(this.drpDOBDay, '1', 'birth day');
        await selectValue(this.drpDOBMonth, 'January', 'birth month');
        await selectValue(this.drpDOBYear, '1990', 'birth year');
        await enterText(this.txtFirstName, firstName, 'first name');
        await enterText(this.txtLastName, lastName, 'last name');
        await enterText(this.txtAddress, address, 'address');
        await selectValue(this.drpCountry, country, 'country');
        await enterText(this.txtState, state, 'state');
        await enterText(this.txtCity, city, 'city');
        await enterText(this.txtZipCode, zipCode, 'zip code');
        await enterText(this.txtMobileNumber, mobileNumber, 'mobile number');
        await clickOn(this.btnCreateAccount, 'Create Account button');
    }
}