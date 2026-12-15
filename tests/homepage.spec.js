
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/homePage');

test.describe('Ask Tia Homepage Tests', () => {

    test('TC_001 - Open homepage and print all clickable links', async ({ page }) => {

        const homePage = new HomePage(page);

        // Open homepage
        const response = await homePage.openHomePage();

        expect(response).not.toBeNull();

        console.log('\n========== ASK TIA HOMEPAGE ==========');

        console.log('URL:', page.url());
        console.log('Title:', await page.title());
        console.log('HTTP Status:', response.status());

        expect(response.status()).toBe(200);

        // Extract all links
        const links = await homePage.getAllClickableLinks();

        console.log('\nTotal Links Found:', links.length);

        console.log('\n========== ALL CLICKABLE LINKS ==========');

        console.table(links);

        // Print each link
        for (const link of links) {

            console.log(`\nLink Number: ${link.index}`);
            console.log(`Link Text: ${link.linkText}`);
            console.log(`URL: ${link.url}`);
            console.log(`Target: ${link.target}`);
            console.log(`Visible: ${link.isVisible}`);

        }

        // Validate links
        expect(links.length).toBeGreaterThan(0);

        console.log('\nTC_001 PASSED');

    });

});
