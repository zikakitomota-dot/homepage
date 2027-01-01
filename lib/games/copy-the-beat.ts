// Copy the Beat: a short pattern of drum (1), sticks (2) and quiet beats (0) to hear, watch and copy.
import type { LogicDifficulty } from './logic-levels';

export const COPY_BEAT_ID = 'copy-the-beat';
export const COPY_BEAT_STARS_KEY = 'zalea-copy-the-beat-v1';
export const BEATS_PER_GAME = 3;

export type Hit = 0 | 1 | 2;
export type Beat = readonly Hit[];
export const beatLevels: Record<LogicDifficulty, { steps: number; sounds: 1 | 2; stepMs: number }> = {
  easy: { steps: 4, sounds: 1, stepMs: 600 }, medium: { steps: 4, sounds: 2, stepMs: 560 }, hard: { steps: 8, sounds: 2, stepMs: 430 },
};

/** Always starts with the drum, has a quiet beat to listen for, and uses every sound of its level. */
const goodBeat = (beat: Beat, sounds: number) => beat.includes(0) && beat.filter(Boolean).length >= 2 && (sounds === 1 || beat.includes(2)) && beat.filter((hit) => !hit).length <= beat.length / 2;
export function createBeats(difficulty: LogicDifficulty, random: () => number = Math.random): Beat[] {
  const { steps, sounds } = beatLevels[difficulty], beats: Beat[] = [];
  while (beats.length < BEATS_PER_GAME) {
    const beat: Hit[] = Array.from({ length: steps }, (_, i) => i === 0 ? 1 : random() < 0.35 ? 0 : sounds === 2 && random() < 0.5 ? 2 : 1);
    if (goodBeat(beat, sounds) && !beats.some((other) => other.join() === beat.join())) beats.push(beat);
  }
  return beats;
}
/** The first beat that is different, or -1 when both sound the same. */
export const firstDifference = (beat: Beat, mine: Beat) => beat.findIndex((hit, i) => hit !== mine[i]);
