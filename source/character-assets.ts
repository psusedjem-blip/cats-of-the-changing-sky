// Playable character image loading and tint caches.
const spriteImage = new Image();
spriteImage.src = 'assets/characters/zima/animation-clean-atlas.webp';
const zimaIdleKeysImage = new Image();
zimaIdleKeysImage.src = 'assets/characters/zima/idle-four-keys.webp';
const zimaIdleSixteenImage = new Image();
zimaIdleSixteenImage.src = 'assets/characters/zima/idle-sixteen.webp';
const zimaWalkSixtyFourImage = new Image();
zimaWalkSixtyFourImage.src = 'assets/characters/zima/walk-sixty-four.webp';
const zimaMotionImages = {
  crouch: new Image(), launch: new Image(), rise: new Image(), apex: new Image(),
  fall: new Image(), contact: new Image(), sideContact: new Image(), land: new Image(),
};
for (const [family, image] of Object.entries(zimaMotionImages)) {
  const asset = family === 'sideContact' ? 'side-contact' : family;
  image.src = `assets/characters/zima/${asset}-${family === 'launch' || family === 'rise'
    || family === 'apex' || family === 'fall' ? 'sixty-four' : 'sixteen'}.webp`;
}
const turnPoseImage = new Image();
turnPoseImage.src = 'assets/characters/zima/turn-pose.webp';
const zimaTurnFrontImage = new Image();
zimaTurnFrontImage.src = 'assets/characters/zima/turn-front.webp';
const zimaTurnMiddleImage = new Image();
zimaTurnMiddleImage.src = 'assets/characters/zima/turn-middle.webp';
const topContactImage = new Image();
topContactImage.src = 'assets/characters/zima/top-contact.webp';
const undersideContactImage = new Image();
undersideContactImage.src = 'assets/characters/zima/underside-contact.webp';
const airborneBoostImage = new Image();
airborneBoostImage.src = 'assets/characters/zima/airborne-boost.webp';
const fallPoseImage = new Image();
fallPoseImage.src = 'assets/characters/zima/fall-pose.webp';
const fallTuckImage = new Image();
fallTuckImage.src = 'assets/characters/zima/fall-tuck.webp';

// Preserve the scarf's painted highlights and folds while changing only its
// blue cloth pixels. Keep one season's derived canvases in memory at a time.
const SCARF_COLORS: Record<Exclude<SeasonName, 'winter'>, [number, number, number]> = {
  spring: [218, 126, 164],
  summer: [65, 165, 153],
  autumn: [151, 68, 112],
};
const scarfArtCache = new Map<string, HTMLCanvasElement>();
const MAX_SCARF_TINT_CELLS = 72;
function seasonalScarfArt(image: HTMLImageElement, key: string, frame?: SpriteFrame): CanvasImageSource {
  const normalizeZimaWalk = key.startsWith('zima-walk:64:');
  const season = baseSeason(selectedTheme);
  if ((season === 'winter' && !normalizeZimaWalk) || !image.naturalWidth) return image;
  const cached = scarfArtCache.get(key);
  if (cached) {
    scarfArtCache.delete(key);
    scarfArtCache.set(key, cached);
    return cached;
  }
  const result = document.createElement('canvas');
  const sourceWidth = frame?.sw ?? image.naturalWidth;
  const sourceHeight = frame?.sh ?? image.naturalHeight;
  const scale = Math.min(1, 480 / sourceWidth, 400 / sourceHeight);
  result.width = Math.round(sourceWidth * scale);
  result.height = Math.round(sourceHeight * scale);
  const paint = result.getContext('2d', { willReadFrequently: true })!;
  if (frame) paint.drawImage(image, frame.sx, frame.sy, frame.sw, frame.sh, 0, 0, result.width, result.height);
  else paint.drawImage(image, 0, 0, result.width, result.height);
  const pixels = paint.getImageData(0, 0, result.width, result.height);
  const data = pixels.data;
  const color = season === 'winter' ? null : SCARF_COLORS[season];
  const limit = key.startsWith('fall') ? 0.73 : frame ? 0.78 : 0.80;
  const rowStride = result.width * 4;
  for (let y = 0; y < result.height; y++) {
    for (let x = 0; x < result.width; x++) {
      const localX = x / result.width;
      const i = y * rowStride + x * 4;
      if (data[i + 3] < 8) continue;
      let red = data[i], green = data[i + 1], blue = data[i + 2];
      if (normalizeZimaWalk && data[i + 3] >= 32) {
        // The expanded walk was graded darker than Zima's idle and airborne
        // paintings. Lift its warm fur shadows without changing the scarf,
        // eyes, or alpha silhouette as the frame direction flips.
        const warm = Math.min(1, Math.max(0, (red - green - 5) / 14),
          Math.max(0, (green - blue - 5) / 14));
        if (warm > 0) {
          const light = (red + green + blue) / 3;
          const lift = Math.max(0, light < 185 ? 19 + (185 - light) * 0.15
            : 19 - (light - 185) * 0.475) * warm;
          red = data[i] = Math.min(255, Math.round(red + lift));
          green = data[i + 1] = Math.min(255, Math.round(green + lift));
          blue = data[i + 2] = Math.min(255, Math.round(blue + lift));
        }
        if (localX <= limit && blue - red > 20 && blue - green > 4) {
          const cloth = Math.min(1, (blue - red - 16) / 28, (blue - green) / 18);
          red = data[i] = Math.max(0, Math.round(red - 20 * cloth));
          green = data[i + 1] = Math.min(255, Math.round(green + 2 * cloth));
          blue = data[i + 2] = Math.min(255, Math.round(blue + 24 * cloth));
        }
      }
      if (!color || localX > limit || blue - red < 20 || blue - green < 4) continue;
      const cloth = Math.min(1, (blue - red - 16) / 28, (blue - green) / 18);
      if (cloth <= 0) continue;
      const shade = Math.min(1.45, Math.max(0.28, (red * 0.21 + green * 0.72 + blue * 0.07) / 104));
      for (let channel = 0; channel < 3; channel++) {
        const tinted = Math.min(255, color[channel] * shade);
        data[i + channel] = Math.round(data[i + channel] * (1 - cloth) + tinted * cloth);
      }
    }
  }
  paint.putImageData(pixels, 0, 0);
  scarfArtCache.set(key, result);
  if (scarfArtCache.size > MAX_SCARF_TINT_CELLS) {
    const oldest = scarfArtCache.keys().next();
    if (!oldest.done) scarfArtCache.delete(oldest.value);
  }
  return result;
}

