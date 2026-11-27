import { expect, type Locator, type Page } from "@playwright/test";
import { SignUpComponent } from "./sign-up-component";
import { LoginComponent } from "./login-component";
import { step } from "../../utils/step";
import { Logger } from "../../utils/logger";

export class NavBar {
    //locators for navigation bar links
    private readonly loginLink: Locator;
    private readonly logoutLink: Locator;
    private readonly signUpLink: Locator;
    private readonly cartLink: Locator;
    private readonly welcomeMessage: Locator;

    //variables for navigation bar links
    private readonly page: Page;

    //constructor for initializing the navigation bar locators
    constructor(page: Page) {
        this.page = page;
        this.loginLink = page.getByRole('link', { name: 'Log in' });
        this.logoutLink = page.getByRole('link', { name: 'Log out' });
        this.signUpLink = page.getByRole('link', { name: 'Sign up' });
        this.cartLink = page.getByRole('link', { name: 'Cart' });
        this.welcomeMessage = page.getByRole('link', { name: /Welcome .*/ });
    }

    //actions for navigation bar links
    @step('Open Login Form')
    async clickLogin() {
        Logger.info('Opening the login form');
        await this.loginLink.click();
        return new LoginComponent(this.page);
    }

    @step('Log Out of Application')
    async clickLogout() {
        Logger.info('Logging out the current user');
        await this.logoutLink.click();
    }

    @step('Open Sign Up Form')
    async clickSignUp() {
        Logger.info('Opening the sign up form');
        await this.signUpLink.click();
        return new SignUpComponent(this.page);
    }

    @step('Open Shopping Cart')
    async clickCart() {
        Logger.info('Opening the shopping cart');
        await this.cartLink.first().click();
    }

    //assertions for navigation bar links
    @step((username: string) => `Verify That User "${username}" Is Logged In`)
    async verifyThatUserLoggedIn(username: string) {
        Logger.info(`Verifying that user "${username}" is logged in`);
        await expect(this.welcomeMessage).toHaveText(`Welcome ${username}`);
    }
    @step('Verify That User Is Logged Out')
    async verifyThatUserLoggedOut() {
        Logger.info('Verifying that the user is logged out');
        await expect(this.loginLink).toBeVisible();
    }
}