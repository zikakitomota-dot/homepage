// Three more rooms of Rumah Pokok Kelip: Beranda Huruf (SP 1.1.1, telling single hijaiah letters apart by eye),
// Tangga Salam (SP 2.1.1, greeting manners by situation) and Meja Jawi (SP 7.1.1 to 7.1.4).
// The rules of rumah-pokok.ts hold here too: no al-Quran, hadis, doa or zikir text, no computer voice (so no letter
// sounds either: makhraj belongs with a teacher) and no rulings. The Arabic script below is single letters and the
// everyday Malay words the KP2027 document itself lists for SP 7.1.4 (page 57). Nothing else may be added without a reviewer.
import { bi, type Bi } from './lang';
import { rooms, shuffle, type Rand, type RoomPlayId } from './rumah-pokok';

export type Option = { id: string; text?: string; glyph?: string; pic?: string };
export type Pick = { kind: 'pick'; id: string; line: string; glyph?: string; row?: readonly string[]; scene?: string; options: readonly Option[]; answer: string; done: string };
/** Tap every copy of one letter. */
export type Find = { kind: 'find'; id: string; glyph: string; name: string; tiles: readonly string[] };
/** Match each Rumi letter with its Jawi letter. */
export type Pair = { kind: 'pair'; id: string; pairs: readonly Letter[]; order: readonly string[] };
/** Put a word together letter by letter, from right to left. */
export type Spell = { kind: 'spell'; id: string; word: Word; tiles: readonly string[] };
export type Order = { kind: 'order'; id: string; line: string; steps: readonly Option[]; tiles: readonly Option[]; done: string };
export type Toy = Pick | Find | Pair | Spell | Order;

// ---- Letters
/** Letters that are easy to mix up, side by side. `dots` is what tells them apart. Names in common Malay spelling. */
export type Hijaiah = { glyph: string; name: string; dots: string; alike: readonly string[] };
export const hijaiah: readonly Hijaiah[] = [
  { glyph: 'ب', name: 'ba', dots: 'Satu titik di bawah', alike: ['ت', 'ن', 'ي'] },
  { glyph: 'ت', name: 'ta', dots: 'Dua titik di atas', alike: ['ب', 'ن', 'ق'] },
  { glyph: 'ن', name: 'nun', dots: 'Satu titik di atas', alike: ['ب', 'ت', 'ف'] },
  { glyph: 'ي', name: 'ya', dots: 'Dua titik di bawah', alike: ['ب', 'س', 'ن'] },
  { glyph: 'ج', name: 'jim', dots: 'Satu titik di tengah', alike: ['ح', 'خ', 'ع'] },
  { glyph: 'ف', name: 'fa', dots: 'Satu titik di atas', alike: ['ق', 'و', 'ن'] },
  { glyph: 'ق', name: 'qaf', dots: 'Dua titik di atas', alike: ['ف', 'و', 'ت'] },
  { glyph: 'س', name: 'sin', dots: 'Tiada titik', alike: ['ش', 'ص', 'ي'] },
  { glyph: 'د', name: 'dal', dots: 'Tiada titik', alike: ['ذ', 'ر', 'و'] },
  { glyph: 'ر', name: 'ra', dots: 'Tiada titik', alike: ['ز', 'د', 'و'] },
];
const dotNames = ['Tiada titik', 'Satu titik di atas', 'Satu titik di bawah', 'Dua titik di atas', 'Dua titik di bawah', 'Satu titik di tengah'];
/** Neighbours in the usual hijaiah order: two shown, the next one asked. */
export const runs: readonly { row: readonly string[]; next: string; wrong: readonly string[] }[] = [
  { row: ['ا', 'ب'], next: 'ت', wrong: ['ن', 'ج'] }, { row: ['ر', 'ز'], next: 'س', wrong: ['د', 'ف'] }, { row: ['ف', 'ق'], next: 'ك', wrong: ['و', 'ب'] }, { row: ['ل', 'م'], next: 'ن', wrong: ['ت', 'ك'] },
];
export type Letter = { rumi: string; jawi: string };
/** Rumi and Jawi partners for Malay spelling, from the letters listed in SP 7.1.1. */
export const partners: readonly Letter[] = [
  { rumi: 'b', jawi: 'ب' }, { rumi: 't', jawi: 'ت' }, { rumi: 'j', jawi: 'ج' }, { rumi: 'c', jawi: 'چ' }, { rumi: 'd', jawi: 'د' }, { rumi: 'r', jawi: 'ر' }, { rumi: 'z', jawi: 'ز' }, { rumi: 's', jawi: 'س' }, { rumi: 'ng', jawi: 'ڠ' }, { rumi: 'f', jawi: 'ف' }, { rumi: 'p', jawi: 'ڤ' },
  { rumi: 'k', jawi: 'ک' }, { rumi: 'g', jawi: 'ݢ' }, { rumi: 'l', jawi: 'ل' }, { rumi: 'm', jawi: 'م' }, { rumi: 'n', jawi: 'ن' }, { rumi: 'w', jawi: 'و' }, { rumi: 'v', jawi: 'ۏ' }, { rumi: 'h', jawi: 'ه' }, { rumi: 'y', jawi: 'ي' }, { rumi: 'ny', jawi: 'ڽ' },
];
/** SP 7.1.2: these never join the letter after them; the others do. */
export const loners = ['ا', 'د', 'ر', 'ز', 'و', 'ۏ'], joiners = ['ب', 'ت', 'ن', 'ي', 'ک', 'ل', 'س', 'ف', 'ج', 'م'];
export type Word = { rumi: string; jawi: string; pic: string };
/** Words the document gives as examples of two open syllables, kept to ones that can be drawn. */
export const words: readonly Word[] = [
  { rumi: 'susu', jawi: 'سوسو', pic: 'susu' }, { rumi: 'kaki', jawi: 'کاکي', pic: 'kaki' }, { rumi: 'gula', jawi: 'ݢولا', pic: 'gula' }, { rumi: 'bola', jawi: 'بولا', pic: 'bola' }, { rumi: 'satu', jawi: 'ساتو', pic: 'satu' }, { rumi: 'koko', jawi: 'کوکو', pic: 'koko' },
];

