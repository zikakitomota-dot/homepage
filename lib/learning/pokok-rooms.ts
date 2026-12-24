// Six rooms of Rumah Pokok Kelip: Beranda Huruf (SP 1.1.1, telling single hijaiah letters apart by eye),
// Tangga Salam (SP 2.1.1, greeting manners by situation), Meja Jawi (SP 7.1.1 to 7.1.4), and
// Jendela Langit, Perigi Jernih and Sudut Kisah (further down, with where their facts come from).
// The rules of rumah-pokok.ts hold here too: no al-Quran, hadis, doa or zikir text, no computer voice (so no letter
// sounds either: makhraj belongs with a teacher) and no rulings. The Arabic script below is single letters and the
// everyday Malay words the KP2027 document itself lists for SP 7.1.4 (page 57). Nothing else may be added without a reviewer.
import { bi, type Bi } from './lang';
import { rooms, shuffle, type Rand, type RoomPlayId } from './rumah-pokok';

export type Option = { id: string; text?: string; glyph?: string; pic?: string };
export type Pick = { kind: 'pick'; id: string; line: string; glyph?: string; row?: readonly string[]; scene?: string; options: readonly Option[]; answer: string; done: string; story?: readonly string[] };
/** Tap every thing that belongs. */
export type Belong = { kind: 'belong'; id: string; line: string; right: readonly string[]; tiles: readonly Option[]; hint: string; done: string };
/** Tap every copy of one letter. */
export type Find = { kind: 'find'; id: string; glyph: string; name: string; tiles: readonly string[] };
/** Match each Rumi letter with its Jawi letter. */
export type Pair = { kind: 'pair'; id: string; pairs: readonly Letter[]; order: readonly string[] };
/** Put a word together letter by letter, from right to left. */
export type Spell = { kind: 'spell'; id: string; word: Word; tiles: readonly string[] };
export type Order = { kind: 'order'; id: string; line: string; steps: readonly Option[]; tiles: readonly Option[]; done: string };
export type Toy = Pick | Belong | Find | Pair | Spell | Order;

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

