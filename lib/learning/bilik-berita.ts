// Bilik Berita (Radio Kata room 3): Bahasa Melayu Tahun 1 (SK), 3.0 Kemahiran Membaca.
// The child is the newsreader: three short segments, then a star rating. Every word, sentence and news item
// here is Zalea Studio's own; only SP codes and short area titles come from the Dokumen Kurikulum.

export const beritaPath = '/learning/malaysia/curriculum/primary/tahun-1/bahasa-melayu/bilik-berita';
export const beritaRoutes = [beritaPath] as const;

export type Rand = () => number;
export type SegmentId = 'abjad' | 'suku-kata' | 'berita';

export const segments: readonly { id: SegmentId; name: string; nameEn: string; standards: string[] }[] = [
  { id: 'abjad', name: 'Huruf Hari Ini', nameEn: 'Today’s Letters', standards: ['SP 3.1.1'] },
  { id: 'suku-kata', name: 'Gabung Suku Kata', nameEn: 'Join the Syllables', standards: ['SP 3.1.2'] },
  { id: 'berita', name: 'Baca Berita', nameEn: 'Read the News', standards: ['SP 3.1.3', 'SP 3.2.1', 'SP 3.2.2', 'SP 3.2.3'] },
];
export const beritaStandards = segments.flatMap((s) => s.standards);

// 1. Letters: match a small letter with its capital (or the other way), using look-alike letters as the other choices.
export type LetterPair = { letter: string; lookalikes: string[] };
export const letterPairs: readonly LetterPair[] = [
  { letter: 'b', lookalikes: ['d', 'p'] }, { letter: 'd', lookalikes: ['b', 'q'] }, { letter: 'p', lookalikes: ['q', 'b'] },
  { letter: 'm', lookalikes: ['n', 'w'] }, { letter: 'n', lookalikes: ['m', 'h'] }, { letter: 'g', lookalikes: ['q', 'j'] },
  { letter: 'a', lookalikes: ['e', 'o'] }, { letter: 'e', lookalikes: ['a', 'c'] }, { letter: 'i', lookalikes: ['l', 'j'] },
  { letter: 'u', lookalikes: ['v', 'n'] }, { letter: 'r', lookalikes: ['n', 'h'] }, { letter: 't', lookalikes: ['f', 'l'] },
  { letter: 's', lookalikes: ['z', 'c'] }, { letter: 'k', lookalikes: ['h', 'x'] },
];
export type LetterQuestion = { kind: 'letter'; show: string; answer: string; choices: string[]; toCapital: boolean };

// 2. Syllables: tap the syllables in order to build the word for the picture (ba + ju = baju).
export type WordId = 'bola' | 'buku' | 'baju' | 'topi' | 'roti' | 'meja' | 'susu' | 'labu' | 'ikan' | 'bulan' | 'rumah' | 'payung';
export const words: readonly { id: WordId; syllables: string[]; en: string }[] = [
  { id: 'bola', syllables: ['bo', 'la'], en: 'ball' }, { id: 'buku', syllables: ['bu', 'ku'], en: 'book' },
  { id: 'baju', syllables: ['ba', 'ju'], en: 'shirt' }, { id: 'topi', syllables: ['to', 'pi'], en: 'hat' },
  { id: 'roti', syllables: ['ro', 'ti'], en: 'bread' }, { id: 'meja', syllables: ['me', 'ja'], en: 'table' },
  { id: 'susu', syllables: ['su', 'su'], en: 'milk' }, { id: 'labu', syllables: ['la', 'bu'], en: 'pumpkin' },
  { id: 'ikan', syllables: ['i', 'kan'], en: 'fish' }, { id: 'bulan', syllables: ['bu', 'lan'], en: 'moon' },
  { id: 'rumah', syllables: ['ru', 'mah'], en: 'house' }, { id: 'payung', syllables: ['pa', 'yung'], en: 'umbrella' },
];
const SPARE_SYLLABLES = ['ka', 'mi', 'sa', 'tu', 'ga', 'ni', 'lo', 'pe'];
export type WordQuestion = { kind: 'word'; word: WordId; syllables: string[]; tiles: string[] };

