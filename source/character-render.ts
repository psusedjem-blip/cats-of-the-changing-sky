// Part of the single main.js extension bundle.

function walkPoseBlend(distance: number, spacing: number, count: number, continuous = false): { frame: number; next: number; blend: number } {
  const phase = distance / spacing;
  const frame = Math.floor(phase) % count;
  const fraction = phase - Math.floor(phase);
  // The expanded sheets can advance by more than one cell in a rendered tick.
  // Blend throughout each distance interval so their cadence stays smooth at
  // ordinary walking speed while groundTravel keeps the feet tied to travel.
  const blend = continuous ? fraction * fraction * (3 - 2 * fraction)
    : Math.max(0, (fraction - 0.65) / 0.35);
  return { frame, next: (frame + 1) % count, blend };
}

function spritePoseBlend(phase: number, count: number, loop: boolean): { frame: number; next: number; blend: number } {
  const bounded = Math.max(0, phase);
  const whole = Math.floor(bounded);
  const frame = loop ? whole % count : Math.min(count - 1, whole);
  const next = loop ? (frame + 1) % count : Math.min(count - 1, frame + 1);
  const fraction = bounded - whole;
  return { frame, next, blend: next === frame ? 0 : Math.max(0, (fraction - 0.7) / 0.3) };
}

function currentAnimFrame(): SpriteFrame {
  const spec = animRanges[animState];
  if (animState === 'walk') return atlasFrame(spec.frames[Math.floor(groundTravel / 19) % spec.frames.length]);
  if (animState === 'rise' || animState === 'apex') {
    // These velocity windows end before their timed four-frame loops can finish.
    // Use the full curated sequence as Zima slows through ascent and the crest.
    const upper = animState === 'rise' ? 620 : 170;
    const lower = animState === 'rise' ? 170 : -120;
    const progress = Math.max(0, Math.min(1, (upper - cat.vy) / (upper - lower)));
    const index = Math.min(spec.frames.length - 1, Math.floor(progress * spec.frames.length));
    return atlasFrame(spec.frames[index]);
  }
  const raw = Math.floor(animStateTime * spec.fps);
  const localIndex = spec.loop ? (raw % spec.frames.length) : Math.min(spec.frames.length - 1, raw);
  return atlasFrame(spec.frames[localIndex]);
}

function drawOneAtlasFrame(frame: SpriteFrame): void {
  const art = seasonalScarfArt(spriteImage, `atlas:${frame.sx}:${frame.sy}`, frame);
  const sourceX = art === spriteImage ? frame.sx : 0;
  const sourceY = art === spriteImage ? frame.sy : 0;
  const sourceWidth = art === spriteImage ? frame.sw : (art as HTMLCanvasElement).width;
  const sourceHeight = art === spriteImage ? frame.sh : (art as HTMLCanvasElement).height;
  ctx.drawImage(
    art,
    sourceX, sourceY, sourceWidth, sourceHeight,
    -frame.sw * SPRITE_SCALE * frame.ax,
    -frame.sh * SPRITE_SCALE * frame.ay,
    frame.sw * SPRITE_SCALE,
    frame.sh * SPRITE_SCALE,
  );
}

function drawZimaCutCell(image: HTMLImageElement, index: number, cacheKey: string, facing: number,
  anchor = 340 / 356, paintedHeight = 89, cellWidth = 500, cellHeight = 356,
  columns = 0, paint: CanvasRenderingContext2D = ctx): void {
  const frame = { sx: columns ? index % columns * cellWidth : index * cellWidth,
    sy: columns ? Math.floor(index / columns) * cellHeight : 0,
    sw: cellWidth, sh: cellHeight, ax: 0.5, ay: anchor };
  const art = seasonalScarfArt(image, cacheKey, frame);
  const sourceX = art === image ? frame.sx : 0;
  const sourceY = art === image ? frame.sy : 0;
  const sourceWidth = art === image ? frame.sw : (art as HTMLCanvasElement).width;
  const sourceHeight = art === image ? frame.sh : (art as HTMLCanvasElement).height;
  const paintedWidth = paintedHeight * frame.sw / frame.sh;
  paint.scale(facing, 1);
  paint.drawImage(art, sourceX, sourceY, sourceWidth, sourceHeight,
    -paintedWidth / 2, -paintedHeight * frame.ay, paintedWidth, paintedHeight);
}

const zimaBlendCanvas = document.createElement('canvas');
zimaBlendCanvas.width = 192;
zimaBlendCanvas.height = 160;
const zimaBlendPaint = zimaBlendCanvas.getContext('2d')!;
function drawZimaBlend(image: HTMLImageElement, family: string, first: number, next: number, blend: number,
  facing: number, anchor: number, height: number, packed: boolean): void {
  const drawFrame = (paint: CanvasRenderingContext2D, index: number): void => {
    paint.save();
    drawZimaCutCell(image, index, `zima-${family}:${packed ? 64 : 16}:${index}`, facing,
      anchor, height, packed ? 250 : 500, packed ? 178 : 356, packed ? 8 : 0, paint);
    paint.restore();
  };
  if (!blend) { drawFrame(ctx, first); return; }
  zimaBlendPaint.clearRect(0, 0, zimaBlendCanvas.width, zimaBlendCanvas.height);
  zimaBlendPaint.save();
  zimaBlendPaint.translate(96, 120);
  zimaBlendPaint.globalAlpha = 1 - blend;
  drawFrame(zimaBlendPaint, first);
  zimaBlendPaint.globalCompositeOperation = 'lighter';
  zimaBlendPaint.globalAlpha = blend;
  drawFrame(zimaBlendPaint, next);
  zimaBlendPaint.restore();
  ctx.drawImage(zimaBlendCanvas, -96, -120);
}

const COMPANION_HEIGHT: Record<CompanionId, number> = {
  'earl-grey': 89,
  'betty-davis': 76,
  'gracie-bell': 84,
};
const COMPANION_GROUND_ANCHOR: Record<CompanionId, Record<'idle' | 'walk' | 'land' | 'contact', number>> = {
  'earl-grey': { idle: 1019 / 1079, walk: 1007 / 1080, land: 949 / 1080, contact: 964 / 1079 },
  'betty-davis': { idle: 1031 / 1079, walk: 1007 / 1080, land: 965 / 1079, contact: 1021 / 1079 },
  'gracie-bell': { idle: 1021 / 1079, walk: 1009 / 1079, land: 946 / 1079, contact: 920 / 1079 },
};
const COMPANION_EVENT_ANCHOR: Record<CompanionId, { launch: number; recover: number; topContact: number; turn: number }> = {
  'earl-grey': { launch: 0.95158, recover: 0.90316, topContact: 0.93053, turn: 0.94316 },
  'betty-davis': { launch: 0.91561, recover: 0.89873, topContact: 0.96211, turn: 0.95148 },
  'gracie-bell': { launch: 0.92, recover: 0.91543, topContact: 0.96842, turn: 0.95359 },
};

