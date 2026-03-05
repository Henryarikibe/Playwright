import {Locator, Page, expect} from "@playwright/test";

export class LearnQA{
    readonly page : Page;
    readonly dragAndDropLink : Locator;
    readonly item1 : Locator;
    readonly item2 : Locator;
    readonly item3 : Locator;
    readonly item4 : Locator;
    readonly dropZone : Locator;
    readonly progress : Locator;
    readonly cookieAcceptButton : Locator;
    readonly dynamicPropertiesLink : Locator;
    readonly delayedElements : Locator;
    readonly delayedElementsButton : Locator;

    constructor(page: Page) {
        this.page = page;
        this.dragAndDropLink = page.locator('(//a[@href="/drag-and-drop/"])[2]');
        this.item1 = page.locator('//span[text()="Draggable Item 1"]');
        this.item2 = page.locator('//span[text()="Draggable Item 2"]');
        this.item3 = page.locator('//span[text()="Draggable Item 3"]');
        this.item4 = page.locator('//span[text()="Draggable Item 4"]');
        this.dropZone = page.locator('//div[@id="drop-zone"]');
        this.progress = page.locator("//span[normalize-space()='Items moved: 4 / 4']");
        this.cookieAcceptButton = page.locator('//button[text()="Accept All"]');
        this.dynamicPropertiesLink = page.locator('(//a[@href="/dynamic-elements/"])[2]');
        this.delayedElementsButton = page.locator('//button[text()="Click to Show Delayed Element"]');
        this.delayedElements = page.locator('//div[@id="delayed-element"]');
    };


};