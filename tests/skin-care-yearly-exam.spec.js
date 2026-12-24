
const { test, expect } = require('@playwright/test');

test.describe('Ask Tia - Yearly Skin Exam Booking', () => {

  test('TC_SKIN_001 - Yearly Skin Exam - New York - Primary Care Signup', async ({ page }) => {

    test.setTimeout(120000);

    const baseURL = 'https://asktia.com/';

    const dummyUser = {
      firstName: 'QA',
      lastName: 'Automation',
      email: 'qa.automation@example.com',
      phone: '2125550105'
    };

    // Helper: click the first visible matching locator.
    async function clickVisible(locator, description) {
      const count = await locator.count();

      for (let i = 0; i < count; i++) {
        const element = locator.nth(i);

        if (await element.isVisible()) {
          await element.click();
          console.log(`${description} clicked`);
          return;
        }
      }

      throw new Error(`${description} was not visible.`);
    }

    // Helper: fill a field using label first, then placeholder/name.
    async function fillField(labelRegex, fallbackSelector, value, description) {
      let field = page.getByLabel(labelRegex).first();

      if (await field.count() === 0) {
        field = page.locator(fallbackSelector).first();
      }

      await field.waitFor({
        state: 'visible',
        timeout: 20000
      });

      await field.fill(value);
      await expect(field).toHaveValue(value);

      console.log(`${description} filled`);
    }

    // STEP 1: Open Ask Tia homepage
    await page.goto(baseURL, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await expect(page).toHaveURL(/asktia\.com/i);

    console.log('STEP 1: Homepage opened');
    console.log('URL:', page.url());

    // STEP 2: Navigate to Skin Care

const skinCareLink = page.getByRole('link', {
  name: 'Skin Care',
  exact: true
});

await expect(skinCareLink.first()).toBeVisible({
  timeout: 20000
});

await skinCareLink.first().scrollIntoViewIfNeeded();
await skinCareLink.first().click();

await expect(page).toHaveURL(
  /\/services\/skin-care\/?/,
  { timeout: 30000 }
);

console.log('STEP 2: Skin Care page opened');
console.log('URL:', page.url());

    // STEP 3: Select Yearly Skin Exam

const yearlyExamLink = page.getByRole('link', {
  name: 'Yearly Skin Exam',
  exact: true
});

await expect(yearlyExamLink).toBeVisible({
  timeout: 20000
});

await yearlyExamLink.scrollIntoViewIfNeeded();
await yearlyExamLink.click();

await expect(page).toHaveURL(
  /\/services\/annual-skin-exam\/?/,
  { timeout: 30000 }
);

console.log('STEP 3: Yearly Skin Exam page opened');
console.log('URL:', page.url());

    // STEP 4: Navigate to location section
    const locationHeading = page.getByRole('heading', {
      name: /where to get a yearly skin exam/i
    });

    await locationHeading.scrollIntoViewIfNeeded();
    await expect(locationHeading).toBeVisible();

    console.log('STEP 4: Location section displayed');

   // STEP 5: Verify New York location

const newYorkHeading = page.getByRole('heading', {
  name: 'New York',
  exact: true
});

await expect(newYorkHeading).toBeVisible({
  timeout: 20000
});

console.log('STEP 5: New York location verified');

// STEP 6: Verify Primary Care is listed for New York

const newYorkCard = newYorkHeading.locator(
  'xpath=ancestor::*[.//a[@href="/locations/ny/"]][1]'
);

const primaryCareLink = newYorkCard.getByRole('link', {
  name: 'Primary Care',
  exact: true
});

await expect(primaryCareLink).toBeVisible();

console.log('STEP 6: Primary Care service verified for New York');

    // STEP 7: Open Yearly Skin Exam signup

const bookAppointment = page.locator(
  'a[href*="member.asktia.com/signup"][href*="page=annual-skin-exam"]'
).first();

await expect(bookAppointment).toBeVisible({
  timeout: 20000
});

const signupUrl = await bookAppointment.getAttribute('href');

console.log('Signup URL:', signupUrl);

await bookAppointment.click();

await expect(page).toHaveURL(
  /member\.asktia\.com\/signup/,
  { timeout: 30000 }
);

console.log('STEP 7: Signup page opened');
console.log('Current URL:', page.url());
    // STEP 8: Handle human verification

const securityHeading = page.getByRole('heading', {
  name: /let's confirm you are human/i
});

if (await securityHeading.isVisible().catch(() => false)) {
  console.log('Human verification detected.');
  console.log('Please complete the security check manually.');

  await page.pause();
}

// STEP 9: Wait for signup form

const firstNameField = page.locator(
  'input[name*="first" i], input[placeholder*="first name" i]'
).first();

await expect(firstNameField).toBeVisible({
  timeout: 120000
});

await firstNameField.fill(dummyUser.firstName);

console.log('First name filled');

    // STEP 10: Verify signup data
    await expect(
      page.getByLabel(/first name/i)
    ).toHaveValue(dummyUser.firstName);

    await expect(
      page.getByLabel(/last name/i)
    ).toHaveValue(dummyUser.lastName);

    await expect(
      page.getByLabel(/email/i)
    ).toHaveValue(dummyUser.email);

    console.log('STEP 10: Signup details verified');

    // Save screenshot for evidence
    await page.screenshot({
      path: 'test-results/yearly-skin-exam-signup.png',
      fullPage: true
    });

    console.log('Screenshot saved successfully');

    // Stop before submitting signup or verifying OTP.
    console.log('TEST COMPLETED: Signup form populated with dummy data.');
  });

});
