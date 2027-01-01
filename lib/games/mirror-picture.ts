// Mirror Picture: half a picture is painted; the child paints the other half to match, as if the page were folded.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const MIRROR_PICTURE_ID = 'mirror-picture';
export const MIRROR_PICTURE_STARS_KEY = 'zalea-mirror-picture-v1';
export const PICTURES_PER_GAME = 2;

export const pictureColours = ['#ffffff', '#e0362c', '#2369c9', '#f7c52b', '#3a9e4a'] as const;
export const pictureColourNames = ['white', 'red', 'blue', 'yellow', 'green'] as const;
/** `half` is the painted left side, row by row; numbers are colours and 0 is blank. */
export type Picture = { name: string; half: readonly (readonly number[])[] };

// Each row is read from the outside edge to the fold.
const drawn: Record<LogicDifficulty, readonly (readonly [string, string])[]> = {
  easy: [['a heart', '010 111 111 011 001'], ['a tree', '004 044 444 001 001'], ['a sun', '303 033 333 033 303'], ['a mushroom', '011 111 111 003 003'], ['a house', '001 011 111 222 223']],
  medium: [['a butterfly', '1102 1312 1112 1312 1102'], ['a frog', '0440 4244 4444 4411 0444'], ['a robot', '0222 2232 2222 0011 0222'], ['a crab', '1001 1101 0111 1121 1010'], ['a flower', '0011 0113 0011 4004 0444']],
  hard: [['a rocket', '0001 0011 0022 0132 1111 1033'], ['a castle', '2022 2222 2322 2222 2211 2211'], ['an owl', '4004 4444 4114 4213 4444 0433'], ['a cat', '3000 3300 3233 3331 3333 0333'], ['a ladybird', '0022 0222 1112 1212 1112 0112']],
};
export const pictures = Object.fromEntries(Object.entries(drawn).map(([level, list]) => [level, list.map(([name, rows]) => ({ name, half: rows.split(' ').map((row) => row.split('').map(Number)) }))])) as unknown as Record<LogicDifficulty, readonly Picture[]>;
export const createPictures = (difficulty: LogicDifficulty, random: () => number = Math.random): Picture[] => shuffle(pictures[difficulty], random).slice(0, PICTURES_PER_GAME);

export const blankHalf = (picture: Picture): number[][] => picture.half.map((row) => row.map(() => 0));
export const coloursIn = (picture: Picture) => Array.from(new Set(picture.half.flat())).filter(Boolean).sort();
/** The colour that belongs on the right side, where `col` 0 is next to the fold. */
export const mirrored = (picture: Picture, row: number, col: number) => picture.half[row][picture.half[row].length - 1 - col];
/** Squares that do not match yet, as "row-col". */
export const mismatches = (picture: Picture, mine: readonly (readonly number[])[]) => mine.flatMap((row, r) => row.flatMap((colour, c) => colour === mirrored(picture, r, c) ? [] : [`${r}-${c}`]));
