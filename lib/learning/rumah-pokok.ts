// Rumah Pokok Kelip: the Pendidikan Islam Tahun 1 world. One room per bidang of the KP2027 Dokumen Kurikulum.
// Open: Dapur Kelip (Jamuan Kelip, below), and Beranda Huruf, Tangga Salam and Meja Jawi (pokok-rooms.ts).
// Jendela Langit, Perigi Jernih and Sudut Kisah teach faith, worship and the Prophet's life. They stay closed until a
// qualified reviewer supplies or approves the text.
// The document names the standards but gives no example situations, so every situation here is Zalea Studio's own
// everyday courtesy. Nothing here quotes or recites al-Quran, hadis, doa or zikir, and nothing says an act is sunnah,
// wajib or berdosa. Keep it that way unless a qualified reviewer supplies the text.
// The child's activity stays in Malay; grown-up text switches BM/EN.
import { bi, type Bi } from './lang';
import { malaysiaCurriculumPath } from './curriculum';

export const pokokPath = malaysiaCurriculumPath + '/primary/tahun-1/pendidikan-islam';
export const jamuanPath = pokokPath + '/jamuan-kelip';

export const dokumenIslam = { title: 'Dokumen Kurikulum Pendidikan Islam Tahun 1', publisher: 'Kementerian Pendidikan Malaysia', edition: 'Kurikulum Persekolahan 2027' };

export type RoomId = 'quran' | 'hadis' | 'akidah' | 'fiqah' | 'akhlak' | 'sirah' | 'jawi';
/** The rooms whose games live in pokok-rooms.ts. */
export type RoomPlayId = 'quran' | 'hadis' | 'jawi';
export const roomPlayIds: readonly RoomPlayId[] = ['quran', 'hadis', 'jawi'];
export type Room = { id: RoomId; name: string; nameEn: string; bidang: string; bidangName: string; bidangEn: string; topics: string; route?: string; x: number; y: number };
/** Seven rooms, one per bidang. x, y: where the hut's floor sits on the 1052 x 640 tree. */
export const rooms: readonly Room[] = [
  { id: 'quran', name: 'Beranda Huruf', nameEn: 'Letter Balcony', bidang: '1.0', bidangName: 'al-Quran', bidangEn: 'Al-Quran', topics: '1.1 Asas Bacaan al-Quran, 1.2 Bacaan dan Hafazan', route: pokokPath + '/beranda-huruf', x: 170, y: 130 },
  { id: 'hadis', name: 'Tangga Salam', nameEn: 'Salam Stairs', bidang: '2.0', bidangName: 'Hadis', bidangEn: 'Hadith', topics: '2.1 Bacaan dan Kefahaman Hadis Pilihan', route: pokokPath + '/tangga-salam', x: 150, y: 338 },
  { id: 'akidah', name: 'Jendela Langit', nameEn: 'Sky Window', bidang: '3.0', bidangName: 'Akidah', bidangEn: 'Faith', topics: '3.1 Keimanan Asas Kehidupan Mukmin', x: 170, y: 545 },
  { id: 'fiqah', name: 'Perigi Jernih', nameEn: 'Clear Well', bidang: '4.0', bidangName: 'Fiqah', bidangEn: 'Worship', topics: '4.1 Konsep Bersuci, 4.2 Kesempurnaan Solat', x: 882, y: 545 },
  { id: 'akhlak', name: 'Dapur Kelip', nameEn: 'Kelip’s Kitchen', bidang: '5.0', bidangName: 'Akhlak dan Tasawuf', bidangEn: 'Good character', topics: '5.1 Pembentukan Karakter Peribadi Mukmin', route: jamuanPath, x: 526, y: 240 },
  { id: 'sirah', name: 'Sudut Kisah', nameEn: 'Story Corner', bidang: '6.0', bidangName: 'Sirah', bidangEn: 'Life of the Prophet', topics: '6.1 Perjalanan Hidup Nabi Muhammad SAW', x: 902, y: 325 },
  { id: 'jawi', name: 'Meja Jawi', nameEn: 'Jawi Desk', bidang: '7.0', bidangName: 'Jawi', bidangEn: 'Jawi script', topics: '7.1 Asas Membaca dan Menulis Jawi', route: pokokPath + '/meja-jawi', x: 882, y: 130 },
];
export type OpenRoom = Room & { route: string };
export const openRooms = rooms.filter((r): r is OpenRoom => !!r.route);
export const pokokRoutes: readonly string[] = [pokokPath, ...openRooms.map((r) => r.route)];