const companionBlendCanvas = document.createElement('canvas');
companionBlendCanvas.width = 192;
companionBlendCanvas.height = 160;
const companionBlendPaint = companionBlendCanvas.getContext('2d')!;
function drawCompanionPoseBlend(sheet: CanvasImageSource, frame: number, next: number, blend: number,
  cellWidth: number, cellHeight: number, columns: number, paintedWidth: number, paintedHeight: number,
  anchor: number): void {
  const drawFrame = (paint: CanvasRenderingContext2D, index: number, x: number, y: number): void => {
    paint.drawImage(sheet, index % columns * cellWidth, Math.floor(index / columns) * cellHeight,
      cellWidth, cellHeight, x, y, paintedWidth, paintedHeight);
  };
  if (blend <= 0) {
    drawFrame(ctx, frame, -paintedWidth / 2, -paintedHeight * anchor);
    return;
  }
  // Weighted additive composition preserves a solid shared silhouette while
  // neighboring painted poses transition. Source-over fades the cat into the
  // background halfway between frames.
  companionBlendPaint.clearRect(0, 0, companionBlendCanvas.width, companionBlendCanvas.height);
  companionBlendPaint.globalCompositeOperation = 'source-over';
  companionBlendPaint.globalAlpha = 1 - blend;
  drawFrame(companionBlendPaint, frame, 96 - paintedWidth / 2, 120 - paintedHeight * anchor);
  companionBlendPaint.globalCompositeOperation = 'lighter';
  companionBlendPaint.globalAlpha = blend;
  drawFrame(companionBlendPaint, next, 96 - paintedWidth / 2, 120 - paintedHeight * anchor);
  companionBlendPaint.globalAlpha = 1;
  companionBlendPaint.globalCompositeOperation = 'source-over';
  ctx.drawImage(companionBlendCanvas, -96, -120);
}

function isCatGrounded(): boolean {
  return state === 'title' || state === 'ready' || state === 'zenGrounded' || state === 'expeditionCheckpoint'
    || state === 'gameover' || state === 'expeditionComplete' || animState === 'groundLand'
    || (animState === 'land' && bounceHold > 0);
}

