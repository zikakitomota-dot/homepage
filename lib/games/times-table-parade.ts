// Times Table Parade: 4 × 3 is 4 rows of 3 robots. Easy and Medium march the rows out one at a time; Hard shows a
// big parade that can be split into two easier parts, which is how the harder tables are worked out.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const PARADE_ID = 'times-table-parade';
export const PARADE_STARS_KEY = 'zalea-times-table-parade-v1';
export const PARADES_PER_GAME = 4;

/** `rowSizes` are the rows waiting in the garage: on Medium one of them is the wrong length. */
export type Parade = { rows: number; of: number; total: number; rowSizes: readonly number[]; choices: readonly number[] };

const tables: Record<LogicDifficulty, { of: readonly number[]; rows: readonly number[] }> = {
  easy: { of: [2, 5, 10], rows: [2, 3, 4, 5, 6] },
  medium: { of: [3, 4, 6], rows: [3, 4, 5, 6, 7] },
  hard: { of: [6, 7, 8, 9], rows: [6, 7, 8, 9] },
};
const one = <T,>(list: readonly T[], random: () => number) => list[Math.floor(random() * list.length)];

export function createParades(difficulty: LogicDifficulty, random: () => number = Math.random): Parade[] {
  const { of: sizes, rows: counts } = tables[difficulty], order = shuffle(sizes, random), parades: Parade[] = [];
  while (parades.length < PARADES_PER_GAME) {
    const of = order[parades.length % order.length];
    // 6 × 7 and 7 × 6 make the same number, so a few starts leave nothing new for the last parade: begin again.
    const fresh = counts.filter((n) => n !== of && parades.every((other) => other.total !== n * of));
    if (!fresh.length) { parades.length = 0; continue; }
    const rows = one(fresh, random), total = rows * of;
    // One row too few or too many, and the two numbers added together, are the usual slips.
    const near = shuffle([total - of, total + of, total + 1, total - 1, rows + of].filter((n, i, all) => n > 0 && n !== total && all.indexOf(n) === i), random).slice(0, 3);
    parades.push({ rows, of, total, rowSizes: difficulty === 'medium' ? shuffle([of, rows], random) : [of], choices: [...near, total].sort((a, b) => a - b) });
  }
  return parades;
}

/** 3, 6, 9, 12: what has been counted at the end of each row. */
export const countByRows = (of: number, rows: number) => Array.from({ length: rows }, (_, i) => of * (i + 1));
/** Parts most children know already. Anything else is left for the child to work out. */
export const easyPart = (rows: number) => [1, 2, 5].includes(rows);
/** The cut to suggest: five rows first, because counting in fives is familiar. */
export const BEST_CUT = 5;
