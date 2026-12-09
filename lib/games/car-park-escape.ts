// Car Park Escape: a slide-the-cars puzzle on a 6 × 6 car park. Every vehicle keeps its lane and
// only slides along its own length. The yellow car (vehicle 0) always sits in the exit row and is
// free when it reaches the exit on the right. Pure data and logic, so the solver can be tested.

export const CAR_PARK_GAME_ID = 'car-park-escape';
export const CAR_PARK_SIZE = 6;
/** The row the exit is on. The yellow car always drives along this row. */
export const EXIT_ROW = 2;

export type VehicleKind = 'hero' | 'car' | 'van' | 'bike';
export type Vehicle = { horizontal: boolean; length: number; lane: number; start: number; kind: VehicleKind; name: string; colour: string };
export type CarParkLevel = { id: number; name: string; vehicles: readonly Vehicle[] };
/** A move: slide vehicle `index` so its first square is at `to`. */
export type CarParkMove = readonly [index: number, to: number];

const carNames = [
  ['blue van', '#4f8fc0'], ['mint car', '#7fc0a4'], ['coral car', '#ec8a7d'], ['lilac car', '#ab98d6'], ['tan car', '#d9ab72'],
  ['green car', '#78b07c'], ['silver car', '#aab8c8'], ['peach car', '#f0a978'], ['plum car', '#c486aa'], ['teal van', '#4fa7a6'],
  ['red van', '#d8675a'], ['sky car', '#83b9e3'], ['lime car', '#b5cc6a'],
] as const;

/**
 * Levels are written as one code per vehicle: direction (h or v), length, lane, start square, and an
 * optional b for a motorbike. 'h220' is a horizontal 2-long vehicle in row 2 starting at column 0.
 * The first vehicle is always the yellow car in the exit row.
 */
const levelCodes: readonly (readonly [string, readonly string[]])[] = [
  ['First drive out', ['h220', 'v331']],
  ['The bike bay', ['h220', 'v331', 'h242b']],
  ['Busy corner', ['h220', 'v331', 'h242b', 'v213', 'v243', 'h250']],
  ['Tea break', ['h221', 'v341', 'h243', 'v223', 'v253', 'h252', 'v201', 'h202']],
  ['Rainy day', ['h220', 'v330', 'h252', 'h201', 'h343', 'v222', 'v241', 'v204', 'h233']],
  ['School run', ['h220', 'v330', 'h252', 'h201', 'h343', 'v222', 'h310', 'v251', 'v241', 'h204', 'h234']],
  ['Lights out', ['h220', 'v331', 'h242b', 'v213', 'v243', 'h250', 'v251', 'v253', 'v200', 'h204', 'h252']],
  ['Last car home', ['h220', 'v330', 'h252', 'h201', 'h341', 'v222', 'h310', 'v250', 'v241', 'h234', 'v254']],
];

export function parseVehicle(code: string, index: number): Vehicle {
  const match = /^([hv])([23])(\d)(\d)(b?)$/.exec(code);
  if (!match) throw new Error(`Bad vehicle code: ${code}`);
  const [, axis, length, lane, start, bike] = match;
  const kind: VehicleKind = index === 0 ? 'hero' : bike ? 'bike' : length === '3' ? 'van' : 'car';
  const [name, colour] = index === 0 ? ['yellow car', '#ffd04f'] : kind === 'bike' ? ['motorbike', '#e98b5a'] : carNames[(index - 1) % carNames.length];
  return { horizontal: axis === 'h', length: Number(length), lane: Number(lane), start: Number(start), kind, name: kind === 'van' && !name.endsWith('van') ? name.replace('car', 'van') : name, colour };
}

export const carParkLevels: readonly CarParkLevel[] = levelCodes.map(([name, codes], id) => ({ id, name, vehicles: codes.map(parseVehicle) }));

export const startPositions = (level: CarParkLevel) => level.vehicles.map((v) => v.start);

/** The squares a vehicle covers, as row * 6 + column. */
export function cellsOf(vehicle: Vehicle, at: number) {
  return Array.from({ length: vehicle.length }, (_, k) => vehicle.horizontal ? vehicle.lane * CAR_PARK_SIZE + at + k : (at + k) * CAR_PARK_SIZE + vehicle.lane);
}

