// The eight newer rooms of Kilang Coklat. Limits follow the DSKP Matematik Tahun 2 (KSSR Semakan 2017):
// numbers and sums to 1000, fractions to tenths, decimals 0.1 to 0.9, money to RM100, minutes, cm/m, g/kg, ml/l.
import { bi, type Bi } from './lang';
import { sortRound, type LevelInfo, type SortItem, type SortRound } from './play-rounds';
import { between, pick, range, sample, shuffle, type Rand } from './rand';
import type { Level } from './tahun-2';

const lv = (level: Level, ms: string, en: string, ...codes: string[]): LevelInfo => ({ level, name: bi(ms, en), codes });

// ---- Number words ----
const msOnes = ['sifar', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh', 'sebelas'];
const enOnes = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const enTens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
export function msWords(n: number): string {
  if (n < 12) return msOnes[n];
  if (n < 20) return `${msOnes[n - 10]} belas`;
  if (n < 100) return `${msOnes[Math.floor(n / 10)]} puluh${n % 10 ? ` ${msOnes[n % 10]}` : ''}`;
  if (n === 1000) return 'seribu';
  const h = Math.floor(n / 100);
  return `${h === 1 ? 'seratus' : `${msOnes[h]} ratus`}${n % 100 ? ` ${msWords(n % 100)}` : ''}`;
}
export function enWords(n: number): string {
  if (n < 20) return enOnes[n];
  if (n < 100) return `${enTens[Math.floor(n / 10)]}${n % 10 ? `-${enOnes[n % 10]}` : ''}`;
  if (n === 1000) return 'one thousand';
  return `${enOnes[Math.floor(n / 100)]} hundred${n % 100 ? ` and ${enWords(n % 100)}` : ''}`;
}
export const digits = (n: number): [number, number, number] => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];

// ---- Gudang Seribu ----
export type GudangRound =
  | { kind: 'bina'; code: '1.1.1' | '1.4.2'; n: number; words: boolean }
  | { kind: 'pola'; code: '1.7.2'; seq: number[]; gap: number; step: number; choices: number[] }
  | { kind: 'bundar'; code: '1.6.1'; n: number; low: number; answer: number };
export const gudangLevels = [lv(1, 'Muatkan kotak', 'Load the crates', '1.1.1', '1.4.2'), lv(2, 'Landasan hilang', 'Missing crate', '1.7.2'), lv(3, 'Stesen terdekat', 'Nearest station', '1.6.1')];
export function gudangVisit(level: Level, rand: Rand): GudangRound[] {
  if (level === 1) return range(0, 4).map((i) => ({ kind: 'bina', code: i % 2 ? '1.1.1' : '1.4.2', n: i === 4 ? between(rand, 1, 9) * 100 + between(rand, 1, 9) : between(rand, 1 + i, 3 + i * 2) * 100 + between(rand, 1, 9) * 10 + between(rand, 1, 9), words: i % 2 === 1 }));
  if (level === 2) return shuffle([1, 2, 5, 10, 100], rand).map((size) => {
    const down = rand() < 0.4, step = down ? -size : size, start = down ? between(rand, 5 * size, 1000) : between(rand, size === 100 ? 1 : 10, 1000 - 4 * size);
    const seq = range(0, 4).map((i) => start + i * step), gap = between(rand, 1, 4), answer = seq[gap];
    const misses = [answer + 1, answer - 1, answer + 10, answer - 10, answer + 100, answer - 100, answer + 2 * size].filter((n) => n >= 0 && n <= 1000 && !seq.includes(n));
    return { kind: 'pola', code: '1.7.2', seq, gap, step, choices: shuffle([answer, ...sample(Array.from(new Set(misses)), 3, rand)], rand) };
  });
  return sample(range(1, 9), 5, rand).map((h) => { const low = h * 100, r = pick([...range(8, 44), ...range(56, 92)], rand); return { kind: 'bundar', code: '1.6.1', n: low + r, low, answer: r < 50 ? low : low + 100 }; });
}

