// Rosie site check: desktop + phone screenshots, links, images, menu, photo viewer.
// Run: SITE_URL=http://127.0.0.1:8765/ PW_ARTIFACT_DIR=screenshots node <playwright-skill>/run.js tests/playwright-check.js
const path = require('node:path');
const { chromium } = require('playwright');
const URL0 = process.env.SITE_URL || 'http://127.0.0.1:8765/';
const OUT = process.env.PW_ARTIFACT_DIR || 'screenshots';
const views = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const problems = [];
  for (const [v, vp] of Object.entries(views)) {
    const ctx = await browser.newContext({ viewport: vp, isMobile: v === 'mobile', hasTouch: v === 'mobile' });
    const page = await ctx.newPage();
    page.on('pageerror', e => problems.push(`${v} JS error: ${e.message}`));
    await page.goto(URL0, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (const i of document.images) { i.loading = 'eager'; if (!i.complete) await new Promise(r => { i.onload = i.onerror = r; }); } });
    await page.waitForTimeout(2500);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 1) problems.push(`${v}: sideways overflow ${over}px`);
    const bad = await page.$$eval('img', a => a.filter(i => i.getAttribute('src') && i.naturalWidth === 0).map(i => i.getAttribute('src')));
    if (bad.length) problems.push(`${v}: broken images ${bad.join(', ')}`);
    const hrefs = await page.$$eval('a[href]', a => a.map(x => x.getAttribute('href')));
    for (const h of hrefs) {
      if (h.startsWith('#')) { if (h.length > 1 && !(await page.$(h))) problems.push(`${v}: missing anchor ${h}`); }
      else { const r = await page.request.get(new URL(h, URL0).href); if (!r.ok()) problems.push(`${v}: broken link ${h} (${r.status()})`); }
    }
    await page.screenshot({ path: path.join(OUT, `${v}-full.png`), fullPage: true });
    console.log(`${v}: ${hrefs.length} links, ${await page.$$eval('img', i => i.length)} images checked`);
    if (v === 'mobile') {
      await page.click('.nav__toggle');
      await page.waitForTimeout(400);
      const ok = await page.isVisible('.nav__item > a.nav__link[href="#naps"]');
      if (!ok) problems.push('mobile menu did not open');
      await page.screenshot({ path: path.join(OUT, 'mobile-menu-open.png') });
      await page.click('.nav__toggle').catch(() => page.keyboard.press('Escape'));
      await page.waitForTimeout(300);
      console.log('mobile menu opens:', ok);
    }
    // photo viewer: hero button opens at 1, next goes to 2, Esc closes
    await page.evaluate(() => scrollTo(0, 0));
    await page.click('.hero .btn--primary');
    await page.waitForTimeout(500);
    const open1 = await page.evaluate(() => document.getElementById('viewer').open);
    const c1 = await page.textContent('[data-count]');
    await page.keyboard.press('ArrowRight');
    const c2 = await page.textContent('[data-count]');
    await page.screenshot({ path: path.join(OUT, `${v}-viewer.png`) });
    await page.keyboard.press('Escape');
    const closed = await page.evaluate(() => !document.getElementById('viewer').open);
    if (!open1 || !c1.startsWith('1 of') || !c2.startsWith('2 of') || !closed) problems.push(`${v}: viewer open=${open1} ${c1} -> ${c2} closed=${closed}`);
    console.log(`${v} viewer: opened=${open1}, "${c1}" -> "${c2}", Esc closes=${closed}`);
    await ctx.close();
  }
  await browser.close();
  console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'ALL CHECKS PASSED');
})();
