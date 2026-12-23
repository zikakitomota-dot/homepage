// Kampung Adiwira: the Alam dan Manusia (Pembelajaran Bersepadu) Tahun 1 world. One place per theme of the KP2027
// Dokumen Kurikulum, all six open. Taman Alam's content is in this file; the others have their own: rumah-saya.ts,
// klinik-ceria.ts, balai-keselamatan.ts, menara-tinjau.ts and markas-adiwira.ts. Routes, SP codes and progress for
// every place live here.
// Content is subject knowledge, not language practice, so like Matematik it switches fully between BM and EN.
import { bi, type Bi } from './lang';
import { malaysiaCurriculumPath } from './curriculum';

export const alamPath = malaysiaCurriculumPath + '/primary/tahun-1/alam-dan-manusia';
export const tamanAlamPath = alamPath + '/taman-alam';
export const klinikCeriaPath = alamPath + '/klinik-ceria';
export const rumahSayaPath = alamPath + '/rumah-saya';
export const balaiKeselamatanPath = alamPath + '/balai-keselamatan';
export const menaraTinjauPath = alamPath + '/menara-tinjau';
export const markasAdiwiraPath = alamPath + '/markas-adiwira';

export const dokumenAlam = { title: 'Dokumen Kurikulum Alam dan Manusia: Pembelajaran Bersepadu Tahun 1', publisher: 'Kementerian Pendidikan Malaysia', edition: 'Kurikulum Persekolahan 2027' };

export type PlaceId = 'rumah' | 'klinik' | 'balai' | 'taman' | 'menara' | 'markas';
export type Place = { id: PlaceId; name: string; nameEn: string; theme: string; themeName: string; themeNameEn: string; topics: string; idea: Bi; route: string; x: number; y: number };
/** Six places, one per theme. x, y: where the building stands on the 1052 x 640 village map. */
export const places: readonly Place[] = [
  { id: 'rumah', name: 'Rumah Saya', nameEn: 'My House', theme: '1.0', themeName: 'Saya Unik dan Istimewa', themeNameEn: 'I Am Unique and Special', topics: '1.1 Diri Saya dan Keluarga', idea: bi('Bahagian tubuh, deria, perubahan diri dan kasih sayang dalam keluarga.', 'Body parts, senses, growing up and love in the family.'), route: rumahSayaPath, x: 150, y: 500 },
  { id: 'klinik', name: 'Klinik Ceria', nameEn: 'Cheerful Clinic', theme: '2.0', themeName: 'Saya Sihat, Saya Gembira', themeNameEn: 'I Am Healthy, I Am Happy', topics: '2.1 Segar dan Ceria', idea: bi('Hidangan makan utama, kebersihan diri, postur serta tidur dan rehat.', 'Main meals, keeping clean, posture, and sleep and rest.'), route: klinikCeriaPath, x: 400, y: 520 },
  { id: 'balai', name: 'Balai Keselamatan', nameEn: 'Safety Station', theme: '3.0', themeName: 'Kekal Selamat', themeNameEn: 'Staying Safe', topics: '3.1 Jaga Diri, Jaga Kita', idea: bi('Situasi selamat dan tidak selamat, pasukan keselamatan dan menjaga maklumat diri.', 'Safe and unsafe situations, the safety services and keeping personal details private.'), route: balaiKeselamatanPath, x: 690, y: 470 },
  { id: 'taman', name: 'Taman Alam', nameEn: 'Nature Park', theme: '4.0', themeName: 'Indahnya Alam', themeNameEn: 'Beautiful Nature', topics: '4.1 Inspirasi Alam', idea: bi('Benda hidup dan bukan hidup, keperluan asas dan kehendak, serta perasaan.', 'Living and non-living things, basic needs and wants, and feelings.'), route: tamanAlamPath, x: 380, y: 260 },
  { id: 'menara', name: 'Menara Tinjau', nameEn: 'Lookout Tower', theme: '5.0', themeName: 'Jendela Dunia', themeNameEn: 'Window on the World', topics: '5.1 Kraf Cahaya, 5.2 Mercu Tanda', idea: bi('Sumber cahaya dan mercu tanda di Malaysia dan luar negara.', 'Light sources, and landmarks in Malaysia and abroad.'), route: menaraTinjauPath, x: 700, y: 200 },
  { id: 'markas', name: 'Markas Adiwira', nameEn: 'Superhero HQ', theme: '6.0', themeName: 'Adiwira Cilik', themeNameEn: 'Little Superheroes', topics: '6.1 Pemikir Adiwira, 6.2 Pentas Adiwira', idea: bi('Misi akhir: selesaikan masalah harian dengan ilmu daripada lima tempat lain.', 'The final mission: solve an everyday problem with what was learnt at the other five places.'), route: markasAdiwiraPath, x: 960, y: 440 },
];
export const alamRoutes: readonly string[] = [alamPath, ...places.map((p) => p.route)];

