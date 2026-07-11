import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PIMPage } from '../pages/PIMPage';
import employeeData from '../test-data/employeeData.json';

for (const data of employeeData) {

    test(`Search Employee - ${data.firstName}`, async ({ page }) => {

        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);
        const pimPage = new PIMPage(page);

        await loginPage.goTo();

        await loginPage.login(process.env.OHRM_USERNAME!, process.env.OHRM_PASSWORD!);

        await dashboardPage.verifyDashboardLoaded();

        await pimPage.navigateToPIM();

        await pimPage.searchEmployee(data.firstName);

        await pimPage.verifyEmployeeExists(data.firstName);

    });

}