// ---- Jamuan Kelip: three parts of one feast.
export type PartId = 'sedia' | 'jamuan' | 'keluarga';
export type Part = { id: PartId; name: Bi; standards: string[] };
export const parts: readonly Part[] = [
  { id: 'sedia', name: bi('Sedia dan Sopan', 'Ready and Polite'), standards: ['SP 5.1.3'] },
  { id: 'jamuan', name: bi('Di Meja Makan', 'At the Table'), standards: ['SP 5.1.3'] },
  { id: 'keluarga', name: bi('Bantu Keluarga', 'Help the Family'), standards: ['SP 5.1.4'] },
];
export const jamuanStandards = Array.from(new Set(parts.flatMap((p) => p.standards)));

export type StepId = 'cuci' | 'duduk' | 'makan' | 'kemas';
/** The order this game uses. The document asks for the way to eat politely but does not list steps. */
export const steps: readonly { id: StepId; name: string }[] = [
  { id: 'cuci', name: 'Cuci tangan' },
  { id: 'duduk', name: 'Duduk elok-elok' },
  { id: 'makan', name: 'Makan perlahan-lahan' },
  { id: 'kemas', name: 'Kemas pinggan' },
];
export const stepName = (id: StepId) => steps.find((s) => s.id === id)!.name;

export type GuestId = 'arnab' | 'kancil' | 'kucing' | 'gajah' | 'kera';
export const guests: Record<GuestId, { name: string; doing: string; polite: boolean }> = {
  arnab: { name: 'Arnab', doing: 'Arnab berkongsi kuih', polite: true },
  kancil: { name: 'Kancil', doing: 'Kancil duduk elok-elok', polite: true },
  kucing: { name: 'Kucing', doing: 'Kucing ambil secukupnya', polite: true },
  gajah: { name: 'Gajah', doing: 'Gajah sembur air', polite: false },
  kera: { name: 'Kera', doing: 'Kera baling pisang', polite: false },
};
const guestIds = Object.keys(guests) as GuestId[];
export function checkPolite(picked: readonly GuestId[]): { missing: GuestId[]; extra: GuestId[] } {
  return { missing: guestIds.filter((g) => guests[g].polite && !picked.includes(g)), extra: picked.filter((g) => !guests[g].polite) };
}

export const KUIH = 6;
export const SHARERS = 3;
export const isFair = (plates: readonly number[]) => plates.length === SHARERS && plates.every((n) => n === KUIH / SHARERS);

export type SceneId = 'tumpah' | 'satu' | 'panas' | 'taksuka' | 'penuh' | 'pinggan' | 'mainan' | 'nenek' | 'sapu' | 'sepah';
export type Scene = { id: SceneId; text: string; answer: string; wrong: string[]; after: string };
/** SP 5.1.3: at the feast. */
export const tableScenes: readonly Scene[] = [
  { id: 'tumpah', text: 'Air Arnab tertumpah.', answer: 'Tolong lap meja', wrong: ['Ketawakan Arnab', 'Buat tak nampak'], after: 'Meja kering semula. Arnab pun lega!' },
  { id: 'satu', text: 'Kuih tinggal satu. Kucing belum makan.', answer: 'Beri kepada Kucing', wrong: ['Ambil cepat-cepat', 'Sorok kuih itu'], after: 'Kucing dapat makan juga!' },
  { id: 'panas', text: 'Sup masih panas.', answer: 'Tunggu sup sejuk', wrong: ['Minum terus', 'Tolak mangkuk'], after: 'Sabar sekejap. Lidah pun selamat!' },
  { id: 'taksuka', text: 'Kawan beri kuih. Kamu sudah kenyang.', answer: 'Kata “Terima kasih, saya sudah kenyang”', wrong: ['Jerit “Tak nak!”', 'Baling kuih itu'], after: 'Kawan senyum mendengarnya!' },
  { id: 'penuh', text: 'Mulut kamu penuh. Gajah ajak berbual.', answer: 'Habis kunyah, baru bercakap', wrong: ['Bercakap terus', 'Luahkan makanan'], after: 'Gajah sudi tunggu!' },
];
/** SP 5.1.4: at home. */
export const familyScenes: readonly Scene[] = [
  { id: 'pinggan', text: 'Ibu bawa banyak pinggan.', answer: 'Tolong bawa satu', wrong: ['Sambung bermain', 'Lari di depan ibu'], after: 'Ringan sikit tangan ibu!' },
  { id: 'mainan', text: 'Mainan adik hilang.', answer: 'Tolong adik cari', wrong: ['Ejek adik', 'Sorok mainan lain'], after: 'Jumpa! Adik senyum semula.' },
  { id: 'nenek', text: 'Nenek mahu berehat.', answer: 'Main dengan senyap', wrong: ['Jerit kuat-kuat', 'Ketuk pintu nenek'], after: 'Nenek dapat berehat!' },
  { id: 'sapu', text: 'Ayah sedang menyapu.', answer: 'Tolong pegang penyodok', wrong: ['Tabur kertas di lantai', 'Pijak sampah itu'], after: 'Lantai cepat bersih!' },
  { id: 'sepah', text: 'Mainan kamu bersepah.', answer: 'Kemas sendiri', wrong: ['Suruh adik kemas', 'Biarkan sahaja'], after: 'Ruang tamu lapang semula!' },
];

