// Make the Number: join number tiles with + or − until one tile shows the target.
// Every set of tiles is solved here first, so it can always be done.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const MAKE_NUMBER_ID = 'make-the-number';
export const MAKE_NUMBER_STARS_KEY = 'zalea-make-the-number-v1';
export const TARGETS_PER_GAME = 3;

export type Sign = '+' | '−';
export type Move = readonly [first: number, sign: Sign, second: number];
export type NumberSet = { tiles: readonly number[]; target: number };

export const numberLevels: Record<LogicDifficulty, { tiles: number; biggest: number; limit: number; moves: number; signs: readonly Sign[] }> = {
  easy: { tiles: 3, biggest: 6, limit: 12, moves: 1, signs: ['+'] },
  medium: { tiles: 3, biggest: 9, limit: 20, moves: 2, signs: ['+', '−'] },
  hard: { tiles: 4, biggest: 12, limit: 30, moves: 3, signs: ['+', '−'] },
};

/** The answer, or null when it would go below zero. */
export function joinNumbers(first: number, sign: Sign, second: number) {
  if (sign === '+') return first + second;
  return first >= second ? first - second : null;
}

/** The tiles after joining two of them; the new number goes last. */
export function joinTiles(tiles: readonly number[], [first, sign, second]: Move) {
  const value = joinNumbers(tiles[first], sign, tiles[second]);
  return value === null || first === second ? null : [...tiles.filter((_, i) => i !== first && i !== second), value];
}

/** The fewest moves that make the target, or null when these tiles cannot make it. */
export function solveNumbers(tiles: readonly number[], target: number, signs: readonly Sign[]): readonly Move[] | null {
  if (tiles.includes(target)) return [];
  let best: readonly Move[] | null = null;
  tiles.forEach((_, first) => tiles.forEach((__, second) => {
    for (const sign of signs) {
      if (first === second || (sign === '+' && first > second)) continue;
      const move: Move = [first, sign, second];
      const next = joinTiles(tiles, move);
      const rest = next && solveNumbers(next, target, signs);
      if (rest && (!best || rest.length + 1 < best.length)) best = [move, ...rest];
    }
  }));
  return best;
}

export function createNumbers(difficulty: LogicDifficulty, random: () => number = Math.random): NumberSet {
  const { tiles: count, biggest, limit, moves, signs } = numberLevels[difficulty];
  const pool = Array.from({ length: biggest }, (_, i) => i + 1);
  for (;;) {
    const tiles = shuffle(pool, random).slice(0, count);
    let left: number[] = [...tiles];
    for (let i = 0; i < moves; i += 1) {
      const order = shuffle(left.map((_, k) => k), random);
      const sign = signs[Math.floor(random() * signs.length)];
      left = joinTiles(left, [order[0], sign, order[1]]) ?? joinTiles(left, [order[1], sign, order[0]])!;
    }
    const target = left[left.length - 1];
    if (target < 3 || target > limit) continue;
    // Hard may have a shorter way than planned, but never a single step.
    if ((solveNumbers(tiles, target, signs)?.length ?? 0) >= Math.min(moves, 2)) return { tiles, target };
  }
}
