// Studio Poster (Radio Kata room 4): Bahasa Melayu Tahun 1 (SK), 4.0 Kemahiran Menulis.
// The child makes a poster for the radio station: trace a pattern, form letters stroke by stroke, then build
// the poster's sentence. The printed poster has dotted lines for copying the sentence by hand.
// Every pattern, letter path and sentence here is Zalea Studio's own; only SP codes come from the Dokumen Kurikulum.
import type { WordId } from './bilik-berita';

export const posterPath = '/learning/malaysia/curriculum/primary/tahun-1/bahasa-melayu/studio-poster';
export const posterRoutes = [posterPath] as const;

export type Rand = () => number;
export type PosterSegmentId = 'corak' | 'huruf' | 'ayat';
export const posterSegments: readonly { id: PosterSegmentId; name: string; nameEn: string; standards: string[] }[] = [
  { id: 'corak', name: 'Lakar Corak', nameEn: 'Draw a Pattern', standards: ['SP 4.1.1'] },
  { id: 'huruf', name: 'Tekap Huruf', nameEn: 'Trace the Letters', standards: ['SP 4.1.2'] },
  { id: 'ayat', name: 'Bina Ayat', nameEn: 'Build a Sentence', standards: ['SP 4.2.1', 'SP 4.2.2'] },
];
/** Copying by hand happens on the printed poster. */
export const copyStandard = 'SP 4.1.3';
export const posterStandards = [...posterSegments.flatMap((s) => s.standards), copyStandard];

// All shapes live in a 100 x 100 box. Lowercase letters sit on a baseline at y = 84 with the x-height at y = 38;
// tall strokes start at y = 12. Each stroke is drawn in order, from its start, in the direction a teacher would show.
export type Shape = { id: string; name: string; strokes: string[] };
export const patterns: readonly Shape[] = [
  { id: 'zigzag', name: 'Gunung', strokes: ['M8 68 L24 36 L40 68 L56 36 L72 68 L88 36'] },
  { id: 'ombak', name: 'Ombak', strokes: ['M8 56 Q20 32 32 56 T56 56 T80 56 T92 50'] },
  { id: 'bukit', name: 'Bukit', strokes: ['M8 70 A12 12 0 0 1 32 70 A12 12 0 0 1 56 70 A12 12 0 0 1 80 70'] },
  { id: 'tangga', name: 'Tangga', strokes: ['M8 80 H26 V62 H44 V44 H62 V26 H80'] },
  { id: 'gelung', name: 'Gelung', strokes: ['M8 66 C20 66 26 40 16 40 C6 40 14 66 34 66 C46 66 52 40 42 40 C32 40 40 66 60 66 C72 66 78 40 68 40 C58 40 66 66 88 66'] },
];
export const letters: readonly Shape[] = [
  { id: 'c', name: 'c', strokes: ['M70 46 A23 23 0 1 0 70 76'] },
  { id: 'o', name: 'o', strokes: ['M50 37 A23 23 0 0 0 50 83 A23 23 0 0 0 50 37'] },
  { id: 'a', name: 'a', strokes: ['M72 46 A22 22 0 1 0 72 76', 'M72 38 V84'] },
  { id: 'd', name: 'd', strokes: ['M70 46 A22 22 0 1 0 70 76', 'M70 12 V84'] },
  { id: 'l', name: 'l', strokes: ['M50 12 V84'] },
  { id: 'i', name: 'i', strokes: ['M50 40 V84', 'M50 20 V25'] },
  { id: 't', name: 't', strokes: ['M46 16 V74 Q46 84 58 84 H66', 'M32 38 H64'] },
  { id: 'u', name: 'u', strokes: ['M32 38 V64 A18 18 0 0 0 68 64 V38', 'M68 38 V84'] },
  { id: 'n', name: 'n', strokes: ['M32 38 V84', 'M32 58 A18 18 0 0 1 68 58 V84'] },
  { id: 'm', name: 'm', strokes: ['M22 38 V84', 'M22 54 A13 13 0 0 1 48 54 V84', 'M48 54 A13 13 0 0 1 74 54 V84'] },
  { id: 'e', name: 'e', strokes: ['M30 61 H72 A21 21 0 1 0 66 77'] },
  { id: 'b', name: 'b', strokes: ['M32 12 V84', 'M32 64 A19 19 0 0 1 70 64 A19 19 0 0 1 32 64'] },
];

// The poster sentence: tap the words in order. The first word carries its capital and the last its full stop.
export type PosterSentence = { id: string; words: string[]; picture: WordId; en: string };
export const sentences: readonly PosterSentence[] = [
  { id: 'buku', words: ['Saya', 'suka', 'membaca', 'buku.'], picture: 'buku', en: 'I like reading books.' },
  { id: 'bola', words: ['Jom', 'main', 'bola', 'di', 'padang.'], picture: 'bola', en: 'Let’s play ball on the field.' },
  { id: 'payung', words: ['Bawa', 'payung', 'jika', 'hujan.'], picture: 'payung', en: 'Bring an umbrella if it rains.' },
  { id: 'susu', words: ['Minum', 'susu', 'setiap', 'pagi.'], picture: 'susu', en: 'Drink milk every morning.' },
  { id: 'rumah', words: ['Rumah', 'saya', 'bersih', 'dan', 'cantik.'], picture: 'rumah', en: 'My house is clean and pretty.' },
  { id: 'topi', words: ['Adik', 'memakai', 'topi', 'merah.'], picture: 'topi', en: 'My little sibling is wearing a red hat.' },
  { id: 'ikan', words: ['Kucing', 'itu', 'makan', 'ikan.'], picture: 'ikan', en: 'That cat is eating fish.' },
  { id: 'roti', words: ['Ibu', 'membeli', 'roti', 'di', 'kedai.'], picture: 'roti', en: 'Mother is buying bread at the shop.' },
];

