// Addition Level 2 and Subtraction Level 2: two-digit sums with blocks. Ten ones swap for one ten (and ten
// tens for a hundred) when adding; a ten opens into ten ones when there are not enough to take away.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const ADDITION_TWO_ID = 'addition-level-2';
export const SUBTRACTION_TWO_ID = 'subtraction-level-2';
export const ADDITION_TWO_STARS_KEY = 'zalea-addition-level-2-v1';
export const SUBTRACTION_TWO_STARS_KEY = 'zalea-subtraction-level-2-v1';
export const SUMS_PER_GAME = 3;

export type BlockSum = { kind: 'add' | 'take'; a: number; b: number; answer: number; choices: readonly number[] };
export type Blocks = { hundreds: number; tens: number; ones: number };
/** `mat` is what is on the board; `away` is what waits in the tray (adding) or has gone in the box (taking). */
export type BlockBoard = { mat: Blocks; away: Blocks };

const pick = (from: number, to: number, random: () => number) => from + Math.floor(random() * (to - from + 1));
export const blocksFor = (n: number): Blocks => ({ hundreds: Math.floor(n / 100), tens: Math.floor(n / 10) % 10, ones: n % 10 });
export const blocksValue = (b: Blocks) => b.hundreds * 100 + b.tens * 10 + b.ones;

/** Whether the ones have to be swapped or opened somewhere in this sum. */
export const crossesTen = ({ kind, a, b }: Pick<BlockSum, 'kind' | 'a' | 'b'>) => (kind === 'add' ? (a % 10) + (b % 10) >= 10 : a % 10 < b % 10);

function makeNumbers(kind: BlockSum['kind'], difficulty: LogicDifficulty, warmUp: boolean, random: () => number): [number, number] {
  for (;;) {
    let a: number, b: number;
    if (kind === 'add') {
      a = pick(difficulty === 'hard' ? 35 : 14, difficulty === 'easy' ? 78 : 89, random);
      b = difficulty === 'easy' ? pick(3, 9, random) : pick(12, difficulty === 'hard' ? 89 : 49, random);
      if (difficulty === 'hard' ? a + b <= 100 || a + b > 160 : a + b > 99) continue;
    } else {
      a = difficulty === 'hard' ? pick(101, 159, random) : pick(21, 95, random);
      b = difficulty === 'easy' ? pick(3, 9, random) : pick(12, difficulty === 'hard' ? 89 : 59, random);
      // On Hard the hundred has to be opened too, and something is always left over.
      if (difficulty === 'hard' ? a - b < 11 || a - b > 95 : a - b < 5) continue;
    }
    if (b % 10 === 0 || crossesTen({ kind, a, b }) === warmUp) continue;
    return [a, b];
  }
}

/** The answer with the slips children really make: a forgotten swap, one out, and the ones taken the wrong way round. */
export function blockChoices(kind: BlockSum['kind'], a: number, b: number, random: () => number = Math.random) {
  const answer = kind === 'add' ? a + b : a - b;
  const forgot = kind === 'add' ? answer - 10 : answer + 10;
  const turned = kind === 'take' ? answer - (answer % 10) + ((10 - (answer % 10)) % 10) : answer + 10;
  const wrong = [forgot, turned, answer + 1, answer - 1, answer + 2].filter((n, i, all) => n > 0 && n !== answer && all.indexOf(n) === i);
  return shuffle([answer, ...wrong.slice(0, 3)], random);
}

/** Three different sums. Medium starts with one that needs no swap, so the child sees when a swap is needed. */
export function createBlockSums(kind: BlockSum['kind'], difficulty: LogicDifficulty, random: () => number = Math.random): BlockSum[] {
  const sums: BlockSum[] = [];
  while (sums.length < SUMS_PER_GAME) {
    const [a, b] = makeNumbers(kind, difficulty, difficulty === 'medium' && sums.length === 0, random);
    if (sums.some((sum) => sum.a === a || sum.b === b)) continue;
    sums.push({ kind, a, b, answer: kind === 'add' ? a + b : a - b, choices: blockChoices(kind, a, b, random) });
  }
  return sums;
}

export const startBoard = ({ kind, a, b }: BlockSum): BlockBoard => ({ mat: blocksFor(a), away: kind === 'add' ? blocksFor(b) : { hundreds: 0, tens: 0, ones: 0 } });

export type Part = 'tens' | 'ones';
/** What happened when a block was moved; `board` is only there when it worked. */
export type BlockMove = { board?: BlockBoard; why: 'moved' | 'swap-first' | 'none-left' | 'open-first' | 'enough' };

/** Adding: move one block from the tray to the mat. Ten of a kind must be swapped before more go on. */
export function addBlock({ mat, away }: BlockBoard, part: Part): BlockMove {
  if (!away[part]) return { why: 'none-left' };
  if (mat[part] >= 10) return { why: 'swap-first' };
  return { why: 'moved', board: { mat: { ...mat, [part]: mat[part] + 1 }, away: { ...away, [part]: away[part] - 1 } } };
}
/** Adding: ten ones become a ten, or ten tens become a hundred. */
export function swapTen({ mat, away }: BlockBoard, part: Part): BlockMove {
  if (mat[part] < 10) return { why: 'none-left' };
  if (part === 'tens') return { why: 'moved', board: { mat: { hundreds: mat.hundreds + 1, tens: mat.tens - 10, ones: mat.ones }, away } };
  if (mat.tens >= 10) return { why: 'swap-first' };
  return { why: 'moved', board: { mat: { ...mat, tens: mat.tens + 1, ones: mat.ones - 10 }, away } };
}
export const allAdded = ({ mat, away }: BlockBoard) => blocksValue(away) === 0 && mat.tens < 10 && mat.ones < 10;

/** Taking: put one block in the box. */
export function takeBlock(sum: BlockSum, { mat, away }: BlockBoard, part: Part): BlockMove {
  if (away[part] >= blocksFor(sum.b)[part]) return { why: 'enough' };
  if (!mat[part]) return { why: 'open-first' };
  return { why: 'moved', board: { mat: { ...mat, [part]: mat[part] - 1 }, away: { ...away, [part]: away[part] + 1 } } };
}
/** Taking: open a ten into ten ones, or a hundred into ten tens, but only when more are really needed. */
export function openBlock(sum: BlockSum, { mat, away }: BlockBoard, part: 'hundreds' | 'tens'): BlockMove {
  const need = blocksFor(sum.b), onesShort = mat.ones < need.ones - away.ones;
  if (part === 'tens') {
    if (!onesShort) return { why: 'enough' };
    if (!mat.tens) return { why: 'open-first' };
    return { why: 'moved', board: { mat: { ...mat, tens: mat.tens - 1, ones: mat.ones + 10 }, away } };
  }
  if (!mat.hundreds) return { why: 'none-left' };
  if (mat.tens >= need.tens - away.tens + (onesShort ? 1 : 0)) return { why: 'enough' };
  return { why: 'moved', board: { mat: { hundreds: mat.hundreds - 1, tens: mat.tens + 10, ones: mat.ones }, away } };
}
export const allTaken = (sum: BlockSum, { away }: BlockBoard) => blocksValue(away) === sum.b;
