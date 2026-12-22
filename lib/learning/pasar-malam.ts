// Pasar Malam (Night Market): the third open place on Pulau Nombor, topic 3.0 Wang.
// Limits from the Dokumen Kurikulum: RM1, RM5 and RM10 notes up to RM10; 5, 10, 20 and 50 sen coins up to RM1.
// Notes are only ever counted, exchanged and compared with notes, and coins with coins. All values are in sen.
import { bi, type Bi } from './lang';
import type { BusLevel } from './matematik';

export type PasarLevel = BusLevel;
export const pasarLevels: readonly { level: PasarLevel; name: Bi; detail: Bi; standards: string[] }[] = [
  { level: 1, name: bi('Kenal dan kira wang', 'Know and count money'), detail: bi('Wang kertas hingga RM10, syiling hingga RM1', 'Notes to RM10, coins to RM1'), standards: ['3.1.1', '3.2.1'] },
  { level: 2, name: bi('Bayar dan tukar', 'Pay and exchange'), detail: bi('Bayar tepat dan tukar wang', 'Pay the exact price and swap money'), standards: ['3.2.1', '3.2.2'] },
  { level: 3, name: bi('Banding wang', 'Compare money'), detail: bi('Lebih, kurang atau sama nilai', 'More, less or the same value'), standards: ['3.2.3'] },
];

export type Unit = 'kertas' | 'syiling';
export type Piece = 5 | 10 | 20 | 50 | 100 | 500 | 1000;
export const pieces: Record<Unit, readonly Piece[]> = { kertas: [100, 500, 1000], syiling: [5, 10, 20, 50] };
export const unitOf = (p: Piece): Unit => (p >= 100 ? 'kertas' : 'syiling');
export const total = (list: readonly number[]) => list.reduce((a, b) => a + b, 0);
/** RM7 for notes, 70 sen for coins. The curriculum keeps the two apart, so an amount is never both. */
export const money = (sen: number, unit: Unit) => (unit === 'kertas' ? `RM${sen / 100}` : `${sen} sen`);
export const pieceName = (p: Piece) => money(p, unitOf(p));
/** The most pieces the counter holds. Every price can be paid with fewer. */
export const COUNTER = 12;

export type GoodsId = 'karipap' | 'limau' | 'pisang' | 'epal' | 'topi' | 'buku' | 'payung' | 'bola';
export const goods: Record<Unit, readonly { id: GoodsId; name: Bi }[]> = {
  syiling: [{ id: 'karipap', name: bi('karipap', 'curry puff') }, { id: 'limau', name: bi('limau', 'orange') }, { id: 'pisang', name: bi('pisang', 'banana') }, { id: 'epal', name: bi('epal', 'apple') }],
  kertas: [{ id: 'topi', name: bi('topi', 'hat') }, { id: 'buku', name: bi('buku', 'book') }, { id: 'payung', name: bi('payung', 'umbrella') }, { id: 'bola', name: bi('bola', 'ball') }],
};
export const goodsName = (id: GoodsId): Bi => [...goods.syiling, ...goods.kertas].find((g) => g.id === id)!.name;

export type Side = 'left' | 'right' | 'same';
export type PasarRound =
  | { kind: 'kenal'; code: '3.1.1'; unit: Unit; piece: Piece; options: Piece[] }
  | { kind: 'kira'; code: '3.2.1'; unit: Unit; shown: Piece[]; choices: number[]; answer: number }
  | { kind: 'bayar'; code: '3.2.1'; unit: Unit; item: GoodsId; answer: number }
  | { kind: 'tukar'; code: '3.2.2'; unit: Unit; piece: Piece; answer: number }
  | { kind: 'banding'; code: '3.2.3'; unit: Unit; left: Piece[]; right: Piece[]; want: 'lebih' | 'kurang'; answer: Side };
export const ROUNDS_PER_VISIT = 5;

type Rand = () => number;
const between = (rand: Rand, lo: number, hi: number) => lo + Math.floor(rand() * (hi - lo + 1));
const pick = <T,>(list: readonly T[], rand: Rand) => list[Math.floor(rand() * list.length)];
function shuffle<T>(items: readonly T[], rand: Rand): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const step = (unit: Unit) => (unit === 'kertas' ? 100 : 5);
const limit = (unit: Unit) => (unit === 'kertas' ? 1000 : 100);
const largestFirst = (a: number, b: number) => b - a;

