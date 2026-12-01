export const NUMBER_SENSE_GAME_ID = 'number-sense';
export const numberSenseModes = ['intro', 'full'] as const;
export type NumberSenseMode = typeof numberSenseModes[number];
export const numberSenseMechanics = ['compare', 'order', 'missing', 'line'] as const;
export type NumberSenseMechanic = typeof numberSenseMechanics[number];
export const numberSenseModeLabels = { intro: 'Intro · 0–10', full: 'Full Level 1 · 0–20' } as const;
export const numberSenseLabels = { compare: 'Compare the Numbers', order: 'Number Order', missing: 'Missing Number', line: 'Number Line Explorer' } as const;

type Base = { id: string; mode: NumberSenseMode; prompt: string; explanation: string };
export type CompareChallenge = Base & { mechanic: 'compare'; left: number; right: number; ask: 'greater' | 'smaller'; objects: boolean };
export type OrderChallenge = Base & { mechanic: 'order'; numbers: number[]; direction: 'ascending' | 'descending' };
export type MissingChallenge = Base & { mechanic: 'missing'; sequence: number[]; blank: number; step: 1 | -1; choices: number[] };
export type LineChallenge = Base & { mechanic: 'line'; maximum: 10 | 20; target: number; task: 'find' | 'identify'; choices: number[] };
export type NumberSenseChallenge = CompareChallenge | OrderChallenge | MissingChallenge | LineChallenge;
export type NumberSenseAnswer = string | number | readonly number[];

function randomFromSeed(seed: string | number) {
  let state = 2166136261;
  for (const c of String(seed)) state = Math.imul(state ^ c.charCodeAt(0), 16777619);
  return () => { state += 0x6D2B79F5; let value = state; value = Math.imul(value ^ value >>> 15, value | 1); value ^= value + Math.imul(value ^ value >>> 7, value | 61); return ((value ^ value >>> 14) >>> 0) / 4294967296; };
}
function shuffle<T>(values: readonly T[], random: () => number): T[] {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
  return result;
}
function numberChoices(answer: number, maximum: number) {
  const values = new Set([answer]);
  for (const candidate of [answer - 1, answer + 1, answer - 2, answer + 2, 0, maximum]) {
    if (candidate >= 0 && candidate <= maximum) values.add(candidate);
    if (values.size === 4) break;
  }
  return Array.from(values);
}
export function comparisonAnswer(question: CompareChallenge): 'left' | 'right' | 'equal' {
  if (question.left === question.right) return 'equal';
  return (question.ask === 'greater' ? question.left > question.right : question.left < question.right) ? 'left' : 'right';
}
export function correctNumberSenseAnswer(question: NumberSenseChallenge): NumberSenseAnswer {
  if (question.mechanic === 'compare') return comparisonAnswer(question);
  if (question.mechanic === 'order') return [...question.numbers].sort((a, b) => question.direction === 'ascending' ? a - b : b - a);
  return question.mechanic === 'missing' ? question.sequence[question.blank] : question.target;
}
export function isNumberSenseAnswerCorrect(question: NumberSenseChallenge, answer: NumberSenseAnswer) {
  const expected = correctNumberSenseAnswer(question);
  return Array.isArray(expected) ? Array.isArray(answer) && expected.length === answer.length && expected.every((n, i) => n === answer[i]) : expected === answer;
}
export function numberLinePosition(value: number, maximum: number) {
  if (!Number.isInteger(value) || !Number.isInteger(maximum) || maximum < 1 || value < 0 || value > maximum) throw new RangeError('Number-line value is outside its endpoints.');
  return value / maximum;
}
// This signature describes the visible mathematical task, independent of IDs or choice order.
export function numberSenseSignature(q: NumberSenseChallenge) {
  if (q.mechanic === 'compare') return JSON.stringify([q.mechanic, q.left, q.right, q.ask]);
  if (q.mechanic === 'order') return JSON.stringify([q.mechanic, [...q.numbers].sort((a,b) => a-b), q.direction]);
  if (q.mechanic === 'missing') return JSON.stringify([q.mechanic, q.sequence, q.blank]);
  return JSON.stringify([q.mechanic, q.maximum, q.target, q.task]);
}

const introPairs = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2],[2,5],[5,2],[3,7],[7,3],[4,4],[4,8],[8,4],[5,10],[10,5],[6,9],[9,6],[8,8],[0,10],[10,0]];
const fullPairs = [[0,20],[20,0],[11,11],[12,8],[8,12],[13,17],[17,13],[14,14],[15,19],[19,15],[10,20],[20,10],[16,18],[18,16],[0,16],[16,0],[20,20],[11,19],[19,11],[10,10]];