// ---- Jendela Langit (SP 3.1.1, 3.1.2), Perigi Jernih (SP 4.1.2) and Sudut Kisah (SP 6.1.1)
// Only plain facts that published sources agree on: the names of the six Rukun Iman and five Rukun Islam, the order of
// washing in wuduk (Shafi'i, as JAKIM teaches it) and names in the Prophet's early life. NOT yet checked by a qualified
// teacher. No verses, hadis, doa, syahadah text or rulings, no order asked for Rukun Islam (sources differ), and no
// drawing of any prophet, family member or companion: JAKIM advises against it. The situations are our own.
export const iman: readonly Option[] = [o('allah', 'Percaya kepada Allah', 'bintang'), o('malaikat', 'Percaya kepada Malaikat', 'bintang'), o('kitab', 'Percaya kepada Kitab', 'bintang'), o('rasul', 'Percaya kepada Rasul', 'bintang'), o('akhirat', 'Percaya kepada Hari Akhirat', 'bintang'), o('qadar', 'Percaya kepada Qada dan Qadar', 'bintang')];
export const islam: readonly Option[] = [o('syahadah', 'Mengucap dua kalimah syahadah', 'ucap'), o('solat', 'Solat lima waktu', 'sejadah'), o('puasa', 'Puasa pada bulan Ramadan', 'puasa'), o('zakat', 'Membayar zakat', 'duit'), o('haji', 'Haji, jika mampu', 'kaabah')];
export const faithDays: readonly Scene[] = [
  { id: 'jumpa', line: 'Kamu jumpa duit di kantin. Tiada siapa nampak.', options: [o('beri', 'Beri kepada cikgu', 'duit'), o('simpan', 'Simpan sendiri', 'beg'), o('sorok', 'Sorok di bawah meja', 'sorok')], answer: 'beri', done: 'Kamu jujur walaupun tiada siapa nampak!' },
  { id: 'berbuka', line: 'Kakak berpuasa. Sudah hampir waktu berbuka.', options: [o('tolong', 'Tolong siapkan meja', 'makan'), o('ejek', 'Ejek kakak', 'ejek'), o('main', 'Terus bermain', 'main')], answer: 'tolong', done: 'Seronoknya berbuka bersama!' },
  { id: 'tabung', line: 'Ada tabung untuk orang yang susah.', options: [o('isi', 'Masukkan sedikit duit saku', 'duit'), o('goncang', 'Goncang tabung', 'tabung'), o('pergi', 'Lari jauh-jauh', 'lari')], answer: 'isi', done: 'Sedikit pun membantu!' },
  { id: 'ayah', line: 'Ayah sedang solat di ruang tamu.', options: [o('senyap', 'Main dengan senyap', 'senyap'), o('jerit', 'Jerit panggil ayah', 'jerit'), o('lari', 'Lari di depan ayah', 'lari')], answer: 'senyap', done: 'Ayah dapat solat dengan tenang.' },
];
export const washSteps: readonly Option[] = [o('muka', 'Basuh muka', 'muka'), o('tangan', 'Basuh tangan hingga siku', 'siku'), o('kepala', 'Sapu sebahagian kepala', 'kepala'), o('kaki', 'Basuh kaki hingga buku lali', 'bukulali')];
export const washFacts: readonly Scene[] = [
  { id: 'siku', line: 'Kita basuh tangan hingga ke mana?', options: [o('siku', 'Siku', 'siku'), o('jari', 'Jari sahaja', 'jari'), o('bahu', 'Bahu', 'bahu')], answer: 'siku', done: 'Ya, hingga ke siku. Kedua-dua belah!' },
  { id: 'lali', line: 'Kita basuh kaki hingga ke mana?', options: [o('lali', 'Buku lali', 'bukulali'), o('jari', 'Jari kaki sahaja', 'jarikaki'), o('lutut', 'Lutut', 'lutut')], answer: 'lali', done: 'Ya, hingga ke buku lali. Kedua-dua belah!' },
  { id: 'selepas', line: 'Selepas basuh muka, basuh apa pula?', options: [o('tangan', 'Tangan hingga siku', 'siku'), o('kaki', 'Kaki hingga buku lali', 'bukulali')], answer: 'tangan', done: 'Ya, muka dahulu, kemudian tangan.' },
  { id: 'akhir', line: 'Apa yang kita basuh paling akhir?', options: [o('kaki', 'Kaki hingga buku lali', 'bukulali'), o('muka', 'Muka', 'muka'), o('tangan', 'Tangan hingga siku', 'siku')], answer: 'kaki', done: 'Ya, kaki yang paling akhir.' },
];
export const waterDays: readonly Scene[] = [
  { id: 'paip', line: 'Kamu sudah siap berwuduk. Paip masih mengalir.', options: [o('tutup', 'Tutup paip', 'paip'), o('biar', 'Biarkan sahaja', 'mengalir'), o('main', 'Main air', 'simbah')], answer: 'tutup', done: 'Air tidak membazir!' },
  { id: 'air', line: 'Air mana untuk berwuduk?', options: [o('bersih', 'Air paip yang bersih', 'paip'), o('sirap', 'Air sirap', 'sirap'), o('koko', 'Air koko', 'koko')], answer: 'bersih', done: 'Ya, air yang bersih!' },
  { id: 'giliran', line: 'Ramai orang mahu berwuduk.', options: [o('tunggu', 'Tunggu giliran', 'tunggu'), o('tolak', 'Tolak orang di depan', 'tolak'), o('jerit', 'Jerit kuat-kuat', 'jerit')], answer: 'tunggu', done: 'Semua dapat giliran!' },
  { id: 'licin', line: 'Lantai tempat wuduk basah.', options: [o('perlahan', 'Jalan perlahan-lahan', 'jalan'), o('lari', 'Lari laju-laju', 'lari')], answer: 'perlahan', done: 'Kamu selamat, tidak tergelincir!' },
];
const says = (...texts: string[]): Option[] => texts.map((x) => ({ id: x, text: x }));
/** A short page to read, then one question about it. The answer is always on the page. */
export const pages: Record<'lahir' | 'keluarga' | 'dijaga', readonly Scene[]> = (() => {
  const lahir = ['Nabi Muhammad SAW lahir di Makkah.', 'Tahun itu dikenali sebagai Tahun Gajah.'], keluarga = ['Bapa Nabi Muhammad SAW bernama Abdullah.', 'Ibu baginda bernama Aminah.'];
  const susu = ['Semasa bayi, Nabi Muhammad SAW ada ibu susuan.', 'Namanya Halimah.'], jaga = ['Ibu bapa Nabi Muhammad SAW meninggal dunia semasa baginda kecil.', 'Datuk baginda, Abdul Muttalib, menjaga baginda.', 'Kemudian, bapa saudara baginda, Abu Talib, pula menjaga baginda.'];
  return {
    lahir: [{ id: 'tempat', story: lahir, line: 'Di mana Nabi Muhammad SAW lahir?', options: says('Makkah', 'Madinah', 'Mesir'), answer: 'Makkah', done: 'Ya, di Makkah.' }, { id: 'tahun', story: lahir, line: 'Tahun itu dikenali sebagai tahun apa?', options: says('Tahun Gajah', 'Tahun Unta', 'Tahun Kuda'), answer: 'Tahun Gajah', done: 'Ya, Tahun Gajah.' }],
    keluarga: [{ id: 'bapa', story: keluarga, line: 'Siapa nama bapa baginda?', options: says('Abdullah', 'Abu Talib', 'Abdul Muttalib'), answer: 'Abdullah', done: 'Ya, Abdullah.' }, { id: 'ibu', story: keluarga, line: 'Siapa nama ibu baginda?', options: says('Aminah', 'Halimah'), answer: 'Aminah', done: 'Ya, Aminah.' }],
    dijaga: [{ id: 'susuan', story: susu, line: 'Siapa nama ibu susuan baginda?', options: says('Halimah', 'Aminah'), answer: 'Halimah', done: 'Ya, Halimah.' }, { id: 'datuk', story: jaga, line: 'Siapa datuk baginda?', options: says('Abdul Muttalib', 'Abu Talib', 'Abdullah'), answer: 'Abdul Muttalib', done: 'Ya, Abdul Muttalib.' }, { id: 'saudara', story: jaga, line: 'Siapa bapa saudara baginda?', options: says('Abu Talib', 'Abdul Muttalib', 'Abdullah'), answer: 'Abu Talib', done: 'Ya, Abu Talib.' }],
  };
})();
export const kindDays: readonly Scene[] = [
  { id: 'yatim', line: 'Ada kawan baharu di kelas. Dia anak yatim.', options: [o('ajak', 'Ajak dia main bersama', 'mesra'), o('diam', 'Buat tak nampak', 'diam'), o('ejek', 'Ejek dia', 'ejek')], answer: 'ajak', done: 'Dia ada kawan baharu!' },
  { id: 'atuk', line: 'Datuk menjaga kamu hari ini.', options: [o('dengar', 'Dengar kata datuk', 'jawab'), o('lari', 'Lari keluar rumah', 'lari'), o('jerit', 'Jerit pada datuk', 'jerit')], answer: 'dengar', done: 'Datuk sayang kamu!' },
  { id: 'pakcik', line: 'Pak cik balik kerja. Dia penat.', options: [o('tolong', 'Tolong bawa begnya', 'beg'), o('kacau', 'Kacau dia', 'ejek'), o('biar', 'Buat tak nampak', 'diam')], answer: 'tolong', done: 'Pak cik rasa lega!' },
];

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
const ask = (g: Scene, rand: Rand): Pick => ({ kind: 'pick', ...g, options: shuffle(g.options, rand) });
function faithToys(rand: Rand): Toy[] {
  const [a, b] = some(faithDays, 2, rand), six = rand() < 0.5, what = six ? 'Rukun Iman' : 'Rukun Islam', n = six ? '6' : '5';
  const belong = (id: string, line: string, right: readonly Option[], extra: Option[], hint: string, done: string): Belong => ({ kind: 'belong', id, line, right: right.map((x) => x.id), tiles: shuffle([...right, ...extra], rand), hint, done });
  return [
    belong('iman', 'Cari 6 Rukun Iman.', iman, some(islam, 3, rand), 'Rukun Iman bermula dengan “Percaya”.', 'Itulah 6 Rukun Iman!'), ask(a, rand),
    belong('islam', 'Cari 5 Rukun Islam.', islam, some(iman, 3, rand), 'Itu Rukun Iman. Rukun Islam ialah perkara yang kita buat.', 'Itulah 5 Rukun Islam!'),
    { kind: 'pick', id: 'berapa', line: `Ada berapa ${what}?`, options: shuffle(says('4', '5', '6'), rand), answer: n, done: `Ya, ada ${n} ${what}.` }, ask(b, rand),
  ];
}
function washToys(rand: Rand): Toy[] {
  const [a, b] = some(washFacts, 2, rand), [c, d] = some(waterDays, 2, rand);
  return [{ kind: 'order', id: 'wuduk', line: 'Niat dahulu di dalam hati. Kemudian, susun cara berwuduk.', steps: washSteps, tiles: mixed(washSteps, rand), done: 'Muka, tangan, kepala, kaki. Betul turutannya!' }, ask(c, rand), ask(a, rand), ask(d, rand), ask(b, rand)];
}
function storyToys(rand: Rand): Toy[] {
  const one = (from: readonly Scene[]) => ask(some(from, 1, rand)[0], rand), [a, b] = some(kindDays, 2, rand);
  return [one(pages.lahir), one(pages.keluarga), ask(a, rand), one(pages.dijaga), ask(b, rand)];
}
export type RoomPlay = { id: RoomPlayId; name: string; route: string; hello: string; win: string; toys: (rand?: Rand) => Toy[]; standards: readonly string[]; about: Bi; note: Bi };
const room = (id: RoomPlayId, r: Omit<RoomPlay, 'id' | 'name' | 'route'>): RoomPlay => { const x = rooms.find((y) => y.id === id)!; return { id, name: x.name, route: x.route, ...r }; };
export const TOYS = 5;
export const roomPlays: Record<RoomPlayId, RoomPlay> = {
  quran: room('quran', { hello: 'Huruf-huruf bersembunyi di beranda. Jom cari!', win: 'Semua huruf sudah dijumpai!', toys: (rand = Math.random) => letterToys(rand), standards: ['SP 1.1.1'], about: bi('Beranda Huruf · al-Quran. Cari dan kenal huruf hijaiah dengan mata.', 'Letter Balcony · Al-Quran. Find and recognise hijaiah letters by eye. The game is in Malay.'), note: bi('Permainan ini melatih SP 1.1.1(i), iaitu mengenal huruf tunggal sahaja. Sebutan (makhraj), baris dan bacaan tidak dimasukkan dan tidak dibunyikan; belajar bersama guru al-Quran anak anda. Ejaan nama huruf mungkin berbeza sedikit di sekolah.', 'This game practises SP 1.1.1(i) only: recognising single letters. Pronunciation (makhraj), vowel marks and reading are not included and never played aloud; learn those with your child’s al-Quran teacher. Letter names may be spelled slightly differently at school.') }),
  hadis: room('hadis', { hello: 'Setiap salam, naik satu anak tangga!', win: 'Kita sudah sampai di atas!', toys: (rand = Math.random) => salamToys(rand), standards: ['SP 2.1.1'], about: bi('Tangga Salam · Hadis. Adab menyapa kawan, keluarga dan guru.', 'Salam Stairs · Hadith. Good manners for greeting friends, family and teachers. The game is in Malay.'), note: bi('Permainan ini menyentuh sebahagian SP 2.1.1: tingkah laku memberi dan menjawab salam mengikut situasi. Teks hadis, hukum dan salam kepada bukan Islam tidak dimasukkan; rujuk guru Pendidikan Islam. Semua situasi ialah hasil Zalea Studio sendiri.', 'This game covers part of SP 2.1.1: how to give and answer salam in different situations. The hadith text, rulings and greeting non-Muslims are not included; ask the Islamic Education teacher. All the situations are Zalea Studio’s own.') }),
  akidah: room('akidah', { hello: 'Bintang di langit ada nama. Jom kenal!', win: 'Langit penuh dengan bintang!', toys: (rand = Math.random) => faithToys(rand), standards: ['SP 3.1.1', 'SP 3.1.2'], about: bi('Jendela Langit · Akidah. Kenal Rukun Iman dan Rukun Islam.', 'Sky Window · Faith. Get to know the Rukun Iman and Rukun Islam. The game is in Malay.'), note: bi('Permainan ini menyentuh sebahagian SP 3.1.1 dan SP 3.1.2: mengenal nama Rukun Iman dan Rukun Islam. Maksud setiap rukun dan lafaz syahadah perlu dipelajari bersama guru. Rukun Islam tidak disusun mengikut nombor kerana susunannya berbeza antara rujukan. Semua situasi ialah hasil Zalea Studio sendiri.', 'This game covers part of SP 3.1.1 and SP 3.1.2: recognising the names of the Rukun Iman and Rukun Islam. The meaning of each one, and the words of the syahadah, should be learned with a teacher. The Rukun Islam are not numbered because references list them in different orders. All the situations are Zalea Studio’s own.') }),
  fiqah: room('fiqah', { hello: 'Air perigi jernih. Jom belajar berwuduk!', win: 'Perigi jernih, semua gembira!', toys: (rand = Math.random) => washToys(rand), standards: ['SP 4.1.2'], about: bi('Perigi Jernih · Fiqah. Susun cara berwuduk dan jimatkan air.', 'Clear Well · Worship. Put the steps of wuduk in order and save water. The game is in Malay.'), note: bi('Permainan ini menyentuh sebahagian SP 4.1.2: turutan membasuh anggota wuduk mengikut mazhab Syafie, dan tidak membazir air. Perkara sunat, perkara yang membatalkan wuduk, hukum, doa dan amali solat tidak dimasukkan. Berwuduklah bersama ibu bapa atau guru.', 'This game covers part of SP 4.1.2: the order of washing in wuduk (Shafi’i school), and not wasting water. Recommended extras, what breaks wuduk, rulings, doa and solat practice are not included. Practise wuduk with a parent or teacher.') }),
  sirah: room('sirah', { hello: 'Buku kisah sudah dibuka. Jom baca!', win: 'Habis satu kisah!', toys: (rand = Math.random) => storyToys(rand), standards: ['SP 6.1.1'], about: bi('Sudut Kisah · Sirah. Baca kisah ringkas kelahiran dan keluarga Nabi Muhammad SAW.', 'Story Corner · Life of the Prophet. Read short facts about the birth and family of Prophet Muhammad SAW. The game is in Malay.'), note: bi('Permainan ini menyentuh sebahagian SP 6.1.1: tempat dan tahun kelahiran, nama ahli keluarga dan sikap yang boleh dicontohi. Tiada gambar Nabi, keluarga atau sahabat baginda. Peristiwa luar biasa (irhas) perlu dipelajari bersama guru. Semua situasi harian ialah hasil Zalea Studio sendiri.', 'This game covers part of SP 6.1.1: the place and year of birth, the names of family members and behaviour to follow. There are no pictures of the Prophet, the Prophet’s family or companions. The extraordinary events (irhas) should be learned with a teacher. All the everyday situations are Zalea Studio’s own.') }),
  jawi: room('jawi', { hello: 'Jom main dengan huruf Jawi!', win: 'Meja Jawi penuh dengan perkataan!', toys: (rand = Math.random) => jawiToys(rand), standards: ['SP 7.1.1', 'SP 7.1.2', 'SP 7.1.3', 'SP 7.1.4'], about: bi('Meja Jawi · Jawi. Padankan huruf Rumi dan Jawi, kemudian bina perkataan.', 'Jawi Desk · Jawi script. Match Rumi and Jawi letters, then build words. The game is in Malay.'), note: bi('Jawi dibaca dari kanan ke kiri. Permainan ini melatih mengenal dan membaca; menulis perlu diamalkan di atas kertas. Perkataan yang digunakan ialah contoh dalam dokumen kurikulum.', 'Jawi is read from right to left. The game practises recognising and reading; writing needs paper and a pencil. The words used are examples given in the curriculum document.') }),
};
