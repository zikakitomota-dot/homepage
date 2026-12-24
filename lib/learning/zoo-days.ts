// The other six corners of Zoo Gerak-Geri. Each visit is four short toys on the screen (scored), then three movements
// to copy from Jojo on a count of four (never checked). Everything is on the spot, with a seated way and no equipment.
// Left out on purpose: jumps, rolls, water skills, body weight and BMI. Those belong with a teacher.
import { FLOOR, ready, shuffle, sit, type Pose, type Pt, type Rand, type Way } from './bangun-zoo';
import { bi, type Bi } from './lang';
import { corners, type CornerDayId } from './zoo-gerak-geri';

// ---- Toys
export type Dir = 'atas' | 'bawah' | 'kiri' | 'kanan' | 'atas-kanan' | 'bawah-kanan' | 'atas-kiri' | 'bawah-kiri';
export const dirNames: Record<Dir, string> = { atas: 'atas', bawah: 'bawah', kiri: 'kiri', kanan: 'kanan', 'atas-kanan': 'serong atas kanan', 'bawah-kanan': 'serong bawah kanan', 'atas-kiri': 'serong atas kiri', 'bawah-kiri': 'serong bawah kiri' };
export const straightDirs: readonly Dir[] = ['kiri', 'atas', 'bawah', 'kanan'];
export const slantDirs: readonly Dir[] = ['atas-kiri', 'bawah-kiri', 'atas-kanan', 'bawah-kanan'];
export const heading = (a: Pt, b: Pt): Dir => { const v = b[1] < a[1] ? 'atas' : b[1] > a[1] ? 'bawah' : '', h = b[0] < a[0] ? 'kiri' : b[0] > a[0] ? 'kanan' : ''; return (v && h ? `${v}-${h}` : v || h) as Dir; };
export type TrailShape = 'lurus' | 'zigzag' | 'lengkok' | 'lingkar';
export const shapeNames: Record<TrailShape, string> = { lurus: 'lurus', zigzag: 'zig-zag', lengkok: 'berlengkok', lingkar: 'berlingkar' };

export type Choice = { id: string; text: string; pic: string };
type Base = { id: string; sp: string };
/** Steer the snake from turn to turn (a 6 x 5 board), then say what shape the trail was. */
export type Trail = Base & { kind: 'trail'; shape: TrailShape; points: readonly Pt[] };
/** One question with picture answers. `jojo` acts it out, `pic` is a still picture, `travel` leaves footprints. */
export type Pick = Base & { kind: 'pick'; line: string; jojo?: Way; travel?: boolean; pic?: string; options: readonly Choice[]; answer: string; done: string };
/** Congkak: sow the seeds one by one, round the board. */
export type Sow = Base & { kind: 'sow'; from: number; seeds: number };
/** Pukul berapa, Datuk Harimau? Take as many steps as the hour. */
export type Steps = Base & { kind: 'steps'; hour: number };
export type Order = Base & { kind: 'order'; ask: string; steps: readonly Choice[]; done: string };
export type Toy = Trail | Pick | Sow | Steps | Order;

// ---- Jojo's movements
const st = (o: Partial<Pose>): Pose => ({ ...ready, ...o });
const si = (o: Partial<Pose>): Pose => ({ ...sit, ...o });
type Four = readonly [Pose, Pose, Pose, Pose];
const four = (f: (o: Partial<Pose>) => Pose, ...o: [Partial<Pose>, Partial<Pose>, Partial<Pose>, Partial<Pose>]): Four => [f(o[0]), f(o[1]), f(o[2]), f(o[3])];
const DOWN: Pt = [0, 1];
const front = (cue: string, poses: Four, elbow?: Pt): Way => ({ view: 'front', cue, poses, elbow });
const side = (cue: string, poses: Four, elbow?: Pt): Way => ({ view: 'side', cue, poses, elbow });
export type Move = { id: string; name: string; beat: number; stand: Way; seated: Way };