/** The lowest and highest start square vehicle `i` can slide to without driving through anything. */
export function slideLimits(vehicles: readonly Vehicle[], positions: readonly number[], i: number): [number, number] {
  const a = vehicles[i];
  let lo = 0, hi = CAR_PARK_SIZE - a.length;
  for (let j = 0; j < vehicles.length; j += 1) {
    if (i === j) continue;
    const b = vehicles[j];
    if (a.horizontal === b.horizontal && a.lane !== b.lane) continue;
    if (a.horizontal !== b.horizontal && (a.lane < positions[j] || a.lane >= positions[j] + b.length)) continue;
    // b blocks part of a's lane, from `left` up to (not including) `right`.
    const left = a.horizontal === b.horizontal ? positions[j] : b.lane;
    const right = left + (a.horizontal === b.horizontal ? b.length : 1);
    if (right <= positions[i]) lo = Math.max(lo, right);
    else if (left >= positions[i] + a.length) hi = Math.min(hi, left - a.length);
  }
  return [lo, hi];
}

export const isEscaped = (positions: readonly number[]) => positions[0] === CAR_PARK_SIZE - 2;

export function canMove(vehicles: readonly Vehicle[], positions: readonly number[], [i, to]: CarParkMove) {
  if (i < 0 || i >= vehicles.length || to === positions[i]) return false;
  const [lo, hi] = slideLimits(vehicles, positions, i);
  return to >= lo && to <= hi;
}

/**
 * Breadth-first search for the fewest moves out. A move is one slide of one vehicle, any distance.
 * Returns the first move of a shortest solution and its length, or null when there is no way out.
 */
export function solveCarPark(vehicles: readonly Vehicle[], start: readonly number[]): { first: CarParkMove | null; moves: number; path: CarParkMove[] } | null {
  if (isEscaped(start)) return { first: null, moves: 0, path: [] };
  const key = (p: readonly number[]) => p.join('');
  const parent = new Map<string, [string, CarParkMove] | null>([[key(start), null]]);
  const queue: number[][] = [[...start]];
  for (let k = 0; k < queue.length; k += 1) {
    const p = queue[k];
    for (let i = 0; i < vehicles.length; i += 1) {
      const [lo, hi] = slideLimits(vehicles, p, i);
      for (let n = lo; n <= hi; n += 1) {
        if (n === p[i]) continue;
        const next = p.slice(); next[i] = n;
        const id = key(next);
        if (parent.has(id)) continue;
        parent.set(id, [key(p), [i, n]]);
        if (isEscaped(next)) {
          const path: CarParkMove[] = [];
          for (let at: string | undefined = id; at && parent.get(at); at = parent.get(at)![0]) path.unshift(parent.get(at)![1]);
          return { first: path[0], moves: path.length, path };
        }
        queue.push(next);
      }
    }
  }
  return null;
}

/** Stars for a level: the fewest moves earns three, up to half as many again two, anything else one. */
export function carParkStars(moves: number, best: number) {
  return moves <= best ? 3 : moves <= Math.ceil(best * 1.5) ? 2 : 1;
}

export type CarParkHint = { index: number; to: number; direction: 'left' | 'right' | 'up' | 'down'; squares: number };
export function describeMove(vehicles: readonly Vehicle[], positions: readonly number[], [index, to]: CarParkMove): CarParkHint {
  const v = vehicles[index], forward = to > positions[index];
  return { index, to, direction: v.horizontal ? (forward ? 'right' : 'left') : (forward ? 'down' : 'up'), squares: Math.abs(to - positions[index]) };
}

/** Checks a level is well formed: vehicles inside the car park, no overlaps, yellow car in the exit row. */
export function validateLevel(level: CarParkLevel) {
  const problems: string[] = [];
  const hero = level.vehicles[0];
  if (!hero || !hero.horizontal || hero.length !== 2 || hero.lane !== EXIT_ROW) problems.push('the yellow car must be a horizontal 2-long car in the exit row');
  const taken = new Set<number>();
  level.vehicles.forEach((v, i) => {
    if (v.start < 0 || v.start + v.length > CAR_PARK_SIZE || v.lane < 0 || v.lane >= CAR_PARK_SIZE) problems.push(`vehicle ${i} is outside the car park`);
    for (const c of cellsOf(v, v.start)) { if (taken.has(c)) problems.push(`vehicle ${i} overlaps square ${c}`); taken.add(c); }
  });
  return problems;
}
