/* Load an extracted production ZIP as a Chrome extension and smoke the game. */
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE
  || path.join(process.env.TEMP || '/tmp', 'zima-playwright-qa/node_modules/playwright'));

(async () => {
  const extension = path.resolve(process.argv[2]);
  const browser = await chromium.launchPersistentContext('', {
    executablePath: process.env.CHROME_EXE
      || path.join(process.env.TEMP || '/tmp', 'chrome-for-testing-155.0.8059.39/chrome-win64/chrome.exe'),
    headless: true,
    args: [`--disable-extensions-except=${extension}`, `--load-extension=${extension}`],
    viewport: { width: 900, height: 700 },
  });
  const worker = browser.serviceWorkers()[0] || await browser.waitForEvent('serviceworker', { timeout: 30000 });
  const id = worker.url().split('/')[2];
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`chrome-extension://${id}/index.html`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('#game')?.width > 0);
  const state = await page.evaluate(() => ({
    version: chrome.runtime.getManifest().version,
    testBuild: !!globalThis.SKYBELLS_LOCAL_TEST_BUILD,
    title: document.title,
  }));
  await page.locator('[data-mode="zen"]').click();
  await page.locator('#start-game').waitFor({ state: 'visible' });
  await page.waitForFunction(() => !document.querySelector('#start-game').disabled);
  await page.locator('#start-game').click();
  await page.keyboard.press('Space');
  await page.waitForTimeout(2500);
  const play = await page.evaluate(() => ({ mode: selectedMode, state, altitude: cat.y }));
  console.log(JSON.stringify({ worker: worker.url(), state, play, errors }));
  await browser.close();
  if (errors.length || state.testBuild || state.version !== require('../package.json').version
    || play.mode !== 'zen' || !Number.isFinite(play.altitude)) process.exit(1);
})().catch(error => { console.error(error); process.exit(1); });
