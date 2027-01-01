// Selaman Tahun 3: the undersea hub. One place on the sea bed per KSSR (Semakan 2017) Year 3 SK subject.
// Tahun 3 has its own hub and worlds, apart from Tahun 1 (train) and Tahun 2 (rocket).
// Learning-standard codes and short titles follow the DSKP below; every explanation and activity is our own wording.
import { malaysiaCurriculumPath } from './curriculum';
import { bi, type Bi } from './lang';
import { yearStore, type YearProgress } from './year-progress';

export const selamPath = malaysiaCurriculumPath + '/primary/tahun-3';
export const kapalPath = selamPath + '/matematik';
export const pausPath = selamPath + '/sains';

export type PlaceId = 'mat' | 'sn' | 'bm' | 'bi' | 'pi' | 'pm' | 'pj';
/** `at` is the middle of the place in the 600 x 600 sea; `name` is how far below that its name hangs. */
export type SeaPlace = { id: PlaceId; subject: Bi; world?: Bi; route?: string; at: readonly [number, number]; name: number };
export const seaPlaces: readonly SeaPlace[] = [
  { id: 'mat', subject: bi('Matematik', 'Mathematics'), world: bi('Kapal Karam', 'The Sunken Ship'), route: kapalPath, at: [150, 478], name: 68 },
  { id: 'sn', subject: bi('Sains', 'Science'), world: bi('Paus Besi', 'The Iron Whale'), route: pausPath, at: [436, 480], name: 68 },
  { id: 'bm', subject: bi('Bahasa Melayu', 'Malay Language'), at: [104, 236], name: 34 },
  { id: 'bi', subject: bi('Bahasa Inggeris', 'English'), at: [300, 176], name: 34 },
  { id: 'pi', subject: bi('Pendidikan Islam', 'Islamic Education'), at: [486, 262], name: 34 },
  { id: 'pm', subject: bi('Pendidikan Moral', 'Moral Education'), at: [146, 318], name: 34 },
  { id: 'pj', subject: bi('Jasmani dan Kesihatan', 'PE and Health'), at: [424, 338], name: 34 },
];
export const openSea = seaPlaces.filter((p) => p.route);

/** Every game, the place it belongs to, and the learning standards it can record. */
export const games = {
  mozek: { place: 'mat', codes: ['3.1.4', '3.2.2', '3.3.3', '3.4.1', '3.4.2', '3.4.3'] },
  takal: { place: 'sn', codes: ['10.1.1', '10.1.2', '10.1.3'] },
} as const satisfies Record<string, { place: PlaceId; codes: readonly string[] }>;
export type GameId = keyof typeof games;

/** A room in a world. Rooms without a game are not open yet. */
export type Room = { id: string; name: Bi; topic: string; text: Bi; route?: string; game?: GameId };
const room = (id: string, ms: string, en: string, topic: string, tms: string, ten: string): Room => ({ id, name: bi(ms, en), topic, text: bi(tms, ten) });
export const shipRooms: readonly Room[] = [
  { ...room('mozek', 'Lantai Mozek', 'Mosaic Floor', '3.0', 'Perseratus, perpuluhan dan peratus', 'Hundredths, decimals and percent'), route: kapalPath + '/lantai-mozek', game: 'mozek' },
  room('kunci', 'Kunci Nombor', 'Number Lock', '1.0', 'Nombor hingga 10 000', 'Numbers to 10 000'),
  room('enjin', 'Bilik Enjin', 'Engine Room', '2.0', 'Tambah, tolak, darab, bahagi', 'Add, subtract, multiply, divide'),
  room('harta', 'Peti Harta', 'Treasure Chest', '4.0', 'Wang', 'Money'),
  room('loceng', 'Loceng Kapal', 'Ship’s Bell', '5.0', 'Masa dan waktu', 'Time'),
  room('muatan', 'Bilik Muatan', 'Cargo Hold', '6.0', 'Ukuran dan sukatan', 'Measuring'),
  room('tingkap', 'Tingkap Simetri', 'Mirror Windows', '7.0', 'Ruang dan simetri', 'Shapes and symmetry'),
  room('peta', 'Peta Harta', 'Treasure Map', '8.0', 'Koordinat', 'Coordinates'),
  room('roda', 'Roda Carta', 'Chart Wheel', '9.0', 'Carta pai', 'Pie charts'),
];
export const whaleRooms: readonly Room[] = [
  { ...room('takal', 'Kren Takal', 'Pulley Crane', '10.0', 'Takal', 'Pulleys'), route: pausPath + '/kren-takal', game: 'takal' },
  room('gigi', 'Mulut Paus', 'Whale’s Mouth', '3.1', 'Gigi', 'Teeth'),
  room('dapur', 'Dapur', 'Kitchen', '3.2', 'Kelas makanan', 'Food groups'),
  room('perut', 'Perut Paus', 'Whale’s Tummy', '3.3', 'Pencernaan', 'Digestion'),
  room('makan', 'Waktu Makan', 'Feeding Time', '4.1', 'Tabiat makan haiwan', 'What animals eat'),
  room('kebun', 'Kebun Laut', 'Sea Garden', '5.1', 'Pembiakan tumbuhan', 'How plants multiply'),
  room('ukur', 'Bilik Ukur', 'Measuring Room', '6.1', 'Luas dan isi padu', 'Area and volume'),
  room('tangki', 'Tangki Timbul', 'Floating Tank', '7.1', 'Ketumpatan', 'Density'),
  room('warna', 'Makmal Warna', 'Colour Lab', '8.1', 'Asid dan alkali', 'Acids and alkalis'),
  room('bintang', 'Kubah Bintang', 'Star Dome', '9.1', 'Sistem Suria', 'The Solar System'),
];

