// Kebun Buah (Fruit Orchard): Pulau Nombor, topic 7.0 Pengurusan Data.
// Limits from the Dokumen Kurikulum: tally marks and pictographs; one symbol stands for 1 or 10 and nothing else;
// problems are solved by reading the key and counting symbols, so no plus or minus sentences are shown.
import { bi, type Bi } from './lang';
import type { BusLevel } from './matematik';
import { between, pick, range, sample, shuffle, threeChoices, type Rand } from './rand';

export const kebunLevels: readonly { level: BusLevel; name: Bi; detail: Bi; standards: string[] }[] = [
  { level: 1, name: bi('Petik dan gundal', 'Pick and tally'), detail: bi('Kumpul maklumat, buat piktograf', 'Collect information, make a pictograph'), standards: ['7.1.1', '7.1.2'] },
  { level: 2, name: bi('Satu gambar, sepuluh buah', 'One picture, ten fruits'), detail: bi('Baca petunjuk 1 atau 10', 'Read the key: 1 or 10'), standards: ['7.1.2', '7.1.3'] },
  { level: 3, name: bi('Teka-teki kebun', 'Orchard puzzles'), detail: bi('Jawab soalan daripada piktograf', 'Answer questions from pictographs'), standards: ['7.1.3', '7.1.4'] },
];

export type Fruit = 'durian' | 'betik' | 'mangga' | 'tembikai' | 'manggis' | 'epal';
export const fruitName: Record<Fruit, Bi> = { durian: bi('durian', 'durians'), betik: bi('betik', 'papayas'), mangga: bi('mangga', 'mangoes'), tembikai: bi('tembikai', 'watermelons'), manggis: bi('manggis', 'mangosteens'), epal: bi('epal', 'apples') };
const singular: Record<Fruit, string> = { durian: 'durian', betik: 'papaya', mangga: 'mango', tembikai: 'watermelon', manggis: 'mangosteen', epal: 'apple' };
const fruits = Object.keys(fruitName) as Fruit[];
export type Key = 1 | 10;
/** symbols: how many pictures are in the row. The amount is symbols times the key. */
export type Row = { fruit: Fruit; symbols: number };
/** The most symbols one row holds. */
export const ROW_MAX = 8;
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export type KebunRound =
  | { kind: 'petik'; code: '7.1.1'; rows: Row[]; tree: Fruit[] }
  | { kind: 'gundal'; code: '7.1.1'; fruit: Fruit; answer: number; choices: number[] }
  | { kind: 'bina'; code: '7.1.2'; key: Key; rows: Row[] }
  | { kind: 'baca'; code: '7.1.3'; key: Key; rows: Row[]; row: number; answer: number; choices: number[] }
  | { kind: 'paling'; code: '7.1.3'; key: Key; rows: Row[]; want: 'banyak' | 'sedikit'; answer: number }
  | { kind: 'sama'; code: '7.1.3'; key: Key; rows: Row[]; row: number; answer: number }
  | { kind: 'jumlah'; code: '7.1.4'; key: Key; rows: Row[]; pair: [number, number]; answer: number; choices: number[] }
  | { kind: 'beza'; code: '7.1.4'; key: Key; rows: Row[]; pair: [number, number]; answer: number; choices: number[] };
export const ROUNDS_PER_VISIT = 5;