const CHARACTER_ORDER: CharacterId[] = ['zima', 'earl-grey', 'betty-davis', 'gracie-bell'];
const CHARACTER_META: Record<CharacterId, { name: string; hint: string; portrait: string; }> = {
  zima: { name: 'Zima', hint: 'Bright adventurer', portrait: 'assets/characters/zima/turn-pose.webp' },
  'earl-grey': { name: 'Earl Grey', hint: 'Sturdy explorer', portrait: 'assets/characters/earl-grey/idle.webp' },
  'betty-davis': { name: 'Betty Davis', hint: 'Petite wanderer', portrait: 'assets/characters/betty-davis/idle.webp' },
  'gracie-bell': { name: 'Gracie Bell', hint: 'Graceful climber', portrait: 'assets/characters/gracie-bell/idle.webp' },
};
const kittenLiftArt = new Image();
kittenLiftArt.src = 'assets/characters/kitten-lift.webp';
const kittenArt = {} as Record<CharacterId, HTMLImageElement>;
const kittenPoseArt = {} as Record<CharacterId, HTMLImageElement>;
const kittenAirArt = {} as Record<CharacterId, HTMLImageElement>;
const kittenWalkArt = {} as Record<CharacterId, HTMLImageElement>;
type KittenAirFamily = 'launch' | 'rise' | 'apex' | 'fall' | 'side-contact'
  | 'underside-contact' | 'boost-contact' | 'top-contact' | 'ground-land';
const KITTEN_AIR_FAMILIES: KittenAirFamily[] = ['launch', 'rise', 'apex', 'fall',
  'side-contact', 'underside-contact', 'boost-contact', 'top-contact', 'ground-land'];
