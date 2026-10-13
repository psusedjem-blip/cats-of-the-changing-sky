// Runtime image paths, scene registration, and load state.
type ThemeArt = { bg: HTMLImageElement; ground: HTMLImageElement };
type SceneLayer = { image: HTMLImageElement | HTMLCanvasElement; depth: number; top: number; height: number };
type SceneAssets = { sky: HTMLCanvasElement; far: SceneLayer; mid: SceneLayer; near: SceneLayer; ground: HTMLImageElement; prop: HTMLImageElement | null; groundSurface: number; groundHeight: number };
type AssetState = 'idle' | 'loading' | 'ready' | 'failed';
const SCENE_ASSET_PATHS: Record<ThemeName, { sky: string; far: string; mid: string; near: string; ground: string; prop?: string }> = {
  winter: { sky: 'assets/themes/winter/sky.webp', far: 'assets/themes/winter/far-mountains.webp', mid: 'assets/themes/winter/mid-village.webp', near: 'assets/themes/winter/mid-pines.webp', ground: 'assets/themes/winter/ground-front.webp' },
  spring: { sky: 'assets/themes/spring/sky.webp', far: 'assets/themes/spring/far.webp', mid: 'assets/themes/spring/mid.webp', near: 'assets/themes/spring/near.webp', ground: 'assets/themes/spring/ground.webp' },
  summer: { sky: 'assets/themes/summer/sky.webp', far: 'assets/themes/summer/far.webp', mid: 'assets/themes/summer/mid.webp', near: 'assets/themes/summer/near.webp', ground: 'assets/themes/summer/ground.webp', prop: 'assets/themes/summer/windmill-prop.webp' },
  autumn: { sky: 'assets/themes/autumn/sky.webp', far: 'assets/themes/autumn/far.webp', mid: 'assets/themes/autumn/mid.webp', near: 'assets/themes/autumn/near.webp', ground: 'assets/themes/autumn/ground.webp', prop: 'assets/themes/autumn/scarecrow-prop.webp' },
  'starlight-eve': { sky: 'assets/themes/winter/sky.webp', far: 'assets/themes/winter/far-mountains.webp', mid: 'assets/themes/winter/mid-village.webp', near: 'assets/themes/winter/mid-pines.webp', ground: 'assets/themes/starlight-eve/ground.webp' },
  'great-egg-hunt': { sky: 'assets/themes/spring/sky.webp', far: 'assets/themes/spring/far.webp', mid: 'assets/themes/spring/mid.webp', near: 'assets/themes/spring/near.webp', ground: 'assets/themes/great-egg-hunt/ground.webp' },
  'fireworks-fair': { sky: 'assets/themes/summer/sky.webp', far: 'assets/themes/summer/far.webp', mid: 'assets/themes/summer/mid.webp', near: 'assets/themes/summer/near.webp', ground: 'assets/themes/fireworks-fair/ground.webp' },
  'moonlit-masquerade': { sky: 'assets/themes/autumn/sky.webp', far: 'assets/themes/autumn/far.webp', mid: 'assets/themes/autumn/mid.webp', near: 'assets/themes/autumn/near.webp', ground: 'assets/themes/moonlit-masquerade/ground.webp' },
} as Record<ThemeName, { sky: string; far: string; mid: string; near: string; ground: string; prop?: string }>;
for (const theme of NEW_WORLD_ORDER) SCENE_ASSET_PATHS[theme] = {
  ...SCENE_ASSET_PATHS[baseSeason(theme)], ground: `assets/themes/${theme}/ground.webp`, prop: undefined,
};
const sceneAssets: Partial<Record<ThemeName, SceneAssets>> = {};
const sceneAssetState: Record<ThemeName, AssetState> = Object.fromEntries(THEME_ORDER.map(theme => [theme, 'idle'])) as Record<ThemeName, AssetState>;
let groundFrontCache: { key: string; image: HTMLCanvasElement } | null = null;
const winterReeds = new Image();
winterReeds.src = 'assets/themes/winter/winter-snow-reeds.webp';
const springFlowerBank = new Image();
springFlowerBank.src = 'assets/themes/spring/spring-flower-bank.webp';

function preloadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${src}`));
    image.src = src;
  });
}

function softenLayerEdges(image: HTMLImageElement, fadeTop: boolean, clearLowAlpha = false): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const layerCtx = canvas.getContext('2d')!;
  layerCtx.drawImage(image, 0, 0);
  if (clearLowAlpha) {
    // Spring's near painting carries a low-alpha wash through the play lane.
    // Remove that wash while retaining the painted silhouettes and their soft edges.
    const pixels = layerCtx.getImageData(0, 0, canvas.width, canvas.height);
    for (let offset = 3; offset < pixels.data.length; offset += 4) {
      const alpha = pixels.data[offset];
      if (alpha <= 24) pixels.data[offset] = 0;
      else if (alpha < 64) pixels.data[offset] = Math.round(alpha * (alpha - 24) / 40);
    }
    layerCtx.putImageData(pixels, 0, 0);
  }
  layerCtx.globalCompositeOperation = 'destination-in';
  const fade = layerCtx.createLinearGradient(0, 0, 0, image.naturalHeight);
  fade.addColorStop(0, fadeTop ? 'rgba(255,255,255,0)' : '#fff');
  if (fadeTop) fade.addColorStop(0.10, '#fff');
  fade.addColorStop(0.73, '#fff');
  fade.addColorStop(1, 'rgba(255,255,255,0)');
  layerCtx.fillStyle = fade;
  layerCtx.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
}

function softenSkyTop(image: HTMLImageElement): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const paint = canvas.getContext('2d')!;
  paint.drawImage(image, 0, 0);
  paint.globalCompositeOperation = 'destination-in';
  const edge = paint.createLinearGradient(0, 0, 0, image.naturalHeight * 0.10);
  edge.addColorStop(0, 'rgba(255,255,255,0)');
  edge.addColorStop(1, '#fff');
  paint.fillStyle = edge;
  paint.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
}

function loadSceneAssets(theme: ThemeName): void {
  if (sceneAssetState[theme] !== 'idle') return;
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

function loadThemeImage(src: string): HTMLImageElement {
  const img = new Image();
  img.src = src;
  return img;
}

const THEME_ART: Partial<Record<ThemeName, ThemeArt>> = {};

function ensureLegacyArt(theme: ThemeName): void {
  if (THEME_ART[theme]) return;
  THEME_ART[theme] = {
    bg: loadThemeImage(`assets/seasonal/${baseSeason(theme)}-painted-bg.webp`),
    ground: loadThemeImage(`assets/seasonal/${baseSeason(theme)}-painted-ground.webp`),
  };
}

type InteractionAssets = { objects: HTMLImageElement; airborne: HTMLImageElement };
type SpriteBounds = { x: number; y: number; w: number; h: number };
const OBJECT_BOUNDS: Record<ThemeName, [SpriteBounds, SpriteBounds, SpriteBounds]> = {
  winter: [{ x: 95, y: 88, w: 513, h: 577 }, { x: 704, y: 88, w: 629, h: 580 }, { x: 1437, y: 76, w: 570, h: 616 }],
  spring: [{ x: 138, y: 74, w: 391, h: 601 }, { x: 693, y: 87, w: 605, h: 584 }, { x: 1368, y: 63, w: 645, h: 606 }],
  summer: [{ x: 25, y: 60, w: 630, h: 625 }, { x: 698, y: 77, w: 667, h: 609 }, { x: 1365, y: 40, w: 670, h: 680 }],
  autumn: [{ x: 59, y: 74, w: 623, h: 603 }, { x: 682, y: 27, w: 582, h: 677 }, { x: 1376, y: 72, w: 618, h: 614 }],
  'starlight-eve': [{ x: 0, y: 0, w: 683, h: 768 }, { x: 683, y: 0, w: 682, h: 768 }, { x: 1365, y: 0, w: 683, h: 768 }],
  'great-egg-hunt': [{ x: 0, y: 0, w: 683, h: 768 }, { x: 683, y: 0, w: 682, h: 768 }, { x: 1365, y: 0, w: 683, h: 768 }],
  'fireworks-fair': [{ x: 0, y: 0, w: 683, h: 768 }, { x: 683, y: 0, w: 682, h: 768 }, { x: 1365, y: 0, w: 683, h: 768 }],
  'moonlit-masquerade': [{ x: 0, y: 0, w: 683, h: 768 }, { x: 683, y: 0, w: 682, h: 768 }, { x: 1365, y: 0, w: 683, h: 768 }],
} as Record<ThemeName, [SpriteBounds, SpriteBounds, SpriteBounds]>;
for (const theme of NEW_WORLD_ORDER) OBJECT_BOUNDS[theme] = [
  { x: 0, y: 0, w: 724, h: 724 },
  { x: 724, y: 0, w: 724, h: 724 },
  { x: 1448, y: 0, w: 724, h: 724 },
];
const INTERACTION_ASSET_PATHS: Record<ThemeName, { objects: string; airborne: string }> = {
  winter: { objects: 'assets/themes/winter/objects-atlas.webp', airborne: 'assets/themes/winter/airborne-atlas.webp' },
  spring: { objects: 'assets/themes/spring/objects-atlas.webp', airborne: 'assets/themes/spring/airborne-atlas.webp' },
  summer: { objects: 'assets/themes/summer/objects-atlas.webp', airborne: 'assets/themes/summer/airborne-atlas.webp' },
  autumn: { objects: 'assets/themes/autumn/objects-atlas.webp', airborne: 'assets/themes/autumn/airborne-atlas.webp' },
  'starlight-eve': { objects: 'assets/themes/starlight-eve/targets.webp', airborne: 'assets/themes/starlight-eve/visitor.webp' },
  'great-egg-hunt': { objects: 'assets/themes/great-egg-hunt/targets.webp', airborne: 'assets/themes/great-egg-hunt/visitor.webp' },
  'fireworks-fair': { objects: 'assets/themes/fireworks-fair/targets.webp', airborne: 'assets/themes/fireworks-fair/visitor.webp' },
  'moonlit-masquerade': { objects: 'assets/themes/moonlit-masquerade/targets.webp', airborne: 'assets/themes/moonlit-masquerade/visitor.webp' },
} as Record<ThemeName, { objects: string; airborne: string }>;
for (const theme of NEW_WORLD_ORDER) INTERACTION_ASSET_PATHS[theme] = {
  objects: `assets/themes/${theme}/targets.webp`, airborne: `assets/themes/${theme}/visitor.webp`,
};
const interactionAssets: Partial<Record<ThemeName, InteractionAssets>> = {};
const interactionAssetState: Record<ThemeName, AssetState> = Object.fromEntries(THEME_ORDER.map(theme => [theme, 'idle'])) as Record<ThemeName, AssetState>;
function loadInteractionAssets(theme: ThemeName): void {
  if (interactionAssetState[theme] !== 'idle') return;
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
