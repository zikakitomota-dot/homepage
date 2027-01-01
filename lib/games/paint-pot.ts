// Paint Pot: make a colour from red, yellow, blue and white. Easy mixes two colours, Medium adds white, and Hard
// needs more of one colour than another. Colours mix like paint (yellow and blue make green), not like light.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const PAINT_POT_ID = 'paint-pot';
export const PAINT_POT_STARS_KEY = 'zalea-paint-pot-v1';
export const MIXES_PER_GAME = 3;
export const POT_HOLDS = 6;

export const paints = ['red', 'yellow', 'blue', 'white'] as const;
export type Paint = (typeof paints)[number];
export const paintColours: Record<Paint, string> = { red: '#e0362c', yellow: '#ffd02e', blue: '#2369c9', white: '#ffffff' };
type Parts = Readonly<Record<Paint, number>>;
export type Mix = { name: string; parts: Parts };

const mix = (name: string, parts: Partial<Parts>): Mix => ({ name, parts: { red: 0, yellow: 0, blue: 0, white: 0, ...parts } });
export const mixes: Record<LogicDifficulty, readonly Mix[]> = {
  easy: [mix('orange', { red: 1, yellow: 1 }), mix('green', { yellow: 1, blue: 1 }), mix('purple', { red: 1, blue: 1 })],
  medium: [mix('pink', { red: 1, white: 1 }), mix('sky blue', { blue: 1, white: 1 }), mix('mint green', { yellow: 1, blue: 1, white: 1 }), mix('peach', { red: 1, yellow: 1, white: 1 }), mix('lilac', { red: 1, blue: 1, white: 1 })],
  hard: [mix('lime green', { yellow: 2, blue: 1 }), mix('sea green', { yellow: 1, blue: 2 }), mix('golden orange', { red: 1, yellow: 2 }), mix('dark violet', { red: 1, blue: 2 }), mix('brown', { red: 1, yellow: 1, blue: 1 })],
};
export const createMixes = (difficulty: LogicDifficulty, random: () => number = Math.random): Mix[] => shuffle(mixes[difficulty], random).slice(0, MIXES_PER_GAME);

export const countDrops = (drops: readonly Paint[]): Parts => mix('', Object.fromEntries(paints.map((p) => [p, drops.filter((d) => d === p).length]))).parts;

// What full-strength red, yellow and blue make together; anything between is a blend of these corners.
const corners: Record<string, readonly number[]> = { '000': [255, 255, 255], '100': [224, 54, 44], '010': [255, 208, 46], '001': [35, 105, 201], '110': [245, 134, 31], '101': [123, 58, 158], '011': [58, 158, 74], '111': [107, 66, 38] };
const between = (a: readonly number[], b: readonly number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);

/** The colour the paint turns into when it is stirred. */
export function stirred({ red, yellow, blue, white }: Parts) {
  const most = Math.max(red, yellow, blue) || 1, all = red + yellow + blue + white;
  const layer = (b: 0 | 1) => between(between(corners[`00${b}`], corners[`10${b}`], red / most), between(corners[`01${b}`], corners[`11${b}`], red / most), yellow / most);
  const colour = between(between(layer(0), layer(1), blue / most), [255, 255, 255], all ? white / all * 0.95 : 0);
  return `#${colour.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
}

const shared = (a: number, b: number): number => b ? shared(b, a % b) : a;
/** Twice as much of everything is still the same colour, so 2 red and 2 yellow is orange too. */
export function checkMix({ parts: want }: Mix, got: Parts): { result: 'right' | 'amounts' } | { result: 'extra' | 'missing'; paint: Paint } {
  const extra = paints.find((p) => got[p] && !want[p]); if (extra) return { result: 'extra', paint: extra };
  const missing = paints.find((p) => want[p] && !got[p]); if (missing) return { result: 'missing', paint: missing };
  const by = paints.reduce((n, p) => shared(n, got[p]), 0);
  return { result: paints.every((p) => got[p] / by === want[p]) ? 'right' : 'amounts' };
}
