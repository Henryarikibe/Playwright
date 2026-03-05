import { test, expect } from '@playwright/test';
import { Login } from '../pages/login';
import { Registration } from '../pages/registration';

test.describe('Automation Exercise login Test Suite', () => {
    const baseurl = 'https://www.automationexercise.com/';
    test.setTimeout(60000);
    test.beforeEach(async ({ page }) => {
        await page.goto(baseurl);
        await expect(page).toHaveTitle('Automation Exercise');
    });

    test('Login User with correct email and password', async ({ page }) => {
        const login = new Login(page);
        const registration = new Registration(page);
        await login.automationExerciseLogin('nattadet.alcham@gmail.com','12345');
        //await registration.deleteAccount();
    });

    test('Should not login User with incorrect email and password', async ({ page }) => {
        const login = new Login(page);
        await login.invalidLogin('nattadet.alcham@gmail.com','1234563');
    });

    test('Login User with correct email and password and logout successfully', async ({ page }) => {
        const login = new Login(page);
        await login.automationExerciseLogout('nattadet.alcham@gmail.com','12345');
    });
});