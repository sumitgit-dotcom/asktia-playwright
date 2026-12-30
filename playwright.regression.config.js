
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

  testMatch: [
    '**/api/asktia-api.spec.js',
    '**/api/api-discovery.spec.js',
    '**/homepage.spec.js',
    '**/login.spec.js',
    '**/signup.spec.js',
    '**/post-deployment-smoke.spec.js',
    '**/primary-care-booking.spec.js',
    '**/skin-care-yearly-exam.spec.js'
  ],

  fullyParallel: false,
  workers: 1,
  retries: 1,
  timeout: 60000,

  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'reports/regression-html',
      open: 'never'
    }]
  ],

  use: {
    baseURL: 'https://asktia.com',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure'
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome']
      }
    }
  ],

  outputDir: 'test-results/regression'
});
