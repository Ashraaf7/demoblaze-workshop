import { expect, type Locator, type Page } from "@playwright/test";
import { NavBar } from "./nav-bar";
import type { UserCredentials } from "../../api/models";
import { handleDialog } from "../../utils/dialog";
import { step } from "../../utils/step";
import { Logger } from "../../utils/logger";


export class LoginComponent {
    //locators for login component elements
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    //variable for the page object and nav bar
    private readonly page: Page;
    private readonly nav: NavBar;

    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.usernameInput = page.locator('#loginusername');
        this.passwordInput = page.locator('#loginpassword');
        this.loginButton = page.locator('button', { hasText: 'Log in' });
    }

    @step((credentials: UserCredentials) => `Log In as User "${credentials.username}"`)
    async login(credentials: UserCredentials) {
        Logger.info(`Logging in as user "${credentials.username}"`);
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        Logger.debug('Submitting the login form');
        await this.loginButton.click();
        Logger.info(`Login form submitted for user "${credentials.username}"`);
    }


    @step((credentials: UserCredentials) => `Verify Login Fails for User "${credentials.username}"`)
    async verifyLoginFailure(credentials: UserCredentials) {
        Logger.info(`Verifying that login is rejected for user "${credentials.username}"`);
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        const dialogMessage = await handleDialog(this.page, async () => {
            await this.loginButton.click();
        });

        expect(dialogMessage).toBe('Wrong password.');
    }
}