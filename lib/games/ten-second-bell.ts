// Ten-Second Bell: ring the bell when you think the time is up. The clock shows the first seconds,
// so the child hears the right counting speed, then hides.
import type { LogicDifficulty } from './logic-levels';

export const BELL_ID = 'ten-second-bell';
export const BELL_STARS_KEY = 'zalea-ten-second-bell-v1';
export const GOES_PER_GAME = 3;
export const bellTargets: Record<LogicDifficulty, number> = { easy: 3, medium: 5, hard: 10 };

/** How many seconds the clock stays in sight. */
export const clockShows = (target: number) => Math.min(2, target - 2);
/** Seconds to one decimal place, the way they are shown. */
export const toTenths = (seconds: number) => Math.round(seconds * 10) / 10;

export type BellCall = 'spot-on' | 'early' | 'late';
const SPOT_ON = 0.1;

export function bellCall(target: number, rang: number): BellCall {
  const off = toTenths(rang) - target;
  if (Math.abs(off) <= target * SPOT_ON + 1e-9) return 'spot-on';
  return off < 0 ? 'early' : 'late';
}

/** How far the closest go was from the target, in seconds. */
export const closestGo = (target: number, goes: readonly number[]) => toTenths(Math.min(...goes.map((rang) => Math.abs(toTenths(rang) - target))));

/** Only the closest go counts: within a tenth of the time earns three stars, a quarter earns two. */
export function bellStars(target: number, goes: readonly number[]) {
  const off = closestGo(target, goes) / target;
  return off <= SPOT_ON + 1e-9 ? 3 : off <= 0.25 ? 2 : 1;
}
