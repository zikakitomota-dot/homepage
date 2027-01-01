// Float or Sink: guess first, then test. Easy uses everyday things, Medium uses surprising ones, and Hard loads a
// boat until the water reaches its line. Every thing names what it is made of, because that is what decides it.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const FLOAT_ID = 'float-or-sink';
export const FLOAT_STARS_KEY = 'zalea-float-or-sink-v1';
export const TANKS_PER_GAME = 3;
export const THINGS_PER_TANK = 4;

export const floatThings = {
  ball: { name: 'beach ball', floats: true, why: 'The beach ball is full of air, so it floats.' },
  duck: { name: 'rubber duck', floats: true, why: 'The rubber duck is hollow, with air inside.' },
  leaf: { name: 'leaf', floats: true, why: 'The leaf is light for its size.' },
  cork: { name: 'cork', floats: true, why: 'Cork is full of tiny pockets of air.' },
  bottle: { name: 'empty bottle', floats: true, why: 'The lid keeps the air in, so the bottle floats.' },
  log: { name: 'wooden log', floats: true, why: 'The log is big, but wood is light for its size.' },
  apple: { name: 'apple', floats: true, why: 'There is a lot of air inside an apple.' },
  watermelon: { name: 'watermelon', floats: true, why: 'Big and heavy, but the watermelon is light for its size.' },
  ice: { name: 'ice cube', floats: true, why: 'Ice is a little lighter than the same amount of water.' },
  candle: { name: 'wax candle', floats: true, why: 'Wax is light for its size.' },
  orange: { name: 'whole orange', floats: true, why: 'The peel has air in it, like a life jacket.' },
  stone: { name: 'stone', floats: false, why: 'The stone is heavy for its size.' },
  key: { name: 'metal key', floats: false, why: 'Metal is heavy for its size, even a small key.' },
  coin: { name: 'metal coin', floats: false, why: 'The coin is small, but metal is heavy for its size.' },
  spoon: { name: 'metal spoon', floats: false, why: 'The metal spoon is heavy for its size.' },
  brick: { name: 'clay brick', floats: false, why: 'The brick is heavy for its size.' },
  peeled: { name: 'peeled orange', floats: false, why: 'With no peel there is less air, so it sinks.' },
  grape: { name: 'grape', floats: false, why: 'The grape is tiny, but a bit heavier than the same amount of water.' },
  marble: { name: 'glass marble', floats: false, why: 'The marble is small, but glass is heavy for its size.' },
  potato: { name: 'raw potato', floats: false, why: 'The potato is a bit heavier than the same amount of water.' },
  egg: { name: 'fresh egg', floats: false, why: 'A fresh egg has only a little air inside.' },
} as const;
export type FloatId = keyof typeof floatThings;
const pools: Record<'easy' | 'medium', readonly FloatId[]> = {
  easy: ['ball', 'duck', 'leaf', 'cork', 'bottle', 'log', 'stone', 'key', 'coin', 'spoon', 'brick', 'marble'],
  medium: ['watermelon', 'log', 'apple', 'ice', 'candle', 'orange', 'peeled', 'grape', 'marble', 'potato', 'egg', 'coin'],
};

/** Three tanks with nothing repeated, and always a mix of floating and sinking. */
export function createTanks(difficulty: 'easy' | 'medium', random: () => number = Math.random): FloatId[][] {
  const up = shuffle(pools[difficulty].filter((id) => floatThings[id].floats), random), down = shuffle(pools[difficulty].filter((id) => !floatThings[id].floats), random);
  return shuffle([1, 2, 3], random).map((floating) => shuffle([...up.splice(0, floating), ...down.splice(0, THINGS_PER_TANK - floating)], random));
}

export type Boat = { crates: readonly number[]; holds: number };
/** Five different crates. Three of them make exactly what the boat can hold. */
export function createBoats(random: () => number = Math.random): Boat[] {
  const boats: Boat[] = [];
  while (boats.length < TANKS_PER_GAME) {
    const crates = shuffle([1, 2, 3, 4, 5, 6, 7, 8], random).slice(0, 5), holds = crates[0] + crates[1] + crates[2];
    if (holds < 9 || holds > 16 || boats.some((boat) => boat.holds === holds)) continue;
    boats.push({ crates: shuffle(crates, random), holds });
  }
  return boats;
}
export const loadOf = (boat: Boat, on: readonly number[]) => on.reduce((sum, i) => sum + boat.crates[i], 0);

/** Crates that finish the load from here, or null when something has to come off first. */
export function finishLoad(boat: Boat, on: readonly number[]): number[] | null {
  const rest = boat.crates.map((_, i) => i).filter((i) => !on.includes(i)), need = boat.holds - loadOf(boat, on);
  for (let pick = 0; pick < 2 ** rest.length; pick += 1) {
    const some = rest.filter((_, n) => pick & (1 << n));
    if (loadOf(boat, some) === need) return some;
  }
  return null;
}
