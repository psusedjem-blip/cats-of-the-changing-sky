// Menu, carousel, scoreboard, and their DOM wiring.
function openScoreboard(): void {
  if (document.querySelector('.dialog-overlay:not([hidden])')) return;
  scoreboardMode = selectedMode;
  scoreboardPage = 0;
  clearSteering();
  scoreboardOpen = true;
  syncMasterAudio(true);
  syncDomUi();
  document.querySelector<HTMLButtonElement>('#close-scores')?.focus();
}

function closeScoreboard(): void {
  scoreboardOpen = false;
  syncMasterAudio(paused);
  if (!paused) resumeMusicClock();
  syncDomUi();
  if (state === 'title') document.querySelector<HTMLButtonElement>('#open-scores')?.focus();
  else canvas.focus();
}

let lastMenuUi = '';
let lastBoardUi = '';
let lastHotbarContext = '';
let worldCarouselStart = 0;
const WORLDS_PER_PAGE = 3;
function revealSelectedWorld(): void {
  const index = THEME_ORDER.indexOf(selectedTheme);
  worldCarouselStart = Math.max(index - WORLDS_PER_PAGE + 1, Math.min(index, worldCarouselStart));
  syncWorldCarousel();
}
function syncWorldCarousel(): void {
  const cards = Array.from(document.querySelectorAll<HTMLButtonElement>('#season-options [data-season]'));
  cards.forEach((card, index) => { card.hidden = index < worldCarouselStart || index >= worldCarouselStart + WORLDS_PER_PAGE; });
  const prev = document.querySelector<HTMLButtonElement>('#world-prev');
  const next = document.querySelector<HTMLButtonElement>('#world-next');
  if (prev) prev.disabled = worldCarouselStart === 0;
  if (next) next.disabled = worldCarouselStart >= THEME_ORDER.length - WORLDS_PER_PAGE;
}
function syncDomUi(): void {
  const devControls = document.querySelector<HTMLElement>('#dev-controls');
  if (devControls) devControls.hidden = !(LOCAL_TEST_BUILD && devMode);
  const devStatus = document.querySelector<HTMLElement>('#dev-status');
  if (devStatus) {
    devStatus.hidden = !(LOCAL_TEST_BUILD && devMode);
    devStatus.textContent = `LOCAL TEST · ${devFlight ? 'FLIGHT ON (W/S)' : 'F: FLIGHT'} · ${devFish} test fish`;
  }
  const inventory = document.querySelector<HTMLElement>('#powerup-bar');
  if (inventory) inventory.hidden = state === 'title';
  const inventoryStatus = document.querySelector<HTMLElement>('#powerup-status');
  if (inventoryStatus) inventoryStatus.hidden = state === 'title';
  const hotbarContext = `${state}|${selectedMode}|${expeditionCheckpointY}`;
  if (hotbarContext !== lastHotbarContext) { lastHotbarContext = hotbarContext; refreshProgressUi(); }
if (menuOverlay) {
    menuOverlay.hidden = state !== 'title' || scoreboardOpen;
    const signature = `${selectedTheme}|${selectedMode}|${selectedCharacter}|${selectedForm}|${bestForMode()}|${selectedArtLoading()}|${progress.fish}|${progress.unlockedFestivals.join(',')}|${progress.unlockedKittens.join(',')}|${devMode}`;
    if (signature !== lastMenuUi) {
      lastMenuUi = signature;
      menuOverlay.style.setProperty('--accent', themeMeta().accent);
      menuOverlay.querySelectorAll<HTMLButtonElement>('[data-season]').forEach(button => {
        const theme = button.dataset.season as ThemeName;
        const locked = !festivalUnlocked(theme);
        button.setAttribute('aria-pressed', String(theme === selectedTheme));
        button.classList.toggle('locked', locked);
        button.setAttribute('aria-label', locked ? `${THEME_META[theme].label}. Unlock for ${WORLD_CATALOG[theme].unlockCost} fish.` : THEME_META[theme].label);
        const price = button.querySelector<HTMLElement>('.world-price');
        if (price) price.textContent = locked ? `${WORLD_CATALOG[theme].unlockCost} fish` : 'Unlocked';
      });
      menuOverlay.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach(button =>
        button.setAttribute('aria-pressed', String(button.dataset.mode === selectedMode)));
      menuOverlay.querySelectorAll<HTMLButtonElement>('[data-character]').forEach(button => {
        const character = button.dataset.character as CharacterId;
        const kitten = button.dataset.form === 'kitten';
        const locked = kitten && !kittenUnlocked(character);
        button.setAttribute('aria-pressed', String(character === selectedCharacter && (kitten ? 'kitten' : 'adult') === selectedForm));
        button.classList.toggle('locked', locked);
        const hint = button.querySelector('small');
        if (kitten) {
          const name = `kitten ${CHARACTER_META[character].name}`;
          button.setAttribute('aria-label', locked ? `Unlock ${name} for ${KITTEN_COST[character]} fish.` : `Play as ${name}`);
          if (hint) hint.textContent = locked ? `${KITTEN_COST[character]} fish` : 'Unlocked';
        }
      });
      const desc = menuOverlay.querySelector<HTMLElement>('#menu-description');
      if (desc) desc.textContent = `${selectedForm === 'kitten' ? 'Kitten ' : ''}${CHARACTER_META[selectedCharacter].name} explores ${themeMeta().subtitle.toLowerCase()}. ${selectedMode === 'expedition' ? 'Reach the summit through two base camps.' : selectedMode === 'zen' ? 'Land safely and launch again with your score.' : 'Keep the chain alive for your best climb.'}`;
      const best = menuOverlay.querySelector<HTMLElement>('#menu-best');
      if (best) best.textContent = `${selectedMode.toUpperCase()} best: ${formatScore(bestForMode())}`;
      const start = menuOverlay.querySelector<HTMLButtonElement>('#start-game');
      if (start) {
        const unavailable = selectedForm === 'kitten' ? (kittenLiftArt.complete && !kittenLiftArt.naturalWidth)
          || (kittenArt[selectedCharacter].complete && !kittenArt[selectedCharacter].naturalWidth)
          || (kittenPoseArt[selectedCharacter].complete && !kittenPoseArt[selectedCharacter].naturalWidth)
          || (kittenAirArt[selectedCharacter].complete && !kittenAirArt[selectedCharacter].naturalWidth)
          || (kittenWalkArt[selectedCharacter].complete && !kittenWalkArt[selectedCharacter].naturalWidth)
          || KITTEN_AIR_FAMILIES.some(family => {
            const image = kittenMotionArt[selectedCharacter]?.[family];
            return !!image?.complete && !image.naturalWidth;
          })
          : selectedCharacter !== 'zima' && companionArtState[selectedCharacter] === 'failed';
        start.disabled = selectedArtLoading() || unavailable || (selectedForm === 'kitten'
          && (!kittenArt[selectedCharacter].naturalWidth || !kittenPoseArt[selectedCharacter].naturalWidth
            || !kittenAirArt[selectedCharacter].naturalWidth || !kittenWalkArt[selectedCharacter].naturalWidth
            || KITTEN_AIR_FAMILIES.some(family => !kittenMotionArt[selectedCharacter]?.[family].naturalWidth)));
        start.textContent = unavailable ? 'Cat art unavailable' : selectedArtLoading() ? 'Loading art…' : 'Start climb';
      }
    }
  }
  if (boardOverlay) {
    boardOverlay.hidden = !scoreboardOpen;
    const signature = `${scoreboardOpen}|${scoreboardMode}|${score}|${scoreHistory.length}|${bestForMode(scoreboardMode)}`;
    if (scoreboardOpen && signature !== lastBoardUi) {
      lastBoardUi = signature;
      boardOverlay.style.setProperty('--accent', themeMeta().accent);
      boardOverlay.querySelectorAll<HTMLButtonElement>('[data-board-mode]').forEach(button =>
        button.setAttribute('aria-pressed', String(button.dataset.boardMode === scoreboardMode)));
      const summary = boardOverlay.querySelector<HTMLElement>('#board-summary');
      if (summary) {
        summary.replaceChildren();
        const line = (label: string, value: string): void => {
          const p = document.createElement('p');
          const strong = document.createElement('strong');
          strong.textContent = `${label}: `;
          p.append(strong, document.createTextNode(value));
          summary.append(p);
        };
        line('Standard best', `${formatScore(bestForMode(scoreboardMode))}${bestIsApproximate(scoreboardMode) ? ' (approximate legacy value)' : ''}`);
        line('Equipped best', formatScore(bestEquippedForMode(scoreboardMode)));
        if (scoreboardMode === selectedMode) line('Current', formatScore(score));
        if (legacyBest?.score) line('Legacy best, mode unknown', `${formatScore(legacyBest.score)}${legacyBest.approximate ? ' (approximate)' : ''}`);
      }
      const list = boardOverlay.querySelector<HTMLOListElement>('#board-records');
      if (list) {
        list.replaceChildren();
        const rows = scoreHistory.filter(run => run.mode === scoreboardMode);
        if (!rows.length) {
          const empty = document.createElement('li');
          empty.textContent = 'Finish a run to add a score for this mode.';
          list.append(empty);
        }
        rows.forEach((run, index) => {
          const item = document.createElement('li');
          const meta = document.createElement('span');
          meta.className = 'record-meta';
          meta.textContent = `#${index + 1} · ${run.equipped ? 'EQUIPPED' : 'STANDARD'} · ${run.kitten ? 'Kitten ' : ''}${CHARACTER_META[run.cat].name} · ${run.theme.toUpperCase()} · ${run.bounces} bounces · x${run.multiplier}${run.retries !== undefined ? ` · ${run.retries} retries` : ''}${run.approximate ? ' · approximate' : ''}`;
          const value = document.createElement('span');
          value.className = 'record-score';
          value.textContent = formatScore(run.score);
          item.append(meta, value);
          list.append(item);
        });
      }
    }
  }
}

