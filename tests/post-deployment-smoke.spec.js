const { test, expect } = require('@playwright/test');
const BASE_URL = 'https://asktia.com/';
const LOGIN_URL = 'https://member.asktia.com/';
const SIGNUP_URL = 'https://asktia.com/join/join-tia';

test.describe('Ask Tia - Post Deployment Health Check', () => {

  test('PD_001 - Verify homepage availability', async ({ request }) => {
    const response = await request.get(BASE_URL);

    expect(response.status()).toBe(200);

    console.log('Homepage HTTP Status:', response.status());
  });

  test('PD_002 - Verify homepage loads successfully', async ({ page }) => {
    await page.goto(BASE_URL, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await expect(page.locator('body')).toBeVisible();

    console.log('Homepage loaded:', page.url());
  });

  test('PD_003 - Verify homepage title', async ({ page }) => {
    await page.goto(BASE_URL, {
      waitUntil: 'domcontentloaded'
    });

     const title = await page.title();

    expect(title.trim().length).toBeGreaterThan(0);

    console.log('Homepage title:', title);
  });

   test('PD_004 - Verify homepage main content', async ({ page }) => {
    await page.goto(BASE_URL, {
      waitUntil: 'domcontentloaded'
    });

     await expect(page.locator('body')).toBeVisible();

    const content = await page.locator('body').innerText();

    expect(content.trim().length).toBeGreaterThan(0);
  });

   test('PD_005 - Verify main navigation', async ({ page }) => {
    await page.goto(BASE_URL, {
      waitUntil: 'domcontentloaded'
    });

     const navigation = page.locator('header nav, nav').first();

    await expect(navigation).toBeVisible();
  });


  test('PD_006 - Diagnose homepage internal links', async ({ page }) => {
  await page.goto(BASE_URL, {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.waitForTimeout(5000);

  // Capture homepage details
  console.log('Current URL:', page.url());
  console.log('Page title:', await page.title());

  // Capture visible page content
  const bodyText = await page.locator('body').innerText();
  console.log('Page content:', bodyText.substring(0, 1500));

  // Count all anchor elements
  const linkCount = await page.locator('a').count();
  console.log('Total anchor elements:', linkCount);

  // Capture all available links
  const links = await page.locator('a').evaluateAll(elements =>
    elements.map(link => ({
      text: link.innerText.trim(),
      href: link.getAttribute('href')
    }))
  );

  console.log('All available links:', JSON.stringify(links, null, 2));

  // Count buttons
  console.log(
    'Total buttons:',
    await page.locator('button').count()
  );
});

   test('PD_007 - Verify login page availability', async ({ page }) => {
    await page.goto(LOGIN_URL, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

     await expect(
      page.getByRole('heading', {
        name: /log in via mobile number/i
      })
    ).toBeVisible();

    console.log('Login page is available.');
  });

   test('PD_008 - Verify signup page availability', async ({ page }) => {
    await page.goto(SIGNUP_URL, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

     await expect(page.locator('body')).toBeVisible();

    console.log('Signup page URL:', page.url());
  });


   test('PD_009 - Check JavaScript errors', async ({ page }) => {
    const errors = [];

    page.on('pageerror', error => {
      errors.push(error.message);
    });

      await page.goto(BASE_URL, {
      waitUntil: 'domcontentloaded'
    });

    await page.waitForTimeout(2000);

    console.log('JavaScript errors:', errors);

    expect(errors).toEqual([]);
  });

  test('PD_010 - Check failed first-party resources', async ({ page }) => {

  const failedResources = [];

  page.on('requestfailed', request => {

    const url = new URL(request.url());

    if (url.origin !== new URL(BASE_URL).origin) {
      return;
    }

    const failureReason = request.failure()?.errorText || 'Unknown';

    // Ignore requests cancelled by browser navigation.
    if (failureReason.includes('ERR_ABORTED')) {
      return;
    }

    failedResources.push({
      url: request.url(),
      reason: failureReason
    });
  });

  await page.goto(BASE_URL, {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.waitForLoadState('networkidle', {
    timeout: 15000
  }).catch(() => {});

  console.log('Failed first-party resources:', failedResources);

  expect(failedResources).toEqual([]);
});
  test('PD_011 - Verify mobile responsiveness', async ({ page }) => {
    await page.setViewportSize({
      width: 390,
      height: 844
    });

    await page.goto(BASE_URL, {
      waitUntil: 'domcontentloaded'
    });

    const dimensions = await page.evaluate(() => ({
      screenWidth: document.documentElement.clientWidth,
      pageWidth: document.documentElement.scrollWidth
    }));

    console.log('Mobile dimensions:', dimensions);

    expect(dimensions.pageWidth).toBeLessThanOrEqual(
      dimensions.screenWidth
    );
  });

  test('PD_012 - Check for server errors', async ({ page }) => {
    const serverErrors = [];

    page.on('response', response => {
      if (response.status() >= 500) {
        serverErrors.push({
          url: response.url(),
          status: response.status()
        });
      }
    });

     await page.goto(BASE_URL, {
      waitUntil: 'domcontentloaded'
    });

    console.log('Server errors:', serverErrors);

    expect(serverErrors).toEqual([]);
  });

});