function drawCompanionSprite(character: CompanionId, x: number, y: number, facing: number, vx: number, vy: number): void {
  const grounded = isCatGrounded();
  let pose: CompanionPose;
  if (state === 'title' || (state === 'ready' && animState !== 'walk' && animState !== 'crouch')) pose = 'idle';
  else if (animState === 'groundLand' || animState === 'crouch') pose = 'land';
  else if (animState === 'boostContact' || animState === 'undersideContact' || animState === 'land') pose = 'contact';
  else if (animState === 'fall') pose = 'fall';
  else if (animState === 'rise' || animState === 'launch' || animState === 'apex') pose = 'rise';
  else pose = animState === 'walk' ? 'walk' : 'idle';
  const walkKeysImage = companionWalkSixtyFour[character];
  const useWalkKeys = pose === 'walk' && walkKeysImage.complete
    && walkKeysImage.naturalWidth === 2000 && walkKeysImage.naturalHeight === 1424;
  const idleKeysImage = companionIdleSixteen[character];
  const useSixteenIdle = pose === 'idle' && idleKeysImage.complete
    && idleKeysImage.naturalWidth === 8000 && idleKeysImage.naturalHeight === 356;
  const displayedPose = pose === 'walk' && !useWalkKeys && Math.floor(groundTravel / 18) % 2 === 0 ? 'idle' : pose;
  const turnProgress = turnTime / TURN_DURATION;
  const eventImages = companionEventArt[character];
  const eventAnchors = COMPANION_EVENT_ANCHOR[character];
  let companionEvent: { image: HTMLImageElement; tintPose: CompanionPose; anchor: number } | null = null;
  {
    if (grounded && turnProgress >= 0.28 && turnProgress <= 0.72) {
      companionEvent = { image: eventImages.turn, tintPose: 'walk', anchor: eventAnchors.turn };
    } else if (animState === 'land') {
      companionEvent = { image: eventImages.topContact, tintPose: 'contact', anchor: eventAnchors.topContact };
    } else if (animState === 'undersideContact' && animStateTime < 0.085) {
      companionEvent = { image: lastBellContactDirection === 'side' ? eventImages.sideContact : eventImages.undersideContact,
        tintPose: 'contact', anchor: 0.72 };
    } else if (animState === 'boostContact' && animStateTime < 0.085) {
      companionEvent = { image: eventImages.boostContact, tintPose: 'contact', anchor: 0.72 };
    } else if (animState === 'launch' && animStateTime < 0.12
      && companionMotionKeys[character].launch.naturalHeight !== 1424) {
      companionEvent = { image: eventImages.launch, tintPose: 'rise',
        anchor: eventAnchors.launch + (0.72 - eventAnchors.launch) * Math.min(1, animStateTime / 0.12) };
    } else if (animState === 'apex' && animStateTime < 0.07
      && companionMotionKeys[character].apex.naturalHeight !== 1424) {
      companionEvent = { image: eventImages.apex, tintPose: 'rise', anchor: 0.72 };
    } else if (animState === 'fall' && character !== 'earl-grey'
      && !(companionMotionKeys[character].fall.naturalWidth === 2000
        && companionMotionKeys[character].fall.naturalHeight === 1424)
      && Math.floor(animStateTime * 6) % 2 === 1) {
      companionEvent = { image: eventImages.fallTuck, tintPose: 'fall', anchor: 0.72 };
    } else if (animState === 'groundLand' && animStateTime >= 0.11
      && companionMotionKeys[character].groundLand.naturalHeight !== 1424) {
      companionEvent = { image: eventImages.recover, tintPose: 'land', anchor: eventAnchors.recover };
    }
    if (companionEvent && !companionEvent.image.naturalWidth) companionEvent = null;
  }
  const image = companionArt[character][displayedPose];
  if (!image?.naturalWidth) return;
  const height = COMPANION_HEIGHT[character];
  const width = height * image.naturalWidth / image.naturalHeight;
  const anchor = grounded && (displayedPose === 'idle' || displayedPose === 'walk' || displayedPose === 'land' || displayedPose === 'contact')
    ? COMPANION_GROUND_ANCHOR[character][displayedPose] : 0.72;
  const tilt = grounded ? 0 : Math.max(-0.13, Math.min(0.13, vx / 2500)) + Math.max(-0.08, Math.min(0.08, -vy / 6500));
  const gait = grounded && pose === 'walk' && !useWalkKeys ? Math.sin(groundTravel / 38 * TAU) * 0.018 : 0;
  const motionFamily: CompanionMotionFamily | null =
    (animState === 'crouch' || animState === 'launch' || animState === 'rise'
      || animState === 'apex' || animState === 'fall' || animState === 'groundLand') ? animState : null;
  const motionImage = motionFamily ? companionMotionKeys[character][motionFamily] : null;
  const contactFamily: CompanionContactFamily | null = animState === 'land' ? 'top-contact'
    : animState === 'boostContact' ? 'boost-contact'
      : animState === 'undersideContact' ? lastBellContactDirection === 'side'
        ? 'side-contact' : 'underside-contact' : null;
  const contactImage = contactFamily ? companionContactArt[character][contactFamily] : null;
  const useContactMotion = !!contactImage?.complete && contactImage.naturalWidth === 640
    && contactImage.naturalHeight === 456;
  const useAirSixtyFour = (motionFamily === 'launch' || motionFamily === 'rise'
    || motionFamily === 'apex' || motionFamily === 'fall' || motionFamily === 'groundLand')
    && motionImage?.naturalWidth === 2000 && motionImage.naturalHeight === 1424;
  const useMotionKeys = !!motionImage && motionImage.complete
    && (useAirSixtyFour || motionImage.naturalHeight === 356
      && motionImage.naturalWidth === (motionFamily === 'rise' || motionFamily === 'fall' ? 4000 : 2000));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  const drawFacing = grounded && turnProgress < 0.5 ? turnFrom : facing;
  ctx.scale(drawFacing * (1 + gait), 1 - gait * 0.5);
  if (useContactMotion && contactImage) {
    const frame = Math.round(contactPhase() * 15);
    const paintedHeight = height * 1.3;
    const paintedWidth = paintedHeight * 160 / 114;
    drawCompanionPoseBlend(seasonalCompanionArt(character, 'contact', contactImage),
      frame, frame, 0, 160, 114, 4, paintedWidth, paintedHeight,
      animState === 'land' ? 0.84 : 0.72);
  } else if (companionEvent) {
    const paintedWidth = height * companionEvent.image.naturalWidth / companionEvent.image.naturalHeight;
    ctx.drawImage(seasonalCompanionArt(character, companionEvent.tintPose, companionEvent.image),
      -paintedWidth / 2, -height * companionEvent.anchor, paintedWidth, height);
  } else if (useMotionKeys && motionImage && motionFamily) {
    const count = useAirSixtyFour ? 64 : motionFamily === 'rise' || motionFamily === 'fall' ? 8 : 4;
    const rate = motionFamily === 'crouch' ? 10 : motionFamily === 'launch' ? 16 : 12;
    const velocityPhase = motionFamily === 'groundLand' ? Math.min(1, animStateTime / 0.25)
      : useAirSixtyFour && motionFamily === 'launch' ? launchPhase(vy)
      : motionFamily === 'rise' ? (620 - vy) / 450
      : motionFamily === 'apex' ? (170 - vy) / 290
        : useAirSixtyFour && motionFamily === 'fall' ? (-120 - vy) / 1780 : null;
    // Earl's last apex keys turn fully nose-down before the fall sheet
    // returns to a diagonal. Join at the matching stretched diagonal instead.
    const end = useAirSixtyFour && character === 'earl-grey' && motionFamily === 'apex' ? 47 : count - 1;
    const pose = spritePoseBlend(velocityPhase !== null
      ? Math.max(0, Math.min(1, velocityPhase)) * end : animStateTime * rate,
    count, !useAirSixtyFour && motionFamily === 'fall');
    if (useAirSixtyFour) pose.blend = 0;
    // The airborne sheets were packed with a smaller painted subject than the
    // separate event paintings. Keep their visible body size aligned at handoff.
    const motionScale = motionFamily === 'crouch' || motionFamily === 'groundLand' ? 1 : 1.3;
    // Gracie's first horizontal fall was packed at a smaller scale. Rotate
    // into it and release the correction as her legs tuck under the body.
    if (useAirSixtyFour && character === 'gracie-bell') {
      if (motionFamily === 'apex') {
        const turn = Math.max(0, (pose.frame - 31) / 32);
        ctx.rotate(turn * 0.20);
        ctx.scale(1 - turn * 0.055, 1 - turn * 0.055);
      } else if (motionFamily === 'fall') {
        const turn = Math.max(0, 1 - pose.frame / 16);
        ctx.translate(4 * turn, 5 * turn);
        ctx.scale(1 + turn * 0.23, 1 + turn * 0.23);
      }
    }
    const paintedHeight = height * motionScale;
    const paintedWidth = paintedHeight * 500 / 356;
    const anchor = motionFamily === 'groundLand' ? 162 / 178
      : motionFamily === 'crouch' ? 340 / 356
      : useAirSixtyFour && motionFamily === 'launch'
        ? 1 - launchPhase(vy) * (1 - 225 / 356)
        : 225 / 356;
    const sheet = seasonalCompanionArt(character, displayedPose, motionImage);
    drawCompanionPoseBlend(sheet, pose.frame, pose.next, pose.blend,
      useAirSixtyFour ? 250 : 500, useAirSixtyFour ? 178 : 356,
      useAirSixtyFour ? 8 : count, paintedWidth, paintedHeight, anchor);
  } else if (useWalkKeys) {
    // Betty and Gracie's source board contains four gait sections with
    // different camera angles. The first 16 cells form a continuous loop;
    // cycling through all sections makes the body snap upright mid-walk.
    const walkCount = character === 'earl-grey' ? 64 : 16;
    const walk = walkPoseBlend(groundTravel, 6, walkCount, walkCount === 64);
    const sheet = seasonalCompanionArt(character, 'walk', walkKeysImage);
    const paintedWidth = height * 500 / 356;
    drawCompanionPoseBlend(sheet, walk.frame, walk.next, walk.blend,
      250, 178, 8, paintedWidth, height, 340 / 356);
  } else if (useSixteenIdle) {
    const cellWidth = 500, cellHeight = 356;
    const idleStep = Math.floor(elapsed * 4) % 30;
    const frame = idleStep <= 15 ? idleStep : 30 - idleStep;
    const paintedWidth = height * cellWidth / cellHeight;
    const sheet = seasonalCompanionArt(character, 'idle', idleKeysImage);
    ctx.drawImage(sheet,
      frame * cellWidth, 0, cellWidth, cellHeight,
      -paintedWidth / 2, -height * (340 / cellHeight), paintedWidth, height);
  } else {
    ctx.drawImage(seasonalCompanionArt(character, displayedPose), -width / 2, -height * anchor, width, height);
  }
  ctx.restore();
}

