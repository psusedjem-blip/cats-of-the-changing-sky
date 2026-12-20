// Run after npm run build. All writes are in disposable Chromium profiles.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

async function scoresAndImports(page, other) {
  const record = async points => {
    resetGame();
    bellCount = 1;
    score = BigInt(points);
    await recordScore();
  };
  await page.evaluate(record, 400);
  await other.evaluate(record, 50);
  await Promise.all([page.evaluate(record, 100), other.evaluate(record, 100)]);
  await page.waitForFunction(() => scoreHistory.length === 4);
  assert.deepEqual(await page.evaluate(() => scoreHistory.map(r => Number(r.score))), [400, 100, 100, 50]);
  await page.evaluate(async () => {
    const saved = [];
    for (let i = 1; i <= 42; i++) {
      score = BigInt(i);
      saved.push(recordScore());
    }
    resetGame();
    await Promise.all(saved);
  });
  await other.reload();
  assert.deepEqual(await other.evaluate(() => [scoreHistory.length, Number(bestForMode())]), [40, 400]);
  for (const [slot, id] of [['movement', 'windstep'], ['utility', 'echo'], ['enchantment', 'softfall']]) {
    await page.evaluate(() => { resetGame(); state = 'playing'; paused = true; });
    await other.evaluate(id => {
      progress.owned.push(id);
      equipItem(id);
    }, id);
    await page.waitForFunction(slot => progress[slot], slot);
    await other.evaluate(id => equipItem(id), id);
    await page.waitForFunction(slot => !progress[slot], slot);
    assert.equal(await page.evaluate(() => runEquipped), true);
  }
  await page.evaluate(async () => {
    score = 900719925474099312345n;
    bellCount = 1;
    await recordScore();
    returnToTitle();
    localStorage.setItem(TOOLBAR_CAT_KEY, 'earl-grey');
    setMusicLevel(0.37);
  });
  await other.waitForFunction(() => bestEquippedForMode() === 900719925474099312345n);
  assert.equal(await other.evaluate(() => bestForMode()), 400n);

  const status = await page.evaluate(async () => {
    const snapshot = () => JSON.stringify(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)]));
    const initial = snapshot();
    const original = window.confirm;
    const set = Storage.prototype.setItem;
    const load = data => importGameData(new File([JSON.stringify({ game: 'Cats of the Changing Sky', data })], 'save.json'));
    try {
      let prompts = 0;
      window.confirm = () => { prompts++; return false; };
      for (const invalid of [{}, { [PROGRESS_KEY]: '{"version":999}' },
        { [PROGRESS_KEY]: JSON.stringify({ ...freshProgress(), movement: 'echo', owned: ['echo'] }) },
        { [PROGRESS_KEY]: JSON.stringify({ ...freshProgress(), supplies: { catBed: -1 } }) },
        { [ACHIEVEMENT_KEY]: '{"version":2,"values":[]}' },
        { [SCORES_KEY]: '[{"score":"NaN"}]' }, { 'zima-skybells-best-zen': 'bad' }]) {
        await load(invalid);
        if (snapshot() !== initial || prompts) throw Error('Invalid import accepted');
      }
      const legacy = { 'zima-skybells-music-level': '0.8', [PROGRESS_KEY]: '{"version":1,"fish":52}' };
      await load(legacy);
      if (snapshot() !== initial || prompts !== 1) throw Error('Cancelled import changed storage');
      window.confirm = () => true;
      Storage.prototype.setItem = function (key, value) {
        if (key === PROGRESS_KEY) throw Error('Injected write failure');
        return set.call(this, key, value);
      };
      await load(legacy);
      return snapshot() === initial && document.getElementById('import-save-feedback').textContent.includes('restored');
    } finally {
      window.confirm = original;
      Storage.prototype.setItem = set;
    }
  });
  assert(status, 'Import rollback');
  const download = page.waitForEvent('download');
  await page.evaluate(() => exportGameData());
  const backup = await require('node:fs/promises').readFile(await (await download).path());
  async function restore(buffer) {
    page.once('dialog', dialog => dialog.accept());
    await Promise.all([page.waitForEvent('load'), page.locator('#import-save-file').setInputFiles({
      name: 'save.json', mimeType: 'application/json', buffer,
    })]);
  }
  await restore(Buffer.from(JSON.stringify({ game: 'Cats of the Changing Sky', data: {
    'cats-changing-sky-progression-v1': '{"version":1,"fish":52}', 'zima-skybells-best-classic': '1e+25',
  } })));
  await other.waitForFunction(() => scoreHistory.length === 0 && bestIsApproximate() && progress.fish === 52);
  await restore(backup);
  await other.waitForFunction(() => bestForMode() === 400n && bestEquippedForMode() === 900719925474099312345n);
  assert.equal(await page.evaluate(() => musicLevel), 0.37);
}

