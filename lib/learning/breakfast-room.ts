// Breakfast Room: the second open room of The Wobbly Hotel (3.0 Reading Skill). The whole activity is in English.
// Part 1 spells CVC and CCVC words with letters on toast, part 2 reads a guest's order, part 3 reads a menu.
// Paths, SP codes and saved progress for every room live in wobbly-hotel.ts.
import { guests, type BreakfastSegmentId, type Clip, type GuestId } from './wobbly-hotel';
import audioData from './breakfast-room-audio.json';

export type WordId = 'jam' | 'bun' | 'nut' | 'pan' | 'jug' | 'cup' | 'hat' | 'bag' | 'plum' | 'crab' | 'drum' | 'flag';
export type FoodId = 'egg' | 'bun' | 'fish' | 'jam' | 'banana';
export type ThingId = WordId | FoodId | 'apple';
/** Consonant-vowel-consonant words, then words that start with two consonants. */
export const cvcWords: readonly WordId[] = ['jam', 'bun', 'nut', 'pan', 'jug', 'cup', 'hat', 'bag'];
export const ccvcWords: readonly WordId[] = ['plum', 'crab', 'drum', 'flag'];
export const words: readonly WordId[] = [...cvcWords, ...ccvcWords];
export const wordSentence = (w: WordId) => (w === 'jam' ? 'This is jam.' : `This is a ${w}.`);

export type Order = { id: string; text: string; wants: readonly [ThingId, ThingId] };
export const orders: readonly Order[] = [
  { id: 'order-egg-bun', text: 'An egg and a bun, please.', wants: ['egg', 'bun'] },
  { id: 'order-bun-jam', text: 'A bun and jam, please.', wants: ['bun', 'jam'] },
  { id: 'order-plum-fish', text: 'A plum and a fish, please.', wants: ['plum', 'fish'] },
  { id: 'order-apple-cup', text: 'An apple and a cup, please.', wants: ['apple', 'cup'] },
  { id: 'order-banana-egg', text: 'A banana and an egg, please.', wants: ['banana', 'egg'] },
  { id: 'order-nut-jug', text: 'A nut and a jug, please.', wants: ['nut', 'jug'] },
];
const trayThings: readonly ThingId[] = ['egg', 'bun', 'jam', 'fish', 'plum', 'apple', 'cup', 'banana', 'nut', 'jug', 'pan', 'crab'];

export const foods: readonly FoodId[] = ['egg', 'bun', 'fish', 'jam', 'banana'];
export type Price = 1 | 2 | 3 | 4 | 5;
const numberWords: Record<Price, string> = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five' };
export type Hour = 6 | 7 | 8 | 9;
export const hours: readonly Hour[] = [6, 7, 8, 9];
export type Menu = { opens: Hour; items: { food: FoodId; price: Price }[] };

export type SpellRound = { kind: 'spell'; word: WordId; /** Letters already on the toast, by position. */ given: boolean[]; tiles: string[] };
export type OrderRound = { kind: 'order'; order: Order; guest: GuestId; tray: ThingId[] };
export type MenuRound =
  | { kind: 'menu'; ask: 'time'; choices: Hour[]; answer: Hour }
  | { kind: 'menu'; ask: 'price'; food: FoodId; choices: Price[]; answer: Price }
  | { kind: 'menu'; ask: 'food'; price: Price; answer: FoodId };
export type Round = SpellRound | OrderRound | MenuRound;
export type Morning = { menu: Menu; rounds: Round[] };
export const segmentOfRound = (r: Round): BreakfastSegmentId => (r.kind === 'spell' ? 'words' : r.kind === 'order' ? 'orders' : 'menu');

type Rand = () => number;
function shuffle<T>(list: readonly T[], rand: Rand): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const pick = <T,>(list: readonly T[], n: number, rand: Rand) => shuffle(list, rand).slice(0, n);

