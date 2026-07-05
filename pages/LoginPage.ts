import { Locator, Page } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly userName: Locator;
    readonly password: Locator;
    readonly signInbutton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.userName = page.locator("input[name='username']");
        this.password = page.locator("input[name='password']");
        this.signInbutton = page.locator("button[type='submit']");
    }

    async goTo() {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/");
    }

    async login(username: string, password: string) {

        await this.userName.fill(username);
        await this.password.fill(password);
        await this.signInbutton.click();

        await this.page.waitForLoadState('networkidle');
    }

}