// Secret Rule: the monster only eats things that fit its secret rule. Feed it, look at what it eats and
// what it spits out, then say the rule. The things on the tray can always tell every rule on offer apart.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const SECRET_RULE_ID = 'secret-rule';
export const SECRET_RULE_STARS_KEY = 'zalea-secret-rule-v1';
export const RULES_PER_GAME = 3;
/** The child must test this many things before saying a rule. */
export const TESTS_FIRST = 2;

export const foodShapes = ['circle', 'square', 'triangle', 'star'] as const;
export const foodColours = ['red', 'blue', 'yellow'] as const;
export const foodSizes = ['big', 'small'] as const;
export type Food = { shape: (typeof foodShapes)[number]; colour: (typeof foodColours)[number]; size: (typeof foodSizes)[number] };
/** Something eaten must match every part that is given; `not` turns the rule round. */
export type Rule = Partial<Food> & { not?: boolean };
export type Monster = { foods: readonly Food[]; rule: Rule; choices: readonly Rule[] };

export const eats = (rule: Rule, food: Food) => {
  const fits = (!rule.shape || rule.shape === food.shape) && (!rule.colour || rule.colour === food.colour) && (!rule.size || rule.size === food.size);
  return rule.not ? !fits : fits;
};
export const foodName = (food: Food) => `${food.size} ${food.colour} ${food.shape}`;
export const foodKey = (food: Food) => `${food.size}-${food.colour}-${food.shape}`;
export function ruleWords(rule: Rule) {
  const thing = [rule.size, rule.colour, rule.shape ? `${rule.shape}s` : 'things'].filter(Boolean).join(' ');
  return rule.not ? `Anything but ${thing}` : `Only ${thing}`;
}

export const ruleLevels: Record<LogicDifficulty, { foods: number; choices: number }> = {
  easy: { foods: 6, choices: 3 }, medium: { foods: 8, choices: 4 }, hard: { foods: 8, choices: 4 },
};

const allFoods: readonly Food[] = foodSizes.flatMap((size) => foodColours.flatMap((colour) => foodShapes.map((shape) => ({ size, colour, shape }))));
const plain: readonly Rule[] = [...foodColours.map((colour) => ({ colour })), ...foodShapes.map((shape) => ({ shape }))];
const rulePools: Record<LogicDifficulty, readonly Rule[]> = {
  easy: plain,
  medium: [...plain, ...foodSizes.map((size) => ({ size }))],
  hard: [
    ...foodColours.flatMap((colour) => foodSizes.map((size) => ({ size, colour }))),
    ...foodShapes.flatMap((shape) => foodSizes.map((size) => ({ size, shape }))),
    ...plain.map((rule) => ({ ...rule, not: true })), ...plain,
  ],
};

/** A thing on the tray that one rule eats and the other does not. */
export const tellApart = (a: Rule, b: Rule, foods: readonly Food[]) => foods.find((food) => eats(a, food) !== eats(b, food));

export function createMonster(difficulty: LogicDifficulty, random: () => number = Math.random, used: readonly string[] = []): Monster {
  const { foods: count, choices: options } = ruleLevels[difficulty];
  for (;;) {
    const choices = shuffle(rulePools[difficulty], random).slice(0, options);
    const rule = choices[Math.floor(random() * options)];
    if (used.includes(ruleWords(rule))) continue;
    // Hard always hides a rule with two parts, or an "anything but" rule.
    if (difficulty === 'hard' && !rule.not && Object.keys(rule).length < 2) continue;
    // On Easy everything is big, so size never gets in the way.
    const foods = shuffle(allFoods.filter((food) => difficulty !== 'easy' || food.size === 'big'), random).slice(0, count);
    const eaten = foods.filter((food) => eats(rule, food)).length;
    if (eaten < 2 || eaten > count - 2) continue;
    if (choices.every((a, i) => choices.every((b, k) => k <= i || tellApart(a, b, foods)))) return { foods, rule, choices };
  }
}
