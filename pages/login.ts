import {Page, expect} from "@playwright/test";

export class Login {
    readonly page : Page;

    constructor(page: Page) {
        this.page = page;
    };

    get loginLink() {
        return this.page.locator('//a[text()=" Signup / Login"]');
    };

    get loginToYourAccountText() {
        return this.page.getByText('Login to your account');
    };

    get loginEmail() {
        return this.page.locator('//input[@data-qa="login-email"]');
    };

    get loginPassword() {
        return this.page.locator('//input[@data-qa="login-password"]')
    };
    get loginButton() {
        return this.page.getByRole('button', { name: 'Login' });
    };

    get loggedInAsUser() {
        return this.page.getByText('Logged in as Henry Test');
    };

    get errorMsg() {
        return this.page.locator('//p[text()="Your email or password is incorrect!"]');
    };

    get logoutButton() {
        return this.page.locator('//a[@href="/logout"]');
    };
    

    async automationExerciseLogin(email: string, password: string) {
        await this.loginLink.click();
        await expect(this.loginToYourAccountText).toBeVisible();
        await this.loginEmail.fill(email);
        await this.loginPassword.fill(password);
        await this.loginButton.click();
        await expect(this.loggedInAsUser).toBeVisible();
    };

    async invalidLogin(email: string, password: string) {
        await this.loginLink.click();
        await expect(this.loginToYourAccountText).toBeVisible();
        await this.loginEmail.fill(email);
        await this.loginPassword.fill(password);
        await this.loginButton.click();
        await expect(this.errorMsg).toBeVisible();
    };

    async automationExerciseLogout(email: string, password: string) {
        await this.automationExerciseLogin(email, password);
        await this.logoutButton.click();
        await expect(this.loginToYourAccountText).toBeVisible();
    };
        
};
