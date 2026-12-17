// Pentas Konsert (Radio Kata room 5): Bahasa Melayu Tahun 1 (SK), Aspek Seni Bahasa.
// The DK lists three parts: Lagu (children's songs), Cerita (children's stories) and Lakonan (acting), each with
// good values, taught through existing SPs (songs: 1.1.2, 3.1.1, 3.1.2; stories: 2.3.2, 3.2.2, 3.2.3; acting:
// 2.3.3, 3.2.3). Every tune, lyric, story and picture here is Zalea Studio's own work.

export const konsertPath = '/learning/malaysia/curriculum/primary/tahun-1/bahasa-melayu/pentas-konsert';
export const konsertRoutes = [konsertPath] as const;

export type Rand = () => number;
export type ActId = 'lagu' | 'cerita' | 'lakonan';
export const acts: readonly { id: ActId; name: string; nameEn: string; standards: string[] }[] = [
  { id: 'lagu', name: 'Lagu', nameEn: 'Song', standards: ['SP 1.1.2', 'SP 3.1.1', 'SP 3.1.2'] },
  { id: 'cerita', name: 'Cerita', nameEn: 'Story', standards: ['SP 2.3.2', 'SP 3.2.2', 'SP 3.2.3'] },
  { id: 'lakonan', name: 'Lakonan', nameEn: 'Acting', standards: ['SP 2.3.3', 'SP 3.2.3'] },
];
export const konsertStandards = acts.flatMap((a) => a.standards).filter((c, i, all) => all.indexOf(c) === i).sort();

export type Choice = { prompt: string; answer: string; wrong: string[] };

// ---- Songs. Each line is a list of syllables; each syllable has one note (MIDI number) and a length in beats.
// The tunes are original, built on a simple five-note scale so they are easy to sing.
export type SongLine = { syllables: string[]; notes: number[]; beats: number[] };
export type Song = { id: string; title: string; value: string; valueEn: string; bpm: number; lines: SongLine[]; questions: Choice[] };
const line = (text: string, notes: number[], beats?: number[]): SongLine => {
  const syllables = text.split(' ');
  return { syllables, notes, beats: beats ?? syllables.map((_, i) => (i === syllables.length - 1 ? 2 : 1)) };
};
export const songs: readonly Song[] = [
  { id: 'suku-kata', title: 'Suku Kata Menari', value: 'Seronok belajar bersama-sama', valueEn: 'Learning together is fun', bpm: 104,
    lines: [
      line('Ba, bi, bu, ba~ ju bi~ ru,', [60, 62, 64, 64, 67, 64, 62]),
      line('Ma, mi, mu, ma~ ri ma~ ju,', [62, 64, 67, 67, 69, 67, 64]),
      line('Sa, si, su, sa~ ya ta~ hu,', [64, 67, 69, 72, 69, 67, 64]),
      line('La, li, lu, la~ gu ba~ ru!', [67, 64, 62, 62, 64, 62, 60]),
    ],
    questions: [
      { prompt: 'Ba, bi, bu, ___ biru,', answer: 'baju', wrong: ['buku', 'batu'] },
      { prompt: 'Sa, si, su, saya ___,', answer: 'tahu', wrong: ['tali', 'tari'] },
      { prompt: 'La, li, lu, lagu ___!', answer: 'baru', wrong: ['batu', 'bola'] },
    ] },
  { id: 'jom-kemas', title: 'Jom Kemas', value: 'Menjaga kebersihan', valueEn: 'Keeping things clean and tidy', bpm: 100,
    lines: [
      line('I~ ni bu~ ku, i~ tu bo~ la,', [64, 64, 62, 60, 64, 64, 67, 67]),
      line('Jom ke~ mas sa~ ma- sa~ ma,', [69, 69, 67, 64, 62, 64, 60]),
      line('Sim~ pan ba~ ju, sim~ pan to~ pi,', [64, 64, 62, 60, 64, 64, 67, 69]),
      line('Bi~ lik ber~ sih, can~ tik se~ ka~ li!', [72, 69, 67, 64, 62, 64, 62, 60, 60]),
    ],
    questions: [
      { prompt: 'Ini buku, itu ___,', answer: 'bola', wrong: ['bunga', 'bumi'] },
      { prompt: 'Jom ___ sama-sama,', answer: 'kemas', wrong: ['kemah', 'kelas'] },
      { prompt: 'Bilik ___, cantik sekali!', answer: 'bersih', wrong: ['bersin', 'besar'] },
    ] },
];
// In song lines, "~" ends a syllable inside a word (ba~ ju = baju) and "-" is a real hyphen (sa~ ma- sa~ ma = sama-sama).
/** The words of a song line, as they are written. */
export const lineText = (l: SongLine) => l.syllables.join(' ').replace(/~ /g, '').replace(/- /g, '-');
/** A syllable as it is shown on its own while singing. */
export const syllableText = (syllable: string) => syllable.replace('~', '');
export const midiToHz = (n: number) => 440 * 2 ** ((n - 69) / 12);

