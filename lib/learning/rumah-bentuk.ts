// Rumah Bentuk (Shape House): Pulau Nombor, topic 4.0 Ruang.
// Limits from the Dokumen Kurikulum: square, rectangle, triangle and circle only; features are sides, corners and
// curved sides only; no drawing. Triangles come in many forms on purpose.
import { bi, type Bi } from './lang';
import type { BusLevel } from './matematik';
import { between, pick, range, sample, shuffle, threeChoices, type Rand } from './rand';

export type Shape = 'sama' | 'tepat' | 'tiga' | 'bulat';
export const shapes: readonly Shape[] = ['sama', 'tepat', 'tiga', 'bulat'];
export const shapeName: Record<Shape, Bi> = { sama: bi('segi empat sama', 'square'), tepat: bi('segi empat tepat', 'rectangle'), tiga: bi('segi tiga', 'triangle'), bulat: bi('bulatan', 'circle') };
const plural = (s: Shape) => `${shapeName[s].en}s`;
export const features: Record<Shape, { sides: number; corners: number }> = { sama: { sides: 4, corners: 4 }, tepat: { sides: 4, corners: 4 }, tiga: { sides: 3, corners: 3 }, bulat: { sides: 0, corners: 0 } };

export const bentukLevels: readonly { level: BusLevel; name: Bi; detail: Bi; standards: string[] }[] = [
  { level: 1, name: bi('Nyalakan tingkap', 'Light the windows'), detail: bi('Kenal empat bentuk', 'Know the four shapes'), standards: ['4.1.1'] },
  { level: 2, name: bi('Batu lompat', 'Stepping stones'), detail: bi('Sambung pola bentuk', 'Carry on the shape pattern'), standards: ['4.1.2'] },
  { level: 3, name: bi('Gambar ajaib', 'Magic pictures'), detail: bi('Cari bentuk dalam gambar', 'Find shapes inside pictures'), standards: ['4.1.3'] },
];

/** form: which triangle or rectangle to draw, so a triangle is not always the same triangle. */
export type Pane = { shape: Shape; form: number; hue: number };
export const FORMS: Record<Shape, number> = { sama: 2, tepat: 3, tiga: 5, bulat: 2 };
export const WINDOWS = 9;
export type Ask = { by: 'nama'; shape: Shape } | { by: 'ciri'; corners: 0 | 3 | 4 };
export const fits = (shape: Shape, ask: Ask) => (ask.by === 'nama' ? shape === ask.shape : features[shape].corners === ask.corners);

export type ThingId = 'pinggan' | 'syiling' | 'biskut' | 'tangan' | 'pintu' | 'sampul' | 'bendera' | 'sandwic';
export const things: Record<ThingId, { shape: Shape; name: Bi }> = {
  pinggan: { shape: 'bulat', name: bi('pinggan', 'plate') }, syiling: { shape: 'bulat', name: bi('duit syiling', 'coin') },
  biskut: { shape: 'sama', name: bi('biskut', 'cracker') }, tangan: { shape: 'sama', name: bi('sapu tangan', 'handkerchief') },
  pintu: { shape: 'tepat', name: bi('pintu', 'door') }, sampul: { shape: 'tepat', name: bi('sampul surat', 'envelope') },
  bendera: { shape: 'tiga', name: bi('bendera kecil', 'little flag') }, sandwic: { shape: 'tiga', name: bi('sandwic', 'sandwich') },
};

