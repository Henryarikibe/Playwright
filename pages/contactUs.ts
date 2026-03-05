import { Locator, Page, expect } from "@playwright/test";
import path from "path";

export class ContactUs {
    readonly page: Page;
    readonly contactUsLink: Locator;
    readonly getInTouchText: Locator;
    readonly name: Locator;
    readonly email: Locator;
    readonly subject: Locator;
    readonly message: Locator;
    //readonly uploadFile: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator;
    readonly homeLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.contactUsLink = page.getByText(' Contact us');
        this.getInTouchText = page.getByText('Get in Touch');
        this.name = page.getByPlaceholder('Name');
        this.email = page.locator('//input[@data-qa="email"]');
        this.subject = page.getByPlaceholder('Subject');
        this.message = page.locator('//textarea[@name="message"]');
        //this.uploadFile = page.locator('input[type="file"]');
        this.submitButton = page.getByRole('button', { name: 'Submit' });
        this.successMessage = page.locator('//div[@class="status alert alert-success"]');
        this.homeLink = page.getByRole('link', { name: 'Home' });
    };

    async contactUsForm() {
        await this.contactUsLink.click();
        await expect(this.getInTouchText).toBeVisible();
        await this.name.fill('Adell Spinka V');
        await this.email.fill('nattadet.alcham@gmail.com');
        await this.subject.fill('Feedback');
        await this.message.fill('This is a test message for contact us form.');
        const filePath = path.resolve('tests\resources\Screenshot 2025-10-18 215603.png');
        await this.page.setInputFiles('input[type="file"]', filePath)
        await this.submitButton.click();
        await this.page.on('dialog', dialog => dialog.accept());
        await expect(this.successMessage).toHaveText('Success! Your details have been submitted successfully.');
        await this.homeLink.click();
        await expect(this.page).toHaveTitle('Automation Exercise')
    };
};