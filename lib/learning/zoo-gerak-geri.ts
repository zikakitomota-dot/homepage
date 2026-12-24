// Zoo Gerak-Geri: the Pendidikan Jasmani Tahun 1 world. One corner of a sleepy zoo per part of the KP2027 Dokumen
// Kurikulum. Bangun, Zoo! (1.4, with movement ideas from 1.1) is in bangun-zoo.ts; the other six are in zoo-days.ts.
// Routes, SP codes and progress live here. The page never sees the child: it only knows which buttons were pressed.
import { bi, type Bi } from './lang';
import { malaysiaCurriculumPath } from './curriculum';

export const zooPath = malaysiaCurriculumPath + '/primary/tahun-1/pendidikan-jasmani';
export const bangunZooPath = zooPath + '/bangun-zoo';

export const dokumenJasmani = { title: 'Dokumen Kurikulum Pendidikan Jasmani Tahun 1', publisher: 'Kementerian Pendidikan Malaysia', edition: 'Kurikulum Persekolahan 2027' };

export type CornerDayId = 'ular' | 'monyet' | 'cicak' | 'anjing-laut' | 'harimau' | 'kambing';
export const cornerDayIds: readonly CornerDayId[] = ['ular', 'monyet', 'cicak', 'anjing-laut', 'harimau', 'kambing'];
export type CornerId = CornerDayId | 'bangun';
export type Corner = { id: CornerId; name: string; nameEn: string; area: string; idea: Bi; route: string };
/** Seven corners, in the order of the document. */
export const corners: readonly Corner[] = [
  { id: 'ular', name: 'Denai Ular', nameEn: 'Snake Trail', area: '1.1 Konsep Pergerakan', idea: bi('Arah dan laluan', 'Directions and pathways'), route: zooPath + '/denai-ular' },
  { id: 'monyet', name: 'Titi Monyet', nameEn: 'Monkey Bridge', area: '1.2 Kemahiran Lokomotor dan Bukan Lokomotor', idea: bi('Berjalan, berlari, meregang', 'Walking, running, stretching'), route: zooPath + '/titi-monyet' },
  { id: 'cicak', name: 'Pentas Cicak', nameEn: 'Gecko Stage', area: '1.3 Pergerakan Berirama', idea: bi('Bergerak ikut rentak', 'Moving to a beat'), route: zooPath + '/pentas-cicak' },
  { id: 'bangun', name: 'Bangun, Zoo!', nameEn: 'Wake Up, Zoo!', area: '1.4 Gimnastik Asas', idea: bi('Teka dan tiru gaya haiwan', 'Guess and copy the animals'), route: bangunZooPath },
  { id: 'anjing-laut', name: 'Kolam Anjing Laut', nameEn: 'Seal Pool', area: '2.1 Kemahiran Manipulasi', idea: bi('Baling, tangkap, tendang bola', 'Throwing, catching, kicking'), route: zooPath + '/kolam-anjing-laut' },
  { id: 'harimau', name: 'Sarang Datuk Harimau', nameEn: 'Old Tiger’s Den', area: '3.0 Rekreasi dan Pendidikan Luar', idea: bi('Permainan tradisional', 'Traditional games'), route: zooPath + '/sarang-datuk-harimau' },
  { id: 'kambing', name: 'Bukit Kambing', nameEn: 'Goat Hill', area: '4.0 Kecergasan Fizikal', idea: bi('Panaskan dan sejukkan badan', 'Warming up and cooling down'), route: zooPath + '/bukit-kambing' },
];
export const zooRoutes: readonly string[] = [zooPath, ...corners.map((c) => c.route)];

export type AnimalId = 'bangau' | 'beruang' | 'zirafah' | 'katak' | 'gajah' | 'rama-rama' | 'kura-kura' | 'ketam';
export const animalIds: readonly AnimalId[] = ['bangau', 'beruang', 'zirafah', 'katak', 'gajah', 'rama-rama', 'kura-kura', 'ketam'];

/** The two things the page can check. The movements themselves (P codes) are the child's, and are never checked. */
export type SegmentId = 'teka' | 'idea';
export type Segment = { id: SegmentId; name: Bi; standards: string[] };
export const bangunSegments: readonly Segment[] = [
  { id: 'teka', name: bi('Teka haiwan', 'Guess the animal'), standards: ['K1.4.2'] },
  { id: 'idea', name: bi('Teka-teki gerak', 'Movement riddles'), standards: ['K1.1.7', 'K1.1.9', 'K1.1.10', 'K1.4.1'] },
];
/** Tried by moving, away from the screen. */
export const movedStandards: readonly string[] = ['P1.1.3', 'P1.1.5', 'P1.1.6', 'P1.3.1', 'P1.4.1', 'P1.4.2', 'A1.1.3'];