// ---- Tangga Salam: everyday manners, in our own words
const o = (id: string, text: string, pic: string): Option => ({ id, text, pic });
type Scene = Omit<Pick, 'kind'>;
export const greetings: readonly Scene[] = [
  { id: 'balas', scene: 'kawan', line: 'Kawan beri salam kepada kamu. Kamu buat apa?', options: [o('jawab', 'Jawab salam', 'jawab'), o('diam', 'Diam sahaja', 'diam'), o('lari', 'Lari', 'lari')], answer: 'jawab', done: 'Kawan rasa disapa. Dia senyum!' },
  { id: 'nenek', scene: 'nenek', line: 'Nenek datang ke rumah. Kamu buat apa?', options: [o('salam', 'Beri salam dan senyum', 'salam'), o('sorok', 'Sorok di bawah meja', 'sorok'), o('main', 'Terus bermain', 'main')], answer: 'salam', done: 'Nenek gembira melihat kamu!' },
  { id: 'kelas', scene: 'kelas', line: 'Kamu masuk ke kelas. Guru ada di depan.', options: [o('salam', 'Beri salam kepada guru', 'salam'), o('jerit', 'Jerit kuat-kuat', 'jerit'), o('terus', 'Lari ke tempat duduk', 'lari')], answer: 'salam', done: 'Cikgu jawab dan senyum!' },
  { id: 'suara', scene: 'kawan', line: 'Macam mana suara kita semasa memberi salam?', options: [o('jelas', 'Jelas dan lembut', 'salam'), o('jerit', 'Menjerit', 'jerit'), o('bisik', 'Terlalu perlahan', 'diam')], answer: 'jelas', done: 'Semua dengar, dan sedap didengar!' },
  { id: 'tidur', scene: 'tidur', line: 'Kamu balik ke rumah. Adik sedang tidur.', options: [o('lembut', 'Beri salam dengan suara lembut', 'salam'), o('jerit', 'Jerit dari pintu', 'jerit'), o('hentak', 'Hentak kaki', 'hentak')], answer: 'lembut', done: 'Ibu dengar, adik terus tidur.' },
  { id: 'dulu', scene: 'kawan', line: 'Kamu nampak kawan di taman. Siapa boleh mula dahulu?', options: [o('saya', 'Saya mula dahulu', 'salam'), o('tunggu', 'Tunggu sampai dia pergi', 'diam')], answer: 'saya', done: 'Kawan terus datang bermain!' },
  { id: 'rasa', scene: 'nenek', line: 'Apa jadi apabila kita saling memberi salam?', options: [o('mesra', 'Kita jadi lebih mesra', 'mesra'), o('sedih', 'Kawan jadi sedih', 'sedih')], answer: 'mesra', done: 'Hati pun senang!' },
  { id: 'telefon', scene: 'telefon', line: 'Ayah telefon. Ayah beri salam dahulu.', options: [o('jawab', 'Jawab salam, kemudian berbual', 'jawab'), o('tutup', 'Tutup telefon', 'tutup'), o('jerit', 'Jerit “Apa?”', 'jerit')], answer: 'jawab', done: 'Ayah suka mendengar suara kamu!' },
];
export const visitSteps: readonly Option[] = [o('ketuk', 'Ketuk perlahan', 'ketuk'), o('salam', 'Beri salam', 'salam'), o('tunggu', 'Tunggu dijemput', 'tunggu'), o('masuk', 'Masuk', 'masuk')];

