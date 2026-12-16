const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://asktia.com/';
const MAX_PAGES = 80;
const NAVIGATION_TIMEOUT = 60000;
const MAX_RETRIES = 2;

test.describe('Ask Tia - Website Smoke Suite', () => {

    test('Validate discoverable public website pages', async ({ page, request }) => {

        test.setTimeout(900000);

        const origin = new URL(BASE_URL).origin;
        const visited = new Set();
        const queue = [BASE_URL];
        const passed = [];
        const failed = [];

        function normalizeURL(value) {
            try {
                const url = new URL(value);

                if (url.origin !== origin) return null;

                if (/\.(pdf|jpg|jpeg|png|gif|svg|css|js|zip|xml)$/i.test(url.pathname)) {
                    return null;
                }

                if (/logout|signout|delete|unsubscribe/i.test(url.pathname)) {
                    return null;
                }

                url.hash = '';
                url.search = '';

                return url.href;
            } catch {
                return null;
            }
        }

        async function getSitemapPages() {
            const sitemapPages = [];

            try {
                const response = await request.get(
                    `${BASE_URL}sitemap.xml`,
                    { timeout: NAVIGATION_TIMEOUT }
                );

                if (response.ok()) {
                    const xml = await response.text();

                    for (const match of xml.matchAll(/<loc>\s*(.*?)\s*<\/loc>/g)) {
                        const url = normalizeURL(match[1]);

                        if (url) sitemapPages.push(url);
                    }
                }
            } catch (error) {
                console.log(`Sitemap unavailable: ${error.message}`);
            }

            return sitemapPages;
        }

        async function checkPage(url) {
            for (let attempt = 1; attempt <= MAX_RETRIES + 1; attempt++) {
                try {
                    const response = await page.goto(url, {
                        waitUntil: 'domcontentloaded',
                        timeout: NAVIGATION_TIMEOUT
                    });

                    if (!response) {
                        throw new Error('No HTTP response received');
                    }

                    const status = response.status();

                    await expect(page.locator('body')).toBeVisible();

                    if (status >= 400) {
                        throw new Error(`HTTP ${status}`);
                    }

                    return { status };

                } catch (error) {
                    if (attempt === MAX_RETRIES + 1) {
                        throw error;
                    }

                    console.log(
                        `Retry ${attempt}/${MAX_RETRIES}: ${url} - ${error.message}`
                    );
                }
            }
        }

        queue.push(...await getSitemapPages());

        console.log('\n========== ASK TIA SMOKE EXECUTION ==========\n');

        while (queue.length > 0 && visited.size < MAX_PAGES) {

            const url = normalizeURL(queue.shift());

            if (!url || visited.has(url)) continue;

            visited.add(url);

            console.log(`Checking ${visited.size}: ${url}`);

            try {
                const result = await checkPage(url);

                passed.push({ url, status: result.status });

                console.log(`PASS: ${url} | HTTP ${result.status}`);

                const links = await page.locator('a[href]').evaluateAll(
                    elements => elements.map(element => element.href)
                );

                for (const link of links) {
                    const normalized = normalizeURL(link);

                    if (normalized && !visited.has(normalized)) {
                        queue.push(normalized);
                    }
                }

            } catch (error) {
                failed.push({ url, error: error.message });

                console.log(`FAIL: ${url} | ${error.message}`);
            }
        }

        console.log('\n========== SMOKE TEST SUMMARY ==========');
        console.log(`Pages checked: ${visited.size}`);
        console.log(`Passed: ${passed.length}`);
        console.log(`Failed: ${failed.length}`);

        if (failed.length) {
            console.log('\nFAILED PAGES:');

            failed.forEach((item, index) => {
                console.log(`${index + 1}. ${item.url}`);
                console.log(`   ${item.error}`);
            });
        }

        console.log('\n========== EXECUTION COMPLETED ==========');

        expect(
            failed,
            'Website smoke test detected failed pages'
        ).toEqual([]);
    });
});