const { chromium, firefox, webkit } = require('playwright');
const browserType = { chromium, firefox, webkit }[process.env.PW_BROWSER || 'chromium'];
if (!browserType) throw new Error('Unsupported PW_BROWSER value');

(async () => {
  const browser = await browserType.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const pageErrors = [];
  const failedRequests = [];
  const badResponses = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('requestfailed', request => failedRequests.push(request.url() + ' (' + request.failure()?.errorText + ')'));
  page.on('response', response => { if (response.status() >= 400) badResponses.push(response.status() + ' ' + response.url()); });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
    window.__cspViolations = [];
    document.addEventListener('securitypolicyviolation', event => window.__cspViolations.push(event.violatedDirective));
    document.execCommand = command => {
      if (command === 'copy') {
        window.__copyCalls = (window.__copyCalls || 0) + 1;
        return window.__copyShouldSucceed !== false;
      }
      return false;
    };
  });

  try {
    const response = await page.goto('http://127.0.0.1:4173/portofolio/', {
      waitUntil: 'networkidle',
      timeout: 30000
    });
    if (!response || !response.ok()) {
      throw new Error('Portfolio did not return a successful HTTP response');
    }

    if (!(await page.title()).includes('Tarhadi')) {
      throw new Error('Unexpected document title');
    }

    // Simulate the real GitHub Pages project subpath and verify external assets execute/load.
    const assetState = await page.evaluate(() => {
      const css = document.querySelector('link[rel="stylesheet"][href="styles/main.css"]');
      const js = Array.from(document.scripts).find(script => script.getAttribute('src') === 'scripts/main.js');
      let cssRuleCount = 0;
      try { cssRuleCount = css && css.sheet ? css.sheet.cssRules.length : 0; } catch (error) {}
      return {
        cssHref: css && css.href,
        cssLoaded: !!(css && css.sheet && cssRuleCount > 0),
        cssRuleCount,
        bodyBackground: getComputedStyle(document.body).backgroundColor,
        jsSrc: js && js.src,
        translatedHero: document.querySelector('[data-i18n="hero_greet"]')?.textContent.trim() || ''
      };
    });
    if (!assetState.cssLoaded || assetState.bodyBackground === 'rgba(0, 0, 0, 0)') {
      throw new Error('External CSS did not load under /portofolio/: ' + JSON.stringify(assetState));
    }
    if (!assetState.jsSrc || !assetState.translatedHero) {
      throw new Error('External JavaScript did not initialize page content under /portofolio/: ' + JSON.stringify(assetState));
    }

    // Scroll reveal must remain hidden before intersection and become visible after it.
    const finalReveal = page.locator('.reveal').last();
    const initialRevealOpacity = await finalReveal.evaluate(el => getComputedStyle(el).opacity);
    if (initialRevealOpacity !== '0') {
      throw new Error('Scroll reveal element is visible before entering the viewport: ' + initialRevealOpacity);
    }
    await finalReveal.scrollIntoViewIfNeeded();
    await page.waitForFunction(el => el.classList.contains('in') && getComputedStyle(el).opacity === '1', await finalReveal.elementHandle(), { timeout: 5000 });
    await page.evaluate(() => window.scrollTo(0, 0));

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

    // The selected language should survive a full page reload.
    if (await page.evaluate(() => localStorage.getItem('lang')) !== 'id') {
      throw new Error('Selected language was not saved to localStorage');
    }
    await page.reload({ waitUntil: 'networkidle' });
    if (await page.locator('html').getAttribute('lang') !== 'id') {
      throw new Error('Selected language was not restored after page reload');
    }

    // Reduced-motion preference should disable the animated role typewriter.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload({ waitUntil: 'networkidle' });
    const reducedMotionRole = page.locator('#role');
    const roleAtLoad = (await reducedMotionRole.textContent())?.trim() || '';
    if (!roleAtLoad) {
      throw new Error('Reduced-motion mode did not render a role label');
    }
    await page.waitForTimeout(400);
    const roleAfterWait = (await reducedMotionRole.textContent())?.trim() || '';
    if (roleAfterWait !== roleAtLoad) {
      throw new Error('Role typewriter continued animating with reduced motion enabled');
    }
    await page.emulateMedia({ reducedMotion: 'no-preference' });


    // The CV lives on LinkedIn: exactly one visible link there, labelled as the CV.
    const linkedInLinks = await page.locator('a[href^="https://www.linkedin.com/"]:visible').allTextContents();
    if (linkedInLinks.length !== 1 || !linkedInLinks[0].includes('CV')) {
      throw new Error('Expected one visible LinkedIn CV link: ' + JSON.stringify(linkedInLinks));
    }

    // Contact icons must be real SVG elements; in any other namespace they are empty boxes.
    const iconNamespaces = await page.locator('#contacts .cbadge svg').evaluateAll(icons => icons.map(icon => icon.namespaceURI));
    if (iconNamespaces.length < 5 || iconNamespaces.some(ns => ns !== 'http://www.w3.org/2000/svg')) {
      throw new Error('Contact icons are not drawn: ' + JSON.stringify(iconNamespaces));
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

    // Menu links must land just below the sticky header, not a header-height further down.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await menuButton.click();
    await navLinks.locator('a[href="#proses"]').click();
    await page.waitForFunction(() => {
      const top = document.getElementById('proses').getBoundingClientRect().top;
      return top >= 0 && top <= 80;
    }, null, { timeout: 5000 });

    // Contact dialogs must open, close with Escape, and restore focus.
    const emailCard = page.locator('#contacts a[data-brand="email"]');
    await page.evaluate(() => { document.body.style.overflow = 'clip'; });
    await emailCard.click();
    if (await page.evaluate(() => document.body.style.overflow) !== 'hidden') {
      throw new Error('Opening the email dialog did not lock body scrolling');
    }
    const emailDialog = page.locator('#emailbox');
    if (await emailDialog.isHidden()) throw new Error('Email dialog did not open');
    // Dialog focus must remain inside the modal in both tab directions.
    const dialogFocusables = emailDialog.locator('button:not([hidden]), a[href], input, [tabindex]:not([tabindex="-1"])');
    const focusableCount = await dialogFocusables.count();
    if (focusableCount < 2) throw new Error('Email dialog has too few keyboard-focusable controls');
    if (await emailDialog.getAttribute('role') !== 'dialog' || await emailDialog.getAttribute('aria-modal') !== 'true') {
      throw new Error('Email dialog is missing modal dialog semantics');
    }
    // Exercise the legacy copy fallback with the modern Clipboard API unavailable.
    await page.locator('#emCopy').click();
    const clipboardFallback = await page.evaluate(() => ({
      calls: window.__copyCalls || 0,
      temporaryTextareas: Array.from(document.querySelectorAll('textarea')).filter(el => el.style.position === 'fixed' && el.style.left === '-9999px').length
    }));
    if (clipboardFallback.calls !== 1 || clipboardFallback.temporaryTextareas !== 0) {
      throw new Error('Clipboard fallback failed or left its temporary textarea in the DOM: ' + JSON.stringify(clipboardFallback));
    }
    if (!(await page.locator('#emCopy').innerText()).includes('Tersalin')) {
      throw new Error('Clipboard fallback did not report successful copy to the user');
    }
    await page.evaluate(() => { window.__copyShouldSucceed = false; });
    await page.locator('#emCopy').click();
    await page.waitForFunction(() => document.querySelector('#emCopy')?.textContent === 'Gagal menyalin');
    await dialogFocusables.first().focus();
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
    if (await page.evaluate(() => document.body.style.overflow) !== 'clip') {
      throw new Error('Closing the email dialog did not restore the previous body overflow style');
    }
    await page.evaluate(() => { document.body.style.overflow = ''; });
    if (!(await emailCard.evaluate(el => el === document.activeElement))) {
      throw new Error('Focus was not restored to the email contact trigger');
    }

    const wechatCard = page.locator('#contacts a[data-brand="wechat"]');
    await wechatCard.click();
    const wechatDialog = page.locator('#wechat');
    if (await wechatDialog.isHidden()) throw new Error('WeChat dialog did not open');
    const qrState = await wechatDialog.locator('img[alt]').evaluate(img => ({
      alt: img.alt,
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight
    }));
    if (!qrState.complete || qrState.naturalWidth !== 480 || qrState.naturalHeight !== 480 || !qrState.alt) {
      throw new Error('WeChat QR image did not load and decode correctly: ' + JSON.stringify(qrState));
    }
    if (await wechatDialog.getAttribute('role') !== 'dialog' || await wechatDialog.getAttribute('aria-modal') !== 'true') {
      throw new Error('WeChat dialog is missing modal dialog semantics');
    }
    const wechatTitleId = await wechatDialog.getAttribute('aria-labelledby');
    if (!wechatTitleId || !(await page.locator('#' + wechatTitleId).isVisible())) {
      throw new Error('WeChat dialog is missing a visible accessible title');
    }
    const wechatClose = wechatDialog.locator('[data-close]');
    const closeLabel = (await wechatClose.getAttribute('aria-label')) || (await wechatClose.innerText());
    if (!closeLabel || !closeLabel.trim()) throw new Error('WeChat close control has no accessible name');

    // Optional WeChat ID controls may be hidden by their parent. They must not
    // become the last focus target or let keyboard focus escape the dialog.
    await page.locator('#wcIdRow').evaluate(el => { el.hidden = true; });
    await page.keyboard.press('Tab');
    if (!(await wechatClose.evaluate(el => el === document.activeElement))) {
      throw new Error('Tab escaped the WeChat dialog when its optional ID row was hidden');
    }
    await page.keyboard.press('Shift+Tab');
    if (!(await wechatClose.evaluate(el => el === document.activeElement))) {
      throw new Error('Shift+Tab escaped the WeChat dialog when its optional ID row was hidden');
    }
    await page.locator('#wcIdRow').evaluate(el => { el.hidden = false; });

    const wechatFocusables = wechatDialog.locator('button:not([hidden]), a[href], input, [tabindex]:not([tabindex="-1"])');
    const wechatFocusableCount = await wechatFocusables.count();
    if (wechatFocusableCount < 1) throw new Error('WeChat dialog has no keyboard-focusable controls');
    await page.keyboard.press('Shift+Tab');
    if (!(await wechatFocusables.nth(wechatFocusableCount - 1).evaluate(el => el === document.activeElement))) {
      throw new Error('WeChat Shift+Tab did not wrap focus to the last dialog control');
    }
    await page.keyboard.press('Tab');
    if (!(await wechatFocusables.first().evaluate(el => el === document.activeElement))) {
      throw new Error('WeChat Tab did not wrap focus to the first dialog control');
    }
    await wechatClose.click();
    if (!(await wechatDialog.isHidden())) throw new Error('WeChat dialog did not close from its close button');
    if (!(await wechatCard.evaluate(el => el === document.activeElement))) {
      throw new Error('Focus was not restored to the WeChat contact trigger');
    }

    // Check common narrow, tablet, and desktop widths for horizontal overflow.
    for (const width of [320, 360, 375, 390, 414, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth
      }));
      if (dimensions.content > dimensions.viewport + 1) {
        throw new Error('Horizontal overflow at ' + width + 'px viewport: ' + JSON.stringify(dimensions));
      }
    }


    const cspViolations = await page.evaluate(() => window.__cspViolations);
    if (cspViolations.length) {
      throw new Error('Content Security Policy violations: ' + cspViolations.join(', '));
    }

    // Reveal all off-screen content before the accessibility scan. Hidden reveal
    // elements are intentionally opacity: 0 until observed; scanning them mid-state
    // produces misleading contrast failures for text that is not currently rendered.
    await page.locator('.reveal').evaluateAll(elements => elements.forEach(el => el.classList.add('in')));
    await page.waitForTimeout(900);

    // Load axe once, then scan each emulated color scheme independently.
    await page.addScriptTag({ url: '/portofolio/test-assets/axe.min.js' });

    // Verify both adaptive palettes explicitly instead of relying on the runner's OS default.
    const accessibility = [];
    for (const colorScheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme });
      // A theme change starts CSS transitions; scanning mid-way reports false contrast failures.
      await page.waitForTimeout(100);
      await page.evaluate(() => Promise.allSettled(document.getAnimations()
        .filter(animation => animation instanceof CSSTransition)
        .map(animation => animation.finished)));
      const themeState = await page.evaluate(() => ({
        colorScheme: getComputedStyle(document.documentElement).colorScheme,
        background: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim().toLowerCase(),
        accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().toLowerCase()
      }));
      const expectedTheme = colorScheme === 'light'
        ? { background: '#f5f9fc', accent: '#08796f' }
        : { background: '#0b1724', accent: '#2dd4bf' };
      if (themeState.colorScheme !== colorScheme ||
          themeState.background !== expectedTheme.background ||
          themeState.accent !== expectedTheme.accent) {
        throw new Error('Adaptive ' + colorScheme + ' theme did not apply expected tokens: ' + JSON.stringify(themeState));
      }

      const violations = await page.evaluate(async () => {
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
      accessibility.push(...violations.map(v => ({ colorScheme, ...v })));
    }
    const blockingAccessibility = accessibility.filter(v => v.impact === 'critical' || v.impact === 'serious');
    if (blockingAccessibility.length) {
      throw new Error('Serious/critical accessibility violations across light/dark themes: ' + JSON.stringify(blockingAccessibility));
    }
    if (accessibility.length) {
      console.warn('Non-blocking accessibility findings across light/dark themes: ' + JSON.stringify(accessibility));
    }

    // The portfolio must remain useful when JavaScript is unavailable.
    const noJsContext = await browser.newContext({ javaScriptEnabled: false });
    const noJsPage = await noJsContext.newPage();
    const noJsResponse = await noJsPage.goto('http://127.0.0.1:4173/portofolio/', { waitUntil: 'networkidle' });
    if (!noJsResponse || !noJsResponse.ok()) throw new Error('No-JavaScript fallback did not return a successful response');
    const fallback = noJsPage.locator('.noscript-fallback');
    if (!(await fallback.isVisible()) || !(await fallback.innerText()).includes('Manufacturing Process Operator')) {
      throw new Error('No-JavaScript fallback is missing its readable professional summary');
    }
    await noJsContext.close();

    if (pageErrors.length) {
      throw new Error('Browser JavaScript errors: ' + pageErrors.join(' | '));
    }
    if (failedRequests.length || badResponses.length) {
      throw new Error('Failed asset requests: ' + JSON.stringify({ failedRequests, badResponses }));
    }

    console.log('PASS (' + (process.env.PW_BROWSER || 'chromium') + '): GitHub Pages subpath assets, scroll reveal, language switching, CV link, contact icons, clipboard success/failure feedback, WeChat QR image decode, navigation, dialogs, 8 responsive widths, WCAG axe scan, and browser runtime');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exit(1);
});