// ---- Taman Alam: three parts of one mission.
export type SegmentId = 'isih' | 'keperluan' | 'perasaan';
/** free: every choice is accepted, so there is nothing to count. */
export type Segment<Id extends string = string> = { id: Id; name: Bi; standards: string[]; free?: boolean };
export const tamanSegments: readonly Segment<SegmentId>[] = [
  { id: 'isih', name: bi('Hidup atau Bukan Hidup', 'Living or Non-living'), standards: ['SP 4.1.1', 'SP 4.1.2'] },
  { id: 'keperluan', name: bi('Keperluan dan Kehendak', 'Needs and Wants'), standards: ['SP 4.1.3', 'SP 4.1.5', 'SP 4.1.7', 'SP 4.1.8'] },
  { id: 'perasaan', name: bi('Perasaan di Taman', 'Feelings in the Park'), standards: ['SP 4.1.15', 'SP 4.1.16'] },
];
export const tamanStandards = tamanSegments.flatMap((s) => s.standards);

// ---- Klinik Ceria: three parts of one mission.
export type KlinikSegmentId = 'bersih' | 'makan' | 'postur';
export const klinikSegments: readonly Segment<KlinikSegmentId>[] = [
  { id: 'bersih', name: bi('Sihat dan Bersih', 'Healthy and Clean'), standards: ['SP 2.1.1', 'SP 2.1.2', 'SP 2.1.3'] },
  { id: 'makan', name: bi('Makan Utama', 'Main Meals'), standards: ['SP 2.1.7', 'SP 2.1.8', 'SP 2.1.9'] },
  { id: 'postur', name: bi('Postur dan Rehat', 'Posture and Rest'), standards: ['SP 2.1.13', 'SP 2.1.14'] },
];
export const klinikStandards = klinikSegments.flatMap((s) => s.standards);

// ---- The four places opened last. Each keeps its progress in the same shape under its own key.
export type RumahSegmentId = 'tubuh' | 'besar' | 'kasih';
export const rumahSegments: readonly Segment<RumahSegmentId>[] = [
  { id: 'tubuh', name: bi('Tubuh dan Deria', 'Body and Senses'), standards: ['SP 1.1.1', 'SP 1.1.4'] },
  { id: 'besar', name: bi('Saya Membesar', 'I’m Growing'), standards: ['SP 1.1.7'] },
  { id: 'kasih', name: bi('Keluarga Tersayang', 'My Dear Family'), standards: ['SP 1.1.11', 'SP 1.1.14'] },
];
export type BalaiSegmentId = 'situasi' | 'pasukan' | 'maklumat';
export const balaiSegments: readonly Segment<BalaiSegmentId>[] = [
  { id: 'situasi', name: bi('Skrin Rondaan', 'Patrol Screens'), standards: ['SP 3.1.1', 'SP 3.1.2'] },
  { id: 'pasukan', name: bi('Panggilan 999', 'Calling 999'), standards: ['SP 3.1.10'] },
  { id: 'maklumat', name: bi('Peti Rahsia', 'The Secret Safe'), standards: ['SP 3.1.3', 'SP 3.1.7'] },
];
export type MenaraSegmentId = 'cahaya' | 'kraf' | 'mercu';
export const menaraSegments: readonly Segment<MenaraSegmentId>[] = [
  { id: 'cahaya', name: bi('Hidupkan Menara', 'Light the Tower'), standards: ['SP 5.1.1', 'SP 5.1.2', 'SP 5.1.3'] },
  { id: 'kraf', name: bi('Kraf Cahaya', 'Light Crafts'), standards: ['SP 5.1.7'] },
  { id: 'mercu', name: bi('Teropong Dunia', 'World Telescope'), standards: ['SP 5.2.2', 'SP 5.2.3'] },
];
export type MarkasSegmentId = 'masalah' | 'rancang' | 'pentas';
export const markasSegments: readonly Segment<MarkasSegmentId>[] = [
  { id: 'masalah', name: bi('Cari Masalah dan Idea', 'Find the Problem and Idea'), standards: ['SP 6.1.1', 'SP 6.1.2'] },
  { id: 'rancang', name: bi('Mesin Rancangan', 'The Plan Machine'), standards: ['SP 6.1.3'] },
  { id: 'pentas', name: bi('Pentas Keluarga', 'Family Show'), standards: ['SP 6.2.1', 'SP 6.2.2', 'SP 6.2.3'], free: true },
];
export type LaterPlaceId = 'rumah' | 'balai' | 'menara' | 'markas';
export const laterSegments: Record<LaterPlaceId, readonly Segment[]> = { rumah: rumahSegments, balai: balaiSegments, menara: menaraSegments, markas: markasSegments };

