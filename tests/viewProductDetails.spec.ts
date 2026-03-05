import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/productPage';

test.describe('Automation Exercise View Product Details Test Suite', () => {
    const baseurl = 'https://www.automationexercise.com/';
    test.beforeEach(async ({ page }) => {
        await page.goto(baseurl);
        await expect(page).toHaveTitle('Automation Exercise');
    });

    test('Verify All Products and product detail page', async ({ page }) => {
        const productPage = new ProductPage(page);
        await productPage.viewProductDetails();
    });

    test('Verify Product quantity in cart', async ({ page }) => {
        const productPage = new ProductPage(page);
        await productPage.verifyProductQuantity();
    });
});
