const { defineConfig, devices } = require('@playwright/test');

const isCI = !!process.env.CI;

module.exports = defineConfig({

    testDir: './tests',

    fullyParallel: true,

    // Retry failed tests only in Jenkins
    retries: isCI ? 2 : 0,

    // Avoid excessive parallel execution in CI
    workers: isCI ? 2 : undefined,

    timeout: 60000,

    expect: {
        timeout: 10000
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

        headless: true,

        actionTimeout: 15000,

        navigationTimeout: 30000,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'on-first-retry',

    },

    projects: [

        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        },

        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] }
        },

        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] }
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