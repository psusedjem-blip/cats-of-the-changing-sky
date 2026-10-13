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

let scoreHistory: ScoreRecord[] = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem('zima-skybells-scores') || '[]');
    return Array.isArray(saved) ? saved.flatMap(r => {
      if (!r || typeof r !== 'object') return [];
      const parsed = parseStoredScore(r?.score);
      if (!parsed || !Number.isSafeInteger(r.bounces) || !Number.isSafeInteger(r.multiplier) ||
          !THEME_ORDER.includes(r.theme) || (r.mode !== 'classic' && r.mode !== 'zen' && r.mode !== 'expedition')) return [];
      return [{ score: parsed.score, approximate: Boolean(r.approximate) || parsed.approximate,
        equipped: r.equipped === true,
        bounces: r.bounces, multiplier: r.multiplier,
        retries: Number.isSafeInteger(r.retries) ? r.retries : undefined, theme: r.theme, mode: r.mode,
        cat: CHARACTER_ORDER.includes(r.cat) ? r.cat : 'zima', kitten: r.kitten === true,
        at: Number.isFinite(r.at) ? r.at : 0 } as ScoreRecord];
    }) : [];
  } catch { return []; }
})();
const legacyBest = parseStoredScore(localStorage.getItem('zima-skybells-legacy-best') || localStorage.getItem('zima-skybells-best'));
if (legacyBest) {
  legacyBest.approximate ||= localStorage.getItem('zima-skybells-legacy-best-approx') === '1';
  localStorage.setItem('zima-skybells-legacy-best', legacyBest.score.toString());
  localStorage.setItem('zima-skybells-legacy-best-approx', legacyBest.approximate ? '1' : '0');
}
const GAME_MODES: GameMode[] = ['classic', 'zen', 'expedition'];

const bestByMode: Record<GameMode, bigint> = { classic: 0n, zen: 0n, expedition: 0n };
const bestApproximateByMode: Record<GameMode, boolean> = { classic: false, zen: false, expedition: false };
for (const mode of GAME_MODES) {
  const saved = parseStoredScore(localStorage.getItem(`zima-skybells-best-${mode}`));
  if (saved) {
    bestByMode[mode] = saved.score;
    bestApproximateByMode[mode] = saved.approximate || localStorage.getItem(`zima-skybells-best-${mode}-approx`) === '1';
  }
}
for (const run of scoreHistory) {
  if (!run.equipped && (run.score > bestByMode[run.mode] ||
    (run.score === bestByMode[run.mode] && bestApproximateByMode[run.mode] && !run.approximate))) {
    bestByMode[run.mode] = run.score;
    bestApproximateByMode[run.mode] = run.approximate === true;
  }
}
for (const mode of GAME_MODES) {
  localStorage.setItem(`zima-skybells-best-${mode}`, bestByMode[mode].toString());
  localStorage.setItem(`zima-skybells-best-${mode}-approx`, bestApproximateByMode[mode] ? '1' : '0');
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

function recordScore(): void {
  if (runDebugged || score <= 0n || bellCount <= 0) return;
  if (selectedMode === 'expedition' && state !== 'expeditionComplete') return;
  if (!runEquipped) {
    if (score > bestByMode[selectedMode] ||
      (score === bestByMode[selectedMode] && bestApproximateByMode[selectedMode])) {
      bestByMode[selectedMode] = score;
      bestApproximateByMode[selectedMode] = false;
    }
    localStorage.setItem(`zima-skybells-best-${selectedMode}`, bestByMode[selectedMode].toString());
    localStorage.setItem(`zima-skybells-best-${selectedMode}-approx`, bestApproximateByMode[selectedMode] ? '1' : '0');
  }
  scoreHistory.push({ score, equipped: runEquipped, bounces: bellCount, multiplier,
    retries: selectedMode === 'expedition' ? expeditionRetries : undefined,
    theme: selectedTheme, mode: selectedMode, cat: selectedCharacter, kitten: selectedForm === 'kitten', at: Date.now() });
  scoreHistory.sort((a, b) => a.score === b.score ? b.at - a.at : a.score > b.score ? -1 : 1);
  const recordCounts = new Map<string, number>();
  scoreHistory = scoreHistory.filter(run => {
    const track = `${run.mode}:${run.equipped ? 'equipped' : 'standard'}`;
    const count = recordCounts.get(track) ?? 0;
    recordCounts.set(track, count + 1);
    return count < 40;
  });
  localStorage.setItem('zima-skybells-scores', JSON.stringify(scoreHistory.map(run => ({ ...run, score: run.score.toString() }))));
}
