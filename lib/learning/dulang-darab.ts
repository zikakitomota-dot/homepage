// Dulang Darab: multiply and divide by filling a chocolate tray. DSKP limits kept: basic facts are one digit
// times one digit, 10 is multiplied only by one digit, and every division here comes out exactly.
import { bi, type Bi } from './lang';
import { between, sample, shuffle, threeChoices, type Rand } from './rand';
import type { Level } from './tahun-2';

export const TRAY_ROWS = 9, TRAY_COLS = 10, ROUNDS = 5;
export type DulangRound =
  | { kind: 'pesan'; code: '2.3.1'; total: number } // any tray that holds the order
  | { kind: 'sifir'; code: '2.3.1' | '2.3.2'; rows: number; cols: number; total: number; choices: number[] }
  | { kind: 'kongsi'; code: '2.4.1'; total: number; rows: number; cols: number } // boxes are known, how many in each?
  | { kind: 'bungkus'; code: '2.4.2'; total: number; rows: number; cols: 10 }; // ten in a box, how many boxes?

export const dulangLevels: readonly { level: Level; name: Bi; detail: Bi; standards: string[] }[] = [
  { level: 1, name: bi('Siapkan pesanan', 'Fill the order'), detail: bi('Hingga 24 coklat', 'Up to 24 chocolates'), standards: ['2.3.1'] },
  { level: 2, name: bi('Sifir coklat', 'Chocolate tables'), detail: bi('Darab hingga 9 × 10', 'Multiply up to 9 × 10'), standards: ['2.3.1', '2.3.2'] },
  { level: 3, name: bi('Kongsi sama banyak', 'Share equally'), detail: bi('Bahagi tanpa baki', 'Divide with none left over'), standards: ['2.4.1', '2.4.2'] },
];

/** Every tray (rows, chocolates in a row) that holds exactly `total`. */
export function traysFor(total: number): [number, number][] {
  const out: [number, number][] = [];
  for (let r = 1; r <= TRAY_ROWS; r++) if (total % r === 0 && total / r <= TRAY_COLS) out.push([r, total / r]);
  return out;
}
/** Orders with at least two really different trays, one-row trays not counted. */
export const ORDERS = Array.from({ length: 24 }, (_, i) => i + 1).filter((n) => traysFor(n).filter(([r, c]) => r > 1 && c > 1).length >= 2);

const facts = (() => { const list: [number, number][] = []; for (let a = 2; a <= 9; a++) for (let b = 2; b <= 9; b++) list.push([a, b]); return list; })();
/** `count` facts with different answers. */
function pickFacts(count: number, rand: Rand): [number, number][] {
  const out: [number, number][] = [];
  for (const f of shuffle(facts, rand)) if (out.length < count && !out.some(([a, b]) => a * b === f[0] * f[1])) out.push(f);
  return out;
}
const table = (rows: number, cols: number, rand: Rand): DulangRound => {
  const total = rows * cols;
  // Near misses a child really makes: one row or one column too many or too few.
  const misses = shuffle([total + cols, total - cols, total + rows, total - rows], rand);
  return { kind: 'sifir', code: cols === 10 ? '2.3.2' : '2.3.1', rows, cols, total, choices: threeChoices(total, [...misses, total + 1, total + 2], (n) => n > 0, rand) };
};
export function dulangVisit(level: Level, rand: Rand = Math.random): DulangRound[] {
  if (level === 1) return sample(ORDERS, ROUNDS, rand).sort((a, b) => a - b).map((total) => ({ kind: 'pesan', code: '2.3.1', total }));
  const four = pickFacts(ROUNDS - 1, rand).sort((a, b) => a[0] * a[1] - b[0] * b[1]), tens = between(rand, 2, 9);
  if (level === 2) return [...four.map(([r, c]) => table(r, c, rand)), table(tens, 10, rand)];
  return [...four.map(([rows, cols]) => ({ kind: 'kongsi' as const, code: '2.4.1' as const, total: rows * cols, rows, cols })), { kind: 'bungkus', code: '2.4.2', total: tens * 10, rows: tens, cols: 10 }];
}

/** The tray a round starts with. A side the round already fixes is locked. */
export function startTray(r: DulangRound) {
  return { rows: r.kind === 'kongsi' ? r.rows : 1, cols: r.kind === 'bungkus' ? 10 : 1, lockRows: r.kind === 'kongsi', lockCols: r.kind === 'bungkus' };
}
export function prompt(r: DulangRound): Bi {
  if (r.kind === 'pesan') return bi(`Buat dulang yang muat tepat ${r.total} coklat.`, `Make a tray that holds exactly ${r.total} chocolates.`);
  if (r.kind === 'sifir') return bi(`Buat dulang ${r.rows} baris, ${r.cols} coklat sebaris.`, `Make a tray with ${r.rows} rows of ${r.cols} chocolates.`);
  if (r.kind === 'kongsi') return bi(`Kongsi ${r.total} coklat sama banyak ke dalam ${r.rows} kotak. Satu baris ialah satu kotak.`, `Share ${r.total} chocolates equally between ${r.rows} boxes. One row is one box.`);
  return bi(`Bungkus ${r.total} coklat, 10 dalam setiap kotak. Satu baris ialah satu kotak.`, `Pack ${r.total} chocolates, 10 in each box. One row is one box.`);
}
/** The sum shown big above the tray. */
export const orderText = (r: DulangRound) => (r.kind === 'pesan' ? String(r.total) : r.kind === 'sifir' ? `${r.rows} × ${r.cols}` : r.kind === 'kongsi' ? `${r.total} ÷ ${r.rows}` : `${r.total} ÷ 10`);

