const { test, expect } = require('@playwright/test');

test.describe('Ask Tia Homepage Tests', () => {

    test('Open homepage and print all clickable links', async ({ page }) => {

        await page.goto('https://asktia.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await expect(page.locator('body')).toBeVisible();

        console.log('Page Title:', await page.title());

        const links = await page.locator('a').evaluateAll(elements =>
            elements.map(link => ({
                text: link.innerText.trim(),
                url: link.href
            }))
        );

        console.log('========== ALL CLICKABLE LINKS ==========');

        links.forEach((link, index) => {
            console.log(`${index + 1}. ${link.text} => ${link.url}`);
        });

        console.log('Total Links:', links.length);
    });

});