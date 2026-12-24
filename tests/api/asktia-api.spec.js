
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://asktia.com';

test.describe('Ask Tia - API Test Suite', () => {

  test('API_001 - Verify homepage API response', async ({ request }) => {
    const response = await request.get(BASE_URL);

    expect(response.ok()).toBeTruthy();

    console.log('Status:', response.status());
    console.log('Response URL:', response.url());
  });

  test('API_002 - Verify HTTP status code', async ({ request }) => {
    const response = await request.get(BASE_URL);

    expect(response.status()).toBe(200);
  });

  test('API_003 - Verify response Content-Type', async ({ request }) => {
    const response = await request.get(BASE_URL);

    const headers = response.headers();

    expect(headers['content-type']).toContain('text/html');
  });

  test('API_004 - Verify HTTPS response', async ({ request }) => {
    const response = await request.get(BASE_URL);

    expect(response.url()).toMatch(/^https:/);
  });

  test('API_005 - Verify homepage response body', async ({ request }) => {
    const response = await request.get(BASE_URL);

    const body = await response.text();

    expect(body.toLowerCase()).toContain('tia');

    console.log('Homepage response body verified.');
  });

});