async function gameplay(page) {
  await page.evaluate(() => {
    const check = (ok, label) => { if (!ok) throw Error(label); };
    for (const hz of [60, 120]) {
      for (const kind of ['bronze', 'crystal']) {
        resetGame();
        state = 'playing';
        const bell = bells[0];
        bell.kind = kind;
        bell.boost = kind === 'crystal' ? 210 : 0;
        registerBellHit(bell, false);
        bells = [];
        let compression = false;
        for (let tick = 0; tick < hz / 10; tick++) {
          for (let i = 0; i < 120 / hz; i++) update(1 / 120);
          if (animState === 'land' && contactPhase() === 0.5) compression = true;
        }
        check(compression && animState === 'launch' && launchPhase(cat.vy) > 0, 'Short top contact');
      }
    }
    resetGame();
    progress.enchantment = 'softfall';
    launchRun();
    beginLongFall();
    check(runSoftfallTime === 1, 'Initial softfall');
    runSoftfallTime = 0;
    state = 'playing';
    beginLongFall();
    check(!runSoftfallTime, 'Repeated softfall');
    cameraY = 1400;
    cat.y = 1800;
    const fish = progress.fish;
    runCrates = [999, 1000, 1001].map(y => ({ x: 320, y, born: elapsed, opened: false, offered: ['fish'] }));
    updateCrates(); updateCrates();
    check(progress.fish === fish + 4 && runCrates.length === 1, 'Missed crate cutoff');
    cat.prevX = cat.x;
    cat.prevY = cat.y;
    cat.vy = -900;
    bells = [];
    moths = [{ x: cat.x, prevX: cat.x, y: cat.y + 30, flightWorldY: cat.y + 30, vx: 120, phase: 0, alive: true, warned: true, kind: 'bronze' }];
    runCrates = [{ x: cat.x, y: cat.y + 30, born: elapsed, opened: false, offered: ['fish'] }];
    update(1 / 120);
    check(state === 'playing' && message.includes('AIRBORNE CATCH') && message.includes('CRATE') &&
      messageTimer > 0 && progress.fish === fish + 9, 'Falling catch and crate ' + JSON.stringify([state,message,progress.fish,fish,cat.y,runCrates]));
    state = 'gameover';
    progress.supplies.catBed = 1;
    activateInventorySlot(7);
    check(!catBedArmed, 'Bed armed at results');
    setGameMode('expedition');
    resetGame();
    for (const y of [0, 14000, 28000]) {
      expeditionCheckpointY = y;
      cat.x = y === 14000 ? CAT_EDGE_MARGIN : width - CAT_EDGE_MARGIN;
      settleExpeditionCheckpoint();
      progress.supplies.campProvision = progress.supplies.routeReroll = 1;
      activateInventorySlot(8);
      activateInventorySlot(9);
      check(campProvisionArmed === !!y && progress.supplies.routeReroll === Number(!y), 'Camp eligibility');
      if (!y) continue;
      const before = groundTravel;
      keys.add(y === 14000 ? 'KeyD' : 'KeyA');
      for (let i = 0; i < 48; i++) update(1 / 120);
      keys.clear();
      check(groundTravel > before && Math.abs(cat.x - expeditionFootholdX) < footholdWidth() / 4 &&
        Math.abs(cat.x - bells[0].x) < 140 && !groundMarks.length, 'Camp support and first target');
      launchRun();
      check(runCampBoost && !progress.supplies.campProvision && !campProvisionArmed, 'Camp launch');
    }
    setGameMode('classic');
    resetGame();
    state = 'playing';
    cat.y = 8000;
    beginLongFall();
    togglePause();
    check(paused, 'Fall pause');
    keys.add('ShiftLeft'); keys.add('KeyA'); pointerActive = true;
    window.dispatchEvent(new Event('blur'));
    check(!keys.size && !pointerActive && inputMode === 'none', 'Lost focus');
    togglePause();
    returnToTitle();
  });
}

