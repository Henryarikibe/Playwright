import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/productPage';

test.describe('Automation Exercise Product Search Test Suite', () => {
    const baseurl = 'https://www.automationexercise.com/';
    test.beforeEach(async ({ page }) => {
        await page.goto(baseurl);
        await expect(page).toHaveTitle('Automation Exercise');
    });

    test('Search Product', async ({ page }) => {
        const productPage = new ProductPage(page);
        await productPage.searchProduct('shirt');
    });

    test('Search Products and verify cart after login', async ({ page }) => {
        const productPage = new ProductPage(page);
        await productPage.searchProductsVerifyCartAfterLogin('jeans');    
    });
});