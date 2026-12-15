const { test, expect } = require('@playwright/test');

test('TC_009 - Extract and validate homepage links', async ({ page, request }) => {

    await page.goto('https://asktia.com/');

    const links = await page.locator('a[href]').evaluateAll(elements => {

        return [...new Set(elements.map(link => link.href))]
            .filter(url => url.startsWith('http'));

    });

    console.log('Total Unique Links:', links.length);

    const results = [];

    for (const url of links) {

        try {

            const response = await request.get(url, {
                timeout: 15000,
                maxRedirects: 5
            });

            results.push({

                url: url,
                status: response.status(),
                result: response.status() < 400 ? 'PASS' : 'FAIL'

            });

        } catch (error) {

            results.push({

                url: url,
                status: 'ERROR',
                result: 'FAIL'

            });

        }

    }

    console.table(results);

    const brokenLinks = results.filter(item => item.result === 'FAIL');

    console.log('Broken Links:', brokenLinks.length);

    expect(links.length).toBeGreaterThan(0);

});