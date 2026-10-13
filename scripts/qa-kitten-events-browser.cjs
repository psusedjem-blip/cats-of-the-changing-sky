/* Loaded Chrome check of each new kitten event family at display size. */
const fs = require('fs');
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE
  || path.join(process.env.TEMP || '/tmp', 'zima-playwright-qa/node_modules/playwright'));

(async () => {
  const chrome = process.env.CHROME_EXE
    || path.join(process.env.TEMP || '/tmp', 'chrome-for-testing-155.0.8059.39/chrome-win64/chrome.exe');
  const browser = await chromium.launch({ executablePath: chrome, headless: true });
  const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:8765/', { waitUntil: 'domcontentloaded' });
  const out = path.join(process.env.TEMP, 'zima-kitten-event-browser');
  fs.mkdirSync(out, { recursive: true });
  const cats = ['zima', 'earl-grey', 'betty-davis', 'gracie-bell'];
  const events = [
    ['apex', 'apex', 0, 0],
    ['side', 'undersideContact', 0.03, 0],
    ['underside', 'undersideContact', 0.03, 1],
    ['boost', 'boostContact', 0.03, 0],
    ['top', 'land', 0.06, 0],
    ['land', 'groundLand', 0.13, 0],
  ];
  for (const catName of cats) {
    await page.evaluate(catName => loadKittenMotionArt(catName), catName);
    await page.waitForFunction(catName => KITTEN_AIR_FAMILIES.every(f =>
      kittenMotionArt[catName][f].complete && kittenMotionArt[catName][f].naturalWidth > 0), catName);
    for (const [name, motion, time, direction] of events) {
      const url = await page.evaluate(({ catName, motion, time, direction }) => {
        selectedCharacter = catName;
        selectedForm = 'kitten';
        state = 'playing';
        animState = motion;
        animStateTime = time;
        lastBellContactDirection = direction ? 'underside' : 'side';
        cat.vx = 0;
        cat.vy = motion === 'apex' ? 20 : motion === 'groundLand' ? 0 : 500;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#233345';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawKittenFrame(320, 240, 0, cat.vy, motion === 'groundLand');
        return canvas.toDataURL('image/png');
      }, { catName, motion, time, direction });
      fs.writeFileSync(path.join(out, `${catName}-${name}.png`), Buffer.from(url.split(',')[1], 'base64'));
    }
  }
  for (const catName of cats.slice(1)) {
    await page.waitForFunction(catName => companionArtState[catName] === 'ready'
      && COMPANION_CONTACT_FAMILIES.every(f => companionContactArt[catName][f].naturalWidth === 640), catName);
    for (const [name, motion, time, direction] of events.slice(1, 5)) {
      const url = await page.evaluate(({ catName, motion, time, direction }) => {
        selectedCharacter = catName;
        selectedForm = 'adult';
        state = 'playing';
        animState = motion;
        animStateTime = time;
        lastBellContactDirection = direction ? 'underside' : 'side';
        cat.vx = 0;
        cat.vy = motion === 'land' ? 0 : 500;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#233345';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawCompanionSprite(catName, 320, 240, 1, 0, cat.vy);
        return canvas.toDataURL('image/png');
      }, { catName, motion, time, direction });
      fs.writeFileSync(path.join(out, `${catName}-adult-${name}.png`), Buffer.from(url.split(',')[1], 'base64'));
    }
  }
  console.log(JSON.stringify({ files: 36, errors, out }));
  await browser.close();
  if (errors.length) process.exit(1);
})().catch(error => { console.error(error); process.exit(1); });
