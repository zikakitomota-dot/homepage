// Pekan Gebu: the Pendidikan Moral Tahun 1 (SK) world, a town made of wool. One place per Bidang Pembelajaran of the
// KP2027 Dokumen Kurikulum. Sekolah Topi (3.0) has its content in this file; the other four places are in gebu-days.ts.
// Everyone in town is a fluffy creature, so no ethnic group or faith is ever shown as the one who gets things wrong.
// All situations are our own. Where more than one choice is fair, every fair choice is accepted.
import { bi, type Bi } from './lang';
import { malaysiaCurriculumPath } from './curriculum';

export const gebuPath = malaysiaCurriculumPath + '/primary/tahun-1/pendidikan-moral';
export const sekolahTopiPath = gebuPath + '/sekolah-topi';

export const dokumenMoral = { title: 'Dokumen Kurikulum Pendidikan Moral Tahun 1', publisher: 'Kementerian Pendidikan Malaysia', edition: 'Kurikulum Persekolahan 2027' };

export type PlaceId = 'cermin' | 'rumah' | 'sekolah' | 'taman' | 'dataran';
export type Place = { id: PlaceId; name: string; nameEn: string; code: string; area: string; areaEn: string; route: string };
/** Five places, in the order of the curriculum document. */
export const places: readonly Place[] = [
  { id: 'cermin', name: 'Kedai Cermin', nameEn: 'Mirror Shop', code: '1.0', area: 'Pembentukan Diri', areaEn: 'Building myself', route: gebuPath + '/kedai-cermin' },
  { id: 'rumah', name: 'Rumah Sarung Tangan', nameEn: 'Mitten House', code: '2.0', area: 'Keluarga Saya', areaEn: 'My family', route: gebuPath + '/rumah-sarung-tangan' },
  { id: 'sekolah', name: 'Sekolah Topi', nameEn: 'Hat School', code: '3.0', area: 'Hubungan Saya dengan Sekolah', areaEn: 'My school and me', route: sekolahTopiPath },
  { id: 'taman', name: 'Taman Pompom', nameEn: 'Pompom Park', code: '4.0', area: 'Kemoralan Sosial', areaEn: 'Getting along with others', route: gebuPath + '/taman-pompom' },
  { id: 'dataran', name: 'Dataran Perca', nameEn: 'Patchwork Square', code: '5.0', area: 'Negaraku Malaysia', areaEn: 'My country, Malaysia', route: gebuPath + '/dataran-perca' },
];
export const gebuRoutes: readonly string[] = [gebuPath, ...places.map((p) => p.route)];

// ---- Sekolah Topi: four stops in one school day. Each stop is think (Fikir), do (Buat), then feel (Rasa).
export type StopId = 'jaga' | 'bersih' | 'hormat' | 'peraturan';
export type Stop = { id: StopId; code: string; name: Bi; standards: readonly string[]; feel: string };
export const stops: readonly Stop[] = [
  { id: 'jaga', code: '3.1', name: bi('Jaga kemudahan sekolah', 'Looking after school things'), standards: ['3.1.1', '3.1.2'], feel: 'Barang sekolah sudah dijaga.' },
  { id: 'bersih', code: '3.2', name: bi('Jaga kebersihan sekolah', 'Keeping school clean'), standards: ['3.2.1', '3.2.2'], feel: 'Sekolah sudah bersih!' },
  { id: 'hormat', code: '3.3', name: bi('Hormati warga sekolah', 'Respecting people at school'), standards: ['3.3.1', '3.3.2'], feel: 'Semua orang rasa dihargai.' },
  { id: 'peraturan', code: '3.4', name: bi('Patuhi peraturan sekolah', 'Following school rules'), standards: ['3.4.1', '3.4.2'], feel: 'Sekolah jadi teratur.' },
];
export const sekolahStandards = stops.flatMap((s) => s.standards);

