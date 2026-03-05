import { Locator, Page, expect } from "@playwright/test";

export class Parabank {
    readonly page: Page;
    readonly registerlink: Locator;
    readonly signupMessage: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly address: Locator;
    readonly city: Locator;
    readonly state: Locator;
    readonly zipcode: Locator;
    readonly phoneNumber: Locator;
    readonly ssn: Locator;
    readonly username: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly registerButton: Locator;
    readonly succesMessage: Locator;
    readonly loginUsername: Locator;
    readonly loginPassword: Locator;
    readonly loginButton: Locator;
    readonly welcomeMessage: Locator;
    readonly logoutButton: Locator;
    readonly errorMsg: Locator;

    constructor(page: Page) {
        this.page = page;
        this.registerlink = page.getByRole('link', { name: 'Register' });
        this.signupMessage = page.getByText('Signing up is easy!');
        this.firstName = page.locator('//input[@id="customer.firstName"]');
        this.lastName = page.locator('//input[@id="customer.lastName"]');
        this.address = page.locator('//input[@id="customer.address.street"]');
        this.city = page.locator('//input[@id="customer.address.city"]');
        this.state = page.locator('//input[@id="customer.address.state"]');
        this.zipcode = page.locator('//input[@id="customer.address.zipCode"]');
        this.phoneNumber = page.locator('//input[@id="customer.phoneNumber"]');
        this.ssn = page.locator('//input[@id="customer.ssn"]');
        this.username = page.locator('//input[@id="customer.username"]');
        this.password = page.locator('//input[@id="customer.password"]');
        this.confirmPassword = page.locator('//input[@id="repeatedPassword"]');
        this.registerButton = page.locator('//input[@value="Register"]');
        this.succesMessage = page.getByText('Your account was created successfully. You are now logged in.');
        this.loginUsername = page.locator('//input[@name="username"]');
        this.loginPassword = page.locator('//input[@name="password"]');
        this.loginButton = page.locator('//input[@class="button"]');
        this.welcomeMessage = page.getByText('Welcome Adell Spinka V');
        this.logoutButton = page.getByRole('link', { name: 'Log Out' });
        this.errorMsg = page.getByText('The username and password could not be verified.');
    };

    async parabankRegistration() {
        await this.registerlink.click();
        await expect(this.signupMessage).toBeVisible();
        await this.firstName.fill('Adell');
        await this.lastName.fill('Spinka V');
        await this.address.fill('3255 N Broadway St');
        await this.city.fill('Chicago');
        await this.state.fill('Illinois');
        await this.zipcode.fill('60657');
        await this.phoneNumber.fill('773-327-2707');
        await this.ssn.fill('038-74-3485');
        await this.username.fill('AdellV');
        await this.password.fill('12345');
        await this.confirmPassword.fill('12345');
        await this.registerButton.click();
        await expect(this.succesMessage).toBeVisible();
    };

    async parabankLogin(username: string, password: string) {
        await this.loginUsername.fill(username);
        await this.loginPassword.fill(password);
        await this.loginButton.click();
        await expect(this.welcomeMessage).toBeVisible();
    };

    async parabanKLogout(username: string, password: string) {
        await this.parabankLogin(username, password);
        await this.logoutButton.click();
        await expect(this.page).toHaveTitle('ParaBank | Welcome | Online Banking');
    };

    async invalidLogin(username: string, password: string) {
        await this.loginUsername.fill(username);
        await this.loginPassword.fill(password);
        await this.loginButton.click();
        await expect(this.errorMsg).toBeVisible();
    };
};
