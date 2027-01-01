// Share It Out: deal treats onto plates until everyone has the same. Easy and Medium share exactly, and Hard
// always has some left over, but never enough for one more each.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const SHARE_ID = 'share-it-out';
export const SHARE_STARS_KEY = 'zalea-share-it-out-v1';
export const SHARES_PER_GAME = 3;

export const treats = ['biscuit', 'strawberry', 'marble'] as const;
export type Treat = (typeof treats)[number];
export const treatNames: Record<Treat, readonly [string, string]> = { biscuit: ['biscuit', 'biscuits'], strawberry: ['strawberry', 'strawberries'], marble: ['marble', 'marbles'] };
export type Share = { treat: Treat; friends: number; each: number; left: number; total: number; choices: readonly number[] };

const sizes: Record<LogicDifficulty, { friends: readonly [number, number]; each: readonly [number, number]; most: number }> = {
  easy: { friends: [2, 3], each: [2, 5], most: 12 },
  medium: { friends: [3, 5], each: [3, 6], most: 20 },
  hard: { friends: [3, 5], each: [2, 5], most: 19 },
};
const pick = ([from, to]: readonly [number, number], random: () => number) => from + Math.floor(random() * (to - from + 1));

export function createShares(difficulty: LogicDifficulty, random: () => number = Math.random): Share[] {
  const size = sizes[difficulty], order = shuffle(treats, random), shares: Share[] = [];
  while (shares.length < SHARES_PER_GAME) {
    const friends = pick(size.friends, random), each = pick(size.each, random), left = difficulty === 'hard' ? pick([1, friends - 1], random) : 0, total = friends * each + left;
    if (total > size.most || shares.some((other) => other.total === total || (other.friends === friends && other.each === each))) continue;
    // The wrong choices are near misses, and the number of friends when that is a different number.
    const near = shuffle([each - 1, each + 1, each + 2, friends].filter((n, i, all) => n > 0 && n !== each && all.indexOf(n) === i), random).slice(0, 3);
    shares.push({ treat: order[shares.length], friends, each, left, total, choices: [...near, each].sort((a, b) => a - b) });
  }
  return shares;
}

export const inPile = (share: Share, plates: readonly number[]) => share.total - plates.reduce((sum, n) => sum + n, 0);
/** The plate that should get the next treat when one is tapped. */
export const nextPlate = (plates: readonly number[]) => plates.indexOf(Math.min(...plates));
/** `more` means it is fair so far, but there is still enough for one more each. */
export function checkShares(share: Share, plates: readonly number[]): 'fair' | 'uneven' | 'more' {
  if (plates.some((n) => n !== plates[0])) return 'uneven';
  return inPile(share, plates) >= share.friends ? 'more' : 'fair';
}
