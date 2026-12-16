// Matematik Tahun 1 (KP2027): "Pulau Nombor", a hands-on island of places, one per topic.
// Learning-standard codes and titles follow the official Dokumen Kurikulum Matematik Tahun 1
// (Bahagian Pembangunan Kurikulum, KPM, Terbitan 2026, ISBN 978-967-420-801-1). Only codes and short
// titles are cited; every explanation and activity on the site is our own wording.
// Kept separate from the general games (English, for everyone) and from the Bahasa Melayu activities.
import { malaysiaCurriculumPath } from './curriculum';

export const matematikPath = malaysiaCurriculumPath + '/primary/tahun-1/matematik';
export const basSekolahPath = matematikPath + '/bas-sekolah';
export const matematikRoutes = [matematikPath, basSekolahPath] as const;

export const dokumenKurikulum = {
  title: 'Dokumen Kurikulum Matematik Tahun 1, Kurikulum Persekolahan 2027',
  publisher: 'Bahagian Pembangunan Kurikulum, Kementerian Pendidikan',
  edition: 'Terbitan 2026',
  isbn: '978-967-420-801-1',
  kpmUrl: 'https://www.moe.gov.my/kurikulum-persekolahan-2027',
} as const;

export type Standard = { code: string; title: string };
export type Topic = { id: string; number: string; title: string; area: string; standards: Standard[]; scope: string };
export type PlaceId = 'bas' | 'guli' | 'pasar' | 'rumah' | 'jam' | 'ulat' | 'kebun';
export type Place = { id: PlaceId; name: string; topicId: string; route?: string; x: number; y: number };

export const topics: readonly Topic[] = [
  { id: 'nombor', number: '1.0', title: 'Nombor Bulat hingga 100', area: 'Nombor dan Operasi', scope: 'Nombor 0 hingga 100; menulis dalam perkataan bagi 0 hingga 20 sahaja; ikatan nombor satu digit dalam lingkungan 18.',
    standards: [{ code: '1.1.1', title: 'Menamakan nombor hingga 100' }, { code: '1.1.2', title: 'Membandingkan nilai nombor hingga 100' }, { code: '1.1.3', title: 'Mengenal susunan nombor' }, { code: '1.1.4', title: 'Mengenal pasti kedudukan nombor' }, { code: '1.2.1', title: 'Menyatakan ikatan nombor satu digit' }] },
  { id: 'operasi', number: '2.0', title: 'Operasi Asas', area: 'Nombor dan Operasi', scope: 'Tambah hingga 30 dan tolak dalam lingkungan 30, tanpa dan dengan mengumpul semula; penyelesaian masalah satu langkah sahaja.',
    standards: [{ code: '2.1.1', title: 'Memahami operasi tambah' }, { code: '2.1.2', title: 'Menambah dua nombor dan hasil tambah hingga 30' }, { code: '2.1.3', title: 'Menyelesaikan masalah operasi tambah hingga 30' }, { code: '2.2.1', title: 'Memahami operasi tolak' }, { code: '2.2.2', title: 'Menolak dua nombor dalam lingkungan 30' }, { code: '2.2.3', title: 'Menyelesaikan masalah operasi tolak dalam lingkungan 30' }] },
  { id: 'wang', number: '3.0', title: 'Wang', area: 'Nombor dan Operasi', scope: 'Wang kertas RM1, RM5 dan RM10; duit syiling 5, 10, 20 dan 50 sen. Tukar dan banding: kertas dengan kertas, syiling dengan syiling.',
    standards: [{ code: '3.1.1', title: 'Mengenal wang kertas dan duit syiling' }, { code: '3.2.1', title: 'Menentukan nilai wang' }, { code: '3.2.2', title: 'Menukar wang' }, { code: '3.2.3', title: 'Membandingkan nilai wang' }] },
  { id: 'ruang', number: '4.0', title: 'Ruang', area: 'Sukatan dan Geometri', scope: 'Bentuk dua dimensi sahaja: segi empat sama, segi empat tepat, segi tiga dan bulatan.',
    standards: [{ code: '4.1.1', title: 'Mengenal bentuk dua dimensi serta ciri-cirinya' }, { code: '4.1.2', title: 'Menyusun bentuk dua dimensi mengikut pola' }, { code: '4.1.3', title: 'Mengenal pasti bentuk asas daripada gabungan bentuk' }] },
  { id: 'masa', number: '5.0', title: 'Masa', area: 'Sukatan dan Geometri', scope: 'Masa dalam jam sahaja, tanpa minit; urutan masa dalam sehari; kalendar.',
    standards: [{ code: '5.1.1', title: 'Menyatakan masa dalam jam' }, { code: '5.1.2', title: 'Mengenal pasti urutan masa dalam sehari' }, { code: '5.2.1', title: 'Membaca dan memahami maklumat dalam kalendar Masihi' }] },
  { id: 'panjang', number: '6.0', title: 'Ukuran Panjang', area: 'Sukatan dan Geometri', scope: 'Unit bukan piawai, kemudian sentimeter (cm); banding hingga tiga objek.',
    standards: [{ code: '6.1.1', title: 'Mengukur panjang menggunakan unit bukan piawai' }, { code: '6.1.2', title: 'Membanding ukuran panjang menggunakan objek bukan piawai' }, { code: '6.2.1', title: 'Mengenal unit panjang' }, { code: '6.2.2', title: 'Mengukur unit panjang' }, { code: '6.2.3', title: 'Membandingkan ukuran panjang hingga tiga objek' }] },
  { id: 'data', number: '7.0', title: 'Pengurusan Data', area: 'Statistik dan Kebarangkalian', scope: 'Piktograf: satu simbol mewakili satu unit atau sepuluh unit.',
    standards: [{ code: '7.1.1', title: 'Mengumpul maklumat berdasarkan situasi harian' }, { code: '7.1.2', title: 'Memahami piktograf' }, { code: '7.1.3', title: 'Membaca dan mendapatkan maklumat daripada piktograf' }, { code: '7.1.4', title: 'Menyelesaikan masalah yang melibatkan situasi harian' }] },
];