function drawSpriteFrame(x: number, y: number, facing: number, vx: number, vy: number): void {
  if (selectedCharacter !== 'zima' && companionArtState[selectedCharacter] === 'ready') {
    drawCompanionSprite(selectedCharacter, x, y, facing, vx, vy);
    return;
  }
  const current = currentAnimFrame();
  const grounded = isCatGrounded();
  const tilt = grounded ? 0 : Math.max(-0.13, Math.min(0.13, vx / 2500)) + Math.max(-0.08, Math.min(0.08, -vy / 6500));
  const turnProgress = turnTime / TURN_DURATION;
  const drawFacing = turnProgress < 0.5 ? turnFrom : facing;
  const hasTurnFront = zimaTurnFrontImage.complete
    && zimaTurnFrontImage.naturalWidth === 500 && zimaTurnFrontImage.naturalHeight === 356;
  const hasTurnMiddle = zimaTurnMiddleImage.complete
    && zimaTurnMiddleImage.naturalWidth === 500 && zimaTurnMiddleImage.naturalHeight === 356;
  const hasTurnPose = grounded && (hasTurnFront || hasTurnMiddle || turnPoseImage.complete && turnPoseImage.naturalWidth > 0);
  const showTurnPose = hasTurnPose && turnProgress >= 0.28 && turnProgress <= 0.72;
  const motionFamily = animState === 'undersideContact' ? 'sideContact'
    : animState === 'boostContact' ? 'contact'
    : animState === 'groundLand' || animState === 'land' ? 'land'
      : animState === 'crouch' || animState === 'launch' || animState === 'rise'
        || animState === 'apex' || animState === 'fall' ? animState : null;
  const motionImage = motionFamily ? zimaMotionImages[motionFamily] : null;
  const useAirSixtyFour = (motionFamily === 'launch' || motionFamily === 'rise'
    || motionFamily === 'apex' || motionFamily === 'fall')
    && motionImage?.naturalWidth === 2000 && motionImage.naturalHeight === 1424;
  const useMotion = !!motionImage && motionImage.complete
    && (useAirSixtyFour || motionImage.naturalWidth === 8000 && motionImage.naturalHeight === 356);
  const showTopContact = animState === 'land' && !useMotion && animStateTime <= 0.050
    && topContactImage.complete && topContactImage.naturalWidth > 0;
  const showUndersideContact = animState === 'undersideContact' && !useMotion && animStateTime <= 0.050
    && undersideContactImage.complete && undersideContactImage.naturalWidth > 0;
  const showAirborneBoost = animState === 'boostContact' && !useMotion && animStateTime <= 0.085
    && airborneBoostImage.complete && airborneBoostImage.naturalWidth > 0;
  const showFallPose = animState === 'fall' && !useMotion
    && fallPoseImage.complete && fallPoseImage.naturalWidth > 0;
  const turnWidth = 1 - (hasTurnPose ? 0.20 : 0.42) * Math.sin(Math.PI * turnProgress);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  if (showTopContact) {
    const poseHeight = ATLAS_CELL_H * SPRITE_SCALE * 0.70;
    const poseWidth = poseHeight * topContactImage.naturalWidth / topContactImage.naturalHeight;
    ctx.scale(facing, 1);
    ctx.drawImage(seasonalScarfArt(topContactImage, 'top'), -poseWidth / 2, -poseHeight * (1015 / 1079), poseWidth, poseHeight);
  } else if (showUndersideContact) {
    const poseHeight = ATLAS_CELL_H * SPRITE_SCALE * 0.70;
    const poseWidth = poseHeight * undersideContactImage.naturalWidth / undersideContactImage.naturalHeight;
    ctx.scale(facing, 1);
    ctx.drawImage(seasonalScarfArt(undersideContactImage, 'underside'), -poseWidth / 2, -poseHeight, poseWidth, poseHeight);
  } else if (showAirborneBoost) {
    const poseHeight = ATLAS_CELL_H * SPRITE_SCALE * 0.70;
    const poseWidth = poseHeight * airborneBoostImage.naturalWidth / airborneBoostImage.naturalHeight;
    ctx.scale(facing, 1);
    ctx.drawImage(seasonalScarfArt(airborneBoostImage, 'boost'), -poseWidth / 2, -poseHeight, poseWidth, poseHeight);
  } else if (showFallPose) {
    const fallFrame = fallTuckImage.naturalWidth && Math.floor(animStateTime * 6) % 2 === 1 ? fallTuckImage : fallPoseImage;
    const poseHeight = ATLAS_CELL_H * SPRITE_SCALE * 0.96;
    const poseWidth = poseHeight * fallFrame.naturalWidth / fallFrame.naturalHeight;
    ctx.scale(drawFacing, 1);
    ctx.rotate(Math.sin(animStateTime * 6) * 0.025);
    ctx.drawImage(seasonalScarfArt(fallFrame, fallFrame === fallPoseImage ? 'fall' : 'fallTuck'),
      -poseWidth / 2, -poseHeight * 0.72, poseWidth, poseHeight);
  } else if (showTurnPose) {
    if (hasTurnMiddle && (turnProgress < 0.42 || turnProgress > 0.58)) {
      drawZimaCutCell(zimaTurnMiddleImage, 0, 'zima-turn-middle', drawFacing, 340 / 356, 95);
    } else if (hasTurnFront) {
      drawZimaCutCell(zimaTurnFrontImage, 0, 'zima-turn-front', drawFacing, 340 / 356, 95);
    } else {
      const poseHeight = ATLAS_CELL_H * SPRITE_SCALE * 0.70;
      const poseWidth = poseHeight * turnPoseImage.naturalWidth / turnPoseImage.naturalHeight;
      const midPhase = (turnProgress - 0.28) / 0.44;
      const poseScale = 0.80 + 0.15 * Math.sin(Math.PI * midPhase);
      ctx.scale(drawFacing * poseScale, 1);
      ctx.drawImage(seasonalScarfArt(turnPoseImage, 'turn'), -poseWidth / 2, -poseHeight * (991 / 1079), poseWidth, poseHeight);
    }
  } else if (useMotion && motionImage && motionFamily) {
    let phase: number;
    if (motionFamily === 'crouch') phase = animStateTime / 0.12 * 16;
    else if (motionFamily === 'launch') phase = useAirSixtyFour
      ? launchPhase(vy) * 63 : animStateTime * 50;
    else if (motionFamily === 'rise') phase = useAirSixtyFour
      ? Math.max(0, Math.min(1, (620 - vy) / 450)) * 63
      : Math.max(1, 1 + (620 - vy) / 450 * 15);
    else if (motionFamily === 'apex') phase = useAirSixtyFour
      ? Math.max(0, Math.min(1, (170 - vy) / 290)) * 63
      : Math.max(0, (170 - vy) / 290 * 16);
    else if (motionFamily === 'fall') phase = useAirSixtyFour
      ? Math.max(0, Math.min(1, (-120 - vy) / 1780)) * 63 : animStateTime * 10;
    else if (motionFamily === 'land') {
      const settle = [6, 7, 9, 11, 13, 15, 8, 10, 12, 14];
      const progress = animState === 'land' ? contactPhase() : animStateTime / 0.25;
      phase = settle[Math.min(settle.length - 1, Math.floor(progress * settle.length))];
    }
    else phase = contactPhase() * 15;
    const poseCount = useAirSixtyFour ? 64 : 16;
    const pose = spritePoseBlend(phase, poseCount, !useAirSixtyFour && motionFamily === 'fall');
    if (motionFamily === 'land' || useAirSixtyFour) pose.blend = 0;
    const anchor = motionFamily === 'crouch' || motionFamily === 'land' && grounded
      ? 340 / 356 : motionFamily === 'launch'
        ? 340 / 356 + (0.72 - 340 / 356) * (useAirSixtyFour
          ? launchPhase(vy) : Math.min(1, animStateTime / 0.12))
        : 0.72;
    const paintedHeight = motionFamily === 'fall' ? 105 : motionFamily === 'land' ? 102 : 89;
    drawZimaBlend(motionImage, motionFamily, pose.frame, pose.next, pose.blend, drawFacing,
      anchor, paintedHeight, useAirSixtyFour);
  } else if (grounded && animState === 'walk' && zimaWalkSixtyFourImage.naturalWidth === 2000
    && zimaWalkSixtyFourImage.naturalHeight === 1424) {
    const walk = walkPoseBlend(groundTravel, 6, 64, true);
    drawZimaBlend(zimaWalkSixtyFourImage, 'walk', walk.frame, walk.next, walk.blend, drawFacing, 340 / 356, 89, true);
  } else if (grounded && animState === 'idle' && (
    (zimaIdleSixteenImage.naturalWidth === 8000 && zimaIdleSixteenImage.naturalHeight === 356)
    || (zimaIdleKeysImage.naturalWidth === 2000 && zimaIdleKeysImage.naturalHeight === 356))) {
    const useSixteen = zimaIdleSixteenImage.naturalWidth === 8000 && zimaIdleSixteenImage.naturalHeight === 356;
    const idleImage = useSixteen ? zimaIdleSixteenImage : zimaIdleKeysImage;
    const idleStep = Math.floor(elapsed * 4) % 30;
    const fourCycle = [0, 0, 1, 0, 2, 2, 3, 0];
    const index = useSixteen ? (idleStep <= 15 ? idleStep : 30 - idleStep)
      : fourCycle[Math.floor(elapsed * 2) % fourCycle.length];
    drawZimaCutCell(idleImage, index, `zima-idle:${useSixteen ? '16' : '4'}:${index}`, drawFacing);
  } else {
    const gaitWeight = grounded && animState === 'walk' ? Math.sin(groundTravel / 38 * TAU) * 0.012 : 0;
    ctx.scale(drawFacing * turnWidth * (1 + gaitWeight), (1 + 0.03 * Math.sin(Math.PI * turnProgress)) * (1 - gaitWeight * 0.5));
    drawOneAtlasFrame(current);
  }
  ctx.restore();
}


