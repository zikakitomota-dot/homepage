// Matematik Tahun 1 (KP2027): "Pulau Nombor", a hands-on island of places, one per topic.
// Learning-standard codes and titles follow the official Dokumen Kurikulum Matematik Tahun 1
// (Bahagian Pembangunan Kurikulum, KPM, Terbitan 2026, ISBN 978-967-420-801-1). Only codes and short
// titles are cited; every explanation and activity on the site is our own wording.
// Kept separate from the general games (English, for everyone) and from the Bahasa Melayu activities.
import { malaysiaCurriculumPath } from './curriculum';

export const matematikPath = malaysiaCurriculumPath + '/primary/tahun-1/matematik';
export const basSekolahPath = matematikPath + '/bas-sekolah';
export const kedaiGuliPath = matematikPath + '/kedai-guli';
export const pasarMalamPath = matematikPath + '/pasar-malam';
export const rumahBentukPath = matematikPath + '/rumah-bentuk';
export const menaraJamPath = matematikPath + '/menara-jam';
export const tamanUlatPath = matematikPath + '/taman-ulat';
export const kebunBuahPath = matematikPath + '/kebun-buah';
export const matematikRoutes = [matematikPath, basSekolahPath, kedaiGuliPath, pasarMalamPath, rumahBentukPath, menaraJamPath, tamanUlatPath, kebunBuahPath] as const;

export const dokumenKurikulum = {
  title: 'Dokumen Kurikulum Matematik Tahun 1, Kurikulum Persekolahan 2027',
  publisher: 'Bahagian Pembangunan Kurikulum, Kementerian Pendidikan',
  edition: 'Terbitan 2026',
  isbn: '978-967-420-801-1',
  kpmUrl: 'https://www.moe.gov.my/kurikulum-persekolahan-2027',
} as const;

export type Standard = { code: string; title: string; titleEn: string };
export type Topic = { id: string; number: string; title: string; titleEn: string; area: string; areaEn: string; standards: Standard[]; scope: string; scopeEn: string };
export type PlaceId = 'bas' | 'guli' | 'pasar' | 'rumah' | 'jam' | 'ulat' | 'kebun';
export type Place = { id: PlaceId; name: string; nameEn: string; topicId: string; route: string; /** Shown on the map pin until the child has a star. */ sign: string; x: number; y: number };

