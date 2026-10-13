// World identity, progression, art placement, and presentation share one catalog.
// Content remains authored per world; adding a world should require one entry
// here plus its art/music, not another branch in each gameplay system.
type SeasonName = 'winter' | 'spring' | 'summer' | 'autumn';
type UnlockableWorldName = 'starlight-eve' | 'great-egg-hunt' | 'fireworks-fair' | 'moonlit-masquerade' | 'great-yarn-tangle' | 'turtleback-world' | 'cat-lockup-expedition' | 'moonlit-aquarium';
type NewWorldName = 'great-yarn-tangle' | 'turtleback-world' | 'cat-lockup-expedition' | 'moonlit-aquarium';
type ThemeName = SeasonName | UnlockableWorldName;
type WorldDefinition = {
  order: number; kind: 'season' | 'festival' | 'world'; season: SeasonName;
  unlockCost?: number; chapterOrnaments: boolean; groundSurface: number; groundHeight: number; sceneTemplate: SeasonName; skyColor: string; veilColors: readonly [string, string, string];
  upperAnchor: number; starAnchor: number; panelSpan: number; upperTopFade?: number;
  label: string; subtitle: string; normal: string; medium: string;
  strong: string; airborne: string; accent: string; card: string;
};
const WORLD_CATALOG: Record<ThemeName, WorldDefinition> = {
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
  'cat-lockup-expedition': { order: 10, kind: 'world', chapterOrnaments: false, season: 'autumn', sceneTemplate: 'autumn', groundHeight: .46, groundSurface: 0.34, veilColors: ['179,128,207', '231,146,112', '117,151,209'], skyColor: '#273a7c', upperAnchor: 12000, starAnchor: 21000, panelSpan: 14000, upperTopFade: 0.30, unlockCost: 120, label: 'Cat Lockup Expedition', subtitle: 'A warm rescue climb through old stone towers', normal: 'Bell', medium: 'Silver Bell', strong: 'Crystal Bell', airborne: 'Crow', accent: '#ffd195', card: '#405479' },
  'moonlit-aquarium': { order: 11, kind: 'world', chapterOrnaments: false, season: 'winter', sceneTemplate: 'winter', groundHeight: .46, groundSurface: 0.40, veilColors: ['74,178,207', '127,134,225', '125,208,190'], skyColor: '#172455', upperAnchor: 12000, starAnchor: 21000, panelSpan: 14000, upperTopFade: 0.30, unlockCost: 135, label: 'Moonlit Aquarium', subtitle: 'An ocean within a moonlit room', normal: 'Bell', medium: 'Silver Bell', strong: 'Crystal Bell', airborne: 'Aurora Bird', accent: '#a7e5ee', card: '#2c587c' },
};
const THEME_ORDER = (Object.keys(WORLD_CATALOG) as ThemeName[]).sort(
  (a, b) => WORLD_CATALOG[a].order - WORLD_CATALOG[b].order);
const NEW_WORLD_ORDER = THEME_ORDER.filter((theme): theme is NewWorldName => WORLD_CATALOG[theme].kind === 'world');
const UNLOCKABLE_WORLD_ORDER = THEME_ORDER.filter((theme): theme is UnlockableWorldName => WORLD_CATALOG[theme].unlockCost !== undefined);
function isNewWorld(theme: ThemeName): theme is NewWorldName { return WORLD_CATALOG[theme].kind === 'world'; }
function isUnlockableWorld(theme: string): theme is UnlockableWorldName {
  return Object.prototype.hasOwnProperty.call(WORLD_CATALOG, theme)
    && WORLD_CATALOG[theme as ThemeName].unlockCost !== undefined;
}
function baseSeason(theme: ThemeName): SeasonName { return WORLD_CATALOG[theme].season; }
const THEME_META = WORLD_CATALOG;
const WORLD_SKY_COLOR = Object.fromEntries(THEME_ORDER.map(theme => [theme, WORLD_CATALOG[theme].skyColor])) as Record<ThemeName, string>;
type WorldSceneLayout = { far: [number, number]; mid: [number, number]; near: [number, number]; groundSurface: number };
const SCENE_LAYER_LAYOUT: Record<SeasonName, Pick<WorldSceneLayout, 'far' | 'mid' | 'near'>> = {
  winter: { far: [0.15, 0.76], mid: [0.36, 0.62], near: [0.18, 0.70] },
  spring: { far: [0.15, 0.75], mid: [0.32, 0.65], near: [0.00, 0.90] },
  summer: { far: [0.15, 0.75], mid: [0.34, 0.64], near: [0.10, 0.80] },
  autumn: { far: [0.15, 0.75], mid: [0.18, 0.78], near: [0.00, 0.90] },
};
const SCENE_LAYOUT = Object.fromEntries(THEME_ORDER.map(theme => [theme, {
  ...SCENE_LAYER_LAYOUT[WORLD_CATALOG[theme].sceneTemplate],
  groundSurface: WORLD_CATALOG[theme].groundSurface,
}])) as Record<ThemeName, WorldSceneLayout>;
function validateWorldCatalog(): void {
  const orders = new Set<number>();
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
