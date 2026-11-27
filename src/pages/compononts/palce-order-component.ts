import { expect, type Locator, type Page } from "@playwright/test";
import { NavBar } from "./nav-bar";
import { handleDialog } from "../../utils/dialog";
import type { PlaceOrderData } from "../../api/models";
import { ConfirmationComponent } from "./confirmation-component";

export class PlaceOrderComponent {

    //locators for place order component elements can be added here
    private readonly name: Locator;
    private readonly country: Locator;
    private readonly city: Locator;
    private readonly creditCard: Locator;
    private readonly month: Locator;
    private readonly year: Locator;
    private readonly purchaseButton: Locator;

    //variables for the page object and nav bar
    private readonly page: Page;
    private readonly nav: NavBar;

    //constructor for the place order component class
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.name = page.getByLabel('Name');
        this.country = page.getByLabel('Country');
        this.city = page.getByLabel('City');
        this.creditCard = page.getByLabel('Credit card');
        this.month = page.getByLabel('Month');
        this.year = page.getByLabel('Year');
        this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
    }

    //actions for the place order component can be added here
    async purchaseOrder(data: PlaceOrderData): Promise<ConfirmationComponent> {
        await this.name.fill(data.name);
        await this.country.fill(data.country);
        await this.city.fill(data.city);
        await this.creditCard.fill(data.creditCard);
        await this.month.fill(data.month);
        await this.year.fill(data.year);
        await this.purchaseButton.click();
        return new ConfirmationComponent(this.page);
    }



    async assertOrderFailure() {
        const dialogMsg = await handleDialog(this.page,
            () => this.purchaseButton.click()
        );
        expect(dialogMsg).toBe("Please fill out Name and Creditcard.");
    }
}