// ---- Stories: four pictures, read one at a time.
export type Feeling = 'gembira' | 'sedih' | 'terkejut' | 'takut';
export const feelings: readonly { id: Feeling; en: string }[] = [
  { id: 'gembira', en: 'happy' }, { id: 'sedih', en: 'sad' }, { id: 'terkejut', en: 'surprised' }, { id: 'takut', en: 'scared' },
];
export type CharacterId = 'ali' | 'meiling' | 'kavin';
export const characters: Record<CharacterId, { name: string; skin: string; hair: string; shirt: string; long: boolean }> = {
  ali: { name: 'Ali', skin: '#c68a5e', hair: '#2b1d14', shirt: '#2f7fc1', long: false },
  meiling: { name: 'Mei Ling', skin: '#f1c9a5', hair: '#1c1c1c', shirt: '#e2664f', long: true },
  kavin: { name: 'Kavin', skin: '#8d5a3b', hair: '#1a120d', shirt: '#2f8a3b', long: false },
};
export type Prop = 'bola' | 'semak' | 'pokok-layu' | 'pokok' | 'pokok-bunga' | 'penyiram' | 'rumput';
export type Panel = { text: string; bg: string; people: { who: CharacterId; feeling: Feeling }[]; props: Prop[] };
export type ActLine = { who: CharacterId; line: string; feeling: Feeling };
export type Story = { id: string; title: string; value: string; valueEn: string; panels: Panel[]; questions: Choice[]; lines: ActLine[]; reply: Choice };
export const stories: readonly Story[] = [
  { id: 'bola-ali', title: 'Bola Baharu Ali', value: 'Jujur dan suka menolong', valueEn: 'Honesty and helping others',
    panels: [
      { text: 'Ali bermain dengan bola baharunya di padang.', bg: '#dff3d8', people: [{ who: 'ali', feeling: 'gembira' }], props: ['bola'] },
      { text: 'Bola itu hilang di dalam semak. Ali sedih.', bg: '#e6eef3', people: [{ who: 'ali', feeling: 'sedih' }], props: ['semak'] },
      { text: 'Mei Ling menjumpai bola itu. Dia memulangkannya kepada Ali.', bg: '#fff1d6', people: [{ who: 'meiling', feeling: 'gembira' }, { who: 'ali', feeling: 'terkejut' }], props: ['bola'] },
      { text: 'Ali berkata, “Terima kasih, Mei Ling!” Mereka bermain bersama-sama.', bg: '#dff3d8', people: [{ who: 'ali', feeling: 'gembira' }, { who: 'meiling', feeling: 'gembira' }], props: ['bola'] },
    ],
    questions: [
      { prompt: 'Di manakah bola Ali hilang?', answer: 'di dalam semak', wrong: ['di bawah meja', 'di dalam kelas'] },
      { prompt: 'Bagaimanakah perasaan Ali apabila bolanya hilang?', answer: 'sedih', wrong: ['gembira', 'takut'] },
      { prompt: 'Apakah nilai murni dalam cerita ini?', answer: 'jujur dan suka menolong', wrong: ['suka tidur', 'suka bermain seorang diri'] },
    ],
    lines: [
      { who: 'ali', line: 'Bola baharu saya sudah hilang.', feeling: 'sedih' },
      { who: 'ali', line: 'Hore! Bola saya sudah dijumpai!', feeling: 'gembira' },
    ],
    reply: { prompt: 'Mei Ling memulangkan bola Ali. Apa kata Ali?', answer: 'Terima kasih, Mei Ling.', wrong: ['Selamat malam, cikgu.', 'Saya mahu tidur.'] } },
  { id: 'pokok-kavin', title: 'Kavin dan Pokok Kecil', value: 'Menyayangi alam sekitar', valueEn: 'Caring for nature',
    panels: [
      { text: 'Kavin melihat sebatang pokok kecil di taman. Daunnya layu.', bg: '#f3ead8', people: [{ who: 'kavin', feeling: 'sedih' }], props: ['pokok-layu'] },
      { text: 'Kavin menyiram pokok itu setiap pagi.', bg: '#e3f1fb', people: [{ who: 'kavin', feeling: 'gembira' }], props: ['penyiram', 'pokok-layu'] },
      { text: 'Kavin mencabut rumput di sekeliling pokok itu.', bg: '#e9f5e1', people: [{ who: 'kavin', feeling: 'gembira' }], props: ['rumput', 'pokok'] },
      { text: 'Pokok itu tumbuh dan berbunga. Kavin sangat gembira.', bg: '#fdeef3', people: [{ who: 'kavin', feeling: 'gembira' }], props: ['pokok-bunga'] },
    ],
    questions: [
      { prompt: 'Apakah yang Kavin buat setiap pagi?', answer: 'menyiram pokok', wrong: ['bermain bola', 'membaca buku'] },
      { prompt: 'Bagaimanakah perasaan Kavin pada akhir cerita?', answer: 'sangat gembira', wrong: ['sangat sedih', 'sangat takut'] },
      { prompt: 'Apakah nilai murni dalam cerita ini?', answer: 'menyayangi alam sekitar', wrong: ['suka membazir', 'suka bergaduh'] },
    ],
    lines: [
      { who: 'kavin', line: 'Kasihan pokok kecil ini. Daunnya layu.', feeling: 'sedih' },
      { who: 'kavin', line: 'Seronoknya! Pokok saya sudah berbunga!', feeling: 'gembira' },
    ],
    reply: { prompt: 'Ibu berkata, “Pandai Kavin menjaga pokok.” Apa kata Kavin?', answer: 'Terima kasih, ibu.', wrong: ['Saya mahu main.', 'Selamat pagi, cikgu.'] } },
];

