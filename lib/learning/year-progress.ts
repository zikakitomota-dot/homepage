// Stars and answers for one school year's games, kept on this device only. Each year has its own storage key.
export type Level = 1 | 2 | 3;
export type Answer = { code: string; correct: boolean };
export type Tally = { correct: number; tries: number };
export type GameProgress = { stars: Partial<Record<Level, number>>; standards: Record<string, Tally>; plays: number };
export type YearProgress<Id extends string = string> = { version: 1; games: Partial<Record<Id, GameProgress>> };
export type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
export type YearStore<Id extends string = string> = {
  event: string;
  parse(text: string): YearProgress<Id>;
  read(target?: StorageLike): YearProgress<Id>;
  /** Saves one finished game: the best stars for its level and the answers for each learning standard. */
  record(id: Id, level: Level, stars: number, answers: readonly Answer[], target?: StorageLike): YearProgress<Id>;
};

const whole = (v: unknown, max: number): v is number => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= max;
function area(target?: StorageLike): StorageLike | null {
  if (target) return target; try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}

export function yearStore<Id extends string>(key: string, event: string, games: Record<Id, { codes: readonly string[] }>): YearStore<Id> {
  const empty = (): YearProgress<Id> => ({ version: 1, games: {} });
  const parse = (text: string) => {
    const raw = JSON.parse(text), out = empty();
    if (raw?.version !== 1) return out;
    for (const id of Object.keys(games) as Id[]) {
      const g = raw.games?.[id];
      if (!g || typeof g !== 'object') continue;
      const clean: GameProgress = { stars: {}, standards: {}, plays: whole(g.plays, 1e6) ? g.plays : 0 };
      for (const l of [1, 2, 3] as const) if (whole(g.stars?.[l], 3) && g.stars[l] > 0) clean.stars[l] = g.stars[l];
      for (const code of games[id].codes) { const t = g.standards?.[code]; if (whole(t?.tries, 1e6) && whole(t?.correct, t.tries)) clean.standards[code] = { correct: t.correct, tries: t.tries }; }
      out.games[id] = clean;
    }
    return out;
  };
  const read = (target?: StorageLike) => {
    try { const text = area(target)?.getItem(key); return text ? parse(text) : empty(); } catch { return empty(); }
  };
  return {
    event, parse, read,
    record(id, level, stars, answers, target) {
      const p = read(target), g: GameProgress = p.games[id] ?? { stars: {}, standards: {}, plays: 0 }, codes = games[id].codes;
      g.stars[level] = Math.max(g.stars[level] ?? 0, stars);
      for (const a of answers) { if (!codes.includes(a.code)) continue; const t = g.standards[a.code] ?? { correct: 0, tries: 0 }; t.tries++; if (a.correct) t.correct++; g.standards[a.code] = t; }
      g.plays++;
      p.games[id] = g;
      try { area(target)?.setItem(key, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(event)); } catch { /* progress is a convenience */ }
      return p;
    },
  };
}
export const gameStars = (g?: GameProgress) => Object.values(g?.stars ?? {}).reduce<number>((n, s) => n + (s ?? 0), 0);
export const starsFor = (slips: number): 1 | 2 | 3 => (slips === 0 ? 3 : slips <= 2 ? 2 : 1);
