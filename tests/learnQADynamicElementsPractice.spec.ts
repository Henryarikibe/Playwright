import { test, expect } from '@playwright/test';
import { LearnQA } from '../pages/learnQA';

test.describe('Learn QA Dynamic Elements Practice', () => {
    const baseurl = 'https://www.learnaqa.info/dashboard/';
    test.setTimeout(60000);
    test.beforeEach(async ({ page }) => {
        await page.goto(baseurl);
        await expect(page).toHaveTitle('Dashboard - QA Practice Platform');
    });

    test('Verify Delayed Elements', async ({ page }) => {
        const learnQA = new LearnQA(page);
        await learnQA.cookieAcceptButton.click();
        await learnQA.dynamicPropertiesLink.click();
        await learnQA.delayedElementsButton.click();
        await expect(learnQA.delayedElements).toBeVisible( { timeout: 7000 });
    });
});