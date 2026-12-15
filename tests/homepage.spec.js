const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/homePage');

test.describe('Ask Tia Homepage UI Tests', () => {

    let homePage;

    test.beforeEach(async ({ page }) => {

        homePage = new HomePage(page);

        const response = await homePage.openHomePage();

        expect(response).not.toBeNull();

        expect(response.status()).toBeLessThan(400);

    });

    test('TC_001 - Verify homepage loads successfully', async ({ page }) => {

        await expect(page.locator('body')).toBeVisible();

        await expect(page).toHaveURL(/asktia\.com/);

    });

    test('TC_002 - Verify homepage title', async ({ page }) => {

        await expect(page).toHaveTitle(/\S+/);

    });

    test('TC_003 - Verify website logo', async () => {

        await expect(homePage.logo).toBeVisible();

    });

    test('TC_004 - Verify navigation menu', async () => {

        await expect(homePage.navigation).toBeVisible();

    });

    test('TC_005 - Verify navigation links', async () => {

        const links = homePage.navigation.locator('a[href]');

        await expect(links.first()).toBeVisible();

        const count = await links.count();

        console.log('Navigation link count:', count);

        expect(count).toBeGreaterThan(0);

    });

});