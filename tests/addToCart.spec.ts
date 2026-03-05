import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/productPage.ts';

test.describe('Automation Exercise Cart Test Suite', () => {
    const baseurl = 'https://www.automationexercise.com/';
    test.setTimeout(60000);
    test.beforeEach(async ({ page }) => {
        await page.goto(baseurl);
        await expect(page).toHaveTitle('Automation Exercise');
    });

    test('Add products to cart', async ({ page }) => {
        const productPage = new ProductPage(page);
        await page.goto(baseurl);
        await expect(page).toHaveTitle('Automation Exercise');
        await productPage.addToCart();
    });

    test('Remove products from cart', async ({ page }) => {
        const productPage = new ProductPage(page);
        await page.goto(baseurl);
        await expect(page).toHaveTitle('Automation Exercise');
        await productPage.addToCart();
        await productPage.Xbutton.click();
        await expect(productPage.firstProductTableRow).not.toBeVisible();
        await productPage.Xbutton.click();
        await expect(productPage.secondProductTableRow).not.toBeVisible();
    });
});