/** A picture made of flat pieces on a 200 by 160 board. Counts come from this list, never from a typed number. */
export type Piece = { s: 'bulat'; c: [number, number, number]; hue: number } | { s: 'sama' | 'tepat'; b: [number, number, number, number]; hue: number } | { s: 'tiga'; p: [number, number, number, number, number, number]; hue: number };
export type PictureId = 'roket' | 'kucing' | 'bot' | 'lori' | 'ikan' | 'robot';
export const pictures: Record<PictureId, { name: Bi; pieces: Piece[] }> = {
  roket: { name: bi('roket', 'rocket'), pieces: [
    { s: 'tiga', p: [76, 44, 124, 44, 100, 6], hue: 0 }, { s: 'tepat', b: [76, 46, 48, 84], hue: 1 }, { s: 'tiga', p: [74, 92, 74, 130, 44, 130], hue: 2 }, { s: 'tiga', p: [126, 92, 126, 130, 156, 130], hue: 2 },
    { s: 'bulat', c: [100, 66, 13], hue: 3 }, { s: 'bulat', c: [100, 100, 13], hue: 4 }, { s: 'tiga', p: [84, 132, 116, 132, 100, 156], hue: 3 }] },
  kucing: { name: bi('kucing', 'cat'), pieces: [
    { s: 'tiga', p: [64, 38, 92, 38, 68, 8], hue: 2 }, { s: 'tiga', p: [108, 38, 136, 38, 132, 8], hue: 2 }, { s: 'sama', b: [64, 40, 72, 72], hue: 3 }, { s: 'bulat', c: [84, 66, 9], hue: 1 }, { s: 'bulat', c: [116, 66, 9], hue: 1 },
    { s: 'tiga', p: [92, 82, 108, 82, 100, 94], hue: 0 }, { s: 'tepat', b: [72, 114, 20, 40], hue: 4 }, { s: 'tepat', b: [108, 114, 20, 40], hue: 4 }] },
  bot: { name: bi('bot layar', 'sailing boat'), pieces: [
    { s: 'tiga', p: [98, 10, 98, 92, 40, 92], hue: 0 }, { s: 'tiga', p: [112, 26, 112, 92, 156, 92], hue: 3 }, { s: 'tepat', b: [101, 6, 8, 94], hue: 2 }, { s: 'tepat', b: [44, 102, 112, 36], hue: 1 },
    { s: 'bulat', c: [72, 120, 9], hue: 3 }, { s: 'bulat', c: [100, 120, 9], hue: 3 }, { s: 'bulat', c: [128, 120, 9], hue: 3 }, { s: 'bulat', c: [176, 26, 16], hue: 3 }] },
  lori: { name: bi('lori', 'lorry'), pieces: [
    { s: 'tepat', b: [14, 36, 108, 72], hue: 4 }, { s: 'sama', b: [126, 56, 52, 52], hue: 0 }, { s: 'sama', b: [140, 64, 24, 24], hue: 1 }, { s: 'sama', b: [26, 58, 26, 26], hue: 3 }, { s: 'sama', b: [82, 58, 26, 26], hue: 3 },
    { s: 'bulat', c: [44, 126, 16], hue: 2 }, { s: 'bulat', c: [92, 126, 16], hue: 2 }, { s: 'bulat', c: [152, 126, 16], hue: 2 }] },
  ikan: { name: bi('ikan', 'fish'), pieces: [
    { s: 'bulat', c: [92, 84, 44], hue: 1 }, { s: 'tiga', p: [138, 84, 180, 50, 180, 118], hue: 0 }, { s: 'tiga', p: [70, 38, 114, 38, 104, 10], hue: 2 }, { s: 'bulat', c: [74, 72, 9], hue: 3 },
    { s: 'tiga', p: [96, 76, 96, 104, 122, 90], hue: 3 }, { s: 'bulat', c: [26, 52, 9], hue: 4 }, { s: 'bulat', c: [20, 26, 7], hue: 4 }] },
  robot: { name: bi('robot', 'robot'), pieces: [
    { s: 'tiga', p: [88, 18, 112, 18, 100, 2], hue: 0 }, { s: 'sama', b: [78, 20, 44, 44], hue: 1 }, { s: 'bulat', c: [90, 38, 6], hue: 3 }, { s: 'bulat', c: [110, 38, 6], hue: 3 }, { s: 'sama', b: [70, 66, 60, 60], hue: 4 },
    { s: 'tepat', b: [44, 70, 22, 48], hue: 2 }, { s: 'tepat', b: [134, 70, 22, 48], hue: 2 }, { s: 'tepat', b: [74, 128, 18, 30], hue: 2 }, { s: 'tepat', b: [108, 128, 18, 30], hue: 2 }, { s: 'tiga', p: [84, 112, 116, 112, 100, 84], hue: 3 }] },
};
export const countIn = (id: PictureId, shape: Shape) => pictures[id].pieces.filter((p) => p.s === shape).length;

