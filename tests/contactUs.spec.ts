import { test, expect } from '@playwright/test';
import { ContactUs } from '../pages/contactUs';

const baseurl = 'https://www.automationexercise.com/'
test('Fill contact form, upload file and submit successfully', async ({ page }) => {
    const contactus = new ContactUs(page);
    await page.goto(baseurl);
    await expect(page).toHaveTitle('Automation Exercise');
    await contactus.contactUsForm();
});