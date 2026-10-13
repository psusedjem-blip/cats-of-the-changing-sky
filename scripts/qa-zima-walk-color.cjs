const fs = require('fs');
const path = require('path');
const { chromium } = require(path.join(process.env.TEMP, 'zima-playwright-qa/node_modules/playwright'));
(async () => {
  const browser = await chromium.launch({ executablePath: path.join(process.env.TEMP,
    'chrome-for-testing-155.0.8059.39/chrome-win64/chrome.exe'), headless: true });
  const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:8765/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => zimaWalkSixtyFourImage.naturalWidth === 2000
    && zimaIdleSixteenImage.naturalWidth === 8000);
  const output = path.join(process.env.TEMP, 'zima-walk-color-review');
  fs.mkdirSync(output, { recursive: true });
  const data = [];
  for (const theme of ['winter', 'spring', 'summer', 'autumn']) {
    for (const facing of [-1, 1]) {
      for (const [pose, frame, blend] of [['idle', 0, 0],
        ...Array.from({ length: 64 }, (_, frame) => ['walk', frame, 0]),
        ...[0, 8, 16, 24, 32, 40, 48, 56].map(frame => ['walk', frame, 0.5])]) {
        const result = await page.evaluate(({ theme, facing, pose, frame, blend }) => {
          setTheme(theme);
          selectedCharacter = 'zima'; selectedForm = 'adult';
          state = 'ready'; animState = pose; elapsed = 0;
          groundTravel = (frame + blend) * 6;
          cat.facing = facing; turnTime = TURN_DURATION;
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.fillStyle = '#233345'; ctx.fillRect(0, 0, canvas.width, canvas.height);
          drawCat(320, 240, 0, 0);
          const pixels = ctx.getImageData(210, 120, 220, 150).data;
          const lights = [];
          for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
            if (r > g * 1.08 && g > b * 1.08 && r > 100) lights.push((r + g + b) / 3);
          }
          lights.sort((a, b) => a - b);
          return { light: lights[Math.floor(lights.length / 2)], count: lights.length,
            png: canvas.toDataURL('image/png').split(',')[1] };
        }, { theme, facing, pose, frame, blend });
        data.push({ theme, facing, pose, frame, blend, light: result.light, count: result.count });
        if (theme === 'winter' && facing === 1 && (pose === 'idle' || frame % 8 === 0 && !blend)) {
          fs.writeFileSync(path.join(output, `${pose}-${frame}.png`), Buffer.from(result.png, 'base64'));
        }
      }
    }
  }
  fs.writeFileSync(path.join(output, 'report.json'), JSON.stringify({ data, errors }, null, 2));
  // This guards the prior walk/idle fur-grade regression. The contact sheet
  // remains a separate human check for details such as scarf hue and outlines.
  const summary = [];
  const failures = [];
  for (const theme of ['winter', 'spring', 'summer', 'autumn']) {
    for (const facing of [-1, 1]) {
      const samples = data.filter(item => item.theme === theme && item.facing === facing);
      const idle = samples.find(item => item.pose === 'idle').light;
      const walk = samples.filter(item => item.pose === 'walk' && item.blend === 0)
        .map(item => item.light);
      const minimum = Math.min(...walk), maximum = Math.max(...walk);
      const mean = walk.reduce((sum, light) => sum + light, 0) / walk.length;
      summary.push({ theme, facing, idle, minimum, maximum, mean: +mean.toFixed(1) });
      if (minimum < idle - 6 || maximum > idle + 6) failures.push(`${theme}:${facing}`);
    }
  }
  console.log(JSON.stringify({ summary, failures, errors, output }));
  await browser.close();
  if (errors.length || failures.length) process.exit(1);
})().catch(error => { console.error(error); process.exit(1); });
