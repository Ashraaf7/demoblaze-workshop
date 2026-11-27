import { expect, type Locator, type Page } from "@playwright/test";
import { NavBar } from "./compononts/nav-bar";
import { handleDialog } from "../utils/dialog";
import { PlaceOrderComponent } from "./compononts/palce-order-component";
import { step, syncStep } from "../utils/step";
import { Logger } from "../utils/logger";


export class CartPage {

    //locators for cart page elements can be added here
    private readonly placeOrderButton: Locator;
    private readonly cartTotal: Locator;
    private readonly cartItemsRows: Locator;

    //variables for the page object and nav bar
    private readonly page: Page;
    readonly nav: NavBar;

    //constructor for the cart page class
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
        this.cartTotal = page.getByRole('heading', { level: 3 });
        this.cartItemsRows = page.locator('#tbodyid').getByRole('row');
    }

    //Dynamic Locators for cart items can be added here
    @syncStep((title: string) => `Resolve Cart Item Row "${title}"`)
    cartItemRowByTitle(title: string): Locator {
        Logger.debug(`Resolving the cart row locator for product "${title}"`);
        return this.cartItemsRows.filter({ has: this.page.getByRole('cell', { name: title }) });
    }

    //Actions  for the cart page can be added here
    @step((title: string) => `Delete Product "${title}" from Cart`)
    async deleteItemFromCart(title: string) {
        Logger.info(`Removing product "${title}" from the cart`);
        await this.cartItemRowByTitle(title).getByRole('link', { name: 'Delete' }).click();
        Logger.info(`Product "${title}" was removed from the cart`);
    }

    @step('Open Place Order Form')
    async placeOrder() {
        Logger.info('Opening the place order form');
        await this.placeOrderButton.click();
        return new PlaceOrderComponent(this.page);
    }

    //Assertions for the cart page can be added here
    @step((expectedTotal: number) => `Verify Cart Total Is "${expectedTotal}"`)
    async verifyCartTotal(expectedTotal: number) {
        Logger.info(`Verifying the cart total is "${expectedTotal}"`);
        await expect(this.cartTotal).toHaveText(expectedTotal.toString());
    }
    @step('Verify Cart Is Empty')
    async verifyCartIsEmpty() {
        Logger.info('Verifying the cart contains no products');
        await expect(this.cartItemsRows).toHaveCount(0);
    }
    @step((title: string, price: number) => `Verify Cart Contains Product "${title}" with Price "${price}"`)
    async verifyItemInCart(title: string, price: number) {
        Logger.info(`Verifying product "${title}" is displayed in the cart with price "${price}"`);
        await expect(this.cartItemRowByTitle(title)).toContainText(title);
        await expect(this.cartItemRowByTitle(title)).toContainText(price.toString());
    }
}