function initializeMenuUi(): void {
if (menuOverlay) {
  const musicSlider = menuOverlay.querySelector<HTMLInputElement>('#music-level');
  const effectsSlider = menuOverlay.querySelector<HTMLInputElement>('#effects-level');
  if (musicSlider) {
    musicSlider.value = String(Math.round(musicLevel * 100));
    musicSlider.addEventListener('input', () => {
      setMusicLevel(Number(musicSlider.value) / 100);
    });
  }
  if (effectsSlider) {
    effectsSlider.value = String(Math.round(effectsLevel * 100));
    effectsSlider.addEventListener('input', () => {
      setEffectsLevel(Number(effectsSlider.value) / 100);
    });
  }
  const characterOptions = menuOverlay.querySelector<HTMLElement>('#character-options');
  for (const character of CHARACTER_ORDER) {
    const button = document.createElement('button');
    button.type = 'button'; button.dataset.character = character; button.dataset.form = 'adult';
    button.setAttribute('aria-pressed', String(character === selectedCharacter && selectedForm === 'adult'));
    button.setAttribute('aria-label', `Play as ${CHARACTER_META[character].name}`);
    const portrait = document.createElement('img');
    portrait.src = CHARACTER_META[character].portrait;
    portrait.alt = '';
    const name = document.createElement('span'); name.textContent = CHARACTER_META[character].name;
    const hint = document.createElement('small'); hint.textContent = CHARACTER_META[character].hint;
    button.append(portrait, name, hint);
    button.addEventListener('click', () => setCharacter(character, 'adult'));
    characterOptions?.append(button);
  }
  for (const character of CHARACTER_ORDER) {
    const button = document.createElement('button');
    button.type = 'button'; button.dataset.character = character; button.dataset.form = 'kitten';
    button.setAttribute('aria-pressed', String(character === selectedCharacter && selectedForm === 'kitten'));
    const portrait = document.createElement('img'); portrait.src = `assets/characters/${character}/kitten.webp`; portrait.alt = '';
    const name = document.createElement('span'); name.textContent = `Kitten ${CHARACTER_META[character].name}`;
    const hint = document.createElement('small'); hint.textContent = `${KITTEN_COST[character]} fish`;
    button.append(portrait, name, hint);
    button.addEventListener('click', () => setCharacter(character, 'kitten'));
    characterOptions?.append(button);
  }
  const seasonOptions = menuOverlay.querySelector<HTMLElement>('#season-options');
  for (const theme of THEME_ORDER) {
    const button = document.createElement('button');
    button.type = 'button'; button.dataset.season = theme;
    button.setAttribute('aria-pressed', String(theme === selectedTheme));
    const thumb = document.createElement('span'); thumb.className = 'world-thumb';
    const image = document.createElement('img');
    image.src = theme === 'great-yarn-tangle' || theme === 'turtleback-world'
      ? `assets/themes/${theme}/world-v2.webp`
      : theme === 'winter' ? 'assets/themes/winter/winter-continuous-world-v1.webp' : isUnlockableWorld(theme)
      ? `assets/themes/${theme}/world.webp` : `assets/themes/${theme}/${theme}-continuous-world-v1.webp`;
    image.alt = ''; image.loading = 'lazy';
    const price = document.createElement('span'); price.className = 'world-price';
    thumb.append(image, price);
    const name = document.createElement('span'); name.className = 'world-name'; name.textContent = THEME_META[theme].label;
    button.append(thumb, name);
    button.addEventListener('click', () => chooseTheme(theme));
    seasonOptions?.append(button);
  }
  worldCarouselStart = Math.min(Math.max(0, THEME_ORDER.indexOf(selectedTheme) - 1), Math.max(0, THEME_ORDER.length - WORLDS_PER_PAGE));
  syncWorldCarousel();
  menuOverlay.querySelector('#world-prev')?.addEventListener('click', () => {
    worldCarouselStart = Math.max(0, worldCarouselStart - 1); syncWorldCarousel();
  });
  menuOverlay.querySelector('#world-next')?.addEventListener('click', () => {
    worldCarouselStart = Math.min(THEME_ORDER.length - WORLDS_PER_PAGE, worldCarouselStart + 1); syncWorldCarousel();
  });
  const modeOptions = menuOverlay.querySelector<HTMLElement>('#mode-options');
  const modeHints: Record<GameMode, string> = { classic: 'Endless climb', zen: 'Safe landings', expedition: 'Summit quest' };
  for (const mode of GAME_MODES) {
    const button = document.createElement('button');
    button.type = 'button'; button.dataset.mode = mode;
    button.setAttribute('aria-pressed', String(mode === selectedMode));
    const name = document.createElement('span'); name.textContent = mode.toUpperCase();
    const hint = document.createElement('small'); hint.textContent = modeHints[mode];
    button.append(name, hint);
    button.addEventListener('click', () => setGameMode(mode));
    modeOptions?.append(button);
  }
  menuOverlay.querySelector('#start-game')?.addEventListener('click', activate);
  menuOverlay.querySelector('#open-scores')?.addEventListener('click', openScoreboard);
}
if (boardOverlay) {
  const tabs = boardOverlay.querySelector<HTMLElement>('#board-modes');
  for (const mode of GAME_MODES) {
    const button = document.createElement('button');
    button.type = 'button'; button.dataset.boardMode = mode;
    button.textContent = mode.toUpperCase();
    button.addEventListener('click', () => { scoreboardMode = mode; scoreboardPage = 0; });
    tabs?.append(button);
  }
  boardOverlay.querySelector('#close-scores')?.addEventListener('click', closeScoreboard);
}
}