// 3. News: read a short item out loud, answer one question about it, then choose a polite reply.
export type NewsItem = { id: string; headline: string; sentences: string[]; question: string; answer: string; wrong: string[]; reply: { situation: string; answer: string; wrong: string[] } };
export const newsItems: readonly NewsItem[] = [
  { id: 'bas', headline: 'Ke sekolah dengan bas', sentences: ['Hari ini hari Isnin.', 'Ali pergi ke sekolah dengan bas.', 'Dia memakai topi biru.'],
    question: 'Ali pergi ke sekolah dengan apa?', answer: 'bas', wrong: ['basikal', 'kereta'],
    reply: { situation: 'Pemandu bas menolong Ali turun.', answer: 'Terima kasih, pak cik.', wrong: ['Selamat malam.', 'Saya lapar.'] } },
  { id: 'kucing', headline: 'Kucing Mira hilang', sentences: ['Kucing Mira hilang.', 'Mira mencari di bawah meja.', 'Kucing itu tidur di atas kerusi.'],
    question: 'Di mana kucing itu tidur?', answer: 'di atas kerusi', wrong: ['di bawah meja', 'di dalam kotak'],
    reply: { situation: 'Kakak menolong Mira mencari kucing.', answer: 'Terima kasih, kakak.', wrong: ['Saya mahu tidur.', 'Itu bola saya.'] } },
  { id: 'hujan', headline: 'Hujan lebat', sentences: ['Hari ini hujan lebat.', 'Adik memakai baju hujan.', 'Adik membawa payung kuning.'],
    question: 'Apa yang adik bawa?', answer: 'payung kuning', wrong: ['bola kuning', 'buku kuning'],
    reply: { situation: 'Ibu berkata, “Hati-hati, jalan licin.”', answer: 'Baik, ibu.', wrong: ['Saya suka roti.', 'Selamat pagi, cikgu.'] } },
  { id: 'pasar', headline: 'Pasar pagi', sentences: ['Pasar pagi dibuka awal.', 'Ibu membeli ikan dan sayur.', 'Ayah membawa bakul.'],
    question: 'Apa yang ibu beli?', answer: 'ikan dan sayur', wrong: ['roti dan susu', 'baju dan topi'],
    reply: { situation: 'Penjual memberikan baki wang kepada ibu.', answer: 'Terima kasih.', wrong: ['Saya mahu main.', 'Saya suka hujan.'] } },
  { id: 'pokok', headline: 'Taman sekolah', sentences: ['Murid Tahun 1 menanam pokok bunga.', 'Mereka menyiram pokok setiap pagi.', 'Taman sekolah menjadi cantik.'],
    question: 'Apa yang murid tanam?', answer: 'pokok bunga', wrong: ['pokok kelapa', 'pokok pisang'],
    reply: { situation: 'Cikgu memuji taman yang cantik itu.', answer: 'Terima kasih, cikgu.', wrong: ['Saya mahu balik.', 'Mana bola saya?'] } },
  { id: 'jalan', headline: 'Melintas jalan', sentences: ['Amin mahu melintas jalan.', 'Dia berhenti di tepi jalan.', 'Dia melihat ke kanan dan ke kiri.'],
    question: 'Apa yang Amin buat dahulu?', answer: 'berhenti di tepi jalan', wrong: ['berlari ke seberang', 'bermain bola'],
    reply: { situation: 'Abang polis membantu Amin melintas.', answer: 'Terima kasih, encik.', wrong: ['Saya mahu tidur.', 'Itu kucing saya.'] } },
];
export type ChoiceQuestion = { kind: 'news' | 'reply'; news: string; prompt: string; answer: string; choices: string[] };
export type BeritaSession = { letters: LetterQuestion[]; words: WordQuestion[]; news: NewsItem; newsQuestions: ChoiceQuestion[] };

export const LETTERS_PER_SESSION = 4;
export const WORDS_PER_SESSION = 4;

function shuffle<T>(items: readonly T[], rand: Rand): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

