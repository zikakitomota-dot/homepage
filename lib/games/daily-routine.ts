// Daily Routine Builder: put the steps of everyday jobs in an order that works, then plan a routine of
// your own. Orders are checked with "this comes before that" rules rather than one fixed answer, so
// every order that makes sense is accepted. Pure data and logic, so the rules can be tested.
import type { PictureId } from './town-things';

export const ROUTINE_GAME_ID = 'daily-routine-builder';
export type PartOfDay = 'morning' | 'afternoon' | 'bedtime';
export const partsOfDay: readonly PartOfDay[] = ['morning', 'afternoon', 'bedtime'];
export const partNames: Record<PartOfDay, string> = { morning: 'Morning', afternoon: 'After school', bedtime: 'Bedtime' };

export type Step = { text: string; pic: PictureId };
/** Step `before` has to happen before step `after`; `why` is what the cat says when it does not. */
export type Rule = { before: number; after: number; why: string };
export type OrderRound = { kind: 'order'; id: string; title: string; steps: readonly Step[]; rules: readonly Rule[]; flexible?: string };
export type FixRound = { kind: 'fix'; id: string; story: string; question: string; choices: readonly Step[]; answer: number; why: string };
export type RoutineRound = OrderRound | FixRound;

const step = (text: string, pic: PictureId): Step => ({ text, pic });
const rule = (before: number, after: number, why: string): Rule => ({ before, after, why });
const order = (id: string, title: string, steps: Step[], rules: Rule[], flexible?: string): OrderRound => ({ kind: 'order', id, title, steps, rules, flexible });
const fix = (id: string, story: string, question: string, choices: Step[], answer: number, why: string): FixRound => ({ kind: 'fix', id, story, question, choices, answer, why });

export const routineRounds: Record<PartOfDay, readonly RoutineRound[]> = {
  morning: [
    order('teeth', 'Brush your teeth', [step('Put paste on the brush', 'paste'), step('Brush your teeth', 'toothbrush'), step('Rinse the brush', 'tap'), step('Put the brush away', 'cup')], [
      rule(0, 1, 'The paste goes on before you brush.'), rule(1, 2, 'Brush first. Then rinse the brush.'), rule(2, 3, 'Rinse the brush before you put it away.')]),
    fix('socks', 'I put my shoes on. Now my socks will not go on!', 'What should I put on first?', [step('Socks', 'socks'), step('Shoes', 'shoes'), step('Bag', 'bag')], 0, 'Socks go inside shoes, so socks go on first.'),
    order('dressed', 'Get dressed', [step('Take off pyjamas', 'pyjamas'), step('Put on your clothes', 'shirt'), step('Put on socks', 'socks'), step('Put on shoes', 'shoes')], [
      rule(0, 1, 'Take off your pyjamas before you put on your clothes.'), rule(2, 3, 'Socks go on before shoes.'), rule(0, 3, 'Pyjamas are hard to take off over shoes.')], 'Clothes first or socks first: both work!'),
    order('breakfast', 'Have breakfast', [step('Wash your hands', 'soap'), step('Fill the bowl', 'cereal'), step('Eat breakfast', 'spoon'), step('Wash the bowl', 'sponge')], [
      rule(0, 1, 'Wash your hands before you touch food.'), rule(1, 2, 'The bowl needs food in it before you can eat.'), rule(2, 3, 'Eat first. Then wash the bowl.')]),
    fix('list', 'I am at school, but my book is at home!', 'What could I do before I leave next time?', [step('Check my bag', 'list'), step('Water a plant', 'plant'), step('Play a game', 'blocks')], 0, 'Checking your bag before you leave helps you remember.'),
    order('morning', 'My whole morning', [step('Wake up', 'sun'), step('Get dressed', 'shirt'), step('Eat breakfast', 'cereal'), step('Go to school', 'bus')], [
      rule(0, 1, 'You need to wake up first.'), rule(0, 2, 'You need to wake up first.'), rule(1, 3, 'Get dressed before you leave the house.'), rule(2, 3, 'Breakfast at home comes before you leave.')], 'Some families dress first. Some eat first. Both work!'),
  ],
  afternoon: [
    order('snack', 'Have a snack', [step('Come home', 'door'), step('Wash your hands', 'soap'), step('Eat your snack', 'apple'), step('Wipe the table', 'sponge')], [
      rule(0, 1, 'Come home first. Then use the sink.'), rule(1, 2, 'Wash your hands before you eat.'), rule(2, 3, 'Eat first. Then wipe up the crumbs.')]),
    fix('paint', 'I am painting. Now there is paint on the table!', 'What should I put down before I paint?', [step('Old paper', 'paper'), step('My lunch', 'lunch'), step('A pillow', 'bed')], 0, 'Old paper keeps the table clean.'),
    order('homework', 'Do your homework', [step('Take out your book', 'bag'), step('Do the work', 'pencil'), step('Check your work', 'magnifier'), step('Pack the book away', 'book')], [
      rule(0, 1, 'You need your book before you can start.'), rule(1, 2, 'Do the work first. Then check it.'), rule(2, 3, 'Check your work before you pack it away.')]),
    order('play', 'Play and tidy up', [step('Open the toy box', 'toybox'), step('Play with blocks', 'blocks'), step('Pick up the blocks', 'hand'), step('Close the toy box', 'boxshut')], [
      rule(0, 1, 'Open the box to get the blocks out.'), rule(1, 2, 'Play first. Then pick up the blocks.'), rule(2, 3, 'The blocks go in before the box closes.')]),
    fix('ball', 'I want to play outside, but it is raining!', 'What can I do now?', [step('Play inside', 'blocks'), step('Sit in the rain', 'rain'), step('Give up my day', 'door')], 0, 'Plans can change. You can swap one activity for another.'),
    order('afternoon', 'My whole afternoon', [step('Get home', 'door'), step('Do homework', 'pencil'), step('Play', 'ball'), step('Get ready for bed', 'moon')], [
      rule(0, 1, 'Get home first.'), rule(0, 2, 'Get home first.'), rule(1, 3, 'Getting ready for bed comes at the end of the day.'), rule(2, 3, 'Getting ready for bed comes at the end of the day.')], 'Homework first or play first: both can work!'),
  ],
  bedtime: [
    order('bath', 'Have a bath', [step('Fill the bath', 'bath'), step('Wash with soap', 'soap'), step('Dry with a towel', 'towel'), step('Put on pyjamas', 'pyjamas')], [
      rule(0, 1, 'The bath needs water before you wash.'), rule(1, 2, 'Wash first. Then dry yourself.'), rule(2, 3, 'Dry yourself first, or your pyjamas get wet.')]),
    fix('dark', 'I turned off the light. Now I cannot see my book!', 'What should I do before I turn off the light?', [step('Read my book', 'book'), step('Fall asleep', 'moon'), step('Get dressed', 'shirt')], 0, 'You need light to read, so the story comes first.'),
    order('story', 'Read a story', [step('Choose a book', 'shelf'), step('Get into bed', 'bed'), step('Read the story', 'book'), step('Turn off the light', 'lamp')], [
      rule(0, 2, 'Choose a book before you read.'), rule(1, 3, 'Get into bed while you can still see.'), rule(2, 3, 'Read first. You need the light.'), rule(1, 2, 'Get cosy in bed before the story starts.')], 'You can get the book first or get into bed first!'),
    order('pack', 'Pack for tomorrow', [step('Look at the list', 'list'), step('Find your things', 'magnifier'), step('Put them in the bag', 'book'), step('Zip up the bag', 'bag')], [
      rule(0, 1, 'The list tells you what to find.'), rule(1, 2, 'Find your things before you pack them.'), rule(2, 3, 'Pack first. Then zip up the bag.')]),
    fix('thirsty', 'I am in bed, and I am thirsty!', 'What could I do before bed next time?', [step('Drink some water', 'water'), step('Put on shoes', 'shoes'), step('Open the toy box', 'toybox')], 0, 'A drink before bed means you can stay cosy.'),
    order('bedtime', 'My whole bedtime', [step('Eat dinner', 'plate'), step('Brush your teeth', 'toothbrush'), step('Put on pyjamas', 'pyjamas'), step('Go to sleep', 'moon')], [
      rule(0, 1, 'Eat dinner first. Then brush your teeth.'), rule(1, 3, 'Brush your teeth before you sleep.'), rule(2, 3, 'Put your pyjamas on before you sleep.')], 'Pyjamas can go on at different times. Your order works!'),
  ],
};

