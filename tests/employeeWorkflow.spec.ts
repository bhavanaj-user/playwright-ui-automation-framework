import { test, expect } from '../fixtures/fixtures';
import { makeUnique } from '../utils/testDataHelper';
import employeeData from '../test-data/employeeData.json';

for (const data of employeeData) {

    test(`Employee Workflow - ${data.firstName}`, async ({
        loggedInPage,
        pimPage,
        addEmployeePage,
    }) => {

        await pimPage.navigateToPIM();
        await pimPage.clickAddEmployee();

        const uniqueLastName = makeUnique(data.lastName);
        const employeeName = await addEmployeePage.addEmployee(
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
