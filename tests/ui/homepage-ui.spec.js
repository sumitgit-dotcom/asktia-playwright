const { test, expect } = require('@playwright/test');

test.describe('ASK TIA - Homepage UI Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });
   test('UI_001 - Verify homepage loads successfully', async ({ page }) => {
    await expect(page).toHaveURL(/asktia\.com/);
    await expect(page.locator('body')).toBeVisible();
  });

  test('UI_002 - Verify homepage has a page title', async ({ page }) => {
    await expect(page).toHaveTitle(/\S+/);
  });

  test('UI_003 - Verify header is displayed', async ({ page }) => {
    await expect(page.locator('header').first()).toBeVisible();
  });

   test('UI_004 - Verify main page content is displayed', async ({ page }) => {
    await expect(page.locator('main').first()).toBeVisible();
  });


  test('UI_005 - Verify footer is displayed', async ({ page }) => {
    const footer = page.locator('footer').first();

     await footer.scrollIntoViewIfNeeded();
    await expect(footer).toBeVisible();
  });

  test('UI_006 - Verify homepage contains clickable links', async ({ page }) => {
    const links = page.locator('a[href]');
    const count = await links.count();

     expect(count).toBeGreaterThan(0);

    console.log(`Homepage clickable links found: ${count}`);
  });

  test('UI_007 - Verify homepage images load correctly', async ({ page }) => {
    const images = page.locator('img:visible');
    const count = await images.count();

     for (let i = 0; i < count; i++) {
      const image = images.nth(i);

      await image.scrollIntoViewIfNeeded();

      const loaded = await image.evaluate(img =>
        img.complete && img.naturalWidth > 0
      );

       expect(loaded, `Image ${i + 1} failed to load`).toBeTruthy();
    }
  });
  test('UI_008 - Verify no uncaught JavaScript errors', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', error => {
      pageErrors.push(error.message);
    });

     await page.reload();
    await page.waitForLoadState('domcontentloaded');

    expect(pageErrors).toEqual([]);
  });

});