// ---- A show: one song and one story (with its acting scene), never the same pair twice in a row.
export type AskedChoice = Choice & { choices: string[] };
export type Show = { song: Song; songQuestions: AskedChoice[]; story: Story; storyQuestions: AskedChoice[]; order: number[]; reply: AskedChoice };
function shuffle<T>(items: readonly T[], rand: Rand): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
const ask = (q: Choice, rand: Rand): AskedChoice => ({ ...q, choices: shuffle([q.answer, ...q.wrong], rand) });
export function createShow(rand: Rand = Math.random, last?: { song?: string; story?: string }): Show {
  const songPool = songs.filter((s) => s.id !== last?.song);
  const storyPool = stories.filter((s) => s.id !== last?.story);
  const song = songPool[Math.floor(rand() * songPool.length)];
  const story = storyPool[Math.floor(rand() * storyPool.length)];
  let order = shuffle([0, 1, 2, 3], rand);
  if (order.every((p, i) => p === i)) order = [1, 0, 3, 2]; // never show the pictures already in story order
  return { song, songQuestions: song.questions.map((q) => ask(q, rand)), story, storyQuestions: story.questions.map((q) => ask(q, rand)), order, reply: ask(story.reply, rand) };
}

export const konsertStars = (mistakes: number): 1 | 2 | 3 => (mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1);

// ---- Progress: kept in this browser only.
export const KONSERT_STORAGE_KEY = 'zalea-pentas-konsert-v1';
export const KONSERT_EVENT = 'zalea-pentas-konsert-changed';
export type Tally = { correct: number; tries: number };
export type KonsertProgress = { version: 1; shows: number; bestStars: number; lastSong: string | null; lastStory: string | null; acts: Record<ActId, Tally>; performed: number; adultWatched: number };
type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
const zero = (): Tally => ({ correct: 0, tries: 0 });
export const emptyKonsertProgress = (): KonsertProgress => ({ version: 1, shows: 0, bestStars: 0, lastSong: null, lastStory: null, acts: { lagu: zero(), cerita: zero(), lakonan: zero() }, performed: 0, adultWatched: 0 });
const count = (n: unknown, max = 100000) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max ? n : 0);

export function parseKonsertProgress(text: string): KonsertProgress {
  const raw = JSON.parse(text);
  const p = emptyKonsertProgress();
  if (raw?.version !== 1) return p;
  p.shows = count(raw.shows);
  p.bestStars = count(raw.bestStars, 3);
  p.lastSong = songs.some((s) => s.id === raw.lastSong) ? raw.lastSong : null;
  p.lastStory = stories.some((s) => s.id === raw.lastStory) ? raw.lastStory : null;
  for (const a of acts) { const t = raw.acts?.[a.id]; const tries = count(t?.tries), correct = count(t?.correct); if (correct <= tries) p.acts[a.id] = { correct, tries }; }
  p.performed = count(raw.performed);
  p.adultWatched = Math.min(count(raw.adultWatched), p.performed);
  return p;
}
function area(target?: StorageLike): StorageLike | null {
  if (target) return target;
  try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}
export function readKonsertProgress(target?: StorageLike): KonsertProgress {
  try { const text = area(target)?.getItem(KONSERT_STORAGE_KEY); return text ? parseKonsertProgress(text) : emptyKonsertProgress(); } catch { return emptyKonsertProgress(); }
}
export type ShowResult = { stars: number; song: string; story: string; acts: Record<ActId, Tally>; performed: boolean; adultWatched: boolean };
export function recordShow(result: ShowResult, target?: StorageLike): KonsertProgress {
  const p = readKonsertProgress(target);
  p.shows += 1;
  p.bestStars = Math.max(p.bestStars, Math.min(3, result.stars));
  p.lastSong = result.song; p.lastStory = result.story;
  for (const a of acts) p.acts[a.id] = { correct: p.acts[a.id].correct + result.acts[a.id].correct, tries: p.acts[a.id].tries + result.acts[a.id].tries };
  if (result.performed) p.performed += 1;
  if (result.performed && result.adultWatched) p.adultWatched += 1;
  try { area(target)?.setItem(KONSERT_STORAGE_KEY, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(KONSERT_EVENT)); } catch { /* storage blocked: the show still works */ }
  return p;
}