export type ThingId = 'kucing' | 'pokok' | 'ikan' | 'burung' | 'bunga' | 'kupu' | 'budak' | 'kipas' | 'belon' | 'meja' | 'batu' | 'bola' | 'kereta' | 'cawan';
export const things: Record<ThingId, { name: Bi; living: boolean }> = {
  kucing: { name: bi('kucing', 'cat'), living: true },
  pokok: { name: bi('pokok', 'tree'), living: true },
  ikan: { name: bi('ikan', 'fish'), living: true },
  burung: { name: bi('burung', 'bird'), living: true },
  bunga: { name: bi('bunga', 'flower'), living: true },
  kupu: { name: bi('rama-rama', 'butterfly'), living: true },
  budak: { name: bi('budak', 'child'), living: true },
  kipas: { name: bi('kipas', 'fan'), living: false },
  belon: { name: bi('belon', 'balloon'), living: false },
  meja: { name: bi('meja', 'table'), living: false },
  batu: { name: bi('batu', 'stone'), living: false },
  bola: { name: bi('bola', 'ball'), living: false },
  kereta: { name: bi('kereta mainan', 'toy car'), living: false },
  cawan: { name: bi('cawan', 'cup'), living: false },
};
const livingIds = (Object.keys(things) as ThingId[]).filter((id) => things[id].living);
const nonLivingIds = (Object.keys(things) as ThingId[]).filter((id) => !things[id].living);

/** Characteristics from the DK's comparison table (SP 4.1.2). */
export const traits: readonly { living: Bi; nonLiving: Bi }[] = [
  { living: bi('bernafas', 'breathes'), nonLiving: bi('tidak bernafas', 'does not breathe') },
  { living: bi('perlukan air dan makanan', 'needs water and food'), nonLiving: bi('tidak perlukan air dan makanan', 'does not need water and food') },
  { living: bi('bergerak', 'moves'), nonLiving: bi('tidak bergerak dengan sendiri', 'does not move by itself') },
  { living: bi('membiak', 'reproduces'), nonLiving: bi('tidak membiak', 'does not reproduce') },
  { living: bi('membesar dan akan mati', 'grows and will die'), nonLiving: bi('tidak membesar dengan sendiri', 'does not grow by itself') },
];

