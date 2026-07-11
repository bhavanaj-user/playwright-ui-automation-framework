import { test, expect } from '../fixtures/fixtures';
import { makeUnique } from '../utils/testDataHelper';
import employeeData from '../test-data/employeeData.json';

for (const data of employeeData) {

    test(`Add employee - ${data.firstName}`, async ({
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

        // Verify the employee was actually created and searchable
        await pimPage.navigateToPIM();
        await pimPage.searchEmployee(employeeName);
        await pimPage.verifyEmployeeExists(employeeName);

        // Clean up: this spec's job is only to test the "add" action,
        // not to leave permanent data on a shared public demo instance
        await pimPage.deleteEmployee();
    });

}


    