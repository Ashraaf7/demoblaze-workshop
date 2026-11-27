import { expect, type Locator, type Page } from "@playwright/test";
import { NavBar } from "./compononts/nav-bar";
import { handleDialog } from "../utils/dialog";


export class CartPage {

    //locators for cart page elements can be added here
    private readonly placeOrderButton: Locator;
    private readonly cartTotal: Locator;
    private readonly cartItemsRows: Locator;

    //variables for the page object and nav bar
    private readonly page: Page;
    private readonly nav: NavBar;

    //constructor for the cart page class
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
        this.cartTotal = page.getByRole('heading', { level: 3 });
        this.cartItemsRows = page.locator('#tbodyid').getByRole('row');
    }

    //Dynamic Locators for cart items can be added here
    cartItemRowByTitle(title: string): Locator {
        return this.cartItemsRows.filter({ has: this.page.getByRole('cell', { name: title }) });
    }

    //Actions  for the cart page can be added here
    async deleteItemFromCart(title: string) {
        await this.cartItemRowByTitle(title).getByRole('link', { name: 'Delete' }).click();
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }

    //Assertions for the cart page can be added here
    async verifyCartTotal(expectedTotal: number) {
        await expect(this.cartTotal).toHaveText(expectedTotal.toString());
    }
    async verifyCartIsEmpty() {
        await expect(this.cartItemsRows).toHaveCount(0);
    }
    async verifyItemInCart(title: string, price: number) {
        await expect(this.cartItemRowByTitle(title)).toContainText(title);
        await expect(this.cartItemRowByTitle(title)).toContainText(price.toString());
    }
}