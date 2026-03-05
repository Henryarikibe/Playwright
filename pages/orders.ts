import {Locator, Page, expect} from "@playwright/test";
import { Registration } from "./registration";
import { ReviewOrderAndAddressDetails } from "./ReviewOrderAndAddress";


export class Orders {
    readonly page : Page;
    readonly registration : Registration;
    readonly reviewOrder : ReviewOrderAndAddressDetails;
    readonly firstProduct : Locator;
    readonly secondProduct : Locator;
    readonly thirdProduct : Locator;
    readonly cart : Locator;
    readonly continueShoppingBtn : Locator;
    readonly viewCart : Locator;
    readonly proceedtoCheckout : Locator;
    readonly registerLoginBtn : Locator;
    readonly addresslist : Locator;
    readonly description : Locator;
    readonly placeOrderBtn : Locator;
    readonly nameOnCard : Locator;
    readonly cardNumber : Locator;
    readonly cvc : Locator;
    readonly expiryMonth : Locator;
    readonly expiryYear : Locator;
    readonly payAndConfirmOrderBtn : Locator;
    readonly successMessage : Locator;

    constructor(page: Page) {
        this.page = page;
        this.registration = new Registration(page);
        this.reviewOrder = new ReviewOrderAndAddressDetails(page);
        this.firstProduct = page.locator('(//a[@data-product-id="1"])[1]');
        this.secondProduct = page.locator('(//a[@data-product-id="2"])[1]');
        this.thirdProduct = page.locator('(//a[@data-product-id="3"])[1]');
        this.continueShoppingBtn = page.locator('//button[text()="Continue Shopping"]');
        this.cart = page.locator('//a[text() =" Cart"]');
        this.viewCart = page.locator('//u[text()="View Cart"]');
        this.proceedtoCheckout = page.locator('//a[text()="Proceed To Checkout"]');
        this.registerLoginBtn = page.locator('//u[text()="Register / Login"]');
        this.addresslist = page.locator('//ul[@id="address_delivery"]');
        this.description = page.locator('//textarea[@class="form-control"]');
        this.placeOrderBtn = page.locator('//a[text()="Place Order"]');
        this.nameOnCard = page.locator('//input[@name="name_on_card"]');
        this.cardNumber = page.locator('//input[@name="card_number"]');
        this.cvc = page.locator('//input[@name="cvc"]');
        this.expiryMonth = page.locator('//input[@name="expiry_month"]');
        this.expiryYear = page.locator('//input[@name="expiry_year"]');
        this.payAndConfirmOrderBtn = page.locator('//button[@id="submit"]');
        this.successMessage = page.getByText('Your order has been placed successfully!');
    };

    async selectProductsAndCheckout() {
        await this.firstProduct.click();
        await this.continueShoppingBtn.click();
        await this.secondProduct.click();
        await this.continueShoppingBtn.click();
        await this.thirdProduct.click();
        await this.viewCart.click();
        await expect(this.page).toHaveURL('https://www.automationexercise.com/view_cart');
        await this.proceedtoCheckout.click();
        await this.registerLoginBtn.click();
    };

        async selectProducts() {
        await this.firstProduct.click();
        await this.continueShoppingBtn.click();
        await this.secondProduct.click();
        await this.continueShoppingBtn.click();
        await this.thirdProduct.click();
        await this.viewCart.click();
        await expect(this.page).toHaveURL('https://www.automationexercise.com/view_cart');
        await this.proceedtoCheckout.click();
    };

    async clickCartandProceedToCheckout() {
        await this.cart.click();
        await expect(this.page).toHaveURL('https://www.automationexercise.com/view_cart');
        await this.proceedtoCheckout.click();
    };

    async fillDescriptionAndPlaceOrder(description: string) {
        await this.description.fill(description);
        await this.placeOrderBtn.click();
    };

    async paymentDetails(nameOnCard: string,
        cardNumber: string,
        cvc: string,
        expiryMonth: string,
        expiryYear: string
    ) {
        await this.nameOnCard.fill(nameOnCard);
        await this.cardNumber.fill(cardNumber);
        await this.cvc.fill(cvc);
        await this.expiryMonth.fill(expiryMonth);
        await this.expiryYear.fill(expiryYear);
        await this.payAndConfirmOrderBtn.click();
        //await expect(this.successMessage).toBeVisible();
    };
};