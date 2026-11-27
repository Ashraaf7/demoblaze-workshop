import { expect, type Locator, type Page } from "@playwright/test";
import { NavBar } from "./compononts/nav-bar";
import { handleDialog } from "../utils/dialog";
import { step } from "../utils/step";
import { Logger } from "../utils/logger";


export class ProductPage {
    //locators for product page elements can be added here
    private readonly productTitle: Locator;
    private readonly productPrice: Locator;
    private readonly productDescription: Locator;
    private readonly addToCartButton: Locator;
    //variable for the page object and nav bar
    private readonly page: Page;
    private readonly nav: NavBar;

    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.productTitle = page.getByRole('heading', { level: 2 });
        this.productPrice = page.getByRole('heading', { level: 3 });
        this.productDescription = page.locator('#more-information > p');
        this.addToCartButton = page.getByRole('link', { name: 'Add to cart' });
    }
    //actions and verifications for the product page can be added here
    @step((productId: number) => `Open Product with ID "${productId}"`)
    async openProduct(productId: number) {
        Logger.info(`Navigating to the product page for product ID "${productId}"`);
        await this.page.goto(`/prod.html?idp_=${productId}`);
    }

    @step('Add Product to Cart')
    async addToCart() {
        Logger.info('Adding the displayed product to the cart');
        const dialogMessage = await handleDialog(this.page, async () => {
            await this.addToCartButton.click();
        });
        expect(dialogMessage).toBe("Product added.");
    }
    //assertions and actions for the product page can be added here
    @step((title: string) => `Verify Product Details for "${title}"`)
    async verifyProductDetails(title: string, price: number, description: string) {
        Logger.info(`Verifying product details for "${title}" priced at "$${price}" on the Product page`);
        await expect(this.productTitle).toHaveText(title);
        await expect(this.productPrice).toHaveText(`$${price} *includes tax `);
        await expect(this.productDescription).toHaveText(description);
    }
}

