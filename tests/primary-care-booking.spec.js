const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://asktia.com/';

const TEST_DATA = {
  firstName: 'QA',
  lastName: 'Automation',
  email: 'qa.automation@example.com',
  phone: '+15555550100'
};

test.describe('Ask Tia - Primary Care Appointment Booking', () => {

  test('TC_BOOKING_001 - Primary Care signup journey', async ({ page }) => {

    // STEP 1: Open homepage
    await page.goto(BASE_URL, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await expect(page.locator('body')).toBeVisible();

    console.log('STEP 1: Homepage opened successfully');

    // STEP 2: Navigate to Primary Care
    const primaryCareLink = page.getByRole('link', {
      name: /^primary care$/i
    }).first();

    await primaryCareLink.scrollIntoViewIfNeeded();
    await primaryCareLink.click();

    await expect(page).toHaveURL(/primary-care/i);

    console.log('STEP 2: Primary Care page opened');

    // STEP 3: Browse appointments
    const browseAppointments = page.getByRole('link', {
      name: /browse appointments/i
    }).first();

    await expect(browseAppointments).toBeVisible();
    await browseAppointments.click();

    await expect(page).toHaveURL(/#appointments/);

    console.log('STEP 3: Appointment section opened');

    // STEP 4: Select Cold & Flu Symptoms
const coldFluLink = page.getByRole('link', {
  name: /cold\s*&\s*flu symptoms/i
});

await expect(coldFluLink).toBeVisible();
await coldFluLink.click();

// Verify navigation to the correct service page
await page.waitForURL(
  /asktia\.com\/help-with\/cold-flu-cough-symptoms\//,
  { timeout: 30000 }
);

console.log('STEP 4: Cold & Flu Symptoms page opened');
console.log('Current URL:', page.url());

    // STEP 5: Click Book a visit
const bookVisitButton = page.getByRole('link', {
  name: /book a visit/i
}).first();

await expect(bookVisitButton).toBeVisible();
await bookVisitButton.click();

await page.waitForURL(/member\.asktia\.com\/signup/, {
  timeout: 60000
});

console.log('STEP 5: Signup page opened');
console.log('Signup URL:', page.url());

    // STEP 6: Wait for signup page
    await expect(page.locator('body')).toBeVisible();

    await page.waitForLoadState('domcontentloaded');

    const pageText = await page.locator('body').innerText();

    console.log('Signup page content:');
    console.log(pageText.substring(0, 2000));

    // STEP 7: Check for human verification
    const verificationHeading = page.getByRole('heading', {
      name: /let's confirm you are human/i
    });

    if (await verificationHeading.isVisible().catch(() => false)) {
      console.log(
        'Human verification is displayed. ' +
        'Signup automation requires an approved test environment.'
      );

      return;
    }

    // STEP 8: Check signup fields
    const firstNameField = page.getByLabel(/first name/i);
    const lastNameField = page.getByLabel(/last name/i);
    const emailField = page.getByLabel(/email/i);
    const phoneField = page.getByLabel(/phone|mobile/i);

    await expect(firstNameField).toBeVisible({
      timeout: 20000
    });

    await expect(lastNameField).toBeVisible();
    await expect(emailField).toBeVisible();
    await expect(phoneField).toBeVisible();

    // STEP 9: Enter dummy signup details
    await firstNameField.fill(TEST_DATA.firstName);
    await lastNameField.fill(TEST_DATA.lastName);
    await emailField.fill(TEST_DATA.email);
    await phoneField.fill(TEST_DATA.phone);

    console.log('STEP 6: Dummy signup details entered');

    // STEP 10: Verify Continue button
    const continueButton = page.getByRole('button', {
      name: /^continue$/i
    });

    await expect(continueButton).toBeVisible();
    await expect(continueButton).toBeEnabled();

    console.log('STEP 7: Continue button is enabled');

    // STEP 11: Continue signup
    await continueButton.click();

    await page.waitForLoadState('domcontentloaded');

    console.log('STEP 8: Continue clicked');

    console.log('Final URL:', page.url());

    await expect(page.locator('body')).toBeVisible();

    console.log('Primary Care signup journey completed to the next step.');

  });

});