export type Choice = { id: string; text: string; good: boolean; next: string };
export type Situation = { id: string; stop: StopId; text: string; choices: readonly Choice[] };
const good = (id: string, text: string, next: string): Choice => ({ id, text, good: true, next });
const oops = (id: string, text: string, next: string): Choice => ({ id, text, good: false, next });
/** Two situations per stop. `next` is what happens next: silly, never scolding. */
export const situations: readonly Situation[] = [
  { id: 'paip', stop: 'jaga', text: 'Paip terbuka. Air mengalir.', choices: [
    good('tutup', 'Tutup paip', 'Air berhenti. Tiada air yang membazir.'),
    oops('biar', 'Biarkan sahaja', 'Air naik! Moli terapung dalam baldi.'),
    oops('percik', 'Main percik air', 'Semua basah. Bulu Moli jadi kempis!')] },
  { id: 'kerusi', stop: 'jaga', text: 'Kaki kerusi ini patah.', choices: [
    good('beritahu', 'Beritahu cikgu', 'Cikgu Wawa bawa kerusi itu untuk dibaiki.'),
    oops('duduk', 'Duduk juga', 'Gedebuk! Moli terduduk di lantai.'),
    oops('sorok', 'Sorok kerusi', 'Kiki datang. Eh, mana kerusinya?')] },
  { id: 'pisang', stop: 'bersih', text: 'Ada kulit pisang di koridor.', choices: [
    good('buang', 'Buang ke dalam tong', 'Koridor bersih. Semua orang selamat.'),
    oops('langkah', 'Langkah sahaja', 'Siuuut! Tam tergelincir.'),
    oops('tepi', 'Tolak ke tepi', 'Semut datang ramai-ramai!')] },
  { id: 'cat', stop: 'bersih', text: 'Cat tumpah di atas meja.', choices: [
    good('lap', 'Lap meja', 'Meja berkilat. Kiki boleh duduk.'),
    oops('tutup', 'Tutup dengan buku', 'Alamak! Buku melekat pada meja.'),
    oops('tinggal', 'Tinggalkan', 'Kiki duduk. Eh, Kiki jadi biru!')] },
  { id: 'tanya', stop: 'hormat', text: 'Cikgu sedang bercerita. Kamu mahu bertanya.', choices: [
    good('angkat', 'Angkat tangan', 'Cikgu Wawa senyum. “Ya, Moli?”'),
    oops('jerit', 'Jerit kuat-kuat', 'Telinga semua orang berdesing!'),
    oops('tarik', 'Tarik buku cikgu', 'Buku terjatuh. Cerita terhenti.')] },
  { id: 'kantin', stop: 'hormat', text: 'Tukang masak beri kamu sup.', choices: [
    good('terima', 'Ucap terima kasih', 'Tukang masak gembira. “Sama-sama!”'),
    good('senyum', 'Senyum', 'Tukang masak senyum balik.'),
    oops('rampas', 'Rampas mangkuk', 'Sup tumpah ke mana-mana!')] },
  { id: 'beratur', stop: 'peraturan', text: 'Kawan-kawan beratur. Kamu pun lapar.', choices: [
    good('belakang', 'Beratur di belakang', 'Barisan bergerak. Giliran kamu sampai!'),
    oops('potong', 'Potong barisan', 'Eh! Barisan jadi kucar-kacir.'),
    oops('tolak', 'Tolak ke depan', 'Kawan-kawan jatuh macam domino!')] },
  { id: 'loceng', stop: 'peraturan', text: 'Kring! Loceng berbunyi. Masa masuk kelas.', choices: [
    good('jalan', 'Berjalan ke kelas', 'Moli sampai dengan selamat.'),
    oops('lari', 'Berlari di koridor', 'Bum! Moli terlanggar Tam.'),
    oops('main', 'Terus bermain', 'Semua sudah masuk. Sunyinya padang!')] },
];

