// Shared by the games that have Easy, Medium and Hard, such as Horse Hop, Hidden Blocks and Flag Flash.
// Best stars per puzzle are kept on this device only.

export const logicDifficulties = ['easy', 'medium', 'hard'] as const;
export type LogicDifficulty = (typeof logicDifficulties)[number];
export const difficultyLabels: Record<LogicDifficulty, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

export type PuzzleStars = Record<string, number>;
type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

export const puzzleKey = (difficulty: LogicDifficulty, index: number) => `${difficulty}-${index + 1}`;

export function readPuzzleStars(storageKey: string, store: StorageLike): PuzzleStars {
  try {
    const value = JSON.parse(store.getItem(storageKey) ?? '{}') as unknown;
    if (!value || typeof value !== 'object') return {};
    return Object.fromEntries(Object.entries(value).filter(([key, stars]) => /^(easy|medium|hard)-\d+$/.test(key) && [1, 2, 3].includes(stars as number))) as PuzzleStars;
  } catch { return {}; }
}

/** Keeps the best stars for one puzzle and returns the whole record. */
export function savePuzzleStars(storageKey: string, key: string, stars: number, store: StorageLike): PuzzleStars {
  const all = readPuzzleStars(storageKey, store);
  const next = { ...all, [key]: Math.max(all[key] ?? 0, stars) };
  try { store.setItem(storageKey, JSON.stringify(next)); } catch { /* storage may be full or blocked */ }
  return next;
}

/** No hints earns three stars, a few hints two, more than that one. */
export function hintStars(hints: number) {
  return hints === 0 ? 3 : hints <= 3 ? 2 : 1;
}

/** For games of several short rounds: one slip still earns three stars, up to five earns two. */
export function slipStars(slips: number) {
  return slips <= 1 ? 3 : slips <= 5 ? 2 : 1;
}

export function shuffle<T>(list: readonly T[], random: () => number = Math.random): T[] {
  const items = [...list];
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

/** The first puzzle in a level that has no stars yet, or the first one when all are done. */
export function firstUnsolved(stars: PuzzleStars, difficulty: LogicDifficulty, count: number) {
  for (let i = 0; i < count; i += 1) if (!stars[puzzleKey(difficulty, i)]) return i;
  return 0;
}
