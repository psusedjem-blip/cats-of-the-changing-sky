"use strict";
const WORLD_CATALOG = {
    winter: { order: 0, kind: 'season', chapterOrnaments: true, season: 'winter', sceneTemplate: 'winter', groundHeight: .46, groundSurface: 0.75, veilColors: ['86,181,196', '78,115,186', '127,92,183'], skyColor: '#081e40', upperAnchor: 12000, starAnchor: 23000, panelSpan: 14000, label: 'Winter', subtitle: 'Moonlit snow and ringing bells', normal: 'Bell', medium: 'Silver Bell', strong: 'Crystal Bell', airborne: 'Aurora Bird', accent: '#9fe8da', card: '#173c56' },
    spring: { order: 2, kind: 'season', chapterOrnaments: true, season: 'spring', sceneTemplate: 'spring', groundHeight: .46, groundSurface: 0.70, veilColors: ['209,157,221', '118,183,225', '238,189,215'], skyColor: '#3446a6', upperAnchor: 12000, starAnchor: 23000, panelSpan: 14000, label: 'Spring', subtitle: 'Rain, blossoms, and dragonflies', normal: 'Raindrop', medium: 'Blossom', strong: 'Glow Bloom', airborne: 'Dragonfly', accent: '#ff96cf', card: '#2b5f60' },
    summer: { order: 4, kind: 'season', chapterOrnaments: true, season: 'summer', sceneTemplate: 'summer', groundHeight: .46, groundSurface: 0.69, veilColors: ['238,228,168', '172,212,247', '227,192,214'], skyColor: '#76b7f5', upperAnchor: 12000, starAnchor: 23000, panelSpan: 14000, label: 'Summer', subtitle: 'Sunflowers, swallows, and warm fields', normal: 'Sunflower', medium: 'Golden Bloom', strong: 'Radiant Flower', airborne: 'Swallow', accent: '#ffd36d', card: '#5c7c2f' },
    autumn: { order: 6, kind: 'season', chapterOrnaments: true, season: 'autumn', sceneTemplate: 'autumn', groundHeight: .46, groundSurface: 0.70, veilColors: ['182,103,151', '130,103,182', '220,134,112'], skyColor: '#231838', upperAnchor: 12000, starAnchor: 23000, panelSpan: 14000, label: 'Autumn', subtitle: 'Pumpkins, crows, and harvest fields', normal: 'Pumpkin', medium: 'Harvest Gourd', strong: "Jack-o'-Lantern", airborne: 'Crow', accent: '#ffb062', card: '#75411c' },
    'starlight-eve': { order: 1, kind: 'festival', chapterOrnaments: false, season: 'winter', sceneTemplate: 'winter', groundHeight: .46, groundSurface: 0.75, veilColors: ['88,153,216', '155,122,209', '94,207,199'], skyColor: '#111b40', upperAnchor: 12000, starAnchor: 25000, panelSpan: 14000, unlockCost: 30, label: 'Starlight Eve', subtitle: 'An alpine harbor beneath an astronomical lighthouse', normal: 'Star Bell', medium: 'Moon Bell', strong: 'Astral Bell', airborne: 'Snowy Owl', accent: '#b9dfff', card: '#26365b' },
    'great-egg-hunt': { order: 3, kind: 'festival', chapterOrnaments: false, season: 'spring', sceneTemplate: 'spring', groundHeight: .46, groundSurface: 0.70, veilColors: ['241,183,211', '198,199,243', '231,218,167'], skyColor: '#8495c9', upperAnchor: 12000, starAnchor: 25000, panelSpan: 14000, unlockCost: 45, label: 'Great Egg Hunt', subtitle: 'Terraced gardens and a cliffside conservatory', normal: 'Painted Egg', medium: 'Bloom Egg', strong: 'Golden Egg', airborne: 'Garden Butterfly', accent: '#f6a3b4', card: '#53705a' },
    'fireworks-fair': { order: 5, kind: 'festival', chapterOrnaments: false, season: 'summer', sceneTemplate: 'summer', groundHeight: .46, groundSurface: 0.69, veilColors: ['220,118,167', '91,153,222', '247,188,108'], skyColor: '#142652', upperAnchor: 12000, starAnchor: 25000, panelSpan: 14000, unlockCost: 60, label: 'Fireworks Fair', subtitle: 'A coastal pier under a summer festival sky', normal: 'Pinwheel', medium: 'Festival Wheel', strong: 'Radiant Wheel', airborne: 'Flying Fish', accent: '#ffc778', card: '#345a83' },
    'moonlit-masquerade': { order: 7, kind: 'festival', chapterOrnaments: false, season: 'autumn', sceneTemplate: 'autumn', groundHeight: .90, groundSurface: 0.70, veilColors: ['159,90,172', '100,117,187', '211,127,164'], skyColor: '#20152d', upperAnchor: 12000, starAnchor: 25000, panelSpan: 14000, unlockCost: 75, label: 'Moonlit Masquerade', subtitle: 'Treehouses and lanterns above an autumn forest', normal: 'Lantern', medium: 'Moon Lantern', strong: 'Ghost Lantern', airborne: 'Friendly Bat', accent: '#e4a5d6', card: '#51395d' },
    'great-yarn-tangle': { order: 8, kind: 'world', chapterOrnaments: false, season: 'spring', sceneTemplate: 'spring', groundHeight: .46, groundSurface: 0.18, veilColors: ['211,128,177', '149,114,213', '238,173,151'], skyColor: '#3a2e68', upperAnchor: 12000, starAnchor: 25000, panelSpan: 14000, unlockCost: 90, label: 'The Great Yarn Tangle', subtitle: 'A knitted world rising to a starry loom', normal: 'Bell', medium: 'Silver Bell', strong: 'Crystal Bell', airborne: 'Dragonfly', accent: '#f3b6a6', card: '#874b68' },
    'turtleback-world': { order: 9, kind: 'world', chapterOrnaments: false, season: 'summer', sceneTemplate: 'spring', groundHeight: .46, groundSurface: 0.09, veilColors: ['100,165,214', '91,197,170', '171,165,226'], skyColor: '#0e2567', upperAnchor: 12000, starAnchor: 25000, panelSpan: 14000, unlockCost: 105, label: 'Turtleback World', subtitle: 'A tiny landscape on a giant turtle', normal: 'Bell', medium: 'Silver Bell', strong: 'Crystal Bell', airborne: 'Swallow', accent: '#b6d39a', card: '#4e7a65' },
    'cat-lockup-expedition': { order: 10, kind: 'world', chapterOrnaments: false, season: 'autumn', sceneTemplate: 'autumn', groundHeight: .46, groundSurface: 0.34, veilColors: ['179,128,207', '231,146,112', '117,151,209'], skyColor: '#273a7c', upperAnchor: 12000, starAnchor: 21000, panelSpan: 14000, unlockCost: 120, label: 'Cat Lockup Expedition', subtitle: 'A warm rescue climb through old stone towers', normal: 'Bell', medium: 'Silver Bell', strong: 'Crystal Bell', airborne: 'Crow', accent: '#ffd195', card: '#405479' },
    'moonlit-aquarium': { order: 11, kind: 'world', chapterOrnaments: false, season: 'winter', sceneTemplate: 'winter', groundHeight: .46, groundSurface: 0.40, veilColors: ['74,178,207', '127,134,225', '125,208,190'], skyColor: '#172455', upperAnchor: 12000, starAnchor: 21000, panelSpan: 14000, unlockCost: 135, label: 'Moonlit Aquarium', subtitle: 'An ocean within a moonlit room', normal: 'Bell', medium: 'Silver Bell', strong: 'Crystal Bell', airborne: 'Aurora Bird', accent: '#a7e5ee', card: '#2c587c' },
};
const THEME_ORDER = Object.keys(WORLD_CATALOG).sort((a, b) => WORLD_CATALOG[a].order - WORLD_CATALOG[b].order);
const NEW_WORLD_ORDER = THEME_ORDER.filter((theme) => WORLD_CATALOG[theme].kind === 'world');
const UNLOCKABLE_WORLD_ORDER = THEME_ORDER.filter((theme) => WORLD_CATALOG[theme].unlockCost !== undefined);
function isNewWorld(theme) { return WORLD_CATALOG[theme].kind === 'world'; }
function isUnlockableWorld(theme) {
    return Object.prototype.hasOwnProperty.call(WORLD_CATALOG, theme)
        && WORLD_CATALOG[theme].unlockCost !== undefined;
}
function baseSeason(theme) { return WORLD_CATALOG[theme].season; }
const THEME_META = WORLD_CATALOG;
const WORLD_SKY_COLOR = Object.fromEntries(THEME_ORDER.map(theme => [theme, WORLD_CATALOG[theme].skyColor]));
const SCENE_LAYER_LAYOUT = {
    winter: { far: [0.15, 0.76], mid: [0.36, 0.62], near: [0.18, 0.70] },
    spring: { far: [0.15, 0.75], mid: [0.32, 0.65], near: [0.00, 0.90] },
    summer: { far: [0.15, 0.75], mid: [0.34, 0.64], near: [0.10, 0.80] },
    autumn: { far: [0.15, 0.75], mid: [0.18, 0.78], near: [0.00, 0.90] },
};
const SCENE_LAYOUT = Object.fromEntries(THEME_ORDER.map(theme => [theme, {
        ...SCENE_LAYER_LAYOUT[WORLD_CATALOG[theme].sceneTemplate],
        groundSurface: WORLD_CATALOG[theme].groundSurface,
    }]));
function validateWorldCatalog() {
    const orders = new Set();
    for (const theme of THEME_ORDER) {
        const world = WORLD_CATALOG[theme];
        if (orders.has(world.order) || !world.label || world.upperAnchor <= 0
            || world.starAnchor <= world.upperAnchor || world.panelSpan <= 0
            || world.groundSurface <= 0 || world.groundSurface >= 1
            || (world.kind === 'season') !== (world.unlockCost === undefined)) {
            throw new Error(`Invalid world catalog entry: ${theme}`);
        }
        orders.add(world.order);
    }
}
validateWorldCatalog();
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
const SCARF_COLORS = {
    spring: [218, 126, 164],
    summer: [65, 165, 153],
    autumn: [151, 68, 112],
};
const scarfArtCache = new Map();
const MAX_SCARF_TINT_CELLS = 72;
function seasonalScarfArt(image, key, frame) {
    const normalizeZimaWalk = key.startsWith('zima-walk:64:');
    const season = baseSeason(selectedTheme);
    if ((season === 'winter' && !normalizeZimaWalk) || !image.naturalWidth)
        return image;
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
    const paint = result.getContext('2d', { willReadFrequently: true });
    if (frame)
        paint.drawImage(image, frame.sx, frame.sy, frame.sw, frame.sh, 0, 0, result.width, result.height);
    else
        paint.drawImage(image, 0, 0, result.width, result.height);
    const pixels = paint.getImageData(0, 0, result.width, result.height);
    const data = pixels.data;
    const color = season === 'winter' ? null : SCARF_COLORS[season];
    const limit = key.startsWith('fall') ? 0.73 : frame ? 0.78 : 0.80;
    const rowStride = result.width * 4;
    for (let y = 0; y < result.height; y++) {
        for (let x = 0; x < result.width; x++) {
            const localX = x / result.width;
            const i = y * rowStride + x * 4;
            if (data[i + 3] < 8)
                continue;
            let red = data[i], green = data[i + 1], blue = data[i + 2];
            if (normalizeZimaWalk && data[i + 3] >= 32) {
                // The expanded walk was graded darker than Zima's idle and airborne
                // paintings. Lift its warm fur shadows without changing the scarf,
                // eyes, or alpha silhouette as the frame direction flips.
                const warm = Math.min(1, Math.max(0, (red - green - 5) / 14), Math.max(0, (green - blue - 5) / 14));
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
            if (!color || localX > limit || blue - red < 20 || blue - green < 4)
                continue;
            const cloth = Math.min(1, (blue - red - 16) / 28, (blue - green) / 18);
            if (cloth <= 0)
                continue;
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
        if (!oldest.done)
            scarfArtCache.delete(oldest.value);
    }
    return result;
}
const CHARACTER_ORDER = ['zima', 'earl-grey', 'betty-davis', 'gracie-bell'];
const CHARACTER_META = {
    zima: { name: 'Zima', hint: 'Bright adventurer', portrait: 'assets/characters/zima/turn-pose.webp' },
    'earl-grey': { name: 'Earl Grey', hint: 'Sturdy explorer', portrait: 'assets/characters/earl-grey/idle.webp' },
    'betty-davis': { name: 'Betty Davis', hint: 'Petite wanderer', portrait: 'assets/characters/betty-davis/idle.webp' },
    'gracie-bell': { name: 'Gracie Bell', hint: 'Graceful climber', portrait: 'assets/characters/gracie-bell/idle.webp' },
};
const kittenLiftArt = new Image();
kittenLiftArt.src = 'assets/characters/kitten-lift.webp';
const kittenArt = {};
const kittenPoseArt = {};
const kittenAirArt = {};
const kittenWalkArt = {};
const KITTEN_AIR_FAMILIES = ['launch', 'rise', 'apex', 'fall',
    'side-contact', 'underside-contact', 'boost-contact', 'top-contact', 'ground-land'];
const kittenMotionArt = {};
function loadKittenMotionArt(character) {
    if (kittenMotionArt[character])
        return;
    kittenMotionArt[character] = Object.fromEntries(KITTEN_AIR_FAMILIES.map(family => {
        const image = new Image();
        image.src = `assets/characters/${character}/kitten-${family}-sixty-four.webp`;
        return [family, image];
    }));
}
for (const character of CHARACTER_ORDER) {
    const image = new Image();
    image.src = `assets/characters/${character}/kitten.webp`;
    kittenArt[character] = image;
    const poses = new Image();
    poses.src = `assets/characters/${character}/kitten-poses.webp`;
    kittenPoseArt[character] = poses;
    const air = new Image();
    air.src = `assets/characters/${character}/kitten-air-poses.webp`;
    kittenAirArt[character] = air;
    const walk = new Image();
    walk.src = `assets/characters/${character}/kitten-walk-sixty-four.webp`;
    kittenWalkArt[character] = walk;
}
const COMPANION_IDS = ['earl-grey', 'betty-davis', 'gracie-bell'];
const COMPANION_POSES = ['idle', 'walk', 'rise', 'fall', 'contact', 'land'];
const companionArt = {};
const companionWalkSixtyFour = {};
const companionIdleSixteen = {};
for (const character of COMPANION_IDS) {
    companionWalkSixtyFour[character] = new Image();
    companionWalkSixtyFour[character].src = `assets/characters/${character}/walk-sixty-four.webp`;
    companionIdleSixteen[character] = new Image();
    companionIdleSixteen[character].src = `assets/characters/${character}/idle-sixteen.webp`;
}
const companionMotionKeys = {};
for (const character of COMPANION_IDS) {
    const images = {};
    for (const family of ['crouch', 'launch', 'rise', 'apex', 'fall', 'groundLand']) {
        images[family] = new Image();
        images[family].src = `assets/characters/${character}/${family === 'launch' || family === 'rise'
            || family === 'apex' || family === 'fall' || family === 'groundLand'
            ? `${family === 'groundLand' ? 'ground-land' : family}-sixty-four` : `${family}-keys`}.webp`;
    }
    companionMotionKeys[character] = images;
}
const COMPANION_CONTACT_FAMILIES = [
    'side-contact', 'underside-contact', 'boost-contact', 'top-contact'
];
const companionContactArt = {};
for (const character of COMPANION_IDS) {
    companionContactArt[character] = Object.fromEntries(COMPANION_CONTACT_FAMILIES.map(family => {
        const image = new Image();
        image.src = `assets/characters/${character}/${family}-sixteen.webp`;
        return [family, image];
    }));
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
function companionEventImages(character) {
    const names = {
        launch: 'launch', apex: 'apex', fallTuck: 'fall-tuck', recover: 'recover',
        sideContact: 'side-contact', topContact: 'top-contact',
        undersideContact: 'underside-contact', boostContact: 'boost-contact', turn: 'turn',
    };
    const images = {};
    for (const key of Object.keys(names)) {
        images[key] = new Image();
        images[key].src = `assets/characters/${character}/${names[key]}.webp`;
    }
    return images;
}
const companionEventArt = {
    'earl-grey': earlEventArt,
    'betty-davis': companionEventImages('betty-davis'),
    'gracie-bell': companionEventImages('gracie-bell'),
};
const companionArtState = { 'earl-grey': 'loading', 'betty-davis': 'loading', 'gracie-bell': 'loading' };
const companionTintCache = new Map();
const COMPANION_CLOTH = {
    'earl-grey': { winter: [106, 132, 178], spring: [181, 119, 153], summer: [104, 152, 113], autumn: [163, 94, 69] },
    'betty-davis': { winter: [138, 169, 193], spring: [177, 118, 168], summer: [203, 165, 104], autumn: [167, 104, 132] },
    'gracie-bell': { winter: [111, 151, 183], spring: [185, 139, 171], summer: [81, 164, 157], autumn: [193, 147, 83] },
};
const GRACIE_RIBBON_BOUNDS = {
    idle: [420, 145, 580, 260], walk: [425, 145, 585, 265],
    rise: [375, 115, 510, 205], fall: [390, 185, 495, 340],
    contact: [410, 120, 565, 255], land: [410, 145, 580, 275],
};
function seasonalCompanionArt(character, pose, sourceOverride) {
    const source = sourceOverride ?? companionArt[character][pose];
    if ((baseSeason(selectedTheme) === 'autumn' && character === 'gracie-bell') || (baseSeason(selectedTheme) === 'spring' && character === 'betty-davis'))
        return source;
    const key = `${character}:${pose}:${selectedTheme}:${sourceOverride?.src ?? 'base'}`;
    const cached = companionTintCache.get(key);
    if (cached)
        return cached;
    const result = document.createElement('canvas');
    result.width = source.naturalWidth;
    result.height = source.naturalHeight;
    const paint = result.getContext('2d', { willReadFrequently: true });
    paint.drawImage(source, 0, 0);
    const pixels = paint.getImageData(0, 0, result.width, result.height);
    const data = pixels.data;
    const target = COMPANION_CLOTH[character][baseSeason(selectedTheme)];
    for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] < 16)
            continue;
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
            if (localX < left || localX > right || localY < top || localY > bottom)
                continue;
        }
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const high = Math.max(r, g, b), low = Math.min(r, g, b), span = high - low;
        if (high < 28 || span < 10)
            continue;
        const saturation = span / high;
        let hue = high === r ? 60 * ((g - b) / span % 6) : high === g ? 60 * ((b - r) / span + 2) : 60 * ((r - g) / span + 4);
        if (hue < 0)
            hue += 360;
        const cloth = character === 'earl-grey' ? hue >= 45 && hue <= 100 && saturation > 0.16
            : character === 'betty-davis' ? hue >= 275 && hue <= 345 && saturation > 0.10
                : hue >= 25 && hue <= 50 && saturation > 0.48 && high > 75;
        if (!cloth)
            continue;
        const shade = Math.max(0.30, Math.min(1.4, (r * 0.21 + g * 0.72 + b * 0.07) / 120));
        for (let channel = 0; channel < 3; channel++)
            data[i + channel] = Math.min(255, Math.round(target[channel] * shade));
    }
    paint.putImageData(pixels, 0, 0);
    companionTintCache.set(key, result);
    return result;
}
for (const character of COMPANION_IDS) {
    const poses = {};
    companionArt[character] = poses;
    let loaded = 0;
    for (const pose of COMPANION_POSES) {
        const image = new Image();
        image.onload = () => { if (++loaded === COMPANION_POSES.length)
            companionArtState[character] = 'ready'; };
        image.onerror = () => { companionArtState[character] = 'failed'; console.error(`${character} ${pose} art failed to load.`); };
        image.src = `assets/characters/${character}/${pose}.webp`;
        poses[pose] = image;
    }
}
// Score parsing, migration, ranking, and persistence for the single-bundle runtime.
function parseStoredScore(value) {
    if (typeof value === 'string' && /^\d+$/.test(value))
        return { score: BigInt(value), approximate: false };
    if (typeof value === 'string' && /^\d+(?:\.\d+)?e\+?\d+$/i.test(value)) {
        const parsed = parseStoredScore(Number(value));
        return parsed ? { score: parsed.score, approximate: true } : null;
    }
    if (typeof value === 'number' && Number.isFinite(value) && Number.isInteger(value) && value >= 0) {
        const decimal = value.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 0 });
        return { score: BigInt(decimal), approximate: !Number.isSafeInteger(value) };
    }
    return null;
}
const GAME_MODES = ['classic', 'zen', 'expedition'];
const SCORES_KEY = 'zima-skybells-scores';
const bestByMode = { classic: 0n, zen: 0n, expedition: 0n };
const bestApproximateByMode = { classic: false, zen: false, expedition: false };
let scoreHistory = [];
let legacyBest;
function validCount(value) {
    return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}
function parseScoreRecord(row) {
    if (!row || typeof row !== 'object')
        return null;
    const r = row;
    const parsed = parseStoredScore(r.score);
    if (!parsed || !validCount(r.bounces) || !validCount(r.multiplier) ||
        !r.theme || !THEME_ORDER.includes(r.theme) || !r.mode || !GAME_MODES.includes(r.mode) ||
        (r.cat !== undefined && !CHARACTER_ORDER.includes(r.cat)) ||
        (r.at !== undefined && !validCount(r.at)) || (r.retries !== undefined && !validCount(r.retries)) ||
        [r.approximate, r.equipped, r.kitten].some(flag => flag !== undefined && typeof flag !== 'boolean'))
        return null;
    return { score: parsed.score, approximate: r.approximate || parsed.approximate,
        equipped: r.equipped === true, bounces: r.bounces, multiplier: r.multiplier, retries: r.retries,
        theme: r.theme, mode: r.mode, cat: r.cat ?? 'zima', kitten: r.kitten === true, at: r.at ?? 0 };
}
function rankedScores(rows) {
    rows.sort((a, b) => a.score === b.score ? b.at - a.at : a.score > b.score ? -1 : 1);
    const counts = new Map();
    return rows.filter(run => {
        const track = `${run.mode}:${!!run.equipped}`;
        const count = counts.get(track) ?? 0;
        counts.set(track, count + 1);
        return count < 40;
    });
}
function encodeScores(rows) {
    return JSON.stringify(rows.map(run => ({ ...run, score: run.score.toString() })));
}
function considerBest(run) {
    if (!run.equipped && (run.score > bestByMode[run.mode] ||
        (run.score === bestByMode[run.mode] && bestApproximateByMode[run.mode] && !run.approximate))) {
        bestByMode[run.mode] = run.score;
        bestApproximateByMode[run.mode] = !!run.approximate;
    }
}
function refreshScores() {
    legacyBest = parseStoredScore(localStorage.getItem('zima-skybells-legacy-best') || localStorage.getItem('zima-skybells-best'));
    if (legacyBest)
        legacyBest.approximate ||= localStorage.getItem('zima-skybells-legacy-best-approx') === '1';
    for (const mode of GAME_MODES) {
        const saved = parseStoredScore(localStorage.getItem(`zima-skybells-best-${mode}`));
        bestByMode[mode] = saved?.score ?? 0n;
        bestApproximateByMode[mode] = !!saved && (saved.approximate || localStorage.getItem(`zima-skybells-best-${mode}-approx`) === '1');
    }
    scoreHistory = [];
    try {
        const saved = JSON.parse(localStorage.getItem(SCORES_KEY) || '[]');
        if (Array.isArray(saved)) {
            const rows = saved.map(parseScoreRecord).filter((r) => r !== null);
            rows.forEach(considerBest);
            scoreHistory = rankedScores(rows);
        }
    }
    catch (error) {
        console.warn('Score history could not be loaded.', error);
    }
}
refreshScores();
window.addEventListener('storage', event => {
    if (event.storageArea === localStorage && (!event.key || event.key === SCORES_KEY || event.key.startsWith('zima-skybells-best') ||
        event.key.startsWith('zima-skybells-legacy-best'))) {
        refreshScores();
        lastBoardUi = '';
    }
});
// Serialize the read/modify/write with other extension tabs, including imports.
async function withScoreLock(write) {
    if (navigator.locks)
        await navigator.locks.request(SCORES_KEY, write);
    else
        write();
}
function bestForMode(mode = selectedMode) { return bestByMode[mode]; }
function bestEquippedForMode(mode = selectedMode) {
    return scoreHistory.filter(run => run.mode === mode && run.equipped)
        .reduce((best, run) => run.score > best ? run.score : best, 0n);
}
function bestIsApproximate(mode = selectedMode) {
    return bestApproximateByMode[mode];
}
function formatScore(value) { return value.toLocaleString('en-US'); }
function tierPoints(kind) { return kind === 'crystal' ? 30 : kind === 'silver' ? 20 : 10; }
function awardPoints(base) {
    const basePoints = BigInt(base);
    scoreBase += basePoints;
    scoreMultiplierBonus += basePoints * BigInt(multiplier - 1);
    score = scoreBase + scoreMultiplierBonus;
    observeAchievement('score', Number(score > BigInt(Number.MAX_SAFE_INTEGER) ? BigInt(Number.MAX_SAFE_INTEGER) : score));
}
async function recordScore() {
    if (runDebugged || score <= 0n || bellCount <= 0)
        return;
    if (selectedMode === 'expedition' && state !== 'expeditionComplete')
        return;
    // The caller may reset the game before the lock becomes available.
    const run = { score, equipped: runEquipped, bounces: bellCount, multiplier,
        retries: selectedMode === 'expedition' ? expeditionRetries : undefined,
        theme: selectedTheme, mode: selectedMode, cat: selectedCharacter, kitten: selectedForm === 'kitten', at: Date.now() };
    try {
        await withScoreLock(() => {
            refreshScores();
            considerBest(run);
            scoreHistory = rankedScores([run, ...scoreHistory]);
            lastBoardUi = '';
            localStorage.setItem(SCORES_KEY, encodeScores(scoreHistory));
            if (!run.equipped) {
                const key = `zima-skybells-best-${run.mode}`;
                localStorage.setItem(key, bestByMode[run.mode].toString());
                localStorage.setItem(key + '-approx', bestApproximateByMode[run.mode] ? '1' : '0');
            }
        });
    }
    catch (error) {
        console.warn('Score could not be saved.', error);
    }
}
// Browser input binding for the single-bundle runtime.
function clearSteering() {
    keys.clear();
    pointerActive = false;
    inputMode = 'none';
    cat.vx = 0;
}
function bindGameInput() {
    window.addEventListener('blur', clearSteering);
    document.addEventListener('visibilitychange', () => { if (document.hidden)
        clearSteering(); });
    window.addEventListener('resize', resize);
    function canvasPoint(event) {
        const rect = canvas.getBoundingClientRect();
        return { x: (event.clientX - rect.left) * width / rect.width, y: (event.clientY - rect.top) * height / rect.height };
    }
    canvas.addEventListener('pointermove', e => {
        if (paused || scoreboardOpen)
            return;
        mouseX = canvasPoint(e).x;
        pointerActive = true;
        inputMode = 'mouse';
    });
    canvas.addEventListener('pointerleave', () => { pointerActive = false; if (inputMode === 'mouse')
        inputMode = 'none'; });
    canvas.addEventListener('pointerdown', e => {
        e.preventDefault();
        const { x, y } = canvasPoint(e);
        if (scoreboardOpen) {
            const tab = scoreboardModeRects.find(item => pointInRect(x, y, item.rect));
            if (tab) {
                scoreboardMode = tab.mode;
                scoreboardPage = 0;
                return;
            }
            if (pointInRect(x, y, scoreboardPrevRect)) {
                scoreboardPage = Math.max(0, scoreboardPage - 1);
                return;
            }
            if (pointInRect(x, y, scoreboardNextRect)) {
                scoreboardPage = Math.min(scoreboardPageCount - 1, scoreboardPage + 1);
                return;
            }
            scoreboardOpen = false;
            return;
        }
        mouseX = x;
        if (state !== 'title' && pointInRect(x, y, menuRect)) {
            if (state === 'gameover' || state === 'expeditionComplete')
                returnToTitle();
            else
                openProgressDialog('settings-overlay');
            return;
        }
        if (state === 'title') {
            for (const card of themeCardRects) {
                if (pointInRect(x, y, card.rect)) {
                    chooseTheme(card.theme);
                    return;
                }
            }
            for (const card of modeCardRects) {
                if (pointInRect(x, y, card.rect)) {
                    setGameMode(card.mode);
                    return;
                }
            }
            if (pointInRect(x, y, titleStartRect)) {
                activate();
                return;
            }
        }
        if (state === 'ready' || state === 'zenGrounded' || state === 'expeditionCheckpoint')
            queueLaunch();
        else
            activate();
    });
    window.addEventListener('keydown', e => {
        const inUi = e.target?.closest?.('.ui-overlay');
        if (LOCAL_TEST_BUILD && e.ctrlKey && e.altKey && e.code === 'KeyT') {
            e.preventDefault();
            devMode = !devMode;
            if (!devMode) {
                devFlight = false;
                devFish = 0;
                restoreTestPurchases();
            }
            if (!devMode && state === 'title' && !festivalUnlocked(selectedTheme))
                setTheme(baseSeason(selectedTheme));
            if (!devMode && selectedForm === 'kitten' && !kittenUnlocked(selectedCharacter))
                setCharacter(selectedCharacter, 'adult');
            if (state !== 'title')
                runDebugged = true;
            lastMenuUi = '';
            refreshProgressUi();
            const feedback = document.querySelector('#unlock-feedback');
            if (feedback)
                feedback.textContent = devMode ? 'Local test mode on. Festival locks are bypassed.' : 'Local test mode off.';
            return;
        }
        if (e.code === 'Escape') {
            e.preventDefault();
            if (document.querySelector('.dialog-overlay:not([hidden])'))
                closeProgressDialogs();
            else if (scoreboardOpen)
                closeScoreboard();
            else
                returnToTitle();
            return;
        }
        if (scoreboardOpen && e.code === 'Tab' && boardOverlay) {
            const controls = Array.from(boardOverlay.querySelectorAll('button:not(:disabled), [tabindex="0"]'));
            if (controls.length) {
                const first = controls[0];
                const last = controls[controls.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                    return;
                }
                if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                    return;
                }
            }
        }
        const worldKey = state === 'title' && inUi === menuOverlay &&
            ['ArrowLeft', 'ArrowRight', 'KeyA', 'KeyD'].includes(e.code);
        if (inUi && !worldKey && e.code !== 'KeyL')
            return;
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space'].includes(e.code))
            e.preventDefault();
        if (e.code === 'KeyL') {
            if (scoreboardOpen)
                closeScoreboard();
            else
                openScoreboard();
            return;
        }
        if (scoreboardOpen) {
            if (e.code === 'ArrowDown' || e.code === 'PageDown')
                scoreboardPage = Math.min(scoreboardPageCount - 1, scoreboardPage + 1);
            if (e.code === 'ArrowUp' || e.code === 'PageUp')
                scoreboardPage = Math.max(0, scoreboardPage - 1);
            if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
                const index = GAME_MODES.indexOf(scoreboardMode);
                scoreboardMode = GAME_MODES[(index + (e.code === 'ArrowRight' ? 1 : GAME_MODES.length - 1)) % GAME_MODES.length];
                scoreboardPage = 0;
            }
            return;
        }
        if (e.repeat && !keys.has(e.code))
            return;
        keys.add(e.code);
        if (LOCAL_TEST_BUILD && devMode && e.code === 'KeyF') {
            e.preventDefault();
            devFlight = !devFlight;
            runDebugged = true;
            bounceHold = 0;
            pendingBounce = 0;
            if (devFlight && state === 'falling')
                state = 'playing';
            return;
        }
        if (e.code === 'KeyP') {
            if (!e.repeat)
                togglePause();
            return;
        }
        if (e.code === 'KeyM') {
            toggleMute(paused);
            return;
        }
        if (e.code === 'KeyR') {
            if (state === 'playing' || state === 'falling' || state === 'zenGrounded')
                recordScore();
            resetGame();
            return;
        }
        if (state === 'title') {
            let idx = THEME_ORDER.indexOf(selectedTheme);
            if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'ArrowRight' || e.code === 'KeyD') {
                const step = e.code === 'ArrowLeft' || e.code === 'KeyA' ? -1 : 1;
                do {
                    idx = (idx + step + THEME_ORDER.length) % THEME_ORDER.length;
                } while (!festivalUnlocked(THEME_ORDER[idx]));
                setTheme(THEME_ORDER[idx]);
                revealSelectedWorld();
                if (worldKey)
                    menuOverlay?.querySelector(`[data-season="${selectedTheme}"]`)?.focus();
                return;
            }
            if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'ArrowDown' || e.code === 'KeyS') {
                const index = GAME_MODES.indexOf(selectedMode);
                const delta = e.code === 'ArrowUp' || e.code === 'KeyW' ? GAME_MODES.length - 1 : 1;
                setGameMode(GAME_MODES[(index + delta) % GAME_MODES.length]);
                return;
            }
            if (['Space', 'Enter'].includes(e.code)) {
                activate();
                return;
            }
        }
        if (paused)
            return;
        if (['Space', 'Enter'].includes(e.code)) {
            activate();
        }
    });
    window.addEventListener('keyup', e => {
        keys.delete(e.code);
        if (!keys.has('ArrowLeft') && !keys.has('ArrowRight') && !keys.has('KeyA') && !keys.has('KeyD')) {
            if (inputMode === 'keyboard')
                inputMode = 'none';
        }
    });
}
const SCENE_ASSET_PATHS = {
    winter: { sky: 'assets/themes/winter/sky.webp', far: 'assets/themes/winter/far-mountains.webp', mid: 'assets/themes/winter/mid-village.webp', near: 'assets/themes/winter/mid-pines.webp', ground: 'assets/themes/winter/ground-front.webp' },
    spring: { sky: 'assets/themes/spring/sky.webp', far: 'assets/themes/spring/far.webp', mid: 'assets/themes/spring/mid.webp', near: 'assets/themes/spring/near.webp', ground: 'assets/themes/spring/ground.webp' },
    summer: { sky: 'assets/themes/summer/sky.webp', far: 'assets/themes/summer/far.webp', mid: 'assets/themes/summer/mid.webp', near: 'assets/themes/summer/near.webp', ground: 'assets/themes/summer/ground.webp', prop: 'assets/themes/summer/windmill-prop.webp' },
    autumn: { sky: 'assets/themes/autumn/sky.webp', far: 'assets/themes/autumn/far.webp', mid: 'assets/themes/autumn/mid.webp', near: 'assets/themes/autumn/near.webp', ground: 'assets/themes/autumn/ground.webp', prop: 'assets/themes/autumn/scarecrow-prop.webp' },
    'starlight-eve': { sky: 'assets/themes/winter/sky.webp', far: 'assets/themes/winter/far-mountains.webp', mid: 'assets/themes/winter/mid-village.webp', near: 'assets/themes/winter/mid-pines.webp', ground: 'assets/themes/starlight-eve/ground.webp' },
    'great-egg-hunt': { sky: 'assets/themes/spring/sky.webp', far: 'assets/themes/spring/far.webp', mid: 'assets/themes/spring/mid.webp', near: 'assets/themes/spring/near.webp', ground: 'assets/themes/great-egg-hunt/ground.webp' },
    'fireworks-fair': { sky: 'assets/themes/summer/sky.webp', far: 'assets/themes/summer/far.webp', mid: 'assets/themes/summer/mid.webp', near: 'assets/themes/summer/near.webp', ground: 'assets/themes/fireworks-fair/ground.webp' },
    'moonlit-masquerade': { sky: 'assets/themes/autumn/sky.webp', far: 'assets/themes/autumn/far.webp', mid: 'assets/themes/autumn/mid.webp', near: 'assets/themes/autumn/near.webp', ground: 'assets/themes/moonlit-masquerade/ground.webp' },
};
for (const theme of NEW_WORLD_ORDER)
    SCENE_ASSET_PATHS[theme] = {
        ...SCENE_ASSET_PATHS[baseSeason(theme)], ground: `assets/themes/${theme}/ground.webp`, prop: undefined,
    };
const sceneAssets = {};
const sceneAssetState = Object.fromEntries(THEME_ORDER.map(theme => [theme, 'idle']));
let groundFrontCache = null;
const winterReeds = new Image();
winterReeds.src = 'assets/themes/winter/winter-snow-reeds.webp';
const springFlowerBank = new Image();
springFlowerBank.src = 'assets/themes/spring/spring-flower-bank.webp';
function preloadImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error(`Could not load ${src}`));
        image.src = src;
    });
}
function softenLayerEdges(image, fadeTop, clearLowAlpha = false) {
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const layerCtx = canvas.getContext('2d');
    layerCtx.drawImage(image, 0, 0);
    if (clearLowAlpha) {
        // Spring's near painting carries a low-alpha wash through the play lane.
        // Remove that wash while retaining the painted silhouettes and their soft edges.
        const pixels = layerCtx.getImageData(0, 0, canvas.width, canvas.height);
        for (let offset = 3; offset < pixels.data.length; offset += 4) {
            const alpha = pixels.data[offset];
            if (alpha <= 24)
                pixels.data[offset] = 0;
            else if (alpha < 64)
                pixels.data[offset] = Math.round(alpha * (alpha - 24) / 40);
        }
        layerCtx.putImageData(pixels, 0, 0);
    }
    layerCtx.globalCompositeOperation = 'destination-in';
    const fade = layerCtx.createLinearGradient(0, 0, 0, image.naturalHeight);
    fade.addColorStop(0, fadeTop ? 'rgba(255,255,255,0)' : '#fff');
    if (fadeTop)
        fade.addColorStop(0.10, '#fff');
    fade.addColorStop(0.73, '#fff');
    fade.addColorStop(1, 'rgba(255,255,255,0)');
    layerCtx.fillStyle = fade;
    layerCtx.fillRect(0, 0, canvas.width, canvas.height);
    return canvas;
}
function softenSkyTop(image) {
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const paint = canvas.getContext('2d');
    paint.drawImage(image, 0, 0);
    paint.globalCompositeOperation = 'destination-in';
    const edge = paint.createLinearGradient(0, 0, 0, image.naturalHeight * 0.10);
    edge.addColorStop(0, 'rgba(255,255,255,0)');
    edge.addColorStop(1, '#fff');
    paint.fillStyle = edge;
    paint.fillRect(0, 0, canvas.width, canvas.height);
    return canvas;
}
function loadSceneAssets(theme) {
    if (sceneAssetState[theme] !== 'idle')
        return;
    sceneAssetState[theme] = 'loading';
    const paths = SCENE_ASSET_PATHS[theme];
    const layout = SCENE_LAYOUT[theme];
    const layers = Promise.all([paths.sky, paths.far, paths.mid, paths.near, paths.ground].map(preloadImage));
    const propAsset = paths.prop ? preloadImage(paths.prop).catch(error => { console.warn(`${theme} landmark art unavailable.`, error); return null; }) : Promise.resolve(null);
    void Promise.all([layers, propAsset]).then(([[sky, far, mid, near, ground], prop]) => {
        if (isUnlockableWorld(theme) && theme !== selectedTheme) {
            sceneAssetState[theme] = 'idle';
            return;
        }
        sceneAssets[theme] = {
            sky: softenSkyTop(sky),
            far: { image: far, depth: 0.05, top: layout.far[0], height: layout.far[1] },
            mid: { image: mid, depth: 0.12, top: layout.mid[0], height: layout.mid[1] },
            near: { image: softenLayerEdges(near, theme === 'spring' || theme === 'autumn', theme === 'spring'), depth: 0.38, top: layout.near[0], height: layout.near[1] },
            ground,
            prop,
            groundSurface: layout.groundSurface,
            groundHeight: WORLD_CATALOG[theme].groundHeight,
        };
        sceneAssetState[theme] = 'ready';
    }).catch(error => {
        if (isUnlockableWorld(theme) && theme !== selectedTheme) {
            sceneAssetState[theme] = 'idle';
            return;
        }
        console.error(`${theme} scene art preload failed; using existing scenery fallback.`, error);
        sceneAssetState[theme] = 'failed';
        ensureLegacyArt(theme);
    });
}
function loadThemeImage(src) {
    const img = new Image();
    img.src = src;
    return img;
}
const THEME_ART = {};
function ensureLegacyArt(theme) {
    if (THEME_ART[theme])
        return;
    THEME_ART[theme] = {
        bg: loadThemeImage(`assets/seasonal/${baseSeason(theme)}-painted-bg.webp`),
        ground: loadThemeImage(`assets/seasonal/${baseSeason(theme)}-painted-ground.webp`),
    };
}
const OBJECT_BOUNDS = {
    winter: [{ x: 95, y: 88, w: 513, h: 577 }, { x: 704, y: 88, w: 629, h: 580 }, { x: 1437, y: 76, w: 570, h: 616 }],
    spring: [{ x: 138, y: 74, w: 391, h: 601 }, { x: 693, y: 87, w: 605, h: 584 }, { x: 1368, y: 63, w: 645, h: 606 }],
    summer: [{ x: 25, y: 60, w: 630, h: 625 }, { x: 698, y: 77, w: 667, h: 609 }, { x: 1365, y: 40, w: 670, h: 680 }],
    autumn: [{ x: 59, y: 74, w: 623, h: 603 }, { x: 682, y: 27, w: 582, h: 677 }, { x: 1376, y: 72, w: 618, h: 614 }],
    'starlight-eve': [{ x: 0, y: 0, w: 683, h: 768 }, { x: 683, y: 0, w: 682, h: 768 }, { x: 1365, y: 0, w: 683, h: 768 }],
    'great-egg-hunt': [{ x: 0, y: 0, w: 683, h: 768 }, { x: 683, y: 0, w: 682, h: 768 }, { x: 1365, y: 0, w: 683, h: 768 }],
    'fireworks-fair': [{ x: 0, y: 0, w: 683, h: 768 }, { x: 683, y: 0, w: 682, h: 768 }, { x: 1365, y: 0, w: 683, h: 768 }],
    'moonlit-masquerade': [{ x: 0, y: 0, w: 683, h: 768 }, { x: 683, y: 0, w: 682, h: 768 }, { x: 1365, y: 0, w: 683, h: 768 }],
};
for (const theme of NEW_WORLD_ORDER)
    OBJECT_BOUNDS[theme] = [
        { x: 0, y: 0, w: 724, h: 724 },
        { x: 724, y: 0, w: 724, h: 724 },
        { x: 1448, y: 0, w: 724, h: 724 },
    ];
const INTERACTION_ASSET_PATHS = {
    winter: { objects: 'assets/themes/winter/objects-atlas.webp', airborne: 'assets/themes/winter/airborne-atlas.webp' },
    spring: { objects: 'assets/themes/spring/objects-atlas.webp', airborne: 'assets/themes/spring/airborne-atlas.webp' },
    summer: { objects: 'assets/themes/summer/objects-atlas.webp', airborne: 'assets/themes/summer/airborne-atlas.webp' },
    autumn: { objects: 'assets/themes/autumn/objects-atlas.webp', airborne: 'assets/themes/autumn/airborne-atlas.webp' },
    'starlight-eve': { objects: 'assets/themes/starlight-eve/targets.webp', airborne: 'assets/themes/starlight-eve/visitor.webp' },
    'great-egg-hunt': { objects: 'assets/themes/great-egg-hunt/targets.webp', airborne: 'assets/themes/great-egg-hunt/visitor.webp' },
    'fireworks-fair': { objects: 'assets/themes/fireworks-fair/targets.webp', airborne: 'assets/themes/fireworks-fair/visitor.webp' },
    'moonlit-masquerade': { objects: 'assets/themes/moonlit-masquerade/targets.webp', airborne: 'assets/themes/moonlit-masquerade/visitor.webp' },
};
for (const theme of NEW_WORLD_ORDER)
    INTERACTION_ASSET_PATHS[theme] = {
        objects: `assets/themes/${theme}/targets.webp`, airborne: `assets/themes/${theme}/visitor.webp`,
    };
const interactionAssets = {};
const interactionAssetState = Object.fromEntries(THEME_ORDER.map(theme => [theme, 'idle']));
function loadInteractionAssets(theme) {
    if (interactionAssetState[theme] !== 'idle')
        return;
    interactionAssetState[theme] = 'loading';
    const paths = INTERACTION_ASSET_PATHS[theme];
    void Promise.all([preloadImage(paths.objects), preloadImage(paths.airborne)]).then(([objects, airborne]) => {
        if (isUnlockableWorld(theme) && theme !== selectedTheme) {
            interactionAssetState[theme] = 'idle';
            return;
        }
        interactionAssets[theme] = { objects, airborne };
        interactionAssetState[theme] = 'ready';
    }).catch(error => {
        if (isUnlockableWorld(theme) && theme !== selectedTheme) {
            interactionAssetState[theme] = 'idle';
            return;
        }
        console.error(`${theme} object art preload failed; using vector fallbacks.`, error);
        interactionAssetState[theme] = 'failed';
    });
}
// World selection, run lifecycle, and playable-art readiness.
function loadSelectedThemeArt(theme) {
    loadSceneAssets(theme);
    loadInteractionAssets(theme);
    loadContinuousSeason(theme);
    loadUpperRealm(theme);
    loadFestivalBed(theme);
    if (selectedForm === 'kitten')
        loadKittenMotionArt(selectedCharacter);
}
function selectedArtLoading() {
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
function releaseFestivalAssets(theme) {
    if (!isUnlockableWorld(theme))
        return;
    // Keep only the active festival's large paintings decoded during long play.
    if (continuousState[theme] !== 'loading' && continuousState[theme] !== 'idle') {
        const art = seasonContinuousArt[theme];
        art.world = new Image();
        art.upper = new Image();
        art.starfield = new Image();
        continuousState[theme] = 'idle';
    }
    if (sceneAssetState[theme] !== 'loading') {
        delete sceneAssets[theme];
        sceneAssetState[theme] = 'idle';
    }
    if (interactionAssetState[theme] !== 'loading') {
        delete interactionAssets[theme];
        interactionAssetState[theme] = 'idle';
    }
    if (upperRealmArt[theme].state !== 'loading') {
        upperRealmArt[theme] = { mid: new Image(), high: new Image(), bridge: new Image(), state: 'idle' };
        delete upperFootholdArt[theme];
    }
    delete THEME_ART[theme];
    delete festivalBedArt[theme];
}
function setTheme(theme) {
    if (!festivalUnlocked(theme))
        return;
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
function chooseTheme(theme) {
    if (isUnlockableWorld(theme) && !festivalUnlocked(theme)) {
        if (!unlockFestival(theme)) {
            const feedback = document.querySelector('#unlock-feedback');
            if (feedback)
                feedback.textContent = `${THEME_META[theme].label} needs ${WORLD_CATALOG[theme].unlockCost} fish. You have ${progress.fish}.`;
            return;
        }
        const feedback = document.querySelector('#unlock-feedback');
        if (feedback)
            feedback.textContent = `${THEME_META[theme].label} unlocked!`;
    }
    setTheme(theme);
}
function setGameMode(mode) {
    selectedMode = mode;
    localStorage.setItem('zima-skybells-mode', mode);
}
function setCharacter(character, form) {
    if (form === 'kitten' && !kittenUnlocked(character)) {
        if (!unlockKitten(character)) {
            const feedback = document.querySelector('#unlock-feedback');
            if (feedback)
                feedback.textContent = `Kitten ${CHARACTER_META[character].name} needs ${KITTEN_COST[character]} fish. You have ${progress.fish}.`;
            return;
        }
        const feedback = document.querySelector('#unlock-feedback');
        if (feedback)
            feedback.textContent = `Kitten ${CHARACTER_META[character].name} unlocked!`;
    }
    if (selectedCharacter !== character) {
        scarfArtCache.clear();
        companionTintCache.clear();
    }
    if (selectedCharacter !== character || selectedForm !== form)
        releaseCharacterFrames();
    selectedCharacter = character;
    selectedForm = form;
    for (const loaded of CHARACTER_ORDER) {
        if (form !== 'kitten' || loaded !== character)
            delete kittenMotionArt[loaded];
    }
    if (form === 'kitten')
        loadKittenMotionArt(character);
    localStorage.setItem('zima-skybells-character', character);
    localStorage.setItem('zima-skybells-form', form);
}
function returnToTitle() {
    if (state === 'playing' || state === 'falling' || state === 'zenGrounded')
        recordScore();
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
    if (!festivalUnlocked(selectedTheme))
        setTheme(baseSeason(selectedTheme));
}
function setReadyState() {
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
function resetGame() {
    gameSeed = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
    startProgressRun();
    setReadyState();
}
function launchRun() {
    if (state !== 'ready' && state !== 'zenGrounded' && state !== 'expeditionCheckpoint')
        return;
    incrementAchievement('launches');
    if (state === 'ready') {
        incrementAchievement('runs');
        const worldTrack = {
            winter: 'winter', spring: 'spring', summer: 'summer', autumn: 'autumn',
            'great-yarn-tangle': 'yarn', 'turtleback-world': 'turtle',
            'cat-lockup-expedition': 'lockup', 'moonlit-aquarium': 'aquarium',
        };
        if (worldTrack[selectedTheme])
            incrementAchievement(worldTrack[selectedTheme]);
        noteAchievementChoice('cats', selectedCharacter);
        noteAchievementChoice('modes', `${selectedTheme}:${selectedMode}`);
    }
    beginLaunchProgress();
    state = 'playing';
    const firstBell = bells.find(b => !b.touched && bellTop(b) > cat.y + 70);
    cat.vy = firstBell ? jumpVelocityFor(cat.y, cat.x, firstBell) : PHYS.firstBounce;
    if (runCampBoost)
        cat.vy = Math.min(1600, cat.vy + 80);
    cat.prevY = cat.y;
    descentPeakY = cat.y;
    setAnimState('launch');
    ensureAudio();
    resumeAudioContext();
    ping(523.25, 0.05, 0.10, 'sine');
}
function queueLaunch() {
    if (state === 'ready' || state === 'zenGrounded' || state === 'expeditionCheckpoint') {
        launchBuffer = 0.12;
    }
}
function activate() {
    if (state === 'title' || state === 'gameover' || state === 'expeditionComplete') {
        if (selectedArtLoading())
            return;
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
// Menu, carousel, scoreboard, and their DOM wiring.
function openScoreboard() {
    if (document.querySelector('.dialog-overlay:not([hidden])'))
        return;
    scoreboardMode = selectedMode;
    scoreboardPage = 0;
    clearSteering();
    scoreboardOpen = true;
    syncMasterAudio(true);
    syncDomUi();
    document.querySelector('#close-scores')?.focus();
}
function closeScoreboard() {
    scoreboardOpen = false;
    syncMasterAudio(paused);
    if (!paused)
        resumeMusicClock();
    syncDomUi();
    if (state === 'title')
        document.querySelector('#open-scores')?.focus();
    else
        canvas.focus();
}
let lastMenuUi = '';
let lastBoardUi = '';
let lastHotbarContext = '';
let worldCarouselStart = 0;
const WORLDS_PER_PAGE = 3;
function revealSelectedWorld() {
    const index = THEME_ORDER.indexOf(selectedTheme);
    worldCarouselStart = Math.max(index - WORLDS_PER_PAGE + 1, Math.min(index, worldCarouselStart));
    syncWorldCarousel();
}
function syncWorldCarousel() {
    const cards = Array.from(document.querySelectorAll('#season-options [data-season]'));
    cards.forEach((card, index) => { card.hidden = index < worldCarouselStart || index >= worldCarouselStart + WORLDS_PER_PAGE; });
    const prev = document.querySelector('#world-prev');
    const next = document.querySelector('#world-next');
    if (prev)
        prev.disabled = worldCarouselStart === 0;
    if (next)
        next.disabled = worldCarouselStart >= THEME_ORDER.length - WORLDS_PER_PAGE;
}
function syncDomUi() {
    const devControls = document.querySelector('#dev-controls');
    if (devControls)
        devControls.hidden = !(LOCAL_TEST_BUILD && devMode);
    const devStatus = document.querySelector('#dev-status');
    if (devStatus) {
        devStatus.hidden = !(LOCAL_TEST_BUILD && devMode);
        devStatus.textContent = `LOCAL TEST · ${devFlight ? 'FLIGHT ON (W/S)' : 'F: FLIGHT'} · ${devFish} test fish`;
    }
    const inventory = document.querySelector('#powerup-bar');
    if (inventory)
        inventory.hidden = state === 'title';
    const inventoryStatus = document.querySelector('#powerup-status');
    if (inventoryStatus)
        inventoryStatus.hidden = state === 'title';
    const hotbarContext = `${state}|${selectedMode}|${expeditionCheckpointY}`;
    if (hotbarContext !== lastHotbarContext) {
        lastHotbarContext = hotbarContext;
        refreshProgressUi();
    }
    if (menuOverlay) {
        menuOverlay.hidden = state !== 'title' || scoreboardOpen;
        const signature = `${selectedTheme}|${selectedMode}|${selectedCharacter}|${selectedForm}|${bestForMode()}|${selectedArtLoading()}|${progress.fish}|${progress.unlockedFestivals.join(',')}|${progress.unlockedKittens.join(',')}|${devMode}`;
        if (signature !== lastMenuUi) {
            lastMenuUi = signature;
            menuOverlay.style.setProperty('--accent', themeMeta().accent);
            menuOverlay.querySelectorAll('[data-season]').forEach(button => {
                const theme = button.dataset.season;
                const locked = !festivalUnlocked(theme);
                button.setAttribute('aria-pressed', String(theme === selectedTheme));
                button.classList.toggle('locked', locked);
                button.setAttribute('aria-label', locked ? `${THEME_META[theme].label}. Unlock for ${WORLD_CATALOG[theme].unlockCost} fish.` : THEME_META[theme].label);
                const price = button.querySelector('.world-price');
                if (price)
                    price.textContent = locked ? `${WORLD_CATALOG[theme].unlockCost} fish` : 'Unlocked';
            });
            menuOverlay.querySelectorAll('[data-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === selectedMode)));
            menuOverlay.querySelectorAll('[data-character]').forEach(button => {
                const character = button.dataset.character;
                const kitten = button.dataset.form === 'kitten';
                const locked = kitten && !kittenUnlocked(character);
                button.setAttribute('aria-pressed', String(character === selectedCharacter && (kitten ? 'kitten' : 'adult') === selectedForm));
                button.classList.toggle('locked', locked);
                const hint = button.querySelector('small');
                if (kitten) {
                    const name = `kitten ${CHARACTER_META[character].name}`;
                    button.setAttribute('aria-label', locked ? `Unlock ${name} for ${KITTEN_COST[character]} fish.` : `Play as ${name}`);
                    if (hint)
                        hint.textContent = locked ? `${KITTEN_COST[character]} fish` : 'Unlocked';
                }
            });
            const desc = menuOverlay.querySelector('#menu-description');
            if (desc)
                desc.textContent = `${selectedForm === 'kitten' ? 'Kitten ' : ''}${CHARACTER_META[selectedCharacter].name} explores ${themeMeta().subtitle.toLowerCase()}. ${selectedMode === 'expedition' ? 'Reach the summit through two base camps.' : selectedMode === 'zen' ? 'Land safely and launch again with your score.' : 'Keep the chain alive for your best climb.'}`;
            const best = menuOverlay.querySelector('#menu-best');
            if (best)
                best.textContent = `${selectedMode.toUpperCase()} best: ${formatScore(bestForMode())}`;
            const start = menuOverlay.querySelector('#start-game');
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
            boardOverlay.querySelectorAll('[data-board-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.boardMode === scoreboardMode)));
            const summary = boardOverlay.querySelector('#board-summary');
            if (summary) {
                summary.replaceChildren();
                const line = (label, value) => {
                    const p = document.createElement('p');
                    const strong = document.createElement('strong');
                    strong.textContent = `${label}: `;
                    p.append(strong, document.createTextNode(value));
                    summary.append(p);
                };
                line('Standard best', `${formatScore(bestForMode(scoreboardMode))}${bestIsApproximate(scoreboardMode) ? ' (approximate legacy value)' : ''}`);
                line('Equipped best', formatScore(bestEquippedForMode(scoreboardMode)));
                if (scoreboardMode === selectedMode)
                    line('Current', formatScore(score));
                if (legacyBest?.score)
                    line('Legacy best, mode unknown', `${formatScore(legacyBest.score)}${legacyBest.approximate ? ' (approximate)' : ''}`);
            }
            const list = boardOverlay.querySelector('#board-records');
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
function initializeMenuUi() {
    if (menuOverlay) {
        const musicSlider = menuOverlay.querySelector('#music-level');
        const effectsSlider = menuOverlay.querySelector('#effects-level');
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
        const characterOptions = menuOverlay.querySelector('#character-options');
        for (const character of CHARACTER_ORDER) {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.character = character;
            button.dataset.form = 'adult';
            button.setAttribute('aria-pressed', String(character === selectedCharacter && selectedForm === 'adult'));
            button.setAttribute('aria-label', `Play as ${CHARACTER_META[character].name}`);
            const portrait = document.createElement('img');
            portrait.src = CHARACTER_META[character].portrait;
            portrait.alt = '';
            const name = document.createElement('span');
            name.textContent = CHARACTER_META[character].name;
            const hint = document.createElement('small');
            hint.textContent = CHARACTER_META[character].hint;
            button.append(portrait, name, hint);
            button.addEventListener('click', () => setCharacter(character, 'adult'));
            characterOptions?.append(button);
        }
        for (const character of CHARACTER_ORDER) {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.character = character;
            button.dataset.form = 'kitten';
            button.setAttribute('aria-pressed', String(character === selectedCharacter && selectedForm === 'kitten'));
            const portrait = document.createElement('img');
            portrait.src = `assets/characters/${character}/kitten.webp`;
            portrait.alt = '';
            const name = document.createElement('span');
            name.textContent = `Kitten ${CHARACTER_META[character].name}`;
            const hint = document.createElement('small');
            hint.textContent = `${KITTEN_COST[character]} fish`;
            button.append(portrait, name, hint);
            button.addEventListener('click', () => setCharacter(character, 'kitten'));
            characterOptions?.append(button);
        }
        const seasonOptions = menuOverlay.querySelector('#season-options');
        for (const theme of THEME_ORDER) {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.season = theme;
            button.setAttribute('aria-pressed', String(theme === selectedTheme));
            const thumb = document.createElement('span');
            thumb.className = 'world-thumb';
            const image = document.createElement('img');
            image.src = theme === 'great-yarn-tangle' || theme === 'turtleback-world'
                ? `assets/themes/${theme}/world-v2.webp`
                : theme === 'winter' ? 'assets/themes/winter/winter-continuous-world-v1.webp' : isUnlockableWorld(theme)
                    ? `assets/themes/${theme}/world.webp` : `assets/themes/${theme}/${theme}-continuous-world-v1.webp`;
            image.alt = '';
            image.loading = 'lazy';
            const price = document.createElement('span');
            price.className = 'world-price';
            thumb.append(image, price);
            const name = document.createElement('span');
            name.className = 'world-name';
            name.textContent = THEME_META[theme].label;
            button.append(thumb, name);
            button.addEventListener('click', () => chooseTheme(theme));
            seasonOptions?.append(button);
        }
        worldCarouselStart = Math.min(Math.max(0, THEME_ORDER.indexOf(selectedTheme) - 1), Math.max(0, THEME_ORDER.length - WORLDS_PER_PAGE));
        syncWorldCarousel();
        menuOverlay.querySelector('#world-prev')?.addEventListener('click', () => {
            worldCarouselStart = Math.max(0, worldCarouselStart - 1);
            syncWorldCarousel();
        });
        menuOverlay.querySelector('#world-next')?.addEventListener('click', () => {
            worldCarouselStart = Math.min(THEME_ORDER.length - WORLDS_PER_PAGE, worldCarouselStart + 1);
            syncWorldCarousel();
        });
        const modeOptions = menuOverlay.querySelector('#mode-options');
        const modeHints = { classic: 'Endless climb', zen: 'Safe landings', expedition: 'Summit quest' };
        for (const mode of GAME_MODES) {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.mode = mode;
            button.setAttribute('aria-pressed', String(mode === selectedMode));
            const name = document.createElement('span');
            name.textContent = mode.toUpperCase();
            const hint = document.createElement('small');
            hint.textContent = modeHints[mode];
            button.append(name, hint);
            button.addEventListener('click', () => setGameMode(mode));
            modeOptions?.append(button);
        }
        menuOverlay.querySelector('#start-game')?.addEventListener('click', activate);
        menuOverlay.querySelector('#open-scores')?.addEventListener('click', openScoreboard);
    }
    if (boardOverlay) {
        const tabs = boardOverlay.querySelector('#board-modes');
        for (const mode of GAME_MODES) {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.boardMode = mode;
            button.textContent = mode.toUpperCase();
            button.addEventListener('click', () => { scoreboardMode = mode; scoreboardPage = 0; });
            tabs?.append(button);
        }
        boardOverlay.querySelector('#close-scores')?.addEventListener('click', closeScoreboard);
    }
}
// Theme effects, footsteps, and particles.
function addSparkBurst(x, y, count, color) {
    for (let i = 0; i < count; i++) {
        const ang = rand(0, TAU);
        const speed = rand(40, 150);
        sparks.push({
            x, y,
            vx: Math.cos(ang) * speed,
            vy: Math.sin(ang) * speed + rand(10, 40),
            ttl: rand(0.35, 0.6),
            life: 0,
            size: rand(2, 5),
            color,
            kind: 'spark',
            spin: rand(-4, 4),
        });
    }
}
function addSeasonBurst(x, y, intensity = 1) {
    const count = Math.round(8 * intensity);
    for (let i = 0; i < count; i++) {
        const ang = rand(-0.15 * Math.PI, 1.15 * Math.PI);
        const speed = rand(55, 170) * intensity;
        let kind = 'spark';
        let color = '#ffffff';
        if (isUnlockableWorld(selectedTheme)) {
            kind = selectedTheme;
            color = themeMeta().accent;
        }
        else if (baseSeason(selectedTheme) === 'winter') {
            kind = 'snow';
            color = i % 3 === 0 ? '#d8f5ff' : '#ffffff';
        }
        else if (baseSeason(selectedTheme) === 'spring') {
            kind = i % 3 === 0 ? 'droplet' : 'petal';
            color = kind === 'droplet' ? '#8ddcff' : (i % 2 ? '#ffd0e8' : '#ffffff');
        }
        else if (baseSeason(selectedTheme) === 'summer') {
            kind = 'pollen';
            color = i % 3 === 0 ? '#fff7b8' : '#ffd75c';
        }
        else {
            kind = 'leaf';
            color = ['#d94f2e', '#ef8b35', '#f1b548', '#9d5b2b'][i % 4];
        }
        sparks.push({
            x, y,
            vx: Math.cos(ang) * speed,
            vy: Math.sin(ang) * speed + rand(25, 75),
            ttl: rand(0.45, 0.95),
            life: 0,
            size: rand(2.5, 6.5),
            color,
            kind,
            spin: rand(-6, 6),
        });
    }
}
function emitGroundStep() {
    const side = groundStepSide;
    groundStepSide *= -1;
    const x = cat.x + side * 17;
    groundMarks.push({ x, age: 0, life: baseSeason(selectedTheme) === 'winter' ? 4 : 2.6, side, theme: selectedTheme });
    if (groundMarks.length > 40)
        groundMarks.shift();
    const kind = isUnlockableWorld(selectedTheme) ? selectedTheme : baseSeason(selectedTheme) === 'winter' ? 'snow' : baseSeason(selectedTheme) === 'spring' ? 'droplet' : baseSeason(selectedTheme) === 'summer' ? 'pollen' : 'leaf';
    const color = baseSeason(selectedTheme) === 'winter' ? '#eaf7ff' : baseSeason(selectedTheme) === 'spring' ? '#a9e6bb' : baseSeason(selectedTheme) === 'summer' ? '#ffe39a' : '#eaa151';
    for (let i = 0; i < 3; i++)
        sparks.push({
            x, y: GROUND_Y + 3, vx: rand(-36, 36), vy: rand(15, 58),
            ttl: rand(0.35, 0.7), life: 0, size: rand(1.3, 3), color, kind, spin: rand(-3, 3),
        });
}
function updateGroundTravel(distance) {
    if (distance < 0.25)
        return;
    groundTravel += distance;
    while (groundTravel >= nextGroundStep) {
        emitGroundStep();
        nextGroundStep += 38;
    }
}
function updateEffects(dt) {
    for (const mark of groundMarks)
        mark.age += dt;
    groundMarks = groundMarks.filter(mark => mark.age < mark.life);
    for (const s of sparks) {
        s.ttl -= dt;
        s.life += dt;
        s.x += s.vx * dt;
        s.y -= s.vy * dt;
        const gravity = s.kind === 'snow' || s.kind === 'pollen' ? 70 : s.kind === 'leaf' || s.kind === 'petal' ? 120 : 200;
        s.vy -= gravity * dt;
        if (s.kind === 'leaf' || s.kind === 'petal' || s.kind === 'snow')
            s.vx += Math.sin((s.life * 8) + s.spin) * 14 * dt;
    }
    sparks = sparks.filter(s => s.ttl > 0);
}
function drawFestivalParticle(theme, radius, phase) {
    const r = Math.max(2, radius);
    ctx.lineWidth = Math.max(0.9, r * 0.22);
    if (theme === 'starlight-eve') {
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.8);
        ctx.lineTo(r * 0.28, -r * 0.25);
        ctx.lineTo(r * 1.5, 0);
        ctx.lineTo(r * 0.28, r * 0.25);
        ctx.lineTo(0, r * 1.8);
        ctx.lineTo(-r * 0.28, r * 0.25);
        ctx.lineTo(-r * 1.5, 0);
        ctx.lineTo(-r * 0.28, -r * 0.25);
        ctx.closePath();
        ctx.fill();
    }
    else if (theme === 'great-egg-hunt') {
        ctx.rotate(Math.sin(phase) * 0.4);
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.35);
        ctx.bezierCurveTo(r * 1.4, -r, r * 1.2, r * 1.2, 0, r * 1.3);
        ctx.bezierCurveTo(-r * 1.2, r * 1.2, -r * 1.4, -r, 0, -r * 1.35);
        ctx.fill();
        ctx.fillStyle = '#f8b6c9';
        ctx.beginPath();
        ctx.arc(-r * 0.3, r * 0.1, r * 0.2, 0, TAU);
        ctx.fill();
    }
    else if (theme === 'fireworks-fair') {
        for (let ray = 0; ray < 7; ray++) {
            const angle = ray * TAU / 7 + phase * 0.4;
            ctx.beginPath();
            ctx.moveTo(Math.cos(angle) * r * 0.55, Math.sin(angle) * r * 0.55);
            ctx.lineTo(Math.cos(angle) * r * 1.8, Math.sin(angle) * r * 1.8);
            ctx.stroke();
        }
    }
    else if (theme === 'moonlit-masquerade') {
        ctx.beginPath();
        ctx.moveTo(-r * 1.6, -r * 0.45);
        ctx.quadraticCurveTo(0, -r * 1.2, r * 1.6, -r * 0.45);
        ctx.quadraticCurveTo(r * 0.8, r * 1.1, 0, r * 0.55);
        ctx.quadraticCurveTo(-r * 0.8, r * 1.1, -r * 1.6, -r * 0.45);
        ctx.fill();
        ctx.fillStyle = '#4c3a66';
        for (const side of [-1, 1]) {
            ctx.beginPath();
            ctx.ellipse(side * r * 0.65, 0, r * 0.26, r * 0.16, 0, 0, TAU);
            ctx.fill();
        }
    }
    else if (theme === 'great-yarn-tangle') {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-r * 1.3, -r * 0.35);
        ctx.quadraticCurveTo(0, -r * 1.2, r * 1.2, r * 0.3);
        ctx.moveTo(-r, r * 0.45);
        ctx.quadraticCurveTo(0, -r * 0.1, r * 1.4, r * 0.7);
        ctx.stroke();
    }
    else if (theme === 'turtleback-world') {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-r, 0);
        ctx.lineTo(r, 0);
        ctx.moveTo(0, -r);
        ctx.lineTo(0, r);
        ctx.stroke();
    }
    else if (theme === 'cat-lockup-expedition') {
        ctx.beginPath();
        ctx.arc(-r * 0.55, -r * 0.7, r * 0.55, 0, TAU);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-r * 0.2, -r * 0.3);
        ctx.lineTo(r * 0.9, r * 0.95);
        ctx.lineTo(r * 1.3, r * 0.55);
        ctx.moveTo(r * 0.9, r * 0.95);
        ctx.lineTo(r * 0.55, r * 1.35);
        ctx.stroke();
    }
    else {
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.25, 0, TAU);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-r * 0.4, -r * 0.4, r * 0.24, 0, TAU);
        ctx.fill();
    }
}
function drawEffects() {
    ctx.save();
    for (const s of sparks) {
        const alpha = Math.max(0, Math.min(1, s.ttl / 0.35));
        const sy = worldToScreenY(s.y);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.strokeStyle = s.color;
        ctx.translate(s.x, sy);
        ctx.rotate(s.life * s.spin);
        if (isUnlockableWorld(s.kind)) {
            drawFestivalParticle(s.kind, s.size, s.life);
        }
        else if (s.kind === 'snow') {
            ctx.lineWidth = 1.2;
            for (let i = 0; i < 3; i++) {
                ctx.rotate(Math.PI / 3);
                ctx.beginPath();
                ctx.moveTo(-s.size, 0);
                ctx.lineTo(s.size, 0);
                ctx.stroke();
            }
        }
        else if (s.kind === 'petal') {
            ctx.beginPath();
            ctx.ellipse(0, 0, s.size * 1.25, s.size * 0.62, 0.25, 0, TAU);
            ctx.fill();
        }
        else if (s.kind === 'droplet') {
            ctx.beginPath();
            ctx.moveTo(0, -s.size * 1.4);
            ctx.bezierCurveTo(s.size, -s.size * 0.3, s.size, s.size, 0, s.size * 1.25);
            ctx.bezierCurveTo(-s.size, s.size, -s.size, -s.size * 0.3, 0, -s.size * 1.4);
            ctx.fill();
        }
        else if (s.kind === 'pollen') {
            ctx.beginPath();
            ctx.arc(0, 0, s.size * 0.72, 0, TAU);
            ctx.fill();
            ctx.globalAlpha *= 0.35;
            ctx.beginPath();
            ctx.arc(0, 0, s.size * 1.8, 0, TAU);
            ctx.fill();
        }
        else if (s.kind === 'leaf') {
            ctx.beginPath();
            ctx.moveTo(0, -s.size * 1.4);
            ctx.quadraticCurveTo(s.size * 1.1, -s.size * 0.2, 0, s.size * 1.4);
            ctx.quadraticCurveTo(-s.size * 1.1, -s.size * 0.2, 0, -s.size * 1.4);
            ctx.fill();
            ctx.strokeStyle = 'rgba(100,55,22,.45)';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(0, -s.size);
            ctx.lineTo(0, s.size);
            ctx.stroke();
        }
        else {
            ctx.beginPath();
            ctx.arc(0, 0, s.size, 0, TAU);
            ctx.fill();
        }
        ctx.restore();
    }
    ctx.restore();
}
function drawSnow() {
    ctx.save();
    for (const s of snow) {
        ctx.globalAlpha = s.alpha;
        if (isUnlockableWorld(selectedTheme)) {
            ctx.save();
            ctx.translate(s.x, s.y);
            ctx.rotate(selectedTheme === 'fireworks-fair' ? 0 : Math.sin(s.phase) * 0.22);
            ctx.fillStyle = selectedTheme === 'great-egg-hunt' ? '#fff0bd'
                : selectedTheme === 'moonlit-masquerade' ? '#efc79a'
                    : selectedTheme === 'great-yarn-tangle' ? '#e7a49e'
                        : selectedTheme === 'turtleback-world' ? '#e0e99c'
                            : selectedTheme === 'cat-lockup-expedition' ? '#ffdc8d'
                                : selectedTheme === 'moonlit-aquarium' ? '#c2edff' : themeMeta().accent;
            ctx.strokeStyle = selectedTheme === 'moonlit-aquarium' ? '#c2edff' : ctx.fillStyle;
            drawFestivalParticle(selectedTheme, s.r * (selectedTheme === 'cat-lockup-expedition' ? 2 : 1.4), s.phase);
            ctx.restore();
        }
        else if (baseSeason(selectedTheme) === 'winter') {
            ctx.fillStyle = '#effbff';
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, TAU);
            ctx.fill();
        }
        else if (baseSeason(selectedTheme) === 'spring') {
            ctx.strokeStyle = 'rgba(205,232,255,.70)';
            ctx.lineWidth = Math.max(1, s.r * 0.8);
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s.x - s.drift * 0.16, s.y + s.speed * 0.12);
            ctx.stroke();
            if ((s.phase * 10) % 9 < 1.8) {
                ctx.fillStyle = 'rgba(255,221,238,.55)';
                ctx.beginPath();
                ctx.arc(s.x + 2, s.y + 1, Math.max(1.5, s.r * 0.7), 0, TAU);
                ctx.fill();
            }
        }
        else if (baseSeason(selectedTheme) === 'summer') {
            ctx.fillStyle = 'rgba(255,245,165,.72)';
            ctx.beginPath();
            ctx.ellipse(s.x, s.y, s.r * 1.3, s.r * 0.7, s.phase, 0, TAU);
            ctx.fill();
        }
        else {
            ctx.fillStyle = ['#f5b14c', '#c84d2d', '#d8a53e', '#9f6b2e'][Math.floor((s.phase / TAU) * 4) % 4];
            ctx.beginPath();
            ctx.moveTo(s.x, s.y - s.r * 1.6);
            ctx.quadraticCurveTo(s.x + s.r * 1.6, s.y - s.r * 0.4, s.x + s.r, s.y + s.r * 1.5);
            ctx.quadraticCurveTo(s.x, s.y + s.r * 0.9, s.x - s.r, s.y + s.r * 1.5);
            ctx.quadraticCurveTo(s.x - s.r * 1.6, s.y - s.r * 0.4, s.x, s.y - s.r * 1.6);
            ctx.fill();
        }
    }
    ctx.restore();
    if (selectedTheme === 'fireworks-fair' && cameraY > 7000) {
        const age = elapsed % 5.7;
        if (age < 1.2) {
            const burst = Math.floor(elapsed / 5.7);
            const x = width * (0.28 + winterSkyHash(burst * 29) * 0.44);
            const y = height * (0.24 + winterSkyHash(burst * 47) * 0.22);
            const radius = 18 + age * 31;
            ctx.save();
            ctx.globalAlpha = Math.min(0.50, age * 1.4) * (1 - age / 1.2);
            ctx.strokeStyle = burst % 2 ? '#ffcf87' : '#c8deff';
            ctx.lineWidth = 2;
            for (let ray = 0; ray < 10; ray++) {
                const angle = ray * TAU / 10;
                ctx.beginPath();
                ctx.moveTo(x + Math.cos(angle) * radius * 0.5, y + Math.sin(angle) * radius * 0.5);
                ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
                ctx.stroke();
            }
            ctx.restore();
        }
    }
}
// Ambient weather and airborne visitor motion.
function updateSnow(dt) {
    for (const s of snow) {
        s.phase += dt * (baseSeason(selectedTheme) === 'summer' ? 1.3 : 0.6);
        s.y += s.speed * dt;
        s.x += Math.sin(s.phase) * s.drift * dt;
        if (baseSeason(selectedTheme) === 'spring')
            s.x -= 20 * dt;
        if (baseSeason(selectedTheme) === 'autumn')
            s.x += Math.sin(s.phase * 1.6) * 18 * dt;
        if ((s.speed < 0 ? s.y < -12 : s.y > height + 12) || s.x < -20 || s.x > width + 20) {
            s.y = s.speed < 0 ? height + 12 : -12;
            s.x = Math.random() * width;
        }
    }
    if (state === 'playing' || state === 'falling') {
        for (const m of moths) {
            if (!m.alive)
                continue;
            const sy = worldToScreenY(mothWorldY(m));
            // Choose an intercept altitude once, before the bird enters. Keeping it
            // fixed in world space lets a falling cat meet it by steering; a lane
            // tied to cameraY follows the cat and appears to dodge contact.
            if (m.flightWorldY === undefined) {
                if (sy < height * 0.10 || sy > height * 0.90)
                    continue;
                // Enter from the closer edge, giving the player time to steer toward
                // a visible crossing instead of watching the target pass far away.
                const direction = cat.x <= width * 0.5 ? 1 : -1;
                const speed = Math.abs(m.vx);
                m.vx = speed * direction;
                m.x = direction > 0 ? -speed * 0.25 - 70 : width + speed * 0.25 + 70;
                m.prevX = m.x;
                const timeToCatX = Math.min(1.1, Math.abs(cat.x - m.x) / speed);
                const fallEndVelocity = Math.max(-descentSpeedLimit(cat.y), cat.vy + PHYS.gravity * timeToCatX);
                const projectedTravel = cat.vy >= 0
                    ? Math.min(900, cat.vy) * timeToCatX * 0.7
                    : (cat.vy + fallEndVelocity) * 0.5 * timeToCatX;
                m.flightWorldY = Math.max(GROUND_Y + 80, cat.y + cat.h * 0.48 + projectedTravel);
            }
            m.y = m.flightWorldY + fieldDrop;
            m.prevX = m.x;
            m.phase += dt * 7;
            m.x += m.vx * dt;
            const warningDistance = Math.abs(m.vx) * 0.45;
            const entering = m.vx > 0 ? m.x >= -warningDistance : m.x <= width + warningDistance;
            if (!m.warned && entering) {
                m.warned = true;
                const cueScreenY = Math.max(148, Math.min(height - 80, worldToScreenY(mothWorldY(m))));
                const cueWorldY = cameraY + height - 84 - cueScreenY;
                addSparkBurst(m.vx > 0 ? 85 : width - 85, cueWorldY, 10, themeMeta().accent);
                ping(620, 0.014, 0.11, 'sine');
            }
            if ((m.vx > 0 && m.x > width + 110) || (m.vx < 0 && m.x < -110))
                m.alive = false;
        }
    }
}
// Scene composition and the world drawing order.
function draw() {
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
            if (selectedTheme === 'winter')
                drawWinterContinuousWorld();
            else
                drawSeasonContinuousWorld(selectedTheme);
            drawSceneGround(scene);
            drawSceneProp(scene);
        }
        else {
            drawSceneBackdrop(scene);
            drawClimbChapters();
            // Keep the previous painted planes available if an extended asset fails.
            drawSceneLayer(scene.far, 1 - chapterEase((backdropCameraY - 2450) / 1200));
            drawSceneLayer(scene.mid);
            drawNearSceneLayer(scene.near);
            drawSceneGround(scene);
            drawSceneProp(scene);
        }
    }
    else {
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
        if (scene)
            drawSceneFront(scene);
        if (!menuOverlay)
            drawTitle();
    }
    else {
        // Keep the full-bleed background and HUD stationary. Only the play
        // layer moves, so even fractional shake offsets have fresh pixels below.
        ctx.save();
        if (cameraShake > 0) {
            const mag = cameraShake * 22;
            ctx.translate(Math.sin(elapsed * 73) * mag, Math.cos(elapsed * 91) * mag * 0.55);
        }
        drawGroundMarks();
        if (selectedMode === 'expedition') {
            if (expeditionFootholdY > GROUND_Y)
                drawUpperFoothold(expeditionFootholdX, worldToScreenY(expeditionFootholdY));
            if (state === 'expeditionComplete')
                drawUpperFoothold(cat.x, worldToScreenY(cat.y));
        }
        drawWorld();
        ctx.restore();
        if (scene)
            drawSceneFront(scene);
        if (state !== 'gameover' && state !== 'expeditionComplete')
            drawHUD();
        if (state === 'ready')
            drawReady();
        if (state === 'zenGrounded')
            drawZenGrounded();
        if (state === 'expeditionCheckpoint')
            drawExpeditionCheckpoint();
        if (paused)
            drawPaused();
        if (state === 'gameover')
            drawGameOver();
        if (state === 'expeditionComplete')
            drawExpeditionComplete();
    }
    drawSnow();
    if (scoreboardOpen && !boardOverlay)
        drawScoreboard();
}
function drawWorld() {
    for (let index = firstBellAtOrAbove(cameraY - 200); index < bells.length; index++) {
        const bell = bells[index];
        if (bellWorldY(bell) > cameraY + height + 100)
            break;
        const y = worldToScreenY(bellWorldY(bell));
        if (y < -80 || y > height + 100)
            continue;
        drawBell(bell.x, y, bell, elapsed);
    }
    for (const moth of moths) {
        if (!moth.alive)
            continue;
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
        if (y < -80 || y > height + 80)
            continue;
        drawMoth(moth.x, y + Math.sin(moth.phase) * 6, moth.phase, moth.vx, moth.kind);
    }
    drawCrates();
    drawEffects();
    if (cameraY < 90 && !sceneAssets[selectedTheme])
        drawLaunchPad(cat.x, worldToScreenY(GROUND_Y) + 2);
    drawProgressEffects();
    drawCat(cat.x, worldToScreenY(cat.y), cat.vx, cat.vy);
}
function drawGroundCatScene() {
    if (!sceneAssets[selectedTheme])
        drawLaunchPad(width / 2, worldToScreenY(GROUND_Y) + 2);
    drawCat(width / 2, worldToScreenY(GROUND_Y), 0, 0);
}
function drawLaunchPad(x, y) {
    ctx.save();
    const gx = x;
    const gy = y + 2;
    if (baseSeason(selectedTheme) === 'winter') {
        const g = ctx.createRadialGradient(gx, gy + 2, 10, gx, gy + 2, 90);
        g.addColorStop(0, 'rgba(252,254,255,.98)');
        g.addColorStop(0.62, 'rgba(215,233,244,.92)');
        g.addColorStop(1, 'rgba(150,188,208,.68)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(gx, gy + 12, 94, 22, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.55)';
        ctx.beginPath();
        ctx.ellipse(gx - 24, gy + 9, 24, 6, -0.18, 0, TAU);
        ctx.ellipse(gx + 24, gy + 13, 22, 5, 0.14, 0, TAU);
        ctx.fill();
    }
    else if (baseSeason(selectedTheme) === 'spring') {
        ctx.fillStyle = 'rgba(139,207,119,.95)';
        ctx.beginPath();
        ctx.ellipse(gx, gy + 12, 94, 23, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(171,225,246,.52)';
        ctx.beginPath();
        ctx.ellipse(gx - 18, gy + 12, 32, 8, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#ffd1ea';
        for (let i = 0; i < 8; i++) {
            const px = gx - 48 + i * 13;
            const py = gy + 2 + (i % 3) * 3;
            ctx.beginPath();
            ctx.arc(px, py, 5, 0, TAU);
            ctx.fill();
        }
    }
    else if (baseSeason(selectedTheme) === 'summer') {
        ctx.fillStyle = 'rgba(145,200,86,.96)';
        ctx.beginPath();
        ctx.ellipse(gx, gy + 14, 96, 22, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#f4d56d';
        for (let i = 0; i < 6; i++) {
            const px = gx - 42 + i * 17;
            const py = gy + 5 + Math.sin(i) * 2;
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, TAU);
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(245,239,192,.30)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(gx, gy + 11, 72, Math.PI * 0.15, Math.PI * 0.9);
        ctx.stroke();
    }
    else {
        ctx.fillStyle = 'rgba(207,127,55,.94)';
        ctx.beginPath();
        ctx.ellipse(gx, gy + 14, 96, 22, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#d58b41';
        for (let i = 0; i < 8; i++) {
            const px = gx - 44 + i * 13;
            const py = gy + 7 + (i % 2) * 2;
            ctx.beginPath();
            ctx.ellipse(px, py, 8, 3, Math.sin(i), 0, TAU);
            ctx.fill();
        }
        ctx.fillStyle = '#7b5624';
        ctx.beginPath();
        ctx.arc(gx + 24, gy + 2, 7, 0, TAU);
        ctx.fill();
    }
    ctx.restore();
}
// Simulation tick, animation-state transitions, and pause/audio coordination.
const TOP_CONTACT_SECONDS = 0.045;
const AIR_CONTACT_SECONDS = 0.06;
let launchStartSpeed = 1180;
function launchPhase(vy) {
    return Math.max(0, Math.min(1, (launchStartSpeed - vy) / (launchStartSpeed - 620)));
}
function contactPhase() {
    if (animState !== 'land')
        return Math.min(1, animStateTime / AIR_CONTACT_SECONDS);
    // Hold the compression key across the first visible 60 Hz sample. The
    // bell still releases at exactly the same simulation time.
    const phase = Math.min(1, animStateTime / TOP_CONTACT_SECONDS);
    if (phase < 1 / 3)
        return phase * 1.5;
    if (phase < 0.56)
        return 0.5;
    return 0.5 + (phase - 0.56) * 0.5 / 0.44;
}
function setAnimState(next) {
    if (animState === next)
        return;
    if (next === 'launch')
        launchStartSpeed = Math.max(621, cat.vy);
    animState = next;
    animStateTime = 0;
}
function updateAnimState(dt) {
    animStateTime += dt;
    if (state === 'title') {
        setAnimState('idle');
        return;
    }
    if (state === 'gameover' || state === 'zenGrounded' || state === 'expeditionCheckpoint' || state === 'expeditionComplete') {
        if ((state === 'zenGrounded' || state === 'expeditionCheckpoint') && launchBuffer > 0) {
            setAnimState('crouch');
            return;
        }
        if (animState === 'groundLand' && animStateTime < 0.25)
            return;
        if ((state === 'zenGrounded' || state === 'expeditionCheckpoint') && Math.abs(cat.vx) > 38)
            setAnimState('walk');
        else
            setAnimState('idle');
        return;
    }
    if (bounceHold > 0)
        return;
    if (contactAnimHold > 0) {
        contactAnimHold = Math.max(0, contactAnimHold - dt);
        if (contactAnimHold > 0)
            return;
    }
    if (state === 'ready') {
        if (launchBuffer > 0)
            setAnimState('crouch');
        else if (animState === 'walk' ? Math.abs(cat.vx) > 14 : Math.abs(cat.vx) > 38)
            setAnimState('walk');
        else
            setAnimState('idle');
        return;
    }
    if (cat.landedFlash > 0.01) {
        setAnimState('land');
        return;
    }
    if (cat.vy > 620)
        setAnimState('launch');
    else if (cat.vy > 170)
        setAnimState('rise');
    else if (cat.vy > -120)
        setAnimState('apex');
    else
        setAnimState('fall');
}
function togglePause() {
    if (state !== 'playing' && state !== 'falling' && state !== 'ready')
        return;
    clearSteering();
    paused = !paused;
    syncMasterAudio(paused);
    if (!paused)
        resumeMusicClock();
}
function currentMusicContext() {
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
function update(dt) {
    if (scoreboardOpen || paused)
        return;
    updateProgressEffects(dt);
    elapsed += dt;
    updateSnow(dt);
    updateMusic(currentMusicContext());
    if (messageTimer > 0)
        messageTimer -= dt;
    if (cat.landedFlash > 0)
        cat.landedFlash -= dt;
    updateEffects(dt);
    if (cameraShake > 0)
        cameraShake = Math.max(0, cameraShake - dt);
    if (state === 'playing') {
        const fallSpeed = 86 + Math.min(110, bellCount * 0.65);
        fieldDrop += fallSpeed * dt;
    }
    if (launchBuffer > 0) {
        launchBuffer = Math.max(0, launchBuffer - dt);
        if (launchBuffer === 0)
            launchRun();
    }
    updateAnimState(dt);
    if (state === 'title' || state === 'gameover' || state === 'expeditionComplete')
        return;
    cat.prevX = cat.x;
    cat.prevY = cat.y;
    let desired = 0;
    const left = keys.has('ArrowLeft') || keys.has('KeyA');
    const right = keys.has('ArrowRight') || keys.has('KeyD');
    if (left || right)
        inputMode = 'keyboard';
    if (left !== right) {
        desired = left ? -PHYS.maxSpeed : PHYS.maxSpeed;
    }
    else if (inputMode === 'mouse' && pointerActive) {
        const dx = mouseX - cat.x;
        desired = Math.max(-PHYS.maxSpeed, Math.min(PHYS.maxSpeed, dx * 6.5));
        if (Math.abs(dx) < 18)
            desired = 0;
    }
    if (progress.movement === 'windstep')
        desired *= 1.08;
    if (progress.movement === 'softstep' && (keys.has('ShiftLeft') || keys.has('ShiftRight')))
        desired *= 0.45;
    if (runEchoTime > 0)
        desired *= 1.14;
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
        if (cat.x < halfW)
            cat.x = halfW;
        if (cat.x > width - halfW)
            cat.x = width - halfW;
        if (cat.y === GROUND_Y)
            updateGroundTravel(Math.abs(cat.x - cat.prevX));
        else {
            // Keep paws on the flat portion of the painted shelf. Walk by actual
            // travel, without emitting village tracks or walking against an edge.
            const reach = footholdWidth() * 0.20;
            cat.x = Math.max(expeditionFootholdX - reach, Math.min(expeditionFootholdX + reach, cat.x));
            if (cat.x === cat.prevX)
                cat.vx = 0;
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
    if (state === 'playing' && cat.vy >= 0)
        descentPeakY = cat.y;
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
        }
        else {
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
    if (cat.x < halfW) {
        cat.x = halfW;
        cat.vx = 0;
    }
    if (cat.x > width - halfW) {
        cat.x = width - halfW;
        cat.vx = 0;
    }
    if (state === 'playing') {
        // Credit this step's height before reaching the summit can end the run.
        updateAltitudeRewards();
        checkBellContacts();
        checkMoths();
        updateCrates();
        if (selectedMode === 'expedition') {
            advanceExpedition();
            if (state === 'expeditionComplete')
                return;
        }
        const targetCamera = Math.max(0, cat.y - height * 0.43);
        cameraY += (targetCamera - cameraY) * Math.min(1, dt * (sustainedDescent ? 7.5 : 7.0));
        keepRisingCatVisible();
        extendPath();
        if (selectedMode === 'classic' && cat.y <= GROUND_Y) {
            cat.y = GROUND_Y;
            cat.vy = 0;
            cameraY = 0;
            if (!tryCatBedRescue())
                finishGame();
            return;
        }
        if (selectedMode === 'expedition' && cat.y <= expeditionCheckpointY) {
            settleExpeditionCheckpoint();
            return;
        }
        if (selectedMode !== 'zen' && cat.y < descentPeakY - height * 0.43 - 150 && cat.vy < 0)
            beginLongFall();
        if (cat.vy < 0)
            keepFallingCatVisible();
        if (selectedMode === 'zen' && cat.y <= GROUND_Y) {
            settleZenGround();
        }
    }
    else if (state === 'falling') {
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
            if (!tryCatBedRescue())
                finishGame();
        }
    }
}
// Seasonal upper realms use paintings derived from the existing scenery.
// A climb reveals them slowly; no procedural terrain or prop silhouettes are drawn.
const CHAPTER_START = 650;
const CHAPTER_SPAN = 1900;
const CHAPTER_BANDS = {
    winter: [
        { name: 'Icefall Ridge', near: '#183b5b', light: '#b8eeff' },
        { name: 'Aurora Heights', near: '#233958', light: '#a7f9e3' },
        { name: 'Observatory Summit', near: '#203b52', light: '#ffe4aa' },
    ],
    spring: [
        { name: 'Blossom Orchard', near: '#4d927d', light: '#ffe1ed' },
        { name: 'Misty River', near: '#508f91', light: '#f5ffff' },
        { name: 'Cloud Garden', near: '#6fa79b', light: '#fff0f9' },
    ],
    summer: [
        { name: 'Sunlit Terraces', near: '#4b8754', light: '#fff4b3' },
        { name: 'Balloon Meadows', near: '#51916b', light: '#fff6c6' },
        { name: 'High Cloudbanks', near: '#5e9c8b', light: '#fff9e6' },
    ],
    autumn: [
        { name: 'Maple Ridge', near: '#703f40', light: '#ffd29a' },
        { name: 'Migration Sky', near: '#573c58', light: '#ffcfaa' },
        { name: 'Lantern Dusk', near: '#40334f', light: '#ffd895' },
    ],
    'starlight-eve': [
        { name: 'Harbor Lights', near: '#243e63', light: '#d8efff' },
        { name: 'Aurora Lighthouse', near: '#293b67', light: '#a7eaff' },
        { name: 'Astral Harbor', near: '#202b53', light: '#ffe7ba' },
    ],
    'great-egg-hunt': [
        { name: 'Hedge Maze', near: '#538c71', light: '#ffe0dc' },
        { name: 'Glasshouse Heights', near: '#699b92', light: '#f7f0d5' },
        { name: 'Cloud Conservatory', near: '#789fae', light: '#fff0ef' },
    ],
    'fireworks-fair': [
        { name: 'Festival Pier', near: '#3a7094', light: '#ffe3a4' },
        { name: 'Lighthouse Cliffs', near: '#315f94', light: '#fff1c0' },
        { name: 'Firework Sky', near: '#273b78', light: '#ffe7b5' },
    ],
    'moonlit-masquerade': [
        { name: 'Oak Root Path', near: '#594761', light: '#ffcc9e' },
        { name: 'Lantern Treehouses', near: '#4d3e61', light: '#f4bdc6' },
        { name: 'Clocktower Moon', near: '#32284f', light: '#f4daae' },
    ],
    'great-yarn-tangle': [
        { name: 'Skein Village', near: '#9b5d71', light: '#ffe8c7' },
        { name: 'Woven Heights', near: '#89648a', light: '#ffdebb' },
        { name: 'Starry Loom', near: '#4f527a', light: '#ffe8c9' },
    ],
    'turtleback-world': [
        { name: 'Mossy Riverbank', near: '#5a8a69', light: '#f9edbd' },
        { name: 'Shell Hills', near: '#659b7b', light: '#f6eac5' },
        { name: 'Turtle Horizon', near: '#6e9c8b', light: '#fff0d4' },
    ],
    'cat-lockup-expedition': [
        { name: 'Quiet Corridors', near: '#47597b', light: '#f6d5a4' },
        { name: 'Open Watchtower', near: '#526587', light: '#ffe2b5' },
        { name: 'Freedom Gate', near: '#8093a3', light: '#fff0cf' },
    ],
    'moonlit-aquarium': [
        { name: 'Sunken Ruins', near: '#195b78', light: '#a6d9e5' },
        { name: 'Coral Gallery', near: '#38779a', light: '#b1eaf1' },
        { name: 'Moonlit Rim', near: '#748bb6', light: '#eee0ff' },
    ],
};
const UPPER_REALM_PATHS = {
    winter: { mid: 'assets/themes/winter/winter-mid-terrain-v2.webp', high: 'assets/themes/winter/winter-high-terrain.webp' },
    spring: { mid: 'assets/themes/spring/spring-mid-terrain.webp', high: 'assets/themes/spring/spring-high-terrain.webp' },
    summer: { mid: 'assets/themes/summer/summer-mid-terrain.webp', high: 'assets/themes/summer/summer-high-terrain.webp' },
    autumn: { mid: 'assets/themes/autumn/autumn-mid-terrain.webp', high: 'assets/themes/autumn/autumn-high-terrain.webp' },
};
const UPPER_FOOTHOLD_PATHS = {
    winter: 'assets/themes/winter/upper-foothold.webp',
    spring: 'assets/themes/spring/upper-foothold.webp',
    summer: 'assets/themes/summer/upper-foothold.webp',
    autumn: 'assets/themes/autumn/upper-foothold.webp',
    'starlight-eve': 'assets/themes/starlight-eve/foothold.webp',
    'great-egg-hunt': 'assets/themes/great-egg-hunt/foothold.webp',
    'fireworks-fair': 'assets/themes/fireworks-fair/foothold.webp',
    'moonlit-masquerade': 'assets/themes/moonlit-masquerade/foothold.webp',
    'great-yarn-tangle': 'assets/themes/great-yarn-tangle/foothold.webp',
    'turtleback-world': 'assets/themes/turtleback-world/foothold.webp',
    'cat-lockup-expedition': 'assets/themes/cat-lockup-expedition/foothold.webp',
    'moonlit-aquarium': 'assets/themes/moonlit-aquarium/foothold.webp',
};
const upperRealmArt = {};
const upperFootholdArt = {};
const winterContinuousWorld = new Image();
const winterUpperSky = new Image();
const winterStarfield = new Image();
let preparedWinterWorld = null;
let preparedWinterUpperSky = null;
let preparedWinterStarfield = null;
const WINTER_PAINTING_WORLD_SPAN = WORLD_CATALOG.winter.panelSpan;
const seasonContinuousArt = {};
for (const theme of ['spring', 'summer', 'autumn', 'starlight-eve', 'great-egg-hunt', 'fireworks-fair', 'moonlit-masquerade', 'great-yarn-tangle', 'turtleback-world', 'cat-lockup-expedition', 'moonlit-aquarium']) {
    const world = new Image();
    const upper = new Image();
    const starfield = new Image();
    seasonContinuousArt[theme] = {
        world, upper, starfield, preparedWorld: null, preparedUpper: null,
        preparedStarfield: null,
    };
}
const continuousState = {
    winter: 'idle', spring: 'idle', summer: 'idle', autumn: 'idle',
    'starlight-eve': 'idle', 'great-egg-hunt': 'idle', 'fireworks-fair': 'idle', 'moonlit-masquerade': 'idle',
    'great-yarn-tangle': 'idle', 'turtleback-world': 'idle', 'cat-lockup-expedition': 'idle', 'moonlit-aquarium': 'idle',
};
function loadContinuousSeason(theme) {
    if (continuousState[theme] !== 'idle')
        return;
    continuousState[theme] = 'loading';
    const art = theme === 'winter' ? { world: winterContinuousWorld, upper: winterUpperSky, starfield: winterStarfield }
        : seasonContinuousArt[theme];
    const { world, upper, starfield } = art;
    art.world.src = theme === 'great-yarn-tangle' || theme === 'turtleback-world'
        ? `assets/themes/${theme}/world-v2.webp`
        : isUnlockableWorld(theme) ? `assets/themes/${theme}/world.webp` : `assets/themes/${theme}/${theme}-continuous-world-v1.webp`;
    art.upper.src = theme === 'turtleback-world' ? `assets/themes/${theme}/upper-sky-v2.webp`
        : isUnlockableWorld(theme) ? `assets/themes/${theme}/upper-sky.webp` : `assets/themes/${theme}/${theme}-upper-sky-v1.webp`;
    art.starfield.src = isUnlockableWorld(theme) ? `assets/themes/${theme}/starfield.webp` : `assets/themes/${theme}/${theme}-starfield-v1.webp`;
    void Promise.all([world, upper, starfield].map(image => image.decode())).then(() => {
        if (art.world !== world || art.upper !== upper || art.starfield !== starfield)
            return;
        if (isUnlockableWorld(theme) && theme !== selectedTheme) {
            art.world = new Image();
            art.upper = new Image();
            art.starfield = new Image();
            continuousState[theme] = 'idle';
            return;
        }
        continuousState[theme] = 'ready';
    }).catch(error => {
        if (art.world !== world || art.upper !== upper || art.starfield !== starfield)
            return;
        if (isUnlockableWorld(theme) && theme !== selectedTheme) {
            art.world = new Image();
            art.upper = new Image();
            art.starfield = new Image();
            continuousState[theme] = 'idle';
            return;
        }
        continuousState[theme] = 'failed';
        console.warn(`${theme} continuous world unavailable; using earlier scenery.`, error);
    });
}
function releasePreparedSeason(theme) {
    if (theme === 'winter') {
        preparedWinterWorld = null;
        preparedWinterUpperSky = null;
        preparedWinterStarfield = null;
    }
    else {
        const art = seasonContinuousArt[theme];
        art.preparedWorld = art.preparedUpper = art.preparedStarfield = null;
    }
    if (preparedUpperTerrain?.theme === theme)
        preparedUpperTerrain = null;
}
function continuousSeasonReady(theme) {
    if (continuousState[theme] !== 'ready')
        return false;
    const images = theme === 'winter'
        ? [winterContinuousWorld, winterUpperSky, winterStarfield]
        : [seasonContinuousArt[theme].world, seasonContinuousArt[theme].upper, seasonContinuousArt[theme].starfield];
    return images.every(image => image.complete && image.naturalWidth > 0);
}
let preparedUpperTerrain = null;
function drawWinterContinuousWorld() {
    // This painting starts at the village and runs through the summit. Every
    // pixel has one world position; the camera simply reveals its next slice.
    const { panelSpan, upperAnchor, starAnchor } = WORLD_CATALOG.winter;
    const scale = Math.max(width / winterContinuousWorld.naturalWidth, height * 1.4 / winterContinuousWorld.naturalHeight);
    const imageWidth = winterContinuousWorld.naturalWidth * scale;
    const imageHeight = winterContinuousWorld.naturalHeight * scale;
    const pixelsPerWorld = imageHeight / WINTER_PAINTING_WORLD_SPAN;
    const bottom = height + backdropCameraY * pixelsPerWorld;
    if (bottom > 0 && bottom - imageHeight < height) {
        preparedWinterWorld ??= prepareSeasonPanel(winterContinuousWorld, 0);
        ctx.drawImage(preparedWinterWorld, (width - imageWidth) * 0.6, bottom - imageHeight, imageWidth, imageHeight);
    }
    if (winterUpperSky.complete && winterUpperSky.naturalWidth > 0) {
        if (!preparedWinterUpperSky)
            preparedWinterUpperSky = prepareSeasonPanel(winterUpperSky, (panelSpan - upperAnchor) / panelSpan);
        // Its bottom overlaps the first painting's aurora. Both panels have fixed
        // world positions, so climbing and descending show the same composition.
        const upperBottom = height + (backdropCameraY - WORLD_CATALOG.winter.upperAnchor) * pixelsPerWorld;
        if (upperBottom > 0 && upperBottom - imageHeight < height) {
            ctx.drawImage(preparedWinterUpperSky, (width - imageWidth) * 0.6, upperBottom - imageHeight, imageWidth, imageHeight);
        }
    }
    // The high-air details sit behind the final painted panel. Its existing
    // soft top mask reveals them gradually, without double-bright stars or
    // overlapping painted wisps where the two sections meet.
    drawWinterHighSky(pixelsPerWorld);
    if (winterStarfield.complete && winterStarfield.naturalWidth > 0) {
        if (!preparedWinterStarfield)
            preparedWinterStarfield = prepareSeasonPanel(winterStarfield, (upperAnchor + panelSpan - starAnchor) / panelSpan, 0.18);
        const starfieldBottom = height + (backdropCameraY - WORLD_CATALOG.winter.starAnchor) * pixelsPerWorld;
        if (starfieldBottom > 0 && starfieldBottom - imageHeight < height) {
            ctx.drawImage(preparedWinterStarfield, (width - imageWidth) * 0.6, starfieldBottom - imageHeight, imageWidth, imageHeight);
        }
    }
}
function winterSkyHash(value) {
    let n = Math.imul(value ^ 0x5a17c9, 0x45d9f3b);
    n ^= n >>> 16;
    return (n >>> 0) / 0x100000000;
}
// Above the last painting, use continuous atmospheric ribbons instead of
// reusing rectangular crops of landmarks from the starfield. The ribbons have
// stable world positions and irregular edges, so their reveal is identical on
// ascent and descent without making a detached building or island appear.
function drawHighSkyVeils(theme, pixelsPerWorld) {
    const colors = WORLD_CATALOG[theme].veilColors;
    const offset = THEME_ORDER.indexOf(theme) * 211 + 17;
    const visibleWorldSpan = height / pixelsPerWorld;
    const first = Math.max(0, Math.floor((backdropCameraY - 34000 - 3600) / 1700));
    const last = Math.floor((backdropCameraY + visibleWorldSpan + 3600 - 34000) / 1700);
    for (let index = first; index <= last; index++) {
        const seed = index * 137 + offset;
        const worldY = 34000 + index * 1700 + (winterSkyHash(seed) - 0.5) * 1000;
        const y = height + (backdropCameraY - worldY) * pixelsPerWorld;
        const x = width * (0.12 + winterSkyHash(seed + 2) * 0.76);
        const span = Math.max(260, width * (0.28 + winterSkyHash(seed + 3) * 0.20));
        const tall = 105 + winterSkyHash(seed + 5) * 125;
        const arrival = chapterEase((worldY - 32000) / 4800);
        if (arrival <= 0 || y < -tall * 2 || y > height + tall * 2)
            continue;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((winterSkyHash(seed + 7) - 0.5) * 0.55);
        ctx.globalAlpha = arrival * (0.42 + winterSkyHash(seed + 11) * 0.18);
        const color = colors[index % colors.length];
        // An uneven chain of soft light clouds has no reusable outline or hard
        // edge. Adjacent lobes overlap into one quiet nebula-like passage.
        for (let lobe = 0; lobe < 11; lobe++) {
            const along = (lobe / 10 - 0.5) * span;
            const drift = Math.sin(lobe * 1.33 + seed) * tall * 0.32;
            const lx = along + (winterSkyHash(seed + lobe * 29) - 0.5) * span * 0.08;
            const ly = drift + (winterSkyHash(seed + lobe * 31) - 0.5) * tall * 0.55;
            const rx = span * (0.13 + winterSkyHash(seed + lobe * 37) * 0.10);
            const ry = tall * (0.38 + winterSkyHash(seed + lobe * 41) * 0.35);
            ctx.save();
            ctx.translate(lx, ly);
            ctx.scale(rx, ry);
            const haze = ctx.createRadialGradient(0, 0, 0.05, 0, 0, 1);
            haze.addColorStop(0, `rgba(${color},0.25)`);
            haze.addColorStop(0.45, `rgba(${color},0.12)`);
            haze.addColorStop(1, `rgba(${color},0)`);
            ctx.fillStyle = haze;
            ctx.fillRect(-1, -1, 2, 2);
            ctx.restore();
        }
        for (let point = 0; point < 11; point++) {
            const px = (winterSkyHash(seed + point * 13) - 0.5) * span;
            const py = (winterSkyHash(seed + point * 17 + 4) - 0.5) * tall * 1.5;
            const radius = 0.6 + winterSkyHash(seed + point * 19 + 9) * 1.4;
            ctx.fillStyle = `rgba(${color},${0.14 + winterSkyHash(seed + point * 23) * 0.22})`;
            ctx.beginPath();
            ctx.arc(px, py, radius, 0, TAU);
            ctx.fill();
        }
        ctx.restore();
    }
}
function drawWinterHighSky(pixelsPerWorld) {
    // Beyond the authored panorama, motifs occupy unique world altitudes rather
    // than repeating a screen-space tile. All overlays use the painted panels'
    // world-to-screen scale, so they never slide across the art at a different
    // rate during an ascent or descent.
    const visibleWorldSpan = height / pixelsPerWorld;
    const skyY = (worldY) => height + (backdropCameraY - worldY) * pixelsPerWorld;
    const arrival = (worldY) => chapterEase((worldY - 33000) / 4000);
    drawHighSkyVeils('winter', pixelsPerWorld);
    const hazeFirst = Math.max(0, Math.floor((backdropCameraY - 33000 - 3000) / 3000));
    const hazeLast = Math.floor((backdropCameraY + visibleWorldSpan + 3000 - 33000) / 3000);
    for (let index = hazeFirst; index <= hazeLast; index++) {
        const worldY = 33000 + index * 3000;
        const y = skyY(worldY);
        const x = width * (0.1 + winterSkyHash(index * 67 + 3) * 0.8);
        const radius = Math.max(280, width * (0.26 + winterSkyHash(index * 71 + 5) * 0.18));
        const color = index % 3 === 0 ? '75,132,191' : index % 3 === 1 ? '104,81,159' : '60,164,179';
        const haze = ctx.createRadialGradient(x, y, radius * 0.1, x, y, radius);
        haze.addColorStop(0, `rgba(${color},0.12)`);
        haze.addColorStop(0.55, `rgba(${color},0.05)`);
        haze.addColorStop(1, `rgba(${color},0)`);
        ctx.save();
        ctx.globalAlpha = arrival(worldY);
        ctx.fillStyle = haze;
        ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
        ctx.restore();
    }
    const first = Math.max(0, Math.floor((backdropCameraY - 33000 - 1000) / 1400));
    const last = Math.floor((backdropCameraY + visibleWorldSpan + 1000 - 33000) / 1400);
    for (let index = first; index <= last; index++) {
        const worldY = 33000 + index * 1400 + winterSkyHash(index * 17 + 3) * 450;
        const y = skyY(worldY);
        if (y < -180 || y > height + 180)
            continue;
        const x = width * (0.12 + winterSkyHash(index * 23 + 11) * 0.76);
        const stage = Math.min(3, Math.floor(Math.max(0, worldY - 33000) / 9000));
        const radius = (stage === 0 ? 25 : stage === 1 ? 16 : 11) + winterSkyHash(index * 31 + 7) * 12;
        const color = stage === 0 ? '121,232,219' : stage === 1 ? '163,187,255' : '216,232,255';
        ctx.save();
        ctx.globalAlpha = arrival(worldY) * (0.28 + winterSkyHash(index * 37 + 5) * 0.22);
        const glow = ctx.createRadialGradient(x, y, 1, x, y, radius * 2.3);
        glow.addColorStop(0, `rgba(${color},0.7)`);
        glow.addColorStop(0.22, `rgba(${color},0.22)`);
        glow.addColorStop(1, `rgba(${color},0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(x - radius * 2.3, y - radius * 2.3, radius * 4.6, radius * 4.6);
        ctx.strokeStyle = `rgba(${color},0.8)`;
        ctx.lineWidth = 1.2;
        const arms = stage === 0 ? 6 : stage === 1 ? 4 : 8;
        for (let arm = 0; arm < arms; arm++) {
            const angle = arm * Math.PI * 2 / arms + winterSkyHash(index * 41) * 0.4;
            ctx.beginPath();
            ctx.moveTo(x + Math.cos(angle) * 3, y + Math.sin(angle) * 3);
            ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
            ctx.stroke();
        }
        const companions = 3 + Math.floor(winterSkyHash(index * 43 + 2) * 4);
        for (let star = 0; star < companions; star++) {
            const angle = winterSkyHash(index * 47 + star * 13) * Math.PI * 2;
            const distance = radius * (2 + winterSkyHash(index * 53 + star * 7) * 3);
            const sx = x + Math.cos(angle) * distance;
            const sy = y + Math.sin(angle) * distance * 0.65;
            const size = 1 + winterSkyHash(index * 59 + star * 19) * 2.5;
            ctx.fillStyle = `rgba(${color},${0.38 + winterSkyHash(index * 61 + star) * 0.35})`;
            ctx.beginPath();
            ctx.arc(sx, sy, size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}
function prepareSeasonPanel(image, bottomFade, topFade = 0) {
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const paint = canvas.getContext('2d');
    paint.drawImage(image, 0, 0);
    if (bottomFade || topFade) {
        paint.globalCompositeOperation = 'destination-in';
        const mask = paint.createLinearGradient(0, 0, 0, canvas.height);
        mask.addColorStop(0, topFade ? 'rgba(255,255,255,0)' : '#fff');
        if (topFade)
            mask.addColorStop(topFade, '#fff');
        // Complete the fade a few texels before the outgoing edge, including
        // subpixel camera positions and downsampling at narrow aspect ratios.
        if (bottomFade)
            mask.addColorStop(1 - bottomFade + 4 / canvas.height, '#fff');
        mask.addColorStop(1, bottomFade ? 'rgba(255,255,255,0)' : '#fff');
        paint.fillStyle = mask;
        paint.fillRect(0, 0, canvas.width, canvas.height);
    }
    return canvas;
}
function drawSeasonHighSky(theme, pixelsPerWorld) {
    const visibleWorldSpan = height / pixelsPerWorld;
    const skyY = (worldY) => height + (backdropCameraY - worldY) * pixelsPerWorld;
    const arrival = (worldY) => chapterEase((worldY - 33000) / 4000);
    drawHighSkyVeils(theme, pixelsPerWorld);
    const season = baseSeason(theme);
    const offset = THEME_ORDER.indexOf(theme) * 37 + 11;
    const colors = theme === 'great-yarn-tangle' ? ['255,191,174', '244,166,217', '255,214,158']
        : theme === 'turtleback-world' ? ['175,234,192', '154,224,239', '237,230,177']
            : theme === 'cat-lockup-expedition' ? ['255,204,131', '208,195,255', '255,226,185']
                : theme === 'moonlit-aquarium' ? ['133,231,246', '185,202,255', '222,176,248']
                    : season === 'spring' ? ['255,203,237', '192,225,255', '211,198,255']
                        : season === 'summer' ? ['255,240,177', '211,236,255', '255,223,139']
                            : ['255,181,107', '235,161,180', '255,217,150'];
    const first = Math.max(0, Math.floor((backdropCameraY - 34000) / 1450));
    const last = Math.floor((backdropCameraY + visibleWorldSpan - 32000) / 1450);
    for (let index = first; index <= last; index++) {
        const worldY = 33500 + index * 1450 + winterSkyHash(index * 17 + offset) * 350;
        const y = skyY(worldY);
        if (y < -140 || y > height + 140)
            continue;
        const x = width * (0.13 + winterSkyHash(index * 23 + offset) * 0.74);
        const stage = Math.min(2, Math.floor(Math.max(0, worldY - 33500) / 9000));
        const color = colors[stage];
        const radius = (stage === 0 ? 18 : stage === 1 ? 13 : 9) + winterSkyHash(index * 31 + offset) * 9;
        ctx.save();
        ctx.globalAlpha = arrival(worldY) * (0.34 + winterSkyHash(index * 37 + offset) * 0.18);
        const glow = ctx.createRadialGradient(x, y, 1, x, y, radius * 2.6);
        glow.addColorStop(0, `rgba(${color},0.65)`);
        glow.addColorStop(1, `rgba(${color},0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(x - radius * 2.6, y - radius * 2.6, radius * 5.2, radius * 5.2);
        ctx.translate(x, y);
        ctx.rotate(winterSkyHash(index * 41 + offset) * Math.PI);
        ctx.fillStyle = `rgba(${color},0.82)`;
        if (theme === 'great-yarn-tangle') {
            ctx.strokeStyle = `rgba(${color},0.72)`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-radius, -radius * 0.2);
            ctx.bezierCurveTo(-radius * 0.2, -radius * 1.1, radius * 0.1, radius * 0.8, radius, radius * 0.1);
            ctx.stroke();
        }
        else if (theme === 'turtleback-world') {
            ctx.beginPath();
            ctx.moveTo(0, -radius);
            ctx.quadraticCurveTo(radius * 0.7, -radius * 0.2, radius * 0.25, radius * 0.7);
            ctx.quadraticCurveTo(-radius * 0.6, radius * 0.1, 0, -radius);
            ctx.fill();
        }
        else if (theme === 'cat-lockup-expedition') {
            ctx.strokeStyle = `rgba(${color},0.78)`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(-radius * 0.4, 0, radius * 0.32, 0, Math.PI * 2);
            ctx.moveTo(-radius * 0.1, 0);
            ctx.lineTo(radius * 0.9, 0);
            ctx.lineTo(radius * 0.9, radius * 0.38);
            ctx.moveTo(radius * 0.5, 0);
            ctx.lineTo(radius * 0.5, radius * 0.25);
            ctx.stroke();
        }
        else if (theme === 'moonlit-aquarium') {
            ctx.strokeStyle = `rgba(${color},0.76)`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(0, 0, radius * 0.7, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(-radius * 0.24, -radius * 0.24, radius * 0.12, 0, Math.PI * 2);
            ctx.fill();
        }
        else if (season === 'summer' || season === 'winter') {
            ctx.beginPath();
            ctx.arc(0, 0, Math.max(2, radius * 0.18), 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = `rgba(${color},0.65)`;
            for (let ray = 0; ray < 6; ray++) {
                const angle = ray * Math.PI / 3;
                ctx.beginPath();
                ctx.moveTo(Math.cos(angle) * radius * 0.35, Math.sin(angle) * radius * 0.35);
                ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
                ctx.stroke();
            }
        }
        else {
            ctx.beginPath();
            ctx.ellipse(0, 0, radius * (season === 'spring' ? 0.38 : 0.48), radius, 0, 0, Math.PI * 2);
            ctx.fill();
            if (season === 'autumn') {
                ctx.strokeStyle = `rgba(${color},0.7)`;
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(0, radius * 1.4);
                ctx.stroke();
            }
        }
        ctx.restore();
    }
}
function drawSeasonContinuousWorld(theme) {
    const art = seasonContinuousArt[theme];
    const { panelSpan, upperAnchor, starAnchor } = WORLD_CATALOG[theme];
    // Keep the outgoing painting opaque beneath each transition. Independent
    // fades on both panels exposed the sky color and formed dark horizontal bands.
    if (!art.preparedWorld)
        art.preparedWorld = prepareSeasonPanel(art.world, 0);
    if (!art.preparedUpper)
        art.preparedUpper = prepareSeasonPanel(art.upper, (panelSpan - upperAnchor) / panelSpan);
    if (!art.preparedStarfield)
        art.preparedStarfield = prepareSeasonPanel(art.starfield, (upperAnchor + panelSpan - starAnchor) / panelSpan, isNewWorld(theme) ? 0.25 : 0.18);
    const scale = Math.max(width / art.world.naturalWidth, height * 1.4 / art.world.naturalHeight);
    const imageWidth = art.world.naturalWidth * scale;
    const imageHeight = art.world.naturalHeight * scale;
    const pixelsPerWorld = imageHeight / panelSpan;
    const x = (width - imageWidth) * 0.6;
    const drawPanel = (image, anchor) => {
        const bottom = height + (backdropCameraY - anchor) * pixelsPerWorld;
        const panelHeight = image.height * scale;
        if (bottom > 0 && bottom - panelHeight < height) {
            ctx.drawImage(image, x, bottom - panelHeight, imageWidth, panelHeight);
        }
    };
    drawPanel(art.preparedWorld, 0);
    drawPanel(art.preparedUpper, upperAnchor);
    // The final painting's feathered top reveals these later motifs gradually.
    drawSeasonHighSky(theme, pixelsPerWorld);
    // Keep the star painting at its native proportions; sky motifs carry the
    // climb after its upper edge fades away.
    drawPanel(art.preparedStarfield, starAnchor);
}
function prepareUpperTerrainImage(image, fadeStart) {
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const paint = canvas.getContext('2d');
    paint.drawImage(image, 0, 0);
    // The source bottom is solid for crossfades. Feather that boundary so its
    // first pixels can enter from above without a viewport-wide straight edge.
    paint.globalCompositeOperation = 'destination-in';
    const mask = paint.createLinearGradient(0, 0, 0, canvas.height);
    mask.addColorStop(0, '#fff');
    mask.addColorStop(fadeStart, '#fff');
    // Cover-cropping on wide viewports removes up to the outer 5% of the source.
    // Finish the fade inside that crop or its remaining alpha forms a straight
    // horizontal edge in the live scene.
    mask.addColorStop(0.90, 'rgba(255,255,255,0)');
    mask.addColorStop(1, 'rgba(255,255,255,0)');
    paint.fillStyle = mask;
    paint.fillRect(0, 0, canvas.width, canvas.height);
    return canvas;
}
function prepareUpperTerrain(theme) {
    const art = upperRealmArt[theme];
    if (art.state !== 'ready' || preparedUpperTerrain?.theme === theme)
        return;
    preparedUpperTerrain = {
        theme,
        bridge: prepareUpperTerrainImage(art.bridge, 0.50),
        mid: prepareUpperTerrainImage(art.mid, 0.78),
        high: prepareUpperTerrainImage(art.high, 0.78),
    };
}
for (const theme of ['winter', 'spring', 'summer', 'autumn', 'starlight-eve', 'great-egg-hunt', 'fireworks-fair', 'moonlit-masquerade',
    'great-yarn-tangle', 'turtleback-world', 'cat-lockup-expedition', 'moonlit-aquarium']) {
    const mid = new Image();
    const high = new Image();
    const bridge = new Image();
    const art = { mid, high, bridge, state: 'idle' };
    upperRealmArt[theme] = art;
}
function loadUpperRealm(theme) {
    const art = upperRealmArt[theme];
    if (art.state !== 'idle')
        return;
    if (isNewWorld(theme)) {
        const foothold = new Image();
        foothold.src = UPPER_FOOTHOLD_PATHS[theme];
        upperFootholdArt[theme] = foothold;
        art.state = 'ready';
        return;
    }
    art.state = 'loading';
    const { mid, high, bridge } = art;
    let decoding = false;
    const check = () => {
        if (upperRealmArt[theme] !== art)
            return;
        if (decoding || !mid.complete || !high.complete || !bridge.complete ||
            !mid.naturalWidth || !high.naturalWidth || !bridge.naturalWidth)
            return;
        decoding = true;
        void Promise.all([mid.decode(), high.decode(), bridge.decode()]).then(() => {
            if (upperRealmArt[theme] !== art)
                return;
            // Decoding finishes before any of these images are copied to a canvas.
            if (isUnlockableWorld(theme) && theme !== selectedTheme) {
                upperRealmArt[theme] = { mid: new Image(), high: new Image(), bridge: new Image(), state: 'idle' };
                delete upperFootholdArt[theme];
                return;
            }
            art.state = 'ready';
            if (theme === selectedTheme)
                prepareUpperTerrain(theme);
        }).catch(error => {
            if (upperRealmArt[theme] !== art)
                return;
            if (isUnlockableWorld(theme) && theme !== selectedTheme) {
                upperRealmArt[theme] = { mid: new Image(), high: new Image(), bridge: new Image(), state: 'idle' };
                delete upperFootholdArt[theme];
                return;
            }
            art.state = 'failed';
            console.error(`${theme} upper realm art could not be decoded.`, error);
        });
    };
    mid.onload = check;
    high.onload = check;
    const fail = () => {
        if (upperRealmArt[theme] !== art)
            return;
        if (isUnlockableWorld(theme) && theme !== selectedTheme) {
            upperRealmArt[theme] = { mid: new Image(), high: new Image(), bridge: new Image(), state: 'idle' };
            delete upperFootholdArt[theme];
            return;
        }
        art.state = 'failed';
        console.error(`${theme} upper realm art failed to load.`);
    };
    mid.onerror = high.onerror = fail;
    mid.src = UPPER_REALM_PATHS[baseSeason(theme)].mid;
    high.src = UPPER_REALM_PATHS[baseSeason(theme)].high;
    bridge.onload = check;
    bridge.onerror = fail;
    bridge.src = `assets/themes/${baseSeason(theme)}/${baseSeason(theme)}-bridge.webp`;
    const foothold = new Image();
    foothold.src = UPPER_FOOTHOLD_PATHS[theme];
    upperFootholdArt[theme] = foothold;
}
function chapterBandAt(altitude) {
    if (altitude < CHAPTER_START + CHAPTER_SPAN)
        return 0;
    if (altitude < CHAPTER_START + CHAPTER_SPAN * 2)
        return 1;
    return 2;
}
function chapterNameAt(altitude, theme = selectedTheme) {
    return CHAPTER_BANDS[theme][chapterBandAt(altitude)].name;
}
function chapterEase(value) {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
}
function drawClimbChapters() {
    if (isNewWorld(selectedTheme))
        return;
    const art = upperRealmArt[selectedTheme];
    if (art.state !== 'ready')
        return;
    prepareUpperTerrain(selectedTheme);
    drawTransparentClimbChapters(preparedUpperTerrain);
}
function drawTransparentClimbChapters(art) {
    // The more distant high ridge crosses the viewport more slowly, extending
    // the authored high-altitude scenery without recycling the painting.
    const drawTerrain = (image, worldY, traversalSpan, opacity = 1) => {
        if (opacity <= 0)
            return;
        const depth = height / traversalSpan;
        const bottom = height - (worldY - backdropCameraY) * depth;
        const top = bottom - height;
        if (bottom <= 0 || top >= height)
            return;
        drawCoverImage(image, 0, top, width, height, opacity);
    };
    // Keep each painting at a fixed world altitude. Moving an overlap offset
    // independently of the camera made a ridge race into view, then made the
    // following ridge reverse direction during an otherwise steady climb.
    // An upper painting is already partly inside the viewport before its lower
    // edge meets the previous landscape. Start the handoff only near its world
    // anchor; every plane reads the same bounce-resistant backdrop height.
    const bridgeWorldY = 3650;
    const midWorldY = bridgeWorldY + 1850;
    const highWorldY = midWorldY + 5600;
    drawTerrain(art.bridge, bridgeWorldY, 3000, chapterEase((backdropCameraY - (bridgeWorldY - 1200)) / 1200));
    drawTerrain(art.mid, midWorldY, 4200, chapterEase((backdropCameraY - (midWorldY - 1100)) / 1300));
    drawTerrain(art.high, highWorldY, 6000, chapterEase((backdropCameraY - 6200) / 1400));
}
function footholdWidth() {
    return Math.min(260, Math.max(185, width * 0.19));
}
function drawUpperFoothold(x, y) {
    const image = upperFootholdArt[selectedTheme];
    if (!image?.complete || !image.naturalWidth)
        return;
    const w = footholdWidth();
    const h = w * image.naturalHeight / image.naturalWidth;
    // Align the flat center of each hand-painted ledge with Zima's feet.
    const top = { winter: 0.404, spring: 0.379, summer: 0.413, autumn: 0.350,
        'starlight-eve': 0.42, 'great-egg-hunt': 0.40, 'fireworks-fair': 0.42, 'moonlit-masquerade': 0.40,
        'great-yarn-tangle': 0.379, 'turtleback-world': 0.413, 'cat-lockup-expedition': 0.350, 'moonlit-aquarium': 0.404 };
    ctx.drawImage(image, x - w * 0.54, y - h * top[selectedTheme], w, h);
}
const PROGRESS_KEY = 'cats-changing-sky-progression-v1';
const TEST_PROGRESS_BACKUP_KEY = 'cats-changing-sky-test-purchase-backup';
const PROGRESSION_ITEMS = [
    { id: 'windstep', name: 'Windstep Boots', cost: 12, icon: 'windstep-boots.webp', slot: 'movement', description: 'Steer 8% faster in the air.' },
    { id: 'softstep', name: 'Softstep Boots', cost: 12, icon: 'softstep-boots.webp', slot: 'movement', description: 'Hold Shift to brake precisely in the air.' },
    { id: 'compass', name: 'Aurora Compass', cost: 10, icon: 'aurora-compass.webp', slot: 'utility', description: 'See the next airborne visitor sooner.' },
    { id: 'echo', name: 'Echo Charm', cost: 10, icon: 'echo-charm.webp', slot: 'utility', description: 'The first long fall per launch grants a brief steering cue.' },
    { id: 'bellwake', name: 'Bellwake', cost: 16, icon: 'bellwake.webp', slot: 'enchantment', description: 'First target contact after launch gains 5% bounce.' },
    { id: 'softfall', name: 'Softfall', cost: 16, icon: 'softfall.webp', slot: 'enchantment', description: 'Slow the first second of a long fall.' },
    { id: 'catBed', name: 'Cat Bed', cost: 8, icon: 'cat-bed.webp', description: 'Press 7 during a Classic run to arm one fall rescue. Returns near your last height at x1.' },
    { id: 'campProvision', name: 'Camp Provision', cost: 6, icon: 'camp-provision.webp', description: 'Press 8 at an Expedition camp to arm a stronger next launch.' },
    { id: 'routeReroll', name: 'Route Reroll', cost: 5, icon: 'route-reroll.webp', description: 'Press 9 at an Expedition camp to regenerate the next path immediately.' },
];
const GEAR_IDS = ['windstep', 'softstep', 'compass', 'echo'];
const ENCHANTMENT_IDS = ['bellwake', 'softfall'];
const SUPPLY_IDS = ['catBed', 'campProvision', 'routeReroll'];
function freshProgress() {
    return { version: 3, fish: 0, owned: [], unlockedFestivals: [], unlockedKittens: [], movement: null, utility: null,
        enchantment: null, supplies: { catBed: 0, campProvision: 0, routeReroll: 0 } };
}
function loadProgress() {
    try {
        // Older builds wrote test purchases into the shared save. Recover once.
        const backup = localStorage.getItem(TEST_PROGRESS_BACKUP_KEY);
        if (backup) {
            localStorage.setItem(PROGRESS_KEY, backup);
            localStorage.removeItem(TEST_PROGRESS_BACKUP_KEY);
        }
        return decodeProgress(localStorage.getItem(PROGRESS_KEY) || 'null');
    }
    catch {
        return freshProgress();
    }
}
function decodeProgress(text, strict = false) {
    const raw = JSON.parse(text);
    if (![1, 2, 3].includes(raw?.version))
        throw Error('Unsupported progression version.');
    const owned = Array.isArray(raw.owned) ? raw.owned.filter((id) => GEAR_IDS.includes(id) || ENCHANTMENT_IDS.includes(id)) : [];
    const supplies = Object.fromEntries(SUPPLY_IDS.map(id => [id,
        validCount(raw.supplies?.[id]) ? Math.min(99, raw.supplies[id]) : 0]));
    const unlockedFestivals = raw.version >= 2 && Array.isArray(raw.unlockedFestivals)
        ? raw.unlockedFestivals.filter(isUnlockableWorld) : [];
    const unlockedKittens = raw.version === 3 && Array.isArray(raw.unlockedKittens)
        ? raw.unlockedKittens.filter((id) => CHARACTER_ORDER.includes(id)) : [];
    if (strict) {
        const validList = (list, accepted, since) => list === undefined && raw.version < since || Array.isArray(list) &&
            list.length === accepted.length && new Set(accepted).size === accepted.length;
        if (!validCount(raw.fish) || !validList(raw.owned, owned, 3) ||
            !validList(raw.unlockedFestivals, unlockedFestivals, 2) ||
            !validList(raw.unlockedKittens, unlockedKittens, 3) ||
            (raw.version === 3 && SUPPLY_IDS.some(id => !validCount(raw.supplies?.[id]))) || (raw.supplies !== undefined &&
            (!raw.supplies || typeof raw.supplies !== 'object' || Array.isArray(raw.supplies) ||
                Object.keys(raw.supplies).some(id => !SUPPLY_IDS.includes(id) || raw.supplies[id] !== supplies[id])))) {
            throw Error('Invalid inventory or unlocks.');
        }
        for (const slot of ['movement', 'utility', 'enchantment']) {
            const id = raw[slot];
            if ((id === undefined && raw.version === 3) || (id != null && (!owned.includes(id) || !PROGRESSION_ITEMS.some(item => item.id === id && item.slot === slot)))) {
                throw Error('Invalid equipped item.');
            }
        }
    }
    return { version: 3, fish: Number.isSafeInteger(raw.fish) ? Math.max(0, raw.fish) : 0, unlockedFestivals, unlockedKittens,
        owned, movement: owned.includes(raw.movement) ? raw.movement : null,
        utility: owned.includes(raw.utility) ? raw.utility : null,
        enchantment: owned.includes(raw.enchantment) ? raw.enchantment : null, supplies };
}
let progress = loadProgress();
let hasTestPurchases = false;
function availableFish() {
    return progress.fish + devFish;
}
function restoreTestPurchases() {
    if (!hasTestPurchases)
        return;
    hasTestPurchases = false;
    progress = loadProgress();
}
function festivalUnlocked(theme) {
    return !isUnlockableWorld(theme) || progress.unlockedFestivals.includes(theme) || (LOCAL_TEST_BUILD && devMode);
}
const KITTEN_COST = {
    zima: 60, 'earl-grey': 70, 'betty-davis': 80, 'gracie-bell': 90,
};
function kittenUnlocked(character) {
    return progress.unlockedKittens.includes(character) || (LOCAL_TEST_BUILD && devMode);
}
function unlockKitten(character) {
    if (kittenUnlocked(character))
        return true;
    const cost = KITTEN_COST[character];
    if (progress.fish < cost)
        return false;
    progress.fish -= cost;
    progress.unlockedKittens.push(character);
    saveProgress();
    return true;
}
function unlockFestival(theme) {
    if (progress.unlockedFestivals.includes(theme))
        return true;
    if (LOCAL_TEST_BUILD && devMode)
        return true;
    const cost = WORLD_CATALOG[theme].unlockCost;
    if (progress.fish < cost)
        return false;
    progress.fish -= cost;
    progress.unlockedFestivals.push(theme);
    observeAchievement('worlds', progress.unlockedFestivals.length);
    saveProgress();
    return true;
}
function classifyRunLoadout() {
    if (state !== 'title' && (progress.movement || progress.utility || progress.enchantment))
        runEquipped = true;
}
function saveProgress() {
    classifyRunLoadout();
    // Keep temporary purchases in this tab only, including any mixed payment.
    if (!hasTestPurchases) {
        try {
            localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
        }
        catch (error) {
            console.warn('Progress could not be saved.', error);
        }
    }
    refreshProgressUi();
}
let runHighestBand = 0;
let runHighBand = 0;
let runBirdRewards = 0;
let runCampRewards = 0;
let runEquipped = false;
let runDebugged = false;
let runBedUsed = false;
let runFirstBell = true;
let runEchoUsed = false;
let runSoftfallUsed = false;
let runSoftfallTime = 0;
let runEchoTime = 0;
let runBedFxTime = 0;
let runCampBoost = false;
let catBedArmed = false;
let campProvisionArmed = false;
let runCrates = [];
// Crates follow world height rather than target IDs. Route rebuilds can jump
// target IDs, so ordinal scheduling used to create a dense row of crates.
let nextCrateWorldY = 0;
const FIRST_CRATE_MIN_Y = 8000;
const FIRST_CRATE_MAX_Y = 10500;
const CRATE_GAP_MIN_Y = 12500;
const CRATE_GAP_MAX_Y = 17000;
function startProgressRun() {
    runHighestBand = 0;
    runHighBand = 0;
    runBirdRewards = 0;
    runCampRewards = 0;
    runEquipped = !!(progress.movement || progress.utility || progress.enchantment);
    runDebugged = LOCAL_TEST_BUILD && devMode;
    runBedUsed = false;
    runFirstBell = true;
    runEchoUsed = false;
    runSoftfallUsed = false;
    runSoftfallTime = 0;
    runEchoTime = 0;
    runBedFxTime = 0;
    runCampBoost = false;
    catBedArmed = false;
    campProvisionArmed = false;
    runCrates = [];
    nextCrateWorldY = rand(FIRST_CRATE_MIN_Y, FIRST_CRATE_MAX_Y);
}
let lastRewardTime = -1;
function showReward(text, duration) {
    // Several contacts may resolve during a single simulation step.
    const simultaneous = lastRewardTime === elapsed && messageTimer > 0;
    message = simultaneous ? `${message}  /  ${text}` : text;
    messageTimer = simultaneous ? Math.max(duration, messageTimer) : duration;
    lastRewardTime = elapsed;
}
function awardFish(amount, reason) {
    if (amount <= 0 || runDebugged)
        return;
    progress.fish = Math.min(Number.MAX_SAFE_INTEGER, progress.fish + amount);
    incrementAchievement('fish', amount);
    observeAchievement('wallet', progress.fish);
    saveProgress();
    showReward(`+${amount} FISH · ${reason.toUpperCase()}`, 1.6);
}
function updateAltitudeRewards() {
    observeAchievement('height', highestY);
    const regular = Math.min(42, Math.floor(Math.max(0, highestY) / 1000));
    const high = Math.floor(Math.max(0, highestY - 42000) / 2500);
    let earned = 0;
    if (regular > runHighestBand) {
        earned += regular - runHighestBand;
        runHighestBand = regular;
    }
    if (high > runHighBand) {
        earned += high - runHighBand;
        runHighBand = high;
    }
    if (earned)
        awardFish(earned, 'new height');
}
function rewardBirdCatch() {
    if (runBirdRewards < 3) {
        runBirdRewards++;
        awardFish(1, 'airborne catch');
    }
}
function rewardExpeditionStage(stage) {
    if (stage <= runCampRewards)
        return;
    runCampRewards = stage;
    awardFish(stage === 3 ? 8 : 2, stage === 3 ? 'summit' : 'base camp');
}
function beginLaunchProgress() {
    runFirstBell = true;
    runEchoUsed = false;
    runSoftfallUsed = false;
    runSoftfallTime = 0;
    runEchoTime = 0;
    const useProvision = campProvisionArmed && !supplyUnavailable('campProvision');
    campProvisionArmed = false;
    if (useProvision) {
        progress.supplies.campProvision--;
        runCampBoost = true;
        runEquipped = true;
        saveProgress();
    }
    else
        runCampBoost = false;
    if (useProvision)
        showPowerupFeedback('Camp Provision used. This launch has a stronger opening jump.');
    refreshProgressUi();
}
function purchaseItem(id) {
    const item = PROGRESSION_ITEMS.find(entry => entry.id === id);
    if (!item || id === 'fish' || availableFish() < item.cost)
        return false;
    if (item.slot && progress.owned.includes(id))
        return false;
    if (SUPPLY_IDS.includes(id) && progress.supplies[id] >= 9)
        return false;
    const testSpent = Math.min(devFish, item.cost);
    if (testSpent > 0)
        hasTestPurchases = true;
    devFish -= testSpent;
    progress.fish -= item.cost - testSpent;
    if (item.slot) {
        progress.owned.push(id);
        if (!hasTestPurchases)
            observeAchievement('gear', progress.owned.length);
        if (item.slot === 'movement')
            progress.movement = id;
        else if (item.slot === 'utility')
            progress.utility = id;
        else
            progress.enchantment = id;
    }
    else
        progress.supplies[id]++;
    saveProgress();
    return true;
}
function equipItem(id) {
    const item = PROGRESSION_ITEMS.find(entry => entry.id === id);
    if (!item?.slot || !progress.owned.includes(id))
        return;
    if (item.slot === 'movement')
        progress.movement = progress.movement === id ? null : id;
    else if (item.slot === 'utility')
        progress.utility = progress.utility === id ? null : id;
    else
        progress.enchantment = progress.enchantment === id ? null : id;
    saveProgress();
}
function grantCrateReward(id) {
    if (id === 'fish') {
        awardFish(4, 'crate');
        return;
    }
    if (SUPPLY_IDS.includes(id)) {
        progress.supplies[id] = Math.min(9, progress.supplies[id] + 1);
        saveProgress();
    }
    else if (!progress.owned.includes(id)) {
        progress.owned.push(id);
        observeAchievement('gear', progress.owned.length);
        saveProgress();
    }
    else {
        awardFish(4, 'duplicate');
        return;
    }
    showReward(`${PROGRESSION_ITEMS.find(item => item.id === id)?.name.toUpperCase()} FOUND`, 2);
}
function maybePlaceCrate(previous, next) {
    const previousY = bellWorldY(previous);
    const nextY = bellWorldY(next);
    if (nextY < nextCrateWorldY)
        return;
    // A route can resume above a scheduled height. Advance from the actual
    // placement so the next target cannot also receive a crate.
    const y = previousY + (nextY - previousY) * rand(0.44, 0.59);
    nextCrateWorldY = y + rand(CRATE_GAP_MIN_Y, CRATE_GAP_MAX_Y);
    const expeditionSupply = progress.supplies.campProvision <= progress.supplies.routeReroll
        ? 'campProvision' : 'routeReroll';
    const supply = selectedMode === 'classic' && progress.supplies.catBed < 2 ? 'catBed'
        : selectedMode === 'expedition' && progress.supplies[expeditionSupply] < 2 ? expeditionSupply : 'fish';
    const unowned = [...GEAR_IDS, ...ENCHANTMENT_IDS].filter(id => !progress.owned.includes(id));
    const gear = unowned.length > 0 && rand() < 0.25 ? unowned[Math.floor(rand(0, unowned.length))] : 'fish';
    const offered = ['fish', 'fish', supply, gear];
    runCrates.push({ x: Math.max(75, Math.min(width - 75, previous.x + (next.x - previous.x) * 0.5 + rand(-35, 35))),
        y, born: elapsed, opened: false, offered });
}
function crateOffer(crate) {
    return crate.offered[crateOfferIndex(crate)];
}
function crateOfferIndex(crate) {
    const age = Math.max(0, elapsed - crate.born);
    // The spin period shortens smoothly from 2 seconds to 0.32 seconds.
    const ramp = Math.min(age, 35);
    const turns = ramp / 2 + ramp * ramp / 80 + Math.max(0, age - 35) * 1.375;
    return Math.floor(turns) % crate.offered.length;
}
function updateCrates() {
    for (const crate of runCrates) {
        if (crate.opened)
            continue;
        const y = crate.y;
        if (Math.abs(y - cat.y) > 80)
            continue;
        if (!sweptEllipseContact(cat.prevX, cat.prevY + cat.h * 0.45, cat.x, cat.y + cat.h * 0.45, crate.x, y, 59, 55))
            continue;
        crate.opened = true;
        incrementAchievement('crates');
        const offered = crateOffer(crate);
        grantCrateReward(offered);
        addSparkBurst(crate.x, y, 18, themeMeta().accent);
    }
    let missed = 0;
    runCrates = runCrates.filter(crate => {
        if (crate.opened)
            return false;
        if (crate.y > cameraY - 400)
            return true;
        missed++;
        return false;
    });
    if (missed)
        awardFish(missed * 2, 'missed crate');
}
const progressionImages = {};
const themedBedArt = {};
const festivalBedArt = {};
function loadFestivalBed(theme) {
    if (!isUnlockableWorld(theme) || festivalBedArt[theme])
        return;
    const image = new Image();
    image.src = `assets/themes/${theme}/cat-bed.${isNewWorld(theme) ? 'webp' : 'png'}`;
    festivalBedArt[theme] = image;
}
for (const item of [...PROGRESSION_ITEMS, { id: 'fish', icon: 'fish.webp' }, { id: 'crate', icon: 'crate.webp' }]) {
    const image = new Image();
    image.src = `assets/progression/${item.icon}`;
    progressionImages[item.id] = image;
}
function drawCrates() {
    for (const crate of runCrates) {
        const y = worldToScreenY(crate.y);
        if (crate.opened || y < -90 || y > height + 90)
            continue;
        const image = progressionImages.crate;
        if (!image.complete || !image.naturalWidth)
            continue;
        ctx.save();
        ctx.shadowColor = themeMeta().accent;
        ctx.shadowBlur = 17;
        ctx.drawImage(image, crate.x - 39, y - 39, 78, 78);
        const offer = crateOffer(crate);
        const icon = progressionImages[offer];
        if (icon?.complete && icon.naturalWidth) {
            ctx.globalAlpha = 0.92;
            ctx.drawImage(icon, crate.x - 17, y - 9, 28, 28);
        }
        const side = progressionImages[crate.offered[(crateOfferIndex(crate) + 1) % crate.offered.length]];
        if (side?.complete && side.naturalWidth) {
            ctx.globalAlpha = 0.70;
            ctx.drawImage(side, crate.x + 21, y - 1, 13, 19);
        }
        ctx.restore();
    }
}
function tryCatBedRescue() {
    if (!catBedArmed || supplyUnavailable('catBed') || highestY < 350)
        return false;
    progress.supplies.catBed--;
    catBedArmed = false;
    runBedUsed = true;
    runEquipped = true;
    saveProgress();
    showPowerupFeedback('Cat Bed used. One rescue has returned you to the climb.');
    multiplier = 1;
    bounceChain = 0;
    const foothold = [...bells].reverse().find(bell => bell.touched && bellWorldY(bell) <= highestY);
    if (foothold)
        cat.x = foothold.x;
    cat.prevX = cat.x;
    cat.vx = 0;
    cat.y = foothold ? Math.max(250, bellTop(foothold) + 75) : Math.max(250, highestY - 360);
    cat.prevY = cat.y;
    cat.vy = 1080;
    cameraY = Math.max(0, cat.y - height * 0.43);
    state = 'playing';
    descentPeakY = cat.y;
    runBedFxTime = 2.2;
    message = `${THEME_META[selectedTheme].label.toUpperCase()} CAT BED RESCUE`;
    messageTimer = 2.3;
    addSeasonBurst(cat.x, cat.y, 2);
    return true;
}
function updateProgressEffects(dt) {
    runEchoTime = Math.max(0, runEchoTime - dt);
    runBedFxTime = Math.max(0, runBedFxTime - dt);
    if (runSoftfallTime > 0)
        runSoftfallTime = Math.max(0, runSoftfallTime - dt);
}
function drawProgressEffects() {
    const x = cat.x, y = worldToScreenY(cat.y);
    if (runBedFxTime > 0 && progressionImages.catBed?.naturalWidth) {
        let bed = isUnlockableWorld(selectedTheme) && festivalBedArt[selectedTheme]?.naturalWidth
            ? festivalBedArt[selectedTheme] : themedBedArt[selectedTheme];
        if (!bed) {
            bed = document.createElement('canvas');
            bed.width = bed.height = 256;
            const paint = bed.getContext('2d');
            paint.drawImage(progressionImages.catBed, 0, 0, 256, 256);
            paint.globalCompositeOperation = 'source-atop';
            paint.globalAlpha = selectedTheme === 'winter' ? 0.22 : selectedTheme === 'spring' ? 0.18 : 0.16;
            paint.fillStyle = themeMeta().accent;
            paint.fillRect(0, 0, 256, 256);
            themedBedArt[selectedTheme] = bed;
        }
        ctx.save();
        ctx.globalAlpha = Math.min(0.8, runBedFxTime / 1.5);
        ctx.shadowColor = themeMeta().accent;
        ctx.shadowBlur = 23;
        ctx.drawImage(bed, x - 54, y + 30, 108, 68);
        ctx.restore();
    }
    if (progress.movement || progress.utility || progress.enchantment || runEchoTime > 0) {
        ctx.save();
        ctx.strokeStyle = themeMeta().accent;
        ctx.globalAlpha = runEchoTime > 0 ? 0.65 : 0.19;
        ctx.lineWidth = runEchoTime > 0 ? 3 : 1.5;
        ctx.beginPath();
        ctx.ellipse(x, y, 45 + Math.sin(elapsed * 5) * 3, 53, 0, 0, TAU);
        ctx.stroke();
        ctx.restore();
    }
    if (progress.movement === 'windstep' && Math.abs(cat.vx) > 100) {
        ctx.save();
        ctx.strokeStyle = themeMeta().accent;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 2;
        ctx.beginPath();
        const tail = cat.vx > 0 ? -1 : 1;
        for (let i = 0; i < 3; i++) {
            ctx.moveTo(x + tail * 22, y + 12 + i * 8);
            ctx.lineTo(x + tail * (47 + i * 7), y + 12 + i * 8);
        }
        ctx.stroke();
        ctx.restore();
    }
    if (progress.movement === 'softstep' && (keys.has('ShiftLeft') || keys.has('ShiftRight'))) {
        ctx.save();
        ctx.fillStyle = themeMeta().accent;
        ctx.globalAlpha = 0.38;
        ctx.beginPath();
        ctx.ellipse(x, y + 45, 37, 7, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
    }
    if (runSoftfallTime > 0) {
        ctx.save();
        ctx.strokeStyle = '#e9d8ff';
        ctx.globalAlpha = 0.5;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, 56, 0.2, 2.9);
        ctx.stroke();
        ctx.restore();
    }
    if (progress.utility === 'compass') {
        const next = moths.find(m => m.alive && mothWorldY(m) > cat.y - 200 && mothWorldY(m) < cat.y + height * 1.5);
        if (next) {
            ctx.save();
            ctx.font = '800 16px ui-rounded, system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#061927';
            const cue = next.x < cat.x ? '◀' : '▶';
            ctx.strokeText(cue, x, y - 67);
            ctx.fillStyle = themeMeta().accent;
            ctx.fillText(cue, x, y - 67);
            ctx.restore();
        }
    }
}
function supplyUnavailable(id) {
    if (id === 'catBed') {
        if (selectedMode !== 'classic' || (state !== 'ready' && state !== 'playing' && state !== 'falling')) {
            return 'Start a Classic climb to arm a Cat Bed.';
        }
        if (runBedUsed)
            return 'Cat Bed has already rescued this run.';
    }
    else if (selectedMode !== 'expedition' || state !== 'expeditionCheckpoint' || expeditionCheckpointY <= 0) {
        return 'Reach an Expedition base camp first. Supplies cannot be used at the trailhead.';
    }
    if (!progress.supplies[id])
        return 'None available. Buy one with fish or find one in a crate.';
    return null;
}
function rerollCampRoute() {
    if (supplyUnavailable('routeReroll'))
        return false;
    const firstOrdinal = bells[0]?.id ?? Math.max(1, bellCount + 1);
    progress.supplies.routeReroll--;
    runEquipped = true;
    saveProgress();
    bells = [];
    moths = [];
    runCrates = [];
    nextBonusBell = firstOrdinal + 17;
    generateInitialPath(firstOrdinal, expeditionCheckpointY + 205);
    message = 'NEW ROUTE';
    messageTimer = 1.5;
    return true;
}
function showPowerupFeedback(text) {
    const status = document.querySelector('#powerup-status');
    if (status)
        status.textContent = text;
    if (state !== 'title') {
        message = text;
        messageTimer = 2.2;
    }
}
function activateInventorySlot(slot) {
    if (slot === 0) {
        if (state === 'title')
            openProgressDialog('shop-overlay');
        else
            showPowerupFeedback(fishBalanceDetail());
        return;
    }
    const item = PROGRESSION_ITEMS[slot - 1];
    if (!item)
        return;
    if (item.slot) {
        if (!progress.owned.includes(item.id)) {
            showPowerupFeedback(`${item.name} is empty. Buy it with fish or find it in a crate.`);
            return;
        }
        equipItem(item.id);
        const equipped = progress.movement === item.id || progress.utility === item.id || progress.enchantment === item.id;
        showPowerupFeedback(`${item.name} ${equipped ? 'equipped' : 'unequipped'}.`);
        return;
    }
    const unavailable = supplyUnavailable(item.id);
    if (unavailable) {
        showPowerupFeedback(unavailable);
        return;
    }
    if (item.id === 'catBed') {
        catBedArmed = !catBedArmed;
        showPowerupFeedback(`Cat Bed ${catBedArmed ? 'armed for a fall rescue' : 'disarmed'}.`);
    }
    else if (item.id === 'campProvision') {
        campProvisionArmed = !campProvisionArmed;
        showPowerupFeedback(`Camp Provision ${campProvisionArmed ? 'armed for the next launch' : 'disarmed'}.`);
    }
    else if (item.id === 'routeReroll') {
        if (rerollCampRoute())
            showPowerupFeedback('Route Reroll used. A new path is ready.');
    }
    refreshProgressUi();
}
// Inventory, shop, and settings interface.
function hideInventoryTooltip() {
    const tooltip = document.querySelector('#powerup-tooltip');
    if (tooltip)
        tooltip.hidden = true;
}
function showInventoryTooltip(cell, heading, detail) {
    const tooltip = document.querySelector('#powerup-tooltip');
    if (!tooltip)
        return;
    const title = document.createElement('strong');
    title.textContent = heading;
    const copy = document.createElement('span');
    copy.textContent = detail;
    tooltip.replaceChildren(title, copy);
    tooltip.style.setProperty('--accent', themeMeta().accent);
    tooltip.hidden = false;
    const rect = cell.getBoundingClientRect();
    const left = Math.max(8, Math.min(window.innerWidth - tooltip.offsetWidth - 8, rect.left + rect.width / 2 - tooltip.offsetWidth / 2));
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${Math.max(8, rect.top - tooltip.offsetHeight - 8)}px`;
}
function fishBalanceBreakdown() {
    return devFish ? ` (${progress.fish.toLocaleString()} earned + ${devFish.toLocaleString()} test)` : '';
}
function fishBalanceDetail() {
    return `${availableFish().toLocaleString()} fish available${fishBalanceBreakdown()}. Spend fish in Gear & supplies on the title screen.`;
}
let lastInventorySignature = '';
let lastFishBalance = 0;
function refreshProgressUi() {
    const total = availableFish();
    if (total !== lastFishBalance) {
        // A failed unlock quotes the balance at the time of the attempt.
        const feedback = document.getElementById('unlock-feedback');
        if (feedback)
            feedback.textContent = '';
        lastFishBalance = total;
    }
    const count = total.toLocaleString();
    document.querySelectorAll('.fish-wallet span').forEach(balance => { balance.textContent = count; });
    document.querySelectorAll('.fish-wallet small').forEach(note => {
        note.hidden = !devFish;
        note.textContent = fishBalanceBreakdown();
    });
    const shop = document.querySelector('#shop-items');
    if (shop && !document.querySelector('#shop-overlay')?.hidden)
        renderShop();
    const inventory = document.querySelector('#powerup-bar');
    const inventorySignature = `${selectedTheme}|${selectedMode}|${state}|${expeditionCheckpointY}|${progress.fish}|${devFish}|${progress.owned.join(',')}|${progress.movement}|${progress.utility}|${progress.enchantment}|${SUPPLY_IDS.map(id => progress.supplies[id]).join(',')}|${catBedArmed}|${campProvisionArmed}|${runBedUsed}`;
    if (inventory && inventorySignature !== lastInventorySignature) {
        const focusedSlot = Array.from(inventory.children).indexOf(document.activeElement);
        lastInventorySignature = inventorySignature;
        hideInventoryTooltip();
        inventory.replaceChildren();
        inventory.style.setProperty('--accent', themeMeta().accent);
        for (const [index, item] of PROGRESSION_ITEMS.entries()) {
            const id = item.id;
            const amount = item.slot ? Number(progress.owned.includes(id)) : progress.supplies[id];
            const active = progress.movement === id || progress.utility === id || progress.enchantment === id
                || (id === 'catBed' && catBedArmed) || (id === 'campProvision' && campProvisionArmed);
            const key = index + 1;
            const cell = document.createElement('button');
            cell.type = 'button';
            cell.className = `powerup-cell${amount ? ' owned' : ''}${active ? ' active' : ''}`;
            const action = item.slot ? (active ? 'unequip' : 'equip') : id === 'catBed' ? (active ? 'disarm' : 'arm for rescue')
                : id === 'campProvision' ? (active ? 'disarm' : 'arm for next camp launch') : 'use at camp';
            const guidance = item.slot ? `${item.description} Press ${key} or click to ${action}.`
                : id === 'catBed' ? `Press 7 or click to ${active ? 'disarm' : 'arm'} during Classic. An armed Bed rescues one fatal fall at x1.`
                    : id === 'campProvision' ? `Press 8 or click to ${active ? 'disarm' : 'arm'} at an Expedition camp. It boosts the next launch.`
                        : 'Press 9 or click at an Expedition camp to reroll the next path.';
            const unavailable = item.slot ? null : supplyUnavailable(id);
            if (unavailable)
                cell.setAttribute('aria-disabled', 'true');
            const detail = unavailable || `${guidance} ${amount ? `${amount} available.` : 'None available; buy one with fish or find one in a crate.'}`;
            cell.setAttribute('aria-label', `${item.name}. ${detail}`);
            cell.setAttribute('aria-keyshortcuts', String(key));
            cell.setAttribute('aria-pressed', String(active));
            cell.setAttribute('aria-describedby', 'powerup-tooltip');
            const badge = document.createElement('kbd');
            badge.textContent = String(key);
            const icon = document.createElement('img');
            icon.src = `assets/progression/${item.icon}`;
            icon.alt = '';
            const count = document.createElement('span');
            count.className = 'powerup-count';
            count.textContent = `${amount}`;
            cell.append(badge, icon, count);
            cell.addEventListener('click', () => activateInventorySlot(key));
            cell.addEventListener('mouseenter', () => showInventoryTooltip(cell, item.name, detail));
            cell.addEventListener('mouseleave', hideInventoryTooltip);
            cell.addEventListener('focus', () => showInventoryTooltip(cell, item.name, detail));
            cell.addEventListener('blur', hideInventoryTooltip);
            inventory.append(cell);
        }
        const fish = document.createElement('button');
        fish.type = 'button';
        fish.className = 'powerup-cell fish-cell owned';
        const fishDetail = `Press 0 or click to view your balance. ${fishBalanceDetail()}`;
        fish.setAttribute('aria-label', `Fish. ${fishDetail}`);
        fish.setAttribute('aria-keyshortcuts', '0');
        fish.setAttribute('aria-describedby', 'powerup-tooltip');
        const fishKey = document.createElement('kbd');
        fishKey.textContent = '0';
        const fishIcon = document.createElement('img');
        fishIcon.src = 'assets/progression/fish.webp';
        fishIcon.alt = '';
        const fishCount = document.createElement('span');
        fishCount.className = 'powerup-count';
        fishCount.textContent = count;
        fish.append(fishKey, fishIcon, fishCount);
        fish.addEventListener('click', () => activateInventorySlot(0));
        fish.addEventListener('mouseenter', () => showInventoryTooltip(fish, 'Fish', fishDetail));
        fish.addEventListener('mouseleave', hideInventoryTooltip);
        fish.addEventListener('focus', () => showInventoryTooltip(fish, 'Fish', fishDetail));
        fish.addEventListener('blur', hideInventoryTooltip);
        inventory.append(fish);
        if (focusedSlot >= 0)
            inventory.querySelectorAll('button')[focusedSlot]?.focus();
    }
    const reroll = document.querySelector('#reroll-route');
    if (reroll)
        reroll.disabled = !!supplyUnavailable('routeReroll');
}
function renderShop() {
    const list = document.querySelector('#shop-items');
    if (!list)
        return;
    const focusedItem = Array.from(list.querySelectorAll('button')).indexOf(document.activeElement);
    list.replaceChildren();
    for (const item of PROGRESSION_ITEMS) {
        const owned = item.slot ? progress.owned.includes(item.id) : false;
        const equipped = item.slot === 'movement' ? progress.movement === item.id
            : item.slot === 'utility' ? progress.utility === item.id
                : item.slot === 'enchantment' ? progress.enchantment === item.id : false;
        const card = document.createElement('div');
        card.className = 'shop-card';
        const icon = document.createElement('img');
        icon.src = `assets/progression/${item.icon}`;
        icon.alt = '';
        const detail = document.createElement('div');
        const heading = document.createElement('strong');
        heading.textContent = item.name;
        const desc = document.createElement('p');
        desc.textContent = item.description;
        detail.append(heading, desc);
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = equipped ? 'Unequip' : owned ? 'Equip' : `Buy · ${item.cost} fish`;
        button.disabled = !owned && (availableFish() < item.cost ||
            (!item.slot && progress.supplies[item.id] >= 9));
        button.addEventListener('click', () => { if (owned)
            equipItem(item.id);
        else
            purchaseItem(item.id); });
        card.append(icon, detail, button);
        list.append(card);
    }
    if (focusedItem >= 0) {
        const replacement = list.querySelectorAll('button')[focusedItem];
        (replacement && !replacement.disabled ? replacement : document.querySelector('#close-shop'))?.focus();
    }
}
function closeProgressDialogs() {
    for (const id of ['shop-overlay', 'settings-overlay', 'achievements-overlay']) {
        const overlay = document.getElementById(id);
        if (overlay)
            overlay.hidden = true;
    }
    if (typeof paused !== 'undefined' && state !== 'title')
        paused = pauseBeforeDialog;
    syncMasterAudio(paused);
    canvas.focus();
}
function openProgressDialog(id) {
    if (scoreboardOpen)
        closeScoreboard();
    const alreadyOpen = ['shop-overlay', 'settings-overlay', 'achievements-overlay'].some(dialogId => !document.getElementById(dialogId)?.hidden);
    clearSteering();
    const wasPaused = alreadyOpen ? pauseBeforeDialog : paused;
    closeProgressDialogs();
    const overlay = document.getElementById(id);
    if (!overlay)
        return;
    overlay.hidden = false;
    refreshProgressUi();
    if (state !== 'title') {
        pauseBeforeDialog = wasPaused;
        paused = true;
    }
    syncMasterAudio(paused);
    if (id === 'shop-overlay')
        renderShop();
    if (id === 'achievements-overlay')
        renderAchievements();
    overlay.querySelector('button')?.focus();
}
let pauseBeforeDialog = false;
function toolbarChrome() {
    return globalThis.chrome;
}
const TOOLBAR_CAT_KEY = 'zima-skybells-toolbar-cat';
let selectedToolbarCat = 'zima';
let toolbarChoiceChanged = false;
function refreshToolbarIconOptions() {
    document.querySelectorAll('#toolbar-icon-options button[data-cat]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.cat === selectedToolbarCat)));
}
function toolbarIconFeedback(text) {
    const status = document.querySelector('#toolbar-icon-feedback');
    if (status)
        status.textContent = text;
}
async function chooseToolbarIcon(cat) {
    toolbarChoiceChanged = true;
    selectedToolbarCat = cat;
    localStorage.setItem(TOOLBAR_CAT_KEY, cat);
    refreshToolbarIconOptions();
    const api = toolbarChrome();
    if (!api?.runtime?.sendMessage) {
        toolbarIconFeedback('Preview only. Install the extension to change its browser icon.');
        return;
    }
    try {
        const response = await api.runtime.sendMessage({ type: 'set-toolbar-cat', cat });
        if (!response?.ok)
            throw new Error(response?.error || 'Icon update failed');
        toolbarIconFeedback(`${CHARACTER_META[cat].name} is now the browser toolbar icon.`);
    }
    catch (error) {
        toolbarIconFeedback(`Could not change the toolbar icon: ${String(error)}`);
    }
}
function initToolbarIconOptions() {
    const options = document.querySelector('#toolbar-icon-options');
    if (!options)
        return;
    const stored = localStorage.getItem(TOOLBAR_CAT_KEY);
    selectedToolbarCat = CHARACTER_ORDER.includes(stored) ? stored : 'zima';
    for (const cat of CHARACTER_ORDER) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.cat = cat;
        button.setAttribute('aria-label', `Use ${CHARACTER_META[cat].name} as the extension icon`);
        const image = document.createElement('img');
        image.src = `icons/cats/${cat}-128.png`;
        image.alt = '';
        const name = document.createElement('span');
        name.textContent = CHARACTER_META[cat].name;
        button.append(image, name);
        button.addEventListener('click', () => { void chooseToolbarIcon(cat); });
        options.append(button);
    }
    refreshToolbarIconOptions();
    const storage = toolbarChrome()?.storage?.local;
    if (storage)
        void storage.get('toolbarCat').then(result => {
            if (!toolbarChoiceChanged && CHARACTER_ORDER.includes(result.toolbarCat)) {
                selectedToolbarCat = result.toolbarCat;
                localStorage.setItem(TOOLBAR_CAT_KEY, selectedToolbarCat);
                refreshToolbarIconOptions();
            }
        }).catch(error => console.warn('Toolbar icon preference could not be read.', error));
}
function exportGameData() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.startsWith('zima-skybells-') || key === PROGRESS_KEY || key === ACHIEVEMENT_KEY))
            data[key] = localStorage.getItem(key) || '';
    }
    // A new profile may only have preferences. Give its export an explicit inventory.
    data[PROGRESS_KEY] ??= JSON.stringify(freshProgress());
    const blob = new Blob([JSON.stringify({ game: 'Cats of the Changing Sky', exportedAt: new Date().toISOString(), data }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cats-of-the-changing-sky-save-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function validateImport(source) {
    if (!source || typeof source !== 'object' || Array.isArray(source))
        throw Error('Missing save data.');
    const data = {};
    const choices = {
        'zima-skybells-theme': THEME_ORDER, 'zima-skybells-mode': GAME_MODES,
        'zima-skybells-character': CHARACTER_ORDER, [TOOLBAR_CAT_KEY]: CHARACTER_ORDER,
        'zima-skybells-form': ['adult', 'kitten'], 'zima-skybells-muted': ['0', '1'],
        [RENDER_QUALITY_KEY]: ['performance', 'auto'],
    };
    let hasGameData = false;
    for (const [key, value] of Object.entries(source)) {
        if (typeof value !== 'string' || value.length > 500_000)
            throw Error('Invalid save entry.');
        if (key === PROGRESS_KEY) {
            data[key] = JSON.stringify(decodeProgress(value, true));
            hasGameData = true;
        }
        else if (key === ACHIEVEMENT_KEY) {
            const decoded = decodeAchievements(value, true);
            data[key] = JSON.stringify(decoded);
            hasGameData ||= Object.values(decoded.values).some(n => n > 0);
        }
        else if (key === SCORES_KEY) {
            const rows = JSON.parse(value);
            if (!Array.isArray(rows))
                throw Error('Invalid scoreboard.');
            data[key] = encodeScores(rankedScores(rows.map(row => {
                const parsed = parseScoreRecord(row);
                if (!parsed)
                    throw Error('Invalid score record.');
                return parsed;
            })));
            hasGameData ||= rows.length > 0;
        }
        else if (/^zima-skybells-(legacy-best|best(-classic|-zen|-expedition)?)$/.test(key)) {
            const best = parseStoredScore(value);
            if (!best)
                throw Error('Invalid best score.');
            data[key] = value;
            hasGameData ||= best.score > 0n;
        }
        else if (/^zima-skybells-(legacy-best|best-(classic|zen|expedition))-approx$/.test(key) && /^[01]$/.test(value)) {
            data[key] = value;
        }
        else if (Object.hasOwn(choices, key) && choices[key].includes(value)) {
            data[key] = value;
        }
        else if (/^zima-skybells-(music|effects)-level$/.test(key) && value.trim() && Number(value) >= 0 && Number(value) <= 1) {
            data[key] = value;
        }
        else
            throw Error('Unknown or invalid game preference.');
    }
    if (!hasGameData)
        throw Error('This export contains no game progress or scores.');
    return data;
}
async function importGameData(file) {
    const feedback = document.getElementById('import-save-feedback');
    const fail = (message) => { if (feedback)
        feedback.textContent = message; };
    if (file.size > 2_000_000) {
        fail('That save file is too large.');
        return;
    }
    let data;
    try {
        const parsed = JSON.parse(await file.text());
        if (!parsed || typeof parsed !== 'object' || parsed.game !== 'Cats of the Changing Sky')
            throw Error('Not a game export');
        if ('version' in parsed && parsed.version !== 1)
            throw Error('Unsupported export version.');
        data = validateImport(parsed.data);
    }
    catch (error) {
        fail(error instanceof SyntaxError ? 'Invalid JSON in save file.' : error instanceof Error ? error.message : 'Invalid game export.');
        return;
    }
    if (!window.confirm('Replace this browser’s saved game data with the imported file? Export your current data first if you want a backup.'))
        return;
    try {
        await withScoreLock(() => {
            const oldKeys = Object.keys(localStorage).filter(key => key.startsWith('zima-skybells-') || key === PROGRESS_KEY || key === ACHIEVEMENT_KEY);
            const previous = new Map(oldKeys.map(key => [key, localStorage.getItem(key) || '']));
            try {
                for (const [key, value] of Object.entries(data))
                    localStorage.setItem(key, value);
                for (const key of oldKeys)
                    if (!Object.hasOwn(data, key))
                        localStorage.removeItem(key);
            }
            catch (error) {
                for (const key of Object.keys(data))
                    if (!previous.has(key))
                        localStorage.removeItem(key);
                for (const [key, value] of previous)
                    if (localStorage.getItem(key) !== value)
                        localStorage.setItem(key, value);
                throw error;
            }
        });
        const toolbarCat = data[TOOLBAR_CAT_KEY];
        if (toolbarCat && CHARACTER_ORDER.includes(toolbarCat)) {
            try {
                await toolbarChrome()?.runtime?.sendMessage({ type: 'set-toolbar-cat', cat: toolbarCat });
            }
            catch (error) {
                console.warn('Toolbar icon preference could not be restored.', error);
            }
        }
        location.reload();
    }
    catch (error) {
        console.warn('Game data could not be imported.', error);
        fail('Import failed. Your previous save was restored.');
    }
}
function initProgressionUi() {
    // Each toolbar click opens a new tab. Read the latest save even if multiple
    // storage events were queued while this tab was in the background.
    window.addEventListener('storage', event => {
        if (event.storageArea !== localStorage)
            return;
        if ((event.key === PROGRESS_KEY || event.key === null) && !hasTestPurchases) {
            progress = loadProgress();
            classifyRunLoadout();
            refreshProgressUi();
        }
        if (event.key === ACHIEVEMENT_KEY || event.key === null) {
            achievements = loadAchievements();
            if (!document.getElementById('achievements-overlay')?.hidden)
                renderAchievements();
        }
    });
    initToolbarIconOptions();
    const renderSelect = document.querySelector('#render-quality');
    if (renderSelect) {
        renderSelect.value = renderQuality;
        renderSelect.addEventListener('change', () => setRenderQuality(renderSelect.value === 'performance' ? 'performance' : 'auto'));
    }
    document.getElementById('powerup-bar')?.addEventListener('keydown', event => {
        if (event.code === 'Space' || event.code === 'Enter')
            event.stopPropagation();
    });
    document.getElementById('open-shop')?.addEventListener('click', () => openProgressDialog('shop-overlay'));
    document.getElementById('open-achievements')?.addEventListener('click', () => openProgressDialog('achievements-overlay'));
    document.getElementById('open-settings')?.addEventListener('click', () => openProgressDialog('settings-overlay'));
    document.getElementById('close-shop')?.addEventListener('click', closeProgressDialogs);
    document.getElementById('close-achievements')?.addEventListener('click', closeProgressDialogs);
    document.getElementById('close-settings')?.addEventListener('click', closeProgressDialogs);
    document.getElementById('export-save')?.addEventListener('click', exportGameData);
    const importFile = document.querySelector('#import-save-file');
    document.getElementById('import-save')?.addEventListener('click', () => importFile?.click());
    importFile?.addEventListener('change', () => {
        const file = importFile.files?.[0];
        if (file)
            void importGameData(file);
        importFile.value = '';
    });
    document.getElementById('reroll-route')?.addEventListener('click', () => activateInventorySlot(9));
    document.getElementById('dev-seed-fish')?.addEventListener('click', () => {
        if (!LOCAL_TEST_BUILD || !devMode)
            return;
        devFish += 100;
        if (state !== 'title')
            runDebugged = true;
        refreshProgressUi();
    });
    document.getElementById('dev-flight-button')?.addEventListener('click', () => {
        if (!LOCAL_TEST_BUILD || !devMode)
            return;
        devFlight = !devFlight;
        runDebugged = true;
        bounceHold = 0;
        pendingBounce = 0;
        if (devFlight && state === 'falling')
            state = 'playing';
        closeProgressDialogs();
    });
    document.addEventListener('keydown', event => {
        const dialog = ['shop-overlay', 'settings-overlay', 'achievements-overlay']
            .map(id => document.getElementById(id)).find(overlay => overlay && !overlay.hidden);
        const hotkey = /^Digit([0-9])$/.exec(event.code);
        const target = event.target;
        if (event.code === 'KeyN' && !event.repeat && !event.ctrlKey && !event.altKey && !event.metaKey
            && !target?.closest('input, textarea, select, [contenteditable="true"]')) {
            event.preventDefault();
            event.stopImmediatePropagation();
            if (dialog?.id === 'settings-overlay')
                closeProgressDialogs();
            else {
                if (scoreboardOpen)
                    closeScoreboard();
                openProgressDialog('settings-overlay');
            }
            return;
        }
        if (hotkey && (state !== 'title' || hotkey[1] === '0') && !dialog && !scoreboardOpen
            && !event.repeat && !event.ctrlKey && !event.altKey && !event.metaKey
            && !target?.closest('input, textarea, select, [contenteditable="true"]')) {
            event.preventDefault();
            event.stopImmediatePropagation();
            activateInventorySlot(Number(hotkey[1]));
            return;
        }
        if (!dialog)
            return;
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopImmediatePropagation();
            closeProgressDialogs();
        }
        if (event.key === 'Tab') {
            const controls = Array.from(dialog.querySelectorAll('button:not(:disabled)'));
            if (!controls.length)
                return;
            const first = controls[0], last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            }
            else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    }, true);
    refreshProgressUi();
}
// Part of the single main.js extension bundle.
let audioStarted = false;
let audioCtx = null;
let masterGain = null;
let musicGain = null;
let effectsGain = null;
let brushBuffer = null;
let musicNext = 0;
let musicBar = 0;
let musicChapterBand = -1;
let musicLift = 0;
let musicDescending = false;
let muted = localStorage.getItem('zima-skybells-muted') === '1';
function savedAudioLevel(key) {
    const stored = localStorage.getItem(key);
    if (stored === null)
        return 1;
    const value = Number(stored);
    return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 1;
}
let musicLevel = savedAudioLevel('zima-skybells-music-level');
let effectsLevel = savedAudioLevel('zima-skybells-effects-level');
function setMusicLevel(level) {
    musicLevel = Math.max(0, Math.min(1, level));
    localStorage.setItem('zima-skybells-music-level', String(musicLevel));
    if (musicGain && audioCtx)
        musicGain.gain.setTargetAtTime(0.87 * musicLevel, audioCtx.currentTime, 0.025);
}
function setEffectsLevel(level) {
    effectsLevel = Math.max(0, Math.min(1, level));
    localStorage.setItem('zima-skybells-effects-level', String(effectsLevel));
    if (effectsGain && audioCtx)
        effectsGain.gain.setTargetAtTime(0.94 * effectsLevel, audioCtx.currentTime, 0.025);
}
function resumeAudioContext() {
    if (audioCtx?.state === 'suspended')
        void audioCtx.resume();
}
function resumeMusicClock() {
    if (!audioCtx || !musicGain || !masterGain)
        return;
    const now = audioCtx.currentTime;
    const outgoing = musicGain;
    const incoming = audioCtx.createGain();
    incoming.gain.setValueAtTime(0.0001, now);
    incoming.gain.setTargetAtTime(0.87 * musicLevel, now, 0.035);
    incoming.connect(masterGain);
    musicGain = incoming;
    outgoing.gain.cancelScheduledValues(now);
    outgoing.gain.setTargetAtTime(0.0001, now, 0.025);
    window.setTimeout(() => outgoing.disconnect(), 3000);
    musicNext = now + 0.08;
}
function resetMusicForTheme() {
    if (!audioCtx)
        return;
    resumeMusicClock();
    musicBar = 0;
    musicChapterBand = -1;
}
function syncMasterAudio(isPaused) {
    if (audioCtx && masterGain) {
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.setTargetAtTime(muted || isPaused ? 0 : 1, audioCtx.currentTime, 0.025);
    }
}
function toggleMute(isPaused) {
    muted = !muted;
    localStorage.setItem('zima-skybells-muted', muted ? '1' : '0');
    syncMasterAudio(isPaused);
    if (!muted)
        resumeMusicClock();
}
function ensureAudio() {
    if (audioStarted)
        return;
    audioStarted = true;
    audioCtx = new AudioContext();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = muted ? 0 : 1;
    masterGain.connect(audioCtx.destination);
    musicGain = audioCtx.createGain();
    musicGain.gain.value = 0.87 * musicLevel;
    musicGain.connect(masterGain);
    effectsGain = audioCtx.createGain();
    effectsGain.gain.value = 0.94 * effectsLevel;
    effectsGain.connect(masterGain);
    brushBuffer = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * 0.36), audioCtx.sampleRate);
    const samples = brushBuffer.getChannelData(0);
    let noiseSeed = 0x62a5d;
    let softened = 0;
    for (let i = 0; i < samples.length; i++) {
        noiseSeed = (Math.imul(noiseSeed, 1664525) + 1013904223) >>> 0;
        softened += ((noiseSeed / 2147483648 - 1) - softened) * 0.16;
        const taper = Math.sin(Math.PI * i / (samples.length - 1)) ** 2;
        samples[i] = softened * taper;
    }
    musicNext = audioCtx.currentTime + 0.18;
    musicBar = 0;
    musicChapterBand = -1;
}
function ping(freq, attack, duration, type) {
    if (!audioCtx || muted)
        return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain).connect(effectsGain);
    osc.start(now);
    osc.stop(now + duration + 0.03);
}
function midiToHz(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
}
function schedulePiano(note, when, duration, level = 0.026) {
    if (!audioCtx || muted)
        return;
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(midiToHz(note), when);
    osc2.frequency.setValueAtTime(midiToHz(note) * 2.001, when);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2900, when);
    filter.Q.value = 0.45;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(level, when + 0.012);
    gain.gain.exponentialRampToValueAtTime(level * 0.38, when + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain).connect(musicGain);
    osc1.start(when);
    osc2.start(when);
    osc1.stop(when + duration + 0.04);
    osc2.stop(when + duration + 0.04);
}
function scheduleCello(note, when, duration, level = 0.018) {
    if (!audioCtx || muted)
        return;
    const osc = audioCtx.createOscillator();
    const sub = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    osc.type = 'sawtooth';
    sub.type = 'sine';
    osc.frequency.setValueAtTime(midiToHz(note), when);
    sub.frequency.setValueAtTime(midiToHz(note - 12), when);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(720, when);
    filter.Q.value = 0.7;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(level, when + 0.18);
    gain.gain.setValueAtTime(level * 0.9, when + Math.max(0.22, duration - 0.22));
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    osc.connect(filter);
    sub.connect(filter);
    filter.connect(gain).connect(musicGain);
    osc.start(when);
    sub.start(when);
    osc.stop(when + duration + 0.04);
    sub.stop(when + duration + 0.04);
}
function scheduleChime(note, when, duration, level = 0.015) {
    if (!audioCtx || muted)
        return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToHz(note), when);
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(level, when + 0.01);
    gain.gain.exponentialRampToValueAtTime(level * 0.28, when + duration * 0.42);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    osc.connect(gain).connect(musicGain);
    osc.start(when);
    osc.stop(when + duration + 0.03);
}
function scheduleWarmPad(note, when, duration, level = 0.006) {
    if (!audioCtx || muted)
        return;
    const voice = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    voice.type = 'triangle';
    overtone.type = 'sine';
    voice.frequency.setValueAtTime(midiToHz(note), when);
    overtone.frequency.setValueAtTime(midiToHz(note + 12) * 1.002, when);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1050, when);
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(level, when + 0.25);
    gain.gain.setValueAtTime(level * 0.75, when + duration * 0.72);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    voice.connect(filter);
    overtone.connect(filter);
    filter.connect(gain).connect(musicGain);
    voice.start(when);
    overtone.start(when);
    voice.stop(when + duration + 0.03);
    overtone.stop(when + duration + 0.03);
}
function schedulePixelPluck(note, when, duration = 0.20, level = 0.006) {
    if (!audioCtx || muted)
        return;
    const voice = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    voice.type = 'square';
    voice.frequency.setValueAtTime(midiToHz(note), when);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1350, when);
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(level, when + 0.022);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    voice.connect(filter).connect(gain).connect(musicGain);
    voice.start(when);
    voice.stop(when + duration + 0.03);
}
function scheduleBrush(when, level = 0.0025) {
    if (!audioCtx || !brushBuffer || muted)
        return;
    const source = audioCtx.createBufferSource();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    source.buffer = brushBuffer;
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(850, when);
    filter.Q.value = 0.45;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(level * 0.55, when + 0.09);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.34);
    source.connect(filter).connect(gain).connect(musicGain);
    source.start(when);
    source.stop(when + 0.35);
}
function scheduleMallet(note, when, duration = 0.50, level = 0.010) {
    if (!audioCtx || muted)
        return;
    const fundamental = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    fundamental.type = 'triangle';
    overtone.type = 'sine';
    fundamental.frequency.setValueAtTime(midiToHz(note), when);
    overtone.frequency.setValueAtTime(midiToHz(note) * 3.01, when);
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(level, when + 0.012);
    gain.gain.exponentialRampToValueAtTime(level * 0.30, when + duration * 0.32);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    fundamental.connect(gain);
    overtone.connect(gain);
    gain.connect(musicGain);
    fundamental.start(when);
    overtone.start(when);
    fundamental.stop(when + duration + 0.03);
    overtone.stop(when + duration + 0.03);
}
function scheduleChapterOrnaments(bar, when, length, chapter, theme) {
    const phrase = Math.floor(bar / 8);
    const base = theme === 'winter' ? 62 : theme === 'spring' ? 67 : theme === 'summer' ? 69 : 64;
    const chapterNote = [0, 2, 5][chapter];
    const pulse = !musicDescending && phrase >= 1 && phrase < 3;
    if (pulse && bar % 2 === 0)
        scheduleBrush(when + length * 0.52, 0.0018 + musicLift * 0.0010);
    if (pulse && phrase === 2 && bar % 4 === 1)
        scheduleBrush(when + length * 0.76, 0.0015);
    if (!musicDescending && phrase === 1 && bar % 4 === 1)
        schedulePixelPluck(base + chapterNote + 12, when + length * 0.72, 0.16, 0.0036);
    if (phrase === 2 && bar % 4 === 2)
        scheduleMallet(base + chapterNote + 12, when + length * 0.62, 0.42, 0.007);
    if (phrase === 3 && bar % 4 === 0) {
        scheduleMallet(base + chapterNote + 12, when + length * 0.25, 0.48, 0.006);
        if (!musicDescending)
            schedulePixelPluck(base + chapterNote + 19, when + length * 0.80, 0.16, 0.0032);
    }
}
function scheduleWinterBar(bar, when) {
    const eighth = 0.34;
    const barLen = eighth * 6;
    const progression = [
        { root: 50, chord: [50, 53, 57, 62], melody: [69, 67] },
        { root: 46, chord: [46, 50, 53, 58], melody: [65, 62] },
        { root: 41, chord: [41, 45, 48, 53], melody: [64, 65] },
        { root: 48, chord: [48, 52, 55, 60], melody: [67, 64] },
        { root: 43, chord: [43, 46, 50, 55], melody: [62, 65] },
        { root: 50, chord: [50, 53, 57, 62], melody: [69, 72] },
        { root: 45, chord: [45, 49, 52, 57], melody: [73, 69] },
        { root: 50, chord: [50, 53, 57, 62], melody: [69, 65] },
    ];
    const p = progression[(bar + Math.floor(bar / 8) * 2) % progression.length];
    const arp = [0, 1, 2, 3, 2, 1];
    const phrase = Math.floor(bar / 8);
    for (let i = 0; i < 6; i++)
        if ((phrase === 1 || phrase === 2 ? i !== 2 && i !== 5 : i % 2 === 0))
            schedulePiano(p.chord[arp[i]] + 12, when + i * eighth, eighth * 1.6, i === 0 ? 0.025 : 0.017);
    if (bar % 4 !== 3)
        scheduleMallet(p.melody[0] + 12, when + eighth * 1.5, 0.65, 0.010);
    if (bar % 4 === 1 || bar % 4 === 2)
        scheduleMallet(p.melody[1] + 12, when + eighth * 4.1, 0.55, 0.008);
    scheduleCello(p.root, when, barLen * 0.96, phrase === 3 || musicDescending ? 0.010 : 0.014);
    if (phrase === 1 && bar % 2 === 0)
        scheduleCello(p.root + 7, when + eighth * 3, eighth * 2.8, 0.006);
    scheduleWarmPad(p.chord[2], when, barLen * 0.96, 0.006 + musicLift * 0.002);
    scheduleWarmPad(p.chord[1], when + 0.12, barLen * 0.82, 0.0028);
    if (phrase === 2 && bar % 2 === 1)
        schedulePixelPluck(p.chord[3] + 12, when + eighth * 5, 0.18, 0.004);
    return barLen;
}
function scheduleSpringBar(bar, when) {
    const eighth = 0.32;
    const barLen = eighth * 6;
    const progression = [
        { root: 48, chord: [48, 52, 55, 60], melody: [72, 76, 74] },
        { root: 55, chord: [55, 59, 62, 67], melody: [74, 79, 76] },
        { root: 57, chord: [57, 60, 64, 69], melody: [76, 81, 79] },
        { root: 53, chord: [53, 57, 60, 65], melody: [74, 76, 72] },
    ];
    const p = progression[(bar + Math.floor(bar / 8)) % progression.length];
    const arp = [0, 1, 2, 3, 2, 1];
    const phrase = Math.floor(bar / 8);
    for (let i = 0; i < 6; i++)
        if (phrase === 1 || phrase === 2 ? i !== 2 && i !== 5 : i % 2 === 0)
            schedulePiano(p.chord[arp[i]] + 12, when + i * eighth, eighth * 1.25, 0.016);
    if (bar % 4 !== 3)
        scheduleChime(p.melody[0], when + 0.16, 0.42, 0.012);
    if (bar % 4 === 1 || bar % 4 === 2)
        scheduleMallet(p.melody[1], when + eighth * 2.2, 0.48, 0.009);
    if (bar % 4 === 2)
        scheduleChime(p.melody[2], when + eighth * 4.1, 0.40, 0.009);
    scheduleCello(p.root, when, barLen * 0.95, 0.009);
    scheduleWarmPad(p.chord[2], when, barLen * 0.94, 0.005 + musicLift * 0.002);
    scheduleWarmPad(p.chord[1], when + 0.12, barLen * 0.80, 0.0026);
    if (phrase === 1 && bar % 2 === 1)
        schedulePixelPluck(p.chord[3] + 12, when + eighth * 4.5, 0.16, 0.004);
    return barLen;
}
function scheduleSummerBar(bar, when) {
    const eighth = 0.31;
    const barLen = eighth * 6;
    const progression = [
        { root: 53, chord: [53, 57, 60, 65], melody: [72, 76] },
        { root: 48, chord: [48, 52, 55, 60], melody: [71, 74] },
        { root: 55, chord: [55, 59, 62, 67], melody: [74, 79] },
        { root: 57, chord: [57, 60, 64, 69], melody: [76, 81] },
    ];
    const p = progression[(bar + Math.floor(bar / 8) * 2) % progression.length];
    const arp = [0, 2, 1, 3, 2, 1];
    const phrase = Math.floor(bar / 8);
    for (let i = 0; i < 6; i++)
        if (phrase === 1 || phrase === 2 ? i !== 1 && i !== 4 : i % 2 === 0)
            schedulePiano(p.chord[arp[i]] + 12, when + i * eighth, eighth * 1.2, i === 0 ? 0.023 : 0.016);
    if (bar % 4 !== 3)
        scheduleMallet(p.melody[0], when + eighth * 1.5, 0.50, 0.010);
    if (bar % 4 === 1 || bar % 4 === 2)
        scheduleChime(p.melody[1], when + eighth * 4.2, 0.52, 0.010);
    scheduleCello(p.root, when, barLen * 0.92, 0.010);
    if (phrase === 1 && bar % 2 === 0)
        scheduleCello(p.root + 7, when + eighth * 3, barLen * 0.42, 0.005);
    scheduleWarmPad(p.chord[2], when, barLen * 0.90, 0.005 + musicLift * 0.002);
    scheduleWarmPad(p.chord[1], when + 0.12, barLen * 0.78, 0.0025);
    if (phrase === 2 && bar % 2 === 0)
        schedulePixelPluck(p.chord[3] + 12, when + eighth * 5, 0.18, 0.005);
    return barLen;
}
function scheduleAutumnBar(bar, when) {
    const eighth = 0.35;
    const barLen = eighth * 6;
    const progression = [
        { root: 50, chord: [50, 53, 57, 62], melody: [69, 65] },
        { root: 46, chord: [46, 50, 53, 58], melody: [65, 62] },
        { root: 41, chord: [41, 45, 48, 53], melody: [60, 64] },
        { root: 48, chord: [48, 52, 55, 60], melody: [67, 64] },
    ];
    const p = progression[(bar + Math.floor(bar / 8)) % progression.length];
    const arp = [0, 1, 2, 1, 3, 2];
    const phrase = Math.floor(bar / 8);
    for (let i = 0; i < 6; i++)
        if (phrase === 1 || phrase === 2 ? i !== 2 && i !== 5 : i % 2 === 0)
            schedulePiano(p.chord[arp[i]] + 12, when + i * eighth, eighth * 1.55, i === 0 ? 0.020 : 0.015);
    if (bar % 4 !== 3)
        scheduleMallet(p.melody[0] + 12, when + eighth * 2.2, 0.62, 0.009);
    if (bar % 4 === 1 || bar % 4 === 2)
        schedulePiano(p.melody[1] + 12, when + eighth * 4.6, 0.54, 0.009);
    scheduleCello(p.root, when, barLen * 0.98, phrase === 3 || musicDescending ? 0.009 : 0.013);
    scheduleWarmPad(p.chord[2], when, barLen * 0.96, 0.006 + musicLift * 0.001);
    scheduleWarmPad(p.chord[1], when + 0.12, barLen * 0.82, 0.0027);
    if (phrase === 1 && bar % 2 === 1)
        schedulePixelPluck(p.chord[1] + 12, when + eighth * 2.5, 0.19, 0.004);
    return barLen;
}
function scheduleStarlightEveBar(bar, when) {
    const beat = 0.29;
    const length = beat * 7;
    const progression = [
        { root: 49, chord: [49, 52, 56, 59, 63], melody: [75, 80, 78] },
        { root: 45, chord: [45, 49, 52, 56, 59], melody: [73, 76, 80] },
        { root: 52, chord: [52, 56, 59, 63, 66], melody: [78, 83, 80] },
        { root: 47, chord: [47, 51, 54, 58, 61], melody: [75, 78, 73] },
    ];
    const p = progression[(bar + Math.floor(bar / 8)) % progression.length];
    const arpeggio = [0, 2, 4, 1, 3, 4, 2];
    for (let i = 0; i < arpeggio.length; i++) {
        if (i === 3 && bar % 8 < 2)
            continue;
        schedulePiano(p.chord[arpeggio[i]] + 12, when + i * beat, beat * 1.35, i === 0 ? 0.017 : 0.011);
    }
    scheduleWarmPad(p.chord[2], when, length * 0.96, 0.0048 + musicLift * 0.002);
    scheduleCello(p.root, when, length * 0.92, musicDescending ? 0.007 : 0.010);
    if (bar % 2 === 0)
        scheduleChime(p.melody[0], when + beat * 2.5, 0.55, 0.009);
    if (bar % 4 === 3)
        scheduleChime(p.melody[1], when + beat * 5.5, 0.43, 0.007);
    if (musicLift > 0.35 && bar % 4 === 1)
        schedulePixelPluck(p.melody[2] + 12, when + beat * 4.2, 0.18, 0.0035);
    return length;
}
function scheduleGreatEggHuntBar(bar, when) {
    const beat = 0.30;
    const length = beat * 5;
    const progression = [
        { root: 54, chord: [54, 58, 61, 66], melody: [78, 85, 82] },
        { root: 61, chord: [61, 65, 68, 73], melody: [80, 82, 77] },
        { root: 56, chord: [56, 60, 63, 68], melody: [75, 82, 80] },
        { root: 59, chord: [59, 63, 66, 71], melody: [78, 75, 83] },
    ];
    const p = progression[(bar + Math.floor(bar / 8) * 3) % progression.length];
    scheduleCello(p.root - 12, when, length * 0.88, 0.007);
    scheduleWarmPad(p.chord[1], when, length * 0.90, 0.0036 + musicLift * 0.001);
    schedulePixelPluck(p.chord[0] + 24, when, 0.20, 0.0045);
    scheduleMallet(p.melody[0], when + beat * 0.72, 0.38, 0.010);
    schedulePiano(p.chord[2] + 12, when + beat * 2, beat * 1.2, 0.014);
    if (bar % 4 !== 3)
        scheduleMallet(p.melody[1], when + beat * 3.28, 0.34, 0.008);
    if (bar % 2 === 1)
        schedulePixelPluck(p.melody[2] + 12, when + beat * 4.12, 0.17, 0.004);
    if (musicLift > 0.45 && bar % 4 === 2)
        scheduleChime(p.melody[1] + 12, when + beat * 1.3, 0.28, 0.004);
    return length;
}
function scheduleFireworksFairBar(bar, when) {
    const beat = 0.27;
    const length = beat * 8;
    const progression = [
        { root: 55, chord: [55, 59, 62, 67], melody: [79, 86, 83] },
        { root: 50, chord: [50, 54, 57, 62], melody: [78, 81, 86] },
        { root: 60, chord: [60, 64, 67, 72], melody: [84, 88, 83] },
        { root: 57, chord: [57, 61, 64, 69], melody: [81, 85, 79] },
    ];
    const p = progression[(bar + Math.floor(bar / 8)) % progression.length];
    scheduleCello(p.root - 12, when, length * 0.90, musicDescending ? 0.007 : 0.011);
    scheduleWarmPad(p.chord[2], when, length * 0.93, 0.004 + musicLift * 0.0018);
    schedulePiano(p.chord[0] + 12, when, beat * 2.1, 0.020);
    schedulePiano(p.chord[2] + 12, when + beat * 2.8, beat * 1.4, 0.013);
    schedulePiano(p.chord[3] + 12, when + beat * 5.8, beat * 1.4, 0.014);
    if (bar % 4 !== 3)
        scheduleMallet(p.melody[0], when + beat * 1.5, 0.48, 0.011);
    if (bar % 2 === 1)
        scheduleChime(p.melody[1], when + beat * 4.2, 0.46, 0.010);
    if (bar % 4 === 2)
        scheduleMallet(p.melody[2], when + beat * 6.6, 0.32, 0.007);
    if (!musicDescending && bar % 2 === 0)
        scheduleBrush(when + beat * 3.9, 0.0019);
    return length;
}
function scheduleMoonlitMasqueradeBar(bar, when) {
    const beat = 0.36;
    const length = beat * 6;
    const progression = [
        { root: 52, chord: [52, 55, 59, 64], melody: [79, 75, 83] },
        { root: 47, chord: [47, 50, 54, 59], melody: [78, 74, 81] },
        { root: 49, chord: [49, 52, 56, 61], melody: [80, 76, 83] },
        { root: 44, chord: [44, 47, 51, 56], melody: [75, 71, 78] },
    ];
    const p = progression[(bar + Math.floor(bar / 8) * 2) % progression.length];
    scheduleCello(p.root, when, length * 0.97, musicDescending ? 0.008 : 0.012);
    scheduleWarmPad(p.chord[1], when, length * 0.94, 0.005 + musicLift * 0.001);
    schedulePiano(p.chord[0] + 12, when, beat * 1.7, 0.017);
    schedulePiano(p.chord[2] + 12, when + beat * 2, beat * 1.4, 0.011);
    schedulePiano(p.chord[3] + 12, when + beat * 4, beat * 1.4, 0.011);
    if (bar % 4 !== 3)
        scheduleMallet(p.melody[0], when + beat * 0.95, 0.62, 0.008);
    if (bar % 4 === 1 || bar % 4 === 2)
        scheduleChime(p.melody[1], when + beat * 3.2, 0.48, 0.006);
    if (bar % 8 >= 4)
        schedulePixelPluck(p.melody[2], when + beat * 5.1, 0.21, 0.0035);
    return length;
}
function scheduleYarnTangleBar(bar, when) {
    // A lilting 5-beat music-box waltz, with a descending stitched melody.
    const beat = 0.28, length = beat * 5;
    const chords = [
        { bass: 48, notes: [60, 64, 67, 71], tune: [79, 76, 72] },
        { bass: 45, notes: [57, 60, 64, 69], tune: [76, 74, 69] },
        { bass: 50, notes: [62, 65, 69, 72], tune: [77, 74, 72] },
        { bass: 43, notes: [55, 59, 62, 67], tune: [74, 71, 67] },
    ];
    const chord = chords[Math.floor(bar / 2) % chords.length];
    scheduleCello(chord.bass, when, length * 0.91, 0.008);
    for (let step = 0; step < 5; step++)
        schedulePixelPluck(chord.notes[[0, 2, 1, 3, 2][step]] + 12, when + beat * step, 0.21, step === 0 ? 0.008 : 0.005);
    scheduleMallet(chord.tune[bar % 3], when + beat * 0.6, 0.44, 0.011);
    if (bar % 2)
        scheduleChime(chord.tune[(bar + 1) % 3] + 12, when + beat * 3.3, 0.36, 0.006);
    return length;
}
function scheduleTurtlebackBar(bar, when) {
    // Slow, grounded six-beat march opening into high bell answers.
    const beat = 0.38, length = beat * 6;
    const chords = [
        { bass: 43, notes: [55, 59, 62, 67], tune: [74, 79] },
        { bass: 47, notes: [59, 62, 66, 71], tune: [78, 81] },
        { bass: 52, notes: [64, 67, 71, 76], tune: [83, 79] },
        { bass: 45, notes: [57, 60, 64, 69], tune: [76, 81] },
    ];
    const chord = chords[bar % chords.length];
    scheduleCello(chord.bass - 12, when, length * 0.96, 0.016);
    scheduleWarmPad(chord.notes[1], when, length * 0.94, 0.005);
    schedulePiano(chord.notes[0] + 12, when + beat, beat * 1.8, 0.015);
    schedulePiano(chord.notes[2] + 12, when + beat * 3, beat * 1.7, 0.011);
    if (bar % 2 === 0)
        scheduleMallet(chord.tune[0], when + beat * 2.2, 0.55, 0.010);
    scheduleChime(chord.tune[1], when + beat * 4.7, 0.60, 0.007);
    return length;
}
function scheduleCatLockupBar(bar, when) {
    // A deliberate seven-beat escape motif with brass-like mallet calls.
    const beat = 0.29, length = beat * 7;
    const chords = [
        { bass: 50, notes: [62, 65, 69, 74], tune: [77, 81, 86] },
        { bass: 46, notes: [58, 62, 65, 70], tune: [74, 77, 82] },
        { bass: 53, notes: [65, 69, 72, 77], tune: [81, 84, 89] },
        { bass: 48, notes: [60, 64, 67, 72], tune: [79, 83, 86] },
    ];
    const chord = chords[Math.floor(bar / 2) % chords.length];
    scheduleCello(chord.bass - 12, when, length * 0.93, 0.014);
    schedulePiano(chord.notes[0], when + beat * 0.2, beat * 2, 0.019);
    scheduleMallet(chord.tune[0], when + beat * 1.1, 0.42, 0.011);
    scheduleMallet(chord.tune[1], when + beat * 3.1, 0.37, 0.009);
    if (bar % 2)
        scheduleChime(chord.tune[2], when + beat * 5.4, 0.45, 0.008);
    scheduleBrush(when + beat * 6.4, 0.002);
    return length;
}
function scheduleAquariumBar(bar, when) {
    // A floating eight-beat glass-harmonic phrase, with a low tide pulse.
    const beat = 0.34, length = beat * 8;
    const chords = [
        { bass: 45, notes: [57, 60, 64, 69, 72], tune: [76, 81, 84] },
        { bass: 52, notes: [64, 67, 71, 76, 79], tune: [79, 83, 88] },
        { bass: 48, notes: [60, 64, 67, 72, 76], tune: [72, 79, 84] },
        { bass: 50, notes: [62, 65, 69, 74, 77], tune: [77, 81, 86] },
    ];
    const chord = chords[bar % chords.length];
    scheduleWarmPad(chord.notes[0], when, length * 0.98, 0.007);
    scheduleCello(chord.bass - 12, when, length * 0.87, 0.007);
    for (let step = 0; step < 4; step++)
        scheduleChime(chord.notes[step + 1] + 12, when + beat * (step * 2 + 0.5), beat * 2.2, 0.006);
    if (bar % 2 === 0)
        scheduleMallet(chord.tune[1], when + beat * 3.2, 0.75, 0.006);
    return length;
}
const WORLD_MUSIC_SCORE = {
    winter: scheduleWinterBar, spring: scheduleSpringBar,
    summer: scheduleSummerBar, autumn: scheduleAutumnBar,
    'starlight-eve': scheduleStarlightEveBar, 'great-egg-hunt': scheduleGreatEggHuntBar,
    'fireworks-fair': scheduleFireworksFairBar, 'moonlit-masquerade': scheduleMoonlitMasqueradeBar,
    'great-yarn-tangle': scheduleYarnTangleBar, 'turtleback-world': scheduleTurtlebackBar,
    'cat-lockup-expedition': scheduleCatLockupBar, 'moonlit-aquarium': scheduleAquariumBar,
};
function updateMusic(context) {
    if (!audioCtx || audioCtx.state !== 'running' || muted)
        return;
    const now = audioCtx.currentTime;
    if (musicNext < now - 0.5)
        musicNext = now + 0.08;
    while (musicNext < now + 0.65) {
        musicLift += (Math.max(0, Math.min(1, context.altitude / 8200)) - musicLift) * 0.16;
        musicDescending = context.verticalVelocity < -220 && (context.state === 'falling'
            || (context.state === 'playing' && context.descentDistance > context.viewportHeight * 0.7));
        const len = WORLD_MUSIC_SCORE[context.theme](musicBar, musicNext);
        const chapter = context.chapter;
        if (WORLD_CATALOG[context.theme].chapterOrnaments)
            scheduleChapterOrnaments(musicBar, musicNext, len, chapter, context.theme);
        if (chapter !== musicChapterBand) {
            const chapterNote = {
                winter: 74, spring: 79, summer: 81, autumn: 76,
                'starlight-eve': 87, 'great-egg-hunt': 90, 'fireworks-fair': 88, 'moonlit-masquerade': 75,
                'great-yarn-tangle': 79, 'turtleback-world': 81, 'cat-lockup-expedition': 76, 'moonlit-aquarium': 74,
            };
            scheduleChime(chapterNote[context.theme] + chapter * 2, musicNext + len * 0.15, 0.34, 0.006);
            musicChapterBand = chapter;
        }
        musicNext += len;
        musicBar = (musicBar + 1) % 32;
    }
}
// Part of the single main.js extension bundle.
function drawCoverImage(img, x, y, w, h, alpha = 1, focusY = 0.5, target = ctx) {
    if (img instanceof HTMLImageElement && !img.complete)
        return;
    const sourceWidth = img instanceof HTMLImageElement ? img.naturalWidth : img.width;
    const sourceHeight = img instanceof HTMLImageElement ? img.naturalHeight : img.height;
    if (sourceWidth <= 0 || sourceHeight <= 0)
        return;
    const srcAspect = sourceWidth / sourceHeight;
    const dstAspect = w / h;
    let sx = 0, sy = 0, sw = sourceWidth, sh = sourceHeight;
    if (srcAspect > dstAspect) {
        sw = sourceHeight * dstAspect;
        sx = (sourceWidth - sw) / 2;
    }
    else {
        sh = sourceWidth / dstAspect;
        sy = Math.max(0, Math.min(sourceHeight - sh, sourceHeight * focusY - sh * focusY));
    }
    target.save();
    target.globalAlpha = alpha;
    target.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    target.restore();
}
function drawPaintedBackdrop() {
    const art = THEME_ART[selectedTheme]?.bg;
    const top = height * 0.06;
    const h = Math.max(340, height * 0.64);
    if (art)
        drawCoverImage(art, 0, top, width, h, baseSeason(selectedTheme) === 'winter' ? 0.72 : 0.78);
    const wash = ctx.createLinearGradient(0, top, 0, top + h);
    wash.addColorStop(0, baseSeason(selectedTheme) === 'winter' ? 'rgba(4,15,29,.22)' : 'rgba(255,255,255,.04)');
    wash.addColorStop(0.72, 'rgba(255,255,255,0)');
    wash.addColorStop(1, baseSeason(selectedTheme) === 'winter' ? 'rgba(9,29,43,.28)' : baseSeason(selectedTheme) === 'spring' ? 'rgba(82,136,123,.14)' : baseSeason(selectedTheme) === 'summer' ? 'rgba(102,128,57,.12)' : 'rgba(116,65,30,.16)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, top, width, h);
}
function drawPaintedGround(baseY) {
    if (cameraY > height * 0.95)
        return;
    const art = THEME_ART[selectedTheme]?.ground;
    const h = Math.min(285, Math.max(210, height * 0.31));
    const y = baseY - h + 34;
    if (art)
        drawCoverImage(art, 0, y, width, h, 0.92);
    const fade = ctx.createLinearGradient(0, y, 0, y + h);
    fade.addColorStop(0, 'rgba(255,255,255,0)');
    fade.addColorStop(0.82, 'rgba(255,255,255,0)');
    fade.addColorStop(1, baseSeason(selectedTheme) === 'winter' ? 'rgba(177,207,221,.30)' : baseSeason(selectedTheme) === 'spring' ? 'rgba(84,146,86,.22)' : baseSeason(selectedTheme) === 'summer' ? 'rgba(85,139,59,.20)' : 'rgba(129,78,34,.24)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, y, width, h);
}
function drawSceneLayer(layer, opacity = 1) {
    // Each band moves independently. The ground itself stays tied to world Y = 0.
    if (opacity <= 0)
        return;
    const y = height * layer.top + backdropCameraY * layer.depth;
    drawCoverImage(layer.image, 0, y, width, height * layer.height, opacity);
}
function drawNearSceneLayer(layer) {
    // Transparent edge art needs its complete silhouettes. Fit it without
    // cropping, then anchor the two sides to the viewport when space opens up.
    const sourceWidth = layer.image instanceof HTMLImageElement ? layer.image.naturalWidth : layer.image.width;
    const sourceHeight = layer.image instanceof HTMLImageElement ? layer.image.naturalHeight : layer.image.height;
    if (!sourceWidth || !sourceHeight)
        return;
    const layerHeight = height * layer.height;
    const scale = Math.min(layerHeight / sourceHeight, width / sourceWidth);
    const drawWidth = sourceWidth * scale;
    const drawHeight = sourceHeight * scale;
    const y = height * layer.top + backdropCameraY * layer.depth + layerHeight - drawHeight;
    if (drawWidth >= width - 1) {
        ctx.drawImage(layer.image, 0, y, drawWidth, drawHeight);
        return;
    }
    const halfSource = sourceWidth / 2;
    const halfDraw = drawWidth / 2;
    ctx.drawImage(layer.image, 0, 0, halfSource, sourceHeight, 0, y, halfDraw, drawHeight);
    ctx.drawImage(layer.image, halfSource, 0, sourceWidth - halfSource, sourceHeight, width - halfDraw, y, halfDraw, drawHeight);
}
function drawSceneBackdrop(art) {
    ctx.fillStyle = baseSeason(selectedTheme) === 'winter' ? '#081e40' : baseSeason(selectedTheme) === 'spring' ? '#849be0' : baseSeason(selectedTheme) === 'summer' ? '#3a94e9' : '#4a2c50';
    ctx.fillRect(0, 0, width, height);
    // The one painted sky travels below the camera as altitude increases.
    // A softened top edge leaves the atmosphere open without repeating clouds
    // or celestial objects at every height.
    // Stretch the single sky downward as the camera rises while keeping its top
    // in frame. Translating the whole image exposed a flat-colored top strip.
    const skyTravel = Math.max(0, backdropCameraY - 3000) * 0.025;
    const skyOpacity = 1 - chapterEase((backdropCameraY - 9000) / 11000);
    if (skyOpacity > 0)
        drawCoverImage(art.sky, 0, 0, width, height + skyTravel, skyOpacity);
}
function drawSceneGround(art) {
    const groundY = worldToScreenY(GROUND_Y);
    const layerHeight = Math.max(270, height * art.groundHeight);
    // Align the painted center walking surface with Zima's world-space feet.
    drawCoverImage(art.ground, 0, groundY - layerHeight * art.groundSurface, width, layerHeight, 1, art.groundSurface);
    if (!isNewWorld(selectedTheme) && (baseSeason(selectedTheme) === 'winter' || baseSeason(selectedTheme) === 'spring'))
        drawGroundCutouts(groundY, false);
}
function drawGroundCutouts(groundY, inFront) {
    const detail = baseSeason(selectedTheme) === 'winter' ? winterReeds : springFlowerBank;
    if (!detail.complete || !detail.naturalWidth || groundY < -120 || groundY > height + 130)
        return;
    const spots = inFront ? [0.07, 0.93] : [0.25, 0.75];
    const w = Math.min(132, Math.max(72, width * (inFront ? 0.105 : 0.075)));
    const h = w * detail.naturalHeight / detail.naturalWidth;
    for (let i = 0; i < spots.length; i++) {
        const x = width * spots[i];
        const sway = Math.sin(elapsed * 1.25 + i * 2.1) * 0.012;
        ctx.save();
        ctx.translate(x, groundY + (inFront ? 17 : 13));
        ctx.rotate(sway);
        if (i === 1)
            ctx.scale(-1, 1);
        ctx.globalAlpha = inFront ? 0.95 : 0.76;
        ctx.drawImage(detail, -w / 2, -h, w, h);
        ctx.restore();
    }
}
function groundFrontImage(art) {
    const layerHeight = Math.max(270, height * art.groundHeight);
    const key = `${selectedTheme}:${width}:${layerHeight}`;
    if (groundFrontCache?.key === key)
        return groundFrontCache.image;
    const image = document.createElement('canvas');
    image.width = width;
    image.height = Math.ceil(layerHeight);
    const paint = image.getContext('2d');
    drawCoverImage(art.ground, 0, 0, width, layerHeight, 1, art.groundSurface, paint);
    // Use registered pixels from the existing painting for a few nearby props.
    // Replaying the entire edge image would hide Zima, so each front shape has
    // a soft, bounded mask and the central play lane stays unobstructed.
    const mask = document.createElement('canvas');
    mask.width = width;
    mask.height = Math.ceil(layerHeight);
    const m = mask.getContext('2d');
    const surface = layerHeight * art.groundSurface;
    const props = {
        winter: [[0.12, -4, 0.05, 25], [0.88, -4, 0.05, 25]],
        spring: [[0.11, -6, 0.05, 30], [0.89, -6, 0.05, 30]],
        summer: [[0.13, -5, 0.085, 40], [0.87, -5, 0.085, 40]],
        autumn: [[0.09, -2, 0.075, 32], [0.91, -2, 0.075, 32]],
    };
    for (const [cx, cy, rx, ry] of props[baseSeason(selectedTheme)]) {
        m.save();
        m.translate(width * cx, surface + cy);
        m.scale(width * rx, ry);
        const softness = m.createRadialGradient(0, 0, 0, 0, 0, 1);
        softness.addColorStop(0, '#fff');
        softness.addColorStop(0.70, '#fff');
        softness.addColorStop(1, 'rgba(255,255,255,0)');
        m.fillStyle = softness;
        m.fillRect(-1, -1, 2, 2);
        m.restore();
    }
    // A few registered surface pixels overlap the paws instead of a drawn arc.
    const winter = baseSeason(selectedTheme) === 'winter';
    const lip = m.createLinearGradient(0, surface - (winter ? 20 : 13), 0, surface + (winter ? 15 : 10));
    lip.addColorStop(0, 'rgba(255,255,255,0)');
    lip.addColorStop(0.55, 'rgba(255,255,255,0.52)');
    lip.addColorStop(1, 'rgba(255,255,255,0)');
    m.fillStyle = lip;
    m.fillRect(0, surface - (winter ? 20 : 13), width, winter ? 35 : 23);
    paint.globalCompositeOperation = 'destination-in';
    paint.drawImage(mask, 0, 0);
    groundFrontCache = { key, image };
    return image;
}
function drawSceneFront(art) {
    const groundY = worldToScreenY(GROUND_Y);
    const layerHeight = Math.max(270, height * art.groundHeight);
    const top = groundY - layerHeight * art.groundSurface;
    if (top > height || top + layerHeight < 0)
        return;
    ctx.drawImage(groundFrontImage(art), 0, top);
    if (!isNewWorld(selectedTheme) && (baseSeason(selectedTheme) === 'winter' || baseSeason(selectedTheme) === 'spring'))
        drawGroundCutouts(groundY, true);
}
function drawSceneProp(art) {
    if (!art.prop)
        return;
    const isSummer = baseSeason(selectedTheme) === 'summer';
    const propHeight = height * (isSummer ? 0.25 : 0.20);
    const propWidth = propHeight * art.prop.naturalWidth / art.prop.naturalHeight;
    const x = width * (isSummer ? 0.33 : 0.73);
    const baseY = worldToScreenY(GROUND_Y);
    // Landmarks share the ground's world anchor and fade as their bases leave view.
    const visibleBase = Math.max(0, Math.min(1, (height + 40 - baseY) / (propHeight * 0.45)));
    if (visibleBase <= 0)
        return;
    ctx.save();
    ctx.globalAlpha = 0.94 * visibleBase;
    ctx.drawImage(art.prop, x - propWidth / 2, baseY - propHeight, propWidth, propHeight);
    ctx.restore();
}
// Part of the single main.js extension bundle.
function bellWorldY(bell) {
    return bell.y - fieldDrop;
}
function firstBellAtOrAbove(worldY) {
    const target = worldY + fieldDrop;
    let low = 0, high = bells.length;
    while (low < high) {
        const middle = (low + high) >>> 1;
        if (bells[middle].y < target)
            low = middle + 1;
        else
            high = middle;
    }
    return low;
}
function mothWorldY(moth) {
    return moth.flightWorldY ?? moth.y - fieldDrop;
}
function bellTop(bell) {
    return bellWorldY(bell) + bell.h * 0.58;
}
function jumpVelocityFor(fromY, fromX, target) {
    const dy = Math.max(80, bellTop(target) - fromY);
    const dx = Math.abs(target.x - fromX);
    const desiredPeak = dy + 105 + Math.min(135, dx * 0.13);
    return Math.max(1100, Math.min(1480, Math.sqrt(2 * -PHYS.gravity * desiredPeak)));
}
function flightTimeToHeight(v0, dy) {
    const g = -PHYS.gravity;
    const disc = Math.max(0, v0 * v0 - 2 * g * dy);
    return (v0 + Math.sqrt(disc)) / g;
}
function targetWidthFor(ordinal) {
    let base = 84 + 10 * (1 - Math.cos((ordinal - 600) * 0.13));
    if (ordinal <= 100)
        base = 112 - (ordinal - 1) * (10 / 99);
    else if (ordinal <= 200)
        base = 102 - (ordinal - 100) * 0.06;
    else if (ordinal <= 600)
        base = 96 - (ordinal - 200) * 0.03;
    const viewportGain = 1 + Math.min(0.18, Math.max(0, (height - 768) / 672) * 0.18);
    const progress = Math.min(1, Math.max(0, (ordinal - 1) / 100));
    return base * (1 + (viewportGain - 1) * progress);
}
function generateInitialPath(startOrdinal = 1, startY = 205) {
    let y = startY;
    let x = width * 0.52;
    let prevTop = startY - 205;
    for (let i = 0; i < 10; i++) {
        const ordinal = startOrdinal + i;
        const gap = rand(235, 300 + i * 4);
        const w = targetWidthFor(ordinal);
        const nextY = y;
        const temp = makeBell(x, nextY, w, ordinal);
        const v0 = jumpVelocityFor(prevTop, x, temp);
        const t = flightTimeToHeight(v0, Math.max(1, bellTop(temp) - prevTop));
        const maxDx = Math.min(width * 0.42, PHYS.maxSpeed * t * 0.72);
        if (i === 0) {
            const atCamp = state === 'expeditionCheckpoint' && expeditionCheckpointY > 0;
            x = (atCamp ? expeditionFootholdX : width * 0.5) + rand(-24, 24);
        }
        else {
            const direction = rand() > 0.5 ? 1 : -1;
            x += direction * rand(maxDx * 0.24, maxDx * (i === 1 ? 0.45 : 0.82));
        }
        x = Math.max(w * 0.75 + 22, Math.min(width - w * 0.75 - 22, x));
        const bell = makeBell(x, nextY, w, ordinal);
        bells.push(bell);
        prevTop = bellTop(bell);
        y += gap;
    }
}
function makeBell(x, y, w, ordinal) {
    const roll = rand();
    const kind = ordinal < 8 ? 'bronze' : roll < 0.08 ? 'crystal' : roll < 0.30 ? 'silver' : 'bronze';
    const boost = kind === 'crystal' ? 210 : kind === 'silver' ? 105 : 0;
    return {
        id: ordinal,
        x,
        y,
        w,
        h: Math.max(24, w * 0.58),
        touched: false,
        scored: false,
        lastHit: -999,
        phase: rand(0, TAU),
        value: tierPoints(kind),
        kind,
        boost,
    };
}
function extendPath() {
    if (!bells.length)
        return;
    let lastBell = bells[bells.length - 1];
    while (bellWorldY(lastBell) < cameraY + height * 2.45) {
        const ordinal = lastBell.id + 1;
        const altitude = lastBell.y;
        const gap = rand(260, 355 + Math.min(70, altitude / 1050));
        const w = targetWidthFor(ordinal);
        const y = lastBell.y + gap;
        const probe = makeBell(lastBell.x, y, w, ordinal);
        const v0 = jumpVelocityFor(bellTop(lastBell), lastBell.x, probe);
        const t = flightTimeToHeight(v0, Math.max(1, bellTop(probe) - bellTop(lastBell)));
        const reachableDx = Math.min(width * 0.46, PHYS.maxSpeed * t * 0.76);
        let dx = rand(reachableDx * 0.30, reachableDx * 0.88) * (rand() > 0.5 ? 1 : -1);
        let x = lastBell.x + dx;
        if (x < w * 0.75 + 22 || x > width - w * 0.75 - 22) {
            dx *= -1;
            x = lastBell.x + dx;
        }
        x = Math.max(w * 0.75 + 22, Math.min(width - w * 0.75 - 22, x));
        const next = makeBell(x, y, w, ordinal);
        bells.push(next);
        maybePlaceCrate(lastBell, next);
        if (ordinal >= nextBonusBell) {
            maybeSpawnMoth(lastBell.y + gap * rand(0.38, 0.68), ordinal);
            nextBonusBell += Math.floor(rand(ordinal < 120 ? 20 : 18, ordinal < 120 ? 27 : 24));
        }
        lastBell = next;
    }
    // Descended objects far below the ground cannot be seen or reused in Zen.
    let expired = 0;
    while (expired < bells.length - 1 && bellWorldY(bells[expired]) <= GROUND_Y - 180)
        expired++;
    if (expired)
        bells.splice(0, expired);
    const cutoff = cameraY - 300;
    moths = moths.filter(m => m.alive && mothWorldY(m) > cutoff - 160);
}
function maybeSpawnMoth(y, ordinal) {
    const dir = rand() > 0.5 ? 1 : -1;
    const pace = Math.min(1, Math.max(0, (ordinal - 18) / 150));
    // Give the painted body a readable crossing at every viewport width.
    const crossingTime = 3.2 - 0.5 * pace;
    const speed = (width + 160) / crossingTime * rand(0.92, 1.02);
    const entryDistance = speed * 0.25 + 70;
    const roll = rand();
    const kind = roll < 0.08 ? 'crystal' : roll < 0.30 ? 'silver' : 'bronze';
    moths.push({
        x: dir > 0 ? -entryDistance : width + entryDistance,
        prevX: dir > 0 ? -entryDistance : width + entryDistance,
        y,
        vx: speed * dir,
        phase: rand(0, TAU),
        alive: true,
        warned: false,
        kind,
    });
}
function descentSpeedLimit(y) {
    // The ridge and village bands stay readable; only empty high sky accelerates.
    if (y <= 1400)
        return 650 + 350 * chapterEase(y / 1400);
    if (y <= 8000)
        return 1000;
    if (y <= 11000)
        return 1000 + 400 * chapterEase((y - 8000) / 3000);
    if (y <= 14000)
        return 1400 + 500 * chapterEase((y - 11000) / 3000);
    return Math.min(5200, 1900 + (y - 14000) * 0.10);
}
function keepFallingCatVisible() {
    // The camera may ease toward Zima, but it cannot leave him below the viewport.
    cameraY = Math.min(cameraY, Math.max(0, cat.y - height * 0.20));
}
function keepRisingCatVisible() {
    // A fast launch must not let the cat disappear under the top command panel.
    const lowestAllowedScreenY = Math.max(205, height * 0.34);
    cameraY = Math.max(cameraY, Math.max(0, cat.y - (height - 84 - lowestAllowedScreenY)));
}
function expeditionGoalName(stage = expeditionStage) {
    const names = {
        winter: ['Cross Aurora Heights', 'Cross Constellation Sea', 'Reach Winter Crown'],
        spring: ['Cross Blossom Heights', 'Cross Petal Constellations', 'Reach Spring Crown'],
        summer: ['Cross Sunlit Heights', 'Cross Sapphire Clouds', 'Reach Summer Crown'],
        autumn: ['Cross Ember Heights', 'Cross Copper Constellations', 'Reach Autumn Crown'],
        'starlight-eve': ['Cross Harbor Lights', 'Cross Astral Sea', 'Reach Starlight Crown'],
        'great-egg-hunt': ['Cross Garden Heights', 'Cross Cloud Blossoms', 'Reach Conservatory Crown'],
        'fireworks-fair': ['Cross Festival Pier', 'Cross Firework Sky', 'Reach Coastal Crown'],
        'moonlit-masquerade': ['Cross Oak Canopy', 'Cross Lantern Sky', 'Reach Moonlit Crown'],
        'great-yarn-tangle': ['Cross Skein Village', 'Cross Woven Heights', 'Reach Starry Loom'],
        'turtleback-world': ['Cross Mossy Riverbank', 'Cross Shell Hills', 'Reach Turtle Horizon'],
        'cat-lockup-expedition': ['Cross Quiet Corridors', 'Cross Open Watchtower', 'Reach Freedom Gate'],
        'moonlit-aquarium': ['Cross Sunken Ruins', 'Cross Coral Gallery', 'Reach Moonlit Rim'],
    };
    return names[selectedTheme][Math.min(2, stage)];
}
function advanceExpedition() {
    if (selectedMode !== 'expedition' || state !== 'playing')
        return;
    const goals = expeditionGoals();
    while (expeditionStage < goals.length && highestY >= goals[expeditionStage]) {
        expeditionStage++;
        if (expeditionStage < 3)
            incrementAchievement('camps');
        else
            incrementAchievement('summits');
        rewardExpeditionStage(expeditionStage);
        if (expeditionStage <= 2)
            expeditionCheckpointY = goals[expeditionStage - 1];
    }
    if (expeditionStage === 3)
        finishExpedition();
}
function campCameraY() {
    // Reserve the same minimum clearance above the item bar as at ground level.
    return Math.max(0, cat.y + 84 - Math.max(84, height * 0.08));
}
function settleExpeditionCheckpoint() {
    state = 'expeditionCheckpoint';
    message = '';
    messageTimer = 0;
    expeditionRetries++;
    cat.y = expeditionCheckpointY;
    cat.prevY = cat.y;
    cat.vx = 0;
    cat.vy = 0;
    expeditionFootholdY = expeditionCheckpointY;
    expeditionFootholdX = cat.x;
    cameraY = campCameraY();
    bounceHold = 0;
    pendingBounce = 0;
    contactAnimHold = 0;
    bounceChain = 0;
    multiplier = 1;
    fieldDrop = 0;
    const nextOrdinal = (bells.at(-1)?.id ?? bellCount) + 1;
    bells = [];
    moths = [];
    runCrates = [];
    nextBonusBell = nextOrdinal + 17;
    generateInitialPath(nextOrdinal, expeditionCheckpointY + 205);
    setAnimState('groundLand');
    ping(400, 0.03, 0.13, 'sine');
}
function finishExpedition() {
    if (state === 'expeditionComplete')
        return;
    state = 'expeditionComplete';
    expeditionEndingAt = elapsed;
    cat.y = expeditionGoals()[2];
    cat.prevY = cat.y;
    cat.vx = 0;
    cat.vy = 0;
    cameraY = campCameraY();
    bounceHold = 0;
    pendingBounce = 0;
    setAnimState('groundLand');
    addSeasonBurst(cat.x, cat.y, 2.3);
    ping(784, 0.02, 0.22, 'sine');
    setTimeout(() => ping(1046, 0.02, 0.28, 'sine'), 120);
    recordScore();
}
function settleZenGround() {
    state = 'zenGrounded';
    incrementAchievement('zen');
    cat.y = GROUND_Y;
    cat.prevY = GROUND_Y;
    cat.vy = 0;
    cameraY = 0;
    bounceHold = 0;
    pendingBounce = 0;
    contactAnimHold = 0;
    bounceChain = 0;
    setAnimState('groundLand');
    emitGroundStep();
    emitGroundStep();
    // After a long climb, the remaining path is far above the ground.
    // Start a reachable local path without resetting this Zen run's score.
    const nextOrdinal = (bells.at(-1)?.id ?? bellCount) + 1;
    bells = [];
    moths = [];
    runCrates = [];
    fieldDrop = 0;
    nextBonusBell = nextOrdinal + 17;
    generateInitialPath(nextOrdinal);
}
const FALL_WARNING = 'MISSED — FALLING HOME';
const ECHO_WARNING = 'ECHO CHARM · STEER NOW';
function clearFallWarning() {
    if (message === FALL_WARNING || message === ECHO_WARNING) {
        message = '';
        messageTimer = 0;
    }
}
function registerBellHit(bell, fromBelow) {
    clearFallWarning();
    const firstContact = runFirstBell;
    bell.touched = true;
    descentBlend = 0;
    bell.lastHit = elapsed;
    bellCount++;
    bounceChain++;
    incrementAchievement('bells');
    observeAchievement('chain', bounceChain);
    const chainBoost = Math.min(165, bounceChain * 7);
    const nextBell = bells.find(b => b.id > bell.id && !b.touched);
    const top = bellTop(bell);
    if (fromBelow) {
        const baseTap = 170 + chainBoost + bell.boost;
        const targetBounce = nextBell ? jumpVelocityFor(cat.y, cat.x, nextBell) : PHYS.bounce;
        const automaticBoost = Math.max(cat.vy + baseTap, targetBounce * 0.84 + bell.boost * 0.55, 1180 + bell.boost * 0.70);
        cat.vy = Math.min(1680, automaticBoost);
        if (firstContact && progress.enchantment === 'bellwake')
            cat.vy = Math.min(1680, cat.vy * 1.05);
        setAnimState('undersideContact');
        contactAnimHold = AIR_CONTACT_SECONDS;
    }
    else {
        cat.y = top;
        const targetBounce = nextBell ? jumpVelocityFor(top, bell.x, nextBell) : PHYS.bounce;
        pendingBounce = Math.min(1640, targetBounce + chainBoost + bell.boost);
        if (firstContact && progress.enchantment === 'bellwake')
            pendingBounce = Math.min(1640, pendingBounce * 1.05);
        cat.vy = 0;
        bounceHold = TOP_CONTACT_SECONDS;
        cat.landedFlash = bounceHold;
        setAnimState('land');
        contactAnimHold = TOP_CONTACT_SECONDS;
    }
    runFirstBell = false;
    if (firstContact && progress.enchantment === 'bellwake')
        addSeasonBurst(bell.x, top, 0.7);
    if (!bell.scored) {
        bell.scored = true;
        awardPoints(bell.value);
    }
    const sparkColor = bell.kind === 'crystal' ? '#a8f5ff' : bell.kind === 'silver' ? '#dbe9ff' : '#ffe491';
    addSparkBurst(bell.x, top, bell.kind === 'crystal' ? 18 : bell.kind === 'silver' ? 15 : 12, sparkColor);
    addSeasonBurst(bell.x, top, bell.kind === 'crystal' ? 1.5 : bell.kind === 'silver' ? 1.2 : 0.9);
    cameraShake = bell.kind === 'crystal' ? 0.15 : 0.10;
    const toneBase = bell.kind === 'crystal' ? 760 : bell.kind === 'silver' ? 680 : 610;
    ping(toneBase + Math.min(320, bell.id * 4), 0.02, 0.12, 'sine');
    setTimeout(() => ping(toneBase * 1.48, 0.015, 0.06, 'sine'), 26);
}
function sweptEllipseContact(x0, y0, x1, y1, centerX, centerY, radiusX, radiusY, angle = 0) {
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const local = (x, y) => ({
        x: ((x - centerX) * cos + (y - centerY) * sin) / radiusX,
        y: (-(x - centerX) * sin + (y - centerY) * cos) / radiusY,
    });
    const a = local(x0, y0), b = local(x1, y1);
    const dx = b.x - a.x, dy = b.y - a.y;
    const aa = dx * dx + dy * dy;
    const bb = 2 * (a.x * dx + a.y * dy);
    const cc = a.x * a.x + a.y * a.y - 1;
    let t = 0;
    if (cc > 0) {
        if (aa < 1e-8)
            return null;
        const discriminant = bb * bb - 4 * aa * cc;
        if (discriminant < 0)
            return null;
        t = (-bb - Math.sqrt(discriminant)) / (2 * aa);
        if (t < 0 || t > 1)
            return null;
    }
    const hitX = a.x + dx * t, hitY = a.y + dy * t;
    const nx = hitX * cos / radiusX - hitY * sin / radiusY;
    const ny = hitX * sin / radiusX + hitY * cos / radiusY;
    const length = Math.hypot(nx, ny);
    return length > 1e-8 ? { x: nx / length, y: ny / length } : { x: 0, y: 1 };
}
function checkBellContacts() {
    const bottom = Math.min(cat.prevY, cat.y) - 200;
    const top = Math.max(cat.prevY, cat.y) + 200;
    for (let index = firstBellAtOrAbove(bottom); index < bells.length; index++) {
        const bell = bells[index];
        if (bellWorldY(bell) > top)
            break;
        if (bell.touched) {
            if (selectedMode === 'zen' && elapsed - bell.lastHit > 1.15)
                bell.touched = false;
            else
                continue;
        }
        const frame = OBJECT_BOUNDS[selectedTheme][bell.kind === 'bronze' ? 0 : bell.kind === 'silver' ? 1 : 2];
        const scale = Math.min(bell.w * 1.05 / frame.w, bell.h * 1.65 / frame.h);
        const bob = Math.sin(elapsed * 1.55 + bell.phase) * 2.2;
        const angle = -Math.sin(elapsed * 1.95 + bell.phase) * 0.045;
        const normal = sweptEllipseContact(cat.prevX, cat.prevY + cat.h * 0.43, cat.x, cat.y + cat.h * 0.43, bell.x, bellWorldY(bell) - bob, frame.w * scale * 0.42 + cat.w * 0.28, frame.h * scale * 0.42 + cat.h * 0.34, angle);
        if (!normal)
            continue;
        const topLanding = cat.vy < 0 && normal.y > 0.4 && normal.y > Math.abs(normal.x) * 0.65;
        lastBellContactDirection = topLanding ? 'top' : Math.abs(normal.x) > 0.6 ? 'side' : 'underside';
        registerBellHit(bell, !topLanding);
        break;
    }
}
function beginLongFall() {
    if (state !== 'playing')
        return;
    state = 'falling';
    if (progress.enchantment === 'softfall' && !runSoftfallUsed) {
        runSoftfallUsed = true;
        runSoftfallTime = 1;
    }
    if (progress.utility === 'echo' && !runEchoUsed) {
        runEchoUsed = true;
        runEchoTime = 1.2;
        message = ECHO_WARNING;
        messageTimer = 1.2;
    }
    bounceHold = 0;
    pendingBounce = 0;
    bounceChain = 0;
    if (runEchoTime <= 0) {
        message = FALL_WARNING;
        messageTimer = 1.8;
    }
    setAnimState('fall');
    ping(260, 0.03, 0.18, 'sine');
}
function checkMoths() {
    const bodyY = cat.y + cat.h * 0.48;
    for (const moth of moths) {
        if (!moth.alive)
            continue;
        const my = mothWorldY(moth);
        if (sweptEllipseContact(cat.prevX - moth.prevX + moth.x, cat.prevY + cat.h * 0.48, cat.x, bodyY, moth.x, my, 88, 68)) {
            moth.alive = false;
            descentBlend = 0;
            mothCount++;
            incrementAchievement('airborne');
            clearFallWarning();
            rewardBirdCatch();
            awardPoints(tierPoints(moth.kind));
            multiplier = Math.min(20, multiplier + 1);
            bounceHold = 0;
            pendingBounce = 0;
            cat.y = Math.max(cat.y, my - cat.h * 0.38);
            const nextBell = bells.find(b => !b.touched && bellTop(b) > cat.y + 60);
            const targetBounce = nextBell ? jumpVelocityFor(cat.y, cat.x, nextBell) : 1380;
            cat.vy = Math.min(1710, Math.max(1510, targetBounce + 250, cat.vy + 620));
            setAnimState('boostContact');
            contactAnimHold = AIR_CONTACT_SECONDS;
            cameraShake = 0.18;
            addSparkBurst(moth.x, my, 22, themeMeta().accent);
            addSeasonBurst(moth.x, my, 1.8);
            ping(820, 0.025, 0.16, 'triangle');
            setTimeout(() => ping(1230, 0.025, 0.20, 'triangle'), 65);
        }
    }
}
function finishGame() {
    paused = false;
    state = 'gameover';
    catBedArmed = false;
    contactAnimHold = 0;
    setAnimState('groundLand');
    emitGroundStep();
    emitGroundStep();
    recordScore();
    ping(240, 0.045, 0.22, 'sine');
    setTimeout(() => ping(180, 0.04, 0.30, 'sine'), 90);
}
// Part of the single main.js extension bundle.
function drawSky() {
    const g = ctx.createLinearGradient(0, 0, 0, height);
    if (baseSeason(selectedTheme) === 'winter') {
        g.addColorStop(0, '#020912');
        g.addColorStop(0.46, '#09213a');
        g.addColorStop(1, '#17435a');
    }
    else if (baseSeason(selectedTheme) === 'spring') {
        g.addColorStop(0, '#8fc8ef');
        g.addColorStop(0.40, '#bae6f4');
        g.addColorStop(0.82, '#d8f5e5');
        g.addColorStop(1, '#ecf8df');
    }
    else if (baseSeason(selectedTheme) === 'summer') {
        g.addColorStop(0, '#3d9fe3');
        g.addColorStop(0.52, '#87d6ff');
        g.addColorStop(0.86, '#d8ef98');
        g.addColorStop(1, '#f7e39d');
    }
    else {
        g.addColorStop(0, '#6b3424');
        g.addColorStop(0.38, '#c46334');
        g.addColorStop(0.72, '#e8a052');
        g.addColorStop(1, '#f3d69a');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
    const vignette = ctx.createRadialGradient(width * 0.5, height * 0.35, 80, width * 0.5, height * 0.45, Math.max(width, height) * 0.72);
    vignette.addColorStop(0, 'rgba(255,255,255,0)');
    vignette.addColorStop(1, baseSeason(selectedTheme) === 'winter' ? 'rgba(0,10,20,.32)' : baseSeason(selectedTheme) === 'spring' ? 'rgba(8,35,30,.14)' : baseSeason(selectedTheme) === 'summer' ? 'rgba(28,46,12,.16)' : 'rgba(25,8,2,.18)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
}
function drawStars() {
    if (baseSeason(selectedTheme) === 'winter') {
        for (const s of stars) {
            const a = s.alpha + Math.sin(elapsed * 1.6 + s.twinkle) * 0.16;
            ctx.globalAlpha = Math.max(0.08, a);
            ctx.fillStyle = '#e8f7ff';
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, TAU);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        const moonX = width * 0.82;
        const moonY = height * 0.15;
        const rg = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 62);
        rg.addColorStop(0, 'rgba(241,249,255,.9)');
        rg.addColorStop(0.35, 'rgba(210,236,248,.24)');
        rg.addColorStop(1, 'rgba(210,236,248,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 62, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#eef8ff';
        ctx.beginPath();
        ctx.arc(moonX, moonY, 23, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#0a1c30';
        ctx.beginPath();
        ctx.arc(moonX + 10, moonY - 5, 23, 0, TAU);
        ctx.fill();
    }
    else if (baseSeason(selectedTheme) === 'spring') {
        ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(255,255,255,.75)';
        for (let i = 0; i < 4; i++) {
            const x = width * (0.16 + i * 0.22);
            const y = height * (0.18 + (i % 2) * 0.06);
            drawCloud(x, y, 0.9 + (i % 3) * 0.15);
        }
    }
    else if (baseSeason(selectedTheme) === 'summer') {
        const sunX = width * 0.84;
        const sunY = height * 0.16;
        const rg = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 78);
        rg.addColorStop(0, 'rgba(255,248,196,.95)');
        rg.addColorStop(0.4, 'rgba(255,233,130,.38)');
        rg.addColorStop(1, 'rgba(255,233,130,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 78, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#fff0a8';
        ctx.beginPath();
        ctx.arc(sunX, sunY, 28, 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.55)';
        for (let i = 0; i < 3; i++)
            drawCloud(width * (0.18 + i * 0.28), height * (0.16 + (i % 2) * 0.07), 0.85 + i * 0.1);
    }
    else {
        const sunX = width * 0.80;
        const sunY = height * 0.18;
        ctx.fillStyle = 'rgba(255,235,176,.50)';
        ctx.beginPath();
        ctx.arc(sunX, sunY, 34, 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.35)';
        for (let i = 0; i < 2; i++)
            drawCloud(width * (0.24 + i * 0.32), height * (0.18 + i * 0.06), 0.9);
    }
    ctx.globalAlpha = 1;
}
function drawAurora() {
    ctx.save();
    if (baseSeason(selectedTheme) === 'winter') {
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 0.10;
        for (let band = 0; band < 3; band++) {
            ctx.beginPath();
            const base = height * (0.17 + band * 0.05);
            ctx.moveTo(-30, base);
            for (let x = -30; x <= width + 30; x += 45) {
                const y = base + Math.sin(x * 0.008 + elapsed * 0.12 + band) * (22 + band * 7);
                ctx.lineTo(x, y);
            }
            ctx.lineWidth = 18 + band * 11;
            ctx.strokeStyle = band === 1 ? '#7ed0dc' : '#79c2b1';
            ctx.stroke();
        }
    }
    else if (baseSeason(selectedTheme) === 'spring') {
        ctx.globalAlpha = 0.18;
        for (let i = 0; i < 5; i++) {
            ctx.strokeStyle = i % 2 === 0 ? '#d9f7ff' : '#f7d4f1';
            ctx.lineWidth = 10 + i * 3;
            ctx.beginPath();
            const base = height * (0.22 + i * 0.03);
            ctx.moveTo(-20, base);
            for (let x = 0; x <= width + 20; x += 40)
                ctx.lineTo(x, base + Math.sin(x * 0.01 + elapsed * 0.6 + i) * (6 + i * 1.6));
            ctx.stroke();
        }
    }
    else if (baseSeason(selectedTheme) === 'summer') {
        ctx.globalAlpha = 0.12;
        ctx.strokeStyle = '#fff7c0';
        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            const x = width * (0.1 + i * 0.18);
            ctx.moveTo(x, 0);
            ctx.lineTo(x - 120, height * 0.8);
            ctx.lineWidth = 20;
            ctx.stroke();
        }
    }
    else {
        ctx.globalAlpha = 0.10;
        ctx.strokeStyle = '#f6d59a';
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            const base = height * (0.28 + i * 0.06);
            ctx.moveTo(-20, base);
            for (let x = 0; x <= width + 20; x += 50)
                ctx.lineTo(x, base + Math.sin(x * 0.008 + elapsed * 0.35 + i) * (10 + i * 2));
            ctx.lineWidth = 14;
            ctx.stroke();
        }
    }
    ctx.restore();
}
function drawFarMountains() {
    const parallax = (cameraY * 0.05) % 80;
    ctx.save();
    const base = height * 0.73 + parallax * 0.08;
    drawPaintedBackdrop();
    // far haze
    ctx.globalAlpha = baseSeason(selectedTheme) === 'winter' ? 0.22 : 0.18;
    const haze = ctx.createLinearGradient(0, base - 180, 0, base + 20);
    haze.addColorStop(0, 'rgba(255,255,255,.00)');
    haze.addColorStop(1, baseSeason(selectedTheme) === 'winter' ? 'rgba(214,235,248,.22)' : baseSeason(selectedTheme) === 'spring' ? 'rgba(224,246,255,.18)' : baseSeason(selectedTheme) === 'summer' ? 'rgba(255,247,211,.18)' : 'rgba(255,223,185,.16)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, base - 180, width, 220);
    // back range
    ctx.globalAlpha = 0.12;
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width + 150; x += 150) {
        ctx.lineTo(x, base - 76 - (x / 150 % 3) * 20);
        ctx.lineTo(x + 80, base + 20);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = baseSeason(selectedTheme) === 'winter' ? '#183d56' : baseSeason(selectedTheme) === 'spring' ? '#8eb4be' : baseSeason(selectedTheme) === 'summer' ? '#9db783' : '#b08261';
    ctx.fill();
    // mid range
    ctx.globalAlpha = 0.16;
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width + 120; x += 120) {
        ctx.lineTo(x, base - 42 - (x / 120 % 3) * 22);
        ctx.lineTo(x + 65, base + 20);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = baseSeason(selectedTheme) === 'winter' ? '#113047' : baseSeason(selectedTheme) === 'spring' ? '#749ca6' : baseSeason(selectedTheme) === 'summer' ? '#78956d' : '#94694a';
    ctx.fill();
    // seasonal landmarks for depth
    if (baseSeason(selectedTheme) === 'winter') {
        drawStoneBridge(width * 0.18, base + 18, 1.25, '#718bad', '#547092');
        drawVillageSilhouette(width * 0.62, base + 6, 0.9, '#ffd79d', '#314965');
    }
    else if (baseSeason(selectedTheme) === 'spring') {
        drawStoneBridge(width * 0.20, base + 16, 1.1, '#7898a6', '#6f8896');
        drawVillageSilhouette(width * 0.70, base + 8, 0.85, '#ffd6b5', '#7697a4');
        drawWaterRibbon(base + 4, 0.22, 'rgba(201,235,245,.40)', 'rgba(255,255,255,.0)');
    }
    else if (baseSeason(selectedTheme) === 'summer') {
        drawWaterRibbon(base + 18, 0.18, 'rgba(126,190,236,.42)', 'rgba(255,255,255,0)');
        drawVillageSilhouette(width * 0.62, base + 14, 0.92, '#f7cda1', '#7f9a75');
        drawWindmill(width * 0.80, base - 18, 0.9, 0.28);
    }
    else {
        drawBarn(width * 0.16, base + 18, 0.92, 0.30);
        drawWindmill(width * 0.74, base - 10, 0.85, 0.26);
        drawWaterRibbon(base + 20, 0.12, 'rgba(253,209,149,.26)', 'rgba(255,255,255,0)');
    }
    ctx.restore();
}
function drawPines() {
    if (cameraY > height * 1.2)
        return;
    const baseY = worldToScreenY(0) + 8;
    ctx.save();
    drawPaintedGround(baseY);
    if (baseSeason(selectedTheme) === 'winter') {
        for (let i = -1; i < Math.ceil(width / 70) + 2; i++) {
            const x = i * 70 + ((i % 2) * 18);
            const h = 98 + ((i * 37) % 55 + 55) % 55;
            drawPine(x, baseY, h, i % 3 === 0 ? 0.22 : 0.14);
        }
        drawLanternPost(width * 0.10, baseY + 4, 0.95, '#ffd995');
        drawSnowBankDetail(baseY + 10);
        const groundG = ctx.createLinearGradient(0, baseY - 8, 0, baseY + 70);
        groundG.addColorStop(0, 'rgba(240,250,255,.18)');
        groundG.addColorStop(0.4, 'rgba(201,228,239,.14)');
        groundG.addColorStop(1, 'rgba(120,177,198,.18)');
        ctx.fillStyle = groundG;
    }
    else if (baseSeason(selectedTheme) === 'spring') {
        for (let i = -1; i < Math.ceil(width / 95) + 2; i++)
            if (i % 2 === 0)
                drawBlossomTree(i * 95 + ((i % 2) * 24), baseY + 6, 0.72 + (i % 3) * 0.05);
        drawWisteriaPergola(width * 0.83, baseY - 4, 0.94);
        drawFlowerMeadow(width * 0.18, baseY + 10, 1.1, ['#f7c0de', '#ffffff', '#b68ef0']);
        drawFlowerMeadow(width * 0.52, baseY + 12, 1.25, ['#f9d4eb', '#ffffff', '#ffd36d']);
        drawStreamBank(width * 0.14, baseY + 14, width * 0.20);
        const groundG = ctx.createLinearGradient(0, baseY - 10, 0, baseY + 70);
        groundG.addColorStop(0, 'rgba(194,236,172,.14)');
        groundG.addColorStop(0.55, 'rgba(138,199,125,.12)');
        groundG.addColorStop(1, 'rgba(111,168,103,.16)');
        ctx.fillStyle = groundG;
    }
    else if (baseSeason(selectedTheme) === 'summer') {
        for (let i = -1; i < Math.ceil(width / 88) + 2; i++)
            if (i % 2 === 0)
                drawSunflowerCluster(i * 88 + ((i % 2) * 16), baseY + 2, 0.74 + (i % 3) * 0.05);
        drawStoneWall(width * 0.18, baseY + 8, 0.95);
        drawFlowerMeadow(width * 0.24, baseY + 12, 1.15, ['#ffffff', '#ffd54f', '#9ed0ff']);
        drawFlowerMeadow(width * 0.70, baseY + 12, 1.05, ['#ffffff', '#ffd54f', '#b88bd6']);
        drawWoodenBanner(width * 0.82, baseY - 2, 0.88, '#5c7c2f');
        const groundG = ctx.createLinearGradient(0, baseY - 10, 0, baseY + 75);
        groundG.addColorStop(0, 'rgba(199,233,119,.13)');
        groundG.addColorStop(0.55, 'rgba(124,182,78,.12)');
        groundG.addColorStop(1, 'rgba(85,140,60,.16)');
        ctx.fillStyle = groundG;
    }
    else {
        for (let i = -1; i < Math.ceil(width / 90) + 2; i++)
            if (i % 3 === 0)
                drawCornStalk(i * 44, baseY + 10, 0.74 + (i % 4) * 0.03);
        drawScarecrow(width * 0.88, baseY + 2, 0.94);
        drawPumpkinCart(width * 0.18, baseY + 8, 0.94);
        drawPumpkinPatch(width * 0.55, baseY + 12, 1.15);
        const groundG = ctx.createLinearGradient(0, baseY - 8, 0, baseY + 76);
        groundG.addColorStop(0, 'rgba(231,176,92,.14)');
        groundG.addColorStop(0.55, 'rgba(186,123,54,.12)');
        groundG.addColorStop(1, 'rgba(146,92,38,.16)');
        ctx.fillStyle = groundG;
    }
    ctx.beginPath();
    ctx.moveTo(0, baseY + 2);
    for (let x = 0; x <= width; x += 80)
        ctx.quadraticCurveTo(x + 40, baseY - 5 + Math.sin(x * 0.01) * 4, x + 80, baseY + 2);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();
    drawGroundDetail(baseY + 8);
    ctx.restore();
}
function drawPine(x, baseY, h, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#c8e7ef';
    ctx.fillRect(x - 3, baseY - h * 0.12, 6, h * 0.2);
    for (let j = 0; j < 4; j++) {
        const top = baseY - h + j * h * 0.19;
        const half = h * (0.20 + j * 0.045);
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x - half, top + h * 0.42);
        ctx.quadraticCurveTo(x, top + h * 0.34, x + half, top + h * 0.42);
        ctx.closePath();
        ctx.fill();
    }
    ctx.restore();
}
function drawCloud(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.arc(-26, 6, 18, 0, TAU);
    ctx.arc(0, 0, 24, 0, TAU);
    ctx.arc(28, 6, 19, 0, TAU);
    ctx.arc(8, 16, 18, 0, TAU);
    ctx.fill();
    ctx.restore();
}
function drawStoneBridge(x, y, scale, fill, stroke) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-58, 0);
    ctx.lineTo(-58, -12);
    ctx.quadraticCurveTo(0, -34, 58, -12);
    ctx.lineTo(58, 0);
    ctx.lineTo(36, 0);
    ctx.quadraticCurveTo(0, -18, -36, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 18, -4);
        ctx.lineTo(i * 18, -17 + Math.abs(i) * 2);
        ctx.stroke();
    }
    ctx.restore();
}
function drawVillageSilhouette(x, y, scale, glow, fill) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = fill;
    for (const [dx, w, h, r] of [[-44, 30, 24, 0], [-8, 24, 20, 0], [22, 28, 18, 0], [52, 26, 22, 0]]) {
        ctx.fillRect(dx, -h, w, h);
        ctx.beginPath();
        ctx.moveTo(dx - 2, -h);
        ctx.lineTo(dx + w / 2, -h - 12 - r);
        ctx.lineTo(dx + w + 2, -h);
        ctx.closePath();
        ctx.fill();
    }
    ctx.fillRect(5, -42, 8, 42);
    ctx.beginPath();
    ctx.moveTo(1, -42);
    ctx.lineTo(9, -58);
    ctx.lineTo(17, -42);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = glow;
    ctx.globalAlpha = 0.32;
    for (const [dx, dy] of [[-34, -12], [-22, -12], [-2, -10], [28, -10], [58, -12]])
        ctx.fillRect(dx, dy, 6, 7);
    ctx.restore();
}
function drawWaterRibbon(y, alpha, fill1, fill2) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const g = ctx.createLinearGradient(0, y - 6, 0, y + 36);
    g.addColorStop(0, fill1);
    g.addColorStop(1, fill2);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(width * 0.05, y + 10);
    for (let x = width * 0.05; x <= width * 0.95; x += 80)
        ctx.quadraticCurveTo(x + 40, y - 5 + Math.sin(x * 0.02) * 4, x + 80, y + 10);
    ctx.lineTo(width * 0.95, y + 24);
    for (let x = width * 0.95; x >= width * 0.05; x -= 80)
        ctx.quadraticCurveTo(x - 40, y + 30 + Math.cos(x * 0.02) * 3, x - 80, y + 24);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}
function drawWindmill(x, y, scale, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#f0e1b9';
    ctx.fillRect(-10, -36, 20, 36);
    ctx.fillStyle = '#7d6242';
    ctx.fillRect(-2, -56, 4, 24);
    ctx.strokeStyle = '#7d6242';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.rotate(i * Math.PI / 2 + 0.4);
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.lineTo(0, -26);
        ctx.lineTo(4, -4);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
    }
    ctx.restore();
}
function drawBarn(x, y, scale, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#a84d32';
    ctx.fillRect(-24, -20, 48, 20);
    ctx.beginPath();
    ctx.moveTo(-28, -20);
    ctx.lineTo(0, -38);
    ctx.lineTo(28, -20);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ede3d2';
    ctx.fillRect(-4, -12, 8, 12);
    ctx.fillRect(12, -12, 6, 6);
    ctx.restore();
}
function drawLanternPost(x, y, scale, glowColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#6c5136';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.lineTo(0, -44);
    ctx.lineTo(18, -44);
    ctx.stroke();
    ctx.fillStyle = glowColor;
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.roundRect(12, -36, 14, 18, 3);
    ctx.fill();
    ctx.restore();
}
function drawFlowerMeadow(x, y, scale, colors) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    for (let i = 0; i < 16; i++) {
        const px = -70 + i * 9 + (i % 3) * 3;
        const py = (i % 4) * 2;
        ctx.strokeStyle = '#5d8d4c';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(px, 8);
        ctx.lineTo(px, -8 - (i % 3) * 5);
        ctx.stroke();
        const c = colors[i % colors.length];
        ctx.fillStyle = c;
        const fy = -10 - (i % 3) * 5;
        for (let p = 0; p < 5; p++) {
            const a = p / 5 * TAU;
            ctx.beginPath();
            ctx.ellipse(px + Math.cos(a) * 3.2, fy + Math.sin(a) * 3.2, 2.6, 1.7, a, 0, TAU);
            ctx.fill();
        }
        ctx.fillStyle = '#f7de79';
        ctx.beginPath();
        ctx.arc(px, fy, 1.5, 0, TAU);
        ctx.fill();
    }
    ctx.restore();
}
function drawStreamBank(x, y, w) {
    ctx.save();
    const g = ctx.createLinearGradient(0, y - 18, 0, y + 24);
    g.addColorStop(0, 'rgba(193,233,244,.70)');
    g.addColorStop(1, 'rgba(145,194,215,.15)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w * 0.18, y - 16, x + w * 0.36, y - 8);
    ctx.quadraticCurveTo(x + w * 0.58, y, x + w, y - 12);
    ctx.lineTo(x + w, y + 6);
    ctx.quadraticCurveTo(x + w * 0.5, y + 14, x, y + 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}
function drawWisteriaPergola(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#8b6d50';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-34, 10);
    ctx.lineTo(-34, -38);
    ctx.lineTo(26, -38);
    ctx.lineTo(26, 10);
    ctx.stroke();
    for (let i = 0; i < 5; i++) {
        const gx = -24 + i * 12;
        const gy = -36 + (i % 2) * 3;
        ctx.fillStyle = i % 2 === 0 ? '#9c6de0' : '#c9a0f2';
        for (let j = 0; j < 5; j++) {
            ctx.beginPath();
            ctx.arc(gx + Math.sin(j) * 2, gy + 8 + j * 6, 4.5 - j * 0.4, 0, TAU);
            ctx.fill();
        }
    }
    ctx.restore();
}
function drawStoneWall(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#c6b39a';
    ctx.strokeStyle = '#917f68';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-52, -16, 104, 24, 6);
    ctx.fill();
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
        ctx.strokeRect(-48 + i * 16, -14 + (i % 2) * 2, 14, 8);
    }
    ctx.fillStyle = '#6da85a';
    for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.arc(-42 + i * 18, -18 + (i % 3) * 2, 4, 0, TAU);
        ctx.fill();
    }
    ctx.restore();
}
function drawWoodenBanner(x, y, scale, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#7b5a31';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.lineTo(0, -44);
    ctx.lineTo(28, -44);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(24, -39);
    ctx.lineTo(44, -35);
    ctx.lineTo(24, -16);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#c08c2a';
    ctx.beginPath();
    ctx.arc(28, -44, 8, 0, TAU);
    ctx.stroke();
    ctx.restore();
}
function drawPumpkinCart(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#7b4f2a';
    ctx.lineWidth = 3;
    ctx.strokeRect(-34, -18, 54, 18);
    ctx.beginPath();
    ctx.arc(-20, 4, 8, 0, TAU);
    ctx.arc(10, 4, 8, 0, TAU);
    ctx.stroke();
    for (const [px, py, r, c] of [[-18, -10, 11, '#ef9333'], [-2, -12, 9, '#f4cc9d'], [12, -10, 10, '#6f8f3d']]) {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, TAU);
        ctx.fill();
    }
    ctx.restore();
}
function drawPumpkinPatch(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    for (let i = 0; i < 8; i++) {
        const px = -80 + i * 22;
        const col = i % 3 === 0 ? '#f0a043' : i % 3 === 1 ? '#f5d8a8' : '#6d8f42';
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(px, 4 + (i % 2) * 3, 11, 9, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#597d35';
        ctx.fillRect(px - 1, -8 + (i % 2) * 3, 2, 7);
    }
    ctx.restore();
}
function drawSnowBankDetail(baseY) {
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        ctx.ellipse(width * (0.1 + i * 0.13), baseY + (i % 2) * 4, 26, 9, 0, 0, TAU);
        ctx.fill();
    }
    ctx.restore();
}
function drawGroundDetail(baseY) {
    ctx.save();
    if (baseSeason(selectedTheme) === 'winter') {
        ctx.fillStyle = 'rgba(214,239,248,.72)';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.ellipse(width * (0.12 + i * 0.14), baseY + 10 + (i % 2) * 4, 28, 8, 0, 0, TAU);
            ctx.fill();
        }
    }
    else if (baseSeason(selectedTheme) === 'spring') {
        drawFlowerMeadow(width * 0.84, baseY + 20, 1.1, ['#f3b9de', '#ffffff', '#8dbbff']);
    }
    else if (baseSeason(selectedTheme) === 'summer') {
        drawFlowerMeadow(width * 0.50, baseY + 20, 1.15, ['#ffffff', '#ffe06d', '#b183d0']);
    }
    else {
        ctx.fillStyle = 'rgba(166,104,38,.65)';
        for (let i = 0; i < 12; i++) {
            ctx.beginPath();
            ctx.ellipse(width * 0.06 + i * 60, baseY + 16 + (i % 3) * 4, 10, 3, Math.sin(i), 0, TAU);
            ctx.fill();
        }
    }
    ctx.restore();
}
function drawBlossomTree(x, baseY, scale) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#6e4d35';
    ctx.fillRect(-4, -54, 8, 56);
    ctx.fillStyle = '#f7c7df';
    for (const [dx, dy, r] of [[0, -62, 20], [-16, -50, 16], [16, -48, 17], [-4, -36, 15], [13, -31, 12]]) {
        ctx.beginPath();
        ctx.arc(dx, dy, r, 0, TAU);
        ctx.fill();
    }
    ctx.fillStyle = '#ffdff0';
    for (const [dx, dy, r] of [[-8, -59, 6], [14, -54, 6], [-20, -46, 5], [10, -34, 5]]) {
        ctx.beginPath();
        ctx.arc(dx, dy, r, 0, TAU);
        ctx.fill();
    }
    ctx.restore();
}
function drawSunflowerCluster(x, baseY, scale) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#5a7f1f';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -48);
    ctx.stroke();
    ctx.fillStyle = '#6e9927';
    ctx.beginPath();
    ctx.ellipse(-9, -26, 10, 5, -0.6, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(10, -18, 11, 5, 0.5, 0, TAU);
    ctx.fill();
    for (let i = 0; i < 10; i++) {
        const a = i / 10 * TAU;
        ctx.fillStyle = '#ffd44f';
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * 15, -48 + Math.sin(a) * 15, 8, 4.5, a, 0, TAU);
        ctx.fill();
    }
    ctx.fillStyle = '#6d4518';
    ctx.beginPath();
    ctx.arc(0, -48, 11, 0, TAU);
    ctx.fill();
    ctx.restore();
}
function drawCornStalk(x, baseY, scale) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#b58d36';
    ctx.fillRect(-1.5, -42, 3, 44);
    ctx.fillStyle = '#7da438';
    ctx.beginPath();
    ctx.ellipse(-7, -28, 13, 4, -0.6, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(8, -18, 14, 4, 0.45, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-6, -10, 12, 4, -0.25, 0, TAU);
    ctx.fill();
    ctx.restore();
}
function drawScarecrow(x, baseY, scale) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#6c4e2d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -52);
    ctx.moveTo(-18, -34);
    ctx.lineTo(18, -34);
    ctx.stroke();
    ctx.fillStyle = '#e4c17e';
    ctx.beginPath();
    ctx.arc(0, -60, 10, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#7b4d25';
    ctx.beginPath();
    ctx.moveTo(-12, -68);
    ctx.lineTo(12, -68);
    ctx.lineTo(5, -78);
    ctx.lineTo(-5, -78);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8c5e34';
    ctx.fillRect(-10, -46, 20, 14);
    ctx.restore();
}
// Part of the single main.js extension bundle.
function drawObjectSprite(x, y, bell, t, atlas) {
    const index = bell.kind === 'bronze' ? 0 : bell.kind === 'silver' ? 1 : 2;
    const frame = OBJECT_BOUNDS[selectedTheme][index];
    const bob = Math.sin(t * 1.55 + bell.phase) * 2.2;
    const scale = Math.min(bell.w * 1.05 / frame.w, bell.h * 1.65 / frame.h);
    const drawWidth = frame.w * scale;
    const drawHeight = frame.h * scale;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.rotate(Math.sin(t * 1.95 + bell.phase) * 0.045);
    if (bell.touched)
        ctx.globalAlpha = touchedObjectAlpha(bell);
    if (bell.kind === 'crystal') {
        ctx.shadowColor = themeMeta().accent;
        ctx.shadowBlur = 12;
    }
    ctx.drawImage(atlas, frame.x, frame.y, frame.w, frame.h, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
    ctx.restore();
}
function touchedObjectAlpha(bell) {
    return Math.max(0.14, 0.82 - Math.max(0, elapsed - bell.lastHit) * 2.4);
}
function drawAirborneSprite(x, y, phase, vx, kind, atlas, drawSize = 140) {
    const frame = Math.floor(phase * 1.35) % 6;
    const cellWidth = atlas.naturalWidth / 3;
    const cellHeight = atlas.naturalHeight / 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(vx < 0 ? -1 : 1, 1);
    ctx.shadowColor = kind === 'crystal' ? 'rgba(113,235,255,.85)' : kind === 'silver' ? 'rgba(222,241,255,.70)' : 'rgba(255,201,115,.68)';
    ctx.shadowBlur = kind === 'crystal' ? 24 : kind === 'silver' ? 19 : 15;
    // The painted head and body sit right of the atlas cell center. Center them on the hitbox.
    ctx.drawImage(atlas, (frame % 3) * cellWidth, Math.floor(frame / 3) * cellHeight, cellWidth, cellHeight, -drawSize * 0.78, -drawSize / 2, drawSize, drawSize);
    ctx.restore();
}
function drawBell(x, y, bell, t) {
    const art = interactionAssets[selectedTheme];
    if (art) {
        drawObjectSprite(x, y, bell, t, art.objects);
        return;
    }
    const bob = Math.sin(t * 1.55 + bell.phase) * 2.2;
    y += bob;
    ctx.save();
    if (bell.touched)
        ctx.globalAlpha = touchedObjectAlpha(bell);
    const glowColor = bell.kind === 'crystal' ? 'rgba(173,243,255,.25)' : bell.kind === 'silver' ? 'rgba(246,248,255,.22)' : 'rgba(255,235,157,.22)';
    const glow = ctx.createRadialGradient(x, y, 4, x, y, bell.w * 0.95);
    glow.addColorStop(0, glowColor);
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, bell.w * 0.95, 0, TAU);
    ctx.fill();
    ctx.translate(x, y);
    ctx.shadowColor = 'rgba(0,0,0,.18)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    if (baseSeason(selectedTheme) === 'winter') {
        const sway = Math.sin(t * 1.95 + bell.phase) * 0.055;
        ctx.rotate(sway + Math.sin(t * 6.2 + bell.phase) * 0.018);
        const h = bell.h, w = bell.w;
        ctx.strokeStyle = '#a9711d';
        ctx.lineWidth = Math.max(2, w * 0.045);
        ctx.beginPath();
        ctx.ellipse(0, -h * 0.61, w * 0.12, h * 0.12, 0, Math.PI, 0);
        ctx.stroke();
        const body = ctx.createLinearGradient(-w * 0.25, -h * 0.48, w * 0.32, h * 0.38);
        if (bell.kind === 'crystal') {
            body.addColorStop(0, '#e9fdff');
            body.addColorStop(0.28, '#a9eef8');
            body.addColorStop(0.72, '#62bed4');
            body.addColorStop(1, '#2d7289');
            ctx.strokeStyle = '#225d72';
        }
        else if (bell.kind === 'silver') {
            body.addColorStop(0, '#ffffff');
            body.addColorStop(0.28, '#e7edf3');
            body.addColorStop(0.72, '#aebbc8');
            body.addColorStop(1, '#667684');
            ctx.strokeStyle = '#566773';
        }
        else {
            body.addColorStop(0, '#fff0a9');
            body.addColorStop(0.28, '#f3cd62');
            body.addColorStop(0.72, '#d49b32');
            body.addColorStop(1, '#9c6818');
            ctx.strokeStyle = '#8f5c14';
        }
        ctx.fillStyle = body;
        ctx.lineWidth = Math.max(1.8, w * 0.028);
        ctx.beginPath();
        ctx.moveTo(-w * 0.12, -h * 0.50);
        ctx.quadraticCurveTo(-w * 0.31, -h * 0.42, -w * 0.34, -h * 0.16);
        ctx.quadraticCurveTo(-w * 0.36, h * 0.10, -w * 0.48, h * 0.27);
        ctx.quadraticCurveTo(-w * 0.52, h * 0.34, -w * 0.42, h * 0.38);
        ctx.quadraticCurveTo(0, h * 0.51, w * 0.42, h * 0.38);
        ctx.quadraticCurveTo(w * 0.52, h * 0.34, w * 0.48, h * 0.27);
        ctx.quadraticCurveTo(w * 0.36, h * 0.10, w * 0.34, -h * 0.16);
        ctx.quadraticCurveTo(w * 0.31, -h * 0.42, w * 0.12, -h * 0.50);
        ctx.quadraticCurveTo(0, -h * 0.56, -w * 0.12, -h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(255,255,221,.45)';
        ctx.beginPath();
        ctx.ellipse(-w * 0.16, -h * 0.08, w * 0.075, h * 0.24, -0.12, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#7a4c12';
        ctx.beginPath();
        ctx.ellipse(0, h * 0.36, w * 0.40, h * 0.105, 0, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#ffe7a0';
        ctx.lineWidth = Math.max(2, w * 0.032);
        ctx.beginPath();
        ctx.ellipse(0, h * 0.32, w * 0.44, h * 0.10, 0, 0, TAU);
        ctx.stroke();
        ctx.strokeStyle = '#6e4310';
        ctx.lineWidth = Math.max(1.5, w * 0.025);
        ctx.beginPath();
        ctx.moveTo(0, h * 0.12);
        ctx.lineTo(0, h * 0.42);
        ctx.stroke();
        ctx.fillStyle = bell.kind === 'crystal' ? '#d8fbff' : bell.kind === 'silver' ? '#edf4fb' : '#d69f36';
        ctx.beginPath();
        ctx.arc(0, h * 0.45, Math.max(3, w * 0.065), 0, TAU);
        ctx.fill();
    }
    else if (baseSeason(selectedTheme) === 'spring') {
        const size = bell.w * 0.48;
        ctx.lineWidth = 2.1;
        if (bell.kind === 'bronze') {
            ctx.strokeStyle = '#3d94aa';
            const drop = ctx.createLinearGradient(0, -size, 0, size);
            drop.addColorStop(0, '#c7f0ff');
            drop.addColorStop(0.35, '#6cccf5');
            drop.addColorStop(1, '#2f96d8');
            ctx.fillStyle = drop;
            ctx.beginPath();
            ctx.moveTo(0, -size * 1.12);
            ctx.bezierCurveTo(size * 0.52, -size * 0.64, size * 0.64, 0, 0, size * 0.86);
            ctx.bezierCurveTo(-size * 0.64, 0, -size * 0.52, -size * 0.64, 0, -size * 1.12);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.shadowBlur = 0;
            ctx.fillStyle = 'rgba(255,255,255,.58)';
            ctx.beginPath();
            ctx.ellipse(-size * 0.18, -size * 0.20, size * 0.10, size * 0.26, -0.2, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,.40)';
            ctx.beginPath();
            ctx.arc(0, size * 0.54, size * 0.24, Math.PI * 0.1, Math.PI * 0.9);
            ctx.stroke();
        }
        else if (bell.kind === 'silver') {
            const petals = 5;
            ctx.strokeStyle = '#c98aa6';
            for (let i = 0; i < petals; i++) {
                const a = i / petals * TAU;
                ctx.fillStyle = '#ffd6eb';
                ctx.beginPath();
                ctx.ellipse(Math.cos(a) * size * 0.28, Math.sin(a) * size * 0.28, size * 0.34, size * 0.17, a, 0, TAU);
                ctx.fill();
                ctx.stroke();
            }
            ctx.fillStyle = '#fff0ab';
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.20, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = '#f1d56d';
            ctx.stroke();
        }
        else {
            ctx.strokeStyle = '#6e9f4b';
            ctx.fillStyle = '#f5f0c3';
            for (let i = 0; i < 4; i++) {
                ctx.beginPath();
                ctx.ellipse((i - 1.5) * size * 0.18, Math.abs(i - 1.5) * size * 0.10, size * 0.18, size * 0.34, 0.2 * (i - 1.5), 0, TAU);
                ctx.fill();
                ctx.stroke();
            }
            ctx.strokeStyle = '#729b47';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(0, -size * 0.70);
            ctx.quadraticCurveTo(size * 0.08, -size * 0.95, size * 0.28, -size * 0.95);
            ctx.stroke();
            ctx.fillStyle = '#81b756';
            ctx.beginPath();
            ctx.ellipse(size * 0.30, -size * 0.98, size * 0.12, size * 0.08, 0.6, 0, TAU);
            ctx.fill();
            ctx.fillStyle = '#fff8d6';
            ctx.beginPath();
            ctx.arc(0, size * 0.18, size * 0.10, 0, TAU);
            ctx.fill();
        }
    }
    else if (baseSeason(selectedTheme) === 'summer') {
        const size = bell.w * 0.50;
        ctx.lineWidth = 2.1;
        if (bell.kind === 'bronze') {
            ctx.strokeStyle = '#8f6425';
            for (let i = 0; i < 14; i++) {
                const a = i / 14 * TAU;
                ctx.fillStyle = '#ffd34c';
                ctx.beginPath();
                ctx.ellipse(Math.cos(a) * size * 0.50, Math.sin(a) * size * 0.50, size * 0.34, size * 0.12, a, 0, TAU);
                ctx.fill();
                ctx.stroke();
            }
            ctx.fillStyle = '#6d4518';
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.31, 0, TAU);
            ctx.fill();
            ctx.fillStyle = '#8ba939';
            ctx.beginPath();
            ctx.ellipse(0, size * 0.80, size * 0.12, size * 0.20, 0, 0, TAU);
            ctx.fill();
        }
        else if (bell.kind === 'silver') {
            ctx.strokeStyle = '#ad7a20';
            for (let i = 0; i < 10; i++) {
                const a = i / 10 * TAU;
                ctx.fillStyle = '#ffcf57';
                ctx.beginPath();
                ctx.ellipse(Math.cos(a) * size * 0.36, Math.sin(a) * size * 0.36, size * 0.26, size * 0.12, a, 0, TAU);
                ctx.fill();
                ctx.stroke();
            }
            ctx.fillStyle = '#f1a63b';
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.24, 0, TAU);
            ctx.fill();
        }
        else {
            ctx.strokeStyle = '#c99929';
            for (let i = 0; i < 8; i++) {
                const a = i / 8 * TAU;
                ctx.fillStyle = '#fff1b5';
                ctx.beginPath();
                ctx.ellipse(Math.cos(a) * size * 0.30, Math.sin(a) * size * 0.28, size * 0.28, size * 0.11, a, 0, TAU);
                ctx.fill();
                ctx.stroke();
            }
            ctx.fillStyle = '#ffe9a1';
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.20, 0, TAU);
            ctx.fill();
            ctx.fillStyle = 'rgba(255,232,155,.36)';
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.76, 0, TAU);
            ctx.fill();
        }
    }
    else {
        const rx = bell.kind === 'crystal' ? bell.w * 0.42 : bell.kind === 'silver' ? bell.w * 0.39 : bell.w * 0.44;
        const ry = bell.kind === 'crystal' ? bell.h * 0.46 : bell.kind === 'silver' ? bell.h * 0.34 : bell.h * 0.38;
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = '#8f4f1d';
        ctx.fillStyle = bell.kind === 'crystal' ? '#ffad47' : bell.kind === 'silver' ? '#dcb15b' : '#ec8b2f';
        ctx.beginPath();
        ctx.ellipse(0, 4, rx, ry, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        for (let i = -1; i <= 1; i++) {
            ctx.beginPath();
            ctx.moveTo(i * rx * 0.45, -ry * 0.84 + 4);
            ctx.quadraticCurveTo(i * rx * 0.25, 4, i * rx * 0.45, ry * 0.82 + 4);
            ctx.stroke();
        }
        ctx.fillStyle = '#6e8b34';
        ctx.beginPath();
        ctx.ellipse(0, -ry + 1, rx * 0.20, ry * 0.12, 0, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#476825';
        ctx.stroke();
        ctx.fillStyle = '#4c7d2d';
        ctx.fillRect(-2, -ry * 1.15, 4, 10);
        if (bell.kind === 'crystal') {
            ctx.fillStyle = '#23140d';
            ctx.beginPath();
            ctx.arc(-rx * 0.18, -2, 3, 0, TAU);
            ctx.arc(rx * 0.18, -2, 3, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = '#23140d';
            ctx.beginPath();
            ctx.arc(0, 8, 12, 0.12 * Math.PI, 0.88 * Math.PI);
            ctx.stroke();
        }
        else {
            ctx.fillStyle = 'rgba(255,255,255,.18)';
            ctx.beginPath();
            ctx.ellipse(-rx * 0.18, -ry * 0.15, rx * 0.10, ry * 0.20, -0.2, 0, TAU);
            ctx.fill();
        }
    }
    ctx.restore();
}
function drawMoth(x, y, phase, vx, kind) {
    const art = interactionAssets[selectedTheme];
    if (art) {
        drawAirborneSprite(x, y, phase, vx, kind, art.airborne);
        return;
    }
    const tierColor = kind === 'crystal' ? '#9df3ff' : kind === 'silver' ? '#eff5ff' : '#ffd17a';
    ctx.save();
    ctx.strokeStyle = tierColor;
    ctx.globalAlpha = 0.58 + Math.sin(phase * 0.7) * 0.14;
    ctx.lineWidth = kind === 'crystal' ? 3.2 : kind === 'silver' ? 2.6 : 2;
    ctx.shadowColor = tierColor;
    ctx.shadowBlur = kind === 'crystal' ? 19 : 12;
    ctx.beginPath();
    ctx.ellipse(x, y, 51, 38, 0, 0, TAU);
    ctx.stroke();
    const pips = kind === 'crystal' ? 3 : kind === 'silver' ? 2 : 1;
    ctx.fillStyle = tierColor;
    for (let i = 0; i < pips; i++) {
        ctx.beginPath();
        ctx.arc(x + (i - (pips - 1) / 2) * 12, y - 43, 3, 0, TAU);
        ctx.fill();
    }
    ctx.restore();
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(vx < 0 ? -1 : 1, 1);
    ctx.shadowColor = 'rgba(0,0,0,.18)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;
    if (baseSeason(selectedTheme) === 'winter') {
        const flap = Math.sin(phase) * 0.72;
        const pulse = 0.78 + Math.sin(phase * 0.5) * 0.16;
        const glow = ctx.createRadialGradient(0, 0, 3, 0, 0, 54);
        glow.addColorStop(0, `rgba(139,255,235,${0.50 * pulse})`);
        glow.addColorStop(1, 'rgba(139,255,235,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, 54, 0, TAU);
        ctx.fill();
        ctx.rotate(Math.sin(phase * 0.35) * 0.06);
        ctx.fillStyle = 'rgba(151,244,231,.90)';
        ctx.beginPath();
        ctx.moveTo(-18, 2);
        ctx.lineTo(-34, -5);
        ctx.lineTo(-28, 7);
        ctx.lineTo(-37, 14);
        ctx.lineTo(-16, 10);
        ctx.closePath();
        ctx.fill();
        ctx.save();
        ctx.rotate(-0.10 - flap * 0.48);
        ctx.fillStyle = 'rgba(217,255,249,.95)';
        ctx.beginPath();
        ctx.moveTo(-3, -2);
        ctx.quadraticCurveTo(-14, -25, -35, -28);
        ctx.quadraticCurveTo(-25, -7, -8, 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        ctx.save();
        ctx.rotate(0.08 + flap * 0.36);
        ctx.fillStyle = 'rgba(180,250,238,.88)';
        ctx.beginPath();
        ctx.moveTo(-1, 2);
        ctx.quadraticCurveTo(-8, 22, -27, 27);
        ctx.quadraticCurveTo(-21, 7, -5, -4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = '#dffff8';
        ctx.beginPath();
        ctx.ellipse(5, 2, 18, 10, -0.08, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(19, -3, 8, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#7ee5d2';
        ctx.beginPath();
        ctx.moveTo(26, -3);
        ctx.lineTo(35, 0);
        ctx.lineTo(26, 3);
        ctx.closePath();
        ctx.fill();
    }
    else if (baseSeason(selectedTheme) === 'spring') {
        const wing = Math.sin(phase * 1.7) * 0.6;
        const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 42);
        glow.addColorStop(0, 'rgba(179,232,255,.32)');
        glow.addColorStop(1, 'rgba(179,232,255,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, 42, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#4d94a0';
        ctx.lineWidth = 1.2;
        ctx.fillStyle = 'rgba(177,235,246,.85)';
        ctx.beginPath();
        ctx.ellipse(-12, -5, 15, 7 + wing * 3, -0.6, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(12, -5, 15, 7 - wing * 3, 0.6, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(151,214,242,.85)';
        ctx.beginPath();
        ctx.ellipse(-10, 8, 12, 6 + wing * 2, -0.25, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(10, 8, 12, 6 - wing * 2, 0.25, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#3f8aa0';
        ctx.fillRect(-1.5, -12, 3, 26);
        ctx.beginPath();
        ctx.arc(0, -14, 4, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#7fcaee';
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.quadraticCurveTo(-8, -24, -12, -24);
        ctx.moveTo(0, -14);
        ctx.quadraticCurveTo(8, -24, 12, -24);
        ctx.stroke();
    }
    else if (baseSeason(selectedTheme) === 'summer') {
        const flap = Math.sin(phase * 1.9) * 0.26;
        ctx.rotate(flap);
        ctx.fillStyle = '#29365a';
        ctx.beginPath();
        ctx.moveTo(-24, 0);
        ctx.quadraticCurveTo(-8, -12, 7, -2);
        ctx.quadraticCurveTo(-4, 2, -24, 0);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-20, 4);
        ctx.quadraticCurveTo(-6, 16, 9, 6);
        ctx.quadraticCurveTo(-5, 7, -20, 4);
        ctx.fill();
        ctx.fillStyle = '#f4f6fb';
        ctx.beginPath();
        ctx.ellipse(8, 0, 18, 8, 0.1, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(24, -2, 6, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#d86f2e';
        ctx.beginPath();
        ctx.ellipse(8, -2, 8, 4, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#d08d27';
        ctx.beginPath();
        ctx.moveTo(29, -2);
        ctx.lineTo(38, 1);
        ctx.lineTo(29, 4);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,220,155,.36)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(6, 0, 32, -0.3, 1.5);
        ctx.stroke();
    }
    else {
        const flap = Math.sin(phase * 1.5) * 0.34;
        ctx.fillStyle = '#1b1a1f';
        ctx.beginPath();
        ctx.moveTo(-8, 0);
        ctx.quadraticCurveTo(-28, -18 - flap * 10, -42, -6);
        ctx.quadraticCurveTo(-26, 2, -8, 0);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-6, 4);
        ctx.quadraticCurveTo(-24, 18 + flap * 10, -36, 14);
        ctx.quadraticCurveTo(-20, 8, -6, 4);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(9, 1, 18, 9, 0.08, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(24, -2, 7, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#d9b65c';
        ctx.beginPath();
        ctx.arc(25, -4, 1.2, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#c58b35';
        ctx.beginPath();
        ctx.moveTo(30, -2);
        ctx.lineTo(39, 1);
        ctx.lineTo(30, 4);
        ctx.closePath();
        ctx.fill();
    }
    ctx.restore();
}
// Part of the single main.js extension bundle.
function walkPoseBlend(distance, spacing, count, continuous = false) {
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
function spritePoseBlend(phase, count, loop) {
    const bounded = Math.max(0, phase);
    const whole = Math.floor(bounded);
    const frame = loop ? whole % count : Math.min(count - 1, whole);
    const next = loop ? (frame + 1) % count : Math.min(count - 1, frame + 1);
    const fraction = bounded - whole;
    return { frame, next, blend: next === frame ? 0 : Math.max(0, (fraction - 0.7) / 0.3) };
}
function currentAnimFrame() {
    const spec = animRanges[animState];
    if (animState === 'walk')
        return atlasFrame(spec.frames[Math.floor(groundTravel / 19) % spec.frames.length]);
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
function drawOneAtlasFrame(frame) {
    const art = seasonalScarfArt(spriteImage, `atlas:${frame.sx}:${frame.sy}`, frame);
    const sourceX = art === spriteImage ? frame.sx : 0;
    const sourceY = art === spriteImage ? frame.sy : 0;
    const sourceWidth = art === spriteImage ? frame.sw : art.width;
    const sourceHeight = art === spriteImage ? frame.sh : art.height;
    ctx.drawImage(art, sourceX, sourceY, sourceWidth, sourceHeight, -frame.sw * SPRITE_SCALE * frame.ax, -frame.sh * SPRITE_SCALE * frame.ay, frame.sw * SPRITE_SCALE, frame.sh * SPRITE_SCALE);
}
function drawZimaCutCell(image, index, cacheKey, facing, anchor = 340 / 356, paintedHeight = 89, cellWidth = 500, cellHeight = 356, columns = 0, paint = ctx) {
    const frame = { sx: columns ? index % columns * cellWidth : index * cellWidth,
        sy: columns ? Math.floor(index / columns) * cellHeight : 0,
        sw: cellWidth, sh: cellHeight, ax: 0.5, ay: anchor };
    const art = seasonalScarfArt(image, cacheKey, frame);
    const sourceX = art === image ? frame.sx : 0;
    const sourceY = art === image ? frame.sy : 0;
    const sourceWidth = art === image ? frame.sw : art.width;
    const sourceHeight = art === image ? frame.sh : art.height;
    const paintedWidth = paintedHeight * frame.sw / frame.sh;
    paint.scale(facing, 1);
    paint.drawImage(art, sourceX, sourceY, sourceWidth, sourceHeight, -paintedWidth / 2, -paintedHeight * frame.ay, paintedWidth, paintedHeight);
}
const zimaBlendCanvas = document.createElement('canvas');
zimaBlendCanvas.width = 192;
zimaBlendCanvas.height = 160;
const zimaBlendPaint = zimaBlendCanvas.getContext('2d');
function drawZimaBlend(image, family, first, next, blend, facing, anchor, height, packed) {
    const drawFrame = (paint, index) => {
        paint.save();
        drawZimaCutCell(image, index, `zima-${family}:${packed ? 64 : 16}:${index}`, facing, anchor, height, packed ? 250 : 500, packed ? 178 : 356, packed ? 8 : 0, paint);
        paint.restore();
    };
    if (!blend) {
        drawFrame(ctx, first);
        return;
    }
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
const COMPANION_HEIGHT = {
    'earl-grey': 89,
    'betty-davis': 76,
    'gracie-bell': 84,
};
const COMPANION_GROUND_ANCHOR = {
    'earl-grey': { idle: 1019 / 1079, walk: 1007 / 1080, land: 949 / 1080, contact: 964 / 1079 },
    'betty-davis': { idle: 1031 / 1079, walk: 1007 / 1080, land: 965 / 1079, contact: 1021 / 1079 },
    'gracie-bell': { idle: 1021 / 1079, walk: 1009 / 1079, land: 946 / 1079, contact: 920 / 1079 },
};
const COMPANION_EVENT_ANCHOR = {
    'earl-grey': { launch: 0.95158, recover: 0.90316, topContact: 0.93053, turn: 0.94316 },
    'betty-davis': { launch: 0.91561, recover: 0.89873, topContact: 0.96211, turn: 0.95148 },
    'gracie-bell': { launch: 0.92, recover: 0.91543, topContact: 0.96842, turn: 0.95359 },
};
const companionBlendCanvas = document.createElement('canvas');
companionBlendCanvas.width = 192;
companionBlendCanvas.height = 160;
const companionBlendPaint = companionBlendCanvas.getContext('2d');
function drawCompanionPoseBlend(sheet, frame, next, blend, cellWidth, cellHeight, columns, paintedWidth, paintedHeight, anchor) {
    const drawFrame = (paint, index, x, y) => {
        paint.drawImage(sheet, index % columns * cellWidth, Math.floor(index / columns) * cellHeight, cellWidth, cellHeight, x, y, paintedWidth, paintedHeight);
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
function isCatGrounded() {
    return state === 'title' || state === 'ready' || state === 'zenGrounded' || state === 'expeditionCheckpoint'
        || state === 'gameover' || state === 'expeditionComplete' || animState === 'groundLand'
        || (animState === 'land' && bounceHold > 0);
}
function drawCompanionSprite(character, x, y, facing, vx, vy) {
    const grounded = isCatGrounded();
    let pose;
    if (state === 'title' || (state === 'ready' && animState !== 'walk' && animState !== 'crouch'))
        pose = 'idle';
    else if (animState === 'groundLand' || animState === 'crouch')
        pose = 'land';
    else if (animState === 'boostContact' || animState === 'undersideContact' || animState === 'land')
        pose = 'contact';
    else if (animState === 'fall')
        pose = 'fall';
    else if (animState === 'rise' || animState === 'launch' || animState === 'apex')
        pose = 'rise';
    else
        pose = animState === 'walk' ? 'walk' : 'idle';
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
    let companionEvent = null;
    {
        if (grounded && turnProgress >= 0.28 && turnProgress <= 0.72) {
            companionEvent = { image: eventImages.turn, tintPose: 'walk', anchor: eventAnchors.turn };
        }
        else if (animState === 'land') {
            companionEvent = { image: eventImages.topContact, tintPose: 'contact', anchor: eventAnchors.topContact };
        }
        else if (animState === 'undersideContact' && animStateTime < 0.085) {
            companionEvent = { image: lastBellContactDirection === 'side' ? eventImages.sideContact : eventImages.undersideContact,
                tintPose: 'contact', anchor: 0.72 };
        }
        else if (animState === 'boostContact' && animStateTime < 0.085) {
            companionEvent = { image: eventImages.boostContact, tintPose: 'contact', anchor: 0.72 };
        }
        else if (animState === 'launch' && animStateTime < 0.12
            && companionMotionKeys[character].launch.naturalHeight !== 1424) {
            companionEvent = { image: eventImages.launch, tintPose: 'rise',
                anchor: eventAnchors.launch + (0.72 - eventAnchors.launch) * Math.min(1, animStateTime / 0.12) };
        }
        else if (animState === 'apex' && animStateTime < 0.07
            && companionMotionKeys[character].apex.naturalHeight !== 1424) {
            companionEvent = { image: eventImages.apex, tintPose: 'rise', anchor: 0.72 };
        }
        else if (animState === 'fall' && character !== 'earl-grey'
            && !(companionMotionKeys[character].fall.naturalWidth === 2000
                && companionMotionKeys[character].fall.naturalHeight === 1424)
            && Math.floor(animStateTime * 6) % 2 === 1) {
            companionEvent = { image: eventImages.fallTuck, tintPose: 'fall', anchor: 0.72 };
        }
        else if (animState === 'groundLand' && animStateTime >= 0.11
            && companionMotionKeys[character].groundLand.naturalHeight !== 1424) {
            companionEvent = { image: eventImages.recover, tintPose: 'land', anchor: eventAnchors.recover };
        }
        if (companionEvent && !companionEvent.image.naturalWidth)
            companionEvent = null;
    }
    const image = companionArt[character][displayedPose];
    if (!image?.naturalWidth)
        return;
    const height = COMPANION_HEIGHT[character];
    const width = height * image.naturalWidth / image.naturalHeight;
    const anchor = grounded && (displayedPose === 'idle' || displayedPose === 'walk' || displayedPose === 'land' || displayedPose === 'contact')
        ? COMPANION_GROUND_ANCHOR[character][displayedPose] : 0.72;
    const tilt = grounded ? 0 : Math.max(-0.13, Math.min(0.13, vx / 2500)) + Math.max(-0.08, Math.min(0.08, -vy / 6500));
    const gait = grounded && pose === 'walk' && !useWalkKeys ? Math.sin(groundTravel / 38 * TAU) * 0.018 : 0;
    const motionFamily = (animState === 'crouch' || animState === 'launch' || animState === 'rise'
        || animState === 'apex' || animState === 'fall' || animState === 'groundLand') ? animState : null;
    const motionImage = motionFamily ? companionMotionKeys[character][motionFamily] : null;
    const contactFamily = animState === 'land' ? 'top-contact'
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
        drawCompanionPoseBlend(seasonalCompanionArt(character, 'contact', contactImage), frame, frame, 0, 160, 114, 4, paintedWidth, paintedHeight, animState === 'land' ? 0.84 : 0.72);
    }
    else if (companionEvent) {
        const paintedWidth = height * companionEvent.image.naturalWidth / companionEvent.image.naturalHeight;
        ctx.drawImage(seasonalCompanionArt(character, companionEvent.tintPose, companionEvent.image), -paintedWidth / 2, -height * companionEvent.anchor, paintedWidth, height);
    }
    else if (useMotionKeys && motionImage && motionFamily) {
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
            ? Math.max(0, Math.min(1, velocityPhase)) * end : animStateTime * rate, count, !useAirSixtyFour && motionFamily === 'fall');
        if (useAirSixtyFour)
            pose.blend = 0;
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
            }
            else if (motionFamily === 'fall') {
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
        drawCompanionPoseBlend(sheet, pose.frame, pose.next, pose.blend, useAirSixtyFour ? 250 : 500, useAirSixtyFour ? 178 : 356, useAirSixtyFour ? 8 : count, paintedWidth, paintedHeight, anchor);
    }
    else if (useWalkKeys) {
        // Betty and Gracie's source board contains four gait sections with
        // different camera angles. The first 16 cells form a continuous loop;
        // cycling through all sections makes the body snap upright mid-walk.
        const walkCount = character === 'earl-grey' ? 64 : 16;
        const walk = walkPoseBlend(groundTravel, 6, walkCount, walkCount === 64);
        const sheet = seasonalCompanionArt(character, 'walk', walkKeysImage);
        const paintedWidth = height * 500 / 356;
        drawCompanionPoseBlend(sheet, walk.frame, walk.next, walk.blend, 250, 178, 8, paintedWidth, height, 340 / 356);
    }
    else if (useSixteenIdle) {
        const cellWidth = 500, cellHeight = 356;
        const idleStep = Math.floor(elapsed * 4) % 30;
        const frame = idleStep <= 15 ? idleStep : 30 - idleStep;
        const paintedWidth = height * cellWidth / cellHeight;
        const sheet = seasonalCompanionArt(character, 'idle', idleKeysImage);
        ctx.drawImage(sheet, frame * cellWidth, 0, cellWidth, cellHeight, -paintedWidth / 2, -height * (340 / cellHeight), paintedWidth, height);
    }
    else {
        ctx.drawImage(seasonalCompanionArt(character, displayedPose), -width / 2, -height * anchor, width, height);
    }
    ctx.restore();
}
function drawSpriteFrame(x, y, facing, vx, vy) {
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
    }
    else if (showUndersideContact) {
        const poseHeight = ATLAS_CELL_H * SPRITE_SCALE * 0.70;
        const poseWidth = poseHeight * undersideContactImage.naturalWidth / undersideContactImage.naturalHeight;
        ctx.scale(facing, 1);
        ctx.drawImage(seasonalScarfArt(undersideContactImage, 'underside'), -poseWidth / 2, -poseHeight, poseWidth, poseHeight);
    }
    else if (showAirborneBoost) {
        const poseHeight = ATLAS_CELL_H * SPRITE_SCALE * 0.70;
        const poseWidth = poseHeight * airborneBoostImage.naturalWidth / airborneBoostImage.naturalHeight;
        ctx.scale(facing, 1);
        ctx.drawImage(seasonalScarfArt(airborneBoostImage, 'boost'), -poseWidth / 2, -poseHeight, poseWidth, poseHeight);
    }
    else if (showFallPose) {
        const fallFrame = fallTuckImage.naturalWidth && Math.floor(animStateTime * 6) % 2 === 1 ? fallTuckImage : fallPoseImage;
        const poseHeight = ATLAS_CELL_H * SPRITE_SCALE * 0.96;
        const poseWidth = poseHeight * fallFrame.naturalWidth / fallFrame.naturalHeight;
        ctx.scale(drawFacing, 1);
        ctx.rotate(Math.sin(animStateTime * 6) * 0.025);
        ctx.drawImage(seasonalScarfArt(fallFrame, fallFrame === fallPoseImage ? 'fall' : 'fallTuck'), -poseWidth / 2, -poseHeight * 0.72, poseWidth, poseHeight);
    }
    else if (showTurnPose) {
        if (hasTurnMiddle && (turnProgress < 0.42 || turnProgress > 0.58)) {
            drawZimaCutCell(zimaTurnMiddleImage, 0, 'zima-turn-middle', drawFacing, 340 / 356, 95);
        }
        else if (hasTurnFront) {
            drawZimaCutCell(zimaTurnFrontImage, 0, 'zima-turn-front', drawFacing, 340 / 356, 95);
        }
        else {
            const poseHeight = ATLAS_CELL_H * SPRITE_SCALE * 0.70;
            const poseWidth = poseHeight * turnPoseImage.naturalWidth / turnPoseImage.naturalHeight;
            const midPhase = (turnProgress - 0.28) / 0.44;
            const poseScale = 0.80 + 0.15 * Math.sin(Math.PI * midPhase);
            ctx.scale(drawFacing * poseScale, 1);
            ctx.drawImage(seasonalScarfArt(turnPoseImage, 'turn'), -poseWidth / 2, -poseHeight * (991 / 1079), poseWidth, poseHeight);
        }
    }
    else if (useMotion && motionImage && motionFamily) {
        let phase;
        if (motionFamily === 'crouch')
            phase = animStateTime / 0.12 * 16;
        else if (motionFamily === 'launch')
            phase = useAirSixtyFour
                ? launchPhase(vy) * 63 : animStateTime * 50;
        else if (motionFamily === 'rise')
            phase = useAirSixtyFour
                ? Math.max(0, Math.min(1, (620 - vy) / 450)) * 63
                : Math.max(1, 1 + (620 - vy) / 450 * 15);
        else if (motionFamily === 'apex')
            phase = useAirSixtyFour
                ? Math.max(0, Math.min(1, (170 - vy) / 290)) * 63
                : Math.max(0, (170 - vy) / 290 * 16);
        else if (motionFamily === 'fall')
            phase = useAirSixtyFour
                ? Math.max(0, Math.min(1, (-120 - vy) / 1780)) * 63 : animStateTime * 10;
        else if (motionFamily === 'land') {
            const settle = [6, 7, 9, 11, 13, 15, 8, 10, 12, 14];
            const progress = animState === 'land' ? contactPhase() : animStateTime / 0.25;
            phase = settle[Math.min(settle.length - 1, Math.floor(progress * settle.length))];
        }
        else
            phase = contactPhase() * 15;
        const poseCount = useAirSixtyFour ? 64 : 16;
        const pose = spritePoseBlend(phase, poseCount, !useAirSixtyFour && motionFamily === 'fall');
        if (motionFamily === 'land' || useAirSixtyFour)
            pose.blend = 0;
        const anchor = motionFamily === 'crouch' || motionFamily === 'land' && grounded
            ? 340 / 356 : motionFamily === 'launch'
            ? 340 / 356 + (0.72 - 340 / 356) * (useAirSixtyFour
                ? launchPhase(vy) : Math.min(1, animStateTime / 0.12))
            : 0.72;
        const paintedHeight = motionFamily === 'fall' ? 105 : motionFamily === 'land' ? 102 : 89;
        drawZimaBlend(motionImage, motionFamily, pose.frame, pose.next, pose.blend, drawFacing, anchor, paintedHeight, useAirSixtyFour);
    }
    else if (grounded && animState === 'walk' && zimaWalkSixtyFourImage.naturalWidth === 2000
        && zimaWalkSixtyFourImage.naturalHeight === 1424) {
        const walk = walkPoseBlend(groundTravel, 6, 64, true);
        drawZimaBlend(zimaWalkSixtyFourImage, 'walk', walk.frame, walk.next, walk.blend, drawFacing, 340 / 356, 89, true);
    }
    else if (grounded && animState === 'idle' && ((zimaIdleSixteenImage.naturalWidth === 8000 && zimaIdleSixteenImage.naturalHeight === 356)
        || (zimaIdleKeysImage.naturalWidth === 2000 && zimaIdleKeysImage.naturalHeight === 356))) {
        const useSixteen = zimaIdleSixteenImage.naturalWidth === 8000 && zimaIdleSixteenImage.naturalHeight === 356;
        const idleImage = useSixteen ? zimaIdleSixteenImage : zimaIdleKeysImage;
        const idleStep = Math.floor(elapsed * 4) % 30;
        const fourCycle = [0, 0, 1, 0, 2, 2, 3, 0];
        const index = useSixteen ? (idleStep <= 15 ? idleStep : 30 - idleStep)
            : fourCycle[Math.floor(elapsed * 2) % fourCycle.length];
        drawZimaCutCell(idleImage, index, `zima-idle:${useSixteen ? '16' : '4'}:${index}`, drawFacing);
    }
    else {
        const gaitWeight = grounded && animState === 'walk' ? Math.sin(groundTravel / 38 * TAU) * 0.012 : 0;
        ctx.scale(drawFacing * turnWidth * (1 + gaitWeight), (1 + 0.03 * Math.sin(Math.PI * turnProgress)) * (1 - gaitWeight * 0.5));
        drawOneAtlasFrame(current);
    }
    ctx.restore();
}
function drawShadow(radius, alpha, yOffset) {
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
function drawGroundMarks() {
    const surfaceY = worldToScreenY(GROUND_Y) + 2;
    if (surfaceY < -20 || surfaceY > height + 20)
        return;
    ctx.save();
    for (const mark of groundMarks) {
        ctx.globalAlpha = Math.max(0, 1 - mark.age / mark.life) * 0.72;
        ctx.save();
        ctx.translate(mark.x, surfaceY);
        if (mark.theme === 'winter') {
            ctx.fillStyle = '#b7d6e8';
            ctx.beginPath();
            ctx.ellipse(0, 1, 11, 3.7, 0, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = '#f3fbff';
            ctx.lineWidth = 1.1;
            ctx.stroke();
        }
        else if (mark.theme === 'spring') {
            ctx.strokeStyle = '#6eb779';
            ctx.lineWidth = 1.6;
            ctx.lineCap = 'round';
            for (const offset of [-7, 0, 7]) {
                ctx.beginPath();
                ctx.moveTo(offset, 2);
                ctx.quadraticCurveTo(offset + mark.side * 3, -7, offset + mark.side * 6, -9);
                ctx.stroke();
            }
            ctx.strokeStyle = '#b5e4dc';
            ctx.beginPath();
            ctx.ellipse(0, 3, 12, 2.6, 0, 0, Math.PI);
            ctx.stroke();
        }
        else if (mark.theme === 'summer') {
            ctx.strokeStyle = '#d9ad69';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.ellipse(0, 2, 12, 3, 0, 0, Math.PI);
            ctx.stroke();
            ctx.fillStyle = '#f5d99f';
            for (const offset of [-9, 0, 9]) {
                ctx.beginPath();
                ctx.arc(offset, -2, 1.3, 0, TAU);
                ctx.fill();
            }
        }
        else {
            ctx.fillStyle = '#bd6837';
            ctx.beginPath();
            ctx.ellipse(mark.side * 3, 0, 8, 3.8, mark.side * 0.25, 0, TAU);
            ctx.fill();
            ctx.strokeStyle = '#e5ae67';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-7, 3);
            ctx.lineTo(8, 3);
            ctx.stroke();
        }
        ctx.restore();
    }
    ctx.restore();
}
function drawFallbackCat(x, y, vx, vy) {
    ctx.save();
    ctx.translate(x, y);
    const speedTilt = Math.max(-0.28, Math.min(0.28, vx / 950));
    ctx.rotate(speedTilt);
    ctx.scale(cat.facing, 1);
    const squash = cat.landedFlash > 0 ? 1.14 : 1;
    const stretch = vy > 300 ? 1.07 : vy < -300 ? 0.98 : 1;
    ctx.scale(1 / squash, squash * stretch);
    ctx.strokeStyle = '#f6fbff';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-18, 13);
    ctx.bezierCurveTo(-39, 18, -37, -10, -24, -16 + Math.sin(elapsed * 8) * 3);
    ctx.stroke();
    ctx.strokeStyle = '#c9dbe6';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#f7fbff';
    ctx.strokeStyle = '#bfd0dc';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 7, 20, 24, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#5bbbd5';
    ctx.beginPath();
    ctx.roundRect(-17, -7, 33, 7, 4);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-10, -2);
    ctx.quadraticCurveTo(-22, 10, -14, 20);
    ctx.lineTo(-7, 16);
    ctx.quadraticCurveTo(-14, 8, -4, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f8fcff';
    ctx.strokeStyle = '#bfd0dc';
    ctx.beginPath();
    ctx.moveTo(-17, -25);
    ctx.lineTo(-13, -43);
    ctx.lineTo(-3, -32);
    ctx.quadraticCurveTo(8, -34, 16, -26);
    ctx.lineTo(20, -43);
    ctx.lineTo(28, -24);
    ctx.quadraticCurveTo(31, -5, 9, 0);
    ctx.quadraticCurveTo(-12, 3, -24, -10);
    ctx.quadraticCurveTo(-29, -18, -17, -25);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
}
const characterFrameCache = new Map();
// Bound retained RGBA surfaces to 10 MiB, including padded legacy keys.
// Keep inexpensive paw metadata across evictions for the active kitten.
const FRAME_PIXEL_LIMIT = 10 * 1024 * 1024 / 4;
let characterFramePixels = 0;
const packedFootRows = new Map();
function releaseCharacterFrames() {
    characterFrameCache.clear();
    packedFootRows.clear();
    characterFramePixels = 0;
}
function cacheCharacterFrame(key, cell) {
    const pixels = cell.width * cell.height;
    if (pixels > FRAME_PIXEL_LIMIT)
        return;
    while (characterFramePixels + pixels > FRAME_PIXEL_LIMIT) {
        const [oldKey, oldest] = characterFrameCache.entries().next().value;
        characterFramePixels -= oldest.width * oldest.height;
        characterFrameCache.delete(oldKey);
    }
    characterFrameCache.set(key, cell);
    characterFramePixels += pixels;
}
const characterFootBaseline = new WeakMap();
const kittenBlendCanvas = document.createElement('canvas');
kittenBlendCanvas.width = 192;
kittenBlendCanvas.height = 160;
const kittenBlendPaint = kittenBlendCanvas.getContext('2d');
function cleanCharacterFrame(image, frame, rows = 4, columns = 4) {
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
    const paint = canvas.getContext('2d', { willReadFrequently: true });
    // Several kittens extend a muzzle or paw into the next atlas cell. Read a
    // small overlap, then keep only the connected silhouette of this pose.
    const left = generatedWalk ? Math.round(frame % columns * cellWidth) : frame % columns * cellWidth + 4;
    const top = generatedWalk ? Math.round(Math.floor(frame / columns) * cellHeight)
        : Math.max(0, Math.floor(frame / columns) * cellHeight - 60);
    const sourceWidth = generatedWalk ? Math.min(canvas.width, image.naturalWidth - left)
        : Math.min(cellWidth + 52, image.naturalWidth - left);
    const sourceHeight = generatedWalk ? Math.min(canvas.height, image.naturalHeight - top)
        : Math.min(cellHeight + 82, image.naturalHeight - top);
    paint.drawImage(image, left, top, sourceWidth, sourceHeight, 0, 0, sourceWidth, sourceHeight);
    if (cleanPackedAtlas) {
        let baseline = packedFootRows.get(key);
        if (baseline === undefined) {
            const { data } = paint.getImageData(0, 0, canvas.width, canvas.height);
            let point = canvas.width * canvas.height - 1;
            while (point > 0 && data[point * 4 + 3] < 130)
                point--;
            baseline = (Math.floor(point / canvas.width) + 1) / canvas.height;
            packedFootRows.set(key, baseline);
        }
        characterFootBaseline.set(canvas, baseline);
        cacheCharacterFrame(key, canvas);
        return canvas;
    }
    const pixels = paint.getImageData(0, 0, canvas.width, canvas.height);
    for (let i = 3; i < pixels.data.length; i += 4)
        if (pixels.data[i] < (generatedWalk ? 130 : 80))
            pixels.data[i] = 0;
    // Retain the connected kitten silhouette. Some older source poses spill a
    // paw from the following cell into this one; those islands must not flash.
    const count = canvas.width * canvas.height;
    const seen = new Uint8Array(count);
    const queue = new Int32Array(count);
    let largest = [];
    for (let start = 0; start < count; start++) {
        if (seen[start] || pixels.data[start * 4 + 3] === 0)
            continue;
        const component = [];
        let head = 0, tail = 1;
        queue[0] = start;
        seen[start] = 1;
        while (head < tail) {
            const point = queue[head++];
            component.push(point);
            const px = point % canvas.width, py = Math.floor(point / canvas.width);
            const neighbors = [px > 0 ? point - 1 : -1, px + 1 < canvas.width ? point + 1 : -1,
                py > 0 ? point - canvas.width : -1, py + 1 < canvas.height ? point + canvas.width : -1];
            for (const next of neighbors)
                if (next >= 0 && !seen[next] && pixels.data[next * 4 + 3] > 0) {
                    seen[next] = 1;
                    queue[tail++] = next;
                }
        }
        if (component.length > largest.length)
            largest = component;
    }
    const keep = new Uint8Array(count);
    let lowestOpaqueRow = 0;
    for (const point of largest) {
        keep[point] = 1;
        lowestOpaqueRow = Math.max(lowestOpaqueRow, Math.floor(point / canvas.width));
    }
    for (let point = 0; point < count; point++)
        if (!keep[point])
            pixels.data[point * 4 + 3] = 0;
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
function kittenMotionHeight(family, frame) {
    const size = KITTEN_SIZE[selectedCharacter];
    const keys = family === 'launch' || family === 'rise' || family === 'fall' ? size[family]
        : family === 'apex' ? [size.rise[3], size.fall[0]]
            : [size.fall[3], family === 'side-contact' ? size.side : family === 'underside-contact' ? size.underside
                    : family === 'boost-contact' ? size.boost : size.top, family === 'ground-land' ? size.land : size.launch[0]];
    const phase = frame / 63 * (keys.length - 1);
    const key = Math.min(keys.length - 2, Math.floor(phase));
    return keys[key] + (keys[key + 1] - keys[key]) * (phase - key);
}
function drawKittenFrame(x, y, vx, vy, grounded) {
    const useAir = animState === 'launch' || animState === 'rise' || animState === 'apex'
        || animState === 'fall' || animState === 'undersideContact' || animState === 'boostContact'
        || animState === 'land';
    const image = useAir ? kittenAirArt[selectedCharacter] : kittenPoseArt[selectedCharacter];
    if (!image.complete || !image.naturalWidth)
        return;
    const expandedWalk = animState === 'walk' && kittenWalkArt[selectedCharacter].naturalWidth === 1792
        && kittenWalkArt[selectedCharacter].naturalHeight === 1792;
    const walk = walkPoseBlend(groundTravel, expandedWalk ? 6 : 32, expandedWalk ? 64 : 4, expandedWalk);
    const airFamily = animState === 'launch' || animState === 'rise'
        || animState === 'apex' || animState === 'fall' ? animState
        : animState === 'groundLand' ? 'ground-land'
            : animState === 'boostContact' ? 'boost-contact'
                : animState === 'undersideContact' ? lastBellContactDirection === 'side'
                    ? 'side-contact' : 'underside-contact'
                    : animState === 'land' ? 'top-contact' : null;
    const airSheet = airFamily ? kittenMotionArt[selectedCharacter]?.[airFamily] : undefined;
    const expandedAir = !!airSheet?.complete && (airSheet.naturalWidth === 2000 && airSheet.naturalHeight === 1424
        || airSheet.naturalWidth === 1280 && airSheet.naturalHeight === 912);
    let frame;
    let lift = false;
    let nextFrame;
    let blend = 0;
    if (state === 'title' || (grounded && animState === 'idle')) {
        const pose = spritePoseBlend(elapsed * 5, 4, true);
        frame = pose.frame;
        nextFrame = pose.next;
        blend = pose.blend;
    }
    else if (animState === 'walk') {
        frame = expandedWalk ? walk.frame : 4 + walk.frame;
        nextFrame = expandedWalk ? walk.next : 4 + walk.next;
        blend = walk.blend;
    }
    else if (animState === 'crouch') {
        const pose = spritePoseBlend(animStateTime * 9, 2, true);
        frame = 8 + pose.frame;
        nextFrame = 8 + pose.next;
        blend = pose.blend;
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
        frame = pose.frame;
        nextFrame = pose.next;
        blend = pose.blend;
    }
    else if (animState === 'rise') {
        const pose = spritePoseBlend((620 - cat.vy) / 150, 4, false);
        frame = 4 + pose.frame;
        nextFrame = 4 + pose.next;
        blend = pose.blend;
    }
    else if (animState === 'apex')
        frame = 7;
    else if (animState === 'fall') {
        const pose = spritePoseBlend(Math.max(0, Math.min(1, (-120 - cat.vy) / 1780)) * 3, 4, false);
        frame = 8 + pose.frame;
        nextFrame = 8 + pose.next;
        blend = pose.blend;
    }
    else if (animState === 'land')
        frame = 12;
    else if (animState === 'groundLand')
        frame = 15;
    else if (animState === 'boostContact')
        frame = 14;
    else if (animState === 'undersideContact')
        frame = lastBellContactDirection === 'side' ? 12 : 13;
    else
        frame = grounded ? Math.floor(elapsed * 5) % 4 : 11;
    nextFrame ??= frame;
    const packed = expandedWalk || expandedAir;
    const spriteImage = lift ? kittenLiftArt : expandedWalk ? kittenWalkArt[selectedCharacter] : expandedAir ? airSheet : image;
    const size = KITTEN_SIZE[selectedCharacter];
    const paintedHeight = lift ? size.launch[3] : expandedAir && airFamily ? kittenMotionHeight(airFamily, frame)
        : expandedWalk ? size.walk : 100;
    // The generated atlas leaves different amounts of transparent space below
    // each pose. Anchor the visible paws to world ground, not the canvas edge.
    const launchGroundWeight = animState === 'launch'
        ? 1 - launchPhase(vy) : 0;
    const poseTop = (cell) => {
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
        ctx.drawImage(spriteImage, frame % 8 * sw, Math.floor(frame / 8) * sh, sw, sh, -w / 2, -paintedHeight / 2 - 20, w, paintedHeight);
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
    }
    else {
        ctx.drawImage(sprite, left, top, paintedWidth, paintedHeight);
    }
    ctx.restore();
}
function drawCat(x, y, vx, vy) {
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
    }
    else {
        drawFallbackCat(x, y, vx, vy);
    }
}
// Part of the single main.js extension bundle.
function decimalLines(value, font, maxWidth) {
    ctx.save();
    ctx.font = font;
    const groups = formatScore(value).split(',');
    const lines = [];
    let line = groups.shift() || '0';
    for (const group of groups) {
        const candidate = `${line},${group}`;
        if (ctx.measureText(candidate).width > maxWidth) {
            lines.push(`${line},`);
            line = group;
        }
        else
            line = candidate;
    }
    lines.push(line);
    ctx.restore();
    return lines;
}
function drawDecimal(value, x, y, maxWidth, font, lineHeight, align = 'left') {
    const lines = decimalLines(value, font, maxWidth);
    ctx.font = font;
    ctx.textAlign = align;
    for (const line of lines) {
        ctx.fillText(line, x, y);
        y += lineHeight;
    }
    return y;
}
function drawHUD() {
    ctx.save();
    const visibleWidth = width;
    const compact = visibleWidth <= 640;
    const labelX = 18, valueX = compact ? 79 : 92;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(2,12,22,.95)';
    ctx.shadowColor = 'rgba(1,9,18,.88)';
    ctx.shadowBlur = 6;
    const hudLine = (label, value, y) => {
        ctx.font = compact ? '800 12px ui-rounded, system-ui, sans-serif' : '800 14px ui-rounded, system-ui, sans-serif';
        ctx.strokeText(label, labelX, y);
        ctx.fillStyle = '#fff';
        ctx.fillText(label, labelX, y);
        const rowValueX = Math.max(valueX, labelX + ctx.measureText(label).width + 12);
        ctx.font = compact ? '800 15px ui-rounded, system-ui, sans-serif' : '800 17px ui-rounded, system-ui, sans-serif';
        ctx.strokeText(value, rowValueX, y, Math.max(90, visibleWidth - rowValueX - 180));
        ctx.fillText(value, rowValueX, y, Math.max(90, visibleWidth - rowValueX - 180));
    };
    hudLine('SCORE', formatScore(score), 27);
    hudLine(`${selectedMode.toUpperCase()} BEST${bestIsApproximate() ? '*' : ''}`, formatScore(bestForMode()), 51);
    if (selectedMode === 'expedition') {
        const goals = expeditionGoals();
        const target = goals[Math.min(2, expeditionStage)];
        ctx.font = '700 11px ui-rounded, system-ui, sans-serif';
        const progress = `STAGE ${Math.min(3, expeditionStage + 1)}/3 · ${Math.max(0, Math.ceil(target - highestY)).toLocaleString()} TO GO`;
        ctx.strokeText(progress, labelX, 73);
        ctx.fillText(progress, labelX, 73);
    }
    if (messageTimer > 0) {
        ctx.globalAlpha = Math.min(1, messageTimer * 1.8);
        ctx.textAlign = 'center';
        ctx.font = '800 24px ui-rounded, system-ui, sans-serif';
        ctx.fillStyle = themeMeta().accent;
        ctx.fillText(message, visibleWidth / 2, Math.max(170, height * 0.23), Math.max(230, visibleWidth - 32));
        ctx.globalAlpha = 1;
    }
    // The compact shortcut stays readable over every sky; the full guide is in Settings.
    const controlsX = visibleWidth - 18;
    const controlsY = 38;
    ctx.textAlign = 'right';
    ctx.font = '700 13px ui-rounded, system-ui, sans-serif';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(2,12,22,.95)';
    ctx.shadowColor = 'rgba(1,9,18,.8)';
    ctx.shadowBlur = 5;
    const controls = `${selectedMode.toUpperCase()} · N Settings`;
    ctx.strokeText(controls, controlsX, controlsY);
    ctx.fillStyle = '#fffdf5';
    ctx.fillText(controls, controlsX, controlsY);
    menuRect = { x: controlsX - Math.max(130, ctx.measureText(controls).width) - 5,
        y: controlsY - 17, w: Math.max(130, ctx.measureText(controls).width) + 5, h: 24 };
    ctx.restore();
}
function drawTitle() {
    ctx.save();
    const cx = width / 2;
    const meta = themeMeta();
    const compact = height < 680;
    ctx.textAlign = 'center';
    const top = compact ? 42 : 48;
    ctx.fillStyle = '#f4fbff';
    ctx.font = `800 ${Math.min(compact ? 44 : 58, width * 0.058)}px ui-rounded, system-ui, sans-serif`;
    ctx.fillText('CATS OF THE CHANGING SKY', cx, top, width - 28);
    ctx.font = `500 ${compact ? 13 : 16}px ui-rounded, system-ui, sans-serif`;
    ctx.fillStyle = 'rgba(240,248,252,.88)';
    ctx.fillText('Choose a season and a play mode.', cx, top + (compact ? 23 : 30));
    const gap = compact ? 8 : 14;
    const cardW = Math.max(112, Math.min(205, (width - (compact ? 40 : 90) - gap * 3) / 4));
    const cardH = compact ? 82 : 108;
    const totalW = cardW * 4 + gap * 3;
    const sx = (width - totalW) / 2;
    const themeY = top + (compact ? 39 : 52);
    themeCardRects = [];
    THEME_ORDER.forEach((theme, i) => {
        const x = sx + i * (cardW + gap);
        themeCardRects.push({ theme, rect: { x, y: themeY, w: cardW, h: cardH } });
        const sel = theme === selectedTheme;
        ctx.fillStyle = sel ? 'rgba(255,255,255,.16)' : 'rgba(5,19,32,.48)';
        ctx.beginPath();
        ctx.roundRect(x, themeY, cardW, cardH, 17);
        ctx.fill();
        ctx.strokeStyle = sel ? THEME_META[theme].accent : 'rgba(255,255,255,.16)';
        ctx.lineWidth = sel ? 3 : 1.2;
        ctx.stroke();
        drawThemeIcon(theme, x + cardW / 2, themeY + (compact ? 22 : 30), (sel ? 0.96 : 0.86) * (compact ? 0.76 : 1));
        ctx.fillStyle = '#fff';
        ctx.font = '700 17px ui-rounded, system-ui, sans-serif';
        ctx.fillText(THEME_META[theme].label, x + cardW / 2, themeY + (compact ? 52 : 68));
        ctx.font = '500 11px ui-rounded, system-ui, sans-serif';
        ctx.fillStyle = 'rgba(235,246,250,.80)';
        ctx.fillText(`${THEME_META[theme].normal} • ${THEME_META[theme].airborne}`, x + cardW / 2, themeY + (compact ? 72 : 89), cardW - 12);
    });
    const modeY = themeY + cardH + (compact ? 8 : 16);
    const modeW = Math.min(205, (width - 52 - 20) / 3);
    const modeH = compact ? 48 : 62;
    modeCardRects = [];
    const modes = [
        { mode: 'classic', title: 'CLASSIC', desc: 'Miss the chain and eventually land.' },
        { mode: 'zen', title: 'ZEN', desc: 'Land safely and launch again. Keep your score.' },
        { mode: 'expedition', title: 'EXPEDITION', desc: 'Reach a seasonal summit with checkpoints.' },
    ];
    modes.forEach((m, i) => {
        const x = cx - (modeW * 3 + 20) / 2 + i * (modeW + 10);
        modeCardRects.push({ mode: m.mode, rect: { x, y: modeY, w: modeW, h: modeH } });
        const sel = selectedMode === m.mode;
        ctx.fillStyle = sel ? seasonPanelFill(0.72) : 'rgba(5,19,32,.42)';
        ctx.beginPath();
        ctx.roundRect(x, modeY, modeW, modeH, 16);
        ctx.fill();
        ctx.strokeStyle = sel ? meta.accent : 'rgba(255,255,255,.14)';
        ctx.lineWidth = sel ? 2.5 : 1;
        ctx.stroke();
        ctx.fillStyle = sel ? meta.accent : '#f0f7fa';
        ctx.font = '800 16px ui-rounded, system-ui, sans-serif';
        ctx.fillText(m.title, x + modeW / 2, modeY + (compact ? 19 : 23));
        ctx.fillStyle = 'rgba(231,244,250,.78)';
        ctx.font = '500 11px ui-rounded, system-ui, sans-serif';
        ctx.fillText(m.desc, x + modeW / 2, modeY + (compact ? 37 : 44), modeW - 14);
    });
    const panelW = Math.min(720, width - 70);
    const panelH = compact ? 86 : 128;
    const panelX = cx - panelW / 2;
    const panelY = modeY + modeH + (compact ? 8 : 16);
    ctx.fillStyle = seasonPanelFill(0.56);
    ctx.beginPath();
    ctx.roundRect(panelX, panelY, panelW, panelH, 20);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.12)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = meta.accent;
    ctx.font = `800 ${compact ? 18 : 21}px ui-rounded, system-ui, sans-serif`;
    ctx.fillText(`${meta.label.toUpperCase()} • ${selectedMode.toUpperCase()}`, cx, panelY + (compact ? 23 : 30));
    ctx.fillStyle = 'rgba(231,244,250,.84)';
    ctx.font = '500 13px ui-rounded, system-ui, sans-serif';
    ctx.fillText(meta.subtitle, cx, panelY + (compact ? 44 : 52), panelW - 18);
    ctx.fillText(`${meta.normal} / ${meta.medium} / ${meta.strong} • ${meta.airborne} multiplier boost`, cx, panelY + (compact ? 66 : 75), panelW - 18);
    if (!compact)
        ctx.fillText('A/D or ←/→ changes season • W/S or ↑/↓ changes mode • L opens scores', cx, panelY + 98);
    const startY = panelY + panelH + (compact ? 8 : 14);
    titleStartRect = { x: cx - 136, y: startY, w: 272, h: compact ? 38 : 44 };
    ctx.fillStyle = meta.accent;
    ctx.beginPath();
    ctx.roundRect(titleStartRect.x, titleStartRect.y, titleStartRect.w, titleStartRect.h, 16);
    ctx.fill();
    ctx.fillStyle = '#0c1a24';
    ctx.font = '800 17px ui-rounded, system-ui, sans-serif';
    ctx.fillText(selectedArtLoading() ? 'LOADING ART' : 'START CLIMB', cx, startY + (compact ? 25 : 28));
    ctx.font = '600 12px ui-rounded, system-ui, sans-serif';
    ctx.fillStyle = 'rgba(231,244,250,.74)';
    const bestLabel = `Best ${formatScore(bestForMode())} • Space / Enter / click to start`;
    ctx.fillText(formatScore(bestForMode()).length <= 24 && ctx.measureText(bestLabel).width <= width - 30
        ? bestLabel : 'Best on score board • Space / Enter / click to start', cx, startY + (compact ? 56 : 64));
    ctx.restore();
}
function drawThemeIcon(theme, x, y, scale) {
    const art = interactionAssets[theme];
    if (art) {
        const frame = OBJECT_BOUNDS[theme][0];
        const iconH = 43 * scale;
        const iconW = iconH * frame.w / frame.h;
        ctx.drawImage(art.objects, frame.x, frame.y, frame.w, frame.h, x - iconW / 2, y - iconH / 2, iconW, iconH);
        return;
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    if (theme === 'winter') {
        ctx.fillStyle = '#f2d072';
        ctx.beginPath();
        ctx.moveTo(-10, -14);
        ctx.quadraticCurveTo(-18, -2, -14, 10);
        ctx.quadraticCurveTo(0, 18, 14, 10);
        ctx.quadraticCurveTo(18, -2, 10, -14);
        ctx.quadraticCurveTo(0, -19, -10, -14);
        ctx.fill();
        ctx.fillStyle = '#ffeec0';
        ctx.beginPath();
        ctx.arc(0, 12, 5, 0, TAU);
        ctx.fill();
    }
    else if (theme === 'spring') {
        ctx.fillStyle = '#77ccef';
        ctx.beginPath();
        ctx.moveTo(0, -18);
        ctx.quadraticCurveTo(12, -4, 10, 10);
        ctx.quadraticCurveTo(0, 22, -10, 10);
        ctx.quadraticCurveTo(-12, -4, 0, -18);
        ctx.fill();
        ctx.fillStyle = '#ffd8ef';
        for (let i = 0; i < 5; i++) {
            const a = i / 5 * TAU;
            ctx.beginPath();
            ctx.ellipse(Math.cos(a) * 16, Math.sin(a) * 16, 6, 3.5, a, 0, TAU);
            ctx.fill();
        }
        ctx.fillStyle = '#ffef8e';
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, TAU);
        ctx.fill();
    }
    else if (theme === 'summer') {
        for (let i = 0; i < 12; i++) {
            const a = i / 12 * TAU;
            ctx.fillStyle = '#ffd34a';
            ctx.beginPath();
            ctx.ellipse(Math.cos(a) * 13, Math.sin(a) * 13, 7, 3, a, 0, TAU);
            ctx.fill();
        }
        ctx.fillStyle = '#6d4518';
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, TAU);
        ctx.fill();
    }
    else {
        ctx.fillStyle = '#ec8b2f';
        ctx.beginPath();
        ctx.ellipse(0, 4, 18, 15, 0, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#9a5419';
        ctx.lineWidth = 2;
        for (let i = -1; i <= 1; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 6, -7);
            ctx.quadraticCurveTo(i * 3, 4, i * 6, 15);
            ctx.stroke();
        }
        ctx.fillStyle = '#131313';
        ctx.beginPath();
        ctx.moveTo(-10, -2);
        ctx.quadraticCurveTo(-24, -10, -32, -2);
        ctx.quadraticCurveTo(-20, 2, -10, -2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-8, 2);
        ctx.quadraticCurveTo(-22, 12, -28, 10);
        ctx.quadraticCurveTo(-18, 6, -8, 2);
        ctx.fill();
    }
    ctx.restore();
}
function drawReady() {
    ctx.save();
    ctx.fillStyle = 'rgba(1,8,14,.22)';
    ctx.fillRect(0, 0, width, height);
    const cx = width / 2;
    const compact = height < 680;
    const cy = height * 0.27;
    const meta = themeMeta();
    const panelW = Math.min(690, width - 36);
    ctx.fillStyle = 'rgba(3,15,27,.78)';
    ctx.beginPath();
    ctx.roundRect(cx - panelW / 2, cy - 43, panelW, selectedMode === 'classic' ? 190 : 212, 22);
    ctx.fill();
    ctx.strokeStyle = meta.accent;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f4fbff';
    ctx.font = `800 ${Math.min(compact ? 35 : 46, width * 0.05)}px ui-rounded, system-ui, sans-serif`;
    ctx.fillText(`${meta.label.toUpperCase()} CLIMB READY`, cx, cy, panelW - 26);
    ctx.font = '600 16px ui-rounded, system-ui, sans-serif';
    ctx.fillStyle = meta.accent;
    ctx.fillText('Press SPACE / ENTER or click to make the first leap.', cx, cy + 38, panelW - 26);
    ctx.font = '500 13px ui-rounded, system-ui, sans-serif';
    ctx.fillStyle = 'rgba(218,241,249,.78)';
    ctx.fillText('Move before launch if you want to line up the first object.', cx, cy + 63, panelW - 26);
    ctx.fillText('During the run: A/D or ←/→, or simply steer with the mouse.', cx, cy + 86, panelW - 26);
    ctx.fillText(`${meta.normal} = normal • ${meta.medium} = boost • ${meta.strong} = stronger boost`, cx, cy + 109, panelW - 26);
    ctx.fillText(`${meta.airborne} raises the multiplier and gives a recovery launch.`, cx, cy + 132, panelW - 26);
    if (selectedMode === 'zen')
        ctx.fillText('ZEN MODE: land safely, keep your score, then launch again.', cx, cy + 155, panelW - 26);
    if (selectedMode === 'expedition')
        ctx.fillText('EXPEDITION: reach the summit. Two base camps save your climb.', cx, cy + 155, panelW - 26);
    ctx.restore();
}
function drawZenGrounded() {
    const panelW = Math.min(520, width - 40);
    const panelY = Math.max(125, height * 0.30);
    ctx.save();
    ctx.fillStyle = 'rgba(3,15,27,.82)';
    ctx.beginPath();
    ctx.roundRect(width / 2 - panelW / 2, panelY, panelW, 100, 18);
    ctx.fill();
    ctx.strokeStyle = themeMeta().accent;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f4fbff';
    ctx.font = '800 25px ui-rounded, system-ui, sans-serif';
    ctx.fillText(`${CHARACTER_META[selectedCharacter].name.toUpperCase()} LANDED`, width / 2, panelY + 37, panelW - 26);
    ctx.fillStyle = themeMeta().accent;
    ctx.font = '600 14px ui-rounded, system-ui, sans-serif';
    ctx.fillText('Score kept. Click, Space, or Enter to launch again.', width / 2, panelY + 70, panelW - 26);
    ctx.restore();
}
function drawExpeditionCheckpoint() {
    const w = Math.min(510, width - 36);
    const x = width / 2 - w / 2;
    const y = Math.max(135, height * 0.25);
    ctx.save();
    ctx.fillStyle = 'rgba(3,16,28,.88)';
    ctx.beginPath();
    ctx.roundRect(x, y, w, 124, 18);
    ctx.fill();
    ctx.strokeStyle = themeMeta().accent;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5fbff';
    ctx.font = '800 23px ui-rounded, system-ui, sans-serif';
    ctx.fillText(expeditionCheckpointY > 0 ? 'BASE CAMP REACHED' : 'BACK AT THE TRAILHEAD', width / 2, y + 35, w - 24);
    ctx.font = '600 13px ui-rounded, system-ui, sans-serif';
    ctx.fillStyle = themeMeta().accent;
    ctx.fillText(`Checkpoint ${Math.min(2, expeditionStage)} of 2  ·  ${expeditionGoalName()}`, width / 2, y + 65, w - 24);
    ctx.fillStyle = '#e8f7ff';
    ctx.fillText('Score kept. Multiplier restarts at x1.', width / 2, y + 89, w - 24);
    ctx.fillText('Click, Space, or Enter to climb again.', width / 2, y + 109, w - 24);
    ctx.restore();
}
function drawExpeditionComplete() {
    const endingAge = Math.max(0, elapsed - expeditionEndingAt);
    const reveal = Math.min(1, endingAge / 0.7);
    const w = Math.min(600, width - 40);
    const h = 250;
    const x = width / 2 - w / 2;
    const y = height / 2 - h / 2;
    ctx.save();
    ctx.fillStyle = 'rgba(1,8,16,.65)';
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = reveal;
    ctx.fillStyle = 'rgba(5,21,35,.93)';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 22);
    ctx.fill();
    ctx.strokeStyle = themeMeta().accent;
    ctx.lineWidth = 2;
    ctx.stroke();
    const glow = ctx.createRadialGradient(width / 2, y + 70, 5, width / 2, y + 70, 120);
    glow.addColorStop(0, themeMeta().accent + '55');
    glow.addColorStop(1, themeMeta().accent + '00');
    ctx.fillStyle = glow;
    ctx.fillRect(x, y, w, 150);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f4fbff';
    ctx.font = '800 30px ui-rounded, system-ui, sans-serif';
    ctx.fillText('EXPEDITION COMPLETE', width / 2, y + 50, w - 26);
    const finale = {
        winter: `${CHARACTER_META[selectedCharacter].name} reaches the Winter Crown beyond the aurora.`,
        spring: `${CHARACTER_META[selectedCharacter].name} reaches the Spring Crown beyond the blossom sky.`,
        summer: `${CHARACTER_META[selectedCharacter].name} reaches the Summer Crown beyond the sapphire clouds.`,
        autumn: `${CHARACTER_META[selectedCharacter].name} reaches the Autumn Crown beyond the copper stars.`,
        'starlight-eve': `${CHARACTER_META[selectedCharacter].name} reaches the Starlight Crown above the harbor.`,
        'great-egg-hunt': `${CHARACTER_META[selectedCharacter].name} reaches the Conservatory Crown beyond the clouds.`,
        'fireworks-fair': `${CHARACTER_META[selectedCharacter].name} reaches the Coastal Crown above the fair.`,
        'moonlit-masquerade': `${CHARACTER_META[selectedCharacter].name} reaches the Moonlit Crown beyond the oak.`,
        'great-yarn-tangle': `${CHARACTER_META[selectedCharacter].name} reaches the Starry Loom.`,
        'turtleback-world': `${CHARACTER_META[selectedCharacter].name} sees the great turtle and the horizon.`,
        'cat-lockup-expedition': `${CHARACTER_META[selectedCharacter].name} reaches the Freedom Gate.`,
        'moonlit-aquarium': `${CHARACTER_META[selectedCharacter].name} reaches the moonlit aquarium rim.`,
    };
    ctx.fillStyle = themeMeta().accent;
    ctx.font = '600 15px ui-rounded, system-ui, sans-serif';
    ctx.fillText(finale[selectedTheme], width / 2, y + 81, w - 28);
    ctx.fillStyle = '#f4fbff';
    const scoreEnd = drawDecimal(score, width / 2, y + 121, w - 40, formatScore(score).length > 48 ? '700 16px ui-rounded, system-ui, sans-serif' : '800 27px ui-rounded, system-ui, sans-serif', formatScore(score).length > 48 ? 20 : 31, 'center');
    ctx.font = '600 12px ui-rounded, system-ui, sans-serif';
    ctx.fillText(`${bellCount} objects  ·  x${multiplier} final multiplier  ·  ${expeditionRetries} retries`, width / 2, scoreEnd + 10, w - 28);
    ctx.fillText(`${formatScore(scoreBase)} base + ${formatScore(scoreMultiplierBonus)} multiplier bonus`, width / 2, scoreEnd + 28, w - 28);
    ctx.fillStyle = themeMeta().accent;
    ctx.font = '700 13px ui-rounded, system-ui, sans-serif';
    ctx.fillText('SPACE / ENTER / CLICK TO TRY AGAIN  ·  L SCORES', width / 2, y + h - 23, w - 24);
    ctx.globalAlpha = 1;
    menuRect = { x: width - 101, y: 18, w: 83, h: 36 };
    ctx.fillStyle = '#f3fbff';
    ctx.beginPath();
    ctx.roundRect(menuRect.x, menuRect.y, menuRect.w, menuRect.h, 10);
    ctx.fill();
    ctx.fillStyle = '#081c2c';
    ctx.font = '800 12px ui-rounded, system-ui, sans-serif';
    ctx.fillText('MENU · Esc', menuRect.x + menuRect.w / 2, menuRect.y + 23);
    ctx.restore();
}
function drawPaused() {
    ctx.save();
    ctx.fillStyle = 'rgba(1,8,14,.48)';
    ctx.fillRect(0, 0, width, height);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f4fbff';
    ctx.font = `800 ${Math.min(44, width * 0.05)}px ui-rounded, system-ui, sans-serif`;
    ctx.fillText('PAUSED', width / 2, height / 2 - 10);
    ctx.font = '600 16px ui-rounded, system-ui, sans-serif';
    ctx.fillStyle = 'rgba(225,244,251,.85)';
    ctx.fillText('Press P to continue', width / 2, height / 2 + 24);
    ctx.restore();
}
function drawGameOver() {
    ctx.save();
    ctx.fillStyle = 'rgba(1,8,14,.58)';
    ctx.fillRect(0, 0, width, height);
    menuRect = { x: width - 101, y: 18, w: 83, h: 36 };
    ctx.fillStyle = '#f3fbff';
    ctx.beginPath();
    ctx.roundRect(menuRect.x, menuRect.y, menuRect.w, menuRect.h, 10);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#081c2c';
    ctx.font = '800 12px ui-rounded, system-ui, sans-serif';
    ctx.fillText('MENU · Esc', menuRect.x + menuRect.w / 2, menuRect.y + 23);
    const cx = width / 2;
    const cy = height / 2;
    const meta = themeMeta();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f4fbff';
    ctx.font = `800 ${Math.min(54, width * 0.065)}px ui-rounded, system-ui, sans-serif`;
    ctx.fillText(`${CHARACTER_META[selectedCharacter].name.toUpperCase()} LANDED`, cx, cy - 102, width - 48);
    ctx.fillStyle = '#f4fbff';
    const longScore = formatScore(score).length > 55 || formatScore(bestForMode()).length > 55;
    let nextY = drawDecimal(score, cx, cy - 57, width - 64, longScore ? '700 17px ui-rounded, system-ui, sans-serif' : '800 30px ui-rounded, system-ui, sans-serif', longScore ? 21 : 34, 'center');
    ctx.fillStyle = 'rgba(225,244,251,.82)';
    ctx.font = '600 13px ui-rounded, system-ui, sans-serif';
    ctx.fillText(`${bellCount} objects  •  ${mothCount} ${meta.airborne.toLowerCase()}${mothCount === 1 ? '' : 's'}  •  multiplier x${multiplier}`, cx, nextY + 3);
    ctx.fillText(`${formatScore(scoreBase)} base + ${formatScore(scoreMultiplierBonus)} multiplier bonus`, cx, nextY + 23, width - 48);
    ctx.fillText(`${selectedMode.toUpperCase()} BEST${bestIsApproximate() ? ' · APPROX.' : ''}`, cx, nextY + 44);
    ctx.fillStyle = '#f4fbff';
    nextY = drawDecimal(bestForMode(), cx, nextY + 63, width - 64, longScore ? '600 13px ui-rounded, system-ui, sans-serif' : '600 15px ui-rounded, system-ui, sans-serif', longScore ? 16 : 18, 'center');
    ctx.font = '700 16px ui-rounded, system-ui, sans-serif';
    ctx.fillStyle = meta.accent;
    ctx.fillText('SPACE / ENTER / CLICK TO RETRY  ·  ESC FOR SEASONS', cx, nextY + 20, width - 40);
    ctx.restore();
}
function drawScoreboard() {
    ctx.save();
    const w = Math.min(820, width - 32);
    const h = Math.min(680, height - 24);
    const x = width / 2 - w / 2;
    const y = height / 2 - h / 2;
    ctx.fillStyle = 'rgba(3,10,18,.98)';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 22);
    ctx.fill();
    ctx.strokeStyle = themeMeta().accent;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f5fbff';
    ctx.font = '800 23px ui-rounded, system-ui, sans-serif';
    ctx.fillText('SCORE BOARD', x + 20, y + 35);
    scoreboardModeRects = [];
    const tabWidth = w < 650 ? 86 : 104;
    for (const [i, mode] of GAME_MODES.entries()) {
        const rect = { x: x + w - 20 - (tabWidth * 3 + 12) + i * (tabWidth + 6), y: y + 16, w: tabWidth, h: 29 };
        scoreboardModeRects.push({ mode, rect });
        ctx.fillStyle = scoreboardMode === mode ? themeMeta().accent : 'rgba(255,255,255,.10)';
        ctx.beginPath();
        ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 8);
        ctx.fill();
        ctx.fillStyle = scoreboardMode === mode ? '#071722' : '#eaf5fb';
        ctx.font = '700 12px ui-rounded, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(mode.toUpperCase(), rect.x + rect.w / 2, rect.y + 20, rect.w - 8);
        ctx.textAlign = 'left';
    }
    ctx.fillStyle = 'rgba(225,240,248,.75)';
    ctx.font = '600 12px ui-rounded, system-ui, sans-serif';
    ctx.fillText(`${scoreboardMode.toUpperCase()} STANDARD BEST${bestIsApproximate(scoreboardMode) ? ' · APPROXIMATE LEGACY VALUE' : ''}`, x + 22, y + 67);
    ctx.fillStyle = '#f4fbff';
    let contentY = drawDecimal(bestForMode(scoreboardMode), x + 22, y + 88, w - 44, '700 17px ui-rounded, system-ui, sans-serif', 20);
    if (scoreboardMode === selectedMode) {
        ctx.fillStyle = 'rgba(225,240,248,.75)';
        ctx.font = '600 12px ui-rounded, system-ui, sans-serif';
        ctx.fillText(`CURRENT · ${selectedTheme.toUpperCase()} · ${bellCount} BOUNCES · x${multiplier}`, x + 22, contentY + 8);
        ctx.fillStyle = '#f4fbff';
        contentY = drawDecimal(score, x + 22, contentY + 29, w - 44, '600 15px ui-rounded, system-ui, sans-serif', 18);
    }
    if (legacyBest && legacyBest.score > 0n) {
        ctx.fillStyle = 'rgba(225,240,248,.68)';
        ctx.font = '600 11px ui-rounded, system-ui, sans-serif';
        ctx.fillText(`LEGACY BEST · MODE UNKNOWN${legacyBest.approximate ? ' · APPROXIMATE' : ''}`, x + 22, contentY + 5);
        ctx.fillStyle = '#f4fbff';
        contentY = drawDecimal(legacyBest.score, x + 22, contentY + 23, w - 44, '600 13px ui-rounded, system-ui, sans-serif', 16);
    }
    const listTop = contentY + 20;
    const listHeight = Math.max(70, y + h - 58 - listTop);
    const rows = scoreHistory.filter(r => r.mode === scoreboardMode)
        .sort((a, b) => a.score === b.score ? b.at - a.at : a.score > b.score ? -1 : 1);
    const rowHeight = (r) => 49 + decimalLines(r.score, '700 17px ui-rounded, system-ui, sans-serif', w - 66).length * 20;
    const pages = [[]];
    let used = 0;
    rows.forEach((record, rank) => {
        const rh = rowHeight(record);
        if (used + rh > listHeight && pages.at(-1).length) {
            pages.push([]);
            used = 0;
        }
        pages.at(-1).push({ record, rank: rank + 1 });
        used += rh;
    });
    scoreboardPageCount = pages.length;
    scoreboardPage = Math.max(0, Math.min(scoreboardPage, pages.length - 1));
    let rowY = listTop;
    for (const { record, rank } of pages[scoreboardPage]) {
        const rh = rowHeight(record);
        ctx.fillStyle = rank === 1 ? 'rgba(255,255,255,.11)' : 'rgba(255,255,255,.06)';
        ctx.beginPath();
        ctx.roundRect(x + 18, rowY, w - 36, rh - 5, 10);
        ctx.fill();
        ctx.fillStyle = themeMeta().accent;
        ctx.font = '700 12px ui-rounded, system-ui, sans-serif';
        ctx.fillText(`#${rank}  ${record.equipped ? 'EQUIPPED' : 'STANDARD'}  ·  ${record.theme.toUpperCase()}  ·  ${record.bounces} BOUNCES  ·  x${record.multiplier}${record.retries !== undefined ? `  ·  ${record.retries} RETRIES` : ''}${record.approximate ? '  ·  LEGACY APPROX.' : ''}`, x + 30, rowY + 19, w - 56);
        ctx.fillStyle = '#f5fbff';
        drawDecimal(record.score, x + 30, rowY + 43, w - 66, '700 17px ui-rounded, system-ui, sans-serif', 20);
        rowY += rh;
    }
    if (!rows.length) {
        ctx.fillStyle = 'rgba(225,240,248,.72)';
        ctx.font = '500 13px ui-rounded, system-ui, sans-serif';
        ctx.fillText('Finish a run to add a score for this mode.', x + 24, listTop + 27);
    }
    scoreboardPrevRect = { x: x + 18, y: y + h - 43, w: 55, h: 29 };
    scoreboardNextRect = { x: x + w - 73, y: y + h - 43, w: 55, h: 29 };
    for (const [label, rect] of [['◀', scoreboardPrevRect], ['▶', scoreboardNextRect]]) {
        ctx.fillStyle = 'rgba(255,255,255,.13)';
        ctx.beginPath();
        ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 8);
        ctx.fill();
        ctx.fillStyle = '#f5fbff';
        ctx.font = '700 16px ui-rounded, system-ui, sans-serif';
        ctx.fillText(label, rect.x + 20, rect.y + 21);
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(225,240,248,.8)';
    ctx.font = '600 11px ui-rounded, system-ui, sans-serif';
    ctx.fillText(`PAGE ${scoreboardPage + 1} / ${scoreboardPageCount}  ·  L CLOSE  ·  ↑/↓ PAGE  ·  ←/→ MODE`, width / 2, y + h - 23, w - 155);
    ctx.restore();
}
const ACHIEVEMENTS = [
    { id: 'bells', title: 'Bell Ringer', detail: 'Bells struck', targets: [50, 400, 2000] },
    { id: 'chain', title: 'One Long Song', detail: 'Bells in one launch', targets: [6, 12, 24] },
    { id: 'score', title: 'Sky Star', detail: 'Best run score', targets: [25000, 250000, 1000000] },
    { id: 'height', title: 'Cloud Climber', detail: 'Highest altitude', targets: [5000, 20000, 42000] },
    { id: 'airborne', title: 'Airborne Friends', detail: 'Airborne catches', targets: [5, 50, 250] },
    { id: 'crates', title: 'Curious Paws', detail: 'Mystery crates opened', targets: [5, 25, 100] },
    { id: 'cats', title: 'Cat Company', detail: 'Different cats played', targets: [2, 3, 4] },
    { id: 'fish', title: 'Fish Finder', detail: 'Fish earned', targets: [100, 750, 3000] },
    { id: 'wallet', title: 'Fish Keeper', detail: 'Most fish held', targets: [150, 600, 2000] },
    { id: 'runs', title: 'Nine Lives', detail: 'Runs started', targets: [10, 50, 200] },
    { id: 'yarn', title: 'Yarn Explorer', detail: 'Yarn Tangle runs', targets: [5, 25, 100] },
    { id: 'turtle', title: 'Turtleback Traveler', detail: 'Turtleback runs', targets: [5, 25, 100] },
    { id: 'lockup', title: 'Freedom Finder', detail: 'Cat Lockup runs', targets: [5, 25, 100] },
    { id: 'aquarium', title: 'Moonlit Diver', detail: 'Aquarium runs', targets: [5, 25, 100] },
    { id: 'worlds', title: 'World Collector', detail: 'Worlds unlocked with fish', targets: [3, 6, 8] },
    { id: 'winter', title: 'Snow Walker', detail: 'Winter runs', targets: [5, 25, 100] },
    { id: 'spring', title: 'Blossom Walker', detail: 'Spring runs', targets: [5, 25, 100] },
    { id: 'summer', title: 'Sun Walker', detail: 'Summer runs', targets: [5, 25, 100] },
    { id: 'autumn', title: 'Leaf Walker', detail: 'Autumn runs', targets: [5, 25, 100] },
    { id: 'launches', title: 'Constellation Trail', detail: 'Launches', targets: [20, 150, 750] },
    { id: 'gear', title: 'Well Equipped', detail: 'Permanent gear owned', targets: [3, 5, 6] },
    { id: 'zen', title: 'Soft Landing', detail: 'Safe Zen landings', targets: [10, 50, 200] },
    { id: 'camps', title: 'Camp Light', detail: 'Expedition camps reached', targets: [5, 25, 100] },
    { id: 'modes', title: 'Many Paths', detail: 'Different world/mode routes played', targets: [4, 12, 24] },
    { id: 'summits', title: 'Summit Crown', detail: 'Expeditions finished', targets: [1, 5, 25] },
];
const ACHIEVEMENT_KEY = 'cats-changing-sky-achievements-v1';
// Preserve tiers earned under the first beta's easier targets when upgrading a save.
const LEGACY_TARGETS = {
    bells: [25, 250, 1500], chain: [3, 6, 12], score: [10000, 100000, 1000000],
    height: [1000, 14000, 42000], crates: [1, 10, 50], fish: [25, 250, 1000],
    wallet: [25, 100, 500], runs: [1, 25, 100],
    yarn: [1, 10, 50], turtle: [1, 10, 50], lockup: [1, 10, 50], aquarium: [1, 10, 50],
    worlds: [1, 4, 8], winter: [1, 10, 50], spring: [1, 10, 50],
    summer: [1, 10, 50], autumn: [1, 10, 50], launches: [10, 100, 500],
    gear: [1, 3, 6], zen: [1, 25, 100], camps: [1, 10, 50], modes: [1, 2, 3],
};
function loadAchievements() {
    try {
        return decodeAchievements(localStorage.getItem(ACHIEVEMENT_KEY) || 'null');
    }
    catch {
        return { version: 2, values: {}, earnedTiers: {}, seenCats: [], seenModes: [] };
    }
}
function decodeAchievements(text, strict = false) {
    const raw = JSON.parse(text);
    if (!raw || (raw.version !== 1 && raw.version !== 2) || typeof raw.values !== 'object' || raw.values === null)
        throw Error('Unsupported or invalid achievement save.');
    if (strict) {
        const counts = (map, max) => !!map && typeof map === 'object' && !Array.isArray(map)
            && Object.entries(map).every(([id, n]) => ACHIEVEMENTS.some(a => a.id === id) && validCount(n) && n <= max);
        const validRoute = (id) => GAME_MODES.some(mode => (raw.version === 1 && id === mode) || THEME_ORDER.some(theme => id === `${theme}:${mode}`));
        if (!counts(raw.values, Number.MAX_SAFE_INTEGER) || (raw.version === 2 && !counts(raw.earnedTiers, 3)) ||
            (raw.seenCats !== undefined && (!Array.isArray(raw.seenCats) || raw.seenCats.some((id) => !CHARACTER_ORDER.includes(id)))) ||
            (raw.seenModes !== undefined && (!Array.isArray(raw.seenModes) || !raw.seenModes.every(validRoute)))) {
            throw Error('Invalid achievement data.');
        }
    }
    const values = {};
    const earnedTiers = {};
    for (const def of ACHIEVEMENTS) {
        const value = raw.values[def.id];
        const savedValue = Number.isSafeInteger(value) && value >= 0 ? value : 0;
        values[def.id] = raw.version === 1 && def.id === 'modes' ? 0 : savedValue;
        const oldTargets = raw.version === 1 ? LEGACY_TARGETS[def.id] || def.targets : def.targets;
        const savedTier = raw.version === 2 && Number.isInteger(raw.earnedTiers?.[def.id])
            ? Math.max(0, Math.min(3, raw.earnedTiers[def.id])) : 0;
        earnedTiers[def.id] = Math.max(savedTier, achievementTier({ ...def, targets: oldTargets }, savedValue));
    }
    return { version: 2, values, earnedTiers,
        seenCats: Array.isArray(raw.seenCats) ? raw.seenCats.filter((id) => typeof id === 'string') : [],
        seenModes: raw.version === 2 && Array.isArray(raw.seenModes)
            ? raw.seenModes.filter((id) => typeof id === 'string' && id.includes(':')) : [] };
}
let achievements = loadAchievements();
const achievementQueue = [];
let achievementShowing = false;
const TIER_NAMES = ['Locked', 'Bronze', 'Silver', 'Gold'];
// The painted atlas places the cloud/runs, bird, cat, crate, fish, and wallet
// panels in a different order from the tracking definitions.
const ACHIEVEMENT_ICON_INDEX = [0, 1, 2, 3, 5, 7, 6, 8, 9, 4,
    10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24];
function achievementIconPosition(index) {
    const cell = ACHIEVEMENT_ICON_INDEX[index];
    return `${(cell % 5) * 25}% ${Math.floor(cell / 5) * 25}%`;
}
function achievementTier(def, value) {
    return value >= def.targets[2] ? 3 : value >= def.targets[1] ? 2 : value >= def.targets[0] ? 1 : 0;
}
function showNextAchievement() {
    const next = achievementQueue.shift();
    const toast = document.querySelector('#achievement-toast');
    if (!next || !toast) {
        achievementShowing = false;
        return;
    }
    achievementShowing = true;
    toast.replaceChildren();
    const icon = document.createElement('span');
    icon.className = 'achievement-icon';
    icon.style.backgroundPosition = achievementIconPosition(next.index);
    const label = document.createElement('span');
    label.textContent = `${TIER_NAMES[next.tier]} achievement: ${next.title}`;
    toast.append(icon, label);
    toast.dataset.tier = TIER_NAMES[next.tier].toLowerCase();
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('show'));
    window.setTimeout(() => {
        toast.classList.remove('show');
        window.setTimeout(() => { toast.hidden = true; showNextAchievement(); }, 450);
    }, 3600);
}
function observeAchievement(id, value) {
    if (typeof runDebugged !== 'undefined' && runDebugged)
        return;
    const index = ACHIEVEMENTS.findIndex(def => def.id === id);
    if (index < 0 || !Number.isFinite(value))
        return;
    const def = ACHIEVEMENTS[index];
    const previous = achievements.values[id] || 0;
    const next = Math.max(previous, Math.min(Number.MAX_SAFE_INTEGER, Math.floor(value)));
    if (next === previous)
        return;
    achievements.values[id] = next;
    const oldTier = Math.max(achievements.earnedTiers[id] || 0, achievementTier(def, previous));
    const newTier = Math.max(oldTier, achievementTier(def, next));
    achievements.earnedTiers[id] = newTier;
    try {
        localStorage.setItem(ACHIEVEMENT_KEY, JSON.stringify(achievements));
    }
    catch (error) {
        console.warn('Achievements could not be saved.', error);
    }
    for (let tier = oldTier + 1; tier <= newTier; tier++)
        achievementQueue.push({ title: def.title, tier: tier, index });
    if (!achievementShowing)
        showNextAchievement();
}
function incrementAchievement(id, amount = 1) {
    observeAchievement(id, (achievements.values[id] || 0) + amount);
}
function noteAchievementChoice(kind, value) {
    if (typeof runDebugged !== 'undefined' && runDebugged)
        return;
    const seen = kind === 'cats' ? achievements.seenCats : achievements.seenModes;
    if (seen.includes(value))
        return;
    seen.push(value);
    observeAchievement(kind, seen.length);
}
function renderAchievements() {
    const list = document.querySelector('#achievement-list');
    if (!list)
        return;
    list.replaceChildren();
    ACHIEVEMENTS.forEach((def, index) => {
        const value = achievements.values[def.id] || 0;
        const tier = Math.max(achievements.earnedTiers[def.id] || 0, achievementTier(def, value));
        const card = document.createElement('article');
        card.className = 'achievement-card';
        card.dataset.tier = TIER_NAMES[tier].toLowerCase();
        const icon = document.createElement('span');
        icon.className = 'achievement-icon';
        icon.style.backgroundPosition = achievementIconPosition(index);
        const body = document.createElement('span');
        const title = document.createElement('strong');
        title.textContent = def.title;
        const detail = document.createElement('span');
        detail.textContent = `${def.detail} · ${value.toLocaleString()}`;
        const next = document.createElement('small');
        next.textContent = tier === 3 ? 'Gold complete' : `Next: ${TIER_NAMES[tier + 1]} at ${def.targets[tier].toLocaleString()}`;
        body.append(title, detail, next);
        const badge = document.createElement('b');
        badge.textContent = TIER_NAMES[tier];
        card.append(icon, body, badge);
        list.append(card);
    });
}
/// <reference path="./world-catalog.ts" />
/// <reference path="./character-assets.ts" />
/// <reference path="./score-storage.ts" />
/// <reference path="./input.ts" />
/// <reference path="./asset-loader.ts" />
/// <reference path="./session.ts" />
/// <reference path="./menu-ui.ts" />
/// <reference path="./effects.ts" />
/// <reference path="./render-flow.ts" />
/// <reference path="./simulation.ts" />
/// <reference path="./chapters.ts" />
/// <reference path="./progression.ts" />
/// <reference path="./progression-ui.ts" />
/// <reference path="./audio.ts" />
/// <reference path="./scene-render.ts" />
/// <reference path="./gameplay.ts" />
/// <reference path="./scenery.ts" />
/// <reference path="./target-render.ts" />
/// <reference path="./character-render.ts" />
/// <reference path="./hud-render.ts" />
/// <reference path="./achievements.ts" />
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d', { alpha: false });
const menuOverlay = document.querySelector('#menu-overlay');
const boardOverlay = document.querySelector('#board-overlay');
const TAU = Math.PI * 2;
const DPR_MAX = 2;
const MAX_SIMULATION_STEP = 1 / 120;
const MAX_FRAME_DELTA = 1 / 20;
const RENDER_QUALITY_KEY = 'zima-skybells-render-quality';
let renderQuality = localStorage.getItem(RENDER_QUALITY_KEY) === 'performance' ? 'performance' : 'auto';
const GROUND_Y = 0;
const EXPEDITION_GOALS = [14000, 28000, 42000];
function expeditionGoals() {
    return EXPEDITION_GOALS;
}
const PHYS = {
    gravity: -2050,
    bounce: 1120,
    firstBounce: 1180,
    steer: 4200,
    maxSpeed: 620,
    drag: 13,
};
const SPRITE_SCALE = 0.34;
const CAT_EDGE_MARGIN = 55;
const TURN_DURATION = 0.11;
const ATLAS_CELL_W = 360;
const ATLAS_CELL_H = 300;
const ATLAS_COLS = 8;
function atlasFrame(index) {
    const packed = CLEAN_FRAME_INDEX.get(index);
    if (packed === undefined)
        throw new Error(`Missing Zima pose ${index} from the clean atlas`);
    return {
        sx: (packed % ATLAS_COLS) * ATLAS_CELL_W,
        sy: Math.floor(packed / ATLAS_COLS) * ATLAS_CELL_H,
        sw: ATLAS_CELL_W,
        sh: ATLAS_CELL_H,
        ax: 0.50,
        ay: (GROUND_CONTACT_Y[index] ?? 282) / ATLAS_CELL_H,
    };
}
// These are the intact source poses in the 256-cell atlas. The intervening
// interpolated cells have semi-transparent doubled limbs and are not played.
const animRanges = {
    idle: { frames: [0], fps: 1, loop: true },
    walk: { frames: [32, 38, 45, 51, 58, 64, 70, 77, 83, 90], fps: 16, loop: true },
    crouch: { frames: [96, 100, 104, 108], fps: 12, loop: true },
    launch: { frames: [112, 115, 118, 121, 124], fps: 18, loop: false },
    rise: { frames: [128, 136, 144, 152], fps: 12, loop: true },
    apex: { frames: [160, 164, 168, 172], fps: 10, loop: true },
    fall: { frames: [176, 184, 192, 200], fps: 12, loop: true },
    land: { frames: [208, 224, 239], fps: 24, loop: false },
    groundLand: { frames: [229, 250, 255], fps: 12, loop: false },
    undersideContact: { frames: [112, 115, 118], fps: 18, loop: false },
    boostContact: { frames: [118, 121, 124], fps: 18, loop: false },
};
const CLEAN_FRAME_IDS = Array.from(new Set(Object.values(animRanges).flatMap(spec => spec.frames))).sort((a, b) => a - b);
const CLEAN_FRAME_INDEX = new Map(CLEAN_FRAME_IDS.map((id, packed) => [id, packed]));
// Alpha-measured lowest solid paw pixel for each selected grounded pose.
const GROUND_CONTACT_Y = {
    0: 280, 32: 278, 38: 281, 45: 277, 51: 281, 58: 274,
    64: 276, 70: 274, 77: 281, 83: 277, 90: 281,
    96: 287, 100: 287, 104: 286, 108: 287,
    208: 287, 224: 280, 239: 287, 229: 283, 250: 280, 255: 280,
};
let width = 1280;
let height = 720;
let dpr = 1;
let state = 'title';
let last = performance.now();
let elapsed = 0;
let cameraY = 0;
// All painted backdrop planes share this height. A short camera reversal on a
// bell arc does not make a mountain travel back toward its previous chapter.
let backdropCameraY = 0;
let score = 0n;
let scoreBase = 0n;
let scoreMultiplierBonus = 0n;
let bellCount = 0;
let mothCount = 0;
let highestY = 0;
let descentPeakY = GROUND_Y;
let descentBlend = 0;
let message = '';
let messageTimer = 0;
let mouseX = width / 2;
let pointerActive = false;
let inputMode = 'none';
let gameSeed = 0;
let launchBuffer = 0;
let sparks = [];
let groundMarks = [];
let groundTravel = 0;
let nextGroundStep = 38;
let groundStepSide = 1;
let multiplier = 1;
let expeditionStage = 0;
let expeditionCheckpointY = 0;
let expeditionFootholdY = 0;
let expeditionFootholdX = 0;
let expeditionRetries = 0;
let expeditionEndingAt = 0;
let animState = 'idle';
let animStateTime = 0;
let contactAnimHold = 0;
let turnTime = TURN_DURATION;
let turnFrom = 1;
let lastBellContactDirection = 'top';
let cameraShake = 0;
let nextBonusBell = 50;
let bounceHold = 0;
let fieldDrop = 0;
let bounceChain = 0;
let pendingBounce = 0;
let paused = false;
const LOCAL_TEST_BUILD = globalThis.SKYBELLS_LOCAL_TEST_BUILD === true;
let devMode = false;
let devFlight = false;
let devFish = 0;
const savedTheme = localStorage.getItem('zima-skybells-theme');
const savedMode = localStorage.getItem('zima-skybells-mode');
const savedCharacter = localStorage.getItem('zima-skybells-character');
let selectedTheme = THEME_ORDER.includes(savedTheme) && festivalUnlocked(savedTheme) ? savedTheme : 'winter';
let selectedMode = savedMode === 'zen' || savedMode === 'expedition' ? savedMode : 'classic';
let selectedCharacter = CHARACTER_ORDER.includes(savedCharacter) ? savedCharacter : 'zima';
let selectedForm = localStorage.getItem('zima-skybells-form') === 'kitten' && kittenUnlocked(selectedCharacter) ? 'kitten' : 'adult';
loadSelectedThemeArt(selectedTheme);
let themeCardRects = [];
let modeCardRects = [];
let titleStartRect = null;
let menuRect = null;
let scoreboardOpen = false;
let scoreboardMode = selectedMode;
let scoreboardPage = 0;
let scoreboardPageCount = 1;
let scoreboardPrevRect = null;
let scoreboardNextRect = null;
let scoreboardModeRects = [];
initializeMenuUi();
const cat = {
    x: width / 2,
    y: GROUND_Y,
    prevX: width / 2,
    prevY: GROUND_Y,
    vx: 0,
    vy: 0,
    w: 74,
    h: 70,
    facing: 1,
    landedFlash: 0,
};
let bells = [];
let moths = [];
let snow = [];
let stars = [];
const keys = new Set();
function rand(min = 0, max = 1) {
    gameSeed = (gameSeed * 1664525 + 1013904223) >>> 0;
    return min + (gameSeed / 4294967296) * (max - min);
}
function themeMeta() {
    return THEME_META[selectedTheme];
}
function pointInRect(x, y, r) {
    return !!r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
function seasonStroke() {
    return baseSeason(selectedTheme) === 'winter' ? '#eff9ff' : baseSeason(selectedTheme) === 'spring' ? '#ffffff' : baseSeason(selectedTheme) === 'summer' ? '#fff6cc' : '#fff0cf';
}
function seasonPanelFill(alpha = 0.50) {
    const a = alpha.toFixed(2);
    if (baseSeason(selectedTheme) === 'winter')
        return `rgba(5,19,32,${a})`;
    if (baseSeason(selectedTheme) === 'spring')
        return `rgba(29,67,73,${a})`;
    if (baseSeason(selectedTheme) === 'summer')
        return `rgba(58,72,22,${a})`;
    return `rgba(64,35,18,${a})`;
}
function resize() {
    dpr = renderQuality === 'performance' ? 1 : Math.min(window.devicePixelRatio || 1, DPR_MAX);
    const previousWidth = width;
    const previousHeight = height;
    const viewWidth = Math.max(1, window.innerWidth), viewHeight = Math.max(1, window.innerHeight);
    // A minimized or nearly collapsed window can report just one pixel.
    // Bound allocation there and resume uniform scaling once visible again.
    const scale = Math.max(0.25, Math.min(1, viewWidth / 640, viewHeight / 480));
    width = Math.max(640, Math.round(viewWidth / scale));
    height = Math.max(480, Math.round(viewHeight / scale));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${viewWidth}px`;
    canvas.style.height = `${viewHeight}px`;
    if (previousWidth !== width || previousHeight !== height) {
        // Compress the existing route on shrink. On expansion only translate it,
        // so a mid-flight resize never increases the required steering distance.
        const ratio = Math.min(1, (width - 2 * CAT_EDGE_MARGIN) / (previousWidth - 2 * CAT_EDGE_MARGIN));
        const project = (x) => width / 2 + (x - previousWidth / 2) * ratio;
        cat.x = project(cat.x);
        cat.prevX = project(cat.prevX);
        if (expeditionFootholdY > GROUND_Y)
            expeditionFootholdX = project(expeditionFootholdX);
        for (const bell of bells)
            bell.x = Math.max(bell.w / 2, Math.min(width - bell.w / 2, project(bell.x)));
        for (const crate of runCrates)
            crate.x = project(crate.x);
        for (const mark of groundMarks)
            mark.x = project(mark.x);
        for (const spark of sparks)
            spark.x = project(spark.x);
        for (const moth of moths) {
            const speedRatio = (width + 160) / (previousWidth + 160);
            // Preserve entry side and time to cross for moving visitors.
            moth.x = (moth.x + 80) * speedRatio - 80;
            moth.prevX = (moth.prevX + 80) * speedRatio - 80;
            moth.vx *= speedRatio;
        }
        if (state === 'playing' || state === 'falling') {
            keepRisingCatVisible();
            keepFallingCatVisible();
        }
        else if (state === 'expeditionCheckpoint' || state === 'expeditionComplete') {
            cameraY = campCameraY();
        }
        pointerActive = false;
        if (inputMode === 'mouse')
            inputMode = 'none';
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    groundFrontCache = null;
    if (!pointerActive)
        mouseX = width / 2;
    rebuildBackdrop();
    if (state === 'title') {
        cat.x = cat.prevX = width / 2;
        cat.y = GROUND_Y;
    }
}
function setRenderQuality(quality) {
    if (renderQuality === quality)
        return;
    renderQuality = quality;
    localStorage.setItem(RENDER_QUALITY_KEY, quality);
    resize();
}
function rebuildBackdrop() {
    const starCount = baseSeason(selectedTheme) === 'winter' ? Math.floor((width * height) / 7500) : baseSeason(selectedTheme) === 'summer' ? Math.floor((width * height) / 22000) : Math.floor((width * height) / 18000);
    stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.65,
        r: Math.random() * 1.7 + 0.35,
        twinkle: Math.random() * TAU,
        alpha: Math.random() * 0.5 + 0.2,
    }));
    const festivalMotion = {
        'starlight-eve': { density: 10000, speed: 12, drift: 6 },
        'great-egg-hunt': { density: 8000, speed: 37, drift: 18 },
        'fireworks-fair': { density: 14000, speed: 52, drift: 3 },
        'moonlit-masquerade': { density: 10500, speed: 17, drift: 10 },
        'great-yarn-tangle': { density: 9000, speed: 21, drift: 25 },
        'turtleback-world': { density: 12000, speed: 14, drift: 13 },
        'cat-lockup-expedition': { density: 15000, speed: 26, drift: 9 },
        'moonlit-aquarium': { density: 12500, speed: -24, drift: 6 },
    };
    const motion = festivalMotion[selectedTheme];
    const particleCount = Math.floor((width * height) / (motion?.density ?? (baseSeason(selectedTheme) === 'spring' ? 5200 : baseSeason(selectedTheme) === 'autumn' ? 5600 : baseSeason(selectedTheme) === 'summer' ? 7200 : 6800)));
    snow = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 0.8,
        speed: motion ? motion.speed * (0.65 + Math.random() * 0.7) : baseSeason(selectedTheme) === 'winter' ? Math.random() * 26 + 14 : baseSeason(selectedTheme) === 'spring' ? Math.random() * 120 + 90 : baseSeason(selectedTheme) === 'summer' ? Math.random() * 18 + 8 : Math.random() * 60 + 34,
        drift: motion ? motion.drift * (0.55 + Math.random() * 0.9) : baseSeason(selectedTheme) === 'winter' ? Math.random() * 20 + 8 : baseSeason(selectedTheme) === 'spring' ? Math.random() * 10 + 3 : baseSeason(selectedTheme) === 'summer' ? Math.random() * 30 + 12 : Math.random() * 38 + 16,
        phase: Math.random() * TAU,
        alpha: Math.random() * 0.45 + 0.18,
    }));
}
function worldToScreenY(worldY) {
    return height - 84 - (worldY - cameraY);
}
bindGameInput();
let fpsSampleStart = last;
let fpsSampleFrames = 0;
function frame(now) {
    const dt = Math.min(MAX_FRAME_DELTA, Math.max(0, (now - last) / 1000));
    last = now;
    // Keep physics, scenery, particles, and animation clocks on short steps even
    // when a display only calls requestAnimationFrame at 60 Hz or drops a frame.
    const steps = Math.max(1, Math.ceil(dt / MAX_SIMULATION_STEP));
    for (let i = 0; i < steps; i++)
        update(dt / steps);
    draw();
    syncDomUi();
    fpsSampleFrames++;
    if (now - fpsSampleStart >= 1000) {
        const rate = Math.round(fpsSampleFrames * 1000 / (now - fpsSampleStart));
        const status = document.getElementById('frame-rate-status');
        if (status && !document.getElementById('settings-overlay')?.hidden) {
            status.textContent = `${rate} FPS displayed. Your browser and display set the maximum refresh rate.`;
        }
        fpsSampleStart = now;
        fpsSampleFrames = 0;
    }
    requestAnimationFrame(frame);
}
resize();
initProgressionUi();
requestAnimationFrame(frame);
