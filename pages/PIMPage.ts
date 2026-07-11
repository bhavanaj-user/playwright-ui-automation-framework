import { Locator, Page, expect } from '@playwright/test';

export class PIMPage {
    readonly page: Page;
    readonly pimMenu: Locator;
    readonly addEmployeeButton: Locator;
    readonly employeeNameSearch: Locator;
    readonly searchButton: Locator;
    readonly employeeTable: Locator;
    readonly employeeCheckbox: Locator;
    readonly deleteButton: Locator;
    readonly confirmDeleteButton: Locator;
    


    constructor(page: Page) {
        this.page = page;
        this.pimMenu = page.getByRole('link', { name: 'PIM' });
        this.employeeNameSearch = page.locator("(//input[@placeholder='Type for hints...'])[1]");
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.employeeTable = page.locator(".oxd-table-body");
        this.addEmployeeButton = page.getByRole('link', { name: 'Add Employee' });
        //this.employeeCheckbox = page.locator(".oxd-checkbox-wrapper").first();
        this.employeeCheckbox = page.locator(".oxd-table-body .oxd-checkbox-wrapper").first();

        this.deleteButton = page.getByRole("button", {
            name: "Delete Selected"
        });

        this.confirmDeleteButton = page.getByRole("button", {
            name: /Yes, Delete/i
        });


    }

    async navigateToPIM() {
        await this.pimMenu.click();
    }

    async clickAddEmployee() {
        await this.addEmployeeButton.click();
    }

    async searchEmployee(employeeName: string) {

        await this.employeeNameSearch.fill(employeeName);

        const employeeOption = this.page.getByRole('option', {
            name: employeeName
        });

        await employeeOption.waitFor();

        await employeeOption.click();

        await this.searchButton.click();
    }

    async verifyEmployeeExists(employeeName: string) {
        const tableText = await this.employeeTable.innerText();
        const normalizedTable = tableText.replace(/\s+/g, '');
        const normalizedExpected = employeeName.replace(/\s+/g, '');

        expect(normalizedTable).toContain(normalizedExpected);
    }
    async deleteEmployee() {

        await this.employeeCheckbox.click();

        await this.deleteButton.click();

        await this.confirmDeleteButton.click();

    }

    async searchDeletedEmployee(employeeName: string) {

        await this.employeeNameSearch.clear();
        await this.employeeNameSearch.fill(employeeName);

        // Do NOT wait for or click an autocomplete option
        await this.searchButton.click();
    }

   async verifyEmployeeNotFound() {
        await expect(
        this.page.locator('.oxd-text--span', { hasText: 'No Records Found' })
    ).toBeVisible();
}
}

