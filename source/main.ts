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

const canvas = document.querySelector<HTMLCanvasElement>('#game')!;
const ctx = canvas.getContext('2d', { alpha: false })!;
const menuOverlay = document.querySelector<HTMLElement>('#menu-overlay');
const boardOverlay = document.querySelector<HTMLElement>('#board-overlay');

type BellKind = 'bronze' | 'silver' | 'crystal';
type Bell = { id: number; x: number; y: number; w: number; h: number; touched: boolean; scored: boolean; lastHit: number; phase: number; value: number; kind: BellKind; boost: number };
type Moth = { x: number; prevX: number; y: number; vx: number; phase: number; alive: boolean; warned: boolean; kind: BellKind; flightWorldY?: number };
type Snow = { x: number; y: number; r: number; speed: number; drift: number; phase: number; alpha: number };
type Star = { x: number; y: number; r: number; twinkle: number; alpha: number };
type SpriteFrame = { sx: number; sy: number; sw: number; sh: number; ax: number; ay: number };
type AnimState = 'idle' | 'walk' | 'crouch' | 'launch' | 'rise' | 'apex' | 'fall' | 'land' | 'groundLand' | 'undersideContact' | 'boostContact';
type SparkKind = 'spark' | 'snow' | 'petal' | 'droplet' | 'pollen' | 'leaf' | UnlockableWorldName;
type Spark = { x: number; y: number; vx: number; vy: number; ttl: number; life: number; size: number; color: string; kind: SparkKind; spin: number };
type GroundMark = { x: number; age: number; life: number; side: number; theme: ThemeName };

type GameState = 'title' | 'ready' | 'playing' | 'falling' | 'zenGrounded' | 'expeditionCheckpoint' | 'expeditionComplete' | 'gameover';
type GameMode = 'classic' | 'zen' | 'expedition';
type CharacterId = 'zima' | 'earl-grey' | 'betty-davis' | 'gracie-bell';
type CompanionId = Exclude<CharacterId, 'zima'>;
type CompanionPose = 'idle' | 'walk' | 'rise' | 'fall' | 'contact' | 'land';
type Rect = { x: number; y: number; w: number; h: number };
type ScoreRecord = { score: bigint; approximate?: boolean; equipped?: boolean; bounces: number; multiplier: number; retries?: number; theme: ThemeName; mode: GameMode; cat: CharacterId; kitten?: boolean; at: number };

