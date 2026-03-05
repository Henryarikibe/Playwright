import { Locator, Page, expect } from "@playwright/test";

export class CategoryPage {
    readonly page: Page;
    readonly womenCategory: Locator;
    readonly womenTops: Locator
    readonly womenDresses: Locator;
    readonly womenSaree: Locator;
    readonly categoryProducts: Locator;
    readonly menCategory: Locator;
    readonly menJeans : Locator
    readonly menTshirts : Locator

    constructor(page: Page) {
        this.page = page;
        this.womenCategory = page.locator('//a[@href="#Women"]');
        this.womenTops = page.locator('//a[@href="/category_products/1"]');
        this.womenDresses = page.locator('//a[@href="/category_products/2"]');
        this.womenSaree = page.locator('//a[@href="/category_products/7"]');
        this.categoryProducts = page.locator('//h2[@class="title text-center"]');
        this.menCategory = page.locator('//a[@href="#Men"]');
        this.menJeans = page.locator('//a[@href="/category_products/3"]');
        this.menTshirts = page.locator('//a[@href="/category_products/6"]');
    };
    
    async navigateToWomenTops() {
        await this.womenCategory.click();
        await this.womenTops.click();
    };

    async navigateToMenJeans() {
        await this.menCategory.click();
        await this.menJeans.click();
    };
};