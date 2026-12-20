// Simulation tick, animation-state transitions, and pause/audio coordination.
const TOP_CONTACT_SECONDS = 0.045;
const AIR_CONTACT_SECONDS = 0.06;
let launchStartSpeed = 1180;
function launchPhase(vy: number): number {
  return Math.max(0, Math.min(1, (launchStartSpeed - vy) / (launchStartSpeed - 620)));
}
function contactPhase(): number {
  if (animState !== 'land') return Math.min(1, animStateTime / AIR_CONTACT_SECONDS);
  // Hold the compression key across the first visible 60 Hz sample. The
  // bell still releases at exactly the same simulation time.
  const phase = Math.min(1, animStateTime / TOP_CONTACT_SECONDS);
  if (phase < 1 / 3) return phase * 1.5;
  if (phase < 0.56) return 0.5;
  return 0.5 + (phase - 0.56) * 0.5 / 0.44;
}
function setAnimState(next: AnimState): void {
  if (animState === next) return;
  if (next === 'launch') launchStartSpeed = Math.max(621, cat.vy);
  animState = next;
  animStateTime = 0;
}

function updateAnimState(dt: number): void {
  animStateTime += dt;
  if (state === 'title') { setAnimState('idle'); return; }
  if (state === 'gameover' || state === 'zenGrounded' || state === 'expeditionCheckpoint' || state === 'expeditionComplete') {
    if ((state === 'zenGrounded' || state === 'expeditionCheckpoint') && launchBuffer > 0) {
      setAnimState('crouch');
      return;
    }
    if (animState === 'groundLand' && animStateTime < 0.25) return;
    if ((state === 'zenGrounded' || state === 'expeditionCheckpoint') && Math.abs(cat.vx) > 38) setAnimState('walk');
    else setAnimState('idle');
    return;
  }
  if (bounceHold > 0) return;
  if (contactAnimHold > 0) {
    contactAnimHold = Math.max(0, contactAnimHold - dt);
    if (contactAnimHold > 0) return;
  }
  if (state === 'ready') {
    if (launchBuffer > 0) setAnimState('crouch');
    else if (animState === 'walk' ? Math.abs(cat.vx) > 14 : Math.abs(cat.vx) > 38) setAnimState('walk');
    else setAnimState('idle');
    return;
  }
  if (cat.landedFlash > 0.01) { setAnimState('land'); return; }
  if (cat.vy > 620) setAnimState('launch');
  else if (cat.vy > 170) setAnimState('rise');
  else if (cat.vy > -120) setAnimState('apex');
  else setAnimState('fall');
}

function togglePause(): void {
  if (state !== 'playing' && state !== 'falling' && state !== 'ready') return;
  clearSteering();
  paused = !paused;
  syncMasterAudio(paused);
  if (!paused) resumeMusicClock();
}

function currentMusicContext(): MusicContext {
  return {
    theme: selectedTheme,
    altitude: cameraY,
    verticalVelocity: cat.vy,
    state,
    descentDistance: descentPeakY - cat.y,
    viewportHeight: height,
    chapter: chapterBandAt(cameraY),
  };
}

