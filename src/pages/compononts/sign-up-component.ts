import { expect, type Locator, type Page } from "@playwright/test";
import { NavBar } from "./nav-bar";
import type { UserCredentials } from "../../api/models";
import { handleDialog } from "../../utils/dialog";
import { step } from "../../utils/step";
import { Logger } from "../../utils/logger";

export class SignUpComponent {

    //locators for sign-up component elements
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly signUpButton: Locator;

    //variable for the page object and nav bar
    private readonly page: Page;
    private readonly nav: NavBar;

    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.usernameInput = page.locator('#sign-username');
        this.passwordInput = page.locator('#sign-password');
        this.signUpButton = page.getByRole('button', { name: 'Sign up' });
    }

    @step((credentials: UserCredentials) => `Complete Sign Up for User "${credentials.username}"`)
    async signUp(credentials: UserCredentials) {
        Logger.info(`Starting registration of new user "${credentials.username}"`);
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        Logger.debug('Submitting the sign up form');
        const dialogMessage = await handleDialog(this.page, async () => {
            await this.signUpButton.click();
        });
        expect(dialogMessage).toBe('Sign up successful.');
    }

    @step((credentials: UserCredentials) => `Verify Sign Up Fails for Existing User "${credentials.username}"`)
    async verifySignUpFailure(credentials: UserCredentials) {
        Logger.info(`Verifying that sign up is rejected for existing user "${credentials.username}"`);
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        const dialogMessage = await handleDialog(this.page, async () => {
            await this.signUpButton.click();
        });

        expect(dialogMessage).toBe('This user already exist.');
    }
}