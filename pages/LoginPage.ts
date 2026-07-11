import { Locator, Page } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly userName: Locator;
    readonly password: Locator;
    readonly signInbutton: Locator;
    readonly requiredFieldError: Locator;
    readonly invalidCredentialMessage: Locator;
    //readonly requiredMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.userName = page.locator("input[name='username']");
        this.password = page.locator("input[name='password']");
        this.signInbutton = page.locator("button[type='submit']");
        this.requiredFieldError = page.locator("//span[text()='Required']");
        this.invalidCredentialMessage = page.locator(".oxd-alert-content-text");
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
    async clickLogin() {
        await this.signInbutton.click();
    }

    async getInvalidCredentialMessage() {
        return await this.page.locator(".oxd-alert-content--error").textContent();
    }

    async getRequiredFieldMessage() {
        return await this.page.locator("//span[text()='Required']").first().textContent();
    }

    async getRequiredFieldCount() {
        return await this.requiredFieldError.count();
    }

}