const makeRows = (symbols: number[], rand: Rand): Row[] => sample(fruits, symbols.length, rand).map((fruit, i) => ({ fruit, symbols: symbols[i] }));
function pickRound(rand: Rand): KebunRound {
  // One fruit always reaches five or six, so the crossed bundle of five comes up.
  const rows = makeRows(shuffle([between(rand, 5, 6), between(rand, 1, 3), between(rand, 2, 3)], rand), rand);
  return { kind: 'petik', code: '7.1.1', rows, tree: shuffle(rows.flatMap((r) => Array.from({ length: r.symbols }, () => r.fruit)), rand) };
}
function tallyRound(rand: Rand): KebunRound { const answer = between(rand, 6, 14); return { kind: 'gundal', code: '7.1.1', fruit: pick(fruits, rand), answer, choices: threeChoices(answer, shuffle([answer + 1, answer - 1, answer + 5, answer - 5], rand), (n) => n >= 1, rand).sort((a, b) => a - b) }; }
const buildRound = (key: Key, rand: Rand): KebunRound => ({ kind: 'bina', code: '7.1.2', key, rows: makeRows(sample(range(1, 6), 3, rand), rand) });
function readRound(key: Key, rand: Rand): KebunRound {
  const rows = makeRows(sample(range(2, ROW_MAX), 3, rand), rand), row = between(rand, 0, 2), n = rows[row].symbols, answer = n * key;
  // Forgetting the key is the usual slip: 4 pictures read as 4, not 40.
  const misses = key === 10 ? [n, ...shuffle([answer + 10, answer - 10], rand)] : [n * 10, ...shuffle([answer + 1, answer - 1], rand)];
  return { kind: 'baca', code: '7.1.3', key, rows, row, answer, choices: threeChoices(answer, misses, (x) => x >= 1 && x <= 100, rand) };
}
function mostRound(key: Key, rand: Rand): KebunRound {
  const list = sample(range(1, ROW_MAX), 4, rand), want = rand() < 0.5 ? 'banyak' : 'sedikit';
  return { kind: 'paling', code: '7.1.3', key, rows: makeRows(list, rand), want, answer: list.indexOf((want === 'banyak' ? Math.max : Math.min)(...list)) };
}
function sameRound(key: Key, rand: Rand): KebunRound {
  const [twin, a, b] = sample(range(2, ROW_MAX), 3, rand), list = shuffle([twin, twin, a, b], rand), row = list.indexOf(twin);
  return { kind: 'sama', code: '7.1.3', key, rows: makeRows(list, rand), row, answer: list.indexOf(twin, row + 1) };
}
/** Together at most ten symbols, so a total never passes 100. */
function togetherRound(key: Key, rand: Rand): KebunRound {
  const a = between(rand, 2, 6), b = between(rand, 2, Math.min(5, 10 - a)), c = between(rand, 1, ROW_MAX);
  const order = shuffle([0, 1, 2], rand), list = order.map((i) => [a, b, c][i]), pair = [order.indexOf(0), order.indexOf(1)].sort((x, y) => x - y) as [number, number];
  const n = a + b, answer = n * key;
  return { kind: 'jumlah', code: '7.1.4', key, rows: makeRows(list, rand), pair, answer, choices: threeChoices(answer, [...(key === 10 ? [n] : []), ...shuffle([answer + key, answer - key], rand)], (x) => x >= 1 && x <= 100, rand) };
}
function gapRound(key: Key, rand: Rand): KebunRound {
  const few = between(rand, 1, 4), n = between(rand, 2, ROW_MAX - few), more = few + n, other = between(rand, 1, ROW_MAX);
  const order = shuffle([0, 1, 2], rand), list = order.map((i) => [more, few, other][i]);
  const answer = n * key;
  return { kind: 'beza', code: '7.1.4', key, rows: makeRows(list, rand), pair: [order.indexOf(0), order.indexOf(1)], answer, choices: threeChoices(answer, [...(key === 10 ? [n] : []), ...shuffle([answer + key, answer - key], rand)], (x) => x >= 1 && x <= 100, rand) };
}

/** One visit: five rounds. */
export function kebunVisit(level: BusLevel, rand: Rand = Math.random): KebunRound[] {
  if (level === 1) return [pickRound(rand), tallyRound(rand), buildRound(1, rand), pickRound(rand), buildRound(1, rand)];
  if (level === 2) return [readRound(1, rand), buildRound(10, rand), readRound(10, rand), mostRound(10, rand), readRound(10, rand)];
  const flip = rand() < 0.5;
  return [flip ? sameRound(1, rand) : mostRound(1, rand), togetherRound(1, rand), gapRound(1, rand), togetherRound(10, rand), gapRound(10, rand)];
}