const walkSeated = four(si, { hip: [130, 230], lh: [180, 200], rh: [120, 236], lf: [172, FLOOR], rf: [190, 264] }, { hip: [130, 230], lh: [150, 222], rh: [150, 222], lf: [172, FLOOR], rf: [186, FLOOR] }, { hip: [130, 230], lh: [120, 236], rh: [180, 200], lf: [186, 264], rf: [180, FLOOR] }, { hip: [130, 230], lh: [150, 222], rh: [150, 222], lf: [172, FLOOR], rf: [186, FLOOR] });
const walk = four(st, { lh: [206, 196], rh: [104, 206], lf: [140, FLOOR], rf: [184, 256] }, { lh: [156, 226], rh: [150, 226], lf: [138, FLOOR], rf: [162, FLOOR] }, { lh: [104, 206], rh: [206, 196], lf: [176, 256], rf: [152, FLOOR] }, { lh: [156, 226], rh: [150, 226], lf: [138, FLOOR], rf: [162, FLOOR] });
const quick = four(st, { tilt: 8, lh: [212, 158], rh: [128, 196], lf: [136, FLOOR], rf: [196, 240] }, { tilt: 8, lh: [176, 190], rh: [160, 196], lf: [138, FLOOR], rf: [166, FLOOR] }, { tilt: 8, lh: [128, 196], rh: [212, 158], lf: [188, 240], rf: [150, FLOOR] }, { tilt: 8, lh: [160, 196], rh: [176, 190], lf: [138, FLOOR], rf: [166, FLOOR] });
const stretchSide = four(st, { lh: [98, 226], rh: [176, 44] }, { tilt: -10, neck: -10, lh: [90, 224], rh: [138, 40] }, { lh: [124, 44], rh: [202, 226] }, { tilt: 10, neck: 10, lh: [162, 40], rh: [210, 224] });
const stretchSideSeated = four(si, { rh: [176, 70] }, { tilt: -10, neck: -10, lh: [108, 236], rh: [138, 66] }, { lh: [124, 70] }, { tilt: 10, neck: 10, lh: [162, 66], rh: [192, 236] });
const sideStep = four(st, { hip: [132, 208], lh: [40, 142], rh: [224, 142], lf: [96, FLOOR], rf: [152, FLOOR] }, { hip: [120, 206], lh: [62, 190], rh: [178, 190], lf: [102, FLOOR], rf: [138, FLOOR] }, { hip: [168, 208], lh: [76, 142], rh: [260, 142], lf: [148, FLOOR], rf: [204, FLOOR] }, { hip: [180, 206], lh: [122, 190], rh: [238, 190], lf: [162, FLOOR], rf: [198, FLOOR] });
const push = four(st, { hip: [140, 206], lh: [180, 150], rh: [188, 150], lf: [118, FLOOR], rf: [166, FLOOR] }, { hip: [146, 208], tilt: 10, lh: [246, 142], rh: [252, 142], lf: [118, FLOOR], rf: [172, FLOOR] }, { hip: [146, 208], tilt: 12, lh: [250, 144], rh: [256, 144], lf: [118, FLOOR], rf: [172, FLOOR] }, { hip: [140, 206], lh: [180, 150], rh: [188, 150], lf: [118, FLOOR], rf: [166, FLOOR] });
const pushSeated = four(si, { hip: [130, 230], lh: [172, 178], rh: [180, 178], lf: [172, FLOOR], rf: [186, FLOOR] }, { hip: [130, 230], tilt: 8, lh: [226, 168], rh: [232, 168], lf: [172, FLOOR], rf: [186, FLOOR] }, { hip: [130, 230], tilt: 10, lh: [230, 170], rh: [236, 170], lf: [172, FLOOR], rf: [186, FLOOR] }, { hip: [130, 230], lh: [172, 178], rh: [180, 178], lf: [172, FLOOR], rf: [186, FLOOR] });
const bend = four(st, {}, { hip: [128, 212], tilt: 48, neck: 30, lh: [184, 240], rh: [194, 240], lf: [130, FLOOR], rf: [152, FLOOR] }, { hip: [126, 214], tilt: 58, neck: 34, lh: [184, 254], rh: [194, 254], lf: [130, FLOOR], rf: [152, FLOOR] }, {});
const swing = four(st, { lh: [58, 150], rh: [150, 210] }, { lh: [98, 226], rh: [202, 226] }, { lh: [150, 210], rh: [242, 150] }, { lh: [98, 226], rh: [202, 226] });
const breathe = (f: typeof st, top: number, mid: number, low: number): Four => four(f, { lh: [92, low], rh: [208, low] }, { lh: [40, mid], rh: [260, mid] }, { lh: [122, top], rh: [178, top] }, { lh: [40, mid], rh: [260, mid] });
/** Jojo facing the child with one hand or foot up. "Kanan" is the right side of the screen, as in a mirror. */
const mirror = (o: Partial<Pose>, cue: string): Way => front(cue, four(st, o, o, o, o));