const TAU = Math.PI * 2;
const DPR_MAX = 2;
const MAX_SIMULATION_STEP = 1 / 120;
const MAX_FRAME_DELTA = 1 / 20;
const RENDER_QUALITY_KEY = 'zima-skybells-render-quality';
type RenderQuality = 'auto' | 'performance';
let renderQuality: RenderQuality = localStorage.getItem(RENDER_QUALITY_KEY) === 'performance' ? 'performance' : 'auto';
const GROUND_Y = 0;
const EXPEDITION_GOALS = [14000, 28000, 42000] as const;
function expeditionGoals(): readonly number[] {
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
function atlasFrame(index: number): SpriteFrame {
  const packed = CLEAN_FRAME_INDEX.get(index);
  if (packed === undefined) throw new Error(`Missing Zima pose ${index} from the clean atlas`);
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
const animRanges: Record<AnimState, { frames: readonly number[]; fps: number; loop: boolean }> = {
  idle:   { frames: [0], fps: 1, loop: true },
  walk:   { frames: [32, 38, 45, 51, 58, 64, 70, 77, 83, 90], fps: 16, loop: true },
  crouch: { frames: [96, 100, 104, 108], fps: 12, loop: true },
  launch: { frames: [112, 115, 118, 121, 124], fps: 18, loop: false },
  rise:   { frames: [128, 136, 144, 152], fps: 12, loop: true },
  apex:   { frames: [160, 164, 168, 172], fps: 10, loop: true },
  fall:   { frames: [176, 184, 192, 200], fps: 12, loop: true },
  land:   { frames: [208, 224, 239], fps: 24, loop: false },
  groundLand: { frames: [229, 250, 255], fps: 12, loop: false },
  undersideContact: { frames: [112, 115, 118], fps: 18, loop: false },
  boostContact: { frames: [118, 121, 124], fps: 18, loop: false },
};
const CLEAN_FRAME_IDS = Array.from(new Set(Object.values(animRanges).flatMap(spec => spec.frames))).sort((a, b) => a - b);
const CLEAN_FRAME_INDEX = new Map(CLEAN_FRAME_IDS.map((id, packed) => [id, packed]));
// Alpha-measured lowest solid paw pixel for each selected grounded pose.
const GROUND_CONTACT_Y: Record<number, number> = {
  0: 280, 32: 278, 38: 281, 45: 277, 51: 281, 58: 274,
  64: 276, 70: 274, 77: 281, 83: 277, 90: 281,
  96: 287, 100: 287, 104: 286, 108: 287,
  208: 287, 224: 280, 239: 287, 229: 283, 250: 280, 255: 280,
};


let width = 1280;
let height = 720;
let dpr = 1;
let state: GameState = 'title';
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
let inputMode: 'keyboard' | 'mouse' | 'none' = 'none';
let gameSeed = 0;
let launchBuffer = 0;
let sparks: Spark[] = [];
let groundMarks: GroundMark[] = [];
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
let animState: AnimState = 'idle';
let animStateTime = 0;
let contactAnimHold = 0;
let turnTime = TURN_DURATION;
let turnFrom = 1;
let lastBellContactDirection: 'top' | 'underside' | 'side' = 'top';
let cameraShake = 0;
let nextBonusBell = 50;
let bounceHold = 0;
let fieldDrop = 0;
let bounceChain = 0;
let pendingBounce = 0;
let paused = false;
const LOCAL_TEST_BUILD = (globalThis as typeof globalThis & { SKYBELLS_LOCAL_TEST_BUILD?: boolean }).SKYBELLS_LOCAL_TEST_BUILD === true;
let devMode = false;
let devFlight = false;
let devFish = 0;
const savedTheme = localStorage.getItem('zima-skybells-theme') as ThemeName;
const savedMode = localStorage.getItem('zima-skybells-mode');
const savedCharacter = localStorage.getItem('zima-skybells-character') as CharacterId;
let selectedTheme: ThemeName = THEME_ORDER.includes(savedTheme) && festivalUnlocked(savedTheme) ? savedTheme : 'winter';
let selectedMode: GameMode = savedMode === 'zen' || savedMode === 'expedition' ? savedMode : 'classic';
let selectedCharacter: CharacterId = CHARACTER_ORDER.includes(savedCharacter) ? savedCharacter : 'zima';
let selectedForm: 'adult' | 'kitten' = localStorage.getItem('zima-skybells-form') === 'kitten' && kittenUnlocked(selectedCharacter) ? 'kitten' : 'adult';
loadSelectedThemeArt(selectedTheme);
let themeCardRects: { theme: ThemeName; rect: Rect }[] = [];
let modeCardRects: { mode: GameMode; rect: Rect }[] = [];
let titleStartRect: Rect | null = null;
let menuRect: Rect | null = null;
let scoreboardOpen = false;
let scoreboardMode: GameMode = selectedMode;
let scoreboardPage = 0;
let scoreboardPageCount = 1;
let scoreboardPrevRect: Rect | null = null;
let scoreboardNextRect: Rect | null = null;
let scoreboardModeRects: { mode: GameMode; rect: Rect }[] = [];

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

let bells: Bell[] = [];
let moths: Moth[] = [];
let snow: Snow[] = [];
let stars: Star[] = [];
const keys = new Set<string>();

function rand(min = 0, max = 1): number {
  gameSeed = (gameSeed * 1664525 + 1013904223) >>> 0;
  return min + (gameSeed / 4294967296) * (max - min);
}

function themeMeta(): (typeof THEME_META)[ThemeName] {
  return THEME_META[selectedTheme];
}

function pointInRect(x: number, y: number, r: Rect | null): boolean {
  return !!r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function seasonStroke(): string {
  return baseSeason(selectedTheme) === 'winter' ? '#eff9ff' : baseSeason(selectedTheme) === 'spring' ? '#ffffff' : baseSeason(selectedTheme) === 'summer' ? '#fff6cc' : '#fff0cf';
}

function seasonPanelFill(alpha = 0.50): string {
  const a = alpha.toFixed(2);
  if (baseSeason(selectedTheme) === 'winter') return `rgba(5,19,32,${a})`;
  if (baseSeason(selectedTheme) === 'spring') return `rgba(29,67,73,${a})`;
  if (baseSeason(selectedTheme) === 'summer') return `rgba(58,72,22,${a})`;
  return `rgba(64,35,18,${a})`;
}


function resize(): void {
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
    const project = (x: number): number => width / 2 + (x - previousWidth / 2) * ratio;
    cat.x = project(cat.x);
    cat.prevX = project(cat.prevX);
    if (expeditionFootholdY > GROUND_Y) expeditionFootholdX = project(expeditionFootholdX);
    for (const bell of bells) bell.x = Math.max(bell.w / 2, Math.min(width - bell.w / 2, project(bell.x)));
    for (const crate of runCrates) crate.x = project(crate.x);
    for (const mark of groundMarks) mark.x = project(mark.x);
    for (const spark of sparks) spark.x = project(spark.x);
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
    } else if (state === 'expeditionCheckpoint' || state === 'expeditionComplete') {
      cameraY = campCameraY();
    }
    pointerActive = false;
    if (inputMode === 'mouse') inputMode = 'none';
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  groundFrontCache = null;
  if (!pointerActive) mouseX = width / 2;
  rebuildBackdrop();
  if (state === 'title') {
    cat.x = cat.prevX = width / 2;
    cat.y = GROUND_Y;
  }
}

function setRenderQuality(quality: RenderQuality): void {
  if (renderQuality === quality) return;
  renderQuality = quality;
  localStorage.setItem(RENDER_QUALITY_KEY, quality);
  resize();
}

function rebuildBackdrop(): void {
  const starCount = baseSeason(selectedTheme) === 'winter' ? Math.floor((width * height) / 7500) : baseSeason(selectedTheme) === 'summer' ? Math.floor((width * height) / 22000) : Math.floor((width * height) / 18000);
  stars = Array.from({ length: starCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height * 0.65,
    r: Math.random() * 1.7 + 0.35,
    twinkle: Math.random() * TAU,
    alpha: Math.random() * 0.5 + 0.2,
  }));
  const festivalMotion: Partial<Record<ThemeName, { density: number; speed: number; drift: number }>> = {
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

function worldToScreenY(worldY: number): number {
  return height - 84 - (worldY - cameraY);
}

bindGameInput();

let fpsSampleStart = last;
let fpsSampleFrames = 0;
function frame(now: number): void {
  const dt = Math.min(MAX_FRAME_DELTA, Math.max(0, (now - last) / 1000));
  last = now;
  // Keep physics, scenery, particles, and animation clocks on short steps even
  // when a display only calls requestAnimationFrame at 60 Hz or drops a frame.
  const steps = Math.max(1, Math.ceil(dt / MAX_SIMULATION_STEP));
  for (let i = 0; i < steps; i++) update(dt / steps);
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
