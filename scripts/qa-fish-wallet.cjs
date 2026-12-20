// Run after npm run build. Set PLAYWRIGHT_MODULE if Playwright is installed elsewhere.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

async function checkWallet(page, total, saved = total) {
  await page.waitForFunction(value => document.getElementById('fish-balance').textContent === value.toLocaleString(), total);
  const amounts = await page.evaluate(() => [
    document.getElementById('fish-balance').textContent,
    document.getElementById('shop-balance').textContent,
    document.querySelector('.fish-cell .powerup-count').textContent,
    JSON.parse(localStorage.getItem(PROGRESS_KEY))?.fish ?? 0,
  ]);
  const count = await page.evaluate(value => value.toLocaleString(), total);
  assert.deepEqual(amounts, [count, count, count, saved]);
}

(async () => {
  const root = path.resolve(__dirname, '..');
  const context = await chromium.launchPersistentContext('', {
    channel: 'chromium', headless: true,
    args: [`--disable-extensions-except=${root}`, `--load-extension=${root}`],
  });
  try {
    const errors = [];
    context.on('page', page => page.on('pageerror', error => errors.push(error.message)));
    const worker = context.serviceWorkers()[0] || await context.waitForEvent('serviceworker');
    const url = new URL('index.html', worker.url()).href;
    const page = await context.newPage();
    await page.goto(url);
    await checkWallet(page, 0);
    for (const [width, height] of [[390, 680], [1280, 720]]) {
      await page.setViewportSize({ width, height });
      for (const end of [false, true]) {
        await page.locator('.menu-content').evaluate((el, end) => { el.scrollTop = end ? el.scrollHeight : 0; }, end);
        assert(await page.locator('#fish-balance').evaluate(el => {
          const r = el.getBoundingClientRect();
          return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === el;
        }), 'Wallet must stay visible while scrolling');
      }
    }

    await page.click('#start-game');
    await page.locator('.fish-cell').waitFor();
    await page.evaluate(() => {
      highestY = 2000;
      updateAltitudeRewards();
      updateAltitudeRewards();
      for (let i = 0; i < 4; i++) rewardBirdCatch();
      grantCrateReward('fish');
      grantCrateReward('windstep');
      grantCrateReward('windstep');
    });
    await checkWallet(page, 13); // Two bands, three catches, a crate and a duplicate.
    await page.keyboard.press('0');
    assert.match(await page.textContent('#powerup-status'), /13 fish available/);
    await page.keyboard.press('Escape');
    await page.click('[data-season="starlight-eve"]');
    assert.match(await page.textContent('#unlock-feedback'), /You have 13/);
    await page.click('#open-shop');
    await page.locator('.shop-card').filter({ hasText: 'Cat Bed' }).locator('button').click();
    await page.click('#close-shop');
    await checkWallet(page, 5);
    assert.equal(await page.textContent('#unlock-feedback'), '');
    await page.reload();
    await checkWallet(page, 5);

    const other = await context.newPage();
    await other.goto(url);
    await page.click('#open-shop');
    assert.equal(await other.evaluate(() => {
      setGameMode('expedition');
      resetGame();
      state = 'playing';
      cat.y = highestY = 41999;
      cat.vy = 500;
      runCrates = [];
      update(1 / 120);
      return state;
    }), 'expeditionComplete');
    await checkWallet(page, 59); // 42 height bands, two camps and the summit.
    assert.equal(await page.locator('.shop-card').filter({ hasText: 'Softstep Boots' }).locator('button').isEnabled(), true);
    await page.click('#close-shop');
    await page.click('[data-season="starlight-eve"]');
    await checkWallet(other, 29);
    await other.evaluate(() => { setGameMode('zen'); resetGame(); highestY = 31000; updateAltitudeRewards(); });
    await checkWallet(page, 60);
    await page.click('[data-character="zima"][data-form="kitten"]');
    await checkWallet(other, 0);
    assert.equal(await page.evaluate(() => achievements.values.fish), 98);

    await page.keyboard.press('Control+Alt+t');
    await page.click('#open-settings');
    await page.click('#dev-seed-fish');
    await page.click('#close-settings');
    await checkWallet(page, 100, 0);
    assert.match(await page.innerText('.menu-panel .fish-wallet'), /100 test/);
    await page.click('#open-shop');
    await page.locator('.shop-card').filter({ hasText: 'Softstep Boots' }).locator('button').click();
    await page.click('#close-shop');
    await checkWallet(page, 88, 0);
    assert.equal(await other.evaluate(() => progress.owned.includes('softstep')), false);
    await other.evaluate(() => rewardBirdCatch());
    await page.keyboard.press('Control+Alt+t');
    await checkWallet(page, 1);
    assert.equal(await page.evaluate(() => progress.owned.includes('softstep')), false);
    await page.reload();
    await checkWallet(page, 1);
    assert.deepEqual(errors, []);
    console.log('Fish wallet checks passed.');
  } finally {
    await context.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
