// Pack the School Bag: read what today needs and pack only that. Easy shows a picture list, Medium gives the
// day's plans to work it out from, and Hard starts with yesterday's things still in the bag.
import { shuffle, type LogicDifficulty } from './logic-levels';
import type { PictureId } from './town-things';

export const BAG_ID = 'pack-the-school-bag';
export const BAG_STARS_KEY = 'zalea-pack-the-school-bag-v1';
export const MORNINGS_PER_GAME = 3;

export type Plan = { id: string; text: string; needs: readonly PictureId[] };
/** `plans` is empty on Easy, where the child packs from a picture list instead. `bag` is what is already inside. */
export type Morning = { plans: readonly Plan[]; needs: readonly PictureId[]; things: readonly PictureId[]; bag: readonly PictureId[] };

const weather: readonly Plan[] = [
  { id: 'rain', text: 'Rain is coming', needs: ['umbrella'] },
  { id: 'sun', text: 'Hot sun at playtime', needs: ['hat'] },
];
const lessons: readonly Plan[] = [
  { id: 'swim', text: 'Swimming', needs: ['swimsuit', 'towel'] },
  { id: 'library', text: 'Library day', needs: ['book'] },
  { id: 'lunch', text: 'Lunch at school', needs: ['lunch'] },
  { id: 'write', text: 'Writing a story', needs: ['pencil', 'notebook'] },
  { id: 'race', text: 'Running race', needs: ['shoes'] },
  { id: 'bugs', text: 'Look closely at bugs', needs: ['magnifier'] },
  { id: 'shadows', text: 'Shadow show in the dark', needs: ['torch'] },
  { id: 'toy', text: 'Show your soft toy', needs: ['teddy'] },
  { id: 'walk', text: 'Long, thirsty walk', needs: ['water'] },
];
export const bagPlans = [...weather, ...lessons];

export const thingNames: Partial<Record<PictureId, string>> = {
  umbrella: 'umbrella', hat: 'sun hat', swimsuit: 'swimsuit', towel: 'towel', book: 'library book', lunch: 'lunch box', pencil: 'pencil', notebook: 'notebook', shoes: 'running shoes',
  magnifier: 'magnifying glass', torch: 'torch', teddy: 'teddy', water: 'water bottle',
  lamp: 'lamp', pyjamas: 'pyjamas', blanket: 'blanket', bowl: 'bowl', soap: 'soap', robot: 'toy robot', toycar: 'toy car', blocks: 'blocks', sponge: 'sponge', plant: 'pot plant',
};
const homeThings: readonly PictureId[] = ['lamp', 'pyjamas', 'blanket', 'bowl', 'soap', 'robot', 'toycar', 'blocks', 'sponge', 'plant'];
/** Clearly for another day. Lunch, water, writing things and the umbrella are left out, because packing them is always sensible. */
const otherDays: readonly PictureId[] = ['swimsuit', 'shoes', 'magnifier', 'torch', 'teddy'];
const sizes: Record<LogicDifficulty, number> = { easy: 8, medium: 8, hard: 10 };

function createMorning(difficulty: LogicDifficulty, plans: readonly Plan[], random: () => number): Morning {
  const needs = difficulty === 'easy' ? shuffle(bagPlans.flatMap((plan) => plan.needs), random).slice(0, 4) : plans.flatMap((plan) => plan.needs);
  const wrongDay = shuffle(otherDays.filter((id) => !needs.includes(id)), random).slice(0, 2);
  const extra = [...wrongDay, ...shuffle(homeThings, random)].slice(0, sizes[difficulty] - needs.length);
  const things = shuffle([...needs, ...extra], random);
  return { plans: difficulty === 'easy' ? [] : plans, needs, things, bag: difficulty === 'hard' ? shuffle([needs[needs.length - 1], ...extra.slice(0, 2)], random) : [] };
}

/** Three mornings. Medium and Hard never repeat a plan, apart from the weather. */
export function createMornings(difficulty: LogicDifficulty, random: () => number = Math.random): Morning[] {
  const order = shuffle(lessons, random), sky = shuffle(weather, random), each = difficulty === 'hard' ? 3 : 2;
  return Array.from({ length: MORNINGS_PER_GAME }, (_, i) => createMorning(difficulty, shuffle([sky[i % 2], ...order.slice(i * each, (i + 1) * each)], random), random));
}

export type BagCheck = { ok: true } | { ok: false; extra?: PictureId; missing?: PictureId; plan?: Plan };
/** What to fix first: something that should stay at home, then something forgotten. */
export function checkBag({ needs, plans }: Morning, bag: readonly PictureId[]): BagCheck {
  const extra = bag.find((id) => !needs.includes(id));
  if (extra) return { ok: false, extra };
  const missing = needs.find((id) => !bag.includes(id));
  return missing ? { ok: false, missing, plan: plans.find((plan) => plan.needs.includes(missing)) } : { ok: true };
}
