import { test, expect } from '@playwright/test';
import { LearnQA } from '../pages/learnQA';

test('Drag and Drop items', async ({ page }) => {
    const baseurl = 'https://www.learnaqa.info/dashboard/';
    const learnQA = new LearnQA(page);
    await page.goto(baseurl);
    await expect(page).toHaveTitle('Dashboard - QA Practice Platform');
    await learnQA.cookieAcceptButton.click();
    await learnQA.dragAndDropLink.click();
    await learnQA.item1.dragTo(learnQA.dropZone);
    await learnQA.item2.dragTo(learnQA.dropZone);
    await learnQA.item3.dragTo(learnQA.dropZone);
    await learnQA.item4.dragTo(learnQA.dropZone);
    await expect(learnQA.progress).toHaveText('Items moved: 4 / 4');
});