async function controls(page, other) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setFocusEmulationEnabled', { enabled: false });
  await page.bringToFront();
  await page.evaluate(() => {
    returnToTitle();
    progress.unlockedFestivals = THEME_ORDER.filter(isUnlockableWorld);
    saveProgress();
    canvas.focus();
  });
  for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight']) {
    await page.keyboard.press(key);
    await page.waitForFunction(() => document.querySelector('[data-season][aria-pressed=true]:not([hidden])')?.dataset.season === selectedTheme);
  }
  await other.waitForFunction(() => progress.unlockedFestivals.length === 8);
  await other.evaluate(() => {
    progress.unlockedKittens = [...CHARACTER_ORDER];
    saveProgress();
  });
  await page.waitForFunction(() => [...document.querySelectorAll('[data-form=kitten]')].every(button =>
    button.ariaLabel.startsWith('Play as kitten') && !button.ariaLabel.includes('fish')));
  await page.evaluate(() => {
    setTheme('winter');
    resetGame();
    state = 'playing';
    cat.y = 12000;
    beginLongFall();
    canvas.focus();
  });
  await page.keyboard.down('Shift');
  await page.keyboard.down('a');
  await page.waitForFunction(() => cat.vx < 0);
  await other.bringToFront();
  await other.keyboard.up('a');
  await other.keyboard.up('Shift');
  await page.bringToFront();
  assert(await page.evaluate(() => !keys.size && inputMode === 'none' && cat.vx === 0));
  await page.keyboard.up('a');
  await page.keyboard.up('Shift');
  await page.evaluate(() => returnToTitle());
}

async function rendering(page) {
  for (const id of await page.evaluate(() => CHARACTER_ORDER)) {
    for (const form of ['kitten', 'adult']) {
      await page.evaluate(([id, form]) => setCharacter(id, form), [id, form]);
      await page.waitForFunction(() => !selectedArtLoading());
      await page.evaluate(() => {
        if (selectedForm === 'adult' && characterFrameCache.size) throw Error('Inactive kitten frames retained');
        for (const result of ['gameover', 'expeditionComplete']) {
          resetGame();
          state = result;
          setAnimState('groundLand');
          for (let i = 0; i < 120; i++) {
            updateAnimState(1 / 120);
            if (!isCatGrounded()) throw Error('Lost ground in ' + result);
          }
          if (animState !== 'idle') throw Error('No idle after landing');
        }
        for (const direction of [-1, 1]) {
          resetGame();
          cat.facing = direction;
          state = 'playing';
          cat.vy = 1710;
          setAnimState('launch');
          if (launchPhase(1690) <= 0 || launchPhase(620) !== 1) throw Error('Boost phase');
          const area = (pose, speed) => {
            animState = pose;
            cat.vy = speed;
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const sample = color => {
              ctx.fillStyle = color;
              ctx.fillRect(0, 0, 200, 180);
              drawCat(100, 105, direction * 500, speed);
              return ctx.getImageData(0, 0, 200, 180).data;
            };
            const black = sample('#000'), white = sample('#fff');
            let pixels = 0;
            for (let i = 0; i < black.length; i += 4) if (white[i] - black[i] < 128) pixels++;
            return pixels;
          };
          const jump = area('launch', 620) / area('rise', 620);
          const apex = area('apex', -120) / area('fall', -120);
          if (selectedForm === 'kitten' && !(Math.abs(jump - 1) < 0.05)) throw Error('Launch size ' + selectedCharacter);
          if ((selectedForm === 'kitten' || ['earl-grey', 'gracie-bell'].includes(selectedCharacter)) &&
              !(Math.abs(apex - 1) < 0.05)) throw Error('Apex size ' + selectedCharacter);
        }
        returnToTitle();
      });
    }
  }
}

