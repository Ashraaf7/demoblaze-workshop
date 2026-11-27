import { expect, type Locator, type Page } from "@playwright/test";
import { NavBar } from "./nav-bar";
import { handleDialog } from "../../utils/dialog";
import type { PlaceOrderData } from "../../api/models";
import { ConfirmationComponent } from "./confirmation-component";
import { step } from "../../utils/step";
import { Logger } from "../../utils/logger";

export class PlaceOrderComponent {

    //locators for place order component elements can be added here
    private readonly name: Locator;
    private readonly country: Locator;
    private readonly city: Locator;
    private readonly creditCard: Locator;
    private readonly month: Locator;
    private readonly year: Locator;
    private readonly purchaseButton: Locator;
    private readonly root: Locator;
    //variables for the page object and nav bar
    private readonly page: Page;
    private readonly nav: NavBar;

    //constructor for the place order component class
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.root = page.locator('#orderModal');
        this.name = this.root.getByLabel('Name:');
        this.country = this.root.getByLabel('Country:');
        this.city = this.root.getByLabel('City:');
        this.creditCard = this.root.getByLabel('Credit card:');
        this.month = this.root.getByLabel('Month:');
        this.year = this.root.getByLabel('Year:');
        this.purchaseButton = this.root.getByRole('button', { name: 'Purchase' });
    }

    //actions for the place order component can be added here
    @step('Complete Purchase Order')
    async purchaseOrder(data: PlaceOrderData): Promise<ConfirmationComponent> {
        Logger.info('Starting the purchase order');
        Logger.debug('Filling in the purchase order details');
        await this.name.fill(data.name);
        await this.country.fill(data.country);
        await this.city.fill(data.city);
        await this.creditCard.fill(data.creditCard);
        await this.month.fill(data.month);
        await this.year.fill(data.year);
        Logger.debug('Submitting the purchase order');
        await this.purchaseButton.click();
        Logger.info('Purchase order submitted, confirmation is displayed');
        return new ConfirmationComponent(this.page);
    }



    @step('Verify Purchase Fails with Missing Details')
    async assertOrderFailure() {
        Logger.info('Verifying that the purchase is rejected when required details are missing');
        const dialogMsg = await handleDialog(this.page,
            () => this.purchaseButton.click()
        );
        expect(dialogMsg).toBe("Please fill out Name and Creditcard.");
    }
}