const kittenMotionArt: Partial<Record<CharacterId, Record<KittenAirFamily, HTMLImageElement>>> = {};
function loadKittenMotionArt(character: CharacterId): void {
  if (kittenMotionArt[character]) return;
  kittenMotionArt[character] = Object.fromEntries(KITTEN_AIR_FAMILIES.map(family => {
    const image = new Image();
    image.src = `assets/characters/${character}/kitten-${family}-sixty-four.webp`;
    return [family, image];
  })) as Record<KittenAirFamily, HTMLImageElement>;
}
for (const character of CHARACTER_ORDER) {
  const image = new Image(); image.src = `assets/characters/${character}/kitten.webp`;
  kittenArt[character] = image;
  const poses = new Image(); poses.src = `assets/characters/${character}/kitten-poses.webp`;
  kittenPoseArt[character] = poses;
  const air = new Image(); air.src = `assets/characters/${character}/kitten-air-poses.webp`;
  kittenAirArt[character] = air;
  const walk = new Image(); walk.src = `assets/characters/${character}/kitten-walk-sixty-four.webp`;
  kittenWalkArt[character] = walk;
}
const COMPANION_IDS: CompanionId[] = ['earl-grey', 'betty-davis', 'gracie-bell'];
const COMPANION_POSES: CompanionPose[] = ['idle', 'walk', 'rise', 'fall', 'contact', 'land'];
const companionArt = {} as Record<CompanionId, Record<CompanionPose, HTMLImageElement>>;
const companionWalkSixtyFour = {} as Record<CompanionId, HTMLImageElement>;
const companionIdleSixteen = {} as Record<CompanionId, HTMLImageElement>;
for (const character of COMPANION_IDS) {
  companionWalkSixtyFour[character] = new Image();
  companionWalkSixtyFour[character].src = `assets/characters/${character}/walk-sixty-four.webp`;
  companionIdleSixteen[character] = new Image();
  companionIdleSixteen[character].src = `assets/characters/${character}/idle-sixteen.webp`;
}
type CompanionMotionFamily = 'crouch' | 'launch' | 'rise' | 'apex' | 'fall' | 'groundLand';
const companionMotionKeys = {} as Record<CompanionId, Record<CompanionMotionFamily, HTMLImageElement>>;
for (const character of COMPANION_IDS) {
  const images = {} as Record<CompanionMotionFamily, HTMLImageElement>;
  for (const family of ['crouch', 'launch', 'rise', 'apex', 'fall', 'groundLand'] as CompanionMotionFamily[]) {
    images[family] = new Image();
    images[family].src = `assets/characters/${character}/${family === 'launch' || family === 'rise'
      || family === 'apex' || family === 'fall' || family === 'groundLand'
      ? `${family === 'groundLand' ? 'ground-land' : family}-sixty-four` : `${family}-keys`}.webp`;
  }
  companionMotionKeys[character] = images;
}
type CompanionContactFamily = 'side-contact' | 'underside-contact' | 'boost-contact' | 'top-contact';
const COMPANION_CONTACT_FAMILIES: CompanionContactFamily[] = [
  'side-contact', 'underside-contact', 'boost-contact', 'top-contact'];
