const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    fullyParallel: false,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : undefined,

    timeout: 120000,

    expect: {
        timeout: 15000
    },

    reporter: [
        ['list'],
        ['html', {
            outputFolder: 'playwright-report',
            open: 'never'
        }],
        ['junit', {
            outputFile: 'test-results/results.xml'
        }]
    ],

    use: {
        baseURL: 'https://asktia.com/',

        actionTimeout: 15000,

        navigationTimeout: 60000,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'on-first-retry',

        headless: true
    },

    projects: [

        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        },

        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox']
            }
        },

        {
            name: 'webkit',
            use: {
                ...devices['Desktop Safari']
            }
        },

        {
            name: 'Microsoft Edge',
            use: {
                ...devices['Desktop Chrome'],
                channel: 'msedge'
            }
        }

    ]

});