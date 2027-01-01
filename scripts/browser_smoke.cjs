const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  try {
    const response = await page.goto('http://127.0.0.1:4173/', {
      waitUntil: 'networkidle',
      timeout: 30000
    });
    if (!response || !response.ok()) {
      throw new Error('Portfolio did not return a successful HTTP response');
    }

    if (!(await page.title()).includes('Tarhadi')) {
      throw new Error('Unexpected document title');
    }

    await page.locator('[data-lang="en"]').click();
    if (await page.locator('html').getAttribute('lang') !== 'en') {
      throw new Error('English language switch did not update the document language');
    }

    await page.locator('[data-lang="zh"]').click();
    if (await page.locator('html').getAttribute('lang') !== 'zh-CN') {
      throw new Error('Chinese language switch did not update the document language');
    }

    await page.locator('[data-lang="id"]').click();
    if (await page.locator('html').getAttribute('lang') !== 'id') {
      throw new Error('Indonesian language switch did not restore document language');
    }

    if (pageErrors.length) {
      throw new Error('Browser JavaScript errors: ' + pageErrors.join(' | '));
    }

    console.log('PASS: HTTP response, title, three language switches, and browser runtime');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exit(1);
});
