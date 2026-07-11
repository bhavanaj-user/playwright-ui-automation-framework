import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PIMPage } from '../pages/PIMPage';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import employeeData from '../test-data/employeeData.json';

for (const data of employeeData) {

    test(`Employee Workflow - ${data.firstName}`, async ({ page }) => {

        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);
        const pimPage = new PIMPage(page);
        const addEmployeePage = new AddEmployeePage(page);

        await loginPage.goTo();

        await loginPage.login(process.env.OHRM_USERNAME!, process.env.OHRM_PASSWORD!);

        await dashboardPage.verifyDashboardLoaded();

        await pimPage.navigateToPIM();

        await pimPage.clickAddEmployee();

        const uniqueLastName = `${data.lastName}${Date.now()}`;
        const employeeName =
            await addEmployeePage.addEmployee(
                data.firstName,
                data.middleName,
                uniqueLastName
            );

        await pimPage.navigateToPIM();
        await pimPage.searchEmployee(employeeName);
        await pimPage.verifyEmployeeExists(employeeName);
        await pimPage.deleteEmployee();

        await pimPage.searchDeletedEmployee(employeeName);
        await pimPage.verifyEmployeeNotFound();

        

    });

}