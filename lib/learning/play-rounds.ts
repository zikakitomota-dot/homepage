// Round shapes shared by several Tahun 2 games: sort things into bins, and put things in order.
import type { Bi } from './lang';
import { sample, shuffle, type Rand } from './rand';
import type { Level } from './tahun-2';

export type SortItem = { id: string; name: Bi; bin: string; icon?: string };
export type SortRound = { kind: 'sort'; code: string; ask: Bi; bins: { id: string; name: Bi }[]; items: SortItem[]; fact: Bi; why: Record<string, Bi> };
export type OrderRound = { kind: 'order'; code: string; ask: Bi; steps: { id: string; name: Bi; icon?: string }[]; mixed: number[]; fact: Bi; /** Shown for a wrong place; the usual one asks what happens before it. */ clue?: Bi };
/** One level of a game, and the learning standards it practises. */
export type LevelInfo = { level: Level; name: Bi; codes: readonly string[] };

/** A sorting round with `each` things for every bin. `why` is the clue shown when something goes in the wrong bin. */
export function sortRound(code: string, ask: Bi, bins: { id: string; name: Bi; why: Bi }[], pool: readonly SortItem[], each: number, fact: Bi, rand: Rand): SortRound {
  const items = bins.flatMap((b) => sample(pool.filter((x) => x.bin === b.id), each, rand));
  return { kind: 'sort', code, ask, bins: bins.map(({ id, name }) => ({ id, name })), items: shuffle(items, rand), fact, why: Object.fromEntries(bins.map((b) => [b.id, b.why])) };
}
/** An ordering round. The pieces never start out in the right order. */
export function orderRound(code: string, ask: Bi, steps: OrderRound['steps'], fact: Bi, rand: Rand): OrderRound {
  let mixed = steps.map((_, i) => i);
  for (let i = 0; i < 9 && mixed.every((n, k) => n === k); i++) mixed = shuffle(mixed, rand);
  if (mixed.every((n, k) => n === k)) mixed.reverse();
  return { kind: 'order', code, ask, steps, mixed, fact };
}
