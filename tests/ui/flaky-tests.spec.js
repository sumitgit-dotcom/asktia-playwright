const { test, expect } = require('@playwright/test');
test.describe('ASK TIA - Flaky UI Tests', () => {
  test.describe.configure({ retries: 2 });

   test('FLAKY_001 - Homepage loads consistently', async ({ page }) => {
    const response = await page.goto('/', {
      waitUntil: 'domcontentloaded'
    });

    expect(response.status()).toBeLessThan(400);

    await expect(page.locator('header').first()).toBeVisible();
    await expect(page.locator('body')).toBeVisible();
  });

   test('FLAKY_002 - Skin Care page loads consistently', async ({ page }) => {
    await page.goto('/services/skin-care/');

    await expect(page).toHaveURL(/\/services\/skin-care\/?$/);

    await expect(
      page.getByRole('link', {
        name: 'Yearly Skin Exam',
        exact: true
      }).first()
    ).toBeVisible({ timeout: 20000 });
  });

  test('FLAKY_003 - Yearly Skin Exam page loads consistently', async ({ page }) => {
    await page.goto('/services/annual-skin-exam/');

    await expect(
      page.getByRole('heading', {
        name: 'Yearly Skin Exam',
        exact: true
      })
    ).toBeVisible({ timeout: 20000 });
  });

  test('FLAKY_004 - Primary Care page loads consistently', async ({ page }) => {
    await page.goto('/services/primary-care/');

    await expect(page).toHaveURL(/\/services\/primary-care\/?$/);

    await expect(page.locator('body')).toContainText(/primary care/i);
  });

   test('FLAKY_005 - Visible homepage images load successfully', async ({ page }) => {
    await page.goto('/');

    const images = page.locator('img:visible');
    const count = await images.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const image = images.nth(i);

      await image.scrollIntoViewIfNeeded();

      await expect.poll(async () => {
        return image.evaluate(img =>
          img.complete && img.naturalWidth > 0
        );
      }, {
        timeout: 15000,
        message: `Image ${i + 1} did not load`
      }).toBeTruthy();
    }
  });

  test('FLAKY_006 - Homepage navigation links remain visible', async ({ page }) => {
    await page.goto('/');

    const skinCareLink = page.locator(
      'a[href="/services/skin-care/"]'
    ).first();

    await expect(skinCareLink).toBeVisible({
      timeout: 20000
    });
  });

});