function drawShadow(radius: number, alpha: number, yOffset: number): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  const g = ctx.createRadialGradient(0, yOffset, 3, 0, yOffset, radius);
  g.addColorStop(0, 'rgba(5,10,16,.45)');
  g.addColorStop(1, 'rgba(5,10,16,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, yOffset, radius, radius * 0.35, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawGroundMarks(): void {
  const surfaceY = worldToScreenY(GROUND_Y) + 2;
  if (surfaceY < -20 || surfaceY > height + 20) return;
  ctx.save();
  for (const mark of groundMarks) {
    ctx.globalAlpha = Math.max(0, 1 - mark.age / mark.life) * 0.72;
    ctx.save(); ctx.translate(mark.x, surfaceY);
    if (mark.theme === 'winter') {
      ctx.fillStyle = '#b7d6e8'; ctx.beginPath(); ctx.ellipse(0, 1, 11, 3.7, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#f3fbff'; ctx.lineWidth = 1.1; ctx.stroke();
    } else if (mark.theme === 'spring') {
      ctx.strokeStyle = '#6eb779'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      for (const offset of [-7, 0, 7]) { ctx.beginPath(); ctx.moveTo(offset, 2); ctx.quadraticCurveTo(offset + mark.side * 3, -7, offset + mark.side * 6, -9); ctx.stroke(); }
      ctx.strokeStyle = '#b5e4dc'; ctx.beginPath(); ctx.ellipse(0, 3, 12, 2.6, 0, 0, Math.PI); ctx.stroke();
    } else if (mark.theme === 'summer') {
      ctx.strokeStyle = '#d9ad69'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 2, 12, 3, 0, 0, Math.PI); ctx.stroke();
      ctx.fillStyle = '#f5d99f'; for (const offset of [-9, 0, 9]) { ctx.beginPath(); ctx.arc(offset, -2, 1.3, 0, TAU); ctx.fill(); }
    } else {
      ctx.fillStyle = '#bd6837'; ctx.beginPath(); ctx.ellipse(mark.side * 3, 0, 8, 3.8, mark.side * 0.25, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#e5ae67'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-7, 3); ctx.lineTo(8, 3); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawFallbackCat(x: number, y: number, vx: number, vy: number): void {
  ctx.save();
  ctx.translate(x, y);
  const speedTilt = Math.max(-0.28, Math.min(0.28, vx / 950));
  ctx.rotate(speedTilt);
  ctx.scale(cat.facing, 1);
  const squash = cat.landedFlash > 0 ? 1.14 : 1;
  const stretch = vy > 300 ? 1.07 : vy < -300 ? 0.98 : 1;
  ctx.scale(1 / squash, squash * stretch);
  ctx.strokeStyle = '#f6fbff'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-18, 13);
  ctx.bezierCurveTo(-39, 18, -37, -10, -24, -16 + Math.sin(elapsed * 8) * 3);
  ctx.stroke();
  ctx.strokeStyle = '#c9dbe6'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#f7fbff'; ctx.strokeStyle = '#bfd0dc'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(0, 7, 20, 24, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5bbbd5';
  ctx.beginPath(); ctx.roundRect(-17, -7, 33, 7, 4); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-10, -2); ctx.quadraticCurveTo(-22, 10, -14, 20); ctx.lineTo(-7, 16); ctx.quadraticCurveTo(-14, 8, -4, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f8fcff'; ctx.strokeStyle = '#bfd0dc';
  ctx.beginPath();
  ctx.moveTo(-17, -25); ctx.lineTo(-13, -43); ctx.lineTo(-3, -32);
  ctx.quadraticCurveTo(8, -34, 16, -26);
  ctx.lineTo(20, -43); ctx.lineTo(28, -24);
  ctx.quadraticCurveTo(31, -5, 9, 0);
  ctx.quadraticCurveTo(-12, 3, -24, -10);
  ctx.quadraticCurveTo(-29, -18, -17, -25);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

const characterFrameCache = new Map<string, HTMLCanvasElement>();
// Bound retained RGBA surfaces to 10 MiB, including padded legacy keys.
// Keep inexpensive paw metadata across evictions for the active kitten.
const FRAME_PIXEL_LIMIT = 10 * 1024 * 1024 / 4;
let characterFramePixels = 0;
const packedFootRows = new Map<string, number>();
function releaseCharacterFrames(): void {
  characterFrameCache.clear();
  packedFootRows.clear();
  characterFramePixels = 0;
}
function cacheCharacterFrame(key: string, cell: HTMLCanvasElement): void {
  const pixels = cell.width * cell.height;
  if (pixels > FRAME_PIXEL_LIMIT) return;
  while (characterFramePixels + pixels > FRAME_PIXEL_LIMIT) {
    const [oldKey, oldest] = characterFrameCache.entries().next().value!;
    characterFramePixels -= oldest.width * oldest.height;
    characterFrameCache.delete(oldKey);
  }
  characterFrameCache.set(key, cell);
  characterFramePixels += pixels;
}
const characterFootBaseline = new WeakMap<HTMLCanvasElement, number>();
const kittenBlendCanvas = document.createElement('canvas');
kittenBlendCanvas.width = 192;
kittenBlendCanvas.height = 160;
const kittenBlendPaint = kittenBlendCanvas.getContext('2d')!;
function cleanCharacterFrame(image: HTMLImageElement, frame: number, rows = 4, columns = 4): HTMLCanvasElement {
  const key = `${image.src}:${rows}:${columns}:${frame}`;
  const cached = characterFrameCache.get(key);
  if (cached) {
    characterFrameCache.delete(key);
    characterFrameCache.set(key, cached);
    return cached;
  }
  const cellWidth = image.naturalWidth / columns, cellHeight = image.naturalHeight / rows;
  const cleanPackedAtlas = (image.naturalWidth === 1792 && image.naturalHeight === 1792
    || image.naturalWidth === 2000 && image.naturalHeight === 1424
    || image.naturalWidth === 1280 && image.naturalHeight === 912)
    && rows === 8 && columns === 8;
  const generatedWalk = rows === 2 || cleanPackedAtlas;
  const canvas = document.createElement('canvas');
  canvas.width = generatedWalk ? Math.round(cellWidth) : Math.floor(cellWidth + 52);
  canvas.height = generatedWalk ? Math.round(cellHeight) : Math.floor(cellHeight + 82);
  const paint = canvas.getContext('2d', { willReadFrequently: true })!;
  // Several kittens extend a muzzle or paw into the next atlas cell. Read a
  // small overlap, then keep only the connected silhouette of this pose.
  const left = generatedWalk ? Math.round(frame % columns * cellWidth) : frame % columns * cellWidth + 4;
  const top = generatedWalk ? Math.round(Math.floor(frame / columns) * cellHeight)
    : Math.max(0, Math.floor(frame / columns) * cellHeight - 60);
  const sourceWidth = generatedWalk ? Math.min(canvas.width, image.naturalWidth - left)
    : Math.min(cellWidth + 52, image.naturalWidth - left);
  const sourceHeight = generatedWalk ? Math.min(canvas.height, image.naturalHeight - top)
    : Math.min(cellHeight + 82, image.naturalHeight - top);
  paint.drawImage(image, left, top, sourceWidth, sourceHeight,
    0, 0, sourceWidth, sourceHeight);
  if (cleanPackedAtlas) {
    let baseline = packedFootRows.get(key);
    if (baseline === undefined) {
      const { data } = paint.getImageData(0, 0, canvas.width, canvas.height);
      let point = canvas.width * canvas.height - 1;
      while (point > 0 && data[point * 4 + 3] < 130) point--;
      baseline = (Math.floor(point / canvas.width) + 1) / canvas.height;
      packedFootRows.set(key, baseline);
    }
    characterFootBaseline.set(canvas, baseline);
    cacheCharacterFrame(key, canvas);
    return canvas;
  }
  const pixels = paint.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 3; i < pixels.data.length; i += 4) if (pixels.data[i] < (generatedWalk ? 130 : 80)) pixels.data[i] = 0;
  // Retain the connected kitten silhouette. Some older source poses spill a
  // paw from the following cell into this one; those islands must not flash.
  const count = canvas.width * canvas.height;
  const seen = new Uint8Array(count);
  const queue = new Int32Array(count);
  let largest: number[] = [];
  for (let start = 0; start < count; start++) {
    if (seen[start] || pixels.data[start * 4 + 3] === 0) continue;
    const component: number[] = [];
    let head = 0, tail = 1;
    queue[0] = start; seen[start] = 1;
    while (head < tail) {
      const point = queue[head++]; component.push(point);
      const px = point % canvas.width, py = Math.floor(point / canvas.width);
      const neighbors = [px > 0 ? point - 1 : -1, px + 1 < canvas.width ? point + 1 : -1,
        py > 0 ? point - canvas.width : -1, py + 1 < canvas.height ? point + canvas.width : -1];
      for (const next of neighbors) if (next >= 0 && !seen[next] && pixels.data[next * 4 + 3] > 0) {
        seen[next] = 1; queue[tail++] = next;
      }
    }
    if (component.length > largest.length) largest = component;
  }
  const keep = new Uint8Array(count);
  let lowestOpaqueRow = 0;
  for (const point of largest) {
    keep[point] = 1;
    lowestOpaqueRow = Math.max(lowestOpaqueRow, Math.floor(point / canvas.width));
  }
  for (let point = 0; point < count; point++) if (!keep[point]) pixels.data[point * 4 + 3] = 0;
  paint.putImageData(pixels, 0, 0);
  characterFootBaseline.set(canvas, (lowestOpaqueRow + 1) / canvas.height);
  cacheCharacterFrame(key, canvas);
  return canvas;
}
// Heights are the painted *cell* height, not a bounding box to fill.
// Ground keys are registered to the idle face and paw line. Air keys were
// independently packed at 0, 21, 42 and 63, so interpolate their calibration
// while letting limbs, ears and tails extend freely between them.
const KITTEN_SIZE = {
  zima: { walk: 77, offset: 6, launch: [77, 78, 76, 80], rise: [80, 78, 86, 82],
    fall: [84, 86, 84, 81], land: 83, top: 80, side: 83, underside: 66, boost: 86 },
  'earl-grey': { walk: 76, offset: 4, launch: [76, 83, 81, 84], rise: [79, 85, 76, 91],
    fall: [72, 77, 76, 79], land: 78, top: 82, side: 84, underside: 87, boost: 78 },
  'betty-davis': { walk: 77, offset: 3, launch: [70, 80, 78, 89], rise: [69, 76, 80, 79],
    fall: [74, 73, 78, 72], land: 76, top: 70, side: 69, underside: 69, boost: 79 },
  'gracie-bell': { walk: 80, offset: 3, launch: [80, 83, 83, 90], rise: [78, 69, 68, 76],
    fall: [78, 61, 70, 78], land: 73, top: 65, side: 68, underside: 59, boost: 78 },
};
function kittenMotionHeight(family: KittenAirFamily, frame: number): number {
  const size = KITTEN_SIZE[selectedCharacter];
  const keys = family === 'launch' || family === 'rise' || family === 'fall' ? size[family]
    : family === 'apex' ? [size.rise[3], size.fall[0]]
    : [size.fall[3], family === 'side-contact' ? size.side : family === 'underside-contact' ? size.underside
      : family === 'boost-contact' ? size.boost : size.top, family === 'ground-land' ? size.land : size.launch[0]];
  const phase = frame / 63 * (keys.length - 1);
  const key = Math.min(keys.length - 2, Math.floor(phase));
  return keys[key] + (keys[key + 1] - keys[key]) * (phase - key);
}

function drawKittenFrame(x: number, y: number, vx: number, vy: number, grounded: boolean): void {
  const useAir = animState === 'launch' || animState === 'rise' || animState === 'apex'
    || animState === 'fall' || animState === 'undersideContact' || animState === 'boostContact'
    || animState === 'land';
  const image = useAir ? kittenAirArt[selectedCharacter] : kittenPoseArt[selectedCharacter];
  if (!image.complete || !image.naturalWidth) return;
  const expandedWalk = animState === 'walk' && kittenWalkArt[selectedCharacter].naturalWidth === 1792
    && kittenWalkArt[selectedCharacter].naturalHeight === 1792;
  const walk = walkPoseBlend(groundTravel, expandedWalk ? 6 : 32, expandedWalk ? 64 : 4, expandedWalk);
  const airFamily: KittenAirFamily | null = animState === 'launch' || animState === 'rise'
    || animState === 'apex' || animState === 'fall' ? animState
    : animState === 'groundLand' ? 'ground-land'
    : animState === 'boostContact' ? 'boost-contact'
    : animState === 'undersideContact' ? lastBellContactDirection === 'side'
      ? 'side-contact' : 'underside-contact'
    : animState === 'land' ? 'top-contact' : null;
  const airSheet = airFamily ? kittenMotionArt[selectedCharacter]?.[airFamily] : undefined;
  const expandedAir = !!airSheet?.complete && (
    airSheet.naturalWidth === 2000 && airSheet.naturalHeight === 1424
    || airSheet.naturalWidth === 1280 && airSheet.naturalHeight === 912);
  let frame: number;
  let lift = false;
  let nextFrame: number;
  let blend = 0;
  if (state === 'title' || (grounded && animState === 'idle')) {
    const pose = spritePoseBlend(elapsed * 5, 4, true);
    frame = pose.frame; nextFrame = pose.next; blend = pose.blend;
  }
  else if (animState === 'walk') {
    frame = expandedWalk ? walk.frame : 4 + walk.frame;
    nextFrame = expandedWalk ? walk.next : 4 + walk.next;
    blend = walk.blend;
  }
  else if (animState === 'crouch') {
    const pose = spritePoseBlend(animStateTime * 9, 2, true);
    frame = 8 + pose.frame; nextFrame = 8 + pose.next; blend = pose.blend;
  }
  else if (expandedAir && animState === 'launch') {
    frame = Math.round(launchPhase(vy) * 63);
  }
  else if (expandedAir && animState === 'rise') {
    const phase = Math.max(0, Math.min(1, (620 - vy) / 450));
    // Spend the opening fifth of the rise completing the launch extension.
    const joined = kittenLiftArt.naturalWidth === 2000;
    lift = joined && phase < 0.2;
    frame = lift ? CHARACTER_ORDER.indexOf(selectedCharacter) * 16 + Math.round(phase * 75)
      : Math.round((joined ? (phase - 0.2) / 0.8 : phase) * 63);
  }
  else if (expandedAir && animState === 'fall') {
    frame = Math.round(Math.max(0, Math.min(1, (-120 - vy) / 1780)) * 63);
  }
  else if (expandedAir && animState === 'apex') {
    frame = Math.round(Math.max(0, Math.min(1, (170 - vy) / 290)) * 63);
  }
  else if (expandedAir && animState === 'groundLand') {
    frame = Math.round(Math.max(0, Math.min(1, animStateTime / 0.25)) * 63);
  }
  else if (expandedAir && (animState === 'undersideContact' || animState === 'boostContact'
    || animState === 'land')) {
    frame = Math.round(contactPhase() * 63);
  }
  else if (animState === 'launch') {
    const pose = spritePoseBlend(animStateTime * 22, 4, false);
    frame = pose.frame; nextFrame = pose.next; blend = pose.blend;
  }
  else if (animState === 'rise') {
    const pose = spritePoseBlend((620 - cat.vy) / 150, 4, false);
    frame = 4 + pose.frame; nextFrame = 4 + pose.next; blend = pose.blend;
  }
  else if (animState === 'apex') frame = 7;
  else if (animState === 'fall') {
    const pose = spritePoseBlend(Math.max(0, Math.min(1, (-120 - cat.vy) / 1780)) * 3, 4, false);
    frame = 8 + pose.frame; nextFrame = 8 + pose.next; blend = pose.blend;
  }
  else if (animState === 'land') frame = 12;
  else if (animState === 'groundLand') frame = 15;
  else if (animState === 'boostContact') frame = 14;
  else if (animState === 'undersideContact') frame = lastBellContactDirection === 'side' ? 12 : 13;
  else frame = grounded ? Math.floor(elapsed * 5) % 4 : 11;
  nextFrame ??= frame;
  const packed = expandedWalk || expandedAir;
  const spriteImage = lift ? kittenLiftArt : expandedWalk ? kittenWalkArt[selectedCharacter] : expandedAir ? airSheet! : image;
  const size = KITTEN_SIZE[selectedCharacter];
  const paintedHeight = lift ? size.launch[3] : expandedAir && airFamily ? kittenMotionHeight(airFamily, frame)
    : expandedWalk ? size.walk : 100;
  // The generated atlas leaves different amounts of transparent space below
  // each pose. Anchor the visible paws to world ground, not the canvas edge.
  const launchGroundWeight = animState === 'launch'
    ? 1 - launchPhase(vy) : 0;
  const poseTop = (cell: HTMLCanvasElement): number => {
    const foot = 1 - paintedHeight * (characterFootBaseline.get(cell) ?? 0.78);
    // Register the centre of every airborne cell to the same point even
    // when the atlas padding changes between keys.
    const air = -paintedHeight / 2 - 20;
    return grounded ? foot : air + (foot - air) * launchGroundWeight;
  };
  const tilt = grounded ? 0 : Math.max(-0.13, Math.min(0.13, vx / 2500))
    + Math.max(-0.08, Math.min(0.08, -vy / 6500));
  const turnProgress = turnTime / TURN_DURATION;
  const facing = grounded && turnProgress < 0.5 ? turnFrom : cat.facing;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.scale(facing, 1);
  // Already isolated, airborne cells need neither pixel readback nor a
  // second surface. Only cleaned or paw-anchored frames use the cache.
  if (expandedAir && !grounded && !launchGroundWeight) {
    const sw = spriteImage.naturalWidth / 8, sh = spriteImage.naturalHeight / 8;
    const w = paintedHeight * sw / sh;
    ctx.drawImage(spriteImage, frame % 8 * sw, Math.floor(frame / 8) * sh, sw, sh,
      -w / 2, -paintedHeight / 2 - 20, w, paintedHeight);
    ctx.restore();
    return;
  }
  const sprite = cleanCharacterFrame(spriteImage, frame, packed ? 8 : 4, packed ? 8 : 4);
  const paintedWidth = paintedHeight * sprite.width / sprite.height;
  const left = -paintedWidth / 2 + (packed ? 0 : size.offset);
  const top = poseTop(sprite);
  if (blend > 0) {
    const next = cleanCharacterFrame(spriteImage, nextFrame, packed ? 8 : 4, packed ? 8 : 4);
    // Build the weighted pose in a transparent surface. Two source-over draws
    // on the world canvas make their shared opaque pixels translucent halfway
    // through a transition, so scenery flashes through the kitten.
    kittenBlendPaint.clearRect(0, 0, kittenBlendCanvas.width, kittenBlendCanvas.height);
    kittenBlendPaint.globalCompositeOperation = 'source-over';
    kittenBlendPaint.globalAlpha = 1 - blend;
    kittenBlendPaint.drawImage(sprite, 96 + left, top + 120, paintedWidth, paintedHeight);
    kittenBlendPaint.globalCompositeOperation = 'lighter';
    kittenBlendPaint.globalAlpha = blend;
    kittenBlendPaint.drawImage(next, 96 + left, poseTop(next) + 120, paintedWidth, paintedHeight);
    kittenBlendPaint.globalAlpha = 1;
    kittenBlendPaint.globalCompositeOperation = 'source-over';
    ctx.drawImage(kittenBlendCanvas, -96, -120);
  } else {
    ctx.drawImage(sprite, left, top, paintedWidth, paintedHeight);
  }
  ctx.restore();
}

function drawCat(x: number, y: number, vx: number, vy: number): void {
  const grounded = isCatGrounded();
  if (grounded) {
    ctx.save();
    ctx.translate(x, y);
    const alpha = baseSeason(selectedTheme) === 'winter' ? 0.30 : baseSeason(selectedTheme) === 'spring' ? 0.25 : baseSeason(selectedTheme) === 'summer' ? 0.27 : 0.28;
    drawShadow(25 + Math.abs(vx) * 0.012, alpha, 4);
    ctx.restore();
  }
  if (selectedForm === 'kitten' && kittenPoseArt[selectedCharacter].naturalWidth) {
    drawKittenFrame(x, y, vx, vy, grounded);
    return;
  }
  if (spriteImage.complete && spriteImage.naturalWidth > 0) {
    drawSpriteFrame(x, y, cat.facing, vx, vy);
  } else {
    drawFallbackCat(x, y, vx, vy);
  }
}