// Map positions are percentages of the island picture.
export const places: readonly Place[] = [
  { id: 'bas', name: 'Bas Sekolah', topicId: 'operasi', route: basSekolahPath, x: 47, y: 52 },
  { id: 'guli', name: 'Kedai Guli', topicId: 'nombor', x: 30, y: 30 },
  { id: 'pasar', name: 'Pasar Malam', topicId: 'wang', x: 68, y: 26 },
  { id: 'rumah', name: 'Rumah Bentuk', topicId: 'ruang', x: 76, y: 50 },
  { id: 'jam', name: 'Menara Jam', topicId: 'masa', x: 24, y: 58 },
  { id: 'ulat', name: 'Taman Ulat', topicId: 'panjang', x: 64, y: 72 },
  { id: 'kebun', name: 'Kebun Buah', topicId: 'data', x: 36, y: 80 },
];

// ---- Bas Sekolah: add and subtract with passengers on a 30-seat bus (rows of ten) ----
export const BUS_SEATS = 30;
export type BusLevel = 1 | 2 | 3;
export type Access = 'free' | 'full';
export const busLevels: readonly { level: BusLevel; title: string; detail: string; standards: string[]; access: Access }[] = [
  { level: 1, title: 'Kenal tambah dan tolak', detail: 'Dalam lingkungan 10', standards: ['2.1.1', '2.2.1'], access: 'free' },
  { level: 2, title: 'Hingga 30', detail: 'Tanpa dan dengan mengumpul semula', standards: ['2.1.2', '2.2.2'], access: 'free' },
  { level: 3, title: 'Cerita bas', detail: 'Masalah satu langkah', standards: ['2.1.3', '2.2.3'], access: 'free' },
];
export type BusRound = { op: '+' | '-'; a: number; b: number; answer: number; story: boolean };
export const ROUNDS_PER_TRIP = 5;