export type Effect = { ask: string; answer: string; wrong: string[] };
export const tableEffects: readonly Effect[] = [
  { ask: 'Apa jadi kalau semua makan dengan sopan?', answer: 'Semua selesa dan gembira', wrong: ['Meja jadi kotor', 'Kawan jadi sedih'] },
  { ask: 'Apa jadi kalau makanan dibaling?', answer: 'Makanan membazir', wrong: ['Meja jadi kemas', 'Semua jadi kenyang'] },
];
export const familyEffects: readonly Effect[] = [
  { ask: 'Apa jadi kalau semua ahli keluarga membantu?', answer: 'Kerja cepat siap', wrong: ['Rumah jadi bersepah', 'Ibu jadi lebih letih'] },
  { ask: 'Apa jadi kalau tiada siapa membantu ibu dan ayah?', answer: 'Ibu dan ayah jadi letih', wrong: ['Kerja siap sendiri', 'Rumah jadi kemas'] },
];

export type Rand = () => number;
export function shuffle<T>(items: readonly T[], rand: Rand): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
export type SceneQ = { scene: Scene; choices: string[] };
export type EffectQ = { effect: Effect; choices: string[] };
export type Feast = { stepTiles: StepId[]; spotTiles: GuestId[]; sharers: GuestId[]; table: SceneQ[]; tableEffect: EffectQ; family: SceneQ[]; familyEffect: EffectQ };
export const SCENES_PER_PART = 2;
/** Scored answers in each part; together they are the lanterns on the string. */
export const scored: Record<PartId, number> = { sedia: 2, jamuan: 1 + SCENES_PER_PART + 1, keluarga: SCENES_PER_PART + 1 };
export const LANTERNS = scored.sedia + scored.jamuan + scored.keluarga;

export function createFeast(rand: Rand = Math.random): Feast {
  const order = steps.map((s) => s.id);
  let stepTiles = shuffle(order, rand);
  if (stepTiles.every((id, i) => id === order[i])) stepTiles = [...order].reverse();
  const scenes = (from: readonly Scene[]): SceneQ[] => shuffle(from, rand).slice(0, SCENES_PER_PART).map((scene) => ({ scene, choices: shuffle([scene.answer, ...scene.wrong], rand) }));
  const effect = (from: readonly Effect[]): EffectQ => { const e = shuffle(from, rand)[0]; return { effect: e, choices: shuffle([e.answer, ...e.wrong], rand) }; };
  return { stepTiles, spotTiles: shuffle(guestIds, rand), sharers: shuffle(guestIds, rand).slice(0, SHARERS), table: scenes(tableScenes), tableEffect: effect(tableEffects), family: scenes(familyScenes), familyEffect: effect(familyEffects) };
}
export const feastStars = (mistakes: number): 1 | 2 | 3 => (mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1);