/** Things in a room or yard to tap. `care` things need the child; the others are fine as they are. */
export type Spot = { id: string; name: string; done?: string; leave?: string; x: number; y: number };
export type TapScene = { ask: string; end: string; spots: readonly Spot[] };
export const tapScenes: Record<'jaga' | 'bersih', TapScene> = {
  jaga: { ask: 'Kelas sudah kosong. Apa yang perlu dijaga?', end: 'Semua sudah dijaga. Kelas pun boleh berehat.', spots: [
    { id: 'lampu', name: 'lampu yang menyala', done: 'Lampu dipadam.', x: 25, y: 0 },
    { id: 'kipas', name: 'kipas yang berpusing', done: 'Kipas ditutup.', x: 55, y: 0 },
    { id: 'buku', name: 'buku di lantai', done: 'Buku disusun.', x: 8, y: 70 },
    { id: 'pili', name: 'paip yang terbuka', done: 'Paip ditutup.', x: 78, y: 42 },
    { id: 'jam', name: 'jam dinding', leave: 'Jam perlu terus berjalan. Biarkan.', x: 3, y: 28 },
    { id: 'pokok', name: 'pokok dalam pasu', leave: 'Pokok sudah cukup air. Biarkan.', x: 42, y: 66 },
  ] },
  bersih: { ask: 'Kutip semua sampah.', end: 'Tiada sampah lagi. Cantiknya!', spots: [
    { id: 'kotak', name: 'kotak minuman kosong', done: 'Kotak masuk tong.', x: 5, y: 60 },
    { id: 'kertas', name: 'kertas renyuk', done: 'Kertas masuk tong.', x: 30, y: 34 },
    { id: 'botol', name: 'botol kosong', done: 'Botol masuk tong.', x: 52, y: 64 },
    { id: 'plastik', name: 'bungkus makanan', done: 'Bungkus masuk tong.', x: 78, y: 40 },
    { id: 'bunga', name: 'bunga', leave: 'Bunga sedang tumbuh. Biarkan.', x: 7, y: 26 },
    { id: 'bola', name: 'bola', leave: 'Itu bola Tam. Jangan buang.', x: 79, y: 68 },
  ] },
};
export const careSpots = (s: TapScene) => s.spots.filter((x) => x.done);

export type PersonId = 'pengawal' | 'pembersih' | 'kebun' | 'masak';
export const people: readonly { id: PersonId; name: string }[] = [
  { id: 'pengawal', name: 'Pengawal' }, { id: 'pembersih', name: 'Pembersih' }, { id: 'kebun', name: 'Tukang kebun' }, { id: 'masak', name: 'Tukang masak' },
];
export type GreetId = 'senyum' | 'lambai' | 'sapa';
/** Every greeting is a good one. */
export const greetings: readonly { id: GreetId; text: string; reply: string }[] = [
  { id: 'senyum', text: 'Senyum', reply: 'senyum balik.' }, { id: 'lambai', text: 'Lambai', reply: 'lambai balik.' }, { id: 'sapa', text: 'Selamat pagi!', reply: 'jawab, “Selamat pagi!”' },
];

export type SignId = 'jalan' | 'barisan' | 'perlahan';
export const signs: readonly { id: SignId; text: string; place: string; done: string }[] = [
  { id: 'jalan', text: 'Berjalan', place: 'koridor', done: 'Tiada siapa terlanggar.' },
  { id: 'barisan', text: 'Beratur', place: 'kantin', done: 'Semua dapat giliran.' },
  { id: 'perlahan', text: 'Suara perlahan', place: 'perpustakaan', done: 'Syyy. Semua boleh membaca.' },
];

export type FeelingId = 'gembira' | 'bangga' | 'tenang' | 'biasa';
/** Every feeling is accepted, and none is scored. */
export const feelings: readonly { id: FeelingId; text: string; reply: string }[] = [
  { id: 'gembira', text: 'Gembira', reply: 'Moli pun gembira!' },
  { id: 'bangga', text: 'Bangga', reply: 'Moli bangga dengan kamu!' },
  { id: 'tenang', text: 'Tenang', reply: 'Ahh, tenangnya hati.' },
  { id: 'biasa', text: 'Biasa sahaja', reply: 'Tak apa. Terima kasih kerana memberitahu Moli.' },
];

