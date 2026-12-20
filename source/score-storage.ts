// Score parsing, migration, ranking, and persistence for the single-bundle runtime.

function parseStoredScore(value: unknown): { score: bigint; approximate: boolean } | null {
  if (typeof value === 'string' && /^\d+$/.test(value)) return { score: BigInt(value), approximate: false };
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

const GAME_MODES: GameMode[] = ['classic', 'zen', 'expedition'];
const SCORES_KEY = 'zima-skybells-scores';
const bestByMode: Record<GameMode, bigint> = { classic: 0n, zen: 0n, expedition: 0n };
const bestApproximateByMode: Record<GameMode, boolean> = { classic: false, zen: false, expedition: false };
let scoreHistory: ScoreRecord[] = [];
let legacyBest: ReturnType<typeof parseStoredScore>;

function validCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}
function parseScoreRecord(row: unknown): ScoreRecord | null {
  if (!row || typeof row !== 'object') return null;
  const r = row as Partial<ScoreRecord>;
  const parsed = parseStoredScore(r.score);
  if (!parsed || !validCount(r.bounces) || !validCount(r.multiplier) ||
      !r.theme || !THEME_ORDER.includes(r.theme) || !r.mode || !GAME_MODES.includes(r.mode) ||
      (r.cat !== undefined && !CHARACTER_ORDER.includes(r.cat)) ||
      (r.at !== undefined && !validCount(r.at)) || (r.retries !== undefined && !validCount(r.retries)) ||
      [r.approximate, r.equipped, r.kitten].some(flag => flag !== undefined && typeof flag !== 'boolean')) return null;
  return { score: parsed.score, approximate: r.approximate || parsed.approximate,
    equipped: r.equipped === true, bounces: r.bounces, multiplier: r.multiplier, retries: r.retries,
    theme: r.theme, mode: r.mode, cat: r.cat ?? 'zima', kitten: r.kitten === true, at: r.at ?? 0 };
}
function rankedScores(rows: ScoreRecord[]): ScoreRecord[] {
  rows.sort((a, b) => a.score === b.score ? b.at - a.at : a.score > b.score ? -1 : 1);
  const counts = new Map<string, number>();
  return rows.filter(run => {
    const track = `${run.mode}:${!!run.equipped}`;
    const count = counts.get(track) ?? 0;
    counts.set(track, count + 1);
    return count < 40;
  });
}
function encodeScores(rows: ScoreRecord[]): string {
  return JSON.stringify(rows.map(run => ({ ...run, score: run.score.toString() })));
}
function considerBest(run: ScoreRecord): void {
  if (!run.equipped && (run.score > bestByMode[run.mode] ||
      (run.score === bestByMode[run.mode] && bestApproximateByMode[run.mode] && !run.approximate))) {
    bestByMode[run.mode] = run.score;
    bestApproximateByMode[run.mode] = !!run.approximate;
  }
}
function refreshScores(): void {
  legacyBest = parseStoredScore(localStorage.getItem('zima-skybells-legacy-best') || localStorage.getItem('zima-skybells-best'));
  if (legacyBest) legacyBest.approximate ||= localStorage.getItem('zima-skybells-legacy-best-approx') === '1';
  for (const mode of GAME_MODES) {
    const saved = parseStoredScore(localStorage.getItem(`zima-skybells-best-${mode}`));
    bestByMode[mode] = saved?.score ?? 0n;
    bestApproximateByMode[mode] = !!saved && (saved.approximate || localStorage.getItem(`zima-skybells-best-${mode}-approx`) === '1');
  }
  scoreHistory = [];
  try {
    const saved = JSON.parse(localStorage.getItem(SCORES_KEY) || '[]');
    if (Array.isArray(saved)) {
      const rows = saved.map(parseScoreRecord).filter((r): r is ScoreRecord => r !== null);
      rows.forEach(considerBest);
      scoreHistory = rankedScores(rows);
    }
  } catch (error) { console.warn('Score history could not be loaded.', error); }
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
async function withScoreLock(write: () => void): Promise<void> {
  if (navigator.locks) await navigator.locks.request(SCORES_KEY, write);
  else write();
}

function bestForMode(mode: GameMode = selectedMode): bigint { return bestByMode[mode]; }
function bestEquippedForMode(mode: GameMode = selectedMode): bigint {
  return scoreHistory.filter(run => run.mode === mode && run.equipped)
    .reduce((best, run) => run.score > best ? run.score : best, 0n);
}

function bestIsApproximate(mode: GameMode = selectedMode): boolean {
  return bestApproximateByMode[mode];
}

function formatScore(value: bigint): string { return value.toLocaleString('en-US'); }

function tierPoints(kind: BellKind): number { return kind === 'crystal' ? 30 : kind === 'silver' ? 20 : 10; }

function awardPoints(base: number): void {
  const basePoints = BigInt(base);
  scoreBase += basePoints;
  scoreMultiplierBonus += basePoints * BigInt(multiplier - 1);
  score = scoreBase + scoreMultiplierBonus;
  observeAchievement('score', Number(score > BigInt(Number.MAX_SAFE_INTEGER) ? BigInt(Number.MAX_SAFE_INTEGER) : score));
}

async function recordScore(): Promise<void> {
  if (runDebugged || score <= 0n || bellCount <= 0) return;
  if (selectedMode === 'expedition' && state !== 'expeditionComplete') return;
  // The caller may reset the game before the lock becomes available.
  const run: ScoreRecord = { score, equipped: runEquipped, bounces: bellCount, multiplier,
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
  } catch (error) { console.warn('Score could not be saved.', error); }
}