const moves: Record<CornerDayId, readonly Move[]> = {
  ular: [
    { id: 'lurus', name: 'Ular lurus', beat: 1200, stand: front('Rapatkan tangan di atas. Regang lurus.', four(st, { lh: [128, 74], rh: [172, 74] }, { hip: [150, 204], lh: [136, 42], rh: [164, 42] }, { hip: [150, 204], lh: [138, 42], rh: [162, 42] }, { lh: [128, 74], rh: [172, 74] })), seated: front('Duduk tegak. Rapatkan tangan di atas.', four(si, { lh: [128, 98], rh: [172, 98] }, { lh: [136, 68], rh: [164, 68] }, { lh: [138, 68], rh: [162, 68] }, { lh: [128, 98], rh: [172, 98] })) },
    { id: 'lengkok', name: 'Ular berlengkok', beat: 1200, stand: front('Tangan di atas. Lengkok badan ke kiri dan kanan.', four(st, { hip: [156, 205], tilt: -12, neck: -12, lh: [106, 48], rh: [130, 42] }, { lh: [138, 44], rh: [162, 44] }, { hip: [144, 205], tilt: 12, neck: 12, lh: [170, 42], rh: [194, 48] }, { lh: [138, 44], rh: [162, 44] })), seated: front('Duduk. Lengkok badan ke kiri dan kanan.', four(si, { tilt: -12, neck: -12, lh: [98, 74], rh: [122, 68] }, { lh: [138, 70], rh: [162, 70] }, { tilt: 12, neck: 12, lh: [178, 68], rh: [202, 74] }, { lh: [138, 70], rh: [162, 70] })) },
    { id: 'tepi', name: 'Ular ke tepi', beat: 1000, stand: front('Langkah ke tepi, rapatkan kaki. Kemudian balik.', sideStep, DOWN), seated: front('Duduk. Hulur tangan ke tepi, kiri dan kanan.', four(si, { tilt: -10, neck: -10, lh: [22, 176], rh: [160, 190] }, {}, { tilt: 10, neck: 10, lh: [140, 190], rh: [278, 176] }, {}), DOWN) },
  ],
  monyet: [
    { id: 'jalan', name: 'Jalan setempat', beat: 900, stand: side('Angkat kaki satu-satu. Hayun tangan.', walk), seated: side('Duduk. Angkat kaki satu-satu. Hayun tangan.', walkSeated) },
    { id: 'regang', name: 'Regang ke tepi', beat: 1300, stand: front('Satu tangan ke atas. Condong perlahan.', stretchSide), seated: front('Duduk tegak. Satu tangan ke atas. Condong perlahan.', stretchSideSeated) },
    { id: 'tolak', name: 'Tolak dinding', beat: 1200, stand: side('Tapak tangan ke depan. Tolak dinding ajaib!', push), seated: side('Duduk. Tapak tangan ke depan. Tolak!', pushSeated) },
  ],
  cicak: [
    { id: 'tangan', name: 'Tangan cermin', beat: 1100, stand: front('Angkat tangan di sebelah yang sama dengan Jojo.', four(st, { lh: [76, 52] }, {}, { rh: [224, 52] }, {})), seated: front('Duduk. Angkat tangan di sebelah yang sama dengan Jojo.', four(si, { lh: [76, 78] }, {}, { rh: [224, 78] }, {})) },
    { id: 'tepuk', name: 'Langkah dan tepuk', beat: 900, stand: front('Langkah ke tepi, tepuk. Balik, tepuk.', four(st, { hip: [130, 206], lh: [64, 214], rh: [196, 214], lf: [100, FLOOR], rf: [150, FLOOR] }, { hip: [126, 205], lh: [120, 150], rh: [132, 150], lf: [108, FLOOR], rf: [144, FLOOR] }, { hip: [170, 206], lh: [104, 214], rh: [236, 214], lf: [150, FLOOR], rf: [200, FLOOR] }, { hip: [174, 205], lh: [168, 150], rh: [180, 150], lf: [156, FLOOR], rf: [192, FLOOR] }), DOWN), seated: front('Duduk. Buka tangan, tepuk. Buka tangan, tepuk.', four(si, { lh: [54, 200], rh: [246, 200] }, { lh: [144, 176], rh: [156, 176] }, { lh: [54, 200], rh: [246, 200] }, { lh: [144, 176], rh: [156, 176] }), DOWN) },
    { id: 'empat', name: 'Tari empat kiraan', beat: 900, stand: front('Lutut, tepuk, atas, tepuk!', four(st, { hip: [150, 216], lh: [122, 236], rh: [178, 236] }, { lh: [144, 152], rh: [156, 152] }, { lh: [84, 46], rh: [216, 46] }, { lh: [144, 152], rh: [156, 152] }), DOWN), seated: front('Duduk. Lutut, tepuk, atas, tepuk!', four(si, { lh: [122, 242], rh: [178, 242] }, { lh: [144, 176], rh: [156, 176] }, { lh: [84, 72], rh: [216, 72] }, { lh: [144, 176], rh: [156, 176] }), DOWN) },
  ],
  'anjing-laut': [
    { id: 'baling', name: 'Baling bola angin', beat: 1000, stand: side('Tangan ke belakang, naik, baling ke depan!', four(st, { lh: [196, 176], rh: [82, 190], lf: [132, FLOOR], rf: [172, FLOOR] }, { lh: [214, 160], rh: [124, 50], lf: [132, FLOOR], rf: [172, FLOOR] }, { hip: [154, 206], tilt: 8, lh: [150, 224], rh: [252, 116], lf: [132, FLOOR], rf: [176, FLOOR] }, { lh: [156, 226], rh: [204, 206], lf: [132, FLOOR], rf: [172, FLOOR] })), seated: side('Duduk. Tangan ke belakang, naik, baling ke depan!', four(si, { hip: [130, 230], lh: [176, 200], rh: [66, 216], lf: [172, FLOOR], rf: [186, FLOOR] }, { hip: [130, 230], lh: [190, 186], rh: [104, 76], lf: [172, FLOOR], rf: [186, FLOOR] }, { hip: [130, 230], tilt: 8, lh: [150, 226], rh: [228, 140], lf: [172, FLOOR], rf: [186, FLOOR] }, { hip: [130, 230], lh: [150, 226], rh: [184, 224], lf: [172, FLOOR], rf: [186, FLOOR] })) },
    { id: 'tangkap', name: 'Tangkap bola angin', beat: 1100, stand: front('Buka tangan ke depan. Tangkap. Peluk bola!', four(st, { lh: [88, 170], rh: [212, 170] }, { hip: [150, 210], lh: [112, 158], rh: [188, 158] }, { hip: [150, 212], lh: [136, 178], rh: [164, 178] }, { lh: [136, 178], rh: [164, 178] }), DOWN), seated: front('Duduk. Buka tangan ke depan. Tangkap. Peluk bola!', four(si, { lh: [88, 194], rh: [212, 194] }, { lh: [112, 182], rh: [188, 182] }, { lh: [136, 200], rh: [164, 200] }, { lh: [136, 200], rh: [164, 200] }), DOWN) },
    { id: 'tendang', name: 'Tendang bola angin', beat: 1100, stand: side('Hayun satu kaki ke depan, perlahan. Boleh pegang kerusi.', four(st, { lh: [196, 170], rh: [104, 180], lf: [146, FLOOR], rf: [122, 272] }, { tilt: -4, lh: [104, 180], rh: [196, 170], lf: [146, FLOOR], rf: [212, 254] }, { lh: [156, 226], rh: [150, 226], lf: [140, FLOOR], rf: [162, FLOOR] }, { lh: [156, 226], rh: [150, 226], lf: [140, FLOOR], rf: [162, FLOOR] })), seated: side('Duduk. Hayun satu kaki ke depan, perlahan.', four(si, { hip: [130, 230], lh: [156, 226], rh: [150, 226], lf: [172, FLOOR], rf: [160, 280] }, { hip: [130, 230], lh: [156, 226], rh: [150, 226], lf: [172, FLOOR], rf: [214, 250] }, { hip: [130, 230], lh: [156, 226], rh: [150, 226], lf: [172, FLOOR], rf: [186, FLOOR] }, { hip: [130, 230], lh: [156, 226], rh: [150, 226], lf: [172, FLOOR], rf: [186, FLOOR] })) },
  ],
  harimau: [
    { id: 'senyap', name: 'Langkah senyap', beat: 1300, stand: side('Langkah di tempat sendiri. Senyap-senyap!', walk), seated: side('Duduk. Angkat kaki satu-satu. Senyap-senyap!', walkSeated) },
    { id: 'kaku', name: 'Kaku!', beat: 1300, stand: front('Buat satu gaya. Jangan bergerak!', four(st, { lh: [58, 100], rh: [242, 190] }, { lh: [58, 100], rh: [242, 190] }, { lh: [58, 190], rh: [242, 100] }, { lh: [58, 190], rh: [242, 100] })), seated: front('Duduk. Buat satu gaya. Jangan bergerak!', four(si, { lh: [58, 126], rh: [242, 206] }, { lh: [58, 126], rh: [242, 206] }, { lh: [58, 206], rh: [242, 126] }, { lh: [58, 206], rh: [242, 126] })) },
    { id: 'cakar', name: 'Cakar harimau', beat: 1100, stand: front('Kaki luas. Cakar ke atas, kemudian ke bawah.', four(st, { hip: [150, 214], lh: [72, 62], rh: [228, 62], lf: [108, FLOOR], rf: [192, FLOOR] }, { hip: [150, 222], lh: [104, 190], rh: [196, 190], lf: [108, FLOOR], rf: [192, FLOOR] }, { hip: [150, 214], lh: [72, 62], rh: [228, 62], lf: [108, FLOOR], rf: [192, FLOOR] }, { hip: [150, 222], lh: [104, 190], rh: [196, 190], lf: [108, FLOOR], rf: [192, FLOOR] })), seated: front('Duduk. Cakar ke atas, kemudian ke bawah.', four(si, { lh: [72, 88], rh: [228, 88] }, { lh: [104, 210], rh: [196, 210] }, { lh: [72, 88], rh: [228, 88] }, { lh: [104, 210], rh: [196, 210] })) },
  ],
  kambing: [
    { id: 'panas', name: 'Panaskan badan', beat: 850, stand: side('Langkah setempat. Makin rancak!', quick), seated: side('Duduk. Angkat kaki satu-satu. Hayun tangan.', walkSeated) },
    { id: 'hayun', name: 'Hayun tangan', beat: 950, stand: front('Hayun tangan ke kiri dan ke kanan.', swing, DOWN), seated: front('Duduk. Hayun tangan ke kiri dan ke kanan.', four(si, { lh: [52, 176], rh: [150, 214] }, {}, { lh: [150, 214], rh: [248, 176] }, {}), DOWN) },
    { id: 'sejuk', name: 'Sejukkan badan', beat: 2000, stand: front('Tangan naik, tarik nafas. Tangan turun, hembus.', breathe(st, 48, 140, 226), DOWN), seated: front('Duduk. Tangan naik, tarik nafas. Tangan turun, hembus.', breathe(si, 74, 166, 236), DOWN) },
  ],
};