type Rand = () => number;
const between = (rand: Rand, lo: number, hi: number) => lo + Math.floor(rand() * (hi - lo + 1));

/** One round within KP2027 limits: sums up to 30, differences within 30, one step only. */
export function busRound(level: BusLevel, op: '+' | '-', rand: Rand = Math.random, regroup = rand() < 0.5): BusRound {
  if (level === 1) {
    if (op === '+') { const a = between(rand, 1, 8), b = between(rand, 1, 10 - a); return { op, a, b, answer: a + b, story: false }; }
    const a = between(rand, 3, 10), b = between(rand, 1, a - 1); return { op, a, b, answer: a - b, story: false };
  }
  // Level 2 and 3: two-digit numbers, with or without regrouping, moving at most 9 passengers.
  if (op === '+') {
    for (let i = 0; i < 50; i++) {
      const b = between(rand, 2, 9), a = between(rand, 10, BUS_SEATS - b);
      if (((a % 10) + b >= 10) === regroup) return { op, a, b, answer: a + b, story: level === 3 };
    }
    return { op, a: 12, b: 5, answer: 17, story: level === 3 };
  }
  for (let i = 0; i < 50; i++) {
    const a = between(rand, 11, BUS_SEATS), b = between(rand, 2, Math.min(9, a - 1));
    if ((a % 10 < b) === regroup) return { op, a, b, answer: a - b, story: level === 3 };
  }
  return { op, a: 18, b: 5, answer: 13, story: level === 3 };
}

/** A trip of five stops that alternates adding and subtracting, with no sum repeated. */
export function busTrip(level: BusLevel, rand: Rand = Math.random): BusRound[] {
  const trip: BusRound[] = [];
  for (let i = 0; i < ROUNDS_PER_TRIP; i++) {
    let r = busRound(level, i % 2 === 0 ? '+' : '-', rand, i % 4 < 2);
    for (let t = 0; t < 20 && trip.some((x) => x.op === r.op && x.a === r.a && x.b === r.b); t++) r = busRound(level, r.op, rand, i % 4 < 2);
    trip.push(r);
  }
  return trip;
}

/** Three answer choices: the answer plus near misses (off by one, or by ten), all from 0 to 30. */
export function busChoices(answer: number, rand: Rand = Math.random): number[] {
  const set = new Set([answer]);
  for (const d of [1, -1, 10, -10, 2, -2]) { if (set.size === 3) break; const v = answer + d; if (v >= 0 && v <= BUS_SEATS) set.add(v); }
  return Array.from(set).sort(() => rand() - 0.5);
}

const STORY_NAMES = ['Aina', 'Muthu', 'Mei Ling', 'Haziq', 'Sarah', 'Daniel'] as const;
export function busPrompt(round: BusRound, index = 0): string {
  if (round.story) {
    const name = STORY_NAMES[index % STORY_NAMES.length];
    return round.op === '+'
      ? `Pagi ini ada ${round.a} murid dalam bas ${name}. Di hentian sekolah, ${round.b} murid lagi naik. Berapa murid dalam bas sekarang?`
      : `Bas ${name} membawa ${round.a} murid. Di hentian taman, ${round.b} murid turun. Berapa murid masih dalam bas?`;
  }
  return round.op === '+'
    ? `Bas ada ${round.a} murid. ${round.b} murid lagi mahu naik. Tekan setiap murid untuk bantu mereka naik bas!`
    : `Bas ada ${round.a} murid. ${round.b} murid turun di sini. Tekan ${round.b} murid untuk bantu mereka turun dari bas!`;
}

/** Plain explanation after a correct answer, using rows of ten. */
export function tensExplanation(n: number): string {
  const tens = Math.floor(n / 10), ones = n % 10;
  if (!tens) return `${ones} murid, belum cukup satu baris sepuluh`;
  if (!ones) return `tepat ${tens} baris penuh`;
  return `${tens} baris penuh (${tens * 10}) dan ${ones} lagi`;
}

