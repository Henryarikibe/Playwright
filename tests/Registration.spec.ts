import { test, expect } from '@playwright/test';
import { Registration } from '../pages/registration';

test.describe('Automation Exercise Registration Test Suite', () => {
    const baseurl = 'https://www.automationexercise.com/';
    test.setTimeout(60000);
    test.beforeEach(async ({ page }) => {
        await page.goto(baseurl);
        await expect(page).toHaveTitle('Automation Exercise');
    });

    test('Register User', async ({ page }) =>{
        const registration = new Registration(page);
        await registration.automationExerciseRegistration('Henry Test', 
            'nattadet.alcham@gmail.com',
            '12345',
            '10',
            'June',
            '1995',
            'Henry',
            'Test',
            'Test Company',
            '456 Another St',
            'Suite 5C',
            'United States',
            'CA',
            'Los Angeles',
            '90001',
            '0987654321'
        );
    });

    test('Register Existing User', async ({ page }) =>{
        const registration = new Registration(page);
        await registration.registerExistingUser('Henry Test', 'nattadet.alcham@gmail.com')
    });
});