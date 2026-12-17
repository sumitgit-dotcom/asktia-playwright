const { test, expect } = require('@playwright/test');

const SIGNUP_URL = 'https://asktia.com/join/join-tia';

test.describe('Ask Tia - Signup Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(SIGNUP_URL, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  });

  test('TC_SIGNUP_001 - Verify signup page loads', async ({ page }) => {
    await expect(page.locator('body')).toBeVisible();
    console.log('Signup page URL:', page.url());
  });

  test('TC_SIGNUP_002 - Verify signup page content', async ({ page }) => {
    await expect(page.locator('body')).toBeVisible();

    await page.waitForLoadState('domcontentloaded');

    const pageContent = await page.locator('body').innerText();

    console.log('Signup page content:', pageContent);

    await expect(page.locator('body')).not.toBeEmpty();
  });

  test('TC_SIGNUP_003 - Verify signup page navigation', async ({ page }) => {

  await expect(page).toHaveURL(
    'https://member.asktia.com/signup/'
  );

  await expect(
    page.getByRole('heading', {
      name: /let's confirm you are human/i
    })
  ).toBeVisible();

  console.log('PASS: Redirected to Ask Tia signup page.');
  console.log('Actual URL:', page.url());

});

  test('TC_SIGNUP_004 - Verify page does not return an HTTP error', async ({ page }) => {
    const response = await page.request.get(SIGNUP_URL);

    expect(response.status()).toBeLessThan(400);
  });

});