const { test, expect } = require('@playwright/test');
test('API_006 - Discover Ask Tia XHR and Fetch requests', async ({ page }) => {

  const apiRequests = [];

  page.on('request', request => {
    const type = request.resourceType();

    if (type === 'xhr' || type === 'fetch') {
      apiRequests.push({
        method: request.method(),
        url: request.url(),
        type: type
      });
    }
  });

  page.on('response', response => {
    const request = response.request();
    const type = request.resourceType();

     if (type === 'xhr' || type === 'fetch') {
      console.log(
        'API RESPONSE:',
        request.method(),
        response.status(),
        response.url()
      );
    }
  });
  await page.goto('https://asktia.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.waitForTimeout(5000);
  console.log('\n========== DISCOVERED API REQUESTS ==========');
  for (const api of apiRequests) {
    console.log(
      `METHOD: ${api.method} | TYPE: ${api.type} | URL: ${api.url}`
    );
  }

  for (const api of apiRequests) {
    console.log(
      `METHOD: ${api.method} | TYPE: ${api.type} | URL: ${api.url}`
    );
}

console.log('Total API requests:', apiRequests.length);

  expect(page.url()).toContain('asktia.com');


});
