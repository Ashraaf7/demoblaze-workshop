import { expect, type Locator, type Page } from "@playwright/test";
import { NavBar } from "./compononts/nav-bar";
import { step, syncStep } from "../utils/step";
import { Logger } from "../utils/logger";

export class HomePage {

    //locators for home page elements
    private readonly productCard: Locator;
    private readonly productTitle: Locator;
    private readonly productPrice: Locator;

    //variable for the page object
    readonly nav: NavBar;
    private readonly page: Page;


    //constructor for initializing the home page locators
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.productCard = page.locator('.card-block');
        this.productTitle = page.getByRole('heading', { level: 4 });
        this.productPrice = page.getByRole('heading', { level: 5 });
    }

    //actions for home page elements
    @step('Navigate to Home Page')
    async goTo() {
        Logger.info('Navigating to the Home page');
        await this.page.goto('/index.html');
    }
    @syncStep((title: string) => `Resolve Product Card "${title}"`)
    productCardDynamic(title: string) {
        Logger.debug(`Resolving product card locator for product "${title}"`);
        return this.productCard.filter({ has: this.page.getByRole('link', { name: title }) });
    }
    //open a specific product card
    @step((title: string) => `Open Product Card "${title}"`)
    async openProductCard(title: string) {
        Logger.info(`Opening the product card for "${title}"`);
        await this.productCardDynamic(title).getByRole('link', { name: title }).click();
    }

    //assertions for home page elements
    @step((title: string) => `Verify Product Details for "${title}"`)
    async verifyProductDetails(title: string, price: string) {
        Logger.info(`Verifying that product "${title}" is displayed with price "$${price}" on the Home page`);
        const product = this.productCardDynamic(title);
        await expect(product.locator(this.productTitle)).toHaveText(title);
        await expect(product.locator(this.productPrice)).toHaveText(`$${price}`);
    }
}