const companionContactArt = {} as Record<CompanionId, Record<CompanionContactFamily, HTMLImageElement>>;
for (const character of COMPANION_IDS) {
  companionContactArt[character] = Object.fromEntries(COMPANION_CONTACT_FAMILIES.map(family => {
    const image = new Image();
    image.src = `assets/characters/${character}/${family}-sixteen.webp`;
    return [family, image];
  })) as Record<CompanionContactFamily, HTMLImageElement>;
}
const earlEventArt = {
  launch: new Image(), apex: new Image(), fallTuck: new Image(), recover: new Image(),
  sideContact: new Image(), topContact: new Image(), undersideContact: new Image(),
  boostContact: new Image(), turn: new Image(),
};
earlEventArt.launch.src = 'assets/characters/earl-grey/launch.webp';
earlEventArt.apex.src = 'assets/characters/earl-grey/apex.webp';
earlEventArt.fallTuck.src = 'assets/characters/earl-grey/fall-tuck.webp';
earlEventArt.recover.src = 'assets/characters/earl-grey/recover.webp';
earlEventArt.sideContact.src = 'assets/characters/earl-grey/side-contact.webp';
earlEventArt.topContact.src = 'assets/characters/earl-grey/top-contact.webp';
earlEventArt.undersideContact.src = 'assets/characters/earl-grey/underside-contact.webp';
earlEventArt.boostContact.src = 'assets/characters/earl-grey/boost-contact.webp';
earlEventArt.turn.src = 'assets/characters/earl-grey/turn.webp';
type CompanionEventKey = keyof typeof earlEventArt;
function companionEventImages(character: CompanionId): typeof earlEventArt {
  const names: Record<CompanionEventKey, string> = {
    launch: 'launch', apex: 'apex', fallTuck: 'fall-tuck', recover: 'recover',
    sideContact: 'side-contact', topContact: 'top-contact',
    undersideContact: 'underside-contact', boostContact: 'boost-contact', turn: 'turn',
  };
  const images = {} as typeof earlEventArt;
  for (const key of Object.keys(names) as CompanionEventKey[]) {
    images[key] = new Image();
    images[key].src = `assets/characters/${character}/${names[key]}.webp`;
  }
  return images;
}
const companionEventArt: Record<CompanionId, typeof earlEventArt> = {
  'earl-grey': earlEventArt,
  'betty-davis': companionEventImages('betty-davis'),
  'gracie-bell': companionEventImages('gracie-bell'),
};
const companionArtState = { 'earl-grey': 'loading', 'betty-davis': 'loading', 'gracie-bell': 'loading' } as Record<CompanionId, AssetState>;
const companionTintCache = new Map<string, HTMLCanvasElement>();
const COMPANION_CLOTH: Record<CompanionId, Record<SeasonName, [number, number, number]>> = {
  'earl-grey': { winter: [106, 132, 178], spring: [181, 119, 153], summer: [104, 152, 113], autumn: [163, 94, 69] },
  'betty-davis': { winter: [138, 169, 193], spring: [177, 118, 168], summer: [203, 165, 104], autumn: [167, 104, 132] },
  'gracie-bell': { winter: [111, 151, 183], spring: [185, 139, 171], summer: [81, 164, 157], autumn: [193, 147, 83] },
};
const GRACIE_RIBBON_BOUNDS: Record<CompanionPose, [number, number, number, number]> = {
  idle: [420, 145, 580, 260], walk: [425, 145, 585, 265],
  rise: [375, 115, 510, 205], fall: [390, 185, 495, 340],
  contact: [410, 120, 565, 255], land: [410, 145, 580, 275],
};
function seasonalCompanionArt(character: CompanionId, pose: CompanionPose, sourceOverride?: HTMLImageElement): CanvasImageSource {
  const source = sourceOverride ?? companionArt[character][pose];
  if ((baseSeason(selectedTheme) === 'autumn' && character === 'gracie-bell') || (baseSeason(selectedTheme) === 'spring' && character === 'betty-davis')) return source;
  const key = `${character}:${pose}:${selectedTheme}:${sourceOverride?.src ?? 'base'}`;
  const cached = companionTintCache.get(key);
  if (cached) return cached;
  const result = document.createElement('canvas');
  result.width = source.naturalWidth; result.height = source.naturalHeight;
  const paint = result.getContext('2d', { willReadFrequently: true })!;
  paint.drawImage(source, 0, 0);
  const pixels = paint.getImageData(0, 0, result.width, result.height);
  const data = pixels.data;
  const target = COMPANION_CLOTH[character][baseSeason(selectedTheme)];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 16) continue;
    if (character === 'gracie-bell') {
      const x = (i / 4) % result.width, y = Math.floor(i / 4 / result.width);
      const motionAtlas = sourceOverride && result.height === 356 && result.width % 500 === 0;
      const compactMotionAtlas = sourceOverride
        && result.width === 2000 && result.height === 1424;
      const compactContactAtlas = sourceOverride && pose === 'contact'
        && result.width === 640 && result.height === 456;
      const [left, top, right, bottom] = compactContactAtlas ? [55, 20, 140, 95]
        : compactMotionAtlas ? [110, 42, 215, 135]
        : motionAtlas ? [220, 85, 430, 270] : GRACIE_RIBBON_BOUNDS[pose];
      const localX = compactContactAtlas ? x % 160 : compactMotionAtlas ? x % 250 : motionAtlas ? x % 500 : x;
      const localY = compactContactAtlas ? y % 114 : compactMotionAtlas ? y % 178 : y;
      if (localX < left || localX > right || localY < top || localY > bottom) continue;
    }
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const high = Math.max(r, g, b), low = Math.min(r, g, b), span = high - low;
    if (high < 28 || span < 10) continue;
    const saturation = span / high;
    let hue = high === r ? 60 * ((g - b) / span % 6) : high === g ? 60 * ((b - r) / span + 2) : 60 * ((r - g) / span + 4);
    if (hue < 0) hue += 360;
    const cloth = character === 'earl-grey' ? hue >= 45 && hue <= 100 && saturation > 0.16
      : character === 'betty-davis' ? hue >= 275 && hue <= 345 && saturation > 0.10
        : hue >= 25 && hue <= 50 && saturation > 0.48 && high > 75;
    if (!cloth) continue;
    const shade = Math.max(0.30, Math.min(1.4, (r * 0.21 + g * 0.72 + b * 0.07) / 120));
    for (let channel = 0; channel < 3; channel++) data[i + channel] = Math.min(255, Math.round(target[channel] * shade));
  }
  paint.putImageData(pixels, 0, 0);
  companionTintCache.set(key, result);
  return result;
}
for (const character of COMPANION_IDS) {
  const poses = {} as Record<CompanionPose, HTMLImageElement>;
  companionArt[character] = poses;
  let loaded = 0;
  for (const pose of COMPANION_POSES) {
    const image = new Image();
    image.onload = () => { if (++loaded === COMPANION_POSES.length) companionArtState[character] = 'ready'; };
    image.onerror = () => { companionArtState[character] = 'failed'; console.error(`${character} ${pose} art failed to load.`); };
    image.src = `assets/characters/${character}/${pose}.webp`;
    poses[pose] = image;
  }
}
