import { test, expect } from '@playwright/test';
import { Parabank } from '../pages/parabank';
const baseurl = 'https://parabank.parasoft.com/'
test('Login User succesfully', async ({ page }) => {
    const parabank = new Parabank(page);
    await page.goto(baseurl);
    await expect(page).toHaveTitle('ParaBank | Welcome | Online Banking');
    await parabank.parabankLogin('AdellV', '12345');
});
