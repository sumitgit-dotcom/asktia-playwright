const { test, expect } = require('@playwright/test');
test.describe('ASK TIA - Service Pages UI Suite', () => {

  test('SERVICE_001 - Verify Skin Care page content', async ({ page }) => {
    await page.goto('/services/skin-care/');

    await expect(page.locator('body')).toContainText(/skin care/i);
    await expect(
      page.getByRole('link', {
        name: 'Yearly Skin Exam',
        exact: true
      }).first()
    ).toBeVisible();
  });

  test('SERVICE_002 - Verify annual skin exam page content', async ({ page }) => {
    await page.goto('/services/annual-skin-exam/');

    await expect(
      page.getByRole('heading', {
        name: 'Where to get a Yearly Skin Exam?',
        exact: true
      })
    ).toBeVisible();
  });

  test('SERVICE_003 - Verify booking entry point', async ({ page }) => {
    await page.goto('/services/annual-skin-exam/');

    const bookingLink = page.locator(
      'a[href*="member.asktia.com/signup"][href*="page=annual-skin-exam"]'
    ).first();

    await expect(bookingLink).toBeVisible();

    const href = await bookingLink.getAttribute('href');

    expect(href).toContain('member.asktia.com/signup');
    expect(href).toContain('page=annual-skin-exam');
  });

  test('SERVICE_004 - Verify Primary Care page content', async ({ page }) => {
    await page.goto('/services/primary-care/');

    await expect(page.locator('body')).toContainText(/primary care/i);
  });


  test('SERVICE_005 - Verify service pages return successful responses', async ({ page }) => {
    const routes = [
      '/services/skin-care/',
      '/services/annual-skin-exam/',
      '/services/primary-care/'
    ];

    for (const route of routes) {
      const response = await page.goto(route);

      expect(
        response,
        `No document response received for ${route}`
      ).not.toBeNull();

      expect(
        response.status(),
        `Unexpected response status for ${route}`
      ).toBeLessThan(400);
    }
  });

});