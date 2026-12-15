const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    timeout: 60000,

    expect: {
        timeout: 10000
    },

    reporter: 'list',

    use: {
        headless: false,
        actionTimeout: 15000
    },

    projects: [

        {
            name: 'chromium',
            use: {
                browserName: 'chromium'
            }
        },

        {
            name: 'firefox',
            use: {
                browserName: 'firefox'
            }
        },

        {
            name: 'webkit',
            use: {
                browserName: 'webkit'
            }
        },

        {
            name: 'Microsoft Edge',
            use: {
                browserName: 'chromium',
                channel: 'msedge'
            }
        }

    ]

});