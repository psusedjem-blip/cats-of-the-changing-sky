// World selection, run lifecycle, and playable-art readiness.

function loadSelectedThemeArt(theme: ThemeName): void {
  loadSceneAssets(theme);
  loadInteractionAssets(theme);
  loadContinuousSeason(theme);
  loadUpperRealm(theme);
  loadFestivalBed(theme);
  if (selectedForm === 'kitten') loadKittenMotionArt(selectedCharacter);
}

function selectedArtLoading(): boolean {
  const adultMotionLoading = selectedCharacter === 'zima'
    ? !spriteImage.complete || !zimaWalkSixtyFourImage.complete
      || Object.values(zimaMotionImages).some(image => !image.complete)
    : companionArtState[selectedCharacter] === 'loading'
      || !companionWalkSixtyFour[selectedCharacter].complete
      || Object.values(companionMotionKeys[selectedCharacter]).some(image => !image.complete)
      || Object.values(companionContactArt[selectedCharacter]).some(image => !image.complete);
  return interactionAssetState[selectedTheme] === 'loading' || sceneAssetState[selectedTheme] === 'loading'
    || continuousState[selectedTheme] === 'loading'
    || upperRealmArt[selectedTheme].state === 'loading'
    || (selectedForm === 'kitten' ? !kittenLiftArt.complete || !kittenArt[selectedCharacter].complete || !kittenPoseArt[selectedCharacter].complete
      || !kittenAirArt[selectedCharacter].complete || !kittenWalkArt[selectedCharacter].complete
      || KITTEN_AIR_FAMILIES.some(family => !kittenMotionArt[selectedCharacter]?.[family].complete)
      : adultMotionLoading);
}

function releaseFestivalAssets(theme: ThemeName): void {
  if (!isUnlockableWorld(theme)) return;
  // Keep only the active festival's large paintings decoded during long play.
  if (continuousState[theme] !== 'loading' && continuousState[theme] !== 'idle') {
    const art = seasonContinuousArt[theme];
    art.world = new Image(); art.upper = new Image(); art.starfield = new Image();
    continuousState[theme] = 'idle';
  }
  if (sceneAssetState[theme] !== 'loading') { delete sceneAssets[theme]; sceneAssetState[theme] = 'idle'; }
  if (interactionAssetState[theme] !== 'loading') { delete interactionAssets[theme]; interactionAssetState[theme] = 'idle'; }
  if (upperRealmArt[theme].state !== 'loading') {
    upperRealmArt[theme] = { mid: new Image(), high: new Image(), bridge: new Image(), state: 'idle' };
    delete upperFootholdArt[theme];
  }
  delete THEME_ART[theme];
  delete festivalBedArt[theme];
}

function setTheme(theme: ThemeName): void {
  if (!festivalUnlocked(theme)) return;
  if (selectedTheme !== theme) {
    releasePreparedSeason(selectedTheme);
    releaseFestivalAssets(selectedTheme);
  }
  selectedTheme = theme;
  loadSelectedThemeArt(theme);
  refreshProgressUi();
  scarfArtCache.clear();
  companionTintCache.clear();
  localStorage.setItem('zima-skybells-theme', theme);
  rebuildBackdrop();
  prepareUpperTerrain(theme);
  resetMusicForTheme();
}

function chooseTheme(theme: ThemeName): void {
  if (isUnlockableWorld(theme) && !festivalUnlocked(theme)) {
    if (!unlockFestival(theme)) {
      const feedback = document.querySelector<HTMLElement>('#unlock-feedback');
      if (feedback) feedback.textContent = `${THEME_META[theme].label} needs ${WORLD_CATALOG[theme].unlockCost} fish. You have ${progress.fish}.`;
      return;
    }
    const feedback = document.querySelector<HTMLElement>('#unlock-feedback');
    if (feedback) feedback.textContent = `${THEME_META[theme].label} unlocked!`;
  }
  setTheme(theme);
}

function setGameMode(mode: GameMode): void {
  selectedMode = mode;
  localStorage.setItem('zima-skybells-mode', mode);
}

function setCharacter(character: CharacterId, form: 'adult' | 'kitten'): void {
  if (form === 'kitten' && !kittenUnlocked(character)) {
    if (!unlockKitten(character)) {
      const feedback = document.querySelector<HTMLElement>('#unlock-feedback');
      if (feedback) feedback.textContent = `Kitten ${CHARACTER_META[character].name} needs ${KITTEN_COST[character]} fish. You have ${progress.fish}.`;
      return;
    }
    const feedback = document.querySelector<HTMLElement>('#unlock-feedback');
    if (feedback) feedback.textContent = `Kitten ${CHARACTER_META[character].name} unlocked!`;
  }
  if (selectedCharacter !== character) {
    scarfArtCache.clear();
    companionTintCache.clear();
  }
  if (selectedCharacter !== character || selectedForm !== form) releaseCharacterFrames();
  selectedCharacter = character;
  selectedForm = form;
  for (const loaded of CHARACTER_ORDER) {
    if (form !== 'kitten' || loaded !== character) delete kittenMotionArt[loaded];
  }
  if (form === 'kitten') loadKittenMotionArt(character);
  localStorage.setItem('zima-skybells-character', character);
  localStorage.setItem('zima-skybells-form', form);
}