// ---- Tong Adunan ----
export type TongRound = { kind: 'tambah' | 'tolak'; code: string; nums: number[]; total: number };
export const tongLevels = [lv(1, 'Tuang bersama', 'Pour together', '2.1.1'), lv(2, 'Keluarkan coklat', 'Take some out', '2.2.1'), lv(3, 'Tiga nombor', 'Three numbers', '2.1.2', '2.2.2')];
export function tongVisit(level: Level, rand: Rand): TongRound[] {
  const add = (parts: number, regroup: boolean): TongRound => {
    for (;;) {
      const nums = range(1, parts).map(() => between(rand, 102, parts === 3 ? 380 : 620)), total = nums.reduce((a, b) => a + b, 0);
      if (total < 1000 && regroup === nums.reduce((s, n) => s + (n % 10), 0) > 9) return { kind: 'tambah', code: parts === 3 ? '2.1.2' : '2.1.1', nums, total };
    }
  };
  const take = (parts: number, regroup: boolean): TongRound => {
    for (;;) {
      const from = between(rand, 320, 980), away = range(2, parts).map(() => between(rand, 101, parts === 3 ? 260 : 700)), total = from - away.reduce((a, b) => a + b, 0);
      if (total > 10 && regroup === away[0] % 10 > from % 10) return { kind: 'tolak', code: parts === 3 ? '2.2.2' : '2.2.1', nums: [from, ...away], total };
    }
  };
  if (level === 1) return [false, true, true, true].map((r) => add(2, r));
  if (level === 2) return [false, true, true, true].map((r) => take(2, r));
  return [add(3, false), take(3, false), add(3, true), take(3, true)];
}

// ---- Meja Potong ----
export type Part = { num: number; den: number; dec?: boolean };
export type MejaRound =
  | { kind: 'potong'; code: '3.1.1' | '3.1.3'; num: number; den: number }
  | { kind: 'sepuluh'; code: '3.2.1' | '3.2.4'; n: number; choices: number[] }
  | { kind: 'banding'; code: '3.1.5' | '3.2.6' | '3.3.1'; a: Part; b: Part };
export const mejaLevels = [lv(1, 'Potong sama besar', 'Cut equal pieces', '3.1.1', '3.1.3'), lv(2, 'Sepersepuluh', 'Tenths', '3.2.1', '3.2.4'), lv(3, 'Mana lebih besar?', 'Which is bigger?', '3.1.5', '3.2.6', '3.3.1')];
export const partText = (p: Part) => (p.dec ? `0.${p.num}` : `${p.num}/${p.den}`);
export function mejaVisit(level: Level, rand: Rand): MejaRound[] {
  if (level === 1) return sample(range(2, 10), 5, rand).sort((a, b) => a - b).map((den, i) => ({ kind: 'potong', code: i < 2 ? '3.1.1' : '3.1.3', den, num: i < 2 || den < 4 ? 1 : between(rand, 2, den - 1) }));
  if (level === 2) return sample(range(1, 9), 5, rand).map((n, i) => ({ kind: 'sepuluh', code: i % 2 ? '3.2.1' : '3.2.4', n, choices: shuffle([n, ...sample(range(1, 9).filter((x) => x !== n), 2, rand)], rand) }));
  const two = (list: number[]) => sample(list, 2, rand);
  const den = between(rand, 5, 9), [s1, s2] = two(range(1, den - 1)), [u1, u2] = two(range(2, 10)), [d1, d2] = two(range(1, 9)), [m1, m2] = two(range(1, 9)), [h, k] = pick([[1, 7], [1, 3], [1, 8], [1, 2]], rand);
  return [
    { kind: 'banding', code: '3.1.5', a: { num: s1, den }, b: { num: s2, den } },
    { kind: 'banding', code: '3.1.5', a: { num: 1, den: u1 }, b: { num: 1, den: u2 } },
    { kind: 'banding', code: '3.2.6', a: { num: d1, den: 10, dec: true }, b: { num: d2, den: 10, dec: true } },
    { kind: 'banding', code: '3.3.1', a: { num: m1, den: 10 }, b: { num: m2, den: 10, dec: true } },
    { kind: 'banding', code: '3.3.1', a: { num: h, den: 2 }, b: { num: k, den: 10, dec: true } },
  ];
}
export const bigger = (r: Extract<MejaRound, { kind: 'banding' }>): 'a' | 'b' => (r.a.num * r.b.den > r.b.num * r.a.den ? 'a' : 'b');

// ---- Jam Kilang ----
export type JamRound =
  | { kind: 'jarum'; code: '5.1.2' | '5.1.3'; h: number; m: number; words: boolean; start: number }
  | { kind: 'tukar'; code: '5.2.1'; unit: 'jam' | 'hari'; n: number };
