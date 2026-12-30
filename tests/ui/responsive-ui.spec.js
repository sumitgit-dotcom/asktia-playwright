
const { test, expect } = require('@playwright/test');

const viewports = [
  { name: 'Desktop', width: 1440, height: 900 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Mobile', width: 390, height: 844 }
];

for (const viewport of viewports) {
  test.describe(`ASK TIA - ${viewport.name} UI Tests`, () => {

    test.use({
      viewport: {
        width: viewport.width,
        height: viewport.height
      }
    });

    test('RESP_001 - Verify homepage displays correctly', async ({ page }) => {
      await page.goto('/');

      await expect(page.locator('body')).toBeVisible();
      await expect(page.locator('header').first()).toBeVisible();
    });

    test('RESP_002 - Verify no horizontal page overflow', async ({ page }) => {
      await page.goto('/');

      const dimensions = await page.evaluate(() => ({
        viewportWidth: document.documentElement.clientWidth,
        pageWidth: document.documentElement.scrollWidth
      }));

      console.log(`${viewport.name} dimensions:`, dimensions);

      expect(
        dimensions.pageWidth,
        `Horizontal overflow detected on ${viewport.name}`
      ).toBeLessThanOrEqual(dimensions.viewportWidth + 2);
    });

    test('RESP_003 - Verify service page displays correctly', async ({ page }) => {
      await page.goto('/services/skin-care/');

      await expect(page.locator('body')).toBeVisible();
      await expect(
        page.getByRole('link', {
          name: 'Yearly Skin Exam',
          exact: true
        }).first()
      ).toBeVisible();
    });

  });
}
