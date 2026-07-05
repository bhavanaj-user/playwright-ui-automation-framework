import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test('Login', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const dashboard = new DashboardPage(page);

    await loginPage.goTo();

    await loginPage.login("Admin", "admin123");
    await dashboard.verifyDashboardLoaded();
    await expect(page).toHaveURL(/dashboard/);

});