export const jamLevels = [lv(1, 'Putar jarum', 'Turn the hands', '5.1.2'), lv(2, 'Dengar pukul', 'Time in words', '5.1.3'), lv(3, 'Mesin putar', 'Turning machine', '5.2.1')];
export const digital = (h: number, m: number) => `${h}:${String(m).padStart(2, '0')}`;
export function timeWords(h: number, m: number): Bi {
  const ms = `pukul ${msWords(h)}${m === 0 ? '' : m === 15 ? ' suku' : m === 30 ? ' setengah' : ` ${msWords(m)} minit`}`;
  const past = (n: string) => `${n} past ${enWords(h)}`, to = enWords((h % 12) + 1);
  const en = m === 0 ? `${enWords(h)} o’clock` : m === 15 ? past('quarter') : m === 30 ? past('half') : m === 45 ? `quarter to ${to}` : m < 30 ? past(`${enWords(m)} minute${m === 1 ? '' : 's'}`) : `${enWords(60 - m)} minute${m === 59 ? '' : 's'} to ${to}`;
  return bi(ms, en);
}
export function jamVisit(level: Level, rand: Rand): JamRound[] {
  if (level === 3) return shuffle<JamRound>([...sample([2, 3, 4, 5], 3, rand).map((n) => ({ kind: 'tukar' as const, code: '5.2.1' as const, unit: 'jam' as const, n })), ...sample([1, 2, 3], 2, rand).map((n) => ({ kind: 'tukar' as const, code: '5.2.1' as const, unit: 'hari' as const, n }))], rand);
  const hours = sample(range(1, 12), 5, rand), mins = level === 1 ? sample(range(1, 11).map((n) => n * 5), 5, rand) : [30, 15, pick([10, 20, 35, 40, 50], rand), 45, pick([7, 12, 18, 23, 42], rand)];
  return hours.map((h, i) => ({ kind: 'jarum', code: level === 1 ? '5.1.2' : '5.1.3', h, m: mins[i], words: level === 2, start: ((h % 12) * 60 + 720 + between(rand, 2, 9) * 60) % 720 }));
}

// ---- Dapur Sukat ----
export type DapurRound = { kind: 'panjang' | 'jisim' | 'isipadu'; code: '6.1.2' | '6.2.2' | '6.3.2'; n: number } | SortRound;
export const dapurLevels = [lv(1, 'Panjang', 'Length', '6.1.1', '6.1.2'), lv(2, 'Jisim', 'Mass', '6.2.1', '6.2.2'), lv(3, 'Isi padu cecair', 'Volume of liquid', '6.3.1', '6.3.2')];
export const SCOOPS = [500, 200, 100, 50] as const;
const unitItems: Record<Level, SortItem[]> = {
  1: [['pensil', 'Panjang pensil', 'A pencil', 'a'], ['sudu', 'Panjang sudu', 'A spoon', 'a'], ['buku', 'Lebar buku', 'A book’s width', 'a'], ['bas', 'Panjang bas', 'A bus', 'b'], ['bilik', 'Lebar bilik darjah', 'A classroom’s width', 'b'], ['padang', 'Panjang padang', 'A field', 'b']].map(([id, ms, en, bin]) => ({ id, name: bi(ms, en), bin })),
  2: [['epal', 'Sebiji epal', 'An apple', 'a'], ['telur', 'Sebiji telur', 'An egg', 'a'], ['pemadam', 'Pemadam', 'An eraser', 'a'], ['murid', 'Seorang murid', 'A pupil', 'b'], ['beras', 'Beg beras besar', 'A big bag of rice', 'b'], ['tembikai', 'Dua biji tembikai', 'Two watermelons', 'b']].map(([id, ms, en, bin]) => ({ id, name: bi(ms, en), bin })),
  3: [['sudu', 'Sesudu ubat', 'A spoon of medicine', 'a'], ['kotak', 'Susu kotak kecil', 'A small milk carton', 'a'], ['cawan', 'Secawan teh', 'A cup of tea', 'a'], ['baldi', 'Sebaldi air', 'A bucket of water', 'b'], ['akuarium', 'Air akuarium', 'Water in an aquarium', 'b'], ['tab', 'Air tab mandi', 'Water in a bathtub', 'b']].map(([id, ms, en, bin]) => ({ id, name: bi(ms, en), bin })),
};
export function dapurVisit(level: Level, rand: Rand): DapurRound[] {
  const units = { 1: ['6.1.1', 'cm', 'm'], 2: ['6.2.1', 'g', 'kg'], 3: ['6.3.1', 'ml', 'l'] }[level];
  const sort = sortRound(units[0], bi('Unit mana yang sesuai?', 'Which unit fits best?'), [
    { id: 'a', name: bi(units[1], units[1]), why: bi(`Ini kecil. ${units[1]} lebih sesuai.`, `This is small. ${units[1]} fits better.`) },
    { id: 'b', name: bi(units[2], units[2]), why: bi(`Ini besar. ${units[2]} lebih sesuai.`, `This is big. ${units[2]} fits better.`) },
  ], unitItems[level], 3, bi(`${units[1]} untuk yang kecil, ${units[2]} untuk yang besar.`, `${units[1]} for small things, ${units[2]} for big things.`), rand);
  if (level === 1) return [...sample(range(4, 15), 4, rand).map((n) => ({ kind: 'panjang' as const, code: '6.1.2' as const, n })), sort];
  if (level === 2) return [...sample(range(5, 19).map((n) => n * 50), 4, rand).map((n) => ({ kind: 'jisim' as const, code: '6.2.2' as const, n })), sort];
  return [...sample(range(2, 19).map((n) => n * 50), 4, rand).map((n) => ({ kind: 'isipadu' as const, code: '6.3.2' as const, n })), sort];
}

