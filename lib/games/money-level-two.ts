// Money Match Level 2: the child runs the toy shop. Easy adds two prices, Medium gives change by counting up
// from the price, and Hard does both. Uses the same learning coins and notes as Level 1.
import { shuffle, type LogicDifficulty } from './logic-levels';
import { getEducationalDenominations, type MoneyCurrencyCode } from './money-match';
import type { PictureId } from './town-things';

export const MONEY_TWO_ID = 'money-match-level-2';
export const MONEY_TWO_STARS_KEY = 'zalea-money-match-level-2-v1';
export const CUSTOMERS_PER_GAME = 3;
/** Room on the counter; far more than any answer needs. */
export const COUNTER_LIMIT = 20;

export type ShopThing = { name: string; picture: PictureId; price: number };
/** `paid` is null when the child pays the exact total, or the note the customer hands over. `target` is what to put down. */
export type Customer = { things: readonly ShopThing[]; total: number; paid: number | null; target: number };

const toys: readonly (readonly [string, PictureId])[] = [
  ['ball', 'ball'], ['balloon', 'balloon'], ['blocks', 'blocks'], ['story book', 'book'], ['comic', 'comic'], ['toy duck', 'duck'], ['robot', 'robot'],
  ['stickers', 'stickers'], ['teddy', 'teddy'], ['toy car', 'toycar'], ['notebook', 'notebook'], ['torch', 'torch'],
];
const pick = (from: number, to: number, random: () => number) => from + Math.floor(random() * (to - from + 1));

/** The fewest coins and notes that make an amount, biggest first. Every amount in the game ends in 0, so this always works. */
export function fewestPieces(amount: number, currency: MoneyCurrencyCode): string[] {
  const best: (string[] | null)[] = [[]];
  for (let at = 5; at <= amount; at += 5) {
    let found: string[] | null = null;
    for (const { id, value } of getEducationalDenominations(currency)) {
      const before = at >= value && value % 5 === 0 ? best[(at - value) / 5] : null;
      if (before && (!found || before.length + 1 < found.length)) found = [id, ...before];
    }
    best.push(found);
  }
  const value = (id: string) => getEducationalDenominations(currency).find((piece) => piece.id === id)!.value;
  return [...(best[amount / 5] ?? [])].sort((a, b) => value(b) - value(a));
}

/** Three customers with different toys and different amounts. */
export function createCustomers(difficulty: LogicDifficulty, random: () => number = Math.random): Customer[] {
  const shelf = shuffle(toys, random), customers: Customer[] = [];
  while (customers.length < CUSTOMERS_PER_GAME) {
    const prices = difficulty === 'medium' ? [pick(12, 94, random) * 10] : [pick(11, 49, random) * 10, pick(11, 49, random) * 10];
    // Whole prices need no coins, and the same price twice is confusing to talk about.
    if (prices.some((price) => price % 100 === 0) || prices[0] === prices[1]) continue;
    const total = prices.reduce((sum, price) => sum + price, 0);
    const paid = difficulty === 'easy' ? null : total < 500 ? 500 : 1000;
    const target = paid === null ? total : paid - total;
    if (total >= 1000 || target > 700 || total % 100 === 0 && difficulty === 'hard' || customers.some((other) => other.target === target)) continue;
    const from = customers.length * 2;
    customers.push({ things: prices.map((price, i) => ({ name: shelf[from + i][0], picture: shelf[from + i][1], price })), total, paid, target });
  }
  return customers;
}

/** Counting up from the price, as a shopkeeper does: first to the next whole ringgit or dollar, then to the note. */
export function countUp(from: number, paid: number): number[] {
  const whole = Math.ceil(from / 100) * 100;
  return [from, whole, paid].filter((stop, i, all) => i === 0 || stop > all[i - 1]);
}