function returnToTitle(): void {
  if (state === 'playing' || state === 'falling' || state === 'zenGrounded') recordScore();
  state = 'title';
  paused = false;
  syncMasterAudio(paused);
  scoreboardOpen = false;
  keys.clear();
  inputMode = 'none';
  launchBuffer = 0;
  bounceHold = 0;
  pendingBounce = 0;
  contactAnimHold = 0;
  cameraY = 0;
  backdropCameraY = 0;
  descentBlend = 0;
  score = 0n;
  scoreBase = 0n;
  scoreMultiplierBonus = 0n;
  bellCount = 0;
  mothCount = 0;
  multiplier = 1;
  expeditionStage = 0;
  expeditionCheckpointY = 0;
  expeditionFootholdY = 0;
  expeditionFootholdX = 0;
  expeditionRetries = 0;
  expeditionEndingAt = 0;
  message = '';
  messageTimer = 0;
  cat.x = width / 2;
  cat.prevX = cat.x;
  cat.y = GROUND_Y;
  cat.prevY = GROUND_Y;
  cat.vx = 0;
  cat.vy = 0;
  groundMarks = [];
  groundTravel = 0;
  nextGroundStep = 38;
  setAnimState('idle');
  if (!festivalUnlocked(selectedTheme)) setTheme(baseSeason(selectedTheme));
}

function setReadyState(): void {
  state = 'ready';
  score = 0n;
  scoreBase = 0n;
  scoreMultiplierBonus = 0n;
  bellCount = 0;
  mothCount = 0;
  multiplier = 1;
  expeditionStage = 0;
  expeditionCheckpointY = 0;
  expeditionFootholdY = 0;
  expeditionFootholdX = 0;
  expeditionRetries = 0;
  expeditionEndingAt = 0;
  animState = 'idle';
  animStateTime = 0;
  contactAnimHold = 0;
  cameraShake = 0;
  nextBonusBell = 18;
  bounceHold = 0;
  fieldDrop = 0;
  bounceChain = 0;
  pendingBounce = 0;
  paused = false;
  syncMasterAudio(paused);
  highestY = 0;
  descentPeakY = GROUND_Y;
  descentBlend = 0;
  cameraY = 0;
  backdropCameraY = 0;
  message = '';
  messageTimer = 0;
  launchBuffer = 0;
  cat.x = width / 2;
  cat.prevX = cat.x;
  cat.y = GROUND_Y;
  cat.prevY = cat.y;
  cat.vx = 0;
  cat.vy = 0;
  cat.facing = 1;
  turnFrom = 1;
  turnTime = TURN_DURATION;
  cat.landedFlash = 0;
  bells = [];
  moths = [];
  sparks = [];
  groundMarks = [];
  groundTravel = 0;
  nextGroundStep = 38;
  groundStepSide = 1;
  generateInitialPath();
}

function resetGame(): void {
  gameSeed = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
  startProgressRun();
  setReadyState();
}

function launchRun(): void {
  if (state !== 'ready' && state !== 'zenGrounded' && state !== 'expeditionCheckpoint') return;
  incrementAchievement('launches');
  if (state === 'ready') {
    incrementAchievement('runs');
    const worldTrack: Partial<Record<ThemeName, string>> = {
      winter: 'winter', spring: 'spring', summer: 'summer', autumn: 'autumn',
      'great-yarn-tangle': 'yarn', 'turtleback-world': 'turtle',
      'cat-lockup-expedition': 'lockup', 'moonlit-aquarium': 'aquarium',
    };
    if (worldTrack[selectedTheme]) incrementAchievement(worldTrack[selectedTheme]!);
    noteAchievementChoice('cats', selectedCharacter);
    noteAchievementChoice('modes', `${selectedTheme}:${selectedMode}`);
  }
  beginLaunchProgress();
  state = 'playing';
  const firstBell = bells.find(b => !b.touched && bellTop(b) > cat.y + 70);
  cat.vy = firstBell ? jumpVelocityFor(cat.y, cat.x, firstBell) : PHYS.firstBounce;
  if (runCampBoost) cat.vy = Math.min(1600, cat.vy + 80);
  cat.prevY = cat.y;
  descentPeakY = cat.y;
  setAnimState('launch');
  ensureAudio();
  resumeAudioContext();
  ping(523.25, 0.05, 0.10, 'sine');
}

function queueLaunch(): void {
  if (state === 'ready' || state === 'zenGrounded' || state === 'expeditionCheckpoint') {
    launchBuffer = 0.12;
  }
}

function activate(): void {
  if (state === 'title' || state === 'gameover' || state === 'expeditionComplete') {
    if (selectedArtLoading()) return;
    resetGame();
    return;
  }
  if (state === 'ready' || state === 'zenGrounded' || state === 'expeditionCheckpoint') {
    queueLaunch();
    return;
  }
  ensureAudio();
  resumeAudioContext();
}