function update(dt: number): void {
  if (scoreboardOpen || paused) return;
  updateProgressEffects(dt);
  elapsed += dt;
  updateSnow(dt);
  updateMusic(currentMusicContext());
  if (messageTimer > 0) messageTimer -= dt;
  if (cat.landedFlash > 0) cat.landedFlash -= dt;
  updateEffects(dt);
  if (cameraShake > 0) cameraShake = Math.max(0, cameraShake - dt);
  if (state === 'playing') {
    const fallSpeed = 86 + Math.min(110, bellCount * 0.65);
    fieldDrop += fallSpeed * dt;
  }

  if (launchBuffer > 0) {
    launchBuffer = Math.max(0, launchBuffer - dt);
    if (launchBuffer === 0) launchRun();
  }
  updateAnimState(dt);
  if (state === 'title' || state === 'gameover' || state === 'expeditionComplete') return;

  cat.prevX = cat.x;
  cat.prevY = cat.y;

  let desired = 0;
  const left = keys.has('ArrowLeft') || keys.has('KeyA');
  const right = keys.has('ArrowRight') || keys.has('KeyD');
  if (left || right) inputMode = 'keyboard';
  if (left !== right) {
    desired = left ? -PHYS.maxSpeed : PHYS.maxSpeed;
  } else if (inputMode === 'mouse' && pointerActive) {
    const dx = mouseX - cat.x;
    desired = Math.max(-PHYS.maxSpeed, Math.min(PHYS.maxSpeed, dx * 6.5));
    if (Math.abs(dx) < 18) desired = 0;
  }

  if (progress.movement === 'windstep') desired *= 1.08;
  if (progress.movement === 'softstep' && (keys.has('ShiftLeft') || keys.has('ShiftRight'))) desired *= 0.45;
  if (runEchoTime > 0) desired *= 1.14;
  cat.vx = desired;
  if (Math.abs(cat.vx) > 42) {
    const nextFacing = cat.vx >= 0 ? 1 : -1;
    if (nextFacing !== cat.facing) {
      turnFrom = turnTime < TURN_DURATION / 2 ? turnFrom : cat.facing;
      cat.facing = nextFacing;
      turnTime = turnFrom === nextFacing ? TURN_DURATION : 0;
    }
  }
  turnTime = Math.min(TURN_DURATION, turnTime + dt);

  if (state === 'ready' || state === 'zenGrounded' || state === 'expeditionCheckpoint') {
    cat.y = state === 'expeditionCheckpoint' ? expeditionCheckpointY : GROUND_Y;
    cat.x += cat.vx * dt;
    const halfW = CAT_EDGE_MARGIN;
    if (cat.x < halfW) cat.x = halfW;
    if (cat.x > width - halfW) cat.x = width - halfW;
    if (cat.y === GROUND_Y) updateGroundTravel(Math.abs(cat.x - cat.prevX));
    else {
      // Keep paws on the flat portion of the painted shelf. Walk by actual
      // travel, without emitting village tracks or walking against an edge.
      const reach = footholdWidth() * 0.20;
      cat.x = Math.max(expeditionFootholdX - reach, Math.min(expeditionFootholdX + reach, cat.x));
      if (cat.x === cat.prevX) cat.vx = 0;
      groundTravel += Math.abs(cat.x - cat.prevX);
      nextGroundStep = groundTravel + 38;
    }
    return;
  }

  if (LOCAL_TEST_BUILD && devMode && devFlight) {
    runDebugged = true;
    state = 'playing';
    const up = keys.has('KeyW') || keys.has('ArrowUp');
    const down = keys.has('KeyS') || keys.has('ArrowDown');
    cat.vy = (Number(up) - Number(down)) * 1500;
    cat.x = Math.max(CAT_EDGE_MARGIN, Math.min(width - CAT_EDGE_MARGIN, cat.x + cat.vx * dt));
    cat.y = Math.max(GROUND_Y, cat.y + cat.vy * dt);
    highestY = Math.max(highestY, cat.y);
    descentPeakY = Math.max(descentPeakY, cat.y);
    cameraY += (Math.max(0, cat.y - height * 0.43) - cameraY) * Math.min(1, dt * 9);
    extendPath();
    return;
  }

  highestY = Math.max(highestY, cat.y);
  if (state === 'playing' && cat.vy >= 0) descentPeakY = cat.y;

  if (bounceHold > 0) {
    bounceHold = Math.max(0, bounceHold - dt);
    cat.vy = 0;
    cat.x += cat.vx * dt * 0.25;
    if (bounceHold <= 0 && pendingBounce > 0) {
      cat.vy = pendingBounce;
      pendingBounce = 0;
      cat.landedFlash = 0;
      // The bounce is already moving upward. End the top-contact pose with
      // the physical hold so the cat does not climb in a landing silhouette.
      contactAnimHold = 0;
      setAnimState('launch');
    } else {
      const holdCamera = Math.max(0, cat.y - height * 0.43);
      cameraY += (holdCamera - cameraY) * Math.min(1, dt * 7.0);
      extendPath();
      return;
    }
  }

  const sustainedDescent = (state === 'falling' || state === 'playing'
    && cat.vy < 0 && cat.y < descentPeakY - height * 0.43 - 150);
  descentBlend = sustainedDescent ? Math.min(1, descentBlend + dt / 0.65)
    : Math.max(0, descentBlend - dt * 4);
  const fallCap = 1900 + (descentSpeedLimit(cat.y) - 1900) * chapterEase(descentBlend);
  cat.vy = Math.max(-fallCap * (runSoftfallTime > 0 ? 0.92 : 1), cat.vy + PHYS.gravity * dt);
  cat.x += cat.vx * dt;
  cat.y += cat.vy * dt;
  highestY = Math.max(highestY, cat.y);

  const halfW = CAT_EDGE_MARGIN;
  if (cat.x < halfW) { cat.x = halfW; cat.vx = 0; }
  if (cat.x > width - halfW) { cat.x = width - halfW; cat.vx = 0; }

  if (state === 'playing') {
    // Credit this step's height before reaching the summit can end the run.
    updateAltitudeRewards();
    checkBellContacts();
    checkMoths();
    updateCrates();
    if (selectedMode === 'expedition') {
      advanceExpedition();
      if ((state as GameState) === 'expeditionComplete') return;
    }

    const targetCamera = Math.max(0, cat.y - height * 0.43);
    cameraY += (targetCamera - cameraY) * Math.min(1, dt * (sustainedDescent ? 7.5 : 7.0));
    keepRisingCatVisible();
    extendPath();

    if (selectedMode === 'classic' && cat.y <= GROUND_Y) {
      cat.y = GROUND_Y;
      cat.vy = 0;
      cameraY = 0;
      if (!tryCatBedRescue()) finishGame();
      return;
    }
    if (selectedMode === 'expedition' && cat.y <= expeditionCheckpointY) {
      settleExpeditionCheckpoint();
      return;
    }
    if (selectedMode !== 'zen' && cat.y < descentPeakY - height * 0.43 - 150 && cat.vy < 0) beginLongFall();
    if (cat.vy < 0) keepFallingCatVisible();
    if (selectedMode === 'zen' && cat.y <= GROUND_Y) {
      settleZenGround();
    }
  } else if (state === 'falling') {
    const previousContacts = bellCount + mothCount;
    checkBellContacts();
    checkMoths();
    updateCrates();
    if (bellCount + mothCount > previousContacts) {
      state = 'playing';
      descentPeakY = cat.y;
      extendPath();
      return;
    }
    const targetCamera = Math.max(0, cat.y - height * 0.43);
    cameraY += (targetCamera - cameraY) * Math.min(1, dt * 7.5);
    keepFallingCatVisible();
    if (selectedMode === 'expedition' && cat.y <= expeditionCheckpointY) {
      settleExpeditionCheckpoint();
      return;
    }
    if (cat.y <= GROUND_Y) {
      cat.y = GROUND_Y;
      cat.vy = 0;
      cameraY = 0;
      if (!tryCatBedRescue()) finishGame();
    }
  }
}
