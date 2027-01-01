// Kren Takal (Sains Tahun 3): a fixed pulley. Pull the rope down and the chest goes up by the same distance.
import { bi, type Bi } from './lang';
import type { LevelInfo } from './play-rounds';
import { pick, sample, shuffle, type Rand } from './rand';
import type { Level } from './year-progress';

export const WINDOWS = 6; // windows are one metre apart, and window 0 is the sea bed
/** tarik: pull the rope. kira: how many metres to pull? tunggu: at which window will it stop? */
export type CraneRound = { kind: 'tarik' | 'kira' | 'tunggu'; code: string; start: number; pull: number; goal: number };
export type UseRound = { kind: 'guna'; code: string; choices: UseId[]; answer: UseId };
export type MeaningRound = { kind: 'maksud'; code: string; id: number; choices: number[] };
export type PulleyRound = CraneRound | UseRound | MeaningRound;

export const takalLevels: readonly LevelInfo[] = [
  { level: 1, name: bi('Tarik tali', 'Pull the rope'), codes: ['10.1.2', '10.1.3'] },
  { level: 2, name: bi('Berapa meter?', 'How many metres?'), codes: ['10.1.2', '10.1.3'] },
  { level: 3, name: bi('Peti berhenti di mana?', 'Where will it stop?'), codes: ['10.1.2', '10.1.1'] },
];

export const uses = {
  bendera: { name: bi('Tiang bendera', 'Flagpole'), pulley: true },
  telaga: { name: bi('Telaga', 'Well'), pulley: true },
  kren: { name: bi('Kren', 'Crane'), pulley: true },
  gelongsor: { name: bi('Gelongsor', 'Slide'), pulley: false },
  gunting: { name: bi('Gunting', 'Scissors'), pulley: false },
  sorong: { name: bi('Kereta sorong', 'Wheelbarrow'), pulley: false },
  jongkat: { name: bi('Jongkang-jongket', 'Seesaw'), pulley: false },
} as const satisfies Record<string, { name: Bi; pulley: boolean }>;
export type UseId = keyof typeof uses;
const ids = Object.keys(uses) as UseId[];

/** Questions about what a pulley is. The first answer is the right one. */
export const meanings: readonly { ask: Bi; answers: readonly [Bi, Bi, Bi] }[] = [
  { ask: bi('Apakah takal?', 'What is a pulley?'), answers: [bi('Roda beralur yang dililit tali', 'A wheel with a groove for a rope'), bi('Papan condong', 'A sloping board'), bi('Dua bilah tajam', 'Two sharp blades')] },
  { ask: bi('Tali ditarik ke bawah. Apa jadi pada beban?', 'The rope is pulled down. What happens to the load?'), answers: [bi('Beban naik', 'The load goes up'), bi('Beban turun', 'The load goes down'), bi('Beban tidak bergerak', 'The load stays still')] },
  { ask: bi('Untuk apa kita guna takal?', 'What do we use a pulley for?'), answers: [bi('Menaikkan beban', 'To lift a load'), bi('Memotong beban', 'To cut a load'), bi('Menimbang beban', 'To weigh a load')] },
];

const crane = (kind: CraneRound['kind'], start: number, pull: number): CraneRound => ({ kind, code: '10.1.2', start, pull, goal: start + pull });
const trips: readonly (readonly [number, number])[] = [[1, 4], [2, 3], [1, 3], [2, 4], [3, 3], [1, 5], [3, 2], [4, 2]];
function everydayRound(rand: Rand): UseRound {
  const answer = pick(ids.filter((x) => uses[x].pulley), rand);
  return { kind: 'guna', code: '10.1.3', answer, choices: shuffle([answer, ...sample(ids.filter((x) => !uses[x].pulley), 2, rand)], rand) };
}
export function takalVisit(level: Level, rand: Rand): PulleyRound[] {
  if (level === 1) return [...sample([2, 3, 4, 5, 6], 3, rand).map((n) => crane('tarik', 0, n)), everydayRound(rand)];
  const three = sample(trips, 3, rand).map(([s, p]) => crane(level === 2 ? 'kira' : 'tunggu', s, p));
  return [...three, level === 2 ? everydayRound(rand) : { kind: 'maksud', code: '10.1.1', id: pick([0, 1, 2], rand), choices: shuffle([0, 1, 2], rand) }];
}

export const metres = (n: number) => bi(`${n} meter`, `${n} ${n === 1 ? 'metre' : 'metres'}`);
export const takalAsk = (r: PulleyRound): Bi => {
  switch (r.kind) {
    case 'tarik': return bi('Tarik tali ke bawah. Naikkan peti ke tingkap Ketam.', 'Pull the rope down. Lift the chest to Crab’s window.');
    case 'kira': return bi(`Peti di tingkap ${r.start}, Ketam di tingkap ${r.goal}. Berapa meter tali perlu ditarik?`, `The chest is at window ${r.start}. Crab is at window ${r.goal}. How many metres of rope must we pull?`);
    case 'tunggu': return bi(`Peti di tingkap ${r.start}. Kita tarik tali ${r.pull} meter. Ketam patut tunggu di tingkap mana?`, `The chest is at window ${r.start}. We pull ${metres(r.pull).en} of rope. At which window should Crab wait?`);
    case 'guna': return bi('Yang mana guna takal?', 'Which one uses a pulley?');
    case 'maksud': return meanings[r.id].ask;
  }
};
export const takalFact = (r: CraneRound): Bi => bi(`Ya! Tarik ${r.pull} meter ke bawah, peti naik ${r.pull} meter.`, `Yes! Pull ${metres(r.pull).en} down and the chest goes ${metres(r.pull).en} up.`);
/** Null when the chest is at Crab's window, otherwise which way to go. */
export const checkChest = (r: CraneRound, at: number): Bi | null => (at === r.goal ? null : at < r.goal ? bi('Terlalu rendah. Tarik lagi.', 'Too low. Pull some more.') : bi('Terlalu tinggi. Turunkan sedikit.', 'Too high. Let some rope back.'));
export const guessClue = (r: CraneRound, n: number): Bi => {
  if (r.kind === 'tunggu') return bi(`Mula di tingkap ${r.start}. Kira ${r.pull} tingkap ke atas.`, `Start at window ${r.start}. Count ${r.pull} windows up.`);
  return n < r.pull ? bi(`${n} meter belum cukup. Kira dari tingkap ${r.start} ke ${r.goal}.`, `${metres(n).en} is not enough. Count from window ${r.start} to ${r.goal}.`) : bi(`${n} meter terlalu jauh. Kira dari tingkap ${r.start} ke ${r.goal}.`, `${metres(n).en} is too far. Count from window ${r.start} to ${r.goal}.`);
};
