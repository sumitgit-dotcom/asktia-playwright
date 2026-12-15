class Helpers {

    constructor(page) {
        this.page = page;
    }

    // Wait for element visibility
    async waitForElement(locator) {

        await locator.waitFor({
            state: 'visible',
            timeout: 15000
        });

    }

    // Wait for element to disappear
    async waitForElementToDisappear(locator) {

        await locator.waitFor({
            state: 'hidden',
            timeout: 15000
        });

    }

    // Safe click using Playwright auto-waiting
    async clickElement(locator) {

        await locator.waitFor({
            state: 'visible'
        });

        await locator.click();

    }

    // Wait for page loading
    async waitForPageLoad() {

        await this.page.waitForLoadState('domcontentloaded');

    }

}

module.exports = { Helpers };