// ---- Progress, kept in this browser only.
export const POKOK_STORAGE_KEY = 'zalea-rumah-pokok-v1';
export const POKOK_EVENT = 'zalea-rumah-pokok-changed';
export type Tally = { correct: number; tries: number };
export type PokokProgress = { version: 1; lanterns: RoomId[]; feasts: number; bestStars: number; parts: Record<PartId, Tally>; rooms: Record<RoomPlayId, RoomProgress> };
export type RoomProgress = Tally & { visits: number; bestStars: number };
type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
const zero = (): Tally => ({ correct: 0, tries: 0 });
const freshRoom = (): RoomProgress => ({ visits: 0, bestStars: 0, ...zero() });
export const freshTally = (): Record<PartId, Tally> => ({ sedia: zero(), jamuan: zero(), keluarga: zero() });
export const emptyPokokProgress = (): PokokProgress => ({ version: 1, lanterns: [], feasts: 0, bestStars: 0, parts: freshTally(), rooms: { quran: freshRoom(), hadis: freshRoom(), jawi: freshRoom() } });
const count = (n: unknown, max = 100000) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max ? n : 0);

export function parsePokokProgress(text: string): PokokProgress {
  const raw = JSON.parse(text);
  const p = emptyPokokProgress();
  if (raw?.version !== 1) return p;
  p.lanterns = Array.isArray(raw.lanterns) ? rooms.map((r) => r.id).filter((id) => raw.lanterns.includes(id)) : [];
  p.feasts = count(raw.feasts);
  p.bestStars = count(raw.bestStars, 3);
  for (const s of parts) { const tries = count(raw.parts?.[s.id]?.tries), correct = count(raw.parts?.[s.id]?.correct); if (correct <= tries) p.parts[s.id] = { correct, tries }; }
  for (const id of roomPlayIds) { const r = raw.rooms?.[id], tries = count(r?.tries), correct = count(r?.correct); p.rooms[id] = { visits: count(r?.visits), bestStars: count(r?.bestStars, 3), ...(correct <= tries ? { correct, tries } : zero()) }; }
  return p;
}
function area(target?: StorageLike): StorageLike | null {
  if (target) return target;
  try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}
export function readPokokProgress(target?: StorageLike): PokokProgress {
  try { const text = area(target)?.getItem(POKOK_STORAGE_KEY); return text ? parsePokokProgress(text) : emptyPokokProgress(); } catch { return emptyPokokProgress(); }
}
export function recordFeast(result: { stars: number; parts: Record<PartId, Tally> }, target?: StorageLike): PokokProgress {
  const p = readPokokProgress(target);
  p.feasts += 1;
  p.bestStars = Math.max(p.bestStars, Math.min(3, result.stars));
  for (const s of parts) p.parts[s.id] = { correct: p.parts[s.id].correct + result.parts[s.id].correct, tries: p.parts[s.id].tries + result.parts[s.id].tries };
  return save(p, 'akhlak', target);
}
function save(p: PokokProgress, lit: RoomId, target?: StorageLike): PokokProgress {
  p.lanterns = rooms.map((r) => r.id).filter((id) => id === lit || p.lanterns.includes(id));
  try { area(target)?.setItem(POKOK_STORAGE_KEY, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(POKOK_EVENT)); } catch { /* storage blocked: the feast still works */ }
  return p;
}
export function recordRoom(id: RoomPlayId, result: { stars: number; tally: Tally }, target?: StorageLike): PokokProgress {
  const p = readPokokProgress(target), r = p.rooms[id];
  p.rooms[id] = { visits: r.visits + 1, bestStars: Math.max(r.bestStars, Math.min(3, result.stars)), correct: r.correct + result.tally.correct, tries: r.tries + result.tally.tries };
  return save(p, id, target);
}
/** Best stars in any room that is open. */
export const roomStars = (p: PokokProgress, id: RoomId) => (id === 'akhlak' ? p.bestStars : (roomPlayIds as readonly RoomId[]).includes(id) ? p.rooms[id as RoomPlayId].bestStars : 0);
/** The whole tree, for the subject's stamp on the Laluan Tahun 1 ticket. */
export const pokokTotals = (p: PokokProgress) => ({ visits: p.feasts + roomPlayIds.reduce((n, id) => n + p.rooms[id].visits, 0), stars: Math.max(p.bestStars, ...roomPlayIds.map((id) => p.rooms[id].bestStars)) });
