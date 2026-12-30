const { test, expect } = require('@playwright/test');

test.describe('ASK TIA - Previously Failed UI Tests', () => {
  test.describe.configure({ retries: 2 });

  test('FAILED_001 - Navigate from Skin Care to Yearly Skin Exam', async ({ page }) => {
    await page.goto('/services/skin-care/');

    const examLink = page.getByRole('link', {
      name: 'Yearly Skin Exam',
      exact: true
    }).first();

     await expect(examLink).toBeVisible({
      timeout: 20000
    });

    await examLink.scrollIntoViewIfNeeded();
    await examLink.click();

    await expect(page).toHaveURL(
      /\/services\/annual-skin-exam\/?$/,
      { timeout: 30000 }
    );


    await expect(
      page.getByRole('heading', {
        name: 'Yearly Skin Exam',
        exact: true
      })
    ).toBeVisible();
  });

  test('FAILED_002 - Verify New York location on Yearly Skin Exam page', async ({ page }) => {
    await page.goto('/services/annual-skin-exam/');

    await expect(
      page.getByRole('heading', {
        name: 'Where to get a Yearly Skin Exam?',
        exact: true
      })
    ).toBeVisible();

    await expect(
      page.getByRole('heading', {
        name: 'New York',
        exact: true
      })
    ).toBeVisible();
  });

  test('FAILED_003 - Verify Primary Care link in New York location card', async ({ page }) => {
    await page.goto('/services/annual-skin-exam/');

    const newYorkHeading = page.getByRole('heading', {
      name: 'New York',
      exact: true
    });

    await expect(newYorkHeading).toBeVisible();

    const newYorkCard = newYorkHeading.locator(
      'xpath=ancestor::*[.//a[@href="/locations/ny/"]][1]'
    );

    const primaryCareLink = newYorkCard.getByRole('link', {
      name: 'Primary Care',
      exact: true
    });

     await expect(primaryCareLink).toBeVisible();

    await expect(primaryCareLink).toHaveAttribute(
      'href',
      '/services/primary-care/'
    );

    console.log(
      'Primary Care href:',
      await primaryCareLink.getAttribute('href')
    );
  });

  test('FAILED_004 - Verify Primary Care page navigation', async ({ page }) => {
    await page.goto('/services/primary-care/');

    await expect(page).toHaveURL(
      /\/services\/primary-care\/?$/,
      { timeout: 30000 }
    );

    await expect(page.locator('body')).toContainText(/primary care/i);
  });

  test('FAILED_005 - Verify Yearly Skin Exam booking entry point', async ({ page }) => {
    await page.goto('/services/annual-skin-exam/');

    const bookingLink = page.locator(
      'a[href*="member.asktia.com/signup"][href*="page=annual-skin-exam"]'
    ).first();

    await expect(bookingLink).toBeVisible({
      timeout: 20000
    });

    const href = await bookingLink.getAttribute('href');

    expect(href).toContain('member.asktia.com/signup');
    expect(href).toContain('page=annual-skin-exam');
  });

});