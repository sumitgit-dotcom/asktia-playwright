const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/homePage');

test.describe('Ask Tia Navigation Tests', () => {

    test.beforeEach(async ({ page }) => {

        const homePage = new HomePage(page);

        const response = await homePage.openHomePage();

        expect(response.status()).toBe(200);

    });

    test('TC_006 - Verify navigation links are available', async ({ page }) => {

        const links = await page.locator('header a[href]').all();

        console.log('Total Header Links:', links.length);

        expect(links.length).toBeGreaterThan(0);

    });

    test('TC_007 - Verify Book Now link', async ({ page }) => {

        const bookNow = page.getByRole('link', {
            name: /book now/i
        }).first();

        await expect(bookNow).toBeVisible();

        console.log('Book Now URL:', await bookNow.getAttribute('href'));

    });

    test('TC_008 - Verify Login link', async ({ page }) => {

        const login = page.getByRole('link', {
            name: /log in|login/i
        }).first();

        await expect(login).toBeVisible();

    });

});