/** Null when the poured tray is right, otherwise a hint that says what is wrong with this tray. */
export function checkTray(r: DulangRound, rows: number, cols: number): Bi | null {
  const n = rows * cols;
  if (r.kind === 'sifir') {
    if (rows === r.rows && cols === r.cols) return null;
    if (rows === r.cols && cols === r.rows) return bi(`Jumlahnya sama, tetapi pesanan ini ${r.rows} baris, ${r.cols} sebaris. Cuba pusingkan.`, `The total is the same, but this order is ${r.rows} rows of ${r.cols}. Try turning it.`);
    if (rows !== r.rows) return bi(`Kamu ada ${rows} baris. Pesanan ini ${r.rows} baris.`, `You have ${rows} ${rows === 1 ? 'row' : 'rows'}. This order needs ${r.rows} rows.`);
    return bi(`Kamu ada ${cols} sebaris. Pesanan ini ${r.cols} sebaris.`, `You have ${cols} in a row. This order needs ${r.cols} in a row.`);
  }
  if (r.kind === 'pesan' && n === r.total && (rows === 1 || cols === 1)) return bi(`Ya, ${n}! Tetapi satu barisan panjang susah dibungkus. Cuba guna beberapa baris.`, `Yes, ${n}! But one long line is hard to pack. Try using more rows.`);
  if (n === r.total) return null;
  const gap = Math.abs(r.total - n);
  if (r.kind === 'pesan') return n < r.total ? bi(`${rows} × ${cols} belum cukup. Kurang ${gap}.`, `${rows} × ${cols} is not enough. You need ${gap} more.`) : bi(`${rows} × ${cols} terlalu banyak. Lebih ${gap}.`, `${rows} × ${cols} is too many. That is ${gap} extra.`);
  return n < r.total ? bi(`Ini baru ${n} coklat. Masih ada ${gap} untuk dimasukkan.`, `That is only ${n} chocolates. There are ${gap} still to pack.`) : bi(`Ini perlu ${n} coklat. Kita hanya ada ${r.total}.`, `That needs ${n} chocolates. We only have ${r.total}.`);
}
export const countHint = (r: Extract<DulangRound, { kind: 'sifir' }>): Bi => {
  const steps = Array.from({ length: Math.min(3, r.rows) }, (_, i) => (i + 1) * r.cols).join(', ') + (r.rows > 3 ? '…' : '');
  return bi(`Kira baris demi baris: ${steps}`, `Count row by row: ${steps}`);
};
/** What Koko says once the round is right. */
export function fact(r: DulangRound, rows: number, cols: number): Bi {
  if (r.kind === 'pesan') return bi(`Tepat! ${rows} baris, ${cols} sebaris, semuanya ${r.total}.`, `Just right! ${rows} rows of ${cols} make ${r.total}.`);
  if (r.kind === 'sifir') return bi(`Betul! ${r.rows} baris, ${r.cols} sebaris, semuanya ${r.total}.`, `Correct! ${r.rows} rows of ${r.cols} make ${r.total}.`);
  if (r.kind === 'kongsi') return bi(`Betul! Setiap kotak dapat ${r.cols} coklat, sebab ${r.rows} × ${r.cols} = ${r.total}.`, `Correct! Each box gets ${r.cols} chocolates, because ${r.rows} × ${r.cols} = ${r.total}.`);
  return bi(`Betul! Perlu ${r.rows} kotak, sebab ${r.rows} × 10 = ${r.total}.`, `Correct! You need ${r.rows} boxes, because ${r.rows} × 10 = ${r.total}.`);
}
/** The line under the tray: it never gives the total away before the round is right. */
export function sumLine(r: DulangRound, rows: number, cols: number, right: boolean): string {
  if (!right) return `${rows} × ${cols} = ?`;
  return r.kind === 'kongsi' ? `${r.total} ÷ ${r.rows} = ${r.cols}` : r.kind === 'bungkus' ? `${r.total} ÷ 10 = ${r.rows}` : `${rows} × ${cols} = ${rows * cols}`;
}

/** Row by row the tray adds up: how many rows can really be poured (a sharing round can run out of chocolate). */
export const pourRows = (r: DulangRound, rows: number, cols: number) => (r.kind === 'kongsi' || r.kind === 'bungkus' ? Math.min(rows, Math.floor(r.total / cols)) : rows);
/** "4 + 4 + 4": multiplying as adding equal rows. */
export const addLine = (cols: number, poured: number) => Array(poured).fill(cols).join(' + ');
/** Null when the tray is a different way to make the same order. */
export function checkSecond(r: DulangRound, first: readonly [number, number], rows: number, cols: number): Bi | null {
  if (rows === first[0] && cols === first[1]) return bi('Itu cara tadi. Cuba bentuk lain!', 'That is the same way as before. Try another shape!');
  return checkTray(r, rows, cols);
}
export const secondFact = (first: readonly [number, number], rows: number, cols: number): Bi => (rows === first[1] && cols === first[0]
  ? bi(`Coklat emas! Dulang dipusing: ${first[0]} × ${first[1]} sama dengan ${rows} × ${cols}.`, `Golden chocolate! Turn the tray: ${first[0]} × ${first[1]} is the same as ${rows} × ${cols}.`)
  : bi(`Coklat emas! ${first[0]} × ${first[1]} dan ${rows} × ${cols}, dua-dua ${rows * cols}.`, `Golden chocolate! ${first[0]} × ${first[1]} and ${rows} × ${cols} both make ${rows * cols}.`));