/** A few notes or a few coins within the limit, largest first, as money is usually counted. */
function handful(unit: Unit, count: number, rand: Rand): Piece[] {
  const options = pieces[unit].filter((p) => p < limit(unit));
  for (let i = 0; i < 60; i++) {
    const list = Array.from({ length: count }, () => pick(options, rand)).sort(largestFirst);
    if (total(list) <= limit(unit)) return list;
  }
  return Array.from({ length: count }, () => options[0]);
}
function countRound(unit: Unit, count: number, rand: Rand): PasarRound {
  const shown = handful(unit, count, rand), answer = total(shown), one = step(unit) * (unit === 'kertas' ? 1 : 2);
  // Counting the pieces instead of their value is the usual slip, so it is offered when it makes sense.
  const misses = [...(unit === 'kertas' ? [shown.length * 100] : []), ...shuffle([answer + one, answer - one, answer + 2 * one, answer - 2 * one, answer + step(unit)], rand)];
  const set = new Set([answer]);
  for (const m of misses) { if (set.size === 3) break; if (m >= step(unit) && m <= limit(unit)) set.add(m); }
  return { kind: 'kira', code: '3.2.1', unit, shown, answer, choices: shuffle(Array.from(set), rand) };
}
const knowRound = (unit: Unit, rand: Rand): PasarRound => ({ kind: 'kenal', code: '3.1.1', unit, piece: pick(pieces[unit], rand), options: shuffle(pieces[unit], rand) });
/** Prices never match a single note or coin, so there is always some adding to do. */
const prices: Record<Unit, readonly number[]> = { kertas: [200, 300, 400, 600, 700, 800, 900], syiling: Array.from({ length: 17 }, (_, i) => 15 + i * 5).filter((n) => n !== 20 && n !== 50) };
const payRound = (unit: Unit, rand: Rand): PasarRound => ({ kind: 'bayar', code: '3.2.1', unit, item: pick(goods[unit], rand).id, answer: pick(prices[unit], rand) });
const swapRound = (unit: Unit, rand: Rand): PasarRound => { const piece = pick(pieces[unit].slice(1), rand); return { kind: 'tukar', code: '3.2.2', unit, piece, answer: piece }; };
/** Pieces the child may pay with. An exchange has to use smaller ones. */
export const purse = (r: PasarRound): Piece[] => (r.kind === 'tukar' ? pieces[r.unit].filter((p) => p < r.piece) : pieces[r.unit].slice());

/** The same value made in two different ways. */
const equalPairs: Record<Unit, readonly (readonly [Piece[], Piece[]])[]> = {
  kertas: [[[500], [100, 100, 100, 100, 100]], [[1000], [500, 500]], [[1000], [500, 100, 100, 100, 100, 100]]],
  syiling: [[[20, 20], [10, 10, 10, 10]], [[50], [20, 20, 10]], [[20], [10, 5, 5]], [[50, 10], [20, 20, 20]], [[10, 10], [20]]],
};
function compareRound(unit: Unit, same: boolean, rand: Rand): PasarRound {
  const want = rand() < 0.5 ? 'lebih' : 'kurang';
  if (same) { const [left, right] = shuffle(pick(equalPairs[unit], rand), rand); return { kind: 'banding', code: '3.2.3', unit, left, right, want, answer: 'same' }; }
  let left = handful(unit, 3, rand), right = handful(unit, 2, rand);
  for (let i = 0; i < 60 && total(left) === total(right); i++) { left = handful(unit, between(rand, 1, 4), rand); right = handful(unit, between(rand, 1, 4), rand); }
  if (total(left) === total(right)) { left = [pieces[unit][1]]; right = [pieces[unit][0]]; }
  if (rand() < 0.5) [left, right] = [right, left];
  return { kind: 'banding', code: '3.2.3', unit, left, right, want, answer: (total(left) > total(right)) === (want === 'lebih') ? 'left' : 'right' };
}

/** One visit: five rounds, notes and coins in turn. */
export function pasarVisit(level: PasarLevel, rand: Rand = Math.random): PasarRound[] {
  if (level === 1) return [knowRound('kertas', rand), countRound('kertas', 3, rand), knowRound('syiling', rand), countRound('syiling', 2, rand), countRound('syiling', 4, rand)];
  if (level === 2) return [payRound('kertas', rand), swapRound('kertas', rand), payRound('syiling', rand), swapRound('syiling', rand), payRound(rand() < 0.5 ? 'kertas' : 'syiling', rand)];
  const same = between(rand, 0, 4), units: Unit[] = ['kertas', 'syiling', 'kertas', 'syiling', 'syiling'];
  return units.map((unit, i) => compareRound(unit, i === same, rand));
}

