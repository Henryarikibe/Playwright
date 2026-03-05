import { Locator, Page, expect } from "@playwright/test";

export class Registration {
    readonly page: Page;
    readonly signup: Locator;
    readonly newUserSignupText: Locator;
    readonly signupName: Locator;
    readonly signupEmail: Locator
    readonly signupButton: Locator;
    readonly enterAccountInfoText: Locator;
    readonly mr: Locator;
    readonly password: Locator;
    readonly days: Locator;
    readonly months: Locator;
    readonly years: Locator;
    readonly newsletter: Locator;
    readonly optin: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly company: Locator;
    readonly address1: Locator;
    readonly address2: Locator;
    readonly country: Locator;
    readonly state: Locator;
    readonly city: Locator;
    readonly zipcode: Locator;
    readonly mobileNumber: Locator;
    readonly createAccountButton: Locator;
    readonly accountCreatedText: Locator;
    readonly continueButton: Locator;
    readonly loggedInAsUser: Locator;
    readonly deleteAccountButton: Locator;
    readonly accountDeletedText: Locator;
    readonly errorMessage: Locator
    

    constructor(page: Page) {
        this.page = page;
        this.signup = page.getByText(' Signup / Login');
        this.newUserSignupText = page.getByText('New User Signup!');
        this.signupEmail = page.locator('//input[@data-qa="signup-email"]');
        this.signupName = page.locator('//input[@data-qa="signup-name"]');
        this.signupButton = page.getByRole('button', { name: 'Signup' });
        this.enterAccountInfoText = page.locator('//b[text()="Enter Account Information"]');
        this.mr = page.locator('#id_gender1');
        this.password = page.locator('#password');
        this.days = page.locator('#days');
        this.months = page.locator('#months');
        this.years = page.locator('#years');
        this.newsletter = page.locator('#newsletter');
        this.optin = page.locator('#optin');
        this.firstName = page.locator('#first_name');
        this.lastName = page.locator('#last_name');
        this.company = page.locator('#company');
        this.address1 = page.locator('#address1');
        this.address2 = page.locator('#address2');
        this.country = page.locator('#country');
        this.state = page.locator('#state');
        this.city = page.locator('#city');
        this.zipcode = page.locator('#zipcode');
        this.mobileNumber = page.locator('#mobile_number');
        this.createAccountButton = page.getByText('Create Account');
        this.accountCreatedText = page.getByText('ACCOUNT CREATED!');
        this.continueButton = page.locator('//a[@data-qa="continue-button"]');
        this.loggedInAsUser = page.getByText('Logged in as ');
        this.deleteAccountButton = page.getByText(' Delete Account');
        this.accountDeletedText = page.getByText('ACCOUNT DELETED!');
        this.errorMessage = page.getByText('Email Address already exist!');
    };

    async signUpDetails(name: string, email: string) {
        await this.signup.click();
        await expect(this.newUserSignupText).toBeVisible();
        await this.signupName.fill(name);
        await this.signupEmail.fill(email);
        await this.signupButton.click();
    };

    async enterAccountInformation(password: string,
        days: string,
        months: string,
        years: string
    ) {
        await expect(this.enterAccountInfoText).toBeVisible();
        await this.mr.check();
        await this.password.fill(password);
        await this.days.selectOption(days);
        await this.months.selectOption(months);
        await this.years.selectOption(years);
        await this.newsletter.check();
        await this.optin.check();
    };

    async enterAddressInformation(firstName: string , 
        lastName: string, 
        company: string, 
        address: string, 
        address2: string, 
        country: string,
        state: string,
        city: string,
        zipcode: string,
        mobileNumber: string
    ) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.company.fill(company);
        await this.address1.fill(address);
        await this.address2.fill(address2);
        await this.country.selectOption(country);
        await this.state.fill(state);
        await this.city.fill(city);
        await this.zipcode.fill(zipcode);
        await this.mobileNumber.fill(mobileNumber);
        await this.createAccountButton.click();
        await expect(this.accountCreatedText).toBeVisible();
        await this.continueButton.click()
        await expect(this.loggedInAsUser).toBeVisible();
    };

    async deleteAccount() {
        await this.deleteAccountButton.click();
        await expect(this.accountDeletedText).toBeVisible();
        await this.continueButton.click();
        await expect(this.page).toHaveTitle('Automation Exercise');
    };

    async automationExerciseRegistration(name: string, 
        email: string,
        password: string,
        days: string,
        months: string,
        years: string,
        firstName: string,
        lastName: string,
        company: string,
        address: string,
        address2: string,
        country: string,
        state: string,
        city: string,
        zipcode: string,
        mobileNumber: string
    ) {
        await this.signUpDetails(name, email);
        await this.enterAccountInformation(password, days, months, years);
        await this.enterAddressInformation(firstName, lastName, company, address, address2, country, state, city, zipcode, mobileNumber);
        //await this.deleteAccount();
    };

    async registerExistingUser(name: string, email: string) {
        await this.signUpDetails(name, email);
        await expect(this.errorMessage).toBeVisible();
    };
};