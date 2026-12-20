// Scene composition and the world drawing order.
function draw(): void {
  // Ascending scenery advances with the camera. On a reversal it holds until
  // the camera has moved far enough to represent a real descent, then follows
  // continuously. The allowed gap tapers to zero at ground level.
  // Bell arcs can retreat by more than one screen before the next contact.
  // Keep the landscape steady through those arcs; a real downward traversal
  // eventually exceeds this gap and then moves the whole backdrop together.
  const descentGap = Math.min(height * 2.0, cameraY * 0.50);
  backdropCameraY = Math.max(cameraY, Math.min(backdropCameraY, cameraY + descentGap));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const scene = sceneAssets[selectedTheme];
  if (scene) {
    if (continuousSeasonReady(selectedTheme)) {
      ctx.fillStyle = WORLD_SKY_COLOR[selectedTheme];
      ctx.fillRect(0, 0, width, height);
      if (selectedTheme === 'winter') drawWinterContinuousWorld();
      else drawSeasonContinuousWorld(selectedTheme);
      drawSceneGround(scene);
      drawSceneProp(scene);
    } else {
      drawSceneBackdrop(scene);
      drawClimbChapters();
      // Keep the previous painted planes available if an extended asset fails.
      drawSceneLayer(scene.far, 1 - chapterEase((backdropCameraY - 2450) / 1200));
      drawSceneLayer(scene.mid);
      drawNearSceneLayer(scene.near);
      drawSceneGround(scene);
      drawSceneProp(scene);
    }
  } else {
    // Failed scenery loads keep a painted local fallback, not a different
    // geometric landscape that breaks the game's visual language.
    ctx.fillStyle = baseSeason(selectedTheme) === 'winter' ? '#071b35' : baseSeason(selectedTheme) === 'spring' ? '#a6c9e4' : baseSeason(selectedTheme) === 'summer' ? '#75bce8' : '#5c3043';
    ctx.fillRect(0, 0, width, height);
    drawPaintedBackdrop();
    drawPaintedGround(worldToScreenY(GROUND_Y));
    drawClimbChapters();
  }
  if (state === 'title') {
    drawGroundCatScene();
    if (scene) drawSceneFront(scene);
    if (!menuOverlay) drawTitle();
  } else {
    // Keep the full-bleed background and HUD stationary. Only the play
    // layer moves, so even fractional shake offsets have fresh pixels below.
    ctx.save();
    if (cameraShake > 0) {
      const mag = cameraShake * 22;
      ctx.translate(Math.sin(elapsed * 73) * mag, Math.cos(elapsed * 91) * mag * 0.55);
    }
    drawGroundMarks();
    if (selectedMode === 'expedition') {
      if (expeditionFootholdY > GROUND_Y) drawUpperFoothold(expeditionFootholdX, worldToScreenY(expeditionFootholdY));
      if (state === 'expeditionComplete') drawUpperFoothold(cat.x, worldToScreenY(cat.y));
    }
    drawWorld();
    ctx.restore();
    if (scene) drawSceneFront(scene);
    if (state !== 'gameover' && state !== 'expeditionComplete') drawHUD();
    if (state === 'ready') drawReady();
    if (state === 'zenGrounded') drawZenGrounded();
    if (state === 'expeditionCheckpoint') drawExpeditionCheckpoint();
    if (paused) drawPaused();
    if (state === 'gameover') drawGameOver();
    if (state === 'expeditionComplete') drawExpeditionComplete();
  }
  drawSnow();
  if (scoreboardOpen && !boardOverlay) drawScoreboard();
}