// Only letters from the first half of the phonics table. No k: it makes the same sound as c.
const vowels = ['a', 'e', 'i', 'o', 'u'], consonants = ['s', 't', 'p', 'n', 'm', 'd', 'g', 'r', 'h', 'b', 'f', 'l'];
/** missing: which letter the child adds. "all" leaves the whole word to spell. */
function spell(word: WordId, missing: 'first' | 'last' | 'all', rand: Rand): SpellRound {
  const letters = word.split('');
  const given = letters.map((_, i) => (missing === 'all' ? false : missing === 'first' ? i !== 0 : i !== letters.length - 1));
  const needed = letters.filter((_, i) => !given[i]);
  const spare = (from: string[], n: number) => pick(from.filter((l) => !letters.includes(l)), n, rand);
  const extra = missing === 'all' ? [...spare(vowels, 1), ...spare(consonants, 1)] : spare(consonants, 2);
  let tiles = shuffle([...needed, ...extra], rand);
  if (needed.length > 1 && tiles.join('').startsWith(word)) tiles = [...tiles].reverse(); // never already spelled
  return { kind: 'spell', word, given, tiles };
}

/** One morning: four words, three orders and four questions about the menu. */
export function createMorning(rand: Rand = Math.random, lastGuest?: GuestId | null): Morning {
  const [w1, w2, w3] = pick(cvcWords, 3, rand);
  const prices = shuffle([1, 2, 3, 4, 5] as Price[], rand);
  const menu: Menu = { opens: pick(hours, 1, rand)[0], items: shuffle(foods, rand).map((food, i) => ({ food, price: prices[i] })) };
  const who = shuffle(guests.map((g) => g.id), rand);
  if (lastGuest && who[0] === lastGuest) who.push(who.shift()!);
  const [p1, p2, f] = pick(menu.items, 3, rand);
  const priceRound = (item: Menu['items'][number]): MenuRound => ({ kind: 'menu', ask: 'price', food: item.food, answer: item.price, choices: shuffle([item.price, ...pick(prices.filter((x) => x !== item.price), 2, rand)], rand) });
  return {
    menu,
    rounds: [
      spell(w1, 'first', rand), spell(w2, 'last', rand), spell(w3, 'all', rand), spell(pick(ccvcWords, 1, rand)[0], 'all', rand),
      ...pick(orders, 3, rand).map((order, i): OrderRound => ({ kind: 'order', order, guest: who[i], tray: shuffle([...order.wants, ...pick(trayThings.filter((x) => !order.wants.includes(x)), 3, rand)], rand) })),
      { kind: 'menu', ask: 'time', answer: menu.opens, choices: shuffle([menu.opens, ...pick(hours.filter((h) => h !== menu.opens), 2, rand)], rand) },
      priceRound(p1), { kind: 'menu', ask: 'food', price: f.price, answer: f.food }, priceRound(p2),
    ],
  };
}

export const menuQuestion = (r: MenuRound): string => (r.ask === 'time' ? 'What time is breakfast?' : r.ask === 'price' ? `How much is the ${r.food}?` : `Which food is ${numberWords[r.price]} ringgit?`);
/** The full answer, to read after getting it right. */
export const menuAnswer = (r: MenuRound): string => (r.ask === 'time' ? `Breakfast is at ${r.answer} o’clock.` : r.ask === 'price' ? `The ${r.food} is RM${r.answer}.` : `The ${r.answer} is RM${r.price}.`);

export const clips = audioData.clips as readonly Clip[];
const clipPaths = Object.fromEntries(clips.map((c) => [c.id, c.path])) as Record<string, string>;
export const clipId = (r: Round): string => (r.kind === 'spell' ? `word-${r.word}` : r.kind === 'order' ? r.order.id : r.ask === 'time' ? 'menu-time' : r.ask === 'price' ? `menu-price-${r.food}` : `menu-food-${r.price}`);
export const roundClip = (r: Round): string => clipPaths[clipId(r)];
/** Everything that needs a recording, with the exact words it must say. */
export const clipTexts: Record<string, string> = Object.fromEntries([
  ...words.map((w) => [`word-${w}`, wordSentence(w)]), ...orders.map((o) => [o.id, o.text]), ['menu-time', 'What time is breakfast?'],
  ...foods.map((f) => [`menu-price-${f}`, `How much is the ${f}?`]), ...([1, 2, 3, 4, 5] as Price[]).map((p) => [`menu-food-${p}`, `Which food is ${numberWords[p]} ringgit?`]),
]);
