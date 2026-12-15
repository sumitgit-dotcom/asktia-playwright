class HomePage {

    constructor(page) {
        this.page = page;
    }

    async openHomePage() {
        return await this.page.goto('https://asktia.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
    }

    async getAllClickableLinks() {

        await this.page.locator('a[href]').first().waitFor({
            state: 'attached',
            timeout: 15000
        });

        const links = await this.page.locator('a[href]').evaluateAll(elements => {

            return elements.map((link, index) => ({
                index: index + 1,
                linkText: (
                    link.innerText ||
                    link.getAttribute('aria-label') ||
                    link.getAttribute('title') ||
                    'No Text'
                ).trim().replace(/\s+/g, ' '),

                url: link.href,
                target: link.getAttribute('target') || 'Same Tab',
                isVisible: link.getClientRects().length > 0
            }));

        });

        return links;
    }
}

module.exports = { HomePage };