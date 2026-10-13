// Browser input binding for the single-bundle runtime.
function bindGameInput(): void {
window.addEventListener('resize', resize);
canvas.addEventListener('pointermove', e => { mouseX = e.clientX; pointerActive = true; inputMode = 'mouse'; });
canvas.addEventListener('pointerleave', () => { pointerActive = false; if (inputMode === 'mouse') inputMode = 'none'; });
canvas.addEventListener('pointerdown', e => {
  e.preventDefault();
  if (scoreboardOpen) {
    const tab = scoreboardModeRects.find(item => pointInRect(e.clientX, e.clientY, item.rect));
    if (tab) { scoreboardMode = tab.mode; scoreboardPage = 0; return; }
    if (pointInRect(e.clientX, e.clientY, scoreboardPrevRect)) { scoreboardPage = Math.max(0, scoreboardPage - 1); return; }
    if (pointInRect(e.clientX, e.clientY, scoreboardNextRect)) { scoreboardPage = Math.min(scoreboardPageCount - 1, scoreboardPage + 1); return; }
    scoreboardOpen = false;
    return;
  }
  mouseX = e.clientX;
  if (state !== 'title' && pointInRect(e.clientX, e.clientY, menuRect)) {
    if (state === 'gameover' || state === 'expeditionComplete') returnToTitle();
    else openProgressDialog('settings-overlay');
    return;
  }
  if (state === 'title') {
    const x = e.clientX;
    const y = e.clientY;
    for (const card of themeCardRects) {
      if (pointInRect(x, y, card.rect)) { chooseTheme(card.theme); return; }
    }
    for (const card of modeCardRects) {
      if (pointInRect(x, y, card.rect)) { setGameMode(card.mode); return; }
    }
    if (pointInRect(x, y, titleStartRect)) { activate(); return; }
  }
  if (state === 'ready' || state === 'zenGrounded' || state === 'expeditionCheckpoint') queueLaunch();
  else activate();
});
window.addEventListener('keydown', e => {
  const inUi = (e.target as Element | null)?.closest?.('.ui-overlay');
  if (LOCAL_TEST_BUILD && e.ctrlKey && e.altKey && e.code === 'KeyT') {
    e.preventDefault();
    devMode = !devMode;
    if (!devMode) { devFlight = false; devFish = 0; restoreTestPurchases(); }
    if (!devMode && state === 'title' && !festivalUnlocked(selectedTheme)) setTheme(baseSeason(selectedTheme));
    if (!devMode && selectedForm === 'kitten' && !kittenUnlocked(selectedCharacter)) setCharacter(selectedCharacter, 'adult');
    if (state !== 'title') runDebugged = true;
    lastMenuUi = '';
    refreshProgressUi();
    const feedback = document.querySelector<HTMLElement>('#unlock-feedback');
    if (feedback) feedback.textContent = devMode ? 'Local test mode on. Festival locks are bypassed.' : 'Local test mode off.';
    return;
  }
  if (e.code === 'Escape') {
    e.preventDefault();
    if (document.querySelector('.dialog-overlay:not([hidden])')) closeProgressDialogs();
    else if (scoreboardOpen) closeScoreboard();
    else returnToTitle();
    return;
  }
  if (scoreboardOpen && e.code === 'Tab' && boardOverlay) {
    const controls = Array.from(boardOverlay.querySelectorAll<HTMLElement>('button:not(:disabled), [tabindex="0"]'));
    if (controls.length) {
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); return; }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); return; }
    }
  }
  if (inUi && e.code !== 'KeyL') return;
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space'].includes(e.code)) e.preventDefault();
  if (e.code === 'KeyL') {
    if (scoreboardOpen) closeScoreboard(); else openScoreboard();
    return;
  }
  if (scoreboardOpen) {
    if (e.code === 'ArrowDown' || e.code === 'PageDown') scoreboardPage = Math.min(scoreboardPageCount - 1, scoreboardPage + 1);
    if (e.code === 'ArrowUp' || e.code === 'PageUp') scoreboardPage = Math.max(0, scoreboardPage - 1);
    if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
      const index = GAME_MODES.indexOf(scoreboardMode);
      scoreboardMode = GAME_MODES[(index + (e.code === 'ArrowRight' ? 1 : GAME_MODES.length - 1)) % GAME_MODES.length];
      scoreboardPage = 0;
    }
    return;
  }
  keys.add(e.code);
  if (LOCAL_TEST_BUILD && devMode && e.code === 'KeyF') {
    e.preventDefault();
    devFlight = !devFlight;
    runDebugged = true;
    bounceHold = 0; pendingBounce = 0;
    if (devFlight && state === 'falling') state = 'playing';
    return;
  }
  if (e.code === 'KeyP') { togglePause(); return; }
  if (e.code === 'KeyM') { toggleMute(paused); return; }
  if (e.code === 'KeyR') { if (state === 'playing' || state === 'falling' || state === 'zenGrounded') recordScore(); resetGame(); return; }
  if (state === 'title') {
    let idx = THEME_ORDER.indexOf(selectedTheme);
    if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'ArrowRight' || e.code === 'KeyD') {
      const step = e.code === 'ArrowLeft' || e.code === 'KeyA' ? -1 : 1;
      do { idx = (idx + step + THEME_ORDER.length) % THEME_ORDER.length; } while (!festivalUnlocked(THEME_ORDER[idx]));
      setTheme(THEME_ORDER[idx]); return;
    }
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'ArrowDown' || e.code === 'KeyS') {
      const index = GAME_MODES.indexOf(selectedMode);
      const delta = e.code === 'ArrowUp' || e.code === 'KeyW' ? GAME_MODES.length - 1 : 1;
      setGameMode(GAME_MODES[(index + delta) % GAME_MODES.length]); return;
    }
    if (['Space', 'Enter'].includes(e.code)) { activate(); return; }
  }
  if (paused) return;
  if (['Space', 'Enter'].includes(e.code)) {
    activate();
  }
});
window.addEventListener('keyup', e => {
  keys.delete(e.code);
  if (!keys.has('ArrowLeft') && !keys.has('ArrowRight') && !keys.has('KeyA') && !keys.has('KeyD')) {
    if (inputMode === 'keyboard') inputMode = 'none';
  }
});

}
