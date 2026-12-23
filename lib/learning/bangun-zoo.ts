// Bangun, Zoo!: Jojo the orang utan mimes an animal, the child guesses it, copies it on a count of four, then answers
// one riddle about the movement. Eight animals, two for each of four movement ideas; one morning uses one of each.
// Every movement is done on the spot, needs no equipment and has a seated way. No jumps, rolls or headstands.
import type { AnimalId } from './zoo-gerak-geri';

// ---- Jojo's body. A pose says where the hips, hands and feet are; elbows and knees are worked out from that.
export type Pt = readonly [number, number];
export type Pose = { hip: Pt; tilt: number; neck: number; lh: Pt; rh: Pt; lf: Pt; rf: Pt };
export const FLOOR = 286; // where the middle of a foot rests, in the 300 x 300 picture
export const ARM = 50, LEG = 42, TORSO = 68;
/** Front: facing the child. Side: facing right. */
export type View = 'front' | 'side';
export type Bones = { shoulder: Pt; head: Pt; arms: [Pt, Pt, Pt][]; legs: [Pt, Pt, Pt][] };

const rad = (d: number) => (d * Math.PI) / 180;
const up = (from: Pt, deg: number, len: number): Pt => [from[0] + Math.sin(rad(deg)) * len, from[1] - Math.cos(rad(deg)) * len];

/** Two-bone reach: the joint between a and b on the side that `prefer` points to, and the end the limb really gets to. */
export function reach(a: Pt, b: Pt, len: number, prefer: Pt): [Pt, Pt, Pt] {
  const dx = b[0] - a[0], dy = b[1] - a[1], far = Math.hypot(dx, dy) || 0.001, d = Math.min(far, len * 2 - 0.5);
  const ux = dx / far, uy = dy / far, h = Math.sqrt(len * len - (d / 2) * (d / 2));
  const side = -uy * prefer[0] + ux * prefer[1] >= 0 ? 1 : -1;
  return [a, [a[0] + (ux * d) / 2 - uy * h * side, a[1] + (uy * d) / 2 + ux * h * side], [a[0] + ux * d, a[1] + uy * d]];
}

