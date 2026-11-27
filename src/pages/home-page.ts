import { expect, type Locator, type Page } from "@playwright/test";
import { NavBar } from "./compononts/nav-bar";

export class HomePage {

    //locators for home page elements
    private readonly productCard: Locator;
    private readonly productTitle: Locator;
    private readonly productPrice: Locator;

    //variable for the page object
    private readonly nav: NavBar;
    private readonly page: Page;


    //constructor for initializing the home page locators
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.productCard = page.locator('..card-block');
        this.productTitle = page.getByRole('heading', { level: 4 });
        this.productPrice = page.getByRole('heading', { level: 5 });
    }

    //actions for home page elements
    async goTo() {
        await this.page.goto('/index.html');
    }
    productCardDynamic(title: string) {
        return this.productCard.filter({ has: this.page.getByRole('link', { name: title }) });
    }
    //open a specific product card
    async openProductCard(title: string) {
        await this.productCardDynamic(title).click();
    }

    //assertions for home page elements
    async verifyProductDetails(title: string, price: string) {
        const product = this.productCardDynamic(title);
        await expect(product.locator(this.productTitle)).toHaveText(title);
        await expect(product.locator(this.productPrice)).toHaveText(price);
    }
}