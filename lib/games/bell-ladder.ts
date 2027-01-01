// Bell Ladder: hang bells from the lowest sound to the highest. The sounds get closer together as it gets harder.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const BELL_LADDER_ID = 'bell-ladder';
export const BELL_LADDER_STARS_KEY = 'zalea-bell-ladder-v1';
export const LADDERS_PER_GAME = 3;

/** C major from middle C, in hertz. */
export const notes = [262, 294, 330, 349, 392, 440, 494, 523, 587, 659, 698, 784] as const;
export const bellColours = ['#e0362c', '#f5861f', '#f7c52b', '#3a9e4a', '#2369c9'] as const;
/** `place` is where the bell belongs: 0 is the lowest. */
export type LadderBell = { id: number; place: number; hz: number; colour: string };
export const ladderLevels: Record<LogicDifficulty, { bells: number; apart: number; sized: boolean }> = {
  easy: { bells: 3, apart: 4, sized: true }, medium: { bells: 4, apart: 3, sized: false }, hard: { bells: 5, apart: 2, sized: false },
};

export function createLadder(difficulty: LogicDifficulty, random: () => number = Math.random): LadderBell[] {
  const { bells, apart } = ladderLevels[difficulty], room = notes.length - (bells - 1) * apart, lowest = Math.floor(random() * room);
  const colours = shuffle(bellColours, random), places = Array.from({ length: bells }, (_, i) => i);
  let order = shuffle(places, random);
  if (order.every((place, i) => place === i)) order = [...order].reverse();
  return order.map((place, id) => ({ id, place, hz: notes[lowest + place * apart], colour: colours[id] }));
}
/** The hook whose bell sounds lower than the one before it, or -1 when they go up all the way. */
export const firstSlip = (bells: readonly LadderBell[]) => bells.findIndex((bell, i) => i > 0 && bell.hz < bells[i - 1].hz);
/** How many waves to draw: a higher sound wobbles faster, so its waves sit closer together. */
export const wavesFor = (hz: number) => Math.round(hz / 262 * 4);
