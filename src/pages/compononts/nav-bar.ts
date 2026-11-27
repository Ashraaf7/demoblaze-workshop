import { expect, type Locator, type Page } from "@playwright/test";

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
        this.welcomeMessage = page.getByRole('link', { name: /Welcome, .*/ });
    }

    //actions for navigation bar links
    async clickLogin() {
        await this.loginLink.click();
    }

    async clickLogout() {
        await this.logoutLink.click();
    }

    async clickSignUp() {
        await this.signUpLink.click();
    }

    async clickCart() {
        await this.cartLink.click();
    }

    //assertions for navigation bar links
    async verifyThatUserLoggedIn(username: string) {
        await expect(this.welcomeMessage).toHaveText(`Welcome, ${username}`);
    }
    async verifyThatUserLoggedOut() {
        await expect(this.loginLink).toBeVisible();
    }
}