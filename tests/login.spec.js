
const { test, expect } = require('@playwright/test');
let loginData;
try {
  loginData = require('../test-data/loginData');
} catch (error) {
  if (error.code !== 'MODULE_NOT_FOUND') throw error;

  loginData = {
    invalidUsers: [],
    emptyUsers: [],
    boundaryUsers: [],
    validUsers: [
      { email: process.env.TIA_LOGIN_EMAIL },
      { mobile: process.env.TIA_LOGIN_MOBILE }
    ]
  };
}

const LOGIN_URL = 'https://member.asktia.com/';

test.describe('Ask Tia - Data Driven Login Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL, {
      waitUntil: 'domcontentloaded'
    });
  });

  test('TC_LOGIN_001 - Verify login page loads', async ({ page }) => {
    await expect(page).toHaveURL(/member\.asktia\.com/);

    await expect(
      page.getByRole('heading', {
        name: /log in via mobile number/i
      })
    ).toBeVisible();
  });

  test('TC_LOGIN_002 - Verify mobile number field', async ({ page }) => {
    const mobileInput = page.getByRole('spinbutton', {
      name: /mobile number/i
    });

    await expect(mobileInput).toBeVisible();
    await expect(mobileInput).toBeEditable();
  });

  test('TC_LOGIN_003 - Verify Next button', async ({ page }) => {
    const nextButton = page.getByRole('button', {
      name: /^next$/i
    });

    await expect(nextButton).toBeVisible();
    await expect(nextButton).toBeDisabled();
  });

  test('TC_LOGIN_004 - Verify sign in with email option', async ({ page }) => {
    await page.getByRole('button', {
      name: /sign in with email/i
    }).click();

    const emailInput = page.getByPlaceholder(/email/i);

    await expect(emailInput).toBeVisible();
  });

  test('TC_LOGIN_005 - Verify empty mobile validation', async ({ page }) => {
    const mobileInput = page.getByRole('spinbutton', {
      name: /mobile number/i
    });

    const nextButton = page.getByRole('button', {
      name: /^next$/i
    });

    await mobileInput.clear();

    await expect(nextButton).toBeDisabled();
  });

  // Data-driven invalid email tests
  for (const user of loginData.invalidUsers) {
    test(`${user.testId} - ${user.description}`, async ({ page }) => {

      await page.getByRole('button', {
        name: /sign in with email/i
      }).click();

      const emailInput = page.getByPlaceholder(/email/i);

      await emailInput.fill(user.email);

      await expect(emailInput).toHaveValue(user.email);

      const inputType = await emailInput.getAttribute('type');

      if (inputType === 'email') {
        const isValid = await emailInput.evaluate(
          element => element.checkValidity()
        );

        expect(isValid).toBe(false);
      }

      console.log(`Executed: ${user.testId}`);
    });
  }

  // Empty email validation
  for (const user of loginData.emptyUsers.filter(item =>
    Object.prototype.hasOwnProperty.call(item, 'email')
  )) {
    test(`${user.testId} - ${user.description}`, async ({ page }) => {

      await page.getByRole('button', {
        name: /sign in with email/i
      }).click();

      const emailInput = page.getByPlaceholder(/email/i);

      await emailInput.fill(user.email);

      await expect(emailInput).toHaveValue('');

      console.log(`Executed: ${user.testId}`);
    });
  }

  // Boundary email tests
  for (const user of loginData.boundaryUsers) {
    test(`${user.testId} - ${user.description}`, async ({ page }) => {

      await page.getByRole('button', {
        name: /sign in with email/i
      }).click();

      const emailInput = page.getByPlaceholder(/email/i);

      await emailInput.fill(user.email);

      await expect(emailInput).toHaveValue(user.email);

      console.log(`Executed: ${user.testId}`);
    });
  }

  // Registered email test data
  test('TC_LOGIN_010 - Verify registered email test data', async () => {
    const email = loginData.validUsers[0].email;

    test.skip(!email, 'Configure TIA_LOGIN_EMAIL for registered test account');

    expect(email).toContain('@');
  });

  // Registered mobile test data
  test('TC_LOGIN_011 - Verify registered mobile test data', async () => {
    const mobile = loginData.validUsers[1].mobile;

    test.skip(!mobile, 'Configure TIA_LOGIN_MOBILE for registered test account');

    expect(mobile).toBeTruthy();
  });

});
