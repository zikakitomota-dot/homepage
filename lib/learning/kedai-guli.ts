// Kedai Guli (Marble Shop): the second open place on Pulau Nombor, topic 1.0 Nombor Bulat hingga 100.
// Limits from the Dokumen Kurikulum: numbers to 100, tens and ones, compare two or three numbers, put up to
// five in order, positions first to tenth in words, and bonds of two one-digit numbers within 18.
import { bi, type Bi } from './lang';
import type { BusLevel } from './matematik';

export type GuliLevel = BusLevel;
export const guliLevels: readonly { level: GuliLevel; name: Bi; detail: Bi; standards: string[] }[] = [
  { level: 1, name: bi('Isi pesanan guli', 'Fill the marble orders'), detail: bi('Puluh dan sa hingga 100', 'Tens and ones to 100'), standards: ['1.1.1'] },
  { level: 2, name: bi('Banding dan susun', 'Compare and order'), detail: bi('Balang, garisan nombor dan barisan', 'Jars, number rows and a queue'), standards: ['1.1.2', '1.1.3', '1.1.4'] },
  { level: 3, name: bi('Guli tersembunyi', 'Hidden marbles'), detail: bi('Ikatan nombor hingga 18', 'Number bonds to 18'), standards: ['1.2.1'] },
];

export type GuliRound =
  | { kind: 'isi'; code: '1.1.1'; n: number }
  | { kind: 'baca'; code: '1.1.1'; n: number; choices: number[] }
  | { kind: 'banding'; code: '1.1.2'; jars: number[]; want: 'most' | 'least'; answer: number }
  | { kind: 'susun'; code: '1.1.3'; tiles: number[]; order: number[]; up: boolean }
  | { kind: 'hilang'; code: '1.1.3'; row: number[]; gap: number; choices: number[] }
  | { kind: 'baris'; code: '1.1.4'; place: number }
  | { kind: 'ikatan'; code: '1.2.1'; whole: number; a: number; b: number; choices: number[] };
export const ROUNDS_PER_VISIT = 5;
export const QUEUE = 10;

type Rand = () => number;
const between = (rand: Rand, lo: number, hi: number) => lo + Math.floor(rand() * (hi - lo + 1));
function shuffle<T>(items: readonly T[], rand: Rand): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/** Different whole numbers from lo to hi. */
function distinct(count: number, lo: number, hi: number, rand: Rand): number[] {
  const set = new Set<number>();
  while (set.size < count) set.add(between(rand, lo, hi));
  return Array.from(set);
}
/** The answer and two others, tried in the order given: the mistakes a child is likely to make. */
function three(answer: number, misses: number[], lo: number, hi: number, rand: Rand): number[] {
  const set = new Set([answer]);
  for (const m of [...misses, answer + 1, answer - 1, answer + 2, answer - 2]) { if (set.size === 3) break; if (m >= lo && m <= hi) set.add(m); }
  return shuffle(Array.from(set), rand);
}
const swapDigits = (n: number) => (n % 10) * 10 + Math.floor(n / 10);

const readRound = (lo: number, hi: number, rand: Rand): GuliRound => {
  const n = between(rand, lo, hi);
  // Mixing up tens and ones is the usual slip, so 34 is offered beside 43.
  const swapped = n < 100 && n % 10 > 0 ? [swapDigits(n)] : [];
  return { kind: 'baca', code: '1.1.1', n, choices: three(n, [...swapped, ...shuffle([n + 10, n - 10, n + 1, n - 1], rand)], 1, 100, rand) };
};
const compareRound = (count: 2 | 3, rand: Rand): GuliRound => {
  const jars = distinct(count, 11, 99, rand), want = rand() < 0.5 ? 'most' : 'least';
  return { kind: 'banding', code: '1.1.2', jars, want, answer: want === 'most' ? Math.max(...jars) : Math.min(...jars) };
};
const orderRound = (rand: Rand): GuliRound => {
  const start = between(rand, 10, 88), up = rand() < 0.5;
  const order = distinct(5, start, start + 11, rand).sort((a, b) => (up ? a - b : b - a));
  let tiles = shuffle(order, rand);
  if (tiles.every((n, i) => n === order[i])) tiles = [...tiles].reverse(); // never already solved
  return { kind: 'susun', code: '1.1.3', tiles, order, up };
};
const gapRound = (rand: Rand): GuliRound => {
  const step = rand() < 0.5 ? 1 : 10, up = rand() < 0.5;
  const low = step === 1 ? between(rand, 11, 95) : between(rand, 1, 6) * 10;
  const row = Array.from({ length: 5 }, (_, i) => low + i * step);
  if (!up) row.reverse();
  const gap = between(rand, 1, 4), answer = row[gap];
  // Wrong choices never repeat a number the child can already see in the row.
  const misses = step === 1 ? [answer + 10, answer - 10, Math.max(...row) + 1] : [answer + 1, answer - 1, answer + 5];
  return { kind: 'hilang', code: '1.1.3', row, gap, choices: three(answer, shuffle(misses, rand), 1, 100, rand) };
};
const bondRound = (whole: number, rand: Rand): GuliRound => {
  const a = between(rand, Math.max(0, whole - 9), Math.min(9, whole)), b = whole - a;
  return { kind: 'ikatan', code: '1.2.1', whole, a, b, choices: three(b, shuffle([b + 1, b - 1], rand), 0, 9, rand) };
};