export const keyText = (key: Key): Bi => bi(`mewakili ${key} biji`, key === 1 ? 'stands for 1 fruit' : 'stands for 10 fruits');
export function kebunPrompt(r: KebunRound): Bi {
  switch (r.kind) {
    case 'petik': return bi('Bilang buah di pokok ajaib ini. Buat satu gundal untuk setiap buah.', 'Count the fruit on this magic tree. Make one tally mark for each fruit.');
    case 'gundal': return bi(`Monyet sudah menggundal ${fruitName[r.fruit].ms}. Ada berapa biji?`, `Monkey has tallied the ${fruitName[r.fruit].en}. How many are there?`);
    case 'bina': return bi('Lihat petunjuk, kemudian letak gambar ikut jadual.', 'Look at the key, then put in the pictures to match the table.');
    case 'baca': return bi(`Berapa biji ${fruitName[r.rows[r.row].fruit].ms} dipetik?`, `How many ${fruitName[r.rows[r.row].fruit].en} were picked?`);
    case 'paling': return r.want === 'banyak' ? bi('Buah mana paling banyak? Tekan barisnya.', 'Which fruit is there most of? Tap its row.') : bi('Buah mana paling sedikit? Tekan barisnya.', 'Which fruit is there least of? Tap its row.');
    case 'sama': { const n = fruitName[r.rows[r.row].fruit]; return bi(`Buah mana sama banyak dengan ${n.ms}? Tekan barisnya.`, `Which fruit has the same number as the ${n.en}? Tap its row.`); }
    case 'jumlah': { const [a, b] = r.pair.map((i) => fruitName[r.rows[i].fruit]); return bi(`Berapa biji ${a.ms} dan ${b.ms} semuanya?`, `How many ${a.en} and ${b.en} are there altogether?`); }
    case 'beza': { const [a, b] = r.pair.map((i) => fruitName[r.rows[i].fruit]); return bi(`${cap(a.ms)} lebih berapa biji daripada ${b.ms}?`, `How many more ${a.en} are there than ${b.en}?`); }
  }
}
/** wrongFruit: the first row that does not match yet, for picking and building. */
export function kebunHint(r: KebunRound, wrongFruit?: Fruit): Bi {
  const n = wrongFruit ? fruitName[wrongFruit] : bi('buah', 'fruit');
  switch (r.kind) {
    case 'petik': return bi(`Monyet garu kepala. Bilang ${n.ms} sekali lagi. Tekan buah untuk menandanya.`, `Monkey scratches his head. Count the ${n.en} again. Tap a fruit to mark it.`);
    case 'gundal': return bi('Satu ikatan ada 5. Bilang 5, 10, kemudian yang tinggal.', 'One bundle is 5. Count 5, 10, then the ones left over.');
    case 'bina': return r.key === 1 ? bi(`Monyet geleng kepala. Lihat baris ${n.ms}. Satu gambar ialah 1 biji.`, `Monkey shakes his head. Look at the ${n.en}. One picture is 1 fruit.`) : bi(`Monyet geleng kepala. Lihat baris ${n.ms}. Satu gambar ialah 10 biji!`, `Monkey shakes his head. Look at the ${n.en}. One picture is 10 fruits!`);
    case 'baca': return r.key === 1 ? bi('Eh, monyet curi petunjuk! Di sini satu gambar ialah 1 biji sahaja.', 'Oh, Monkey hid the key! Here one picture is just 1 fruit.') : bi('Eh, monyet curi petunjuk! Satu gambar ialah 10 biji. Bilang 10, 20, 30…', 'Oh, Monkey hid the key! One picture is 10 fruits. Count 10, 20, 30…');
    case 'paling': return r.want === 'banyak' ? bi('Monyet ketawa. Cari baris yang paling panjang.', 'Monkey giggles. Look for the longest row.') : bi('Monyet ketawa. Cari baris yang paling pendek.', 'Monkey giggles. Look for the shortest row.');
    case 'sama': return bi('Monyet ketawa. Bilang gambar dalam setiap baris.', 'Monkey giggles. Count the pictures in each row.');
    case 'jumlah': return r.key === 1 ? bi('Bilang semua gambar dalam dua baris itu.', 'Count all the pictures in those two rows.') : bi('Bilang semua gambar dalam dua baris itu: 10, 20, 30…', 'Count all the pictures in those two rows: 10, 20, 30…');
    case 'beza': return r.key === 1 ? bi('Bilang gambar yang tiada pasangan sahaja.', 'Count only the pictures without a partner.') : bi('Bilang gambar yang tiada pasangan sahaja: 10, 20, 30…', 'Count only the pictures without a partner: 10, 20, 30…');
  }
}
export function kebunFact(r: KebunRound): Bi {
  const amounts = (l: 'ms' | 'en', key: Key, rows: Row[]) => rows.map((x) => { const n = x.symbols * key; return `${n} ${l === 'en' && n === 1 ? singular[x.fruit] : fruitName[x.fruit][l]}`; }).join(', ');
  const pics = (n: number): Bi => bi(`${n} gambar`, n === 1 ? '1 picture' : `${n} pictures`);
  switch (r.kind) {
    case 'petik': return bi(amounts('ms', 1, r.rows), amounts('en', 1, r.rows));
    case 'gundal': { const five = Math.floor(r.answer / 5), rest = r.answer % 5; return bi(`${five} ikatan lima${rest ? ` dan ${rest} lagi` : ''} = ${r.answer}`, `${five} ${five === 1 ? 'bundle' : 'bundles'} of five${rest ? ` and ${rest} more` : ''} = ${r.answer}`); }
    case 'bina': return bi(amounts('ms', r.key, r.rows), amounts('en', r.key, r.rows));
    case 'baca': { const p = pics(r.rows[r.row].symbols); return bi(`${p.ms} = ${r.answer} biji`, `${p.en} = ${r.answer} fruits`); }
    case 'paling': { const x = r.rows[r.answer]; return bi(`${cap(fruitName[x.fruit].ms)} ${r.want === 'banyak' ? 'paling banyak' : 'paling sedikit'}: ${x.symbols * r.key} biji`, `${r.want === 'banyak' ? 'Most' : 'Least'}: ${amounts('en', r.key, [x])}`); }
    case 'sama': { const a = r.rows[r.row], b = r.rows[r.answer]; return bi(`${cap(fruitName[a.fruit].ms)} dan ${fruitName[b.fruit].ms} sama banyak: ${a.symbols * r.key} biji`, `${cap(fruitName[a.fruit].en)} and ${fruitName[b.fruit].en}: ${a.symbols * r.key} each`); }
    case 'jumlah': { const p = pics(r.answer / r.key); return bi(`${p.ms} semuanya = ${r.answer} biji`, `${p.en} altogether = ${r.answer} fruits`); }
    case 'beza': { const p = pics(r.answer / r.key); return bi(`Lebih ${p.ms} = ${r.answer} biji`, `${p.en} more = ${r.answer} fruits`); }
  }
}