// ---- Bilik Kotak ----
export type Solid = 'kubus' | 'kuboid' | 'piramid' | 'silinder' | 'kon';
export type Flat = 'sama' | 'tepat' | 'tiga' | 'bulat';
export const solids: Record<Solid, { name: Bi; faces: Flat[] }> = {
  kubus: { name: bi('Kubus', 'Cube'), faces: ['sama'] }, kuboid: { name: bi('Kuboid', 'Cuboid'), faces: ['tepat'] },
  piramid: { name: bi('Piramid', 'Pyramid'), faces: ['sama', 'tiga'] }, silinder: { name: bi('Silinder', 'Cylinder'), faces: ['bulat'] }, kon: { name: bi('Kon', 'Cone'), faces: ['bulat'] },
};
export const flats: Record<Flat, Bi> = { sama: bi('segi empat sama', 'square'), tepat: bi('segi empat tepat', 'rectangle'), tiga: bi('segi tiga', 'triangle'), bulat: bi('bulatan', 'circle') };
export type KotakRound = SortRound
  | { kind: 'bentangan'; code: '7.1.3'; solid: Solid; choices: Solid[] }
  | { kind: 'cap'; code: '7.1.2'; face: Flat; answer: Solid; choices: Solid[] }
  | { kind: 'papan'; code: '7.2.1'; shape: 'sama' | 'tepat' | 'tiga' };