// ---- The toys for each corner: one from each slot, not the ones from last time.
const o = (id: string, text: string, pic: string): Choice => ({ id, text, pic });
const travelOptions = [o('pindah', 'Pindah tempat', 'tapak'), o('setempat', 'Di tempat sendiri', 'pin')];
const act = (id: string, sp: string, line: string, jojo: Way, travel: boolean, done: string): Pick => ({ kind: 'pick', id, sp, line, jojo, travel, options: travelOptions, answer: travel ? 'pindah' : 'setempat', done });
const sides = [o('kiri', 'Kiri', 'ke-kiri'), o('kanan', 'Kanan', 'ke-kanan')];
const glass = (id: string, part: string, answer: 'kiri' | 'kanan', pose: Partial<Pose>): Pick => ({ kind: 'pick', id, sp: 'K1.3.1', line: `Jojo angkat ${part}. Kamu ikut macam cermin. Sebelah mana?`, jojo: mirror(pose, `Jojo angkat ${part} di sebelah ${answer} skrin.`), options: sides, answer, done: `Ya, ${answer}! Sebelah yang sama, macam cermin.` });
const gait = { jalan: o('jalan', 'Berjalan', 'tapak'), lari: o('lari', 'Berlari', 'lari'), tepi: o('tepi', 'Melangkah ke tepi', 'ke-tepi'), regang: o('regang', 'Meregang', 'ke-atas') };
const inFour = (id: string, answer: 'jalan' | 'lari' | 'tepi', other: readonly (keyof typeof gait)[], jojo: Way, done: string): Pick => ({ kind: 'pick', id, sp: 'K1.3.3', line: 'Satu, dua, tiga, empat! Jojo buat gerakan apa?', jojo, options: [gait[answer], ...other.map((x) => gait[x])], answer, done });
const touch = [o('atas', 'Atas', 'bola-atas'), o('tengah', 'Tengah', 'bola-tengah'), o('bawah', 'Bawah', 'bola-bawah')];