// ---- Progress, kept in this browser only.
export const ZOO_STORAGE_KEY = 'zalea-zoo-gerak-geri-v1';
export const ZOO_EVENT = 'zalea-zoo-gerak-geri-changed';
export type Tally = { correct: number; tries: number };
export type ZooProgress = { version: 1; mornings: number; bestStars: number; awake: AnimalId[]; last: AnimalId[]; bangun: Record<SegmentId, Tally>; days: Record<CornerDayId, CornerProgress> };
/** One of the other corners: `last` holds the toys of the last visit, so the next one brings others. */
export type CornerProgress = Tally & { visits: number; bestStars: number; last: string[] };
type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
export const emptyTally = (): Record<SegmentId, Tally> => ({ teka: { correct: 0, tries: 0 }, idea: { correct: 0, tries: 0 } });
export const emptyZooProgress = (): ZooProgress => ({ version: 1, mornings: 0, bestStars: 0, awake: [], last: [], bangun: emptyTally(), days: Object.fromEntries(cornerDayIds.map((id) => [id, { visits: 0, bestStars: 0, last: [], correct: 0, tries: 0 }])) as unknown as Record<CornerDayId, CornerProgress> });
const count = (n: unknown, max = 100000) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max ? n : 0);
const animalList = (v: unknown): AnimalId[] => (Array.isArray(v) ? animalIds.filter((id) => v.includes(id)) : []);

export function parseZooProgress(text: string): ZooProgress {
  const raw = JSON.parse(text);
  const p = emptyZooProgress();
  if (raw?.version !== 1) return p;
  p.mornings = count(raw.mornings);
  p.bestStars = count(raw.bestStars, 3);
  p.awake = animalList(raw.awake);
  p.last = animalList(raw.last);
  for (const s of bangunSegments) {
    const tries = count(raw.bangun?.[s.id]?.tries), correct = count(raw.bangun?.[s.id]?.correct);
    if (correct <= tries) p.bangun[s.id] = { correct, tries };
  }
  for (const id of cornerDayIds) {
    const d = raw.days?.[id], tries = count(d?.tries), correct = count(d?.correct);
    p.days[id] = { visits: count(d?.visits), bestStars: count(d?.bestStars, 3), last: Array.isArray(d?.last) ? d.last.filter((x: unknown): x is string => typeof x === 'string' && /^[a-z]{1,20}$/.test(x)).slice(0, 8) : [], ...(correct <= tries ? { correct, tries } : { correct: 0, tries: 0 }) };
  }
  return p;
}
function area(target?: StorageLike): StorageLike | null {
  if (target) return target;
  try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}
export function readZooProgress(target?: StorageLike): ZooProgress {
  try { const text = area(target)?.getItem(ZOO_STORAGE_KEY); return text ? parseZooProgress(text) : emptyZooProgress(); } catch { return emptyZooProgress(); }
}
export function recordMorning(result: { stars: number; animals: readonly AnimalId[]; segments: Record<SegmentId, Tally> }, target?: StorageLike): ZooProgress {
  const p = readZooProgress(target);
  p.mornings += 1;
  p.bestStars = Math.max(p.bestStars, Math.min(3, result.stars));
  p.awake = animalIds.filter((id) => p.awake.includes(id) || result.animals.includes(id));
  p.last = animalIds.filter((id) => result.animals.includes(id));
  for (const s of bangunSegments) p.bangun[s.id] = { correct: p.bangun[s.id].correct + result.segments[s.id].correct, tries: p.bangun[s.id].tries + result.segments[s.id].tries };
  return save(p, target);
}
function save(p: ZooProgress, target?: StorageLike): ZooProgress {
  try { area(target)?.setItem(ZOO_STORAGE_KEY, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(ZOO_EVENT)); } catch { /* storage blocked: the zoo still wakes up */ }
  return p;
}
export function recordVisit(id: CornerDayId, result: { stars: number; toys: readonly string[]; tally: Tally }, target?: StorageLike): ZooProgress {
  const p = readZooProgress(target), d = p.days[id];
  p.days[id] = { visits: d.visits + 1, bestStars: Math.max(d.bestStars, Math.min(3, result.stars)), last: [...result.toys], correct: d.correct + result.tally.correct, tries: d.tries + result.tally.tries };
  return save(p, target);
}
/** The whole zoo, for the subject's stamp on the Laluan Tahun 1 ticket. */
export const zooTotals = (p: ZooProgress): { visits: number; stars: number } => ({ visits: p.mornings + cornerDayIds.reduce((n, id) => n + p.days[id].visits, 0), stars: Math.max(p.bestStars, ...cornerDayIds.map((id) => p.days[id].bestStars)) });