export const kotakLevels = [lv(1, 'Kenal bentuk', 'Know the shapes', '7.1.1'), lv(2, 'Lipat dan cap', 'Fold and stamp', '7.1.2', '7.1.3'), lv(3, 'Tali getah', 'Rubber band', '7.2.1')];
const allSolids = Object.keys(solids) as Solid[];
export function kotakVisit(level: Level, rand: Rand): KotakRound[] {
  const item = (s: Solid, bin: string): SortItem => ({ id: s, name: solids[s].name, bin, icon: `b-${s}` });
  if (level === 1) {
    const names = (list: Solid[]): SortRound => ({ kind: 'sort', code: '7.1.1', ask: bi('Hantar setiap bentuk ke rak namanya.', 'Send each shape to the shelf with its name.'), bins: list.map((s) => ({ id: s, name: solids[s].name })), items: shuffle(list, rand).map((s) => item(s, s)), fact: bi('Semua bentuk 3D di tempatnya!', 'Every 3D shape is in its place!'), why: Object.fromEntries(list.map((s) => [s, bi(`Itu ${solids[s].name.ms.toLowerCase()}.`, `That is a ${solids[s].name.en.toLowerCase()}.`)])) });
    const order = shuffle(allSolids, rand), curved = (s: Solid) => s === 'silinder' || s === 'kon';
    return [names(order.slice(0, 3)), names([order[3], order[4], order[0]]), { kind: 'sort', code: '7.1.1', ask: bi('Boleh bergolek atau tidak?', 'Can it roll or not?'), bins: [{ id: 'golek', name: bi('Ada permukaan melengkung', 'Has a curved surface') }, { id: 'rata', name: bi('Semua permukaan rata', 'All surfaces are flat') }], items: shuffle(allSolids, rand).map((s) => item(s, curved(s) ? 'golek' : 'rata')), fact: bi('Silinder dan kon ada permukaan melengkung, jadi boleh bergolek.', 'Cylinders and cones have a curved surface, so they can roll.'), why: { golek: bi('Yang ini ada permukaan melengkung.', 'This one has a curved surface.'), rata: bi('Yang ini rata di semua sisi.', 'This one is flat on every side.') } }];
  }
  if (level === 2) {
    const nets: KotakRound[] = sample(allSolids, 3, rand).map((solid) => ({ kind: 'bentangan', code: '7.1.3', solid, choices: shuffle([solid, ...sample(allSolids.filter((s) => s !== solid), 2, rand)], rand) }));
    const caps: KotakRound[] = sample(['sama', 'tepat', 'tiga', 'bulat'] as Flat[], 2, rand).map((face) => {
      const answer = pick(allSolids.filter((s) => solids[s].faces.includes(face)), rand);
      return { kind: 'cap', code: '7.1.2', face, answer, choices: shuffle([answer, ...sample(allSolids.filter((s) => !solids[s].faces.includes(face)), 2, rand)], rand) };
    });
    return [nets[0], caps[0], nets[1], caps[1], nets[2]];
  }
  return [...shuffle(['tiga', 'sama', 'tepat'] as const, rand), ...sample(['tiga', 'sama', 'tepat'] as const, 1, rand)].map((shape) => ({ kind: 'papan', code: '7.2.1', shape }));
}
export type Peg = readonly [number, number];
/** The corners of a closed band, without pegs that only sit along a straight side. */
export function corners(pegs: readonly Peg[]): Peg[] {
  return pegs.filter((p, i) => { const a = pegs[(i + pegs.length - 1) % pegs.length], b = pegs[(i + 1) % pegs.length]; return (p[0] - a[0]) * (b[1] - p[1]) !== (p[1] - a[1]) * (b[0] - p[0]); });
}
export function bandShape(pegs: readonly Peg[]): 'tiga' | 'sama' | 'tepat' | 'lain' {
  const c = corners(pegs);
  if (c.length === 3 && new Set(c.map(String)).size === 3) return 'tiga';
  if (c.length !== 4 || new Set(c.map(String)).size !== 4) return 'lain';
  const v = c.map((p, i) => { const q = c[(i + 1) % 4]; return [q[0] - p[0], q[1] - p[1]]; });
  if (v.some((a, i) => { const b = v[(i + 1) % 4]; return a[0] * b[0] + a[1] * b[1] !== 0; })) return 'lain';
  const len = v.map(([x, y]) => x * x + y * y);
  return len[0] === len[1] ? 'sama' : 'tepat';
}

// ---- Papan Carta ----
export const flavours = [{ id: 'susu', name: bi('Susu', 'Milk'), colour: '#b9774d' }, { id: 'gelap', name: bi('Gelap', 'Dark'), colour: '#4a2413' }, { id: 'putih', name: bi('Putih', 'White'), colour: '#f0d9a8' }, { id: 'beri', name: bi('Beri', 'Berry'), colour: '#c2325a' }] as const;
export type CartaRound =
  | { kind: 'kumpul'; code: '8.1.1'; pile: number[] }
  | { kind: 'baca'; code: '8.2.1'; data: number[]; q: 'banyak' | 'sikit' | 'siapa'; answer: number }
  | { kind: 'berapa'; code: '8.2.1' | '8.3.1'; data: number[]; q: 'satu' | 'beza' | 'jumlah'; i: number; j: number; answer: number }
  | { kind: 'bina'; code: '8.1.1'; data: number[] };