const slots: Record<CornerDayId, readonly (readonly Toy[])[]> = {
  ular: [
    [{ kind: 'trail', id: 'lurusa', sp: 'K1.1.8', shape: 'lurus', points: [[0, 2], [1.25, 2], [2.5, 2], [3.75, 2], [5, 2]] }, { kind: 'trail', id: 'lurusb', sp: 'K1.1.8', shape: 'lurus', points: [[2.5, 4], [2.5, 3], [2.5, 2], [2.5, 1], [2.5, 0]] }],
    [{ kind: 'trail', id: 'zigzaga', sp: 'K1.1.8', shape: 'zigzag', points: [[0, 3], [1, 1], [2, 3], [3, 1], [4, 3], [5, 1]] }, { kind: 'trail', id: 'zigzagb', sp: 'K1.1.8', shape: 'zigzag', points: [[5, 1], [4, 3], [3, 1], [2, 3], [1, 1], [0, 3]] }],
    [{ kind: 'trail', id: 'lengkoka', sp: 'K1.1.8', shape: 'lengkok', points: [[0, 3], [0, 1], [1.7, 1], [1.7, 3], [3.4, 3], [3.4, 1], [5, 1]] }, { kind: 'trail', id: 'lengkokb', sp: 'K1.1.8', shape: 'lengkok', points: [[1, 0], [4, 0], [4, 1.35], [1, 1.35], [1, 2.7], [4, 2.7], [4, 4]] }],
    [{ kind: 'trail', id: 'lingkara', sp: 'K1.1.8', shape: 'lingkar', points: [[0.5, 0], [4.5, 0], [4.5, 4], [0.5, 4], [0.5, 1.5], [3.1, 1.5], [3.1, 2.7], [1.9, 2.7]] }, { kind: 'trail', id: 'lingkarb', sp: 'K1.1.8', shape: 'lingkar', points: [[4.5, 4], [0.5, 4], [0.5, 0], [4.5, 0], [4.5, 2.6], [1.9, 2.6], [1.9, 1.3], [3.1, 1.3]] }],
  ],
  monyet: [
    [act('jalan', 'K1.2.1', 'Jojo berjalan. Dia pindah tempat atau tidak?', side('Jojo berjalan.', walk), true, 'Ya, dia pindah dari sini ke sana.'), act('lari', 'K1.2.1', 'Jojo berlari. Dia pindah tempat atau tidak?', side('Jojo berlari.', quick), true, 'Ya, cepat sampai ke sana!')],
    [act('regang', 'K1.2.5', 'Jojo meregang. Dia pindah tempat atau tidak?', front('Jojo meregang.', stretchSide), false, 'Ya, kakinya tidak ke mana-mana.'), act('bongkok', 'K1.2.5', 'Jojo membongkok. Dia pindah tempat atau tidak?', side('Jojo membongkok.', bend), false, 'Ya, badan sahaja yang bergerak.')],
    [act('tolak', 'K1.2.5', 'Jojo menolak dinding. Dia pindah tempat atau tidak?', side('Jojo menolak.', push), false, 'Ya, dinding itu pun tidak bergerak!'), act('hayun', 'K1.2.5', 'Jojo menghayun tangan. Dia pindah tempat atau tidak?', front('Jojo menghayun tangan.', swing, DOWN), false, 'Ya, tangan sahaja yang berhayun.')],
    [{ kind: 'pick', id: 'pandang', sp: 'K1.2.1', line: 'Jojo mahu berlari. Dia patut pandang ke mana?', jojo: side('Jojo bersedia.', walk), options: [o('depan', 'Ke depan', 'pandang-depan'), o('langit', 'Ke langit', 'pandang-atas'), o('belakang', 'Ke belakang', 'pandang-belakang')], answer: 'depan', done: 'Ya, supaya nampak jalan.' }, { kind: 'pick', id: 'cara', sp: 'K1.2.5', line: 'Macam mana cara meregang yang selamat?', jojo: front('Jojo meregang.', stretchSide), options: [o('perlahan', 'Perlahan-lahan', 'siput'), o('sentap', 'Sentap kuat-kuat', 'kilat')], answer: 'perlahan', done: 'Ya, perlahan-lahan. Berhenti jika sakit.' }],
  ],
  cicak: [
    [glass('tangankanan', 'satu tangan', 'kanan', { rh: [224, 52] }), glass('tangankiri', 'satu tangan', 'kiri', { lh: [76, 52] })],
    [inFour('irama', 'jalan', ['tepi', 'regang'], side('Jojo bergerak dalam empat kiraan.', walk), 'Ya, empat langkah berjalan!'), inFour('iramatepi', 'tepi', ['lari', 'regang'], front('Jojo bergerak dalam empat kiraan.', sideStep, DOWN), 'Ya, ke tepi dan balik!')],
    [glass('kakikiri', 'satu kaki', 'kiri', { hip: [154, 203], lh: [40, 150], rh: [262, 150], lf: [114, 246], rf: [158, FLOOR] }), glass('kakikanan', 'satu kaki', 'kanan', { hip: [146, 203], lh: [38, 150], rh: [260, 150], rf: [186, 246], lf: [142, FLOOR] })],
    [inFour('iramalari', 'lari', ['tepi', 'regang'], side('Jojo bergerak dalam empat kiraan.', quick), 'Ya, berlari ikut kiraan!'), inFour('iramakiri', 'tepi', ['jalan', 'regang'], front('Jojo bergerak dalam empat kiraan.', sideStep, DOWN), 'Ya, kiri dan kanan ikut kiraan!')],
  ],
  'anjing-laut': [
    [{ kind: 'pick', id: 'buka', sp: 'K2.1.2', line: 'Bola datang! Tangan macam mana?', pic: 'laut-datang', options: [o('buka', 'Buka ke depan', 'tangan-buka'), o('tutup', 'Genggam', 'tangan-genggam'), o('belakang', 'Di belakang badan', 'tangan-belakang')], answer: 'buka', done: 'Ya, tangan terbuka dan bersedia!' }, { kind: 'pick', id: 'peluk', sp: 'K2.1.2', line: 'Bola sudah sampai di tangan. Kemudian?', pic: 'laut-datang', options: [o('peluk', 'Rapatkan ke badan', 'bola-peluk'), o('lepas', 'Buka tangan luas-luas', 'tangan-luas')], answer: 'peluk', done: 'Ya, bola selamat dalam pelukan.' }],
    [{ kind: 'pick', id: 'mata', sp: 'K2.1.1', line: 'Mahu baling bola ke dalam baldi. Mata pandang apa?', pic: 'laut-baldi', options: [o('baldi', 'Baldi', 'baldi'), o('kaki', 'Kaki sendiri', 'kasut'), o('awan', 'Awan', 'awan')], answer: 'baldi', done: 'Ya, pandang sasaran. Masuk!' }, { kind: 'pick', id: 'tinggi', sp: 'K2.1.1', line: 'Baldi tergantung tinggi. Baling ke arah mana?', pic: 'laut-tinggi', options: [o('naik', 'Ke atas', 'ke-atas'), o('turun', 'Ke bawah', 'ke-bawah')], answer: 'naik', done: 'Ya, ke atas. Masuk!' }],
    [{ kind: 'pick', id: 'tepi', sp: 'K2.1.5', line: 'Mahu tendang bola. Kaki yang satu lagi di mana?', pic: 'laut-tendang', options: [o('tepi', 'Di tepi bola', 'kaki-tepi'), o('atas', 'Di atas bola', 'kaki-atas'), o('jauh', 'Jauh dari bola', 'kaki-jauh')], answer: 'tepi', done: 'Ya, di tepi bola. Badan lebih stabil.' }, { kind: 'pick', id: 'lihat', sp: 'K2.1.5', line: 'Mahu tendang bola yang diam. Mata pandang apa?', pic: 'laut-tendang', options: [o('bola', 'Bola', 'bola'), o('awan', 'Awan', 'awan'), o('burung', 'Burung', 'burung')], answer: 'bola', done: 'Ya, pandang bola. Kena!' }],
    [{ kind: 'pick', id: 'golek', sp: 'K2.1.6', line: 'Mahu bola bergolek di lantai. Tolak bola di bahagian mana?', pic: 'laut-golek', options: touch, answer: 'tengah', done: 'Ya, di tengah. Bola bergolek ke depan!' }, { kind: 'pick', id: 'naik', sp: 'K2.1.6', line: 'Mahu bola naik ke atas. Pukul bola di bahagian mana?', pic: 'laut-naik', options: touch, answer: 'bawah', done: 'Ya, dari bawah. Bola naik!' }],
  ],
  harimau: [
    [{ kind: 'sow', id: 'biji', sp: 'K3.1.2', from: 1, seeds: 4 }, { kind: 'sow', id: 'bijilagi', sp: 'K3.1.2', from: 2, seeds: 5 }],
    [{ kind: 'steps', id: 'pukultiga', sp: 'K3.1.2', hour: 3 }, { kind: 'steps', id: 'pukulempat', sp: 'K3.1.2', hour: 4 }],
    [{ kind: 'pick', id: 'makan', sp: 'K3.1.2', line: 'Datuk Harimau jerit, “Waktu makan!” Apa kamu buat?', pic: 'harimau-lapar', options: [o('lari', 'Lari balik ke garisan', 'lari'), o('duduk', 'Duduk', 'duduk'), o('dekat', 'Pergi dekat Datuk', 'dekat')], answer: 'lari', done: 'Ya, lari balik! Selamat.' }, { kind: 'pick', id: 'gerak', sp: 'K3.1.1', line: 'Dalam permainan ini, bila kamu berlari?', pic: 'harimau-lapar', options: [o('makan', 'Bila “Waktu makan!”', 'mangkuk'), o('jam', 'Bila “Pukul dua!”', 'jam2')], answer: 'makan', done: 'Ya. Untuk jam lain, kita melangkah.' }],
    [{ kind: 'steps', id: 'pukulsatu', sp: 'K3.1.2', hour: 1 }, { kind: 'steps', id: 'pukullima', sp: 'K3.1.2', hour: 5 }],
  ],
  kambing: [
    [{ kind: 'order', id: 'susun', sp: 'K4.1.4', ask: 'Kambing mahu bermain. Susun dari mula.', steps: [o('panas', 'Panaskan badan', 'api'), o('main', 'Bermain', 'bola'), o('sejuk', 'Sejukkan badan', 'kipas')], done: 'Panaskan, main, sejukkan. Hebat!' }, { kind: 'order', id: 'daki', sp: 'K4.1.4', ask: 'Kambing mahu mendaki. Susun dari mula.', steps: [o('panas', 'Panaskan badan', 'api'), o('daki', 'Mendaki bukit', 'bukit'), o('sejuk', 'Sejukkan badan', 'kipas')], done: 'Panaskan, daki, sejukkan. Hebat!' }],
    [{ kind: 'pick', id: 'laju', sp: 'K4.1.1', line: 'Semasa memanaskan badan, degupan jantung jadi…', pic: 'kambing-lari', options: [o('laju', 'Lebih laju', 'jantung-laju'), o('perlahan', 'Lebih perlahan', 'jantung-tenang')], answer: 'laju', done: 'Ya, dup-dap, dup-dap! Nafas pun laju.' }, { kind: 'pick', id: 'tenang', sp: 'K4.1.2', line: 'Selepas menyejukkan badan, degupan jantung jadi…', pic: 'kambing-rehat', options: [o('laju', 'Lebih laju', 'jantung-laju'), o('perlahan', 'Lebih perlahan', 'jantung-tenang')], answer: 'perlahan', done: 'Ya, dup… dap… Nafas pun tenang.' }],
    [{ kind: 'pick', id: 'namapanas', sp: 'K4.1.4', line: 'Yang mana untuk memanaskan badan?', pic: 'kambing-lari', options: [o('jalan', 'Jalan setempat', 'tapak'), o('tidur', 'Tidur', 'bulan'), o('makan', 'Makan', 'mangkuk')], answer: 'jalan', done: 'Ya, badan mula hangat.' }, { kind: 'pick', id: 'namasejuk', sp: 'K4.1.4', line: 'Yang mana untuk menyejukkan badan?', pic: 'kambing-rehat', options: [o('regang', 'Regang perlahan', 'siput'), o('pecut', 'Lari pecut', 'kilat')], answer: 'regang', done: 'Ya, perlahan-lahan sampai tenang.' }],
    [{ kind: 'pick', id: 'air', sp: 'K4.1.5', line: 'Bila patut minum air?', pic: 'kambing-air', options: [o('sebelum', 'Sebelum sahaja', 'air1'), o('selepas', 'Selepas sahaja', 'air1'), o('semua', 'Sebelum, semasa dan selepas', 'air3')], answer: 'semua', done: 'Ya, ketiga-tiganya.' }, { kind: 'pick', id: 'jantung', sp: 'K4.2.1', line: 'Apa yang mengepam darah dalam badan?', pic: 'kambing-lari', options: [o('jantung', 'Jantung', 'jantung-tenang'), o('perut', 'Perut', 'perut'), o('tulang', 'Tulang', 'tulang')], answer: 'jantung', done: 'Ya, jantung! Siang dan malam.' }],
  ],
};

