import {Locator, Page, expect} from "@playwright/test";
import { Login } from "./login";

export class ProductPage{
    readonly page : Page;
    readonly login : Login;
    readonly productLink : Locator;
    readonly allProductsText : Locator;
    readonly firstProduct : Locator;
    readonly productInfo : Locator;
    readonly searchBar : Locator;
    readonly searchButton : Locator;
    readonly searchProducts : Locator;
    readonly firstProductAddToCart : Locator;
    readonly viewCart : Locator;
    readonly continueShopping : Locator;
    readonly secondProductAddToCart : Locator;
    readonly tableCartItem : Locator;
    readonly firstProductTableRow : Locator;
    readonly secondProductTableRow : Locator;
    readonly product4 : Locator;
    readonly quantityInput : Locator;
    readonly addToCartButton : Locator;
    readonly cartItem : Locator;
    readonly jeansProduct1 : Locator;
    readonly jeansProduct2 : Locator;
    readonly jeansProduct3 : Locator;
    readonly cartLink : Locator;
    readonly Xbutton : Locator;

    constructor(page: Page) {
        this.page = page;
        this.login = new Login(page);
        this.productLink = page.locator('//a[@href="/products"]');
        this.allProductsText = page.locator('//h2[text()="All Products"]');
        this.firstProduct = page.locator('(//a[@href="/product_details/1"])[1]');
        this.productInfo = page.locator('.product-information');
        this.searchBar = page.getByPlaceholder('Search Product');
        this.searchButton = page.locator('#submit_search');
        this.searchProducts = page.getByText('Searched Products');
        this.firstProductAddToCart = page.locator('(//a[@data-product-id="1"])[1]');
        this.viewCart = page.locator('//u[text()="View Cart"]');
        this.continueShopping = page.locator('//button[text()="Continue Shopping"]');
        this.secondProductAddToCart = page.locator('(//a[@data-product-id="2"])[1]');
        this.tableCartItem = page.locator('//table[@class="table table-condensed"]');
        this.firstProductTableRow = page.locator('//tr[@id="product-1"]');
        this.secondProductTableRow = page.locator('//tr[@id="product-2"]');
        this.product4 = page.locator('//a[@href="/product_details/4"]');
        this.quantityInput = page.locator('#quantity');
        this.addToCartButton = page.locator('//button[@class="btn btn-default cart"]');
        this.cartItem = page.locator('//button[@class="disabled"]');
        this.jeansProduct1 = page.locator('(//a[@data-product-id="33"])[1]');
        this.jeansProduct2 = page.locator('(//a[@data-product-id="35"])[1]');
        this.jeansProduct3 = page.locator('(//a[@data-product-id="37"])[1]');
        this.cartLink = page.locator('//a[text() =" Cart"]');
        this.Xbutton = page.locator('(//a[@class="cart_quantity_delete"])[1]');

    };

    async clickProductLinkAndVerify(){
        await this.productLink.click();
        await expect(this.allProductsText).toBeVisible();
    };

    async viewProductDetails(){
        await this.clickProductLinkAndVerify();
        await this.firstProduct.click();
        await expect(this.page).toHaveURL('https://www.automationexercise.com/product_details/1');
        for (const details of await this.productInfo.all()){
            await expect(details).toBeVisible();
        };
    };

    async searchProduct(productName: string) {
        await this.clickProductLinkAndVerify();
        await this.searchBar.fill(productName);
        await this.searchButton.click();
        await expect(this.searchProducts).toBeVisible();
        const cart = this.page.locator('#cartModal .productinfo');
        const productnames = await cart.allTextContents();
        for ( const name of productnames){
            expect(name.toLowerCase()).toContain(productName.toLowerCase());
        };
    };

    async addToCart(){
        await this.clickProductLinkAndVerify();
        await this.firstProductAddToCart.click();
        await this.continueShopping.click();
        await this.secondProductAddToCart.click();
        await this.viewCart.click();
        await expect(this.firstProductTableRow).toBeVisible();
        await expect(this.secondProductTableRow).toBeVisible();      
    };

    async verifyProductQuantity() {
        await this.product4.click();
        await this.quantityInput.fill('4');
        await this.addToCartButton.click();
        await this.viewCart.click();
        await expect(this.cartItem).toHaveText('4');
    };

    async searchProductsVerifyCartAfterLogin(productName: string) {
        await this.searchProduct(productName);
        await this.jeansProduct1.click();
        await this.continueShopping.click();
        await this.jeansProduct2.click();
        await this.continueShopping.click();
        await this.jeansProduct3.click();
        await this.viewCart.click();
        const cartItems = this.tableCartItem .locator('tbody tr');
        await expect(cartItems).toHaveCount(3);
        await this.login.automationExerciseLogin('nattadet.alcham@gmail.com','12345');
        await this.cartLink.click();
        await expect(cartItems).toHaveCount(3);
    };
};