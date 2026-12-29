// Misi Tahun 2: the rocket hub. One planet per KSSR (Semakan 2017) Year 2 SK subject; each open planet leads to
// that subject's world. Tahun 2 has its own hub and worlds on purpose, so nobody mixes them up with Tahun 1
// (the train map, KP2027). KP2027 only reaches Tahun 2 in 2028; check every standard again then.
import { malaysiaCurriculumPath } from './curriculum';
import { bi, type Bi } from './lang';

export const misiPath = malaysiaCurriculumPath + '/primary/tahun-2';
export const kilangPath = misiPath + '/matematik';
export const makmalPath = misiPath + '/sains';
export const pustakaPath = misiPath + '/bahasa-melayu';
export const sarkasPath = misiPath + '/bahasa-inggeris';
export const botPath = misiPath + '/pendidikan-moral';
export const ninjaPath = misiPath + '/jasmani-kesihatan';
export const tamanPath = misiPath + '/pendidikan-islam';

export type PlanetId = 'mat' | 'sn' | 'bm' | 'bi' | 'pi' | 'pm' | 'pj';
export type Planet = {
  id: PlanetId;
  subject: Bi; // the subject's official Malay name, and our English name for it
  world: Bi;
  text: Bi;
  route?: string; // open planets only
  /** Where the planet sits: x and top y in the 1000 x 600 sky, and in the 360 x 1190 phone sky. */
  wide: readonly [number, number]; phone: readonly [number, number];
};

const phoneSpot = (i: number) => [i % 2 ? 258 : 102, 150 + i * 146] as const;
export const planets: readonly Planet[] = [
  { id: 'mat', subject: bi('Matematik', 'Mathematics'), world: bi('Kilang Coklat', 'Chocolate Factory'), text: bi('Kira, darab dan potong coklat.', 'Count, multiply and cut chocolate.'), route: kilangPath, wide: [165, 190], phone: phoneSpot(0) },
  { id: 'sn', subject: bi('Sains', 'Science'), world: bi('Makmal Cipta', 'Inventor’s Lab'), text: bi('Bina, uji dan lihat apa jadi.', 'Build it, test it, see what happens.'), route: makmalPath, wide: [355, 40], phone: phoneSpot(1) },
  { id: 'bm', subject: bi('Bahasa Melayu', 'Malay Language'), world: bi('Perpustakaan Ajaib', 'Magic Library'), text: bi('Buka buku, masuk ke dalam cerita.', 'Open a book and step into the story.'), route: pustakaPath, wide: [550, 185], phone: phoneSpot(2) },
  { id: 'bi', subject: bi('Bahasa Inggeris', 'English'), world: bi('The Big Top', 'The Big Top'), text: bi('Sertai sarkas dan tunjuk kebolehan kamu.', 'Join the circus and show what you can do.'), route: sarkasPath, wide: [750, 40], phone: phoneSpot(3) },
  { id: 'pi', subject: bi('Pendidikan Islam', 'Islamic Education'), world: bi('Taman Rama-rama', 'Butterfly Garden'), text: bi('Adab, amanah dan Jawi di taman bunga.', 'Manners, trust and Jawi among the flowers.'), route: tamanPath, wide: [872, 262], phone: phoneSpot(4) },
  { id: 'pm', subject: bi('Pendidikan Moral', 'Moral Education'), world: bi('Bot Memerang', 'The Otters’ Boat'), text: bi('Bantu keluarga memerang di atas bot.', 'Help the otter family on their boat.'), route: botPath, wide: [672, 390], phone: phoneSpot(5) },
  { id: 'pj', subject: bi('Jasmani dan Kesihatan', 'PE and Health'), world: bi('Kem Ninja', 'Ninja Camp'), text: bi('Lompat, imbang dan jaga badan.', 'Jump, balance and look after your body.'), route: ninjaPath, wide: [415, 392], phone: phoneSpot(6) },
];
export const openPlanets = planets.filter((p) => p.route);