export type CornerDay = { id: CornerDayId; name: string; route: string; hello: string; win: string; slots: readonly (readonly Toy[])[]; moves: readonly Move[]; answered: readonly string[]; moved: readonly string[]; about: Bi; note?: Bi };
const day = (id: CornerDayId, d: Words): CornerDay => { const c = corners.find((x) => x.id === id)!; return { id, name: c.name, route: c.route, slots: slots[id], moves: moves[id], ...d }; };
type Words = Omit<CornerDay, 'id' | 'name' | 'route' | 'slots' | 'moves'>;
export const cornerDays: Record<CornerDayId, CornerDay> = {
  ular: day('ular', { hello: 'Bawa ular ikut denai!', win: 'Ular sudah sampai!', answered: ['K1.1.7', 'K1.1.8'], moved: ['P1.1.3', 'A1.1.3'], about: bi('Pandu ular ikut arah, kenal laluan, kemudian tiru Jojo.', 'Steer the snake, name the trail, then copy Jojo.') }),
  monyet: day('monyet', { hello: 'Jojo di titi. Dia pindah atau tidak?', win: 'Jojo sudah menyeberang!', answered: ['K1.2.1', 'K1.2.5'], moved: ['P1.2.1', 'P1.2.4', 'A1.2.2'], about: bi('Teka: pindah tempat atau di tempat sendiri? Kemudian tiru Jojo.', 'Guess: moving along or staying put? Then copy Jojo.') }),
  cicak: day('cicak', { hello: 'Jadi cermin Jojo!', win: 'Tepukan untuk kamu!', answered: ['K1.3.1', 'K1.3.3'], moved: ['P1.3.1', 'P1.3.3'], about: bi('Kiri, kanan dan gerakan empat kiraan, macam cermin.', 'Left, right and moves on a count of four, like a mirror.') }),
  'anjing-laut': day('anjing-laut', { hello: 'Bantu Anjing Laut main bola!', win: 'Semua bola masuk!', answered: ['K2.1.1', 'K2.1.2', 'K2.1.5', 'K2.1.6'], moved: ['P2.1.1', 'P2.1.2', 'P2.1.6'], about: bi('Cara membaling, menangkap dan menendang bola.', 'How to throw, catch and kick a ball.'), note: bi('Gerakan di sini tanpa bola. Selepas itu, cuba dengan bola lembut yang besar di luar rumah.', 'The movements here use no ball. Afterwards, try them outdoors with a big soft ball.') }),
  harimau: day('harimau', { hello: 'Main congkak dan “Pukul berapa, Datuk Harimau?”', win: 'Datuk Harimau pun ketawa!', answered: ['K3.1.1', 'K3.1.2'], moved: ['P3.1.1', 'A3.1.3'], about: bi('Dua permainan tradisional: congkak dan Datuk Harimau.', 'Two traditional games: congkak and Old Tiger.'), note: bi('Peraturan permainan tradisional berbeza mengikut tempat. Ini cara ringkas; ajar cara keluarga anda juga. Congkak di sini lebih kecil daripada papan sebenar.', 'Traditional games have different rules in different places. This is a short version; teach your family’s way too. The congkak board here is smaller than a real one.') }),
  kambing: day('kambing', { hello: 'Panaskan badan, main, kemudian sejukkan!', win: 'Sampai ke puncak!', answered: ['K4.1.1', 'K4.1.2', 'K4.1.4', 'K4.1.5', 'K4.2.1'], moved: ['P4.1.1', 'P4.1.2'], about: bi('Panaskan dan sejukkan badan, jantung dan minum air.', 'Warming up, cooling down, your heart and drinking water.'), note: bi('Permainan ini tidak menyentuh berat badan atau BMI. Bahagian itu dibuat bersama guru di sekolah.', 'This game does not cover body weight or BMI. That part is done with a teacher at school.') }),
};

/** One visit: a toy from each slot, new ones first. The mirror's Kiri and Kanan never swap places. */
export function createVisit(d: CornerDay, rand: Rand = Math.random, last: readonly string[] = []): Toy[] {
  const picked = d.slots.map((slot) => { const fresh = slot.filter((t) => !last.includes(t.id)), from = fresh.length ? fresh : slot; const t = from[Math.floor(rand() * from.length)]; return t.kind === 'pick' && t.options !== sides ? { ...t, options: t.options === travelOptions || t.options === touch ? t.options : shuffle(t.options, rand) } : t; });
  return d.id === 'monyet' ? shuffle(picked, rand) : picked;
}
/** The congkak board: houses 0 to 4 along the bottom, the store (5), then 6 to 10 back along the top. */
export const HOUSES = 11, STORE = 5;
export const sowTo = (toy: Sow): number[] => Array.from({ length: toy.seeds }, (_, i) => (toy.from + 1 + i) % HOUSES);
