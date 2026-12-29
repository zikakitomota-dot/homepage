// Pizza Party: cut a pizza into fair shares (Easy), then fill orders such as "one half" from a pizza
// that is already cut (Medium: one order, Hard: two orders).
import { shuffle, type LogicDifficulty } from './logic-levels';

export const PIZZA_PARTY_ID = 'pizza-party';
export const PIZZA_PARTY_STARS_KEY = 'zalea-pizza-party-v1';
export const PIZZAS_PER_GAME = 3;

export type Fraction = readonly [top: number, bottom: number];
export type PizzaRound =
  | { kind: 'share'; friends: number }
  | { kind: 'order'; slices: number; orders: readonly Fraction[] };

/** Every way the pizza can be cut, in the order the taps go round. */
export const pizzaCuts = [1, 2, 3, 4, 6, 8] as const;
const parts: Record<number, readonly [one: string, many: string]> = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'] };
const counts = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

export function fractionWords([top, bottom]: Fraction) {
  return `${counts[top]} ${parts[bottom][top === 1 ? 0 : 1]}`;
}
/** How many slices an order is, for example one half of 8 slices is 4. */
export const slicesFor = ([top, bottom]: Fraction, slices: number) => (top * slices) / bottom;
/** The same amount with the smallest numbers: 2 of 8 is one quarter. */
export function simplest([top, bottom]: Fraction): Fraction {
  let a = top, b = bottom;
  while (b) [a, b] = [b, a % b];
  return [top / a, bottom / a];
}

export type Share = { each: number; left: number };
export const shareOut = (slices: number, friends: number): Share => ({ each: Math.floor(slices / friends), left: slices % friends });

const friendCounts = [2, 3, 4, 6];
const single: readonly Fraction[] = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]];
const pairs: readonly (readonly [Fraction, Fraction])[] = [
  [[1, 2], [1, 4]], [[1, 4], [1, 2]], [[1, 2], [1, 3]], [[1, 3], [1, 2]], [[1, 4], [3, 4]], [[1, 3], [2, 3]], [[1, 2], [1, 6]], [[1, 2], [1, 8]], [[1, 4], [1, 8]], [[1, 3], [1, 6]], [[3, 4], [1, 8]], [[2, 3], [1, 6]],
];

/** Three different rounds for one game. */
export function createPizzas(difficulty: LogicDifficulty, random: () => number = Math.random): PizzaRound[] {
  if (difficulty === 'easy') return shuffle(friendCounts, random).slice(0, PIZZAS_PER_GAME).map((friends) => ({ kind: 'share', friends }));
  const orders: readonly (readonly Fraction[])[] = difficulty === 'medium' ? single.map((order) => [order]) : pairs;
  return shuffle(orders, random).slice(0, PIZZAS_PER_GAME).map((wanted) => {
    // The slices are always smaller than the biggest part asked for, so the child has to work out how many.
    const fits = [4, 6, 8].filter((slices) => wanted.every((order) => Number.isInteger(slicesFor(order, slices))) && wanted.some(([, bottom]) => bottom < slices));
    return { kind: 'order', slices: fits[Math.floor(random() * fits.length)], orders: wanted };
  });
}