/** Where the rocket waits before a planet is picked. */
export const LAUNCH = { wide: [95, 505], phone: [180, 62] } as const;
/** Where the rocket stops beside planet `i`: clear of every planet name, tilted towards the planet. */
export function rocketSpot(i: number | null) {
  if (i === null) return { wide: [...LAUNCH.wide], phone: [...LAUNCH.phone], wideTurn: 20, phoneTurn: 0 };
  const p = planets[i];
  const wideSide = ['mat', 'pi', 'pm'].includes(p.id) ? -1 : 1, phoneSide = p.phone[0] < 180 ? 1 : -1;
  const drop = p.id === 'bm' ? 80 : ['pi', 'pm', 'pj'].includes(p.id) ? 50 : 22; // below the names of the planets above
  return { wide: [p.wide[0] + wideSide * 94, p.wide[1] + drop], phone: [p.phone[0] + phoneSide * 88, p.phone[1] + 70], wideTurn: wideSide * -28, phoneTurn: phoneSide * -28 };
}
/** A smooth dotted flight path from the launch pad through the middle of every planet. */
export function flightPath(view: 'wide' | 'phone'): string {
  const r = view === 'wide' ? 62 : 50;
  const pts = [LAUNCH[view], ...planets.map((p) => [p[view][0], p[view][1] + r] as const)];
  const n = (v: number) => Math.round(v * 10) / 10;
  return pts.slice(0, -1).reduce((d, b, i) => {
    const a = pts[i - 1] ?? b, c = pts[i + 1], e = pts[i + 2] ?? c;
    return `${d}C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${c[0]} ${c[1]}`;
  }, `M${pts[0][0]} ${pts[0][1]}`);
}

