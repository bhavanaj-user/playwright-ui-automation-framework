import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PIMPage } from '../pages/PIMPage';
import { AddEmployeePage } from '../pages/AddEmployeePage';

type Pages = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    pimPage: PIMPage;
    addEmployeePage: AddEmployeePage;
    loggedInPage: void; // triggers login automatically when used
};

export const test = base.extend<Pages>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    dashboardPage: async ({ page }, use) => {
        await use(new DashboardPage(page));
    },

    pimPage: async ({ page }, use) => {
        await use(new PIMPage(page));
    },

    addEmployeePage: async ({ page }, use) => {
        await use(new AddEmployeePage(page));
    },

    // Depend on the page objects above, perform login once, then hand control back
    loggedInPage: async ({ page, loginPage, dashboardPage }, use) => {
        await loginPage.goTo();
        await loginPage.login(process.env.OHRM_USERNAME!, process.env.OHRM_PASSWORD!);
        await dashboardPage.verifyDashboardLoaded();
        await use();
    },
});

export { expect };