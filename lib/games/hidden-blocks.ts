// Hidden Blocks: count every block in a pile, also the ones hidden behind and underneath.
// Stacks never get taller towards the front, so the top of every stack can always be seen and
// nothing is a guess. Every pile hides at least one block.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const HIDDEN_BLOCKS_ID = 'hidden-blocks';
export const HIDDEN_BLOCKS_STARS_KEY = 'zalea-hidden-blocks-v1';
export const PILES_PER_GAME = 5;

export const pileSizes: Record<LogicDifficulty, { wide: number; deep: number; tall: number; min: number; max: number }> = {
  easy: { wide: 2, deep: 2, tall: 2, min: 4, max: 7 },
  medium: { wide: 3, deep: 2, tall: 3, min: 8, max: 12 },
  hard: { wide: 3, deep: 3, tall: 3, min: 13, max: 20 },
};

/** Stack heights row by row from the back; `total` counts them all and `hidden` those out of sight. */
export type Pile = { wide: number; deep: number; tall: number; heights: readonly number[]; total: number; hidden: number; choices: readonly number[] };

export function countHidden(heights: readonly number[], wide: number, deep: number) {
  const at = (x: number, y: number) => (x < wide && y < deep ? heights[y * wide + x] : 0);
  let hidden = 0;
  for (let y = 0; y < deep; y += 1) for (let x = 0; x < wide; x += 1) for (let z = 0; z < at(x, y) - 1; z += 1) if (at(x + 1, y) > z && at(x, y + 1) > z) hidden += 1;
  return hidden;
}

export function createPile(difficulty: LogicDifficulty, random: () => number = Math.random): Pile {
  const { wide, deep, tall, min, max } = pileSizes[difficulty];
  for (;;) {
    const heights: number[] = [];
    for (let y = 0; y < deep; y += 1) for (let x = 0; x < wide; x += 1) {
      const limit = Math.min(x ? heights[y * wide + x - 1] : tall, y ? heights[(y - 1) * wide + x] : tall);
      heights.push(Math.max(0, limit - Math.floor(random() * 2)));
    }
    const total = heights.reduce((sum, height) => sum + height, 0);
    const hidden = countHidden(heights, wide, deep);
    if (total < min || total > max || hidden === 0) continue;
    // Counting only the blocks in sight is the usual slip, so that number is always one of the choices.
    const seen = total - hidden;
    const other = shuffle([total - 1, total + 1, total + 2].filter((n) => n !== seen), random)[0];
    return { wide, deep, tall, heights, total, hidden, choices: [seen, total, other].sort((a, b) => a - b) };
  }
}