export type PosterSession = { pattern: Shape; letters: Shape[]; sentence: PosterSentence; tiles: number[] };
export const LETTERS_PER_POSTER = 3;

function shuffle<T>(items: readonly T[], rand: Rand): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
export function createPosterSession(rand: Rand = Math.random, lastSentence?: string): PosterSession {
  const pattern = patterns[Math.floor(rand() * patterns.length)];
  const picked = shuffle(letters, rand).slice(0, LETTERS_PER_POSTER);
  const pool = sentences.filter((s) => s.id !== lastSentence);
  const sentence = pool[Math.floor(rand() * pool.length)];
  let tiles = shuffle(sentence.words.map((_, i) => i), rand);
  if (tiles.every((t, i) => t === i)) tiles = [...tiles.slice(1), tiles[0]]; // never hand over the answer already in order
  return { pattern, letters: picked, sentence, tiles };
}
/** Tapping word tile `wordIndex` when `placed` words are already in place. */
export const isNextWord = (placed: number, wordIndex: number) => wordIndex === placed;

// ---- Tracing. A stroke is sampled into points about 3 units apart (in the browser, from the SVG path).
// The child must start near the beginning and move forward along the stroke: a point only counts when it is
// close to the line and no more than a few samples ahead of the furthest point reached so far.
export type Point = { x: number; y: number };
export const TRACE_RADIUS = 11;
export const TRACE_LOOKAHEAD = 6;
export const TRACE_DONE = 0.92;
const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** Returns the new furthest sample index reached (-1 = not started). */
export function advanceTrace(samples: readonly Point[], furthest: number, p: Point, radius = TRACE_RADIUS, lookahead = TRACE_LOOKAHEAD): number {
  let best = furthest;
  const end = Math.min(samples.length - 1, furthest + lookahead);
  for (let i = furthest + 1; i <= end; i++) if (dist(samples[i], p) <= radius) best = i;
  return best;
}
/** Feed a pointer move from `from` to `to`, filling in the gap so fast fingers do not skip ahead. */
export function traceSegment(samples: readonly Point[], furthest: number, from: Point, to: Point, radius = TRACE_RADIUS): number {
  const steps = Math.max(1, Math.ceil(dist(from, to) / 2));
  let f = furthest;
  for (let k = 1; k <= steps; k++) f = advanceTrace(samples, f, { x: from.x + ((to.x - from.x) * k) / steps, y: from.y + ((to.y - from.y) * k) / steps }, radius);
  return f;
}
export const traceDone = (samples: readonly Point[], furthest: number) => samples.length > 0 && furthest >= Math.ceil((samples.length - 1) * TRACE_DONE);
/** Share of ink points that are well away from the line: a high share means scribbling, not tracing. */
export function offPathShare(samples: readonly Point[], ink: readonly Point[], radius = TRACE_RADIUS): number {
  if (!ink.length) return 0;
  const off = ink.filter((p) => !samples.some((s) => dist(s, p) <= radius * 1.8)).length;
  return off / ink.length;
}

export const posterStars = (mistakes: number): 1 | 2 | 3 => (mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1);

// ---- Progress: kept in this browser only.
export const POSTER_STORAGE_KEY = 'zalea-studio-poster-v1';
export const POSTER_EVENT = 'zalea-studio-poster-changed';
export type PosterProgress = { version: 1; posters: number; bestStars: number; lastSentence: string | null; patterns: number; letters: Record<string, number>; sentences: { correct: number; tries: number } };
type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
export const emptyPosterProgress = (): PosterProgress => ({ version: 1, posters: 0, bestStars: 0, lastSentence: null, patterns: 0, letters: {}, sentences: { correct: 0, tries: 0 } });
const count = (n: unknown, max = 100000) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max ? n : 0);

export function parsePosterProgress(text: string): PosterProgress {
  const raw = JSON.parse(text);
  const p = emptyPosterProgress();
  if (raw?.version !== 1) return p;
  p.posters = count(raw.posters);
  p.bestStars = count(raw.bestStars, 3);
  p.lastSentence = sentences.some((s) => s.id === raw.lastSentence) ? raw.lastSentence : null;
  p.patterns = count(raw.patterns);
  for (const l of letters) { const n = count(raw.letters?.[l.id]); if (n) p.letters[l.id] = n; }
  const tries = count(raw.sentences?.tries), correct = count(raw.sentences?.correct);
  if (correct <= tries) p.sentences = { correct, tries };
  return p;
}
function area(target?: StorageLike): StorageLike | null {
  if (target) return target;
  try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}
export function readPosterProgress(target?: StorageLike): PosterProgress {
  try { const text = area(target)?.getItem(POSTER_STORAGE_KEY); return text ? parsePosterProgress(text) : emptyPosterProgress(); } catch { return emptyPosterProgress(); }
}
export type PosterResult = { stars: number; sentence: string; letters: string[]; sentenceFirstTry: boolean };
export function recordPoster(result: PosterResult, target?: StorageLike): PosterProgress {
  const p = readPosterProgress(target);
  p.posters += 1;
  p.bestStars = Math.max(p.bestStars, Math.min(3, result.stars));
  p.lastSentence = result.sentence;
  p.patterns += 1;
  for (const id of result.letters) if (letters.some((l) => l.id === id)) p.letters[id] = (p.letters[id] ?? 0) + 1;
  p.sentences = { correct: p.sentences.correct + (result.sentenceFirstTry ? 1 : 0), tries: p.sentences.tries + 1 };
  try { area(target)?.setItem(POSTER_STORAGE_KEY, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(POSTER_EVENT)); } catch { /* storage blocked: the game still works */ }
  return p;
}
