class HomePage {

    constructor(page) {
        this.page = page;

        this.logo = page.locator('header img').first();

        this.navigation = page.locator('header');

        this.allLinks = page.locator('a[href]');

        this.bookNowButton = page.getByRole('link', {
            name: /book now/i
        });

        this.loginLink = page.getByRole('link', {
            name: /log in|login/i
        });

    }

    async openHomePage() {

    const response = await this.page.goto('https://asktia.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    await this.page.locator('body').waitFor({
        state: 'visible',
        timeout: 15000
    });

    return response;
}

    async getPageTitle() {

        return await this.page.title();

    }

    async getAllLinks() {

        return await this.allLinks.evaluateAll(elements => {

            return elements.map((link, index) => ({

                index: index + 1,

                text: (
                    link.innerText ||
                    link.getAttribute('aria-label') ||
                    'No Text'
                ).trim(),

                url: link.href,

                visible: link.getClientRects().length > 0

            }));

        });

    }

    async getNavigationLinks() {

        return await this.navigation.locator('a[href]').allTextContents();

    }

}

module.exports = { HomePage };