const words = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
/** "1 keping RM5 dan 2 keping RM1", largest first. English counts in words, because "2 5 sen coins" is hard to read. */
export function describe(list: readonly Piece[]): Bi {
  const kinds = Array.from(new Set(list)).sort(largestFirst);
  const say = (lang: 'ms' | 'en') => kinds.map((p) => { const n = list.filter((x) => x === p).length; return lang === 'ms' ? `${n} keping ${pieceName(p)}` : `${words[n]} ${pieceName(p)} ${unitOf(p) === 'kertas' ? 'note' : 'coin'}${n === 1 ? '' : 's'}`; });
  const join = (parts: string[], and: string) => (parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} ${and} ${parts[parts.length - 1]}`);
  return bi(join(say('ms'), 'dan'), join(say('en'), 'and'));
}

export function pasarPrompt(r: PasarRound): Bi {
  switch (r.kind) {
    case 'kenal': return bi(`Tekan ${r.unit === 'kertas' ? 'wang kertas' : 'duit syiling'} ${pieceName(r.piece)}.`, `Tap the ${pieceName(r.piece)} ${r.unit === 'kertas' ? 'note' : 'coin'}.`);
    case 'kira': return bi('Berapa nilai wang ini semuanya?', 'How much money is this altogether?');
    case 'bayar': { const g = goodsName(r.item); return bi(`Harga ${g.ms} ialah ${money(r.answer, r.unit)}. Bayar tepat, ya!`, `The ${g.en} costs ${money(r.answer, r.unit)}. Pay the exact amount!`); }
    case 'tukar': return bi(`Tukar ${pieceName(r.piece)} ini dengan wang yang lebih kecil.`, `Swap this ${pieceName(r.piece)} for smaller money.`);
    case 'banding': return r.want === 'lebih' ? bi('Dompet mana ada lebih banyak wang?', 'Which purse has more money?') : bi('Dompet mana ada kurang wang?', 'Which purse has less money?');
  }
}
/** paid: what is on the counter now, for paying and exchanging. */
export function pasarHint(r: PasarRound, paid = 0): Bi {
  switch (r.kind) {
    case 'kenal': return bi('Hampir! Lihat nombor pada wang.', 'Nearly! Look at the number on the money.');
    case 'kira': return bi('Hampir! Kira nilai, bukan bilangan keping. Mula dengan yang paling besar.', 'Nearly! Count the value, not how many there are. Start with the biggest.');
    case 'bayar': case 'tukar': return paid > r.answer
      ? bi(`Hampir! Di kaunter ada ${money(paid, r.unit)}. Itu terlebih.`, `Nearly! There is ${money(paid, r.unit)} on the counter. That is too much.`)
      : bi(`Hampir! Di kaunter ada ${money(paid, r.unit)}. Belum cukup.`, `Nearly! There is ${money(paid, r.unit)} on the counter. That is not enough.`);
    case 'banding': return bi('Hampir! Kira wang dalam setiap dompet dahulu.', 'Nearly! Count the money in each purse first.');
  }
}
export function pasarFact(r: PasarRound, paid: readonly Piece[] = []): Bi {
  switch (r.kind) {
    case 'kenal': return bi(`Ini ${pieceName(r.piece)}`, `This is ${pieceName(r.piece)}`);
    case 'kira': return bi(`${describe(r.shown).ms} = ${money(r.answer, r.unit)}`, `${describe(r.shown).en} = ${money(r.answer, r.unit)}`);
    case 'bayar': return bi(`${describe(paid).ms} = ${money(r.answer, r.unit)}`, `${describe(paid).en} = ${money(r.answer, r.unit)}`);
    case 'tukar': return bi(`${pieceName(r.piece)} sama nilai dengan ${describe(paid).ms}`, `${pieceName(r.piece)} has the same value as ${describe(paid).en}`);
    case 'banding': {
      const a = total(r.left), b = total(r.right), hi = money(Math.max(a, b), r.unit), lo = money(Math.min(a, b), r.unit);
      if (a === b) return bi(`Kedua-duanya sama nilai: ${hi}`, `Both have the same value: ${hi}`);
      return r.want === 'lebih' ? bi(`${hi} lebih daripada ${lo}`, `${hi} is more than ${lo}`) : bi(`${lo} kurang daripada ${hi}`, `${lo} is less than ${hi}`);
    }
  }
}
