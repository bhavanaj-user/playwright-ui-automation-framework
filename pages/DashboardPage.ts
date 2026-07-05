import { Locator, Page } from '@playwright/test';
export class DashboardPage{

    readonly page: Page;
    readonly dashboardHeading: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.dashboardHeading = page.locator("h6");
    }
    async verifyDashboardLoaded() {

        await this.dashboardHeading.waitFor();

    }


}