// SP 4.1.3 and 4.1.5: basic needs and why they matter; SP 4.1.7 and 4.1.8: needs and wants.
export type NeedId = 'air' | 'udara' | 'makanan' | 'perlindungan' | 'cahaya' | 'mainan' | 'telefon' | 'basikal' | 'televisyen';
export const needs: Record<NeedId, { name: Bi; basic: boolean }> = {
  air: { name: bi('air', 'water'), basic: true },
  udara: { name: bi('udara', 'air'), basic: true },
  makanan: { name: bi('makanan', 'food'), basic: true },
  perlindungan: { name: bi('tempat perlindungan', 'shelter'), basic: true },
  cahaya: { name: bi('cahaya matahari', 'sunlight'), basic: true },
  mainan: { name: bi('mainan', 'toys'), basic: false },
  telefon: { name: bi('telefon pintar', 'smartphone'), basic: false },
  basikal: { name: bi('basikal', 'bicycle'), basic: false },
  televisyen: { name: bi('televisyen', 'television'), basic: false },
};
export type Creature = 'budak' | 'kucing' | 'pokok';
/** What each kind of living thing needs, as the DK lists them. */
export const needsOf: Record<Creature, NeedId[]> = {
  budak: ['air', 'udara', 'makanan', 'perlindungan'],
  kucing: ['air', 'udara', 'makanan', 'perlindungan'],
  pokok: ['air', 'udara', 'cahaya'],
};
export const why: readonly { need: NeedId; answer: Bi; wrong: Bi[] }[] = [
  { need: 'udara', answer: bi('untuk bernafas', 'to breathe'), wrong: [bi('untuk bermain', 'to play'), bi('untuk tidur', 'to sleep')] },
  { need: 'makanan', answer: bi('untuk mendapatkan tenaga', 'to get energy'), wrong: [bi('untuk menghilangkan dahaga', 'to stop being thirsty'), bi('untuk melindungi diri', 'to protect ourselves')] },
  { need: 'air', answer: bi('untuk menghilangkan dahaga', 'to stop being thirsty'), wrong: [bi('untuk mendapatkan tenaga', 'to get energy'), bi('untuk melindungi diri', 'to protect ourselves')] },
  { need: 'perlindungan', answer: bi('untuk melindungi diri', 'to protect ourselves'), wrong: [bi('untuk bernafas', 'to breathe'), bi('untuk menghilangkan dahaga', 'to stop being thirsty')] },
];

// SP 4.1.15 and 4.1.16: the DK's own example situations. People can feel differently in the same situation,
// so any feeling the child picks is accepted; only the way to manage it is checked.
export type Feeling = 'gembira' | 'sedih' | 'cemas' | 'marah';
export const feelingNames: Record<Feeling, Bi> = { gembira: bi('gembira', 'happy'), sedih: bi('sedih', 'sad'), cemas: bi('cemas', 'worried'), marah: bi('marah', 'angry') };
export type Situation = { id: string; text: Bi; usual: Feeling; manage: Bi; wrong: Bi[] };
export const situations: readonly Situation[] = [
  { id: 'bekal', text: bi('Bekal makanan kamu hilang semasa waktu rehat.', 'Your packed lunch goes missing at break time.'), usual: 'sedih', manage: bi('Beritahu guru.', 'Tell the teacher.'), wrong: [bi('Ambil bekal kawan.', 'Take a friend’s lunch.'), bi('Tolak kawan di sebelah.', 'Push the friend next to you.')] },
  { id: 'hadiah', text: bi('Kawan memberi kamu hadiah hari jadi.', 'A friend gives you a birthday present.'), usual: 'gembira', manage: bi('Ucap terima kasih.', 'Say thank you.'), wrong: [bi('Rampas hadiah itu tanpa bercakap.', 'Grab the present without a word.'), bi('Buang hadiah itu.', 'Throw the present away.')] },
  { id: 'loceng', text: bi('Loceng kebakaran berbunyi di sekolah.', 'The fire alarm rings at school.'), usual: 'cemas', manage: bi('Tarik nafas dan ikut arahan guru.', 'Take a breath and follow the teacher’s instructions.'), wrong: [bi('Lari seorang diri ke mana-mana.', 'Run off alone anywhere.'), bi('Bersembunyi di bawah meja.', 'Hide under the table.')] },
];

export type Rand = () => number;
export function shuffle<T>(items: readonly T[], rand: Rand): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
export const pick = <T,>(items: readonly T[], n: number, rand: Rand) => shuffle(items, rand).slice(0, n);

export type TraitQuestion = { living: boolean; answer: Bi; choices: Bi[] };
export type TamanMission = {
  sort: ThingId[];
  traitQs: TraitQuestion[];
  creature: Creature; needTiles: NeedId[];
  whyQ: { need: NeedId; answer: Bi; choices: Bi[] };
  needOrWant: NeedId[];
  feelings: { situation: Situation; choices: Bi[] }[];
};
export const SORT_COUNT = 6;