export function starsFor(mistakes: number): 1 | 2 | 3 { return mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1; }

// ---- Progress on this device only (separate from general games and from the BM activities) ----
export const MATEMATIK_STORAGE_KEY = 'zalea-matematik-tahun1-v1';
export const MATEMATIK_EVENT = 'zalea-matematik-progress-changed';
export type Tally = { correct: number; tries: number };
export type MatematikProgress = {
  version: 1;
  stars: Partial<Record<PlaceId, Partial<Record<BusLevel, number>>>>;
  standards: Record<string, Tally>;
  stickers: PlaceId[];
  trips: number;
};
type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
export const emptyMatematikProgress = (): MatematikProgress => ({ version: 1, stars: {}, standards: {}, stickers: [], trips: 0 });
const allCodes = new Set(topics.flatMap((t) => t.standards.map((s) => s.code)));
const placeIds = new Set(places.map((p) => p.id));

export function parseMatematikProgress(text: string): MatematikProgress {
  const raw = JSON.parse(text);
  const out = emptyMatematikProgress();
  if (raw?.version !== 1) return out;
  for (const [place, levels] of Object.entries(raw.stars ?? {})) {
    if (!placeIds.has(place as PlaceId) || !levels || typeof levels !== 'object') continue;
    const clean: Partial<Record<BusLevel, number>> = {};
    for (const [lvl, s] of Object.entries(levels as Record<string, unknown>)) { const n = Number(lvl); if ([1, 2, 3].includes(n) && Number.isInteger(s) && (s as number) >= 1 && (s as number) <= 3) clean[n as BusLevel] = s as number; }
    out.stars[place as PlaceId] = clean;
  }
  for (const [code, t] of Object.entries(raw.standards ?? {})) {
    const v = t as Tally;
    if (allCodes.has(code) && Number.isInteger(v?.correct) && Number.isInteger(v?.tries) && v.correct >= 0 && v.correct <= v.tries && v.tries <= 100000) out.standards[code] = { correct: v.correct, tries: v.tries };
  }
  if (Array.isArray(raw.stickers)) out.stickers = Array.from(new Set(raw.stickers.filter((s: unknown) => placeIds.has(s as PlaceId)))) as PlaceId[];
  if (Number.isInteger(raw.trips) && raw.trips >= 0) out.trips = raw.trips;
  return out;
}
function area(target?: StorageLike): StorageLike | null {
  if (target) return target; try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}
export function readMatematikProgress(target?: StorageLike): MatematikProgress {
  try { const text = area(target)?.getItem(MATEMATIK_STORAGE_KEY); return text ? parseMatematikProgress(text) : emptyMatematikProgress(); } catch { return emptyMatematikProgress(); }
}
/** Records one finished trip: best stars for the level, answers per learning standard, a sticker. */
export function recordBusTrip(level: BusLevel, stars: number, answers: { code: string; correct: boolean }[], target?: StorageLike): MatematikProgress {
  const p = readMatematikProgress(target);
  const bas = p.stars.bas ?? {};
  bas[level] = Math.max(bas[level] ?? 0, stars);
  p.stars.bas = bas;
  for (const a of answers) { if (!allCodes.has(a.code)) continue; const t = p.standards[a.code] ?? { correct: 0, tries: 0 }; t.tries++; if (a.correct) t.correct++; p.standards[a.code] = t; }
  if (!p.stickers.includes('bas')) p.stickers.push('bas');
  p.trips++;
  try { area(target)?.setItem(MATEMATIK_STORAGE_KEY, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(MATEMATIK_EVENT)); } catch { /* progress is a convenience */ }
  return p;
}
/** Which standard a bus answer practises, by level and operation. */
export function busStandard(level: BusLevel, op: '+' | '-'): string {
  const add = level === 1 ? '2.1.1' : level === 2 ? '2.1.2' : '2.1.3';
  const sub = level === 1 ? '2.2.1' : level === 2 ? '2.2.2' : '2.2.3';
  return op === '+' ? add : sub;
}