// ---- One visit to a room: five toys
const some = <T,>(from: readonly T[], n: number, rand: Rand) => shuffle(from, rand).slice(0, n);
const mixed = (from: readonly Option[], rand: Rand): Option[] => { const m = shuffle(from, rand); return m.every((x, i) => x === from[i]) ? [...m].reverse() : m; };
export const FIND = 3;
function letterToys(rand: Rand): Toy[] {
  const [a, b, c, d] = some(hijaiah, 4, rand), run = some(runs, 1, rand)[0];
  const find = (x: Hijaiah, i: number): Find => ({ kind: 'find', id: `cari${i}`, glyph: x.glyph, name: x.name, tiles: shuffle([...Array(FIND).fill(x.glyph), ...x.alike, ...x.alike], rand) });
  return [
    find(a, 1),
    { kind: 'pick', id: 'titik', line: 'Tengok titiknya. Di mana?', glyph: c.glyph, options: shuffle([c.dots, ...some(dotNames.filter((x) => x !== c.dots), 2, rand)], rand).map((x) => ({ id: x, text: x })), answer: c.dots, done: `${c.dots}. Ini huruf ${c.name}.` },
    find(b, 2),
    { kind: 'pick', id: 'nama', line: `Yang mana huruf ${d.name}?`, options: shuffle([d.glyph, ...d.alike.slice(0, 2)], rand).map((x) => ({ id: x, glyph: x })), answer: d.glyph, done: `Ya, ini huruf ${d.name}.` },
    { kind: 'pick', id: 'turutan', line: 'Huruf apa selepas ini?', row: run.row, options: shuffle([run.next, ...run.wrong], rand).map((x) => ({ id: x, glyph: x })), answer: run.next, done: 'Ya, ikut turutan!' },
  ];
}
function jawiToys(rand: Rand): Toy[] {
  const eight = some(partners, 8, rand), two = some(words, 2, rand), lone = rand() < 0.5, letter = some(lone ? loners : joiners, 1, rand)[0];
  const pair = (from: Letter[], i: number): Pair => ({ kind: 'pair', id: `padan${i}`, pairs: from, order: shuffle(from.map((x) => x.jawi), rand) });
  const spell = (word: Word, i: number): Spell => { const right = Array.from(word.jawi); let tiles = shuffle(right, rand); if (tiles.join('') === word.jawi) tiles = [...tiles].reverse(); return { kind: 'spell', id: `eja${i}`, word, tiles }; };
  return [
    pair(eight.slice(0, 4), 1),
    { kind: 'pick', id: 'sambung', line: 'Boleh huruf ini bersambung dengan huruf selepasnya?', glyph: letter, options: [{ id: 'boleh', text: 'Boleh', pic: 'gandeng' }, { id: 'tidak', text: 'Tidak boleh', pic: 'sendiri' }], answer: lone ? 'tidak' : 'boleh', done: lone ? 'Ya, huruf ini berdiri sendiri.' : 'Ya, huruf ini suka berpegangan tangan!' },
    spell(two[0], 1), pair(eight.slice(4), 2), spell(two[1], 2),
  ];
}
function salamToys(rand: Rand): Toy[] {
  const four = some(greetings, 4, rand).map((g): Pick => ({ kind: 'pick', ...g, options: shuffle(g.options, rand) }));
  const order: Order = { kind: 'order', id: 'ziarah', line: 'Kita sampai di rumah kawan. Susun dari mula.', steps: visitSteps, tiles: mixed(visitSteps, rand), done: 'Pintu dibuka. Selamat datang!' };
  return [four[0], four[1], order, four[2], four[3]];
}
export type RoomPlay = { id: RoomPlayId; name: string; route: string; hello: string; win: string; toys: (rand?: Rand) => Toy[]; standards: readonly string[]; about: Bi; note: Bi };
const room = (id: RoomPlayId, r: Omit<RoomPlay, 'id' | 'name' | 'route'>): RoomPlay => { const x = rooms.find((y) => y.id === id)! as { name: string; route: string }; return { id, name: x.name, route: x.route, ...r }; };
export const TOYS = 5;
export const roomPlays: Record<RoomPlayId, RoomPlay> = {
  quran: room('quran', { hello: 'Huruf-huruf bersembunyi di beranda. Jom cari!', win: 'Semua huruf sudah dijumpai!', toys: (rand = Math.random) => letterToys(rand), standards: ['SP 1.1.1'], about: bi('Beranda Huruf · al-Quran. Cari dan kenal huruf hijaiah dengan mata.', 'Letter Balcony · Al-Quran. Find and recognise hijaiah letters by eye. The game is in Malay.'), note: bi('Permainan ini melatih SP 1.1.1(i), iaitu mengenal huruf tunggal sahaja. Sebutan (makhraj), baris dan bacaan tidak dimasukkan dan tidak dibunyikan; belajar bersama guru al-Quran anak anda. Ejaan nama huruf mungkin berbeza sedikit di sekolah.', 'This game practises SP 1.1.1(i) only: recognising single letters. Pronunciation (makhraj), vowel marks and reading are not included and never played aloud; learn those with your child’s al-Quran teacher. Letter names may be spelled slightly differently at school.') }),
  hadis: room('hadis', { hello: 'Setiap salam, naik satu anak tangga!', win: 'Kita sudah sampai di atas!', toys: (rand = Math.random) => salamToys(rand), standards: ['SP 2.1.1'], about: bi('Tangga Salam · Hadis. Adab menyapa kawan, keluarga dan guru.', 'Salam Stairs · Hadith. Good manners for greeting friends, family and teachers. The game is in Malay.'), note: bi('Permainan ini menyentuh sebahagian SP 2.1.1: tingkah laku memberi dan menjawab salam mengikut situasi. Teks hadis, hukum dan salam kepada bukan Islam tidak dimasukkan; rujuk guru Pendidikan Islam. Semua situasi ialah hasil Zalea Studio sendiri.', 'This game covers part of SP 2.1.1: how to give and answer salam in different situations. The hadith text, rulings and greeting non-Muslims are not included; ask the Islamic Education teacher. All the situations are Zalea Studio’s own.') }),
  jawi: room('jawi', { hello: 'Jom main dengan huruf Jawi!', win: 'Meja Jawi penuh dengan perkataan!', toys: (rand = Math.random) => jawiToys(rand), standards: ['SP 7.1.1', 'SP 7.1.2', 'SP 7.1.3', 'SP 7.1.4'], about: bi('Meja Jawi · Jawi. Padankan huruf Rumi dan Jawi, kemudian bina perkataan.', 'Jawi Desk · Jawi script. Match Rumi and Jawi letters, then build words. The game is in Malay.'), note: bi('Jawi dibaca dari kanan ke kiri. Permainan ini melatih mengenal dan membaca; menulis perlu diamalkan di atas kertas. Perkataan yang digunakan ialah contoh dalam dokumen kurikulum.', 'Jawi is read from right to left. The game practises recognising and reading; writing needs paper and a pencil. The words used are examples given in the curriculum document.') }),
};
