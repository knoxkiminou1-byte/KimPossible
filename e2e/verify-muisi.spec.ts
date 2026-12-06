import { test, expect, devices } from '@playwright/test';
// The host home page runs a WebGL scene; under headless software rendering each page query
// can take seconds, so this file needs more than Playwright's 30 s default.
test.describe.configure({ timeout: 120_000 });
const base = process.env.MUISI_TEST_URL;
if (!base) throw new Error('Set MUISI_TEST_URL to the locally served committed build or approved preview.');
// Same convention as e2e/smoke.spec.ts: mark the first-visit "First Edition" overlay as seen so the
// tests exercise the page a returning visitor sees instead of racing that full-screen overlay.
// The visitor-facing "3D On/Off" preference (kk-3d-enabled) is set to off: under headless software
// WebGL the site-wide 3D backdrop blocks the main thread for 3-4 s per task, so a 100 ms double-click
// arrives seconds apart. That is a property of the test machine's renderer, not of the switch.
const seen = () => { localStorage.setItem("kiminou-first-edition-seen", "1"); sessionStorage.setItem("kiminou-green-room-entered", "1"); localStorage.setItem("kk-3d-enabled", "off"); };
test.beforeEach(async ({ page }) => { await page.addInitScript(seen); });
const go = async (page: any) => { await page.goto(base!); await expect(page.getByTestId('secret-mode-switch')).toBeAttached(); };
const secret = (page: any) => page.getByTestId('muisi-mode');
const toggle = (page: any) => page.getByTestId('secret-mode-switch');
// Host-site behaviour the visitor must get past (unchanged by this integration):
// 1. html{scroll-behavior:smooth} plus lazily growing page height means Playwright's automatic
//    scrollIntoView never settles, so the switch is reached with the mouse wheel like a visitor.
// 2. On "/" the existing ImpossibleLoop shows a full-screen overlay when the bottom is reached and
//    returns to the top after 1.2 s; a visitor reaches the switch by pressing its "Skip" button.
// All Muisi assertions below are unchanged.
const skipLoop = async (page: any) => {
  const skip = page.getByRole('button', { name: 'Skip', exact: true });
  if (await skip.isVisible().catch(() => false)) { await skip.click(); await page.waitForTimeout(600); }
};
const reach = async (page: any) => {
  for (let i = 0; i < 60; i++) {
    await skipLoop(page);
    const box = await toggle(page).boundingBox(); const vh = page.viewportSize()!.height;
    const inView = (bx: any) => bx && bx.y >= 0 && bx.y + bx.height / 2 <= vh - 2;
    if (inView(box)) { await page.waitForTimeout(400); await skipLoop(page); if (inView(await toggle(page).boundingBox())) return; continue; }
    await page.mouse.wheel(0, box && box.y > vh ? Math.min(box.y - vh / 2, 4000) : -300); await page.waitForTimeout(200);
  }
  throw new Error('Could not bring the switch into the viewport');
};
// A real double tap is two touches ~150 ms apart in hardware time. Two sequential tap() calls are
// only sent after the page has handled the previous one, so under load they can land >600 ms apart.
// Dispatch the pair with explicit timestamps instead; the switch gates on event.timeStamp.
const doubleTap = async (page: any, context: any) => {
  const box = await toggle(page).boundingBox(); const x = box.x + box.width / 2, y = box.y + box.height / 2;
  const cdp = await context.newCDPSession(page); const t = Date.now() / 1000;
  for (const [type, dt] of [['touchStart', 0], ['touchEnd', 0.05], ['touchStart', 0.15], ['touchEnd', 0.2]] as const)
    await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }], timestamp: t + dt });
};
const press = async (page: any) => { await reach(page); await toggle(page).dblclick({delay: 100}); };
const verifyHero = async (page: any) => {
  await expect(secret(page)).toBeVisible();
  const hero=secret(page).locator('#hero'); await expect(hero).toBeVisible();
  const loaded=await page.evaluate(async () => {
    const img=new Image(); img.src='/muisi/images/hero-final-sepia.png';
    await img.decode(); return img.naturalWidth > 0 && img.naturalHeight > 0;
  }); expect(loaded).toBe(true);
  await expect(hero.locator('.muisi-hero-image-drift')).toHaveClass(/opacity-100/);
  for (const id of ['identity','works','organizations','education','impact','epk','booking']) await expect(secret(page).locator('#'+id)).toBeAttached();
};
test('single press, slow pair, activation, same URL, hero, exit and normal routes',async({page})=>{
  const errors:string[]=[]; page.on('pageerror', e=>errors.push(String(e))); page.on('console', m=>{if(m.type()==='error') errors.push(m.text())});
  await go(page);const url=page.url();await expect(secret(page)).toHaveCount(0);
  await reach(page);await toggle(page).click();await expect(secret(page)).toHaveCount(0);await page.waitForTimeout(700);await toggle(page).click();await expect(secret(page)).toHaveCount(0);await page.waitForTimeout(700);
  await press(page);await verifyHero(page);expect(page.url()).toBe(url);
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(5); // lands on the hero, not the footer
  await page.screenshot({path:test.info().outputPath('muisi-desktop.png'),fullPage:false});
  await press(page);await expect(secret(page)).toHaveCount(0);expect(page.url()).toBe(url);
  await page.goto(new URL('/books',base!).href);await expect(toggle(page)).toBeAttached();await expect(secret(page)).toHaveCount(0);
  await press(page);await verifyHero(page);await secret(page).getByRole('link',{name:'Contact',exact:true}).click();await expect(page).toHaveURL(/\/contact\/?$/);await expect(secret(page)).toHaveCount(0);
  expect(errors).toEqual([]);
});
test('keyboard activation and reload returns to normal',async({page})=>{
  await go(page);await toggle(page).focus();await page.keyboard.press('Enter');await expect(secret(page)).toHaveCount(0);await page.keyboard.press('Enter');await verifyHero(page);await page.reload();await expect(toggle(page)).toBeAttached();await expect(secret(page)).toHaveCount(0);
});
test('touch activation and viewport width',async({browser})=>{
  const { defaultBrowserType: _browser, ...phone } = devices['iPhone 13'];const context=await browser.newContext(phone);await context.addInitScript(seen);const page=await context.newPage();await go(page);await reach(page);await toggle(page).tap();await expect(secret(page)).toHaveCount(0);await page.waitForTimeout(700);await reach(page);await doubleTap(page,context);await verifyHero(page);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);await page.screenshot({path:test.info().outputPath('muisi-mobile.png')});await context.close();
});
