/* Sample loaded event art at 60 and 120 Hz in Chrome. */
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE
  || path.join(process.env.TEMP || '/tmp', 'zima-playwright-qa/node_modules/playwright'));

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_EXE
    || path.join(process.env.TEMP || '/tmp', 'chrome-for-testing-155.0.8059.39/chrome-win64/chrome.exe'),
    headless: true });
  const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:8765/', { waitUntil: 'domcontentloaded' });
  const report = [];
  for (const catName of ['zima', 'earl-grey', 'betty-davis', 'gracie-bell']) {
    await page.evaluate(catName => loadKittenMotionArt(catName), catName);
    await page.waitForFunction(catName => KITTEN_AIR_FAMILIES.every(f =>
      kittenMotionArt[catName][f].naturalWidth > 0), catName);
    for (const form of catName === 'zima' ? ['kitten'] : ['kitten', 'adult']) {
      for (const [motion, duration, direction] of [
        ['apex', 0.28, 'side'], ['undersideContact', 0.06, 'side'],
        ['undersideContact', 0.06, 'underside'], ['boostContact', 0.06, 'side'],
        ['land', 0.12, 'top'], ['groundLand', 0.25, 'top']]) {
        if (form === 'adult' && (motion === 'apex' || motion === 'groundLand')) continue;
        for (const hz of [60, 120]) {
          const samples = Math.max(2, Math.round(duration * hz) + 1);
          const distinct = await page.evaluate(({ catName, form, motion, duration, direction, samples }) => {
            selectedCharacter = catName;
            selectedForm = form;
            state = 'playing';
            animState = motion;
            lastBellContactDirection = direction;
            const sampleCanvas = document.createElement('canvas');
            sampleCanvas.width = 180;
            sampleCanvas.height = 160;
            const samplePaint = sampleCanvas.getContext('2d');
            const hashes = new Set();
            for (let i = 0; i < samples; i++) {
              const phase = i / (samples - 1);
              animStateTime = phase * duration;
              cat.vy = motion === 'apex' ? 170 - 290 * phase : motion === 'groundLand' || motion === 'land' ? 0 : 600;
              ctx.setTransform(1, 0, 0, 1, 0, 0);
              ctx.fillStyle = '#233345';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              if (form === 'kitten') drawKittenFrame(320, 240, 0, cat.vy,
                motion === 'groundLand' || motion === 'land');
              else drawCompanionSprite(catName, 320, 240, 1, 0, cat.vy);
              samplePaint.clearRect(0, 0, 180, 160);
              samplePaint.drawImage(canvas, 230, 150, 180, 160, 0, 0, 180, 160);
              const pixels = samplePaint.getImageData(0, 0, 180, 160).data;
              let hash = 2166136261;
              for (let j = 0; j < pixels.length; j += 4) {
                hash = Math.imul(hash ^ pixels[j], 16777619);
                hash = Math.imul(hash ^ pixels[j + 1], 16777619);
                hash = Math.imul(hash ^ pixels[j + 2], 16777619);
              }
              hashes.add(hash >>> 0);
            }
            return hashes.size;
          }, { catName, form, motion, duration, direction, samples });
          report.push({ catName, form, motion, direction, hz, distinct, samples });
          if (distinct < Math.min(3, samples)) errors.push(`${catName} ${form} ${motion} ${direction} ${hz}: ${distinct}/${samples}`);
        }
      }
    }
  }
  console.log(JSON.stringify({ probes: report.length, minDistinct: Math.min(...report.map(r => r.distinct)), errors }));
  await browser.close();
  if (errors.length) process.exit(1);
})().catch(error => { console.error(error); process.exit(1); });
