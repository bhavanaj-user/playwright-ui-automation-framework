import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import loginData from '../test-data/loginData.json';
for (const data of loginData) {

    test(data.testName, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goTo();

        await loginPage.login(data.username, data.password);

        if (data.expected === "Dashboard") {

            const dashboardPage = new DashboardPage(page);

            await dashboardPage.verifyDashboardLoaded();

            await expect(page).toHaveURL(/dashboard/);

        }
        else if (data.expected === "Invalid credentials") {

            await expect(loginPage.invalidCredentialMessage)
                .toHaveText("Invalid credentials");

            //expect(await loginPage.getInvalidCredentialMessage())
            // .toContain(data.expected);

        }
        else {

            expect(await loginPage.getRequiredFieldCount())
                .toBe(data.requiredCount);

            expect(await loginPage.getRequiredFieldMessage())
                .toContain(data.expected);

        }

    });

}