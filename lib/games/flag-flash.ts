// Flag Flash: look at some flags for as long as you like, then remember where each one was.
// Flags that are easy to mix up never share a board, so the game tests memory, not eyesight.
import { flagCountries } from './flag-detective';
import { shuffle, type LogicDifficulty } from './logic-levels';

export const FLAG_FLASH_ID = 'flag-flash';
export const FLAG_FLASH_STARS_KEY = 'zalea-flag-flash-v1';
export const BOARDS_PER_GAME = 3;
export const flagBoards: Record<LogicDifficulty, { flags: number; find: number }> = {
  easy: { flags: 4, find: 2 }, medium: { flags: 6, find: 3 }, hard: { flags: 9, find: 4 },
};

/** Bold, simple flags for the first level. */
export const easyFlags = ['my', 'jp', 'fr', 'de', 'se', 'ch', 'ca', 'us', 'br', 'za', 'jm', 'id'] as const;
export const lookAlikes: readonly (readonly string[])[] = [
  ['it', 'ie', 'mx'], ['co', 'ec', 've'], ['au', 'nz', 'fj', 'gb'], ['id', 'sg'], ['se', 'no'], ['gh', 'et', 'bo'],
  ['my', 'us'], ['ch', 'to'], ['cn', 'ma', 'ws'], ['ar', 'uy'], ['th', 'cr'], ['cl', 'pa', 'cu', 'ph'], ['sb', 'tz'], ['za', 'vu'], ['ng', 'ie'], ['de', 'ug'], ['fr', 'pe', 'it'], ['ke', 'ug', 'eg'],
];
export const lookAlike = (a: string, b: string) => lookAlikes.some((group) => group.includes(a) && group.includes(b));

/** `flags` are country ids in board order; `find` are the ones to find, in order. */
export type FlagBoard = { flags: readonly string[]; find: readonly string[] };

export function createFlagBoard(difficulty: LogicDifficulty, random: () => number = Math.random, seen: readonly string[] = []): FlagBoard {
  const { flags: count, find } = flagBoards[difficulty];
  const pool = difficulty === 'easy' ? easyFlags : flagCountries.map((country) => country.id);
  const flags: string[] = [];
  // Flags already shown in this game come last, so each board feels new.
  const order = shuffle(pool, random).sort((a, b) => Number(seen.includes(a)) - Number(seen.includes(b)));
  for (const id of order) if (flags.length < count && !flags.some((other) => lookAlike(id, other))) flags.push(id);
  return { flags: shuffle(flags, random), find: shuffle(flags, random).slice(0, find) };
}
