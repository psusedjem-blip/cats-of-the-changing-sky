/* Render an ordered, local review page for the four new worlds' scenery. */
const fs = require('fs');
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE
  || path.join(process.env.TEMP || '/tmp', 'zima-playwright-qa/node_modules/playwright'));

const worlds = ['great-yarn-tangle', 'turtleback-world', 'cat-lockup-expedition', 'moonlit-aquarium'];
const heights = [8000, 10000, 11000, 11500, 12000, 12500, 13000, 13500,
  14000, 15000, 17000, 19000, 20000, 21000, 22000, 23000, 24000,
  25000, 26000, 27000, 28000, 29000, 30000, 31000, 32000, 33000,
  34000, 35000];
const output = path.resolve(process.env.QA_OUTPUT || 'review/new-world-visual');

(async () => {
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_EXE
    || path.join(process.env.TEMP || '/tmp',
      'chrome-for-testing-155.0.8059.39/chrome-win64/chrome.exe'), headless: true });
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(process.env.QA_URL || 'http://127.0.0.1:8765/', { waitUntil: 'domcontentloaded' });
  for (const world of worlds) {
    await page.evaluate(world => { selectedTheme = world; loadContinuousSeason(world); }, world);
    await page.waitForFunction(world => continuousSeasonReady(world), world);
    for (const altitude of heights) {
      const jpeg = await page.evaluate(({ world, altitude }) => {
        selectedTheme = world;
        backdropCameraY = altitude;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = WORLD_CATALOG[world].skyColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawSeasonContinuousWorld(world);
        return canvas.toDataURL('image/jpeg', 0.88).split(',')[1];
      }, { world, altitude });
      fs.writeFileSync(path.join(output, `${world}-${altitude}.jpg`), Buffer.from(jpeg, 'base64'));
    }
  }
  await browser.close();
  const html = `<!doctype html><html lang="en"><meta charset="utf-8">
<title>New world transition review</title>
<style>body{margin:0;background:#132031;color:#edf3ff;font:16px system-ui;padding:20px}
h1{margin:0 0 8px}p{max-width:70rem;line-height:1.4}header{position:sticky;top:0;background:#132031;padding:0 0 12px;z-index:1}
input{width:min(85vw,900px)}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
figure{margin:0}figcaption{padding:6px 0}img{display:block;width:100%;height:auto}
@media(max-width:800px){.grid{grid-template-columns:1fr}}</style>
<header><h1>New world transition review</h1>
<p>Scrub altitude and watch whether the same landmark repeats, a straight edge appears, or a scene changes scale. Loading and pixel-difference checks cannot judge those features.</p>
<label>Altitude <output id="altitude"></output> <input id="step" type="range" min="0" max="${heights.length - 1}" value="0"></label></header>
<div class="grid">${worlds.map(world => `<figure><figcaption>${world}</figcaption><img id="${world}" alt="${world} scenery"></figure>`).join('')}</div>
<script>const worlds=${JSON.stringify(worlds)}, heights=${JSON.stringify(heights)};
const step=document.querySelector('#step');function show(){const altitude=heights[+step.value];
document.querySelector('#altitude').value=altitude.toLocaleString();
for(const world of worlds)document.getElementById(world).src=world+'-'+altitude+'.jpg';}
step.addEventListener('input',show);document.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
step.value=Math.max(0,Math.min(heights.length-1,+step.value+(event.key==='ArrowRight'?1:-1)));show();}});show();</script></html>`;
  fs.writeFileSync(path.join(output, 'index.html'), html);
  console.log(JSON.stringify({ output, worlds: worlds.length, heights: heights.length, errors }));
  if (errors.length) process.exit(1);
})().catch(error => { console.error(error); process.exit(1); });