// ---- Progress for all of Tahun 2, on this device only and apart from every Tahun 1 key ----
export const TAHUN2_STORAGE_KEY = 'zalea-tahun2-v1';
export const TAHUN2_EVENT = 'zalea-tahun2-progress-changed';
/** Each room or game, the planet it belongs to, and the learning standards it can record. */
export const games = {
  gudang: { planet: 'mat', codes: ['1.1.1', '1.4.2', '1.6.1', '1.7.2'] },
  tong: { planet: 'mat', codes: ['2.1.1', '2.1.2', '2.2.1', '2.2.2'] },
  dulang: { planet: 'mat', codes: ['2.3.1', '2.3.2', '2.4.1', '2.4.2'] },
  meja: { planet: 'mat', codes: ['3.1.1', '3.1.3', '3.1.5', '3.2.1', '3.2.4', '3.2.6', '3.3.1'] },
  kedai: { planet: 'mat', codes: ['4.1.2', '4.2.1', '4.2.2', '4.3.1', '4.4.1', '4.5.1'] },
  jam: { planet: 'mat', codes: ['5.1.2', '5.1.3', '5.2.1'] },
  dapur: { planet: 'mat', codes: ['6.1.1', '6.1.2', '6.2.1', '6.2.2', '6.3.1', '6.3.2'] },
  kotak: { planet: 'mat', codes: ['7.1.1', '7.1.2', '7.1.3', '7.2.1'] },
  carta: { planet: 'mat', codes: ['8.1.1', '8.2.1', '8.3.1'] },
  alat: { planet: 'sn', codes: ['1.1.3', '1.2.4', '1.2.5', '2.1.1'] },
  besar: { planet: 'sn', codes: ['3.1.2', '3.1.3', '3.1.4', '3.1.5'] },
  haiwan: { planet: 'sn', codes: ['4.1.2', '4.1.3', '4.1.4', '4.1.5', '4.1.6'] },
  kebun: { planet: 'sn', codes: ['5.1.2', '5.1.4', '5.1.5'] },
  bayang: { planet: 'sn', codes: ['6.1.1', '6.1.2', '6.1.3', '6.1.4'] },
  litar: { planet: 'sn', codes: ['7.1.1', '7.1.2', '7.1.3', '7.1.4', '7.1.6'] },
  campur: { planet: 'sn', codes: ['8.1.2', '8.1.3', '8.1.4'] },
  air: { planet: 'sn', codes: ['9.1.1', '9.1.2', '9.1.4'] },
  angin: { planet: 'sn', codes: ['9.2.2', '9.2.3', '9.2.4'] },
  bina: { planet: 'sn', codes: ['10.1.2', '10.1.3', '10.1.5'] },
  dengar: { planet: 'bm', codes: ['1.1.1', '1.1.2', '1.1.3'] },
  eja: { planet: 'bm', codes: ['3.2.1', '3.2.4', '3.3.2'] },
  nama: { planet: 'bm', codes: ['5.1.1'] },
  sifat: { planet: 'bm', codes: ['5.1.2', '5.1.3'] },
  tugas: { planet: 'bm', codes: ['5.1.4'] },
  imbuhan: { planet: 'bm', codes: ['5.2.1', '5.2.2', '5.2.3'] },
  ayat: { planet: 'bm', codes: ['5.3.1', '5.3.2'] },
  cerita: { planet: 'bm', codes: ['2.2.1', '2.3.1'] },
  pantun: { planet: 'bm', codes: ['4.1.1', '4.2.1', '4.2.3', '4.3.1'] },
  tulis: { planet: 'bm', codes: ['3.2.2', '3.2.3', '3.3.1', '3.3.2'] },
  sounds: { planet: 'bi', codes: ['1.1.1', '3.1.2'] },
  blend: { planet: 'bi', codes: ['3.1.3', '3.1.4'] },
  ring: { planet: 'bi', codes: ['1.2.1', '1.2.3', '1.2.4'] },
  trunk: { planet: 'bi', codes: ['2.1.5', '3.2.2', '4.2.4'] },
  acts: { planet: 'bi', codes: ['2.1.4', '4.2.2'] },
  caravan: { planet: 'bi', codes: ['2.1.5', '3.2.1', '3.2.2', '3.2.4'] },
  tour: { planet: 'bi', codes: ['3.2.4'] },
  diary: { planet: 'bi', codes: ['2.1.2', '3.2.2', '4.2.1'] },
  poster: { planet: 'bi', codes: ['4.2.3', '4.2.5', '4.3.1', '4.3.3'] },
  drums: { planet: 'bi', codes: ['5.1.2', '5.2.1', '5.3.1'] },
  piknik: { planet: 'pi', codes: ['5.1.1', '5.1.3', '5.1.4'] },
  bangku: { planet: 'pi', codes: ['5.2.1', '5.2.3', '5.2.4'] },
  titip: { planet: 'pi', codes: ['4.2.1', '4.2.3'] },
  sedia: { planet: 'pi', codes: ['3.2.2', '3.2.4'] },
  ulat: { planet: 'pi', codes: ['6.1.1', '6.1.2'] },
  sayap: { planet: 'pi', codes: ['6.2.1', '6.2.2'] },
  denai: { planet: 'pi', codes: ['6.3.1', '6.3.2'] },
  hening: { planet: 'pm', codes: ['1.1', '1.2', '1.3'] },
  bantu: { planet: 'pm', codes: ['2.1', '2.2', '2.3', '11.1', '11.2', '11.3'] },
  jadual: { planet: 'pm', codes: ['3.1', '3.2', '3.3'] },
  kata: { planet: 'pm', codes: ['4.1', '4.2', '4.3', '5.1', '5.2', '5.3'] },
  keluarga: { planet: 'pm', codes: ['6.1', '6.2', '6.3', '7.1', '7.2', '7.3'] },
  kongsi: { planet: 'pm', codes: ['8.1', '8.2', '8.3'] },
  berani: { planet: 'pm', codes: ['9.1', '9.2', '9.3', '10.1', '10.2', '10.3'] },
  tarik: { planet: 'pm', codes: ['12.1', '12.2', '12.3'] },
  pasar: { planet: 'pm', codes: ['13.1', '13.2', '13.3'] },
  gilir: { planet: 'pm', codes: ['14.1', '14.2', '14.3'] },
  stor: { planet: 'pj', codes: ['PJ 5.1.1', 'PJ 5.1.2', 'PJ 5.1.3', 'PJ 5.1.5', 'PJ 5.2.3', 'PJ 5.4.3'] },
  api: { planet: 'pj', codes: ['PJ 4.1.1', 'PJ 4.1.2', 'PJ 4.1.3', 'PJ 4.1.4', 'PJ 4.2.2', 'PJ 4.3.1', 'PJ 4.4.2'] },
  lompat: { planet: 'pj', codes: ['PJ 2.1.3', 'PJ 2.2.1', 'PJ 2.2.2', 'PJ 2.2.3'] },
  imbang: { planet: 'pj', codes: ['PJ 2.5.2', 'PJ 2.6.1', 'PJ 2.6.2'] },
  bola: { planet: 'pj', codes: ['PJ 2.3.1', 'PJ 2.3.2', 'PJ 2.3.3'] },
  rentak: { planet: 'pj', codes: ['PJ 2.1.2', 'PJ 2.4.1', 'PJ 2.4.2'] },
  harta: { planet: 'pj', codes: ['PJ 2.1.1', 'PJ 2.10.1', 'PJ 2.10.2', 'PJ 2.10.3'] },
  rehat: { planet: 'pj', codes: ['PK 1.1.1', 'PK 1.1.2', 'PK 1.1.3'] },
  hati: { planet: 'pj', codes: ['PK 3.1.1', 'PK 3.1.2', 'PK 4.1.2', 'PK 5.1.2'] },
  sihat: { planet: 'pj', codes: ['PK 6.1.2', 'PK 8.1.1'] },
  jaga: { planet: 'pj', codes: ['PK 7.1.1', 'PK 7.1.2', 'PK 9.1.1', 'PK 9.1.2'] },
} as const satisfies Record<string, { planet: PlanetId; codes: readonly string[] }>;
export type GameId = keyof typeof games;
export type Level = 1 | 2 | 3;
export type Answer = { code: string; correct: boolean };
export type Tally = { correct: number; tries: number };
export type GameProgress = { stars: Partial<Record<Level, number>>; standards: Record<string, Tally>; plays: number };
export type Tahun2Progress = { version: 1; games: Partial<Record<GameId, GameProgress>> };
type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