export const cartaLevels = [lv(1, 'Asingkan perisa', 'Sort the flavours', '8.1.1'), lv(2, 'Baca carta', 'Read the chart', '8.2.1'), lv(3, 'Detektif carta', 'Chart detective', '8.1.1', '8.3.1')];
export function cartaVisit(level: Level, rand: Rand): CartaRound[] {
  const data = () => sample(range(1, 8), 4, rand);
  if (level === 1) return range(0, 2).map((i) => ({ kind: 'kumpul', code: '8.1.1', pile: shuffle(sample([1, 2, 3, 4], 4, rand).slice(0, 4).flatMap((n, f) => Array(Math.max(1, n - (i === 0 ? 1 : 0))).fill(f) as number[]), rand) }));
  if (level === 2) return shuffle(['banyak', 'sikit', 'siapa', 'satu', 'satu'] as const, rand).map((q): CartaRound => {
    const d = data(), i = between(rand, 0, 3);
    if (q === 'satu') return { kind: 'berapa', code: '8.2.1', data: d, q, i, j: i, answer: d[i] };
    return { kind: 'baca', code: '8.2.1', data: d, q, answer: q === 'banyak' ? d.indexOf(Math.max(...d)) : q === 'sikit' ? d.indexOf(Math.min(...d)) : i };
  });
  return (['bina', 'beza', 'jumlah', 'beza', 'jumlah'] as const).map((q): CartaRound => {
    const d = data(); if (q === 'bina') return { kind: 'bina', code: '8.1.1', data: d };
    let [i, j] = sample([0, 1, 2, 3], 2, rand); if (d[i] < d[j]) [i, j] = [j, i];
    return { kind: 'berapa', code: '8.3.1', data: d, q, i, j, answer: q === 'beza' ? d[i] - d[j] : d[i] + d[j] };
  });
}

// ---- Kedai Coklat (all money in sen) ----
export const MONEY = [5000, 2000, 1000, 500, 100, 50, 20, 10, 5] as const;
export const rm = (sen: number) => (sen < 100 ? `${sen} sen` : `RM${Math.floor(sen / 100)}${sen % 100 ? `.${String(sen % 100).padStart(2, '0')}` : ''}`);
export type KedaiRound = { kind: 'bayar'; code: string; total: number; ask: Bi; sum: string };
export const kedaiLevels = [lv(1, 'Bayar tepat', 'Pay exactly', '4.1.2'), lv(2, 'Bakul coklat', 'Chocolate basket', '4.2.1', '4.2.2'), lv(3, 'Juruwang', 'Cashier', '4.3.1', '4.4.1', '4.5.1')];
export function kedaiVisit(level: Level, rand: Rand): KedaiRound[] {
  if (level === 1) return range(0, 4).map((i) => { const total = i === 0 ? between(rand, 2, 9) * 100 : i === 1 ? between(rand, 11, 39) * 100 : between(rand, 1, 12 * i) * 100 + pick([5, 15, 20, 35, 50, 60, 70, 85], rand); return { kind: 'bayar', code: '4.1.2', total, ask: bi(`Coklat ini ${rm(total)}. Bayar tepat!`, `This chocolate costs ${rm(total)}. Pay exactly!`), sum: rm(total) }; });
  if (level === 2) return range(0, 4).map((i) => { const parts = range(1, i < 3 ? 2 : 3).map(() => between(rand, 3, i < 3 ? 45 : 30) * 100 + (i % 2 ? 50 : 0)), total = parts.reduce((a, b) => a + b, 0), sum = parts.map(rm).join(' + '); return { kind: 'bayar', code: i < 3 ? '4.2.1' : '4.2.2', total, ask: bi(`${parts.length === 2 ? 'Dua' : 'Tiga'} coklat dalam bakul. Bayar semuanya!`, `${parts.length === 2 ? 'Two' : 'Three'} chocolates in the basket. Pay for them all!`), sum }; });
  const change = (paid: number): KedaiRound => { const price = between(rand, Math.floor(paid / 200), paid / 100 - 2) * 100; return { kind: 'bayar', code: '4.3.1', total: paid - price, ask: bi(`Harga ${rm(price)}. Pelanggan beri ${rm(paid)}. Pulangkan bakinya!`, `The price is ${rm(price)}. The customer gives ${rm(paid)}. Give the change!`), sum: `${rm(paid)} − ${rm(price)}` }; };
  const n = between(rand, 3, 9), each = between(rand, 2, 9), k = between(rand, 2, 6), share = between(rand, 2, 9);
  return [change(2000), { kind: 'bayar', code: '4.4.1', total: n * each * 100, ask: bi(`${n} kotak, setiap satu ${rm(each * 100)}. Bayar semuanya!`, `${n} boxes at ${rm(each * 100)} each. Pay for them all!`), sum: `${n} × ${rm(each * 100)}` }, change(5000), { kind: 'bayar', code: '4.5.1', total: share * 100, ask: bi(`${k} kawan kongsi ${rm(k * share * 100)} sama banyak. Beri bahagian seorang!`, `${k} friends share ${rm(k * share * 100)} equally. Give one person’s share!`), sum: `${rm(k * share * 100)} ÷ ${k}` }, change(10000)];
}


