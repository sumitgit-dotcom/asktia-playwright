const { test, expect } = require('@playwright/test');
const LOGIN_URL = 'https://member.asktia.com/';
test.describe('Ask Tia - Login Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  });

  test('TC_LOGIN_001 - Verify login page loads', async ({ page }) => {
    await expect(page.locator('body')).toBeVisible();
    await expect(page).toHaveURL(/member\.asktia\.com/);

    console.log('Login page loaded successfully.');
  });

  test('TC_LOGIN_002 - Verify mobile number field', async ({ page }) => {
    const mobileInput = page.getByPlaceholder(/mobile number/i);

    await expect(mobileInput).toBeVisible();
  });
  test('TC_LOGIN_003 - Verify Next button', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: /^next$/i })
    ).toBeVisible();
  });
   test('TC_LOGIN_004 - Verify email login option', async ({ page }) => {
    const emailButton = page.getByRole('button', {
      name: /sign in with email/i
    });
     await expect(emailButton).toBeVisible();
    await emailButton.click();
    await expect(
      page.getByPlaceholder(/email/i)
    ).toBeVisible();
  });

  test('TC_LOGIN_005 - Verify Next button is disabled for empty mobile number', async ({ page }) => {

  const mobileInput = page.getByRole('spinbutton', {
    name: /mobile number/i
  });

  const nextButton = page.getByRole('button', {
    name: /^next$/i
  });

  // Verify mobile number field is empty
  await expect(mobileInput).toHaveValue('');

  // Verify Next button is disabled
  await expect(nextButton).toBeDisabled();

  console.log('PASS: Next button is disabled when mobile number is empty.');

});

});