export const emptyTahun2 = (): Tahun2Progress => ({ version: 1, games: {} });
const whole = (v: unknown, max: number): v is number => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= max;
export function parseTahun2(text: string): Tahun2Progress {
  const raw = JSON.parse(text), out = emptyTahun2();
  if (raw?.version !== 1) return out;
  for (const id of Object.keys(games) as GameId[]) {
    const g = raw.games?.[id];
    if (!g || typeof g !== 'object') continue;
    const clean: GameProgress = { stars: {}, standards: {}, plays: whole(g.plays, 1e6) ? g.plays : 0 };
    for (const l of [1, 2, 3] as const) if (whole(g.stars?.[l], 3) && g.stars[l] > 0) clean.stars[l] = g.stars[l];
    for (const code of games[id].codes) { const t = g.standards?.[code]; if (whole(t?.tries, 1e6) && whole(t?.correct, t.tries)) clean.standards[code] = { correct: t.correct, tries: t.tries }; }
    out.games[id] = clean;
  }
  return out;
}
function area(target?: StorageLike): StorageLike | null {
  if (target) return target; try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}
export function readTahun2(target?: StorageLike): Tahun2Progress {
  try { const text = area(target)?.getItem(TAHUN2_STORAGE_KEY); return text ? parseTahun2(text) : emptyTahun2(); } catch { return emptyTahun2(); }
}
/** Saves one finished game: the best stars for its level and the answers for each learning standard. */
export function recordGame(id: GameId, level: Level, stars: number, answers: readonly Answer[], target?: StorageLike): Tahun2Progress {
  const p = readTahun2(target), g = p.games[id] ?? { stars: {}, standards: {}, plays: 0 }, codes: readonly string[] = games[id].codes;
  g.stars[level] = Math.max(g.stars[level] ?? 0, stars);
  for (const a of answers) { if (!codes.includes(a.code)) continue; const t = g.standards[a.code] ?? { correct: 0, tries: 0 }; t.tries++; if (a.correct) t.correct++; g.standards[a.code] = t; }
  g.plays++;
  p.games[id] = g;
  try { area(target)?.setItem(TAHUN2_STORAGE_KEY, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(TAHUN2_EVENT)); } catch { /* progress is a convenience */ }
  return p;
}
export const gameStars = (g?: GameProgress) => Object.values(g?.stars ?? {}).reduce<number>((n, s) => n + (s ?? 0), 0);
/** The planets with a badge: at least one game there has been finished. */
export function badges(p: Tahun2Progress): PlanetId[] {
  const won = new Set((Object.keys(games) as GameId[]).filter((id) => p.games[id]?.plays).map((id) => games[id].planet as PlanetId));
  return planets.filter((x) => won.has(x.id)).map((x) => x.id);
}
export const starsFor = (slips: number): 1 | 2 | 3 => (slips === 0 ? 3 : slips <= 2 ? 2 : 1);
