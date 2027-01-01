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


    // Mobile navigation must open and close predictably.
    const menuButton = page.locator('#menuBtn');
    const navLinks = page.locator('#navlinks');
    await menuButton.click();
    if (await menuButton.getAttribute('aria-expanded') !== 'true' || !(await navLinks.evaluate(el => el.classList.contains('open')))) {
      throw new Error('Mobile navigation did not open');
    }
    await navLinks.locator('a[href^="#"]').first().click();
    if (await menuButton.getAttribute('aria-expanded') !== 'false' || await navLinks.evaluate(el => el.classList.contains('open'))) {
      throw new Error('Mobile navigation did not close after selecting a link');
    }

    // Contact dialogs must open, close with Escape, and restore focus.
    const emailCard = page.locator('#contacts a[data-brand="email"]');
    await emailCard.click();
    const emailDialog = page.locator('#emailbox');
    if (await emailDialog.isHidden()) throw new Error('Email dialog did not open');
    // Dialog focus must remain inside the modal in both tab directions.
    const dialogFocusables = emailDialog.locator('button:not([hidden]), a[href], input, [tabindex]:not([tabindex="-1"])');
    const focusableCount = await dialogFocusables.count();
    if (focusableCount < 2) throw new Error('Email dialog has too few keyboard-focusable controls');
    if (await emailDialog.getAttribute('role') !== 'dialog' || await emailDialog.getAttribute('aria-modal') !== 'true') {
      throw new Error('Email dialog is missing modal dialog semantics');
    }
    await page.keyboard.press('Shift+Tab');
    if (!(await dialogFocusables.nth(focusableCount - 1).evaluate(el => el === document.activeElement))) {
      throw new Error('Shift+Tab did not wrap focus to the last dialog control');
    }
    await page.keyboard.press('Tab');
    if (!(await dialogFocusables.first().evaluate(el => el === document.activeElement))) {
      throw new Error('Tab did not wrap focus to the first dialog control');
    }
    await page.keyboard.press('Escape');
    if (!(await emailDialog.isHidden())) throw new Error('Email dialog did not close with Escape');
    if (!(await emailCard.evaluate(el => el === document.activeElement))) {
      throw new Error('Focus was not restored to the email contact trigger');
    }

    const wechatCard = page.locator('#contacts a[data-brand="wechat"]');
    await wechatCard.click();
    const wechatDialog = page.locator('#wechat');
    if (await wechatDialog.isHidden()) throw new Error('WeChat dialog did not open');
    await wechatDialog.locator('[data-close]').click();
    if (!(await wechatDialog.isHidden())) throw new Error('WeChat dialog did not close from its close button');

    // The page should not introduce horizontal overflow at the mobile viewport.
    const mobileWidth = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    if (mobileWidth.content > mobileWidth.viewport + 1) {
      throw new Error('Horizontal overflow at mobile viewport: ' + JSON.stringify(mobileWidth));
    }

    // Recheck a desktop viewport for unexpected horizontal overflow.
    await page.setViewportSize({ width: 1440, height: 900 });
    const desktopWidth = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    if (desktopWidth.content > desktopWidth.viewport + 1) {
      throw new Error('Horizontal overflow at desktop viewport: ' + JSON.stringify(desktopWidth));
    }


    // Run axe-core against the rendered page; fail on serious/critical WCAG violations.
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const accessibility = await page.evaluate(async () => {
      const result = await axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }
      });
      return result.violations.map(v => ({
        id: v.id,
        impact: v.impact,
        description: v.description,
        help: v.help,
        nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary }))
      }));
    });
    const blockingAccessibility = accessibility.filter(v => v.impact === 'critical' || v.impact === 'serious');
    if (blockingAccessibility.length) {
      throw new Error('Serious/critical accessibility violations: ' + JSON.stringify(blockingAccessibility));
    }
    if (accessibility.length) {
      console.warn('Non-blocking accessibility findings: ' + JSON.stringify(accessibility));
    }

    if (pageErrors.length) {
      throw new Error('Browser JavaScript errors: ' + pageErrors.join(' | '));
    }

    console.log('PASS: HTTP/title, language switching, mobile navigation, contact dialogs, responsive overflow, WCAG axe scan, and browser runtime');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exit(1);
});