// Titles are the official Malay; the English is our own translation for the BM / EN switch.
export const topics: readonly Topic[] = [
  { id: 'nombor', number: '1.0', title: 'Nombor Bulat hingga 100', titleEn: 'Whole Numbers to 100', area: 'Nombor dan Operasi', areaEn: 'Numbers and Operations', scope: 'Nombor 0 hingga 100; menulis dalam perkataan bagi 0 hingga 20 sahaja; ikatan nombor satu digit dalam lingkungan 18.', scopeEn: 'Numbers 0 to 100; writing numbers in words for 0 to 20 only; one-digit number bonds within 18.',
    standards: [{ code: '1.1.1', title: 'Menamakan nombor hingga 100', titleEn: 'Naming numbers to 100' }, { code: '1.1.2', title: 'Membandingkan nilai nombor hingga 100', titleEn: 'Comparing numbers to 100' }, { code: '1.1.3', title: 'Mengenal susunan nombor', titleEn: 'Knowing number order' }, { code: '1.1.4', title: 'Mengenal pasti kedudukan nombor', titleEn: 'Finding the position of numbers' }, { code: '1.2.1', title: 'Menyatakan ikatan nombor satu digit', titleEn: 'Stating one-digit number bonds' }] },
  { id: 'operasi', number: '2.0', title: 'Operasi Asas', titleEn: 'Basic Operations', area: 'Nombor dan Operasi', areaEn: 'Numbers and Operations', scope: 'Tambah hingga 30 dan tolak dalam lingkungan 30, tanpa dan dengan mengumpul semula; penyelesaian masalah satu langkah sahaja.', scopeEn: 'Adding to 30 and subtracting within 30, without and with regrouping; one-step problem solving only.',
    standards: [{ code: '2.1.1', title: 'Memahami operasi tambah', titleEn: 'Understanding addition' }, { code: '2.1.2', title: 'Menambah dua nombor dan hasil tambah hingga 30', titleEn: 'Adding two numbers with sums to 30' }, { code: '2.1.3', title: 'Menyelesaikan masalah operasi tambah hingga 30', titleEn: 'Solving addition problems to 30' }, { code: '2.2.1', title: 'Memahami operasi tolak', titleEn: 'Understanding subtraction' }, { code: '2.2.2', title: 'Menolak dua nombor dalam lingkungan 30', titleEn: 'Subtracting two numbers within 30' }, { code: '2.2.3', title: 'Menyelesaikan masalah operasi tolak dalam lingkungan 30', titleEn: 'Solving subtraction problems within 30' }] },
  { id: 'wang', number: '3.0', title: 'Wang', titleEn: 'Money', area: 'Nombor dan Operasi', areaEn: 'Numbers and Operations', scope: 'Wang kertas RM1, RM5 dan RM10; duit syiling 5, 10, 20 dan 50 sen. Tukar dan banding: kertas dengan kertas, syiling dengan syiling.', scopeEn: 'RM1, RM5 and RM10 notes; 5, 10, 20 and 50 sen coins. Exchange and compare: notes with notes, coins with coins.',
    standards: [{ code: '3.1.1', title: 'Mengenal wang kertas dan duit syiling', titleEn: 'Knowing notes and coins' }, { code: '3.2.1', title: 'Menentukan nilai wang', titleEn: 'Finding the value of money' }, { code: '3.2.2', title: 'Menukar wang', titleEn: 'Exchanging money' }, { code: '3.2.3', title: 'Membandingkan nilai wang', titleEn: 'Comparing amounts of money' }] },
  { id: 'ruang', number: '4.0', title: 'Ruang', titleEn: 'Space', area: 'Sukatan dan Geometri', areaEn: 'Measurement and Geometry', scope: 'Bentuk dua dimensi sahaja: segi empat sama, segi empat tepat, segi tiga dan bulatan.', scopeEn: 'Two-dimensional shapes only: square, rectangle, triangle and circle.',
    standards: [{ code: '4.1.1', title: 'Mengenal bentuk dua dimensi serta ciri-cirinya', titleEn: 'Knowing 2D shapes and their features' }, { code: '4.1.2', title: 'Menyusun bentuk dua dimensi mengikut pola', titleEn: 'Arranging 2D shapes in patterns' }, { code: '4.1.3', title: 'Mengenal pasti bentuk asas daripada gabungan bentuk', titleEn: 'Finding basic shapes inside combined shapes' }] },
  { id: 'masa', number: '5.0', title: 'Masa', titleEn: 'Time', area: 'Sukatan dan Geometri', areaEn: 'Measurement and Geometry', scope: 'Masa dalam jam sahaja, tanpa minit; urutan masa dalam sehari; kalendar.', scopeEn: 'Time in hours only, without minutes; the order of a day; the calendar.',
    standards: [{ code: '5.1.1', title: 'Menyatakan masa dalam jam', titleEn: 'Telling the time in hours' }, { code: '5.1.2', title: 'Mengenal pasti urutan masa dalam sehari', titleEn: 'Ordering the times of a day' }, { code: '5.2.1', title: 'Membaca dan memahami maklumat dalam kalendar Masihi', titleEn: 'Reading and understanding a calendar' }] },
  { id: 'panjang', number: '6.0', title: 'Ukuran Panjang', titleEn: 'Length', area: 'Sukatan dan Geometri', areaEn: 'Measurement and Geometry', scope: 'Unit bukan piawai, kemudian sentimeter (cm); banding hingga tiga objek.', scopeEn: 'Non-standard units, then centimetres (cm); comparing up to three objects.',
    standards: [{ code: '6.1.1', title: 'Mengukur panjang menggunakan unit bukan piawai', titleEn: 'Measuring length with non-standard units' }, { code: '6.1.2', title: 'Membanding ukuran panjang menggunakan objek bukan piawai', titleEn: 'Comparing lengths with non-standard objects' }, { code: '6.2.1', title: 'Mengenal unit panjang', titleEn: 'Knowing units of length' }, { code: '6.2.2', title: 'Mengukur unit panjang', titleEn: 'Measuring in units of length' }, { code: '6.2.3', title: 'Membandingkan ukuran panjang hingga tiga objek', titleEn: 'Comparing the lengths of up to three objects' }] },
  { id: 'data', number: '7.0', title: 'Pengurusan Data', titleEn: 'Data Handling', area: 'Statistik dan Kebarangkalian', areaEn: 'Statistics and Probability', scope: 'Piktograf: satu simbol mewakili satu unit atau sepuluh unit.', scopeEn: 'Pictographs: one symbol stands for one unit or ten units.',
    standards: [{ code: '7.1.1', title: 'Mengumpul maklumat berdasarkan situasi harian', titleEn: 'Collecting information from everyday situations' }, { code: '7.1.2', title: 'Memahami piktograf', titleEn: 'Understanding pictographs' }, { code: '7.1.3', title: 'Membaca dan mendapatkan maklumat daripada piktograf', titleEn: 'Reading information from pictographs' }, { code: '7.1.4', title: 'Menyelesaikan masalah yang melibatkan situasi harian', titleEn: 'Solving everyday problems' }] },
];