function bankForMode(mode: NumberSenseMode): NumberSenseChallenge[] {
  const maximum = mode === 'intro' ? 10 : 20;
  const compare = (mode === 'intro' ? introPairs : fullPairs).map(([left, right], i): CompareChallenge => {
    const ask = i % 2 ? 'smaller' : 'greater';
    const answer = left === right ? 'equal' : ask === 'greater' ? Math.max(left, right) : Math.min(left, right);
    return { id: `${mode}-compare-${i+1}`, mode, mechanic: 'compare', left, right, ask, objects: i % 3 !== 0,
      prompt: i % 3 !== 0 ? `Which group has ${ask === 'greater' ? 'more' : 'fewer'}? Or are both equal?` : `Which number is ${ask}? Or are both equal?`,
      explanation: answer === 'equal' ? `${left} and ${right} are equal: both represent the same quantity.` : `${answer} is ${ask} than ${answer === left ? right : left} because it represents ${ask === 'greater' ? 'more' : 'fewer'} objects.` };
  });
  const order = Array.from({length:20}, (_,i): OrderChallenge => {
    const numbers = mode === 'intro'
      ? i < 8 ? [i,i+1,i+2] : i < 16 ? [i-8,i-7,i-6,i-5] : [[0,2,4],[1,3,5],[2,4,6],[3,6,9]][i-16]
      : i < 17 ? [i,i+1,i+2,i+3] : [[0,5,10,20],[2,7,12,17],[1,6,13,19]][i-17];
    const direction = i % 2 ? 'descending' : 'ascending';
    const expected = [...numbers].sort((a,b) => direction === 'ascending' ? a-b : b-a);
    return { id:`${mode}-order-${i+1}`, mode, mechanic:'order', numbers:[numbers[1],...numbers.slice(2),numbers[0]], direction,
      prompt: direction === 'ascending' ? 'Arrange from smallest to largest.' : 'Arrange from largest to smallest.',
      explanation: `${expected.join(', ')} is ${direction === 'ascending' ? 'smallest to largest' : 'largest to smallest'}. Each next number is ${direction === 'ascending' ? 'greater' : 'smaller'} than the one before it.` };
  });
  const missing = Array.from({length:20}, (_,i): MissingChallenge => {
    const length = mode === 'intro' ? 4 : 5;
    const base = mode === 'intro' ? i % 8 : i % 10 + (i < 10 ? 0 : 7);
    const step = i < 10 ? 1 : -1;
    const sequence = Array.from({length},(_,j) => base + (step === 1 ? j : length-1-j));
    const blank = mode === 'intro' ? (i < 10 ? Math.floor(i / 8) : 1 + Math.floor((i - 10) / 8)) : i % length;
    const answer = sequence[blank];
    return { id:`${mode}-missing-${i+1}`, mode, mechanic:'missing', sequence, blank, step, choices:numberChoices(answer,maximum),
      prompt: 'Which number belongs in the gap?', explanation:`Count ${step === 1 ? 'forwards' : 'backwards'} in ones: ${sequence.join(', ')}. The missing number is ${answer}.` };
  });
  const line = Array.from({length:20}, (_,i): LineChallenge => {
    const target = mode === 'intro' ? i < 11 ? i : i-11 : i < 10 ? i*2 : i===19 ? 20 : (i-10)*2+1;
    const task = i < (mode === 'intro' ? 11 : 10) ? 'find' : 'identify';
    return { id:`${mode}-line-${i+1}`, mode, mechanic:'line', maximum, target, task, choices:numberChoices(target,maximum),
      prompt:task === 'find' ? `Find ${target} on the number line.` : 'Which number is at the marked tick?',
      explanation: target === 0 ? '0 is at the left endpoint. There are no steps before it on this line.' : target === maximum ? `${maximum} is at the right endpoint, ${maximum} equal steps after 0.` : `${target} is ${target} equal steps after 0, between ${target-1} and ${target+1}.` };
  });
  return [...compare,...order,...missing,...line];
}
export const numberSenseChallenges: readonly NumberSenseChallenge[] = [...bankForMode('intro'),...bankForMode('full')];

export function generateNumberSenseSession(mode: NumberSenseMode, seed: string | number): NumberSenseChallenge[] {
  if (!numberSenseModes.includes(mode)) throw new RangeError('Unknown Number Sense mode.');
  const random = randomFromSeed(`${mode}:${seed}`);
  const counts = {compare:3,order:3,missing:2,line:2} as const;
  const selected = numberSenseMechanics.flatMap(mechanic => shuffle(numberSenseChallenges.filter(q=>q.mode===mode && q.mechanic===mechanic),random).slice(0,counts[mechanic]));
  return shuffle(selected.map(q => {
    if (q.mechanic === 'order') {
      const numbers = shuffle(q.numbers,random);
      if (isNumberSenseAnswerCorrect(q,numbers)) numbers.push(numbers.shift()!);
      return {...q,numbers};
    }
    return q.mechanic === 'missing' || q.mechanic === 'line' ? {...q, choices:shuffle(q.choices,random)} : {...q};
  }),random);
}
