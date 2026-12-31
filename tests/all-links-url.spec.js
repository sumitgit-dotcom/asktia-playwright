
const { test } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://asktia.com/';
const BASE_HOST = new URL(BASE_URL).hostname;

const OUTPUT_DIR = path.join(process.cwd(), 'reports', 'website-inventory');

function normalizeUrl(value, baseUrl) {
  try {
    const url = new URL(value, baseUrl);

    if (!['http:', 'https:'].includes(url.protocol)) return null;

    url.hash = '';
    return url.href;
  } catch {
    return null;
  }
}

function csvEscape(value) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
}

function saveCsv(fileName, rows, columns) {
  const content = [
    columns.join(','),
    ...rows.map(row =>
      columns.map(column => csvEscape(row[column])).join(',')
    )
  ].join('\n');

  fs.writeFileSync(
    path.join(OUTPUT_DIR, fileName),
    content,
    'utf8'
  );
}

test.describe('Ask Tia - Full Website Links and Images Inventory', () => {
  test.setTimeout(0);

  test('INVENTORY_001 - Count all website links and images', async ({
    page,
    request
  }) => {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });

    const visitedPages = new Set();
    const queuedPages = new Set();
    const pendingPages = [BASE_URL];

    const links = [];
    const images = [];
    const pageSummary = [];
    const sitemapUrls = new Set();

    // 1. Discover pages from sitemap.xml
    const sitemapLocations = [
      `${BASE_URL}sitemap.xml`,
      `${BASE_URL}sitemap_index.xml`
    ];

    for (const sitemapUrl of sitemapLocations) {
      try {
        const response = await request.get(sitemapUrl, {
          timeout: 20000,
          failOnStatusCode: false
        });

        if (!response.ok()) continue;

        const xml = await response.text();
        const matches = [...xml.matchAll(/<loc>\s*(.*?)\s*<\/loc>/gi)];

        for (const match of matches) {
          const url = normalizeUrl(
            match[1].replace(/&amp;/g, '&'),
            BASE_URL
          );

          if (url && new URL(url).hostname === BASE_HOST) {
            sitemapUrls.add(url);
          }
        }
      } catch (error) {
        console.log(`Sitemap unavailable: ${sitemapUrl}`);
      }
    }

    for (const url of sitemapUrls) {
      if (!queuedPages.has(url)) {
        pendingPages.push(url);
        queuedPages.add(url);
      }
    }

    console.log(`Sitemap pages discovered: ${sitemapUrls.size}`);

    // 2. Crawl every discovered internal page
    while (pendingPages.length > 0) {
      const currentUrl = pendingPages.shift();

      if (visitedPages.has(currentUrl)) continue;
      visitedPages.add(currentUrl);

      console.log(
        `Scanning page ${visitedPages.size}: ${currentUrl}`
      );

      try {
        const response = await page.goto(currentUrl, {
          waitUntil: 'domcontentloaded',
          timeout: 45000
        });

        if (!response || response.status() >= 400) {
          console.log(`Page could not be loaded: ${currentUrl}`);
          continue;
        }

        const pageData = await page.evaluate(() => {
          const linkData = [...document.querySelectorAll('a[href]')]
            .map(anchor => ({
              href: anchor.getAttribute('href'),
              text: (
                anchor.innerText ||
                anchor.getAttribute('aria-label') ||
                anchor.title ||
                ''
              ).trim().replace(/\s+/g, ' ')
            }));

          const imageData = [];

          // Image elements, including lazy-loaded image attributes
          document.querySelectorAll('img').forEach(img => {
            imageData.push({
              element: 'img',
              src: img.getAttribute('src') || '',
              currentSrc: img.currentSrc || '',
              dataSrc: img.getAttribute('data-src') || '',
              srcset: img.getAttribute('srcset') || '',
              alt: img.getAttribute('alt') || '',
              loaded: img.complete && img.naturalWidth > 0
            });
          });

          // Picture source elements
          document.querySelectorAll('picture source').forEach(source => {
            imageData.push({
              element: 'picture-source',
              src: source.getAttribute('src') || '',
              currentSrc: '',
              dataSrc: source.getAttribute('data-src') || '',
              srcset: source.getAttribute('srcset') || '',
              alt: '',
              loaded: ''
            });
          });

          return {
            title: document.title,
            links: linkData,
            images: imageData
          };
        });

        let pageLinkCount = 0;
        let pageImageCount = pageData.images.length;

        // 3. Collect all links
        for (const link of pageData.links) {
          const normalized = link.href
            ? normalizeUrl(link.href, currentUrl)
            : null;

          const external = normalized
            ? new URL(normalized).hostname !== BASE_HOST
            : false;

          links.push({
            sourcePage: currentUrl,
            linkText: link.text,
            originalHref: link.href,
            url: normalized || '',
            type: external ? 'External' : 'Internal',
            validUrl: Boolean(normalized)
          });

          pageLinkCount++;

          // Queue internal URLs for crawling
          if (
            normalized &&
            !external &&
            !visitedPages.has(normalized) &&
            !queuedPages.has(normalized)
          ) {
            pendingPages.push(normalized);
            queuedPages.add(normalized);
          }
        }

        // 4. Collect all image elements and image URLs
        for (const image of pageData.images) {
          const imageCandidates = [
            image.currentSrc,
            image.src,
            image.dataSrc
          ].filter(Boolean);

          const uniqueCandidates = [...new Set(imageCandidates)];

          const normalizedImages = uniqueCandidates.map(src =>
            normalizeUrl(src, currentUrl)
          ).filter(Boolean);

          images.push({
            pageUrl: currentUrl,
            element: image.element,
            imageUrls: normalizedImages.join(' | '),
            src: image.src,
            currentSrc: image.currentSrc,
            dataSrc: image.dataSrc,
            srcset: image.srcset,
            alt: image.alt,
            loaded: image.loaded
          });
        }

        pageSummary.push({
          pageUrl: currentUrl,
          title: pageData.title,
          links: pageLinkCount,
          images: pageImageCount,
          status: response.status()
        });

        console.log(
          `Links: ${pageLinkCount} | Images: ${pageImageCount}`
        );

      } catch (error) {
        console.log(`Crawl error: ${currentUrl} - ${error.message}`);

        pageSummary.push({
          pageUrl: currentUrl,
          title: '',
          links: 0,
          images: 0,
          status: 'Navigation failed'
        });
      }
    }

    // 5. Calculate totals
    const allLinkUrls = links
      .map(item => item.url)
      .filter(Boolean);

    const uniqueLinkUrls = [...new Set(allLinkUrls)];

    const allImageUrls = images.flatMap(item =>
      item.imageUrls
        ? item.imageUrls.split(' | ')
        : []
    );

    const uniqueImageUrls = [...new Set(allImageUrls)];

    const internalLinks = links.filter(
      item => item.validUrl && item.type === 'Internal'
    );

    const externalLinks = links.filter(
      item => item.validUrl && item.type === 'External'
    );

    const invalidLinks = links.filter(item => !item.validUrl);

    const missingAlt = images.filter(
      item => item.element === 'img' && !item.alt.trim()
    );

    const brokenImages = images.filter(
      item => item.element === 'img' && item.loaded === false
    );

    // 6. Export detailed CSV reports
    saveCsv(
      'all-links.csv',
      links,
      [
        'sourcePage',
        'linkText',
        'originalHref',
        'url',
        'type',
        'validUrl'
      ]
    );

    saveCsv(
      'all-images.csv',
      images,
      [
        'pageUrl',
        'element',
        'imageUrls',
        'src',
        'currentSrc',
        'dataSrc',
        'srcset',
        'alt',
        'loaded'
      ]
    );

    saveCsv(
      'page-summary.csv',
      pageSummary,
      [
        'pageUrl',
        'title',
        'links',
        'images',
        'status'
      ]
    );

    saveCsv(
      'unique-link-urls.csv',
      uniqueLinkUrls.map(url => ({ url })),
      ['url']
    );

    saveCsv(
      'unique-image-urls.csv',
      uniqueImageUrls.map(url => ({ url })),
      ['url']
    );

    // 7. Print final inventory
    console.log('\n========== ASK TIA WEBSITE INVENTORY ==========');
    console.log(`Pages discovered: ${visitedPages.size}`);
    console.log(`Total link elements: ${links.length}`);
    console.log(`Unique link URLs: ${uniqueLinkUrls.length}`);
    console.log(`Internal links: ${internalLinks.length}`);
    console.log(`External links: ${externalLinks.length}`);
    console.log(`Invalid/empty links: ${invalidLinks.length}`);
    console.log(`Total image elements: ${images.length}`);
    console.log(`Unique image URLs: ${uniqueImageUrls.length}`);
    console.log(`Images missing alt: ${missingAlt.length}`);
    console.log(`Images not loaded: ${brokenImages.length}`);

    console.log('\n========== PAGE-WISE INVENTORY ==========');

    for (const item of pageSummary) {
      console.log(
        `${item.pageUrl} | Links: ${item.links} | Images: ${item.images}`
      );
    }

    console.log(`\nCSV reports saved in: ${OUTPUT_DIR}`);
  });
});
