// Klinik Ceria: the second open place in Kampung Adiwira (Tema 2.0 Saya Sihat, Saya Gembira, tajuk 2.1 Segar dan Ceria).
// Health facts come only from the notes in the Dokumen Kurikulum. Keep it that way: no added health claims.
// Three things are ours, and the page says so: the order of the hand-washing steps, the dishes, and all the wording.
import { bi, type Bi } from './lang';
import { pick, shuffle, type KlinikSegmentId, type Rand } from './alam-manusia';

// ---- Part 1: ways to stay healthy (SP 2.1.1), why we keep clean (SP 2.1.2), washing hands (SP 2.1.3).
export type CareId = 'senam' | 'seimbang' | 'bersih' | 'langkau' | 'lewat';
export const care: Record<CareId, { name: Bi; good: boolean }> = {
  senam: { name: bi('bersenam', 'exercise'), good: true },
  seimbang: { name: bi('makan makanan seimbang', 'eat balanced food'), good: true },
  bersih: { name: bi('jaga kebersihan', 'keep clean'), good: true },
  langkau: { name: bi('langkau sarapan', 'skip breakfast'), good: false },
  lewat: { name: bi('kurang tidur', 'sleep too little'), good: false },
};
const careIds = Object.keys(care) as CareId[];

export type HabitId = 'gigi' | 'kuku' | 'mandi';
export const habits: Record<HabitId, { name: Bi; ask: Bi; reason: Bi }> = {
  gigi: { name: bi('gosok gigi', 'brush teeth'), ask: bi('Kenapa kita gosok gigi?', 'Why do we brush our teeth?'), reason: bi('supaya gigi tidak rosak dan mulut tidak berbau', 'to stop tooth decay and bad breath') },
  kuku: { name: bi('potong kuku', 'cut nails'), ask: bi('Kenapa kita potong kuku?', 'Why do we cut our nails?'), reason: bi('supaya tidak dijangkiti kuman', 'to stop germs infecting us') },
  mandi: { name: bi('mandi', 'have a bath'), ask: bi('Kenapa kita mandi?', 'Why do we have a bath?'), reason: bi('supaya tidak kena penyakit kulit', 'to stop skin disease') },
};
const habitIds = Object.keys(habits) as HabitId[];

export type WashId = 'basah' | 'sabun' | 'gosok' | 'bilas' | 'lap';
/** Washing hands, in order. */
export const washSteps: readonly { id: WashId; name: Bi }[] = [
  { id: 'basah', name: bi('Basahkan tangan', 'Wet your hands') },
  { id: 'sabun', name: bi('Ambil sabun', 'Take some soap') },
  { id: 'gosok', name: bi('Gosok tangan', 'Rub your hands') },
  { id: 'bilas', name: bi('Bilas sabun', 'Rinse off the soap') },
  { id: 'lap', name: bi('Lap tangan', 'Dry your hands') },
];

// ---- Part 2: the three main meals (SP 2.1.7), why they matter (SP 2.1.8), a menu for the day (SP 2.1.9).
export type MealId = 'sarapan' | 'tengahari' | 'malam';
export type DishId = 'nasilemak' | 'roticanai' | 'tosai' | 'rotitelur' | 'nasiayam' | 'nasiikan' | 'misup' | 'laksa' | 'bubur' | 'capati' | 'nasisup' | 'nasisayur';
export const dishes: Record<DishId, Bi> = {
  nasilemak: bi('nasi lemak', 'nasi lemak'),
  roticanai: bi('roti canai', 'roti canai'),
  tosai: bi('tosai', 'thosai'),
  rotitelur: bi('roti dan telur', 'bread and egg'),
  nasiayam: bi('nasi ayam', 'chicken rice'),
  nasiikan: bi('nasi dan ikan', 'rice and fish'),
  misup: bi('mi sup', 'noodle soup'),
  laksa: bi('laksa', 'laksa'),
  bubur: bi('bubur', 'porridge'),
  capati: bi('capati dan kari', 'chapati and curry'),
  nasisup: bi('nasi dan sup', 'rice and soup'),
  nasisayur: bi('nasi dan sayur', 'rice and vegetables'),
};
/** The three main meals in the order of the day. Any dish the child picks for the menu is accepted. */
export const meals: readonly { id: MealId; time: Bi; name: Bi; dishes: readonly DishId[] }[] = [
  { id: 'sarapan', time: bi('Waktu pagi', 'Morning'), name: bi('sarapan', 'breakfast'), dishes: ['nasilemak', 'roticanai', 'tosai', 'rotitelur'] },
  { id: 'tengahari', time: bi('Waktu tengah hari', 'Midday'), name: bi('makan tengah hari', 'lunch'), dishes: ['nasiayam', 'nasiikan', 'misup', 'laksa'] },
  { id: 'malam', time: bi('Waktu malam', 'Night'), name: bi('makan malam', 'dinner'), dishes: ['bubur', 'capati', 'nasisup', 'nasisayur'] },
];