async function viewport(page) {
  await page.evaluate(() => { resetGame(); paused = true; });
  for (const [width, height] of [[390, 680], [740, 360], [1280, 720]]) {
    await page.setViewportSize({ width, height });
    await page.waitForFunction(() => canvas.clientWidth === innerWidth && canvas.clientHeight === innerHeight);
    const point = await page.evaluate(() => {
      draw();
      if (bells.some(b => b.x < b.w / 2 || b.x + b.w / 2 > width) || Math.abs(cat.x - bells[0].x) > 60) {
        throw Error('Offscreen or unreachable route');
      }
      return [(menuRect.x + 10) * innerWidth / width, (menuRect.y + 10) * innerHeight / height];
    });
    await page.mouse.click(...point);
    await page.locator('#settings-overlay').waitFor();
    await page.keyboard.press('Escape');
  }
  await page.evaluate(() => returnToTitle());
}

async function edges(page) {
  await page.evaluate(() => {
    resetGame();
    state = 'playing';
    cameraY = 18000;
    cameraShake = 0.18;
    for (const t of [0, Math.PI / 91, Math.PI / 146, 3 * Math.PI / 146]) {
      elapsed = t;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const { width: w, height: h } = canvas;
      ctx.fillStyle = '#ff00ff';
      ctx.fillRect(0, 0, w, h);
      draw();
      for (const rect of [[0, 0, w, 5], [0, h - 5, w, 5], [0, 0, 5, h], [w - 5, 0, 5, h]]) {
        const { data } = ctx.getImageData(...rect);
        for (let i = 0; i < data.length; i += 4) {
          if (data[i] === 255 && data[i + 1] === 0 && data[i + 2] === 255) throw Error('Unpainted edge');
        }
      }
    }
    returnToTitle();
  });
}

(async () => {
  const root = path.resolve(__dirname, '..');
  for (const deviceScaleFactor of [1, 2]) {
    const context = await chromium.launchPersistentContext('', {
      channel: 'chromium', headless: true, deviceScaleFactor,
      args: ['--disable-extensions-except=' + root, '--load-extension=' + root],
    });
    try {
      const errors = [];
      context.on('page', tab => tab.on('pageerror', error => errors.push(error.message)));
      const worker = context.serviceWorkers()[0] || await context.waitForEvent('serviceworker');
      const open = async () => {
        const page = await context.newPage();
        page.setDefaultTimeout(10000);
        await page.goto(new URL('index.html', worker.url()).href);
        await page.waitForFunction(() => !selectedArtLoading());
        return page;
      };
      const page = await open();
      if (deviceScaleFactor === 1) {
        const other = await open();
        await scoresAndImports(page, other);
        await controls(page, other);
        await other.close();
        await page.bringToFront();
        await gameplay(page);
        await rendering(page);
        await viewport(page);
      }
      await edges(page);
      assert.deepEqual(errors, []);
    } finally { await context.close(); }
  }
  console.log('Beta repair checks passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