/** Something to try for real, away from the screen. Nothing checks or records it. */
export const realMissions: readonly string[] = ['Padam lampu apabila keluar dari bilik.', 'Kutip satu sampah dan buang ke dalam tong.', 'Ucap terima kasih kepada seorang di sekolah.', 'Beratur dan tunggu giliran di kantin.'];

type Rand = () => number;
function shuffle<T>(list: readonly T[], rand: Rand): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export const GREETS = 3;
export type Day = { situations: Situation[]; people: PersonId[]; signs: { place: SignId; options: SignId[] }[]; mission: string };
/** One school day. Situations played last time are swapped for the other one at that stop. */
export function createDay(rand: Rand = Math.random, last: readonly string[] = []): Day {
  return {
    situations: stops.map((s) => {
      const pool = situations.filter((x) => x.stop === s.id);
      const fresh = pool.filter((x) => !last.includes(x.id));
      const it = shuffle(fresh.length ? fresh : pool, rand)[0];
      return { ...it, choices: shuffle(it.choices, rand) };
    }),
    people: shuffle(people.map((p) => p.id), rand).slice(0, GREETS),
    signs: shuffle(signs, rand).map((s) => ({ place: s.id, options: shuffle(signs.map((x) => x.id), rand) })),
    mission: shuffle(realMissions, rand)[0],
  };
}
export const dayStars = (mistakes: number): 1 | 2 | 3 => (mistakes === 0 ? 3 : mistakes <= 4 ? 2 : 1);

// ---- Progress, kept in this browser only. Each place keeps its own part.
export const GEBU_STORAGE_KEY = 'zalea-pekan-gebu-v1';
export const GEBU_EVENT = 'zalea-pekan-gebu-changed';
export type Tally = { correct: number; tries: number };
export type SekolahProgress = { visits: number; bestStars: number; last: string[]; segments: Record<StopId, Tally> };
/** The four places whose days are in gebu-days.ts, and their stops. */
export type DayPlaceId = Exclude<PlaceId, 'sekolah'>;
export const dayStops: Record<DayPlaceId, readonly string[]> = {
  cermin: ['diri', 'cuci', 'masa', 'belanja'], rumah: ['peranan', 'sayang', 'hormati', 'amalan'], taman: ['sopan', 'haiwan', 'peranti'], dataran: ['bangsa', 'bahasa', 'budaya', 'agama'],
};
const dayIds = Object.keys(dayStops) as DayPlaceId[];
export type DayProgress = { visits: number; bestStars: number; last: string[]; segments: Record<string, Tally> };
export type GebuProgress = { version: 1; buttons: PlaceId[]; sekolah: SekolahProgress; days: Record<DayPlaceId, DayProgress> };
type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
const zero = (): Tally => ({ correct: 0, tries: 0 });
export const emptyTally = (): Record<StopId, Tally> => ({ jaga: zero(), bersih: zero(), hormat: zero(), peraturan: zero() });
export const freshDayTally = (id: DayPlaceId): Record<string, Tally> => Object.fromEntries(dayStops[id].map((s) => [s, zero()]));
const freshDay = (id: DayPlaceId): DayProgress => ({ visits: 0, bestStars: 0, last: [], segments: freshDayTally(id) });
export const emptyGebuProgress = (): GebuProgress => ({ version: 1, buttons: [], sekolah: { visits: 0, bestStars: 0, last: [], segments: emptyTally() }, days: { cermin: freshDay('cermin'), rumah: freshDay('rumah'), taman: freshDay('taman'), dataran: freshDay('dataran') } });
const whole = (n: unknown, max = 100000) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max ? n : 0);
const placeIds = places.map((p) => p.id);

