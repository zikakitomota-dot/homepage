// Weigh It Up: one parcel has a rock inside. Compare parcels on a balance to find it.
// The heavy parcel weighs more than one plain parcel and less than two, so the side with more
// parcels always goes down and only equal numbers make a fair test.
import type { LogicDifficulty } from './logic-levels';

export const WEIGH_ID = 'weigh-it-up';
export const WEIGH_STARS_KEY = 'zalea-weigh-it-up-v1';
export const ROCKS_PER_GAME = 3;
export const parcelCounts: Record<LogicDifficulty, number> = { easy: 3, medium: 6, hard: 9 };

export type ParcelPlace = 'floor' | 'left' | 'right';
export type Parcels = { heavy: number; places: readonly ParcelPlace[] };
export type Tilt = 'empty' | 'uneven' | 'left' | 'right' | 'level';

export function createParcels(difficulty: LogicDifficulty, random: () => number = Math.random): Parcels {
  const count = parcelCounts[difficulty];
  return { heavy: Math.floor(random() * count), places: Array.from({ length: count }, () => 'floor') };
}

export const parcelsOn = ({ places }: Parcels, place: ParcelPlace) => places.flatMap((p, i) => (p === place ? [i] : []));
export const moveParcel = (parcels: Parcels, index: number, place: ParcelPlace): Parcels => ({ ...parcels, places: parcels.places.map((p, i) => (i === index ? place : p)) });
export const emptyScale = (parcels: Parcels): Parcels => ({ ...parcels, places: parcels.places.map(() => 'floor') });

/** What the weighing tells us: `uneven` is not a fair test, `left` and `right` name the heavy side. */
export function readScale(parcels: Parcels): Tilt {
  const left = parcelsOn(parcels, 'left'), right = parcelsOn(parcels, 'right');
  if (!left.length && !right.length) return 'empty';
  if (left.length !== right.length) return 'uneven';
  return left.includes(parcels.heavy) ? 'left' : right.includes(parcels.heavy) ? 'right' : 'level';
}

/** -1 when the left side is down, 1 when the right side is, 0 when level. */
export function scaleLean(parcels: Parcels) {
  const tilt = readScale(parcels);
  if (tilt === 'uneven') return parcelsOn(parcels, 'left').length > parcelsOn(parcels, 'right').length ? -1 : 1;
  return tilt === 'left' ? -1 : tilt === 'right' ? 1 : 0;
}

/** The parcels that this weighing proves have no rock. */
export function plainParcels(parcels: Parcels): readonly number[] {
  const tilt = readScale(parcels);
  if (tilt === 'empty' || tilt === 'uneven') return [];
  if (tilt === 'level') return parcels.places.flatMap((p, i) => (p === 'floor' ? [] : [i]));
  return parcels.places.flatMap((p, i) => (p === tilt ? [] : [i]));
}