export function createBeritaSession(rand: Rand = Math.random, lastNews?: string): BeritaSession {
  const letters = shuffle(letterPairs, rand).slice(0, LETTERS_PER_SESSION).map((pair, i): LetterQuestion => {
    const toCapital = i % 2 === 0;
    const show = toCapital ? pair.letter : pair.letter.toUpperCase();
    const answer = toCapital ? pair.letter.toUpperCase() : pair.letter;
    const choices = shuffle([pair.letter, ...pair.lookalikes], rand).map((l) => (toCapital ? l.toUpperCase() : l));
    return { kind: 'letter', show, answer, choices, toCapital };
  });
  const pickedWords = shuffle(words, rand).slice(0, WORDS_PER_SESSION).map((w): WordQuestion => {
    const spare = shuffle(SPARE_SYLLABLES.filter((s) => !w.syllables.includes(s)), rand)[0];
    return { kind: 'word', word: w.id, syllables: [...w.syllables], tiles: shuffle([...w.syllables, spare], rand) };
  });
  const pool = newsItems.filter((n) => n.id !== lastNews);
  const news = pool[Math.floor(rand() * pool.length)];
  const newsQuestions: ChoiceQuestion[] = [
    { kind: 'news', news: news.id, prompt: news.question, answer: news.answer, choices: shuffle([news.answer, ...news.wrong], rand) },
    { kind: 'reply', news: news.id, prompt: news.reply.situation, answer: news.reply.answer, choices: shuffle([news.reply.answer, ...news.reply.wrong], rand) },
  ];
  return { letters, words: pickedWords, news, newsQuestions };
}

/** Tapping a tile: returns the next built word, or null if this tile is not the next syllable. */
export function tapSyllable(question: WordQuestion, built: string[], tile: string): string[] | null {
  return question.syllables[built.length] === tile ? [...built, tile] : null;
}

export const starsFor = (mistakes: number): 1 | 2 | 3 => (mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1);

// ---- Progress: kept in this browser only, separate from the other curriculum activities.
export const BERITA_STORAGE_KEY = 'zalea-bilik-berita-v1';
export const BERITA_EVENT = 'zalea-bilik-berita-changed';
export type Tally = { correct: number; tries: number };
export type BeritaProgress = { version: 1; sessions: number; bestStars: number; lastNews: string | null; segments: Record<SegmentId, Tally>; readAloud: number; adultHeard: number };
type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
export const emptyBeritaProgress = (): BeritaProgress => ({ version: 1, sessions: 0, bestStars: 0, lastNews: null, segments: { abjad: { correct: 0, tries: 0 }, 'suku-kata': { correct: 0, tries: 0 }, berita: { correct: 0, tries: 0 } }, readAloud: 0, adultHeard: 0 });
const count = (n: unknown, max = 100000) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max ? n : 0);

export function parseBeritaProgress(text: string): BeritaProgress {
  const raw = JSON.parse(text);
  const p = emptyBeritaProgress();
  if (raw?.version !== 1) return p;
  p.sessions = count(raw.sessions);
  p.bestStars = count(raw.bestStars, 3);
  p.lastNews = newsItems.some((n) => n.id === raw.lastNews) ? raw.lastNews : null;
  for (const s of segments) {
    const t = raw.segments?.[s.id];
    const tries = count(t?.tries), correct = count(t?.correct);
    p.segments[s.id] = correct <= tries ? { correct, tries } : { correct: 0, tries: 0 };
  }
  p.readAloud = count(raw.readAloud);
  p.adultHeard = Math.min(count(raw.adultHeard), p.readAloud);
  return p;
}
function area(target?: StorageLike): StorageLike | null {
  if (target) return target;
  try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}
export function readBeritaProgress(target?: StorageLike): BeritaProgress {
  try { const text = area(target)?.getItem(BERITA_STORAGE_KEY); return text ? parseBeritaProgress(text) : emptyBeritaProgress(); } catch { return emptyBeritaProgress(); }
}
export type BeritaResult = { stars: number; news: string; segments: Record<SegmentId, Tally>; readAloud: boolean; adultHeard: boolean };
export function recordBeritaSession(result: BeritaResult, target?: StorageLike): BeritaProgress {
  const p = readBeritaProgress(target);
  p.sessions += 1;
  p.bestStars = Math.max(p.bestStars, Math.min(3, result.stars));
  p.lastNews = result.news;
  for (const s of segments) { p.segments[s.id].correct += result.segments[s.id].correct; p.segments[s.id].tries += result.segments[s.id].tries; }
  if (result.readAloud) p.readAloud += 1;
  if (result.readAloud && result.adultHeard) p.adultHeard += 1;
  try { area(target)?.setItem(BERITA_STORAGE_KEY, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(BERITA_EVENT)); } catch { /* storage full or blocked: the game still works */ }
  return p;
}