/** Two pieces that a child could push together. tt: two halves of a square cut corner to corner; rr: two halves cut straight. */
export type Pair = 'tt' | 'rr' | 'ss' | 'cc' | 'sc' | 'tc';
export const pairs: Record<Pair, readonly [Shape, Shape]> = { tt: ['tiga', 'tiga'], rr: ['tepat', 'tepat'], ss: ['sama', 'sama'], cc: ['bulat', 'bulat'], sc: ['sama', 'bulat'], tc: ['tiga', 'bulat'] };
export type BuildTarget = 'sama' | 'tepat' | 'tiga';
/** `no` lists only pairs that can never make the target, however they are turned. */
export const builds: Record<BuildTarget, { yes: Pair[]; no: Pair[] }> = { sama: { yes: ['tt', 'rr'], no: ['ss', 'cc', 'sc', 'tc'] }, tepat: { yes: ['ss'], no: ['cc', 'sc', 'tc'] }, tiga: { yes: ['tt'], no: ['ss', 'rr', 'cc', 'sc', 'tc'] } };

export type BentukRound =
  | { kind: 'nyala'; code: '4.1.1'; ask: Ask; panes: Pane[] }
  | { kind: 'objek'; code: '4.1.1'; shape: Shape; options: ThingId[]; answer: ThingId }
  | { kind: 'pola'; code: '4.1.2'; row: Shape[]; gaps: number[]; tray: Shape[] }
  | { kind: 'kira'; code: '4.1.3'; picture: PictureId; shape: Shape; answer: number; choices: number[] }
  | { kind: 'bina'; code: '4.1.3'; target: BuildTarget; options: Pair[]; answer: Pair };
export const ROUNDS_PER_VISIT = 5;
export const PATH = 8;

function windowRound(ask: Ask, rand: Rand): BentukRound {
  const yes = shapes.filter((s) => fits(s, ask)), no = shapes.filter((s) => !fits(s, ask));
  const count = between(rand, 3, 4);
  // Every shape that fits appears at least once, and so does every shape that does not.
  const chosen = [...range(0, count - 1).map((i) => yes[i % yes.length]), ...range(0, WINDOWS - count - 1).map((i) => no[i % no.length])];
  const start = between(rand, 0, 4);
  return { kind: 'nyala', code: '4.1.1', ask, panes: shuffle(chosen.map((shape, i) => ({ shape, form: (start + i) % FORMS[shape], hue: between(rand, 0, 4) })), rand) };
}
function thingRound(shape: Shape, rand: Rand): BentukRound {
  const ids = Object.keys(things) as ThingId[];
  const answer = pick(ids.filter((t) => things[t].shape === shape), rand);
  const others = sample(shapes.filter((s) => s !== shape), 2, rand).map((s) => pick(ids.filter((t) => things[t].shape === s), rand));
  return { kind: 'objek', code: '4.1.1', shape, answer, options: shuffle([answer, ...others], rand) };
}
const units = ['AB', 'ABC', 'AAB', 'ABB', 'AABB'];
function pathRound(unit: string, gapCount: number, rand: Rand): BentukRound {
  const used = sample(shapes, 3, rand);
  const row = range(0, PATH - 1).map((i) => used['ABC'.indexOf(unit[i % unit.length])]);
  // Either the end of the path is missing, or one stone in the middle has sunk.
  const gaps = gapCount === 1 ? [between(rand, unit.length, PATH - 2)] : range(PATH - gapCount, PATH - 1);
  const spare = shapes.find((s) => !row.includes(s))!;
  return { kind: 'pola', code: '4.1.2', row, gaps, tray: shuffle([...Array.from(new Set(row)), spare], rand) };
}
function countRound(picture: PictureId, rand: Rand): BentukRound {
  const shape = pick(shapes.filter((s) => countIn(picture, s) > 0), rand), answer = countIn(picture, shape);
  return { kind: 'kira', code: '4.1.3', picture, shape, answer, choices: threeChoices(answer, shuffle([answer + 1, answer - 1, answer + 2], rand), (n) => n >= 1, rand).sort((a, b) => a - b) };
}
function buildRound(target: BuildTarget, rand: Rand): BentukRound {
  const answer = pick(builds[target].yes, rand);
  return { kind: 'bina', code: '4.1.3', target, answer, options: shuffle([answer, ...sample(builds[target].no, 2, rand)], rand) };
}