export function parseGebuProgress(text: string): GebuProgress {
  const raw = JSON.parse(text);
  const p = emptyGebuProgress();
  if (raw?.version !== 1) return p;
  p.buttons = Array.isArray(raw.buttons) ? placeIds.filter((id) => raw.buttons.includes(id)) : [];
  const from = raw.sekolah;
  p.sekolah.visits = whole(from?.visits);
  p.sekolah.bestStars = whole(from?.bestStars, 3);
  p.sekolah.last = Array.isArray(from?.last) ? situations.map((s) => s.id).filter((id) => from.last.includes(id)) : [];
  for (const s of stops) {
    const tries = whole(from?.segments?.[s.id]?.tries), correct = whole(from?.segments?.[s.id]?.correct);
    if (correct <= tries) p.sekolah.segments[s.id] = { correct, tries };
  }
  for (const id of dayIds) {
    const d = raw.days?.[id], to = p.days[id];
    to.visits = whole(d?.visits);
    to.bestStars = whole(d?.bestStars, 3);
    to.last = Array.isArray(d?.last) ? d.last.filter((x: unknown): x is string => typeof x === 'string' && /^[a-z]{1,20}$/.test(x)).slice(0, 4) : [];
    for (const s of dayStops[id]) { const tries = whole(d?.segments?.[s]?.tries), correct = whole(d?.segments?.[s]?.correct); if (correct <= tries) to.segments[s] = { correct, tries }; }
  }
  return p;
}
function area(target?: StorageLike): StorageLike | null {
  if (target) return target;
  try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}
export function readGebuProgress(target?: StorageLike): GebuProgress {
  try { const text = area(target)?.getItem(GEBU_STORAGE_KEY); return text ? parseGebuProgress(text) : emptyGebuProgress(); } catch { return emptyGebuProgress(); }
}
function save(p: GebuProgress, target?: StorageLike): GebuProgress {
  try { area(target)?.setItem(GEBU_STORAGE_KEY, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(GEBU_EVENT)); } catch { /* storage blocked: the town still works */ }
  return p;
}
/** Sews one of the other places' buttons on the scarf and saves the day. */
export function recordOuting(id: DayPlaceId, result: { stars: number; situations: readonly string[]; segments: Record<string, Tally> }, target?: StorageLike): GebuProgress {
  const p = readGebuProgress(target), d = p.days[id];
  p.buttons = placeIds.filter((x) => x === id || p.buttons.includes(x));
  d.visits += 1;
  d.bestStars = Math.max(d.bestStars, Math.min(3, result.stars));
  d.last = [...result.situations];
  for (const s of dayStops[id]) d.segments[s] = { correct: d.segments[s].correct + result.segments[s].correct, tries: d.segments[s].tries + result.segments[s].tries };
  return save(p, target);
}
/** Sews the school's button on the scarf and saves the day. */
export function recordDay(result: { stars: number; situations: readonly string[]; segments: Record<StopId, Tally> }, target?: StorageLike): GebuProgress {
  const p = readGebuProgress(target), s = p.sekolah;
  p.buttons = placeIds.filter((id) => id === 'sekolah' || p.buttons.includes(id));
  s.visits += 1;
  s.bestStars = Math.max(s.bestStars, Math.min(3, result.stars));
  s.last = [...result.situations];
  for (const { id } of stops) s.segments[id] = { correct: s.segments[id].correct + result.segments[id].correct, tries: s.segments[id].tries + result.segments[id].tries };
  return save(p, target);
}
/** The whole town, for the subject's stamp on the Laluan Tahun 1 ticket. */
export const gebuTotals = (p: GebuProgress): { visits: number; stars: number } => ({ visits: p.sekolah.visits + dayIds.reduce((n, id) => n + p.days[id].visits, 0), stars: Math.max(p.sekolah.bestStars, ...dayIds.map((id) => p.days[id].bestStars)) });
/** One place's visits and best stars, whichever part of the progress it lives in. */
export const placeProgress = (p: GebuProgress, id: PlaceId): { visits: number; bestStars: number; segments: Record<string, Tally> } => (id === 'sekolah' ? p.sekolah : p.days[id]);