export function createTamanMission(rand: Rand = Math.random, lastCreature?: Creature): TamanMission {
  const sort = shuffle([...pick(livingIds, SORT_COUNT / 2, rand), ...pick(nonLivingIds, SORT_COUNT / 2, rand)], rand);
  const [t1, t2] = pick(traits, 2, rand);
  const traitQs: TraitQuestion[] = [
    { living: true, answer: t1.living, choices: shuffle([t1.living, t1.nonLiving, t2.nonLiving], rand) },
    { living: false, answer: t2.nonLiving, choices: shuffle([t2.nonLiving, t2.living, t1.living], rand) },
  ];
  const creatures = (['budak', 'kucing', 'pokok'] as Creature[]).filter((c) => c !== lastCreature);
  const creature = creatures[Math.floor(rand() * creatures.length)];
  const wants = pick((Object.keys(needs) as NeedId[]).filter((n) => !needs[n].basic), 2, rand);
  const needTiles = shuffle([...needsOf[creature], ...wants], rand);
  const w = why[Math.floor(rand() * why.length)];
  const whyQ = { need: w.need, answer: w.answer, choices: shuffle([w.answer, ...w.wrong], rand) };
  const basics: NeedId[] = ['air', 'udara', 'makanan', 'perlindungan'];
  const needOrWant = shuffle([...pick(basics, 2, rand), ...pick((Object.keys(needs) as NeedId[]).filter((n) => !needs[n].basic), 2, rand)], rand);
  const feelings = pick(situations, 2, rand).map((s) => ({ situation: s, choices: shuffle([s.manage, ...s.wrong], rand) }));
  return { sort, traitQs, creature, needTiles, whyQ, needOrWant, feelings };
}

/** The needs a child picked are right only if they match the creature's needs exactly. */
export function checkNeeds(creature: Creature, picked: readonly NeedId[]): { missing: NeedId[]; extra: NeedId[] } {
  const want = needsOf[creature];
  return { missing: want.filter((n) => !picked.includes(n)), extra: picked.filter((n) => !want.includes(n)) };
}

/** Stars for one mission, the same rule in every place. */
export const missionStars = (mistakes: number): 1 | 2 | 3 => (mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1);

// ---- Progress, kept in this browser only.
export const ALAM_STORAGE_KEY = 'zalea-kampung-adiwira-v1';
export const ALAM_EVENT = 'zalea-kampung-adiwira-changed';
export type Tally = { correct: number; tries: number };
export type KlinikProgress = { missions: number; bestStars: number; segments: Record<KlinikSegmentId, Tally> };
export type PlaceProgress = { missions: number; bestStars: number; segments: Record<string, Tally> };
/** The top-level missions, bestStars and lastCreature are Taman Alam's: it was the only place when version 1 was first
 * saved. Places opened later keep theirs under their own key, so progress saved before them still reads as it did. */
export type AlamProgress = { version: 1; badges: PlaceId[]; missions: number; bestStars: number; lastCreature: Creature | null; taman: Record<SegmentId, Tally>; klinik: KlinikProgress } & Record<LaterPlaceId, PlaceProgress>;
type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
const zero = (): Tally => ({ correct: 0, tries: 0 });
export const laterPlaceIds = Object.keys(laterSegments) as LaterPlaceId[];
const emptyPlace = (id: LaterPlaceId): PlaceProgress => ({ missions: 0, bestStars: 0, segments: Object.fromEntries(laterSegments[id].map((s) => [s.id, zero()])) });
export const emptyAlamProgress = (): AlamProgress => ({ version: 1, badges: [], missions: 0, bestStars: 0, lastCreature: null, taman: { isih: zero(), keperluan: zero(), perasaan: zero() }, klinik: { missions: 0, bestStars: 0, segments: { bersih: zero(), makan: zero(), postur: zero() } }, rumah: emptyPlace('rumah'), balai: emptyPlace('balai'), menara: emptyPlace('menara'), markas: emptyPlace('markas') });
const count = (n: unknown, max = 100000) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max ? n : 0);
const placeIds = places.map((p) => p.id);

export function parseAlamProgress(text: string): AlamProgress {
  const raw = JSON.parse(text);
  const p = emptyAlamProgress();
  if (raw?.version !== 1) return p;
  p.badges = Array.isArray(raw.badges) ? placeIds.filter((id) => raw.badges.includes(id)) : [];
  p.missions = count(raw.missions);
  p.bestStars = count(raw.bestStars, 3);
  p.lastCreature = ['budak', 'kucing', 'pokok'].includes(raw.lastCreature) ? raw.lastCreature : null;
  const tally = (t: Partial<Tally> | undefined): Tally => { const tries = count(t?.tries), correct = count(t?.correct); return correct <= tries ? { correct, tries } : zero(); };
  for (const s of tamanSegments) p.taman[s.id] = tally(raw.taman?.[s.id]);
  p.klinik.missions = count(raw.klinik?.missions);
  p.klinik.bestStars = count(raw.klinik?.bestStars, 3);
  for (const s of klinikSegments) p.klinik.segments[s.id] = tally(raw.klinik?.segments?.[s.id]);
  for (const id of laterPlaceIds) {
    p[id].missions = count(raw[id]?.missions);
    p[id].bestStars = count(raw[id]?.bestStars, 3);
    for (const s of laterSegments[id]) p[id].segments[s.id] = tally(raw[id]?.segments?.[s.id]);
  }
  return p;
}
function area(target?: StorageLike): StorageLike | null {
  if (target) return target;
  try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}
