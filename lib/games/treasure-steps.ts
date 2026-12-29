// Treasure Steps: read a clue such as "2 squares east, 1 square north" and dig in the right square.
// North is always at the top of the map, as on most maps.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const TREASURE_STEPS_ID = 'treasure-steps';
export const TREASURE_STEPS_STARS_KEY = 'zalea-treasure-steps-v1';
export const MAPS_PER_GAME = 3;

export type Way = 'north' | 'east' | 'south' | 'west';
export type Landmark = 'boat' | 'palm tree' | 'hut' | 'big rock';
export type Leg = { way: Way; squares: number };
export type TreasureMap = { size: number; places: Readonly<Partial<Record<Landmark, number>>>; start: Landmark; legs: readonly Leg[]; treasure: number };

export const wayMoves: Record<Way, readonly [dx: number, dy: number]> = { north: [0, -1], east: [1, 0], south: [0, 1], west: [-1, 0] };
export const treasureLevels: Record<LogicDifficulty, { size: number; legs: number; ways: readonly Way[]; places: readonly Landmark[] }> = {
  easy: { size: 5, legs: 2, ways: ['north', 'east'], places: ['boat'] },
  medium: { size: 5, legs: 2, ways: ['north', 'east', 'south', 'west'], places: ['boat', 'palm tree', 'hut'] },
  hard: { size: 6, legs: 3, ways: ['north', 'east', 'south', 'west'], places: ['boat', 'palm tree', 'hut', 'big rock'] },
};

export const legWords = ({ way, squares }: Leg) => `${squares} ${squares === 1 ? 'square' : 'squares'} ${way}`;

/** Every square passed on the way, first one included, or null when the clue leaves the map. */
export function walk(size: number, from: number, legs: readonly Leg[]): number[] | null {
  let x = from % size, y = Math.floor(from / size);
  const path = [from];
  for (const { way, squares } of legs) for (let i = 0; i < squares; i += 1) {
    x += wayMoves[way][0]; y += wayMoves[way][1];
    if (x < 0 || y < 0 || x >= size || y >= size) return null;
    path.push(y * size + x);
  }
  return path;
}

/** Says where a square is from the start, for example "2 squares east, 1 square north". */
export function whereIs(size: number, from: number, to: number): string {
  const dx = (to % size) - (from % size), dy = Math.floor(to / size) - Math.floor(from / size);
  const legs: Leg[] = [];
  if (dx) legs.push({ way: dx > 0 ? 'east' : 'west', squares: Math.abs(dx) });
  if (dy) legs.push({ way: dy > 0 ? 'south' : 'north', squares: Math.abs(dy) });
  return legs.map(legWords).join(', ');
}

export function createTreasureMap(difficulty: LogicDifficulty, random: () => number = Math.random): TreasureMap {
  const { size, legs: count, ways, places } = treasureLevels[difficulty];
  const cells = Array.from({ length: size * size }, (_, i) => i);
  for (;;) {
    const spots = difficulty === 'easy' ? [size * (size - 1)] : shuffle(cells, random).slice(0, places.length);
    const start = places[Math.floor(random() * places.length)];
    const from = spots[places.indexOf(start)];
    const legs: Leg[] = [];
    for (let i = 0; i < count; i += 1) {
      const last = legs[i - 1]?.way;
      // Each part turns a corner, so no part undoes or repeats the one before.
      const turns = ways.filter((way) => !last || (wayMoves[way][0] === 0) !== (wayMoves[last][0] === 0));
      legs.push({ way: turns[Math.floor(random() * turns.length)], squares: 1 + Math.floor(random() * (size - 1)) });
    }
    const path = walk(size, from, legs);
    if (!path) continue;
    const treasure = path[path.length - 1];
    if (spots.includes(treasure)) continue;
    return { size, places: Object.fromEntries(places.map((place, i) => [place, spots[i]])), start, legs, treasure };
  }
}