/** Activities for the child's own routine at the end. Any choice in any order is fine. */
export const planChoices: Record<PartOfDay, readonly Step[]> = {
  morning: [step('Wake up', 'sun'), step('Wash my face', 'tap'), step('Get dressed', 'shirt'), step('Eat breakfast', 'cereal'), step('Brush my teeth', 'toothbrush'), step('Check my bag', 'list'), step('Help at home', 'sponge'), step('Quiet time', 'plant')],
  afternoon: [step('Eat a snack', 'apple'), step('Rest', 'bed'), step('Do homework', 'pencil'), step('Play outside', 'ball'), step('Play inside', 'blocks'), step('Read', 'book'), step('Help at home', 'sponge'), step('Quiet time', 'plant')],
  bedtime: [step('Eat dinner', 'plate'), step('Have a bath', 'bath'), step('Put on pyjamas', 'pyjamas'), step('Brush my teeth', 'toothbrush'), step('Pack my bag', 'bag'), step('Read a story', 'book'), step('Drink some water', 'water'), step('Quiet time', 'plant')],
};
export const PLAN_MIN = 3;
export const PLAN_MAX = 5;

/** The earliest problem in an order, or null when the order works. `sequence` lists step numbers. */
export function brokenRule(round: OrderRound, sequence: readonly number[]): Rule | null {
  const at = (n: number) => sequence.indexOf(n);
  return round.rules.filter((r) => at(r.before) > at(r.after)).sort((a, b) => at(a.after) - at(b.after))[0] ?? null;
}

/** How many cards at the start can stay after a mistake: everything before the step that came too early. */
export const keepCount = (sequence: readonly number[], broken: Rule) => sequence.indexOf(broken.after);

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

/** The order cards sit in the tray. For an ordering round it never starts as an order that already works. */
export function trayFor(round: RoutineRound, random: () => number = Math.random): number[] {
  const count = round.kind === 'order' ? round.steps.length : round.choices.length;
  const numbers = Array.from({ length: count }, (_, i) => i);
  if (round.kind === 'fix') return shuffle(numbers, random);
  for (let i = 0; i < 20; i++) { const tray = shuffle(numbers, random); if (brokenRule(round, tray)) return tray; }
  return numbers.slice().reverse();
}
