import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Invalid Password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goTo();

    await loginPage.login("Admin", "wrongpassword");

    expect(await loginPage.getInvalidCredentialMessage())
        .toContain("Invalid credentials");

});

test('Invalid Username', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goTo();

    await loginPage.login("WrongAdmin", "admin123");

    expect(await loginPage.getInvalidCredentialMessage())
        .toContain("Invalid credentials");


});

test('Invalid Username and Password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goTo();

    await loginPage.login("WrongAdmin", "wrongpassword");

    expect(await loginPage.getInvalidCredentialMessage())
        .toContain("Invalid credentials");


});

test('Blank Username', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goTo();

    await loginPage.login("", "admin123");

    expect(await loginPage.getRequiredFieldCount()).toBe(1);

});

test('Blank Password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goTo();

    await loginPage.login("Admin", "");

    expect(await loginPage.getRequiredFieldCount()).toBe(1);

});

test('Blank Username and Password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goTo();

    await loginPage.login("","");

    expect(await loginPage.getRequiredFieldCount()).toBe(2);

});