/** One visit: five rounds. */
export function bentukVisit(level: BusLevel, rand: Rand = Math.random): BentukRound[] {
  if (level === 1) {
    const [a, b, c, d] = shuffle(shapes, rand);
    return [windowRound({ by: 'nama', shape: a }, rand), windowRound({ by: 'nama', shape: b }, rand), thingRound(c, rand), windowRound({ by: 'ciri', corners: pick([0, 3, 4] as const, rand) }, rand), thingRound(d, rand)];
  }
  if (level === 2) { const [c, d] = sample(units.slice(2), 2, rand); return [pathRound('AB', 1, rand), pathRound('AB', 2, rand), pathRound('ABC', pick([1, 2], rand), rand), pathRound(c, 1, rand), pathRound(d, 2, rand)]; }
  const [p, q, r] = sample(Object.keys(pictures) as PictureId[], 3, rand), [t, u] = sample(['sama', 'tepat', 'tiga'] as const, 2, rand);
  return [countRound(p, rand), buildRound(t, rand), countRound(q, rand), buildRound(u, rand), countRound(r, rand)];
}

export function bentukPrompt(r: BentukRound): Bi {
  switch (r.kind) {
    case 'nyala':
      if (r.ask.by === 'nama') return r.ask.shape === 'tepat'
        ? bi('Nyalakan semua tingkap segi empat tepat: dua sisi panjang, dua sisi pendek.', 'Light up all the rectangle windows: two long sides, two short sides.')
        : bi(`Nyalakan semua tingkap ${shapeName[r.ask.shape].ms}.`, `Light up all the ${shapeName[r.ask.shape].en} windows.`);
      return r.ask.corners === 0 ? bi('Nyalakan semua tingkap yang tiada bucu.', 'Light up all the windows with no corners.') : bi(`Nyalakan semua tingkap yang ada ${r.ask.corners} sisi dan ${r.ask.corners} bucu.`, `Light up all the windows with ${r.ask.corners} sides and ${r.ask.corners} corners.`);
    case 'objek': return bi(`Benda mana berbentuk ${shapeName[r.shape].ms}?`, `Which thing is shaped like a ${shapeName[r.shape].en}?`);
    case 'pola': return r.gaps.length > 1 ? bi('Batu di hujung sudah hilang! Sambung polanya supaya kucing boleh lalu.', 'The last stones are missing! Carry on the pattern so the cat can cross.') : bi('Satu batu sudah tenggelam! Batu apa yang hilang?', 'One stone has sunk! Which stone is missing?');
    case 'kira': return bi(`Ada berapa keping ${shapeName[r.shape].ms} pada ${pictures[r.picture].name.ms} ini?`, `How many ${shapeName[r.shape].en} pieces are in this ${pictures[r.picture].name.en}?`);
    case 'bina': return bi(`Dua keping mana boleh dicantum jadi ${shapeName[r.target].ms}?`, `Which two pieces fit together to make a ${shapeName[r.target].en}?`);
  }
}
/** picked: the shape the child has just tapped, when there is one. */
export function bentukHint(r: BentukRound, picked?: Shape): Bi {
  switch (r.kind) {
    case 'nyala': {
      if (!picked) return bi('Cari lagi!', 'Keep looking!');
      if (r.ask.by === 'nama' && r.ask.shape === 'tepat' && picked === 'sama') return bi('Zzz… Yang ini segi empat sama. Semua sisinya sama panjang.', 'Zzz… This one is a square. All its sides are the same length.');
      if (r.ask.by === 'nama' && r.ask.shape === 'sama' && picked === 'tepat') return bi('Zzz… Yang ini segi empat tepat. Sisinya tidak sama panjang.', 'Zzz… This one is a rectangle. Its sides are not all the same length.');
      return picked === 'bulat' ? bi('Zzz… Yang ini bulatan. Tiada bucu langsung!', 'Zzz… This one is a circle. No corners at all!') : bi(`Zzz… Yang ini ada ${features[picked].corners} bucu.`, `Zzz… This one has ${features[picked].corners} corners.`);
    }
    case 'objek': return r.shape === 'bulat' ? bi('Hihi, cari benda yang tiada bucu.', 'Hee hee, look for the thing with no corners.') : bi(`Hihi, cari yang ada ${features[r.shape].corners} bucu${r.shape === 'sama' ? ' dan semua sisi sama panjang' : r.shape === 'tepat' ? ', dua sisi panjang dan dua sisi pendek' : ''}.`, `Hee hee, look for ${features[r.shape].corners} corners${r.shape === 'sama' ? ' and sides that are all the same length' : r.shape === 'tepat' ? ', two long sides and two short sides' : ''}.`);
    case 'pola': return bi('Kecebur! Sebut nama batu satu demi satu dari mula.', 'Splash! Say the stones out loud from the start.');
    case 'kira': return bi('Eh, ada yang bersembunyi! Leraikan gambar, kemudian bilang.', 'Oh, one is hiding! Take the picture apart, then count.');
    case 'bina': return bi('Alamak, tak muat! Bayangkan dua keping itu dirapatkan.', 'Oops, that won’t fit! Imagine pushing the two pieces together.');
  }
}
export function bentukFact(r: BentukRound): Bi {
  switch (r.kind) {
    case 'nyala': {
      const n = r.panes.filter((p) => fits(p.shape, r.ask)).length;
      if (r.ask.by === 'ciri') return r.ask.corners === 0 ? bi('Bulatan tiada bucu', 'A circle has no corners') : r.ask.corners === 3 ? bi('Segi tiga ada 3 sisi dan 3 bucu', 'A triangle has 3 sides and 3 corners') : bi('Kedua-dua jenis segi empat ada 4 sisi dan 4 bucu', 'Squares and rectangles both have 4 sides and 4 corners');
      return bi(`${n} tingkap ${shapeName[r.ask.shape].ms}`, `${n} ${shapeName[r.ask.shape].en} windows`);
    }
    case 'objek': { const n = things[r.answer].name, s = shapeName[r.shape]; return bi(`${n.ms[0].toUpperCase()}${n.ms.slice(1)} ini berbentuk ${s.ms}`, `This ${n.en} is shaped like a ${s.en}`); }
    case 'pola': { const names = (l: 'ms' | 'en') => r.gaps.map((g) => shapeName[r.row[g]][l]); return bi(`Batu yang hilang: ${names('ms').join(', ')}`, `Missing: ${names('en').join(', ')}`); }
    case 'kira': return bi(`${r.answer} keping ${shapeName[r.shape].ms}`, `${r.answer} ${r.answer === 1 ? shapeName[r.shape].en : plural(r.shape)}`);
    case 'bina': { const s = pairs[r.answer][0]; return bi(`2 ${shapeName[s].ms} jadi 1 ${shapeName[r.target].ms}`, `2 ${plural(s)} make 1 ${shapeName[r.target].en}`); }
  }
}
