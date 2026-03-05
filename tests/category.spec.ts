import { test, expect } from '@playwright/test';
import { CategoryPage } from '../pages/Category';

test.describe('Category Page Tests', () => {
    const baseurl = 'https://www.automationexercise.com/';
    test.setTimeout(60000);
    test.beforeEach(async ({ page }) => {
        await page.goto(baseurl);
        await expect(page).toHaveTitle('Automation Exercise');
    });

    test('Verify category Products', async ({ page }) => {
        const categoryPage = new CategoryPage(page);
        await categoryPage.navigateToWomenTops();
        await expect(categoryPage.categoryProducts).toBeVisible();
        await categoryPage.navigateToMenJeans();
        await expect(categoryPage.categoryProducts).toBeVisible();
    });

});