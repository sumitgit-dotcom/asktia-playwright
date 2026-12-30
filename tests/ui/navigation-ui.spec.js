const { test, expect } = require('@playwright/test');

test.describe('ASK TIA - Navigation UI Suite', () => {

  test('NAV_001 - Navigate from homepage to Skin Care', async ({ page }) => {
    await page.goto('/');

     const skinCareLink = page.locator(
      'a[href="/services/skin-care/"]'
    ).first();
     await expect(skinCareLink).toBeVisible();
    await skinCareLink.click();

    await expect(page).toHaveURL(/\/services\/skin-care\/?$/);
  });

   test('NAV_002 - Navigate to Yearly Skin Exam', async ({ page }) => {
    await page.goto('/services/skin-care/');

    const examLink = page.getByRole('link', {
      name: 'Yearly Skin Exam',
      exact: true
    });

    await expect(examLink.first()).toBeVisible();
    await examLink.first().click();

    await expect(page).toHaveURL(/\/services\/annual-skin-exam\/?$/);
  });

  test('NAV_003 - Verify Primary Care navigation link', async ({ page }) => {
    await page.goto('/services/annual-skin-exam/');

    const primaryCareLink = page.locator(
      'a[href="/services/primary-care/"]'
    ).first();

    await expect(primaryCareLink).toBeVisible();
    await expect(primaryCareLink).toHaveAttribute(
      'href',
      '/services/primary-care/'
    );
  });

   test('NAV_004 - Verify New York location section', async ({ page }) => {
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

  test('NAV_005 - Verify Primary Care page opens', async ({ page }) => {
    await page.goto('/services/primary-care/');

    await expect(page).toHaveURL(/\/services\/primary-care\/?$/);
    await expect(page.locator('body')).toContainText(/primary care/i);
  });

  test('NAV_006 - Verify internal links have valid href attributes', async ({ page }) => {
    await page.goto('/');

    const links = page.locator('a[href^="/"]');
    const count = await links.count();
     expect(count).toBeGreaterThan(0);
     for (let i = 0; i < count; i++) {
      const href = await links.nth(i).getAttribute('href');

      expect(
        href,
        `Internal link ${i + 1} has an empty href`
      ).toBeTruthy();
    }
  });

});