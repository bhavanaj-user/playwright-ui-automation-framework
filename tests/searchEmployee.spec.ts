import { test, expect } from '../fixtures/fixtures';
import { makeUnique } from '../utils/testDataHelper';
import employeeData from '../test-data/employeeData.json';

for (const data of employeeData) {

    test(`Search Employee - ${data.firstName}`, async ({
        loggedInPage,
        pimPage,
        addEmployeePage,
    }) => {

        // Create a known, unique employee first so this test isn't
        // dependent on pre-existing data in the shared demo environment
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

        // Clean up after verifying search works
        await pimPage.deleteEmployee();
    });

}
