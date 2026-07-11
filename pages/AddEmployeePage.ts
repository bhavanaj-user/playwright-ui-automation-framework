import { Locator, Page, expect } from '@playwright/test';

export class AddEmployeePage {
    readonly page: Page;
    readonly firstName: Locator;
    readonly middleName: Locator;
    readonly lastName: Locator;
    readonly saveButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstName = page.locator("input[name='firstName']");
        this.middleName = page.locator("input[name='middleName']");
        this.lastName = page.locator("input[name='lastName']");
        this.saveButton = page.locator("button[type='submit']");


    }
    async addEmployee(
        firstName: string,
        middleName: string,
        lastName: string
    ) {
        await this.firstName.fill(firstName);
        await this.middleName.fill(middleName);
        await this.lastName.fill(lastName);

        await this.saveButton.click();

        await expect(this.page).toHaveURL(/viewPersonalDetails/);
        const fullName = [firstName, middleName, lastName]
            .filter(Boolean)
            .join(' ');

        return fullName;
    }

}