// Map positions are percentages of the island picture.
export const places: readonly Place[] = [
  { id: 'bas', name: 'Bas Sekolah', nameEn: 'School Bus', topicId: 'operasi', route: basSekolahPath, sign: '+−', x: 47, y: 52 },
  { id: 'guli', name: 'Kedai Guli', nameEn: 'Marble Shop', topicId: 'nombor', route: kedaiGuliPath, sign: '12', x: 30, y: 30 },
  { id: 'pasar', name: 'Pasar Malam', nameEn: 'Night Market', topicId: 'wang', route: pasarMalamPath, sign: 'RM', x: 68, y: 26 },
  { id: 'rumah', name: 'Rumah Bentuk', nameEn: 'Shape House', topicId: 'ruang', route: rumahBentukPath, sign: '▲', x: 76, y: 50 },
  { id: 'jam', name: 'Menara Jam', nameEn: 'Clock Tower', topicId: 'masa', route: menaraJamPath, sign: '3:00', x: 24, y: 58 },
  { id: 'ulat', name: 'Taman Ulat', nameEn: 'Caterpillar Garden', topicId: 'panjang', route: tamanUlatPath, sign: 'cm', x: 64, y: 72 },
  { id: 'kebun', name: 'Kebun Buah', nameEn: 'Fruit Orchard', topicId: 'data', route: kebunBuahPath, sign: '||||', x: 36, y: 80 },
];