export function bones(p: Pose, view: View, elbow?: Pt): Bones {
  const shoulder = up(p.hip, p.tilt, TORSO), head = up(shoulder, p.neck, 44);
  const wide = view === 'front' ? 33 : 7, hips = view === 'front' ? 17 : 7, c = Math.cos(rad(p.tilt)), s = Math.sin(rad(p.tilt));
  const at = (o: Pt, w: number): Pt => [o[0] + w * c, o[1] + w * s];
  const arm = (w: number, hand: Pt): [Pt, Pt, Pt] => reach(at(shoulder, w), hand, ARM, elbow ?? (view === 'front' ? [Math.sign(w), 0.05] : [-1, 0.4]));
  const leg = (w: number, foot: Pt): [Pt, Pt, Pt] => reach(at(p.hip, w), foot, LEG, view === 'front' ? [Math.sign(w), 0] : [1, -0.2]);
  return { shoulder, head, arms: [arm(-wide, p.lh), arm(wide, p.rh)], legs: [leg(-hips, p.lf), leg(hips, p.rf)] };
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixPt = (a: Pt, b: Pt, t: number): Pt => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
export function blend(a: Pose, b: Pose, t: number): Pose {
  return { hip: mixPt(a.hip, b.hip, t), tilt: mix(a.tilt, b.tilt, t), neck: mix(a.neck, b.neck, t), lh: mixPt(a.lh, b.lh, t), rh: mixPt(a.rh, b.rh, t), lf: mixPt(a.lf, b.lf, t), rf: mixPt(a.rf, b.rf, t) };
}

export const ready: Pose = { hip: [150, 205], tilt: 0, neck: 0, lh: [98, 226], rh: [202, 226], lf: [130, FLOOR], rf: [170, FLOOR] };
export const sit: Pose = { hip: [150, 230], tilt: 0, neck: 0, lh: [118, 238], rh: [182, 238], lf: [122, FLOOR], rf: [178, FLOOR] };
export const wave: readonly Pose[] = [{ ...ready, rh: [226, 66], neck: 4 }, { ...ready, rh: [198, 56], neck: -4 }];
export const cheer: readonly Pose[] = [{ ...ready, lh: [66, 62], rh: [234, 62] }, { ...ready, hip: [150, 212], lh: [54, 104], rh: [246, 104] }];
const st = (o: Partial<Pose>): Pose => ({ ...ready, ...o });
const si = (o: Partial<Pose>): Pose => ({ ...sit, ...o });

/** One way of doing a movement: four poses, one per count, and what to do in a few words. */
export type Way = { view: View; elbow?: Pt; poses: readonly [Pose, Pose, Pose, Pose]; cue: string };
export type IdeaId = 'tapak' | 'aras' | 'daya' | 'laju';
export type Answer = '1' | '2' | '4' | 'tinggi' | 'rendah' | 'ringan' | 'berat' | 'laju' | 'perlahan' | 'depan' | 'tepi';
export type Animal = {
  id: AnimalId; name: string; idea: IdeaId; standard: string; beat: number; // beat: milliseconds per count
  /** Said while Jojo mimes, and after a wrong guess. */
  sound: string; hint: string;
  /** Animals that move too much alike to be fair wrong answers. */
  alike: AnimalId[];
  stand: Way; seated: Way;
  question: string; choices: readonly Answer[]; answer: Answer; because: string;
};

const DOWN: Pt = [0, 1];
export const animals: Record<AnimalId, Animal> = {
  bangau: {
    id: 'bangau', name: 'bangau', idea: 'tapak', standard: 'K1.4.1', beat: 1400, sound: 'Syy… diam di tepi sawah.', hint: 'Tengok kaki Jojo. Satu sahaja di lantai!', alike: ['rama-rama', 'zirafah'],
    stand: { view: 'front', elbow: DOWN, cue: 'Berdiri dengan satu kaki. Buka tangan.', poses: [
      st({ lh: [42, 158], rh: [258, 158] }), st({ hip: [146, 203], lh: [34, 128], rh: [262, 128], rf: [184, 242], lf: [142, FLOOR] }),
      st({ hip: [146, 203], lh: [36, 142], rh: [260, 142], rf: [184, 242], lf: [142, FLOOR] }), st({ hip: [146, 203], lh: [34, 128], rh: [262, 128], rf: [184, 242], lf: [142, FLOOR] })] },
    seated: { view: 'front', elbow: DOWN, cue: 'Duduk tegak. Angkat satu kaki. Buka tangan.', poses: [
      si({ lh: [42, 178], rh: [258, 178] }), si({ lh: [36, 150], rh: [264, 150], rf: [180, 256] }), si({ lh: [36, 164], rh: [264, 164], rf: [180, 256] }), si({ lh: [36, 150], rh: [264, 150], rf: [180, 256] })] },
    question: 'Bangau berdiri dengan berapa kaki?', choices: ['1', '2', '4'], answer: '1', because: 'Satu kaki sahaja di lantai.',
  },
  beruang: {
    id: 'beruang', name: 'beruang', idea: 'tapak', standard: 'K1.4.1', beat: 1100, sound: 'Grrr… mana madu?', hint: 'Tengok tangan dan kaki Jojo. Semua di lantai!', alike: ['kura-kura', 'gajah', 'katak'],
    stand: { view: 'side', cue: 'Tangan dan kaki di lantai. Goyang ke depan, ke belakang.', poses: ([112, 122, 112, 102] as const).map((x) => st({ hip: [x, 210], tilt: 72, neck: 62, lh: [188, FLOOR], rh: [204, FLOOR], lf: [96, FLOOR], rf: [116, FLOOR] })) as unknown as [Pose, Pose, Pose, Pose] },
    seated: { view: 'side', cue: 'Duduk. Tangan di lutut. Goyang ke depan, ke belakang.', poses: ([8, 24, 8, -4] as const).map((tilt) => si({ hip: [130, 230], tilt, neck: tilt, lh: [172, 220], rh: [184, 220], lf: [176, FLOOR], rf: [190, FLOOR] })) as unknown as [Pose, Pose, Pose, Pose] },
    question: 'Beruang guna berapa tangan dan kaki?', choices: ['1', '2', '4'], answer: '4', because: 'Dua tangan dan dua kaki. Empat!',
  },
  zirafah: {
    id: 'zirafah', name: 'zirafah', idea: 'aras', standard: 'K1.1.7', beat: 1200, sound: 'Hmm… daun di atas sana!', hint: 'Tengok tangan Jojo. Ada leher yang panjang!', alike: ['bangau'],
    stand: { view: 'front', cue: 'Tangan ke atas. Regang tinggi-tinggi.', poses: [
      st({ hip: [150, 210], lh: [128, 74], rh: [172, 74] }), st({ hip: [150, 200], lh: [136, 34], rh: [164, 34] }), st({ hip: [147, 205], tilt: -8, neck: -8, lh: [108, 46], rh: [135, 41] }), st({ hip: [153, 205], tilt: 8, neck: 8, lh: [165, 41], rh: [192, 46] })] },
    seated: { view: 'front', cue: 'Duduk tegak. Tangan ke atas. Regang.', poses: [
      si({ lh: [128, 98], rh: [172, 98] }), si({ lh: [136, 64], rh: [164, 64] }), si({ tilt: -8, neck: -8, lh: [106, 69], rh: [132, 69] }), si({ tilt: 8, neck: 8, lh: [168, 69], rh: [194, 69] })] },
    question: 'Badan zirafah di aras mana?', choices: ['tinggi', 'rendah'], answer: 'tinggi', because: 'Tinggi, sampai ke daun!',
  },
  katak: {
    id: 'katak', name: 'katak', idea: 'aras', standard: 'K1.1.7', beat: 1100, sound: 'Kuak, kuak!', hint: 'Tengok lutut Jojo. Bengkok dan luas!', alike: ['beruang', 'kura-kura'],
    stand: { view: 'front', cue: 'Cangkung rendah, kemudian naik sedikit. Tak perlu lompat.', poses: [
      st({ hip: [150, 252], lh: [132, 278], rh: [168, 278], lf: [104, FLOOR], rf: [196, FLOOR] }), st({ hip: [150, 222], lh: [112, 196], rh: [188, 196], lf: [104, FLOOR], rf: [196, FLOOR] }),
      st({ hip: [150, 252], lh: [132, 278], rh: [168, 278], lf: [104, FLOOR], rf: [196, FLOOR] }), st({ hip: [150, 222], lh: [112, 196], rh: [188, 196], lf: [104, FLOOR], rf: [196, FLOOR] })] },
    seated: { view: 'front', cue: 'Duduk. Hulur tangan ke bawah, kemudian naik.', poses: [
      si({ hip: [150, 232], neck: 0, lh: [132, 262], rh: [168, 262], lf: [100, FLOOR], rf: [200, FLOOR] }), si({ lh: [112, 200], rh: [188, 200], lf: [100, FLOOR], rf: [200, FLOOR] }),
      si({ hip: [150, 232], neck: 0, lh: [132, 262], rh: [168, 262], lf: [100, FLOOR], rf: [200, FLOOR] }), si({ lh: [112, 200], rh: [188, 200], lf: [100, FLOOR], rf: [200, FLOOR] })] },
    question: 'Katak mencangkung di aras mana?', choices: ['tinggi', 'rendah'], answer: 'rendah', because: 'Rendah, dekat dengan lantai.',
  },
  gajah: {
    id: 'gajah', name: 'gajah', idea: 'daya', standard: 'K1.1.10', beat: 1100, sound: 'Bum… bum… bum…', hint: 'Tengok satu tangan Jojo. Itu belalai!', alike: ['beruang', 'kura-kura'],
    stand: { view: 'side', elbow: [0.3, 1], cue: 'Langkah berat di tempat sendiri. Hayun belalai.', poses: [
      st({ tilt: 12, neck: 10, rh: [214, 222], lh: [132, 224], lf: [130, FLOOR], rf: [186, 252] }), st({ tilt: 12, neck: 10, rh: [262, 148], lh: [132, 224], lf: [130, FLOOR], rf: [166, FLOOR] }),
      st({ tilt: 12, neck: 10, rh: [214, 222], lh: [132, 224], lf: [172, 252], rf: [160, FLOOR] }), st({ tilt: 12, neck: 10, rh: [262, 148], lh: [132, 224], lf: [130, FLOOR], rf: [166, FLOOR] })] },
    seated: { view: 'side', elbow: [0.3, 1], cue: 'Duduk. Hentak kaki perlahan. Hayun belalai.', poses: [
      si({ hip: [130, 230], tilt: 6, neck: 6, rh: [206, 238], lh: [150, 226], lf: [172, FLOOR], rf: [198, 262] }), si({ hip: [130, 230], tilt: 6, neck: 6, rh: [238, 168], lh: [150, 226], lf: [172, FLOOR], rf: [190, FLOOR] }),
      si({ hip: [130, 230], tilt: 6, neck: 6, rh: [206, 238], lh: [150, 226], lf: [190, 262], rf: [186, FLOOR] }), si({ hip: [130, 230], tilt: 6, neck: 6, rh: [238, 168], lh: [150, 226], lf: [172, FLOOR], rf: [190, FLOOR] })] },
    question: 'Langkah gajah macam mana?', choices: ['ringan', 'berat'], answer: 'berat', because: 'Berat! Bum, bum!',
  },
  'rama-rama': {
    id: 'rama-rama', name: 'rama-rama', idea: 'daya', standard: 'K1.1.10', beat: 850, sound: 'Fuuu… ditiup angin.', hint: 'Tengok kedua-dua tangan Jojo. Itu sayap!', alike: ['bangau'],
    stand: { view: 'front', elbow: DOWN, cue: 'Kibas tangan dengan lembut, macam sayap.', poses: [
      st({ hip: [150, 200], lh: [38, 88], rh: [262, 88] }), st({ hip: [150, 206], lh: [44, 186], rh: [256, 186] }), st({ hip: [150, 200], lh: [38, 88], rh: [262, 88] }), st({ hip: [150, 206], lh: [44, 186], rh: [256, 186] })] },
    seated: { view: 'front', elbow: DOWN, cue: 'Duduk tegak. Kibas tangan dengan lembut.', poses: [
      si({ lh: [38, 112], rh: [262, 112] }), si({ lh: [44, 212], rh: [256, 212] }), si({ lh: [38, 112], rh: [262, 112] }), si({ lh: [44, 212], rh: [256, 212] })] },
    question: 'Gerakan rama-rama macam mana?', choices: ['ringan', 'berat'], answer: 'ringan', because: 'Ringan, macam daun ditiup angin.',
  },
  'kura-kura': {
    id: 'kura-kura', name: 'kura-kura', idea: 'laju', standard: 'K1.1.9', beat: 1700, sound: 'Aku… belum… sampai…', hint: 'Tengok belakang Jojo. Bongkok, macam ada cangkerang!', alike: ['beruang', 'gajah', 'katak'],
    stand: { view: 'side', cue: 'Bongkok sedikit. Melangkah di tempat sendiri, perlahan-lahan.', poses: [
      st({ hip: [132, 214], tilt: 42, neck: 40, lh: [190, 214], rh: [206, 214], lf: [120, FLOOR], rf: [162, 270] }), st({ hip: [132, 212], tilt: 42, neck: 66, lh: [184, 218], rh: [212, 210], lf: [122, FLOOR], rf: [148, FLOOR] }),
      st({ hip: [132, 214], tilt: 42, neck: 40, lh: [206, 214], rh: [190, 214], lf: [150, 270], rf: [138, FLOOR] }), st({ hip: [132, 212], tilt: 42, neck: 66, lh: [212, 210], rh: [184, 218], lf: [122, FLOOR], rf: [148, FLOOR] })] },
    seated: { view: 'side', cue: 'Duduk. Bongkok sedikit. Hulur kepala, perlahan-lahan.', poses: [
      si({ hip: [122, 230], tilt: 30, neck: 24, lh: [172, 222], rh: [184, 222], lf: [168, FLOOR], rf: [184, FLOOR] }), si({ hip: [122, 230], tilt: 34, neck: 66, lh: [172, 222], rh: [184, 222], lf: [168, FLOOR], rf: [184, FLOOR] }),
      si({ hip: [122, 230], tilt: 30, neck: 24, lh: [172, 222], rh: [184, 222], lf: [168, FLOOR], rf: [184, FLOOR] }), si({ hip: [122, 230], tilt: 34, neck: 66, lh: [172, 222], rh: [184, 222], lf: [168, FLOOR], rf: [184, FLOOR] })] },
    question: 'Kura-kura bergerak macam mana?', choices: ['laju', 'perlahan'], answer: 'perlahan', because: 'Perlahan-lahan, tapi sampai juga.',
  },
  ketam: {
    id: 'ketam', name: 'ketam', idea: 'laju', standard: 'K1.1.7', beat: 800, sound: 'Ketip, ketip, ketip!', hint: 'Tengok tangan Jojo. Itu penyepit!', alike: [],
    stand: { view: 'front', cue: 'Tangan jadi penyepit. Dua langkah ke tepi, dua langkah balik.', poses: [
      st({ hip: [134, 216], lh: [58, 108], rh: [210, 108], lf: [90, FLOOR], rf: [166, FLOOR] }), st({ hip: [108, 212], lh: [34, 96], rh: [182, 96], lf: [84, FLOOR], rf: [132, FLOOR] }),
      st({ hip: [166, 216], lh: [90, 108], rh: [242, 108], lf: [134, FLOOR], rf: [210, FLOOR] }), st({ hip: [192, 212], lh: [118, 96], rh: [266, 96], lf: [168, FLOOR], rf: [216, FLOOR] })] },
    seated: { view: 'front', cue: 'Duduk. Tangan jadi penyepit. Condong ke tepi, kiri dan kanan.', poses: [
      si({ tilt: -14, neck: -14, lh: [40, 132], rh: [196, 118] }), si({ lh: [72, 128], rh: [228, 128] }), si({ tilt: 14, neck: 14, lh: [104, 118], rh: [260, 132] }), si({ lh: [72, 128], rh: [228, 128] })] },
    question: 'Ketam berjalan ke mana?', choices: ['depan', 'tepi'], answer: 'tepi', because: 'Ke tepi! Kiri, kanan, kiri, kanan.',
  },
};
export const ideas: readonly { id: IdeaId; pair: readonly [AnimalId, AnimalId] }[] = [
  { id: 'tapak', pair: ['bangau', 'beruang'] }, { id: 'aras', pair: ['zirafah', 'katak'] }, { id: 'daya', pair: ['gajah', 'rama-rama'] }, { id: 'laju', pair: ['kura-kura', 'ketam'] },
];
export const answerNames: Record<Answer, string> = { '1': 'satu', '2': 'dua', '4': 'empat', tinggi: 'tinggi', rendah: 'rendah', ringan: 'ringan', berat: 'berat', laju: 'laju', perlahan: 'perlahan', depan: 'ke depan', tepi: 'ke tepi' };

export type Rand = () => number;
export function shuffle<T>(items: readonly T[], rand: Rand): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
export type Turn = { animal: AnimalId; guesses: AnimalId[] };
/** One morning: an animal for each movement idea, not the ones from last time, so two mornings meet all eight. */
export function createMorning(rand: Rand = Math.random, last: readonly AnimalId[] = []): Turn[] {
  const chosen = ideas.map(({ pair }) => { const fresh = pair.filter((id) => !last.includes(id)); const from = fresh.length ? fresh : pair; return from[Math.floor(rand() * from.length)]; });
  return shuffle(chosen, rand).map((id) => {
    const wrong = shuffle((Object.keys(animals) as AnimalId[]).filter((o) => o !== id && !animals[id].alike.includes(o)), rand).slice(0, 2);
    return { animal: id, guesses: shuffle([id, ...wrong], rand) };
  });
}
/** Stars are for the guesses and riddles only. */
export const morningStars = (mistakes: number): 1 | 2 | 3 => (mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1);
