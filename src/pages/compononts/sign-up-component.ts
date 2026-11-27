import { expect, type Locator, type Page } from "@playwright/test";
import { NavBar } from "./nav-bar";
import type { UserCredentials } from "../../api/models";
import { handleDialog } from "../../utils/dialog";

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

    async signUp(credentials: UserCredentials) {
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        const dialogMessage = await handleDialog(this.page, async () => {
            await this.signUpButton.click();
        });
        expect(dialogMessage).toBe('Sign up successful.');
    }

    async verifySignUpFailure(credentials: UserCredentials) {
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        const dialogMessage = await handleDialog(this.page, async () => {
            await this.signUpButton.click();
        });

        expect(dialogMessage).toBe('This user already exist.');
    }
}