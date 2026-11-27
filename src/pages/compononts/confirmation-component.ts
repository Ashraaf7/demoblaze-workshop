import { expect, type Locator, type Page } from "@playwright/test";
import { NavBar } from "./nav-bar";
import { handleDialog } from "../../utils/dialog";
import type { PlaceOrderData } from "../../api/models";
import { step } from "../../utils/step";
import { Logger } from "../../utils/logger";

export class ConfirmationComponent {

    //locators for confirmation component elements can be added here
    private readonly confirmationMessage: Locator;
    private readonly details: Locator;
    private readonly okButton: Locator;
    private readonly root: Locator;

    //variables for the page object and nav bar
    private readonly page: Page;
    private readonly nav: NavBar;

    //constructor for the confirmation component class
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.confirmationMessage = page.getByRole('heading', { name: 'Thank you for your purchase!' });
        this.root = page.locator('.sweet-alert');
        this.details = this.root.locator('p ');
        this.okButton = this.root.getByRole('button', { name: 'OK' });

    }

    //actions for the confirmation component can be added here
    @step('Close Order Confirmation')
    async clickOkButton() {
        Logger.info('Closing the order confirmation');
        await this.okButton.click();
    }

    //assertions for the confirmation component can be added here
    @step('Verify Order Confirmation Details')
    async expectConfirmationDetails(amount: number, order: PlaceOrderData) {
        Logger.info(`Verifying the order confirmation details show amount "${amount} USD"`);
        await expect(this.confirmationMessage).toBeVisible();
        await expect(this.details).toContainText(`Amount: ${amount} USD`);
        await expect(this.details).toContainText(`Card Number: ${order.creditCard}`);
        await expect(this.details).toContainText(`Name: ${order.name}`);
    }




}