export type Question = { ask: Bi; answer: Bi; wrong: readonly Bi[] };
export const mealWhy: readonly Question[] = [
  { ask: bi('Kenapa hidangan makan utama penting?', 'Why do main meals matter?'), answer: bi('Ia memberi kita tenaga.', 'They give us energy.'), wrong: [bi('Ia membuat kita letih.', 'They make us tired.'), bi('Ia mencuci tangan kita.', 'They wash our hands.')] },
  { ask: bi('Apa jadi jika kita langkau hidangan makan utama?', 'What happens if we skip a main meal?'), answer: bi('Kita rasa letih dan lesu.', 'We feel tired and weak.'), wrong: [bi('Kita dapat lebih tenaga.', 'We get more energy.'), bi('Gigi kita jadi bersih.', 'Our teeth get clean.')] },
];

// ---- Part 3: good posture (SP 2.1.13: the document's own three examples), sleep and rest (SP 2.1.14).
export type PostureId = 'tulis' | 'negaraku' | 'angkat';
export const postures: Record<PostureId, { ask: Bi; good: Bi; bad: Bi }> = {
  tulis: { ask: bi('Menulis di meja', 'Writing at a table'), good: bi('Duduk tegak', 'Sit up straight'), bad: bi('Duduk bongkok', 'Sit hunched over') },
  negaraku: { ask: bi('Menyanyi lagu Negaraku', 'Singing Negaraku'), good: bi('Berdiri tegak', 'Stand up straight'), bad: bi('Berdiri bongkok', 'Stand hunched over') },
  angkat: { ask: bi('Mengambil barang yang jatuh', 'Picking up something you dropped'), good: bi('Bengkokkan lutut', 'Bend your knees'), bad: bi('Bongkokkan badan', 'Bend your back') },
};
const postureIds = Object.keys(postures) as PostureId[];

export const sleepWhy: readonly Question[] = [
  { ask: bi('Kenapa kita perlu tidur dan rehat yang cukup?', 'Why do we need enough sleep and rest?'), answer: bi('Supaya badan segar dan bertenaga.', 'To keep our body fresh and full of energy.'), wrong: [bi('Supaya badan letih dan lesu.', 'To make our body tired and weak.'), bi('Supaya kuku jadi pendek.', 'To make our nails short.')] },
  { ask: bi('Apa rasa kita apabila cukup tidur dan rehat?', 'How do we feel after enough sleep and rest?'), answer: bi('Segar dan gembira.', 'Fresh and happy.'), wrong: [bi('Letih dan lesu.', 'Tired and weak.'), bi('Lapar dan dahaga.', 'Hungry and thirsty.')] },
];

export type Asked = { ask: Bi; answer: Bi; choices: Bi[] };
export type KlinikMission = {
  careTiles: CareId[];
  habitQs: { id: HabitId; choices: HabitId[] }[];
  washTiles: WashId[];
  mealQs: { id: MealId; choices: MealId[]; dishes: DishId[] }[];
  mealWhyQ: Asked;
  postureQs: { id: PostureId; goodFirst: boolean }[];
  sleepQ: Asked;
};

export function createKlinikMission(rand: Rand = Math.random): KlinikMission {
  const asked = (pool: readonly Question[]): Asked => { const q = pool[Math.floor(rand() * pool.length)]; return { ask: q.ask, answer: q.answer, choices: shuffle([q.answer, ...q.wrong], rand) }; };
  const mealIds = meals.map((x) => x.id), inOrder = washSteps.map((s) => s.id);
  let washTiles = shuffle(inOrder, rand);
  if (washTiles.every((id, n) => id === inOrder[n])) washTiles = [...washTiles].reverse(); // never already solved
  return {
    careTiles: shuffle(careIds, rand),
    habitQs: shuffle(habitIds, rand).map((id) => ({ id, choices: shuffle(habitIds, rand) })),
    washTiles,
    mealQs: meals.map((x) => ({ id: x.id, choices: shuffle(mealIds, rand), dishes: pick(x.dishes, 3, rand) })),
    mealWhyQ: asked(mealWhy),
    postureQs: shuffle(postureIds, rand).map((id) => ({ id, goodFirst: rand() < 0.5 })),
    sleepQ: asked(sleepWhy),
  };
}

/** Right only when every healthy habit is picked and nothing else. */
export function checkCare(picked: readonly CareId[]): { missing: CareId[]; extra: CareId[] } {
  return { missing: careIds.filter((id) => care[id].good && !picked.includes(id)), extra: picked.filter((id) => !care[id].good) };
}

/** How many answers each part scores in one mission. */
export const klinikScored: Record<KlinikSegmentId, number> = { bersih: 1 + habitIds.length + 1, makan: meals.length + 1, postur: postureIds.length + 1 };
