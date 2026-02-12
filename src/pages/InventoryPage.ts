import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
    readonly inventoryList: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        super(page);
        this.inventoryList = page.locator('.inventory_list');
        this.cartLink = page.locator('.shopping_cart_link');
    }

    async addItemToCart(itemName: string) {
        // Dynamic selector based on item name, formatted for data-test attribute
        // "Sauce Labs Backpack" -> "add-to-cart-sauce-labs-backpack"
        const formattedName = itemName.toLowerCase().replace(/ /g, '-');
        await this.page.locator(`[data-test="add-to-cart-${formattedName}"]`).click();
    }

    async goToCart() {
        await this.cartLink.click();
    }
}
