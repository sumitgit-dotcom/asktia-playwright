const { test, expect } = require('@playwright/test');

test.describe('Ask Tia Responsive UI Tests', () => {

    test('TC_010 - Verify desktop resolution', async ({ page }) => {

        await page.setViewportSize({
            width: 1920,
            height: 1080
        });

        await page.goto('https://asktia.com/');

        await expect(page.locator('body')).toBeVisible();

    });

    test('TC_011 - Verify tablet resolution', async ({ page }) => {

        await page.setViewportSize({
            width: 768,
            height: 1024
        });

        await page.goto('https://asktia.com/');

        await expect(page.locator('body')).toBeVisible();

    });

    test('TC_012 - Verify mobile resolution', async ({ page }) => {

        await page.setViewportSize({
            width: 390,
            height: 844
        });

        await page.goto('https://asktia.com/');

        await expect(page.locator('body')).toBeVisible();

    });

    test('TC_013 - Verify no horizontal overflow on mobile', async ({ page }) => {

        await page.setViewportSize({
            width: 390,
            height: 844
        });

        await page.goto('https://asktia.com/');

        const dimensions = await page.evaluate(() => ({

            screenWidth: document.documentElement.clientWidth,

            pageWidth: document.documentElement.scrollWidth

        }));

        console.log('Mobile Dimensions:', dimensions);

        expect(dimensions.pageWidth).toBeLessThanOrEqual(
            dimensions.screenWidth
        );

    });

});