import { test, expect } from '@playwright/test';
import { Orders } from '../pages/orders';
import { Registration } from '../pages/registration';
import { ReviewOrderAndAddressDetails } from '../pages/ReviewOrderAndAddress';
import { Login } from '../pages/login';


test.describe('Automation Exercise Orders Test Suite', () => {
    const baseurl = 'https://www.automationexercise.com/';
    test.setTimeout(60000);
    test.beforeEach(async ({ page }) => {
        await page.goto(baseurl);
        await expect(page).toHaveTitle('Automation Exercise');
    });

    test('Place order: Register while checkout', async ({ page }) => {
        test.setTimeout(300000);
        const orders = new Orders(page);
        const registration = new Registration(page);
        const reviewOrder = new ReviewOrderAndAddressDetails(page);
        await orders.selectProductsAndCheckout();
        await registration.automationExerciseRegistration(
            'John Doe',
            'nattadet.alcham@gmail.com',
            '12345',
            '15',
            'May',
            '1990',
            'John',
            'Doe',
            'Acme Corp',
            '123 Main St',
            'Apt 4B',
            'United States',
            'NY',
            'New York',
            '10001',
            '1234567890'
        );
        await orders.clickCartandProceedToCheckout();
        await reviewOrder.reviewOrder();
        await reviewOrder.addressDetails(
            'John Doe',
            '123 Main St',
            'Apt 4B',
            'Acme Corp',
            'New York',
            'NY',
            '10001',
            'United States',
            '1234567890'
        );
        await orders.fillDescriptionAndPlaceOrder('Please deliver between 9 AM to 5 PM');
        await orders.paymentDetails(
            'John Doe',
            '4111111111111111',
            '123',
            '12',
            '2027'
        );
        await registration.continueButton.click();
        await expect(page).toHaveTitle('Automation Exercise');
        await registration.deleteAccount();
    });

    test('Place order: Register before checkout', async ({ page }) => {
        test.setTimeout(300000);
        const orders = new Orders(page);
        const registration = new Registration(page);
        const reviewOrder = new ReviewOrderAndAddressDetails(page);
        await registration.automationExerciseRegistration('Jane Smith',
            'nattadet.alcham@gmail.com',
            '12345',
            '20',
            'June',
            '1992',
            'Jane',
            'Smith',
            'Beta LLC',
            '456 Elm St',
            'Suite 5C',
            'United States',
            'CA',
            'Los Angeles',
            '90001',
            '0987654321'
        );
        await orders.selectProducts();
        await orders.clickCartandProceedToCheckout();
        await reviewOrder.reviewOrder();
        await reviewOrder.addressDetails('Jane Smith',
            '456 Elm St',
            'Suite 5C',
            'Beta LLC',
            'Los Angeles',
            'CA',
            '90001',
            'United States',
            '0987654321'
        );
        await orders.fillDescriptionAndPlaceOrder('Leave package at the front door');
        await orders.paymentDetails(
            'Jane Smith',
            '422283435423622',
            '456',
            '11',
            '2028'
        );
        await registration.continueButton.click();
        await expect(page).toHaveTitle('Automation Exercise');
        await registration.deleteAccount();
    });

    test('Place order: Login before checkout', async ({ page }) => {
        test.setTimeout(300000);
        const orders = new Orders(page);
        const registration = new Registration(page);
        const reviewOrder = new ReviewOrderAndAddressDetails(page);
        await registration.automationExerciseRegistration('Jane Smith',
            'nattadet.alcham@gmail.com',
            '12345',
            '20',
            'June',
            '1992',
            'Jane',
            'Smith',
            'Beta LLC',
            '456 Elm St',
            'Suite 5C',
            'United States',
            'CA',
            'Los Angeles',
            '90001',
            '0987654321'
        );
        await orders.selectProducts();
        await orders.clickCartandProceedToCheckout();
        await reviewOrder.reviewOrder();
        await reviewOrder.addressDetails('Jane Smith',
            '456 Elm St',
            'Suite 5C',
            'Beta LLC',
            'Los Angeles',
            'CA',
            '90001',
            'United States',
            '0987654321'
        );
        await orders.fillDescriptionAndPlaceOrder('Leave package at the front door');
        await orders.paymentDetails(
            'Jane Smith',
            '422283435423622',
            '456',
            '11',
            '2028'
        );
        await registration.continueButton.click();
        await expect(page).toHaveTitle('Automation Exercise');
        await registration.deleteAccount();
    });

    test('Place Order: Login before Checkout', async ({ page }) => {
        const login = new Login(page);
        const orders = new Orders(page);
        const registration = new Registration(page);
        const reviewOrder = new ReviewOrderAndAddressDetails(page);
        await login.automationExerciseLogin('', '');
        await orders.selectProducts();
        await orders.clickCartandProceedToCheckout();
        await reviewOrder.reviewOrder();
        await reviewOrder.addressDetails('Jane Smith',
            '456 Elm St',
            'Suite 5C',
            'Beta LLC',
            'Los Angeles',
            'CA',
            '90001',
            'United States',
            '0987654321'
        );
        await orders.fillDescriptionAndPlaceOrder('Leave package at the front door');
        await orders.paymentDetails(
            'Jane Smith',
            '422283435423622',
            '456',
            '11',
            '2028'
        );
        await registration.continueButton.click();
        await expect(page).toHaveTitle('Automation Exercise');
        await registration.deleteAccount();

    });
});