export function readAlamProgress(target?: StorageLike): AlamProgress {
  try { const text = area(target)?.getItem(ALAM_STORAGE_KEY); return text ? parseAlamProgress(text) : emptyAlamProgress(); } catch { return emptyAlamProgress(); }
}
const best = (before: number, stars: number) => Math.max(before, Math.min(3, stars));
const addTally = (a: Tally, b: Tally): Tally => ({ correct: a.correct + b.correct, tries: a.tries + b.tries });
/** Adds the place's badge to the cape and saves. */
function finish(p: AlamProgress, place: PlaceId, target?: StorageLike): AlamProgress {
  p.badges = placeIds.filter((id) => id === place || p.badges.includes(id));
  try { area(target)?.setItem(ALAM_STORAGE_KEY, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(ALAM_EVENT)); } catch { /* storage blocked: the mission still works */ }
  return p;
}
export function recordTamanMission(result: { stars: number; creature: Creature; segments: Record<SegmentId, Tally> }, target?: StorageLike): AlamProgress {
  const p = readAlamProgress(target);
  p.missions += 1;
  p.bestStars = best(p.bestStars, result.stars);
  p.lastCreature = result.creature;
  for (const s of tamanSegments) p.taman[s.id] = addTally(p.taman[s.id], result.segments[s.id]);
  return finish(p, 'taman', target);
}
export function recordKlinikMission(result: { stars: number; segments: Record<KlinikSegmentId, Tally> }, target?: StorageLike): AlamProgress {
  const p = readAlamProgress(target), k = p.klinik;
  k.missions += 1;
  k.bestStars = best(k.bestStars, result.stars);
  for (const s of klinikSegments) k.segments[s.id] = addTally(k.segments[s.id], result.segments[s.id]);
  return finish(p, 'klinik', target);
}
export function recordPlaceMission(id: LaterPlaceId, result: { stars: number; segments: Record<string, Tally> }, target?: StorageLike): AlamProgress {
  const p = readAlamProgress(target), at = p[id];
  at.missions += 1;
  at.bestStars = best(at.bestStars, result.stars);
  for (const s of laterSegments[id]) at.segments[s.id] = addTally(at.segments[s.id], result.segments[s.id] ?? zero());
  return finish(p, id, target);
}
/** All six badges: the child is an adiwira cilik, a little superhero. */
export const isAdiwira = (p: AlamProgress | null) => !!p && p.badges.length === places.length;

export type PlaceReport = { missions: number; bestStars: number; segments: (Segment & { tally: Tally })[] };
/** One place's parts, SP codes and progress. */
export function placeReport(id: PlaceId, p: AlamProgress = emptyAlamProgress()): PlaceReport {
  if (id === 'taman') return { missions: p.missions, bestStars: p.bestStars, segments: tamanSegments.map((s) => ({ ...s, tally: p.taman[s.id] })) };
  if (id === 'klinik') return { missions: p.klinik.missions, bestStars: p.klinik.bestStars, segments: klinikSegments.map((s) => ({ ...s, tally: p.klinik.segments[s.id] })) };
  return { missions: p[id].missions, bestStars: p[id].bestStars, segments: laterSegments[id].map((s) => ({ ...s, tally: p[id].segments[s.id] })) };
}
/** The whole village, for the subject's stamp on the Laluan Tahun 1 ticket. */
export function alamTotals(p: AlamProgress): { missions: number; stars: number } {
  const reports = places.map((pl) => placeReport(pl.id, p));
  return { missions: reports.reduce((n, r) => n + r.missions, 0), stars: reports.reduce((n, r) => n + r.bestStars, 0) };
}