const publisher = 'Bahagian Pembangunan Kurikulum, Kementerian Pendidikan Malaysia', edition = 'Terbitan 2017';
export const dskp3 = {
  mat: `Dokumen Standard Kurikulum dan Pentaksiran Matematik Tahun 3, KSSR (Semakan 2017) (${publisher}, ${edition})`,
  sn: `Dokumen Standard Kurikulum dan Pentaksiran Sains Tahun 3, KSSR (Semakan 2017) (${publisher}, ${edition})`,
} as const;
/** Short titles of the standards the open rooms practise. English titles are our own translation. */
export const standards3: Record<GameId, Record<string, Bi>> = {
  mozek: {
    '3.1.4': bi('Pecahan perseratus', 'Hundredths as fractions'),
    '3.2.2': bi('Perpuluhan pada petak seratus', 'Decimals on a hundred square'),
    '3.3.3': bi('Peratus pada petak seratus', 'Percent on a hundred square'),
    '3.4.1': bi('Pecahan perseratus dan perpuluhan', 'Hundredths and decimals'),
    '3.4.2': bi('Pecahan perseratus dan peratus', 'Hundredths and percent'),
    '3.4.3': bi('Peratus dan perpuluhan', 'Percent and decimals'),
  },
  takal: {
    '10.1.1': bi('Maksud dan kegunaan takal', 'What a pulley is and what it is for'),
    '10.1.2': bi('Cara takal tetap berfungsi', 'How a fixed pulley works'),
    '10.1.3': bi('Contoh takal dalam kehidupan', 'Pulleys in everyday life'),
  },
};
/** The greeting in the game, a tip for home, and the search listing. */
export const pageWords3: Record<GameId, { intro: Bi; tip: Bi; seoTitle: string; seo: string }> = {
  mozek: {
    intro: bi('Lantai kapal rosak! Tarik jubin ke tempatnya.', 'The ship’s floor is broken! Drag the tiles into place.'),
    tip: bi('Lukis petak 10 × 10 di atas kertas. Warnakan beberapa petak, kemudian minta anak menyebutnya dengan tiga cara: pecahan perseratus, perpuluhan dan peratus.', 'Draw a 10 × 10 square on paper. Colour some of the boxes, then ask your child to say it in three ways: hundredths, a decimal and a percent.'),
    seoTitle: 'Lantai Mozek: Pecahan, Perpuluhan dan Peratus Tahun 3', seo: 'Permainan Matematik Tahun 3: susun jubin pada petak seratus untuk melihat pecahan perseratus, perpuluhan dan peratus yang sama nilai. Percuma.',
  },
  takal: {
    intro: bi('Tarik tali, dan peti akan naik!', 'Pull the rope and up goes the chest!'),
    tip: bi('Cari takal di sekitar kamu, contohnya pada tiang bendera atau kren. Tanya anak: apabila tali ditarik ke bawah, ke mana beban bergerak?', 'Look for pulleys around you, for example on a flagpole or a crane. Ask your child: when the rope is pulled down, which way does the load go?'),
    seoTitle: 'Kren Takal: Permainan Sains Tahun 3', seo: 'Permainan Sains Tahun 3: tarik tali takal tetap, kira jarak peti naik dan kenali takal dalam kehidupan harian. Percuma.',
  },
};

// ---- Progress for all of Tahun 3, apart from the other years ----
export const TAHUN3_STORAGE_KEY = 'zalea-tahun3-v1';
export const tahun3Store = yearStore<GameId>(TAHUN3_STORAGE_KEY, 'zalea-tahun3-progress-changed', games);
/** The places with a badge: at least one game there has been finished. */
export const seaBadges = (p: YearProgress<GameId>): PlaceId[] => seaPlaces.filter((x) => (Object.keys(games) as GameId[]).some((id) => games[id].place === x.id && p.games[id]?.plays)).map((x) => x.id);
