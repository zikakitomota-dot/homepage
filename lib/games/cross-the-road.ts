// Cross the Road: stop, look both ways, wait, look again, then walk. Nothing is timed, and nobody is ever hurt:
// the grown-up in the picture simply holds on until it is safe. Traffic keeps left, as in Malaysia and the UK.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const ROAD_ID = 'cross-the-road';
export const ROAD_STARS_KEY = 'zalea-cross-the-road-v1';
export const ROADS_PER_GAME = 3;

export const sides = ['right', 'left'] as const;
export type Side = (typeof sides)[number];
export type RoadKind = 'zebra' | 'lights';
/** `cars` is how many are still to come from each side. `green` is how many waits after the button until the green man. */
export type Road = { kind: RoadKind; cars: Record<Side, number>; green: number; places: readonly PlaceId[] };
export type RoadState = { cars: Record<Side, number>; seen: Record<Side, boolean>; pressed: boolean; waits: number };
export type View = 'coming' | 'stopped' | 'clear';

export const crossingPlaces = {
  zebra: { name: 'Zebra crossing', safe: true, why: 'Yes! Drivers look out for people at a zebra crossing.' },
  lights: { name: 'Crossing with lights', safe: true, why: 'Yes! The lights tell the cars to stop.' },
  parked: { name: 'Between parked cars', safe: false, why: 'Parked cars hide you. Drivers cannot see you there.' },
  bend: { name: 'On a bend', safe: false, why: 'You cannot see what is coming round the bend.' },
  bus: { name: 'In front of a bus', safe: false, why: 'The bus hides the road, and it hides you too.' },
  hill: { name: 'Top of a hill', safe: false, why: 'A car could be coming up the other side.' },
} as const;
export type PlaceId = keyof typeof crossingPlaces;
const unsafe: readonly PlaceId[] = ['parked', 'bend', 'bus', 'hill'];
const noneSeen = () => ({ left: false, right: false });

export function createRoads(difficulty: LogicDifficulty, random: () => number = Math.random): Road[] {
  const kinds: RoadKind[] = difficulty === 'easy' ? ['zebra', 'zebra', 'zebra'] : difficulty === 'medium' ? ['lights', 'lights', 'lights'] : shuffle<RoadKind>(['zebra', 'lights', random() < 0.5 ? 'zebra' : 'lights'], random);
  const first = random() < 0.5 ? 0 : 1, risky = shuffle(unsafe, random);
  return kinds.map((kind, i) => {
    const busy = sides[(first + i) % 2], quiet = sides[(first + i + 1) % 2], green = kind === 'lights' ? 1 + Math.floor(random() * 2) : 0;
    // At the lights, one car in the last two roads is still rolling when the green man comes on.
    const cars = { left: 0, right: 0 };
    cars[busy] = kind === 'lights' ? green + (i > 0 ? 1 : 0) : i > 0 && difficulty === 'hard' ? 2 : 1;
    cars[quiet] = i === 1 ? 1 : 0;
    return { kind, cars, green, places: difficulty === 'hard' ? shuffle<PlaceId>([kind, risky[i], risky[(i + 1) % 4]], random) : [] };
  });
}

export const startRoad = (road: Road): RoadState => ({ cars: { ...road.cars }, seen: noneSeen(), pressed: false, waits: 0 });
export const isGreen = (road: Road, state: RoadState) => road.kind === 'lights' && state.pressed && state.waits >= road.green;
export const viewOf = (road: Road, state: RoadState, side: Side): View => state.cars[side] > 0 ? 'coming' : isGreen(road, state) ? 'stopped' : 'clear';
export const look = (state: RoadState, side: Side): RoadState => ({ ...state, seen: { ...state.seen, [side]: true } });

/** Cars that are coming go past, the lights move on, and the child has to look again. */
export function wait(state: RoadState): RoadState {
  return { ...state, cars: { left: Math.max(0, state.cars.left - 1), right: Math.max(0, state.cars.right - 1) }, seen: noneSeen(), waits: state.pressed ? state.waits + 1 : 0 };
}

export type Crossing = 'ok' | 'press' | 'red' | 'look' | 'car';
/** Why it is not time to cross yet, in the order a child should think about it. */
export function canCross(road: Road, state: RoadState): Crossing {
  if (road.kind === 'lights' && !isGreen(road, state)) return state.pressed ? 'red' : 'press';
  if (sides.some((side) => state.seen[side] && viewOf(road, state, side) === 'coming')) return 'car';
  return sides.every((side) => state.seen[side]) ? 'ok' : 'look';
}
