import {Locator, Page, expect} from "@playwright/test";

export class ReviewOrderAndAddressDetails {
    readonly page : Page;
    readonly name : Locator;
    readonly company : Locator;
    readonly address : Locator;
    readonly addres2 : Locator;
    readonly cityStateZipcode : Locator;
    readonly country : Locator;
    readonly mobileNumber : Locator;
    readonly orderTable : Locator;
    readonly addressDetailsTxt : Locator;

    constructor(page: Page) {
        this.page = page;
        this.name = page.locator('(//li[@class="address_firstname address_lastname"])[1]');
        this.company = page.locator('(//li[@class="address_address1 address_address2"])[1]');
        this.address = page.locator('(//li[@class="address_address1 address_address2"])[2]');
        this.addres2 = page.locator('(//li[@class="address_address1 address_address2"])[3]');
        this.cityStateZipcode = page.locator('(//li[@class="address_city address_state_name address_postcode"])[1]');
        this.country = page.locator('(//li[@class="address_country_name"])[1]');
        this.mobileNumber = page.locator('(//li[@class="address_phone"])[1]');
        this.orderTable = page.locator('//table[@class="table table-condensed"]');
        this.addressDetailsTxt = page.locator('//h2[text()="Address Details"]');

    };

    async reviewOrder() {
        const orderRows = this.orderTable.locator('tbody tr');
        await expect(orderRows).toHaveCount(4);
        for (const row of await orderRows.all()) {
        await expect(row).toBeVisible();
        }
    };

    async addressDetails(name: string, 
        address: string, 
        address2: string,
        company: string, 
        city: string, 
        state: string, 
        zipcode: string,
        country: string, 
        mobileNumber: string
    ) {
        await expect(this.name).toContainText(name);
        await expect(this.company).toContainText(company);
        await expect(this.address).toContainText(address);
        await expect(this.addres2).toContainText(address2);
        await expect(this.cityStateZipcode).toContainText(city);
        await expect(this.cityStateZipcode).toContainText(state);
        await expect(this.cityStateZipcode).toContainText(zipcode);
        await expect(this.country).toContainText(country);
        await expect(this.mobileNumber).toContainText(mobileNumber);
    };
};