// ---- Bas Sekolah: add and subtract with passengers on a 30-seat bus (rows of ten) ----
export const BUS_SEATS = 30;
export type BusLevel = 1 | 2 | 3;
export type Access = 'free' | 'full';
export const busLevels: readonly { level: BusLevel; title: string; titleEn: string; detail: string; detailEn: string; standards: string[]; access: Access }[] = [
  { level: 1, title: 'Kenal tambah dan tolak', titleEn: 'Meet adding and taking away', detail: 'Dalam lingkungan 10', detailEn: 'Within 10', standards: ['2.1.1', '2.2.1'], access: 'free' },
  { level: 2, title: 'Hingga 30', titleEn: 'Up to 30', detail: 'Tanpa dan dengan mengumpul semula', detailEn: 'Without and with regrouping', standards: ['2.1.2', '2.2.2'], access: 'free' },
  { level: 3, title: 'Cerita bas', titleEn: 'Bus stories', detail: 'Masalah satu langkah', detailEn: 'One-step problems', standards: ['2.1.3', '2.2.3'], access: 'free' },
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

/**
 * Three answer choices: the answer plus near misses (off by one, two or ten), all
 * from 0 to 30. The misses are picked in a random order so the answer is not
 * always the middle number (it used to be n-1, n, n+1 nearly every time).
 */
export function busChoices(answer: number, rand: Rand = Math.random): number[] {
  const set = new Set([answer]);
  const up = shuffleWith([1, 2, 10], rand), down = shuffleWith([-1, -2, -10], rand);
  // Pick where the answer sits once the choices are in order (lowest, middle,
  // highest), each equally often; near 0 or 30 the remaining misses fill in.
  const place = Math.floor(rand() * 3);
  const misses = place === 0 ? [...up, ...down] : place === 2 ? [...down, ...up] : [up[0], down[0], ...up.slice(1), ...down.slice(1)];
  for (const d of misses) { if (set.size === 3) break; const v = answer + d; if (v >= 0 && v <= BUS_SEATS) set.add(v); }
  return shuffleWith(Array.from(set), rand);
}

function shuffleWith<T>(items: T[], rand: Rand): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

const STORY_NAMES = ['Aina', 'Muthu', 'Mei Ling', 'Haziq', 'Sarah', 'Daniel'] as const;
export function busPrompt(round: BusRound, index = 0, lang: 'ms' | 'en' = 'ms'): string {
  if (lang === 'en') {
    if (round.story) {
      const name = STORY_NAMES[index % STORY_NAMES.length];
      return round.op === '+'
        ? `This morning there are ${round.a} children on ${name}’s bus. At the school stop, ${round.b} more get on. How many children are on the bus now?`
        : `${name}’s bus is carrying ${round.a} children. At the park stop, ${round.b} children get off. How many children are still on the bus?`;
    }
    return round.op === '+'
      ? `The bus has ${round.a} children. ${round.b} more want to get on. Tap each child to help them onto the bus!`
      : `The bus has ${round.a} children. ${round.b} get off here. Tap ${round.b} children to help them off the bus!`;
  }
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
export function tensExplanation(n: number, lang: 'ms' | 'en' = 'ms'): string {
  const tens = Math.floor(n / 10), ones = n % 10;
  if (lang === 'en') {
    if (!tens) return `${ones} ${ones === 1 ? 'child' : 'children'}, not yet a full row of ten`;
    if (!ones) return `exactly ${tens} full ${tens === 1 ? 'row' : 'rows'}`;
    return `${tens} full ${tens === 1 ? 'row' : 'rows'} (${tens * 10}) and ${ones} more`;
  }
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
/** Records one finished game at a place: best stars for the level, answers per learning standard, a sticker. */
export function recordTrip(place: PlaceId, level: BusLevel, stars: number, answers: { code: string; correct: boolean }[], target?: StorageLike): MatematikProgress {
  const p = readMatematikProgress(target);
  const best = p.stars[place] ?? {};
  best[level] = Math.max(best[level] ?? 0, stars);
  p.stars[place] = best;
  for (const a of answers) { if (!allCodes.has(a.code)) continue; const t = p.standards[a.code] ?? { correct: 0, tries: 0 }; t.tries++; if (a.correct) t.correct++; p.standards[a.code] = t; }
  if (!p.stickers.includes(place)) p.stickers.push(place);
  p.trips++;
  try { area(target)?.setItem(MATEMATIK_STORAGE_KEY, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(MATEMATIK_EVENT)); } catch { /* progress is a convenience */ }
  return p;
}
export const recordBusTrip = (level: BusLevel, stars: number, answers: { code: string; correct: boolean }[], target?: StorageLike) => recordTrip('bas', level, stars, answers, target);
/** Which standard a bus answer practises, by level and operation. */
export function busStandard(level: BusLevel, op: '+' | '-'): string {
  const add = level === 1 ? '2.1.1' : level === 2 ? '2.1.2' : '2.1.3';
  const sub = level === 1 ? '2.2.1' : level === 2 ? '2.2.2' : '2.2.3';
  return op === '+' ? add : sub;
}
