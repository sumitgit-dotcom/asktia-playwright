const { defineConfig, devices } = require('@playwright/test');

const isCI = Boolean(process.env.CI);

module.exports = defineConfig({

    testDir: './tests',

    fullyParallel: false,

    workers: isCI ? 1 : undefined,

    retries: isCI ? 1 : 0,

    timeout: 60000,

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
        headless: true,
        actionTimeout: 15000,
        navigationTimeout: 60000,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'on-first-retry'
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