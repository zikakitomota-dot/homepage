// Lantai Mozek (Matematik Tahun 3): a floor of 100 tiles shows hundredths, decimals and percent as one amount.
import { bi, type Bi } from './lang';
import type { LevelInfo } from './play-rounds';
import { sample, shuffle, threeChoices, type Rand } from './rand';
import type { Level } from './year-progress';

/** The three ways to write an amount out of 100. */
export type Form = 'pecahan' | 'perpuluhan' | 'peratus';
/** `n` is the amount asked for; with `empty` it is the part to leave bare. `goal` is how many tiles to lay. */
export type LayRound = { kind: 'pasang'; code: string; form: Form; n: number; empty: boolean; goal: number };
/** The floor already has `n` tiles and is labelled in one form; find the same amount in another. */
export type MatchRound = { kind: 'padan'; code: string; from: Form; to: Form; n: number; choices: number[] };
export type MosaicRound = LayRound | MatchRound;

export const mozekLevels: readonly LevelInfo[] = [
  { level: 1, name: bi('Pecahan perseratus', 'Hundredths'), codes: ['3.1.4'] },
  { level: 2, name: bi('Perpuluhan', 'Decimals'), codes: ['3.2.2', '3.4.1'] },
  { level: 3, name: bi('Peratus', 'Percent'), codes: ['3.3.3', '3.4.2', '3.4.3'] },
];
const easy = [25, 50, 75, 40, 60, 30, 15, 20], mixed = [35, 62, 48, 27, 83, 56, 74, 7, 16, 91];

const lay = (code: string, form: Form, n: number, empty = false): LayRound => ({ kind: 'pasang', code, form, n, empty, goal: empty ? 100 - n : n });
/** The wrong answers are real mix-ups: digits swapped, a place lost or gained, and the empty part. */
export function mixUps(n: number): number[] {
  const tens = Math.floor(n / 10), ones = n % 10;
  return [ones * 10 + tens, ones ? tens : tens * 11, 100 - n, n + 10].filter((x) => x !== n);
}
const match = (code: string, from: Form, to: Form, n: number, rand: Rand): MatchRound => ({ kind: 'padan', code, from, to, n, choices: threeChoices(n, mixUps(n), (x) => x >= 1 && x <= 99, rand) });

export function mozekVisit(level: Level, rand: Rand): MosaicRound[] {
  if (level === 1) return sample(easy, 3, rand).map((n) => lay('3.1.4', 'pecahan', n));
  const [a, b, c, d] = sample(mixed, 4, rand);
  if (level === 2) return [lay('3.2.2', 'perpuluhan', a), match('3.4.1', 'pecahan', 'perpuluhan', b, rand), lay('3.2.2', 'perpuluhan', c), match('3.4.1', 'perpuluhan', 'pecahan', d, rand)];
  const pair = shuffle([match('3.4.2', 'pecahan', 'peratus', b, rand), match('3.4.3', 'perpuluhan', 'peratus', d, rand)], rand);
  return [lay('3.3.3', 'peratus', a), pair[0], lay('3.3.3', 'peratus', c, true), pair[1]];
}

/** An amount out of 100 as plain text. */
export function say(n: number, form: Form): string {
  return form === 'peratus' ? `${n}%` : form === 'pecahan' ? `${n}/100` : n === 100 ? '1.00' : `0.${String(n).padStart(2, '0')}`;
}
export const mozekAsk = (r: MosaicRound): Bi => {
  if (r.kind === 'padan') return bi('Lantai ini sudah siap. Mana yang sama nilai?', 'This floor is done. Which one is the same amount?');
  if (r.empty) return bi(`Pasang jubin. Biar ${r.n}% lantai kosong.`, `Lay tiles. Leave ${r.n}% of the floor empty.`);
  if (r.form === 'pecahan') return bi(`Pasang jubin pada ${r.n} perseratus lantai.`, `Tile ${r.n} hundredths of the floor.`);
  return bi(`Pasang jubin pada ${say(r.n, r.form)} daripada lantai.`, `Tile ${say(r.n, r.form)} of the floor.`);
};
export const mozekFact = (n: number): Bi => bi(`Betul! ${say(n, 'pecahan')}, ${say(n, 'perpuluhan')} dan ${say(n, 'peratus')} sama nilai.`, `Yes! ${say(n, 'pecahan')}, ${say(n, 'perpuluhan')} and ${say(n, 'peratus')} are the same amount.`);
/** Null when the floor is right, otherwise a clue that is true for the tiles laid so far. */
export function checkFloor(r: LayRound, laid: number): Bi | null {
  const d = r.goal - laid;
  if (!d) return null;
  const bare = r.empty ? bi(`${100 - laid}% masih kosong. `, `${100 - laid}% is empty now. `) : bi('', '');
  return d > 0 ? bi(`${bare.ms}Kurang ${d} jubin.`, `${bare.en}${d} more ${d > 1 ? 'tiles' : 'tile'} needed.`) : bi(`${bare.ms}Lebih ${-d} jubin. Tekan Undur.`, `${bare.en}${-d} too many. Press Undo.`);
}
export const matchClue: Bi = bi('Kira jubin: satu lajur penuh ada 10.', 'Count the tiles: one full column has 10.');

// The picture under the tiles: an octopus, one digit per tile, row by row.
const picture = ['0011111100', '0111111110', '0112112110', '0111111110', '0111331110', '0011111100', '0111111110', '1101111011', '1010110101', '1010010101'];
const paint = ['#5fb3bf', '#d8432b', '#0e2a3d', '#ffc93c'];
/** The colour of tile `i`, counting down each column from the left. */
export const tileColour = (i: number) => paint[+picture[i % 10][Math.floor(i / 10)]];
