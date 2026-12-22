// Needs vs Wants: a market stall, a few coins and something happening today. The child buys what today
// needs, then decides whether to spend or save what is left. The same thing can be a need on one day and
// a want on another, and wanting something is never treated as wrong. Pure data and logic for testing.
import type { PictureId } from './town-things';

export const NEEDS_GAME_ID = 'needs-vs-wants';
export const NEEDS_ROUNDS = 5;

export type StallItem = { id: PictureId; name: string; price: number; need: boolean; note: string };
export type MarketDay = { id: string; title: string; story: string; coins: number; items: readonly StallItem[] };

const need = (id: PictureId, name: string, price: number, note: string): StallItem => ({ id, name, price, need: true, note });
const want = (id: PictureId, name: string, price: number, note = ''): StallItem => ({ id, name, price, need: false, note });

/** `note` on a need says why today needs it; on another item it says when it could be a need. */
export const marketDays: readonly MarketDay[] = [
  { id: 'rain', title: 'A rainy school day', story: 'It is raining. I will walk to school and stay until the afternoon.', coins: 9, items: [
    need('umbrella', 'Umbrella', 4, 'It is raining. What will keep you dry?'), need('lunch', 'Lunch box', 3, 'You will be at school for a long time. What will you eat?'),
    want('balloon', 'Balloon', 2), want('stickers', 'Stickers', 1), want('toycar', 'Toy car', 3)] },
  { id: 'sports', title: 'A hot sports day', story: 'It is sunny and hot. I will run races outside.', coins: 7, items: [
    need('water', 'Water', 2, 'Running makes you thirsty. What will you drink?'), need('hat', 'Sun hat', 3, 'The sun is strong. What will shade your head?'),
    want('icecream', 'Ice cream', 2), want('blanket', 'Blanket', 4, 'A blanket is a need on a cold night, but not today.'), want('stickers', 'Stickers', 1)] },
  { id: 'camp', title: 'A cold night in a tent', story: 'I will sleep in a tent. It gets dark and cold at night.', coins: 11, items: [
    need('blanket', 'Blanket', 4, 'It gets cold at night. What will keep you warm?'), need('torch', 'Torch', 3, 'It gets dark. How will you see?'), need('water', 'Water', 2, 'You will be there all night. What will you drink?'),
    want('sweets', 'Sweets', 2), want('hat', 'Sun hat', 3, 'A sun hat is a need in hot sun, but not at night.'), want('teddy', 'Teddy', 4)] },
  { id: 'swim', title: 'A swimming lesson', story: 'I have a swimming lesson today.', coins: 9, items: [
    need('swimsuit', 'Swimsuit', 4, 'You will be in the pool. What will you wear?'), need('towel', 'Towel', 3, 'You will be wet after the lesson. How will you get dry?'),
    want('duck', 'Toy duck', 2), want('umbrella', 'Umbrella', 4, 'An umbrella is a need in the rain, but not in a pool.'), want('icecream', 'Ice cream', 2)] },
  { id: 'dinner', title: 'Dinner for the family', story: 'We will cook rice with egg and vegetables. The kitchen is empty.', coins: 9, items: [
    need('rice', 'Rice', 3, 'You will cook rice with egg and vegetables. Is it all in the basket?'), need('vegetables', 'Vegetables', 2, 'You will cook rice with egg and vegetables. Is it all in the basket?'), need('eggs', 'Eggs', 2, 'You will cook rice with egg and vegetables. Is it all in the basket?'),
    want('cake', 'Cake', 4), want('sweets', 'Sweets', 2), want('balloon', 'Balloon', 2)] },
  { id: 'school', title: 'A new school year', story: 'My shoes are too small, and my notebook is full.', coins: 10, items: [
    need('shoes', 'School shoes', 5, 'Your shoes are too small. What do your feet need?'), need('notebook', 'Notebook', 2, 'Your notebook is full. What will you write in?'),
    want('stickers', 'Stickers', 1), want('robot', 'Toy robot', 4), want('swimsuit', 'Swimsuit', 4, 'A swimsuit is a need at the pool, but not in class.')] },
  { id: 'wash', title: 'An empty bathroom shelf', story: 'My toothbrush is worn out, and the soap is finished.', coins: 6, items: [
    need('toothbrush', 'Toothbrush', 2, 'Your toothbrush is worn out. How will you clean your teeth?'), need('soap', 'Soap', 2, 'The soap is finished. How will you wash your hands?'),
    want('duck', 'Toy duck', 2), want('comic', 'Comic', 2), want('balloon', 'Balloon', 2)] },
  { id: 'cat', title: 'A hungry cat', story: 'The cat food is finished, and the water bowl is broken.', coins: 8, items: [
    need('catfood', 'Cat food', 3, 'The cat is hungry. What will it eat?'), need('bowl', 'Water bowl', 2, 'The water bowl is broken. How will the cat drink?'),
    want('ball', 'Ball', 2), want('ribbon', 'Ribbon', 1), want('robot', 'Toy robot', 4)] },
  { id: 'cold', title: 'At home with a cold', story: 'I have a runny nose. I am staying at home to rest.', coins: 8, items: [
    need('tissues', 'Tissues', 1, 'Your nose is runny. What will you wipe it with?'), need('soup', 'Soup', 3, 'You need to eat while you rest. What is warm and easy to eat?'), need('water', 'Water', 2, 'Your body needs to drink. What is missing?'),
    want('comic', 'Comic', 2), want('ball', 'Ball', 2), want('swimsuit', 'Swimsuit', 4, 'A swimsuit is a need at the pool, but not at home in bed.')] },
];

export const spent = (day: MarketDay, basket: readonly PictureId[]) => day.items.filter((item) => basket.includes(item.id)).reduce((sum, item) => sum + item.price, 0);
export const coinsLeft = (day: MarketDay, basket: readonly PictureId[]) => day.coins - spent(day, basket);
export const missingNeeds = (day: MarketDay, basket: readonly PictureId[]) => day.items.filter((item) => item.need && !basket.includes(item.id));
export const extras = (day: MarketDay, basket: readonly PictureId[]) => day.items.filter((item) => !item.need && basket.includes(item.id));
export const coinWord = (n: number) => `${n} ${n === 1 ? 'coin' : 'coins'}`;

/** What the cat says after a basket that covers every need. Saving and treating are both good endings. */
export function doneMessage(day: MarketDay, basket: readonly PictureId[]) {
  const left = coinsLeft(day, basket), treats = extras(day, basket);
  if (!treats.length) return `You got what today needs and saved ${coinWord(left)}.`;
  const names = treats.map((item) => item.name.toLowerCase()).join(' and ');
  return `You got what today needs first. Then you chose: ${names}. ${left ? `You still have ${coinWord(left)}.` : 'You used all your coins.'}`;
}

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

/** Five different days with their stalls shuffled. */
export const createMarketWeek = (random: () => number = Math.random): MarketDay[] =>
  shuffle(marketDays, random).slice(0, NEEDS_ROUNDS).map((day) => ({ ...day, items: shuffle(day.items, random) }));