function drawWorld(): void {
  for (let index = firstBellAtOrAbove(cameraY - 200); index < bells.length; index++) {
    const bell = bells[index];
    if (bellWorldY(bell) > cameraY + height + 100) break;
    const y = worldToScreenY(bellWorldY(bell));
    if (y < -80 || y > height + 100) continue;
    drawBell(bell.x, y, bell, elapsed);
  }
  for (const moth of moths) {
    if (!moth.alive) continue;
    const y = worldToScreenY(mothWorldY(moth));
    const outside = moth.vx > 0 ? -moth.x : moth.x - width;
    const warningDistance = Math.abs(moth.vx) * 0.45;
    const art = interactionAssets[selectedTheme];
    if (art && moth.warned && outside > 0 && outside < warningDistance && y < height + 80) {
      ctx.save();
      ctx.globalAlpha = 0.42 * outside / warningDistance;
      drawAirborneSprite(moth.vx > 0 ? 85 : width - 85, Math.max(148, y), moth.phase, moth.vx, moth.kind, art.airborne, 66);
      ctx.restore();
    }
    if (y < -80 || y > height + 80) continue;
    drawMoth(moth.x, y + Math.sin(moth.phase) * 6, moth.phase, moth.vx, moth.kind);
  }
  drawCrates();
  drawEffects();
  if (cameraY < 90 && !sceneAssets[selectedTheme]) drawLaunchPad(cat.x, worldToScreenY(GROUND_Y) + 2);
  drawProgressEffects();
  drawCat(cat.x, worldToScreenY(cat.y), cat.vx, cat.vy);
}

function drawGroundCatScene(): void {
  if (!sceneAssets[selectedTheme]) drawLaunchPad(width / 2, worldToScreenY(GROUND_Y) + 2);
  drawCat(width / 2, worldToScreenY(GROUND_Y), 0, 0);
}

function drawLaunchPad(x: number, y: number): void {
  ctx.save();
  const gx = x;
  const gy = y + 2;
  if (baseSeason(selectedTheme) === 'winter') {
    const g = ctx.createRadialGradient(gx, gy + 2, 10, gx, gy + 2, 90);
    g.addColorStop(0, 'rgba(252,254,255,.98)');
    g.addColorStop(0.62, 'rgba(215,233,244,.92)');
    g.addColorStop(1, 'rgba(150,188,208,.68)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(gx, gy + 12, 94, 22, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    ctx.beginPath(); ctx.ellipse(gx - 24, gy + 9, 24, 6, -0.18, 0, TAU); ctx.ellipse(gx + 24, gy + 13, 22, 5, 0.14, 0, TAU); ctx.fill();
  } else if (baseSeason(selectedTheme) === 'spring') {
    ctx.fillStyle = 'rgba(139,207,119,.95)';
    ctx.beginPath(); ctx.ellipse(gx, gy + 12, 94, 23, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(171,225,246,.52)'; ctx.beginPath(); ctx.ellipse(gx - 18, gy + 12, 32, 8, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffd1ea';
    for (let i = 0; i < 8; i++) { const px = gx - 48 + i * 13; const py = gy + 2 + (i % 3) * 3; ctx.beginPath(); ctx.arc(px, py, 5, 0, TAU); ctx.fill(); }
  } else if (baseSeason(selectedTheme) === 'summer') {
    ctx.fillStyle = 'rgba(145,200,86,.96)';
    ctx.beginPath(); ctx.ellipse(gx, gy + 14, 96, 22, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#f4d56d';
    for (let i = 0; i < 6; i++) { const px = gx - 42 + i * 17; const py = gy + 5 + Math.sin(i) * 2; ctx.beginPath(); ctx.arc(px, py, 4.5, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgba(245,239,192,.30)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(gx, gy + 11, 72, Math.PI * 0.15, Math.PI * 0.9); ctx.stroke();
  } else {
    ctx.fillStyle = 'rgba(207,127,55,.94)';
    ctx.beginPath(); ctx.ellipse(gx, gy + 14, 96, 22, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#d58b41';
    for (let i = 0; i < 8; i++) { const px = gx - 44 + i * 13; const py = gy + 7 + (i % 2) * 2; ctx.beginPath(); ctx.ellipse(px, py, 8, 3, Math.sin(i), 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#7b5624'; ctx.beginPath(); ctx.arc(gx + 24, gy + 2, 7, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
