const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests/ui',
  fullyParallel: false,
  workers: 1,
  retries: 1,
  timeout: 45000,

  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'reports/ui-html',
      open: 'never'
    }]
  ],

  use: {
    baseURL: 'https://asktia.com',
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome']
      }
    }
  ],

  outputDir: 'test-results/ui'
});