/** One visit to the shop: five rounds, easier numbers first. */
export function guliVisit(level: GuliLevel, rand: Rand = Math.random): GuliRound[] {
  if (level === 1) return [
    { kind: 'isi', code: '1.1.1', n: between(rand, 11, 19) }, readRound(20, 50, rand), { kind: 'isi', code: '1.1.1', n: between(rand, 21, 50) },
    readRound(51, 100, rand), { kind: 'isi', code: '1.1.1', n: between(rand, 51, 100) },
  ];
  if (level === 2) return [compareRound(2, rand), compareRound(3, rand), orderRound(rand), gapRound(rand), { kind: 'baris', code: '1.1.4', place: between(rand, 2, QUEUE) }];
  return [...distinct(2, 4, 10, rand).sort((a, b) => a - b), ...distinct(3, 11, 18, rand).sort((a, b) => a - b)].map((whole) => bondRound(whole, rand));
}

const ordinals: readonly Bi[] = [bi('pertama', 'first'), bi('kedua', 'second'), bi('ketiga', 'third'), bi('keempat', 'fourth'), bi('kelima', 'fifth'), bi('keenam', 'sixth'), bi('ketujuh', 'seventh'), bi('kelapan', 'eighth'), bi('kesembilan', 'ninth'), bi('kesepuluh', 'tenth')];
export const ordinal = (place: number): Bi => ordinals[place - 1];

export function guliPrompt(r: GuliRound): Bi {
  switch (r.kind) {
    case 'isi': return bi(`Saya mahu ${r.n} guli. Satu beg ada 10 guli.`, `I want ${r.n} marbles, please. One bag holds 10.`);
    case 'baca': return bi('Berapa guli di atas kaunter? Kira beg sepuluh dahulu.', 'How many marbles are on the counter? Count the bags of ten first.');
    case 'banding': return r.jars.length === 2
      ? (r.want === 'most' ? bi('Balang mana ada lebih banyak guli?', 'Which jar has more marbles?') : bi('Balang mana ada lebih sedikit guli?', 'Which jar has fewer marbles?'))
      : (r.want === 'most' ? bi('Nombor mana paling besar?', 'Which number is the biggest?') : bi('Nombor mana paling kecil?', 'Which number is the smallest?'));
    case 'susun': return r.up ? bi('Tekan nombor daripada paling kecil ke paling besar.', 'Tap the numbers from smallest to biggest.') : bi('Tekan nombor daripada paling besar ke paling kecil.', 'Tap the numbers from biggest to smallest.');
    case 'hilang': return bi('Satu nombor hilang. Nombor apa?', 'One number is missing. What is it?');
    case 'baris': return bi(`Tekan pelanggan ${ordinal(r.place).ms} dalam barisan.`, `Tap the ${ordinal(r.place).en} customer in the queue.`);
    case 'ikatan': return bi(`Ada ${r.whole} guli semuanya. Berapa guli dalam kotak?`, `There are ${r.whole} marbles in all. How many are in the box?`);
  }
}
const tensOnes = (n: number, lang: 'ms' | 'en') => (lang === 'ms' ? `${Math.floor(n / 10)} puluh ${n % 10} sa` : `${Math.floor(n / 10)} ${n >= 10 && n < 20 ? 'ten' : 'tens'} ${n % 10} ${n % 10 === 1 ? 'one' : 'ones'}`);
export function guliHint(r: GuliRound): Bi {
  switch (r.kind) {
    case 'isi': return bi(`Hampir! ${r.n} ialah ${tensOnes(r.n, 'ms')}.`, `Nearly! ${r.n} is ${tensOnes(r.n, 'en')}.`);
    case 'baca': return bi('Hampir! Setiap beg ada 10. Kira beg, kemudian kira guli yang lain.', 'Nearly! Each bag has 10. Count the bags, then the other marbles.');
    case 'banding': return bi('Hampir! Banding puluh dahulu. Jika sama, banding sa.', 'Nearly! Compare the tens first. If they are the same, compare the ones.');
    case 'susun': return r.up ? bi('Hampir! Cari nombor paling kecil yang tinggal.', 'Nearly! Find the smallest number left.') : bi('Hampir! Cari nombor paling besar yang tinggal.', 'Nearly! Find the biggest number left.');
    case 'hilang': return Math.abs(r.row[1] - r.row[0]) === 10 ? bi('Hampir! Bilang sepuluh-sepuluh.', 'Nearly! Count in tens.') : bi('Hampir! Bilang satu-satu.', 'Nearly! Count in ones.');
    case 'baris': return bi('Hampir! Mula kira dari kaunter.', 'Nearly! Start counting from the counter.');
    case 'ikatan': return bi(`Hampir! Mula dengan ${r.a}, kemudian bilang sampai ${r.whole}.`, `Nearly! Start at ${r.a} and count up to ${r.whole}.`);
  }
}
/** What the child sees written down after a right answer. */
export function guliFact(r: GuliRound): Bi {
  switch (r.kind) {
    case 'isi': case 'baca': return bi(`${tensOnes(r.n, 'ms')} = ${r.n}`, `${tensOnes(r.n, 'en')} = ${r.n}`);
    case 'banding': {
      const other = r.jars.find((n) => n !== r.answer)!;
      if (r.jars.length === 2) return r.want === 'most' ? bi(`${r.answer} lebih daripada ${other}`, `${r.answer} is more than ${other}`) : bi(`${r.answer} kurang daripada ${other}`, `${r.answer} is less than ${other}`);
      return r.want === 'most' ? bi(`${r.answer} paling besar`, `${r.answer} is the biggest`) : bi(`${r.answer} paling kecil`, `${r.answer} is the smallest`);
    }
    case 'susun': return bi(r.order.join(', '), r.order.join(', '));
    case 'hilang': return bi(r.row.join(', '), r.row.join(', '));
    case 'baris': return bi(`Pelanggan ${ordinal(r.place).ms}`, `The ${ordinal(r.place).en} customer`);
    case 'ikatan': return bi(`${r.a} dan ${r.b} ialah ${r.whole}`, `${r.a} and ${r.b} make ${r.whole}`);
  }
}
