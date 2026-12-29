// Perpustakaan Ajaib: Bahasa Melayu Tahun 2, KSSR (Semakan 2017). Ten magic books. Every activity is in Malay.
// Only the SP codes come from the DSKP; the short titles, sentences, stories and pantun are our own.
import { bi, type Bi } from './lang';
import { orderRound, sortRound, type LevelInfo, type OrderRound, type SortItem, type SortRound } from './play-rounds';
import { range, sample, shuffle, type Rand } from './rand';
import { pustakaPath, type GameId, type Level } from './tahun-2';
import audio from './tahun-2-bm-audio.json';
import { mixCards, one, pickRounds, type ChainRound, type FixRound, type GapRound, type JoinRound, type MakeRound, type PickRound, type ReadRound, type SceneRound, type VerseRound, type Voice } from './word-rounds';

export const dskpBM2 = { title: 'Dokumen Standard Kurikulum dan Pentaksiran Bahasa Melayu Tahun 2 (SK)', publisher: 'Bahagian Pembangunan Kurikulum, Kementerian Pendidikan Malaysia', edition: 'KSSR (Semakan 2017), terbitan 2016' } as const;

export const pustakaStandards: Record<string, Bi> = {
  '1.1.1': bi('Mendengar dan mengecam ayat', 'Listening to and recognising sentences'),
  '1.1.2': bi('Mendengar dan mengikut suruhan', 'Listening to and following instructions'),
  '1.1.3': bi('Mendengar dan memahami pesanan', 'Listening to and understanding messages'),
  '2.2.1': bi('Maklumat tersurat, tersirat dan idea utama', 'Stated facts, hints and the main idea'),
  '2.3.1': bi('Nilai murni dalam cerita', 'Good values in a story'),
  '3.2.1': bi('Membina perkataan daripada suku kata', 'Building words from syllables'),
  '3.2.2': bi('Memilih jawapan yang lengkap', 'Choosing a full answer'),
  '3.2.3': bi('Menyusun maklumat', 'Putting information in order'),
  '3.2.4': bi('Imlak: mengeja perkataan yang didengar', 'Dictation: spelling words you hear'),
  '3.3.1': bi('Menulis cerita pendek dengan bantuan', 'Writing a short story with help'),
  '3.3.2': bi('Membetulkan ejaan dan tanda baca', 'Fixing spelling and punctuation'),
  '4.1.1': bi('Simpulan bahasa dan perumpamaan', 'Malay idioms and sayings'),
  '4.2.1': bi('Ciri-ciri pantun', 'What makes a pantun'),
  '4.2.3': bi('Ciri-ciri sajak', 'What makes a poem'),
  '4.3.1': bi('Mencipta pantun dengan bantuan', 'Making a pantun with help'),
  '5.1.1': bi('Kata nama, kata ganti nama dan penjodoh bilangan', 'Nouns, pronouns and counting words'),
  '5.1.2': bi('Kata kerja aktif dan pasif', 'Active and passive verbs'),
  '5.1.3': bi('Kata adjektif', 'Adjectives'),
  '5.1.4': bi('Kata tugas: arah, hubung, sendi, tanya, perintah dan seru', 'Place words, joining words, question words, commands and exclamations'),
  '5.2.1': bi('Imbuhan awalan dan akhiran', 'Prefixes and suffixes'),
  '5.2.2': bi('Kata majmuk', 'Compound words'),
  '5.2.3': bi('Kata ganda', 'Doubled words'),
  '5.3.1': bi('Pola ayat, ayat penyata, tanya dan perintah', 'Sentence patterns, statements, questions and commands'),
  '5.3.2': bi('Ayat tunggal dan ayat majmuk', 'Simple and joined sentences'),
};

export type BookId = Extract<GameId, 'dengar' | 'eja' | 'nama' | 'sifat' | 'tugas' | 'imbuhan' | 'ayat' | 'cerita' | 'pantun' | 'tulis'>;
export type Book = { id: BookId; game: BookId; name: Bi; text: Bi; route: string; icon: string; cover: string };
const bk = (id: BookId, slug: string, name: Bi, text: Bi, icon: string, cover: string): Book => ({ id, game: id, name, text, route: `${pustakaPath}/${slug}`, icon, cover });
export const books: readonly Book[] = [
  bk('dengar', 'cengkerang-cerita', bi('Cengkerang Cerita', 'Story Shell'), bi('Dengar dan buat', 'Listen and do'), 'cengkerang', '#1f6f8b'),
  bk('eja', 'kolam-huruf', bi('Kolam Huruf', 'Letter Pond'), bi('Suku kata dan ejaan', 'Syllables and spelling'), 'teratai', '#3f7d4a'),
  bk('nama', 'kad-ajaib', bi('Kad Ajaib', 'Magic Cards'), bi('Kata nama dan penjodoh bilangan', 'Nouns and counting words'), 'kadajaib', '#b5452f'),
  bk('sifat', 'cermin-kata', bi('Cermin Kata', 'Word Mirror'), bi('Kata kerja dan kata adjektif', 'Verbs and adjectives'), 'cermin', '#8a4a6b'),
  bk('tugas', 'jambatan-kata', bi('Jambatan Kata', 'Word Bridge'), bi('Kata arah, hubung dan tanya', 'Place, joining and question words'), 'jambatan', '#a8641a'),
  bk('imbuhan', 'mesin-imbuhan', bi('Mesin Imbuhan', 'Word-Part Machine'), bi('Kata ganda, majmuk dan imbuhan', 'Doubled, joined and built-up words'), 'gear', '#4b5d73'),
  bk('ayat', 'rantai-ayat', bi('Rantai Ayat', 'Sentence Chain'), bi('Bina ayat yang lengkap', 'Build whole sentences'), 'rantai', '#2f6db0'),
  bk('cerita', 'buku-hidup', bi('Buku Hidup', 'Living Book'), bi('Baca dan faham cerita', 'Read and understand stories'), 'buku', '#c2571f'),
  bk('pantun', 'pokok-pantun', bi('Pokok Pantun', 'Pantun Tree'), bi('Pantun, sajak dan peribahasa', 'Pantun, poems and sayings'), 'pokok', '#2b8a6a'),
  bk('tulis', 'meja-penulis', bi('Meja Penulis', 'Writer’s Desk'), bi('Betulkan dan tulis cerita', 'Fix it and write a story'), 'pensil', '#9a3146'),
];

const lv = (level: Level, ms: string, en: string, codes: readonly string[]): LevelInfo => ({ level, name: bi(ms, en), codes });
const ROUNDS = 5;
const voice = (id: string): Voice => { const c = audio.clips.find((x) => x.id === id)!; return { src: c.path, text: c.text }; };

// ---- 1. Cengkerang Cerita ----
export const dengarLevels = [lv(1, 'Dengar dan teka', 'Listen and guess', ['1.1.1']), lv(2, 'Dengar dan buat', 'Listen and do', ['1.1.2']), lv(3, 'Pesanan panjang', 'Longer messages', ['1.1.2', '1.1.3'])] as const;
export type DengarRound = PickRound | SceneRound;
const things: Record<string, string> = { bola: 'bola', buku: 'buku', kucing: 'kucing', epal: 'epal', topi: 'topi', payung: 'payung' };
const spots = { on: 'di atas kotak', in: 'di dalam kotak', under: 'di bawah meja', left: 'di sebelah kiri meja', right: 'di sebelah kanan meja' } as const;
type MSpot = keyof typeof spots;
const riddles: readonly [string, string, string, string, string][] = [
  ['r-paus', 'paus', 'gajah', 'arnab', 'Paus'], ['r-gajah', 'gajah', 'lembu', 'tikus', 'Gajah'], ['r-payung', 'payung', 'bola', 'kerusi', 'Payung'], ['r-cawan', 'cawan', 'buku', 'topi', 'Cawan'],
  ['r-epal', 'epal', 'tembikai', 'kelapa', 'Epal'], ['r-penyu', 'penyu', 'kucing', 'lembu', 'Penyu'], ['r-buku', 'buku', 'baldi', 'bola', 'Buku'], ['r-bas', 'bas', 'kapal', 'robot', 'Bas'],
];
const orders: readonly [string, ...[string, MSpot][]][] = [
  ['s-bola-dalam', ['bola', 'in']], ['s-buku-atas', ['buku', 'on']], ['s-kucing-bawah', ['kucing', 'under']], ['s-epal-dalam', ['epal', 'in']], ['s-topi-kiri', ['topi', 'left']], ['s-payung-kanan', ['payung', 'right']], ['s-bola-bawah', ['bola', 'under']], ['s-topi-atas', ['topi', 'on']],
];
const longOrders: readonly [string, ...[string, MSpot][]][] = [
  ['d-epal-buku', ['epal', 'in'], ['buku', 'under']], ['d-kucing-bola', ['kucing', 'on'], ['bola', 'left']], ['d-topi-payung', ['topi', 'in'], ['payung', 'right']],
];
const messages: readonly [string, string, string, string, string][] = [
  ['p-cikgu', 'Apakah yang perlu dibawa esok?', 'Botol air dan topi', 'Payung dan bola', 'Buku dan pensil'],
  ['p-ibu', 'Apakah yang perlu dibeli di kedai?', 'Susu dan telur', 'Roti dan epal', 'Beras dan ikan'],
  ['p-ayah', 'Apakah yang perlu dibuat sebelum ke sekolah?', 'Siram pokok bunga', 'Basuh kereta', 'Kemas bilik tidur'],
];
function sceneOf([id, ...moves]: readonly [string, ...[string, MSpot][]], rand: Rand): SceneRound {
  const used = moves.map((m) => m[0]);
  return { kind: 'scene', code: '1.1.2', ask: one(moves.length > 1 ? 'Dengar dua suruhan ini, kemudian buat.' : 'Dengar suruhan ini, kemudian buat.'), say: voice(id), moves: moves.map(([thing, spot]) => ({ thing, spot })), things: shuffle([...used, ...sample(Object.keys(things).filter((t) => !used.includes(t)), 4 - used.length, rand)], rand),
    clue: one('Dengar sekali lagi: apa bendanya, dan di mana?'), fact: one(moves.map(([t, s]) => `${t[0].toUpperCase()}${t.slice(1)} ${spots[s]}.`).join(' ') + ' Betul!') };
}
export function dengarVisit(level: Level, rand: Rand): DengarRound[] {
  if (level === 1) return sample(riddles, ROUNDS, rand).map(([id, a, b, c, name]) => ({ kind: 'pick', code: '1.1.1', ask: one('Dengar teka-teki ini. Apakah itu?'), say: voice(id), options: shuffle([a, b, c].map((x) => ({ id: x, icon: x })), rand), answer: a, clue: one('Dengar sekali lagi. Cari kata pentingnya.'), fact: one(`${name}! Kamu mendengar dengan teliti.`) }));
  if (level === 2) return sample(orders, ROUNDS, rand).map((o) => sceneOf(o, rand));
  return [...sample(longOrders, 2, rand).map((o) => sceneOf(o, rand)), ...shuffle(messages, rand).map(([id, ask, a, b, c]): PickRound => ({ kind: 'pick', code: '1.1.3', ask: one(ask), say: voice(id), options: shuffle([a, b, c].map((x) => ({ id: x, text: x })), rand), answer: a, clue: one('Dengar pesanan itu sekali lagi.'), fact: one(`Ya: ${a[0].toLowerCase()}${a.slice(1)}.`) }))];
}

// ---- 2. Kolam Huruf ----
export const ejaLevels = [lv(1, 'Susun suku kata', 'Build it from syllables', ['3.2.1']), lv(2, 'Imlak', 'Dictation', ['3.2.4']), lv(3, 'Cari salah ejaan', 'Find the spelling mistake', ['3.3.2'])] as const;
export type EjaRound = ChainRound | FixRound;
const syllables: readonly [string, string, string][] = [
  ['kelapa', 'ke-la-pa', 'pu'], ['kerusi', 'ke-ru-si', 'sa'], ['tembikai', 'tem-bi-kai', 'ka'], ['merpati', 'mer-pa-ti', 'to'], ['pensil', 'pen-sil', 'sal'], ['gajah', 'ga-jah', 'jag'], ['lembu', 'lem-bu', 'len'], ['penyu', 'pe-nyu', 'nu'], ['payung', 'pa-yung', 'yun'], ['cermin', 'cer-min', 'cre'], ['kepompong', 'ke-pom-pong', 'pon'], ['pelampung', 'pe-lam-pung', 'lan'],
];
const dictation: readonly [string, string, string][] = [['sekolah', 'se-ko-lah', 'la'], ['keluarga', 'ke-lu-ar-ga', 'wa'], ['gembira', 'gem-bi-ra', 'gen'], ['membaca', 'mem-ba-ca', 'men'], ['makanan', 'ma-ka-nan', 'nam'], ['belakang', 'be-la-kang', 'kan'], ['bersama', 'ber-sa-ma', 'be'], ['perpustakaan', 'per-pus-ta-ka-an', 'pes']];
const misspelt: readonly [string, string, string][] = [
  ['Adik pergi ke | skolah | setiap pagi.', 'sekolah', 'sekulah'], ['Ibu memasak | nasik | di dapur.', 'nasi', 'nassi'], ['Kami bermain di | taman | permainan | itew.', 'itu', 'ituh'], ['Bola | saye | jatuh ke dalam longkang.', 'saya', 'sayer'],
  ['Kucing itu | tido | di atas kerusi.', 'tidur', 'tidor'], ['Datuk minum | kopi | di | berandah.', 'beranda', 'brenda'], ['Kakak | membace | buku cerita.', 'membaca', 'membacak'], ['Ayah membeli | tige | biji epal.', 'tiga', 'tigah'], ['Hari ini hujan | labat.', 'lebat', 'lebad'],
];
const wrongWords = ['skolah', 'nasik', 'itew', 'saye', 'tido', 'berandah', 'membace', 'tige', 'labat'];
export function ejaVisit(level: Level, rand: Rand): EjaRound[] {
  if (level < 3) return sample(level === 1 ? syllables : dictation, ROUNDS, rand).map(([word, split, extra]): ChainRound => {
    const words = split.split('-');
    return { kind: 'chain', glue: true, code: level === 1 ? '3.2.1' : '3.2.4', ask: one(level === 1 ? 'Apakah nama gambar ini? Susun suku katanya.' : 'Dengar perkataan terakhir, kemudian susun suku katanya.'), icon: level === 1 ? word : undefined, say: level === 2 ? voice(`w-${word}`) : undefined, words, mixed: mixCards(words, [extra], rand), clue: one('Sebut perlahan-lahan. Apakah bunyi yang seterusnya?'), fact: one(`${words.join(' + ')} = ${word}`) };
  });
  return sample(misspelt, ROUNDS, rand).map(([line, answer, other], _, __): FixRound => {
    const parts = line.split(/ \| ?/).map((s) => s.trim()), bad = parts.findIndex((p) => wrongWords.includes(p.replace('.', ''))), stop = parts[bad].endsWith('.') ? '.' : '';
    const clean = parts.map((p, i) => (i === bad && stop ? p.slice(0, -1) : p));
    return { kind: 'fix', code: '3.3.2', ask: one('Satu perkataan salah ejaannya. Ketik perkataan itu.'), parts: stop ? [...clean, '.'] : clean, bad, options: shuffle([answer, other, clean[bad]], rand), answer, clue: one('Baca setiap perkataan perlahan-lahan. Yang mana ganjil?'), fact: one(`Ejaan yang betul ialah “${answer}”.`) };
  });
}

// ---- 3. Kad Ajaib ----
export const namaLevels = [lv(1, 'Kata nama am dan khas', 'Common and proper nouns', ['5.1.1']), lv(2, 'Kata ganti nama', 'Pronouns', ['5.1.1']), lv(3, 'Penjodoh bilangan', 'Counting words', ['5.1.1'])] as const;
export type NamaRound = SortRound | GapRound;
const it = (bin: string, names: string): SortItem[] => names.split(',').map((n) => ({ id: n, name: one(n), bin }));
const nouns: readonly SortItem[] = [...it('am', 'kucing,sekolah,sungai,guru,buah,kereta,negeri,buku'), ...it('khas', 'Siti,Melaka,Kuala Lumpur,Sungai Pahang,Encik Raju,Gunung Kinabalu,Mei Ling,Hari Malaysia')];
type G = readonly [string, string, string, string, string, string]; // before, after, answer, two others, fact
const gap = (code: string, ask: string, clue: string, pool: readonly G[], n: number, rand: Rand): GapRound[] => sample(pool, n, rand).map(([before, after, answer, b, c, fact]) => ({ kind: 'gap', code, ask: one(ask), before, after, options: shuffle([answer, b, c].filter(Boolean), rand), answer, clue: one(clue), fact: one(fact) }));
const pronouns: readonly G[] = [
  ['Siti suka membaca.', 'membaca setiap malam.', 'Dia', 'Mereka', 'Kita', '“Dia” menggantikan nama Siti, seorang sahaja.'],
  ['Ali dan saya murid Tahun 2.', 'belajar di kelas yang sama.', 'Kami', 'Mereka', 'Beliau', '“Kami” bermaksud saya dan orang lain.'],
  ['Abu dan Chong bermain bola.', 'sangat gembira.', 'Mereka', 'Dia', 'Saya', '“Mereka” menggantikan lebih daripada seorang.'],
  ['Cikgu, bolehkah', 'pergi ke tandas?', 'saya', 'dia', 'mereka', '“Saya” digunakan untuk diri sendiri dengan sopan.'],
  ['Guru besar kami baik hati.', 'selalu menyapa murid.', 'Beliau', 'Kita', 'Saya', '“Beliau” digunakan untuk orang yang dihormati.'],
  ['Aina, adakah buku ini milik', '?', 'awak', 'mereka berdua', 'kami', '“Awak” digunakan untuk kawan yang diajak bercakap.'],
  ['Ayah, jom', 'semua pergi ke taman!', 'kita', 'dia', 'beliau', '“Kita” termasuk orang yang diajak bercakap.'],
];
const counters: readonly [string, string, number, string, string, string][] = [
  ['ekor', 'kucing', 3, 'biji', 'buah', 'kucing'], ['ekor', 'ikan', 4, 'batang', 'helai', 'ikan'], ['biji', 'epal', 3, 'ekor', 'orang', 'epal'], ['biji', 'telur', 5, 'helai', 'ekor', 'telur'], ['buah', 'buku', 2, 'ekor', 'orang', 'buku'], ['buah', 'kereta', 2, 'biji', 'helai', 'kereta'], ['batang', 'pensil', 4, 'buah', 'ekor', 'pensil'], ['helai', 'baju', 3, 'batang', 'biji', 'baju'], ['kuntum', 'bunga', 3, 'ekor', 'batang', 'bunga'], ['kaki', 'payung', 2, 'ekor', 'biji', 'payung'], ['orang', 'murid', 3, 'ekor', 'buah', 'murid'], ['helai', 'daun', 4, 'ekor', 'orang', 'daun'],
];
const malay = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima'];
export function namaVisit(level: Level, rand: Rand): NamaRound[] {
  if (level === 1) return range(1, 2).map(() => sortRound('5.1.1', one('Nama biasa atau nama khas? Hantar setiap kad.'), [{ id: 'am', name: one('Kata nama am'), why: one('Itu nama biasa untuk semua benda sejenis. Huruf pertamanya kecil.') }, { id: 'khas', name: one('Kata nama khas'), why: one('Itu nama khas untuk satu sahaja. Lihat huruf besarnya.') }], nouns, 3, one('Kata nama khas bermula dengan huruf besar.'), rand));
  if (level === 2) return gap('5.1.1', 'Siapa yang dimaksudkan? Seret kata ganti nama.', 'Fikir: seorang atau ramai? Saya, kawan atau orang lain?', pronouns, ROUNDS, rand);
  return sample(counters, ROUNDS, rand).map(([answer, thing, count, b, c, icon]) => ({ kind: 'gap', code: '5.1.1', ask: one('Seret penjodoh bilangan yang betul.'), before: malay[count], after: thing, icon, count, options: shuffle([answer, b, c], rand), answer, clue: one(answer === 'ekor' ? 'Ini haiwan. Haiwan ada penjodohnya sendiri.' : answer === 'orang' ? 'Ini manusia. Manusia ada penjodohnya sendiri.' : 'Lihat bentuknya: bulat kecil, panjang, nipis atau besar?'), fact: one(`${malay[count]} ${answer} ${thing}.`) }));
}

// ---- 4. Cermin Kata ----
export const sifatLevels = [lv(1, 'Kata kerja atau kata adjektif?', 'Verb or adjective?', ['5.1.2', '5.1.3']), lv(2, 'Warna, ukuran dan bentuk', 'Colour, size and shape', ['5.1.3']), lv(3, 'Ayat aktif jadi pasif', 'Active to passive', ['5.1.2'])] as const;
export type SifatRound = SortRound | GapRound | ChainRound;
const kinds: readonly SortItem[] = [...it('kerja', 'melompat,menulis,memasak,berlari,membaca,menyanyi'), ...it('adjektif', 'tinggi,cantik,manis,rajin,bersih,laju')];
const looks: readonly SortItem[] = [...it('warna', 'merah,hijau,kuning,biru'), ...it('ukuran', 'panjang,tinggi,pendek,besar'), ...it('bentuk', 'bulat,bujur,leper,lonjong')];
const describe: readonly G[] = [
  ['Saya bangun', 'untuk pergi ke sekolah.', 'awal', 'merah', 'bulat', '“Awal” ialah kata adjektif waktu.'], ['Ular itu berbadan', '.', 'panjang', 'awal', 'lewat', '“Panjang” ialah kata adjektif ukuran.'],
  ['Bola itu berbentuk', '.', 'bulat', 'hijau', 'lama', '“Bulat” ialah kata adjektif bentuk.'], ['Gula rasanya', '.', 'manis', 'tinggi', 'bujur', '“Manis” menerangkan rasa.'], ['Daun pokok itu berwarna', '.', 'hijau', 'bulat', 'lewat', '“Hijau” ialah kata adjektif warna.'],
];
const flips: readonly [string, string, string, string, string][] = [ // doer, verb, thing, passive verb, stray card
  ['Ali', 'membaca', 'buku itu', 'dibaca', 'membaca'], ['Ibu', 'memasak', 'nasi itu', 'dimasak', 'memasak'], ['Kakak', 'menyiram', 'bunga itu', 'disiram', 'menyiram'], ['Ayah', 'membasuh', 'kereta itu', 'dibasuh', 'membasuh'], ['Raju', 'menendang', 'bola itu', 'ditendang', 'menendang'], ['Mei Ling', 'menulis', 'surat itu', 'ditulis', 'menulis'], ['Datuk', 'membaiki', 'kerusi itu', 'dibaiki', 'membaiki'],
];
const Cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export function sifatVisit(level: Level, rand: Rand): SifatRound[] {
  if (level === 1) return range(1, 2).map((n) => sortRound(n === 1 ? '5.1.2' : '5.1.3', one('Perbuatan atau sifat? Hantar setiap kata.'), [{ id: 'kerja', name: one('Kata kerja'), why: one('Bolehkah kamu lakukan perkara itu? Kalau boleh, itu kata kerja.') }, { id: 'adjektif', name: one('Kata adjektif'), why: one('Kata itu menerangkan sifat. Cuba sebut “sangat” di hadapannya.') }], kinds, 3, one('Kata kerja ialah perbuatan. Kata adjektif menerangkan sifat.'), rand));
  if (level === 2) return [sortRound('5.1.3', one('Warna, ukuran atau bentuk?'), [{ id: 'warna', name: one('Warna'), why: one('Itu nama warna.') }, { id: 'ukuran', name: one('Ukuran'), why: one('Itu memberitahu saiz sesuatu.') }, { id: 'bentuk', name: one('Bentuk'), why: one('Itu memberitahu rupa bentuk sesuatu.') }], looks, 2, one('Kata adjektif boleh menerangkan warna, ukuran dan bentuk.'), rand), ...gap('5.1.3', 'Seret kata yang sesuai ke dalam ayat.', 'Apakah yang diterangkan: warna, ukuran, bentuk, rasa atau waktu?', describe, 3, rand)];
  return sample(flips, ROUNDS, rand).map(([who, verb, thing, passive, stray]) => { const words = [Cap(thing), passive, 'oleh', who]; return { kind: 'chain', code: '5.1.2', ask: one('Terbalikkan ayat dalam cermin. Mulakan dengan bendanya.'), show: `${who} ${verb} ${thing}.`, words, mixed: mixCards(words, [stray], rand), end: '.', clue: one('Dalam cermin, benda di hadapan, kemudian kata kerja “di-”, kemudian “oleh”.'), fact: one(`${verb} → ${passive}. Maksudnya sama.`) }; });
}

// ---- 5. Jambatan Kata ----
export const tugasLevels = [lv(1, 'Kata arah', 'Place words', ['5.1.4']), lv(2, 'Kata hubung dan sendi', 'Joining and linking words', ['5.1.4']), lv(3, 'Tanya, perintah dan seru', 'Questions, commands and exclamations', ['5.1.4'])] as const;
export type TugasRound = SceneRound | GapRound;
const joiners: readonly G[] = [
  ['Adik menangis', 'dia lapar.', 'kerana', 'atau', 'ke', '“Kerana” memberitahu sebab.'], ['Kamu mahu susu', 'jus?', 'atau', 'kerana', 'dari', '“Atau” digunakan untuk membuat pilihan.'], ['Saya suka epal', 'tembikai.', 'dan', 'kerana', 'ke', '“Dan” menggabungkan dua benda.'], ['Kereta itu kecil', 'laju.', 'tetapi', 'atau', 'kerana', '“Tetapi” menunjukkan perbezaan.'],
  ['Ibu pergi', 'pasar.', 'ke', 'dan', 'oleh', '“Ke” menunjukkan tempat yang dituju.'], ['Kapal terbang itu datang', 'Sabah.', 'dari', 'daripada', 'kepada', '“Dari” digunakan untuk tempat dan arah.'], ['Kek ini dibuat', 'tepung.', 'daripada', 'dari', 'ke', '“Daripada” digunakan untuk bahan dan orang.'], ['Raju memberi bunga', 'gurunya.', 'kepada', 'ke', 'di', '“Kepada” digunakan untuk orang.'], ['Farah memotong kertas', 'gunting.', 'dengan', 'untuk', 'dari', '“Dengan” menunjukkan alat yang digunakan.'],
];
const askers: readonly G[] = [
  ['', 'nama guru kamu?', 'Siapakah', 'Bilakah', 'Di manakah', '“Siapakah” bertanya tentang orang.'], ['', 'kamu tinggal?', 'Di manakah', 'Siapakah', 'Berapakah', '“Di manakah” bertanya tentang tempat.'], ['', 'harga epal ini?', 'Berapakah', 'Siapakah', 'Bilakah', '“Berapakah” bertanya tentang bilangan atau harga.'], ['', 'hari jadi kamu?', 'Bilakah', 'Di manakah', 'Siapakah', '“Bilakah” bertanya tentang masa.'], ['', 'kamu lewat hari ini?', 'Mengapakah', 'Siapakah', 'Berapakah', '“Mengapakah” bertanya tentang sebab.'],
];
const calls: readonly G[] = [
  ['', 'buang sampah di sini!', 'Jangan', 'Amboi', 'Siapakah', '“Jangan” ialah kata larangan.'], ['', 'ambilkan buku itu.', 'Tolong', 'Aduh', 'Bilakah', '“Tolong” meminta bantuan dengan sopan.'], ['', 'duduk, cikgu.', 'Sila', 'Jangan', 'Aduh', '“Sila” menjemput dengan sopan.'], ['', ', sakitnya kaki saya!', 'Aduh', 'Sila', 'Tolong', '“Aduh” menunjukkan rasa sakit.'], ['', ', cantiknya bunga ini!', 'Wah', 'Jangan', 'Aduh', '“Wah” menunjukkan rasa kagum.'],
];
export function tugasVisit(level: Level, rand: Rand): TugasRound[] {
  if (level === 1) { const where = shuffle(Object.keys(spots) as MSpot[], rand), who = sample(Object.keys(things), ROUNDS, rand); return where.map((spot, i): SceneRound => ({ kind: 'scene', code: '5.1.4', ask: one(`${Cap(who[i])} itu ${spots[spot]}. Letakkannya di situ.`), moves: [{ thing: who[i], spot }], things: [who[i]], clue: one(`Baca kata arah: “${spots[spot]}”.`), fact: one(`Betul! “${Cap(spots[spot])}” memberitahu tempatnya.`) })); }
  if (level === 2) return gap('5.1.4', 'Pilih papan yang melengkapkan jambatan.', 'Baca seluruh ayat dengan kata itu. Adakah maksudnya jelas?', joiners, 6, rand);
  return [...gap('5.1.4', 'Mulakan soalan ini dengan kata tanya.', 'Apakah yang ditanya: orang, tempat, masa, sebab atau bilangan?', askers, 3, rand), ...gap('5.1.4', 'Pilih kata yang sesuai untuk memulakan ayat.', 'Adakah orang itu melarang, meminta tolong, menjemput atau terkejut?', calls, 3, rand)];
}

// ---- 6. Mesin Imbuhan ----
export const imbuhanLevels = [lv(1, 'Kata ganda dan majmuk', 'Doubled and compound words', ['5.2.2', '5.2.3']), lv(2, 'Imbuhan awalan', 'Prefixes', ['5.2.1']), lv(3, 'Imbuhan akhiran', 'Suffixes', ['5.2.1'])] as const;
export type ImbuhanRound = JoinRound | PickRound;
const doubles: readonly [string, string, string][] = [['buku', 'buku', 'sebuah'], ['kucing', 'kucing', 'seekor'], ['bunga', 'bunga', 'sekuntum'], ['murid', 'murid', 'seorang'], ['epal', 'epal', 'sebiji']];
const compounds: readonly [string, string, string, string, string, string][] = [
  ['kapal', 'terbang', 'angin', 'raya', 'kapalterbang', 'Kenderaan ini terbang di langit.'], ['kereta', 'api', 'hijau', 'raya', 'keretapi', 'Kenderaan ini bergerak di atas landasan.'], ['bunga', 'raya', 'api', 'putih', 'bungaraya', 'Ini bunga kebangsaan Malaysia.'], ['kipas', 'angin', 'air', 'raya', 'kipasangin', 'Benda ini menyejukkan bilik.'], ['papan', 'putih', 'api', 'terbang', 'papanputih', 'Guru menulis di sini.'],
];
type J = readonly [string, string, string, string, string, string, string, string]; // root, part, other, other, result, before, after, note
const prefixes: readonly J[] = [
  ['lari', 'ber-', 'me-', 'ter-', 'berlari', 'Adik', 'di padang.', ''], ['main', 'ber-', 'me-', 'pe-', 'bermain', 'Kami', 'bola selepas sekolah.', ''], ['sapu', 'me-', 'ber-', 'ter-', 'menyapu', 'Kakak', 'lantai.', 'Huruf s gugur menjadi meny-.'], ['tulis', 'me-', 'ber-', 'ter-', 'menulis', 'Raju', 'surat.', 'Huruf t gugur menjadi men-.'], ['baca', 'me-', 'ber-', 'ter-', 'membaca', 'Siti', 'buku.', 'Di hadapan b, me- menjadi mem-.'],
  ['gigit', 'di-', 'me-', 'ber-', 'digigit', 'Kaki Abu', 'nyamuk.', ''], ['jatuh', 'ter-', 'me-', 'di-', 'terjatuh', 'Pinggan itu', 'dengan tidak sengaja.', 'ter- menunjukkan tidak sengaja.'], ['nyanyi', 'pe-', 'di-', 'ter-', 'penyanyi', 'Orang yang menyanyi ialah', '.', 'pe- boleh menunjukkan orang.'], ['lukis', 'pe-', 'di-', 'ter-', 'pelukis', 'Orang yang melukis ialah', '.', 'pe- boleh menunjukkan orang.'],
];
const suffixes: readonly J[] = [
  ['makan', '-an', '-kan', '-i', 'makanan', 'Nasi lemak ialah', 'kegemaran saya.', ''], ['minum', '-an', '-kan', '-i', 'minuman', 'Susu ialah', 'yang berkhasiat.', ''], ['main', '-an', '-kan', '-i', 'mainan', 'Adik menyimpan', 'di dalam kotak.', ''], ['bersih', '-kan', '-an', '-i', 'bersihkan', 'Tolong', 'meja ini.', ''], ['ambil', '-kan', '-an', '-i', 'ambilkan', 'Tolong', 'saya sebatang pensil.', ''], ['hormat', '-i', '-an', '-kan', 'hormati', '', 'ibu bapa dan guru kamu.', ''], ['sayang', '-i', '-an', '-kan', 'sayangi', '', 'haiwan peliharaan kamu.', ''], ['dekat', '-i', '-an', '-kan', 'dekati', 'Jangan', 'api itu.', ''],
];
const join = (pool: readonly J[], side: 'pre' | 'post', rand: Rand): JoinRound[] => sample(pool, ROUNDS, rand).map(([root, answer, b, c, result, before, after, note]) => ({ kind: 'join', code: '5.2.1', ask: one(side === 'pre' ? 'Pasang awalan yang betul pada kata dasar.' : 'Pasang akhiran yang betul pada kata dasar.'), root, side, options: shuffle([answer, b, c], rand), answer, result: before ? result : Cap(result), line: [before, after], clue: one('Baca ayat itu dengan kata yang baharu. Adakah bunyinya betul?'), fact: one(`${side === 'pre' ? `${answer} + ${root}` : `${root} + ${answer}`} = ${result}. ${note}`.trim()) }));
export function imbuhanVisit(level: Level, rand: Rand): ImbuhanRound[] {
  if (level === 2) return join(prefixes, 'pre', rand);
  if (level === 3) return join(suffixes, 'post', rand);
  return [
    ...sample(doubles, 2, rand).map(([w, icon, si]): PickRound => ({ kind: 'pick', code: '5.2.3', ask: one('Mesin membuat banyak! Kata manakah yang betul?'), show: { icon: `${icon}*4` }, options: shuffle([{ id: 'a', text: `${w}-${w}` }, { id: 'b', text: `${si} ${w}` }, { id: 'c', text: `empat ${w}-${w}` }], rand), answer: 'a', clue: one(`“${Cap(si)}” bermaksud satu sahaja. Kalau ada nombor, kata itu tidak digandakan.`), fact: one(`“${Cap(w)}-${w}” bermaksud banyak ${w}.`) })),
    ...sample(compounds, 3, rand).map(([root, answer, b, c, icon, hint]): JoinRound => ({ kind: 'join', code: '5.2.2', ask: one(`${hint} Cantumkan dua kata.`), root, side: 'post', options: shuffle([answer, b, c], rand), answer, result: `${root} ${answer}`, line: ['', ''], icon, clue: one('Lihat gambar. Apakah nama penuhnya?'), fact: one(`${Cap(root)} ${answer}: dua kata, satu maksud.`) })),
  ];
}

// ---- 7. Rantai Ayat ----
export const ayatLevels = [lv(1, 'Bina ayat mudah', 'Build simple sentences', ['5.3.1']), lv(2, 'Penyata, tanya atau perintah?', 'Statement, question or command?', ['5.3.1']), lv(3, 'Cantum dua ayat', 'Join two sentences', ['5.3.2'])] as const;
export type AyatRound = ChainRound | GapRound;
const simple: readonly [string, string][] = [
  ['Ayah saya|seorang|guru', 'Siapa? Ayah saya. Apa tentangnya? Seorang guru.'], ['Adik|menyanyi|lagu|Negaraku', 'Siapa? Adik. Buat apa? Menyanyi lagu Negaraku.'], ['Bunga itu|sangat|cantik', 'Apa? Bunga itu. Bagaimana? Sangat cantik.'], ['Ibu|berada|di|dapur', 'Siapa? Ibu. Di mana? Di dapur.'], ['Kucing itu|mengejar|seekor|tikus', 'Apa? Kucing itu. Buat apa? Mengejar seekor tikus.'], ['Rumah|kami|di tepi|sungai', 'Apa? Rumah kami. Di mana? Di tepi sungai.'], ['Murid-murid|membersihkan|kelas', 'Siapa? Murid-murid. Buat apa? Membersihkan kelas.'],
];
const marks: readonly [string, string, string][] = [
  ['Siapakah nama kawan baik kamu', '?', 'Ini ayat tanya. Kata tanyanya “siapakah”.'], ['Di manakah kasut saya', '?', 'Ini ayat tanya. Kata tanyanya “di manakah”.'], ['Jangan berlari di tangga', '!', 'Ini ayat perintah. Ia melarang.'], ['Tutup pintu itu sekarang', '!', 'Ini ayat perintah. Ia menyuruh.'], ['Saya suka makan tembikai', '.', 'Ini ayat penyata. Ia memberitahu sesuatu.'], ['Hari ini hari Isnin', '.', 'Ini ayat penyata. Ia memberitahu sesuatu.'], ['Berapakah umur kamu', '?', 'Ini ayat tanya. Kata tanyanya “berapakah”.'],
];
const joined: readonly [string, string, string, string][] = [
  ['Ali membaca buku. Ali minum susu.', 'Ali|membaca buku|sambil|minum susu', 'kerana', '“Sambil” bermaksud dua perkara serentak.'], ['Adik menangis. Adik terjatuh.', 'Adik|menangis|kerana|terjatuh', 'atau', '“Kerana” memberitahu sebab.'], ['Siti suka epal. Siti suka tembikai.', 'Siti|suka epal|dan|tembikai', 'kerana', '“Dan” menggabungkan dua perkara.'], ['Baju itu lama. Baju itu cantik.', 'Baju itu|lama|tetapi|cantik', 'kerana', '“Tetapi” menunjukkan perbezaan.'], ['Raju mandi. Kemudian Raju tidur.', 'Raju|mandi|lalu|tidur', 'atau', '“Lalu” menunjukkan perkara seterusnya.'],
];
export function ayatVisit(level: Level, rand: Rand): AyatRound[] {
  if (level === 1) return sample(simple, ROUNDS, rand).map(([s, fact]) => { const words = s.split('|'); return { kind: 'chain', code: '5.3.1', ask: one('Sambungkan rantai menjadi satu ayat.'), words, mixed: mixCards(words, [], rand), end: '.', clue: one('Mulakan dengan siapa atau apa. Kad itu ada huruf besar.'), fact: one(fact) }; });
  if (level === 2) return sample(marks, ROUNDS, rand).map(([before, answer, fact]) => ({ kind: 'gap', code: '5.3.1', ask: one('Baca ayat ini. Seret tanda baca yang betul.'), before, after: '', glue: true, options: ['.', '?', '!'], answer, clue: one('Adakah ayat ini memberitahu, bertanya atau menyuruh?'), fact: one(fact) }));
  return shuffle(joined, rand).map(([show, s, stray, fact]) => { const words = s.split('|'); return { kind: 'chain', code: '5.3.2', ask: one('Cantumkan dua ayat ini menjadi satu.'), show, words, mixed: mixCards(words, [stray], rand), end: '.', clue: one('Mulakan dengan nama atau benda. Kata hubung duduk di tengah.'), fact: one(fact) }; });
}

// ---- 8. Buku Hidup ----
export const ceritaLevels = [lv(1, 'Cari jawapan dalam cerita', 'Find the answer in the story', ['2.2.1']), lv(2, 'Baca petunjuk', 'Read the hints', ['2.2.1']), lv(3, 'Idea utama dan nilai', 'Main idea and values', ['2.2.1', '2.3.1'])] as const;
type Story = { title: string; lines: readonly string[]; find: readonly [string, number][]; hint: readonly [string, string, string, string]; idea: readonly [string, string, string]; value: readonly [string, string, string] };
export const stories: readonly Story[] = [
  { title: 'Payung Mei Ling', lines: ['Hujan turun dengan lebat selepas sekolah.', 'Mei Ling membuka payung merahnya.', 'Dia nampak Amir berdiri di hentian bas.', 'Baju Amir sudah basah.', 'Mei Ling memanggil Amir, lalu mereka berjalan pulang bersama-sama.'], find: [['Apakah warna payung Mei Ling?', 1], ['Di manakah Amir berdiri?', 2], ['Bagaimanakah cuaca selepas sekolah?', 0]],
    hint: ['Mengapakah Amir berdiri di hentian bas?', 'Dia tidak membawa payung.', 'Dia mahu membeli payung.', 'Dia suka baju basah.'], idea: ['Mei Ling berkongsi payung dengan Amir.', 'Amir membeli payung baharu.', 'Hentian bas itu penuh.'], value: ['baik hati', 'jimat', 'berani'] },
  { title: 'Kebun Datuk', lines: ['Setiap pagi, Datuk menyiram pokok cili di kebun.', 'Kavin membantu Datuk mencabut rumput.', 'Selepas dua bulan, pokok cili itu berbuah lebat.', 'Datuk memberi cili kepada jiran-jiran.', 'Semua orang tersenyum.'], find: [['Siapakah yang mencabut rumput?', 1], ['Kepada siapakah Datuk memberi cili?', 3], ['Bilakah Datuk menyiram pokok cili?', 0]],
    hint: ['Mengapakah pokok cili itu berbuah lebat?', 'Pokok itu dijaga setiap hari.', 'Pokok itu dibeli di kedai.', 'Jiran-jiran tersenyum.'], idea: ['Datuk dan Kavin menjaga kebun cili.', 'Jiran-jiran menanam bunga.', 'Kavin suka makan cili.'], value: ['rajin', 'berani', 'jujur'] },
  { title: 'Dompet di Kantin', lines: ['Farah terjumpa sebuah dompet di kantin.', 'Di dalamnya ada wang sepuluh ringgit.', 'Farah membawa dompet itu ke pejabat sekolah.', 'Dompet itu milik Cikgu Rani.', 'Cikgu Rani mengucapkan terima kasih kepada Farah.'], find: [['Berapakah wang di dalam dompet itu?', 1], ['Siapakah pemilik dompet itu?', 3], ['Di manakah Farah terjumpa dompet itu?', 0]],
    hint: ['Bagaimanakah perasaan Cikgu Rani?', 'Lega dan gembira.', 'Marah dan sedih.', 'Mengantuk dan lapar.'], idea: ['Farah memulangkan dompet yang dijumpainya.', 'Farah membeli makanan di kantin.', 'Cikgu Rani bekerja di pejabat.'], value: ['jujur', 'rajin', 'jimat'] },
  { title: 'Kek untuk Ibu', lines: ['Hari ini hari jadi Ibu.', 'Adik memecahkan telur dan Kakak mengacau tepung.', 'Ayah memasukkan adunan ke dalam ketuhar.', 'Dapur mereka penuh dengan tepung!', 'Ibu pulang, lalu semua orang menyanyi untuknya.'], find: [['Siapakah yang memasukkan adunan ke dalam ketuhar?', 2], ['Hari ini hari jadi siapa?', 0], ['Siapakah yang memecahkan telur?', 1]],
    hint: ['Mengapakah mereka membuat kek?', 'Mereka mahu meraikan Ibu.', 'Mereka mahu menjual kek.', 'Mereka mahu mengemas dapur.'], idea: ['Satu keluarga membuat kek untuk Ibu.', 'Ayah membeli ketuhar baharu.', 'Adik suka makan telur.'], value: ['bekerjasama', 'jujur', 'jimat'] },
];
export function ceritaVisit(level: Level, rand: Rand): ReadRound[] {
  const pages = shuffle(stories, rand);
  if (level === 1) return pages.flatMap((s, i) => sample(s.find, i < 2 ? 2 : 1, rand).map(([ask, line]): ReadRound => ({ kind: 'read', code: '2.2.1', ask: one(`${ask} Ketik baris yang menjawab.`), title: s.title, lines: s.lines, line, clue: one('Cari kata dalam soalan itu, kemudian baca baris itu sekali lagi.'), fact: one(`Ya: “${s.lines[line]}”`) })));
  const choose = (s: Story, code: string, ask: string, [answer, b, c]: readonly string[], clue: string, fact: string): ReadRound => ({ kind: 'read', code, ask: one(ask), title: s.title, lines: s.lines, options: shuffle([answer, b, c], rand), answer, clue: one(clue), fact: one(fact) });
  if (level === 2) return pages.map((s) => choose(s, '2.2.1', s.hint[0], s.hint.slice(1), 'Jawapannya tidak ditulis terus. Kumpulkan petunjuk dalam cerita.', 'Tepat! Kamu membaca petunjuk dalam cerita.'));
  return pages.slice(0, 2).flatMap((s) => [choose(s, '2.2.1', 'Apakah idea utama cerita ini?', s.idea, 'Fikir tentang seluruh cerita, bukan satu baris sahaja.', 'Ya, itulah inti cerita ini.'), choose(s, '2.3.1', 'Apakah nilai murni dalam cerita ini?', s.value, 'Apakah perbuatan baik yang mereka lakukan?', `Ya! Mereka menunjukkan sikap ${s.value[0]}.`)]);
}

// ---- 9. Pokok Pantun ----
export const pantunLevels = [lv(1, 'Lengkapkan pantun', 'Finish the pantun', ['4.2.1']), lv(2, 'Peribahasa', 'Sayings', ['4.1.1']), lv(3, 'Sajak dan pantun sendiri', 'Poems and your own pantun', ['4.2.3', '4.3.1'])] as const;
export type PantunRound = VerseRound | PickRound | GapRound | SortRound | MakeRound;
export const pantuns: readonly (readonly [string, string, string, string])[] = [
  ['Pergi ke kedai membeli roti,', 'Roti dimakan bersama kaya;', 'Rajin membantu setiap hari,', 'Ibu dan bapa berasa ceria.'],
  ['Burung merpati di atas dahan,', 'Terbang tinggi di waktu pagi;', 'Kalau bercakap biarlah sopan,', 'Kawan gembira, kita disayangi.'],
  ['Anak itik berenang di kolam,', 'Itik jantan berbulu putih;', 'Sebelum tidur di waktu malam,', 'Gosok gigi hingga bersih.'],
  ['Layang-layang naik ke awan,', 'Talinya panjang berwarna merah;', 'Bahagi bekal dengan kawan,', 'Makan bersama lebih meriah.'],
  ['Hujan turun membasahi laman,', 'Katak melompat di dalam parit;', 'Kalau bermain dengan teman,', 'Jangan bergaduh walau sedikit.'],
];
const idioms: readonly [string, string, string, string, string][] = [
  ['Kakak ringan tulang. Dia selalu membantu Ibu.', 'ringan tulang', 'rajin', 'kurus', 'malas'], ['Hakim ulat buku. Setiap hari dia ke perpustakaan.', 'ulat buku', 'suka membaca', 'suka makan', 'suka ulat'], ['Nenek membawa buah tangan dari Ipoh.', 'buah tangan', 'hadiah', 'sarung tangan', 'buah epal'], ['Ravi kaki bangku. Bolanya selalu tersasar.', 'kaki bangku', 'tidak pandai bermain bola', 'suka duduk', 'sakit kaki'], ['Adik mulut murai. Dia bercakap dari pagi hingga malam.', 'mulut murai', 'suka bercakap', 'suka burung', 'lapar'],
];
const likes: readonly G[] = [
  ['Air itu sejuk macam', '.', 'ais', 'api', 'arang', '“Sejuk macam ais” membandingkan dua benda.'], ['Rambut Mei Ling hitam macam', '.', 'arang', 'kapas', 'ais', '“Hitam macam arang” membandingkan warna.'], ['Beg kosong itu ringan macam', '.', 'kapas', 'batu', 'besi', '“Ringan macam kapas” membandingkan berat.'], ['Mereka saling membantu, bagai aur dengan', '.', 'tebing', 'kucing', 'awan', '“Bagai aur dengan tebing” bermaksud saling membantu.'], ['Dua sahabat itu rapat, bagai isi dengan', '.', 'kuku', 'batu', 'laut', '“Bagai isi dengan kuku” bermaksud sangat rapat.'],
];
const poetry: readonly SortItem[] = [...it('pantun', 'Empat baris serangkap,Ada pembayang dan maksud,Rima akhir abab'), ...it('sajak', 'Bentuknya bebas,Bilangan baris bebas,Rima tidak ditetapkan')];
export function pantunVisit(level: Level, rand: Rand): PantunRound[] {
  if (level === 1) return shuffle(pantuns, rand).map((lines, i): VerseRound => { const gapAt = 2 + (i % 2), others = sample(pantuns.filter((p) => p !== lines), 2, rand).map((p) => p[gapAt]); return { kind: 'verse', code: '4.2.1', ask: one('Dua baris awal ialah pembayang. Lengkapkan maksudnya.'), lines: [...lines], gap: gapAt, options: shuffle([lines[gapAt], ...others], rand), rhyme: [0, 1, 0, 1], clue: one(gapAt === 2 ? 'Bunyi akhirnya mesti sama dengan baris pertama.' : 'Bunyi akhirnya mesti sama dengan baris kedua.'), fact: one('Rimanya a-b-a-b. Baris 1 dan 3 sama bunyi, baris 2 dan 4 sama bunyi.') }; });
  if (level === 2) return [...sample(idioms, 3, rand).map(([show, phrase, a, b, c]): PickRound => ({ kind: 'pick', code: '4.1.1', ask: one(`Apakah maksud “${phrase}”?`), show: { text: show }, options: shuffle([a, b, c].map((x) => ({ id: x, text: x })), rand), answer: a, clue: one('Baca ayat keduanya. Maksudnya bukan seperti perkataan itu.'), fact: one(`“${Cap(phrase)}” bermaksud ${a}.`) })), ...gap('4.1.1', 'Lengkapkan perbandingan ini.', 'Fikir: benda manakah yang memang begitu?', likes, 3, rand)];
  return [sortRound('4.2.3', one('Ciri pantun atau ciri sajak?'), [{ id: 'pantun', name: one('Pantun'), why: one('Pantun ada peraturan: empat baris, pembayang, maksud dan rima.') }, { id: 'sajak', name: one('Sajak'), why: one('Sajak lebih bebas daripada pantun.') }], poetry, 2, one('Pantun ada peraturan. Sajak bebas.'), rand),
    { kind: 'make', code: '4.3.1', ask: one('Cipta pantun kamu. Semua pilihan ini berima!'), title: 'Pantun Saya', lines: [['Pergi ke pasar membeli', 0], ['Singgah sebentar di tepi', 1], ['Saya belajar', 2], ['Supaya nanti menjadi', 3]], slots: [['betik,', 'itik,'], ['kota;', 'telaga;'], ['dengan baik,', 'dengan cantik,'], ['bijaksana.', 'berjaya.']], fact: one('Hebat! Baca pantun kamu kuat-kuat kepada seseorang.') },
    { kind: 'make', code: '4.3.1', ask: one('Sekarang cipta sajak pendek. Tiada jawapan salah.'), title: 'Hujan', lines: [['Hujan', 0], ['Menyanyi di atas', 1], ['Aku', 2], ['Di tepi jendela.']], slots: [['turun perlahan', 'turun lebat', 'datang lagi'], ['bumbung', 'daun', 'payungku'], ['tersenyum', 'menunggu', 'mendengar']], fact: one('Itulah sajak kamu. Sajak bebas bentuknya!') }];
}

// ---- 10. Meja Penulis ----
export const tulisLevels = [lv(1, 'Betulkan tanda baca', 'Fix the punctuation', ['3.3.2']), lv(2, 'Susun dan jawab', 'Order and answer', ['3.2.2', '3.2.3']), lv(3, 'Tulis cerita kamu', 'Write your own story', ['3.3.1'])] as const;
export type TulisRound = FixRound | OrderRound | PickRound | MakeRound;
const slips: readonly [string, number, string, string, string][] = [ // parts, wrong part, right one, other option, fact
  ['saya|suka|membaca.', 0, 'Saya', 'SAya', 'Ayat bermula dengan huruf besar.'], ['Kami|tinggal|di|ipoh.', 3, 'Ipoh.', 'iPoh.', 'Nama tempat bermula dengan huruf besar.'], ['Siapakah|nama|kamu.', 2, 'kamu?', 'kamu!', 'Ayat tanya berakhir dengan tanda tanya.'], ['Ibu|membeli|ikan|sayur|dan telur.', 2, 'ikan,', 'ikan.', 'Koma memisahkan benda dalam senarai.'], ['Kawan|saya|bernama|raju.', 3, 'Raju.', 'raJu.', 'Nama orang bermula dengan huruf besar.'], ['Bilakah|kita|akan|pulang!', 3, 'pulang?', 'pulang.', 'Ayat tanya berakhir dengan tanda tanya.'], ['Hari|ini|hari|jumaat.', 3, 'Jumaat.', 'juMaat.', 'Nama hari bermula dengan huruf besar.'],
];
const tasks: readonly [string, string[], string][] = [
  ['Cara membuat roti telur. Susun langkahnya.', ['Pecahkan telur ke dalam mangkuk', 'Kacau telur itu', 'Celup roti ke dalam telur', 'Minta orang dewasa menggorengnya'], 'Langkah yang tersusun mudah diikuti.'], ['Cara meminjam buku. Susun langkahnya.', ['Pilih sebuah buku', 'Bawa buku ke kaunter', 'Baca buku di rumah', 'Pulangkan buku itu'], 'Langkah yang tersusun mudah diikuti.'], ['Pagi Amin. Susun mengikut masa.', ['Amin bangun tidur', 'Amin mandi', 'Amin bersarapan', 'Amin menaiki bas sekolah'], 'Cerita mengikut masa mudah difahami.'],
];
const replies: readonly [string, string, string, string][] = [
  ['Apakah kegemaran kamu pada waktu lapang?', 'Saya suka melukis pada waktu lapang.', 'Melukis.', 'Saya lapang.'], ['Di manakah kamu tinggal?', 'Saya tinggal di Taman Mawar.', 'Taman.', 'Saya tinggal semalam.'], ['Mengapakah kita perlu membasuh tangan?', 'Kita membasuh tangan supaya bersih daripada kuman.', 'Tangan.', 'Kita ada dua tangan.'], ['Bilakah kamu bermain bola?', 'Saya bermain bola pada waktu petang.', 'Petang.', 'Bola saya besar.'],
];
const drafts: readonly MakeRound[] = [
  { kind: 'make', code: '3.3.1', ask: one('Pilih kata untuk menulis cerita kamu. Semua pilihan betul.'), title: 'Hari Cuti Saya', lines: [['Pada hari Sabtu, saya pergi ke', 0], ['Saya pergi bersama', 1], ['Di sana, kami', 2], ['Saya berasa sangat', 3]], slots: [['pantai.', 'zoo.', 'kampung.'], ['keluarga saya.', 'nenek saya.', 'sepupu saya.'], ['makan bersama-sama.', 'mengambil gambar.', 'berjalan-jalan.'], ['gembira.', 'seronok.', 'teruja.']], fact: one('Cerita kamu ada tempat, orang, perbuatan dan perasaan.') },
  { kind: 'make', code: '3.3.1', ask: one('Tulis tentang seekor haiwan. Semua pilihan betul.'), title: 'Haiwan Kesayangan', lines: [['Saya ada seekor', 0], ['Badannya', 1], ['Ia suka', 2], ['Setiap hari, saya', 3]], slots: [['kucing.', 'arnab.', 'ayam.'], ['kecil dan comel.', 'gebu dan lembut.', 'putih dan bersih.'], ['tidur.', 'bermain.', 'makan.'], ['memberinya makan.', 'menjaganya.', 'membersihkan sangkarnya.']], fact: one('Kamu sudah menulis satu perenggan lengkap!') },
  { kind: 'make', code: '3.3.1', ask: one('Reka satu cerita ajaib! Semua pilihan betul.'), title: 'Buku Ajaib', lines: [['Pada suatu malam, saya membuka sebuah buku', 0], ['Tiba-tiba,', 1], ['Saya', 2], ['Akhirnya, saya', 3]], slots: [['lama.', 'emas.', 'besar.'], ['seekor naga keluar!', 'buku itu bercahaya!', 'saya terbang!'], ['terkejut.', 'ketawa.', 'melambai.'], ['pulang ke rumah.', 'terjaga daripada tidur.', 'mendapat kawan baharu.']], fact: one('Cerita kamu ada permulaan, kejadian dan penamat.') },
];
export function tulisVisit(level: Level, rand: Rand): TulisRound[] {
  if (level === 1) return sample(slips, ROUNDS, rand).map(([s, bad, answer, other, fact]) => { const parts = s.split('|'); return { kind: 'fix', code: '3.3.2', ask: one('Ada satu kesilapan. Ketik tempat yang salah.'), parts, bad, options: shuffle([answer, other, parts[bad]], rand), answer, clue: one('Periksa huruf besar, koma dan tanda di hujung ayat.'), fact: one(fact) }; });
  if (level === 2) return [...sample(tasks, 2, rand).map(([ask, steps, fact]) => orderRound('3.2.3', one(ask), steps.map((s) => ({ id: s, name: one(s) })), one(fact), rand)), ...sample(replies, 3, rand).map(([q, a, b, c]): PickRound => ({ kind: 'pick', code: '3.2.2', ask: one('Pilih jawapan yang lengkap.'), show: { text: q }, options: shuffle([a, b, c].map((x) => ({ id: x, text: x })), rand), answer: a, clue: one('Jawapan lengkap ialah satu ayat penuh yang menjawab soalan.'), fact: one('Ayat penuh, dan menjawab soalan. Bagus!') }))];
  return shuffle(drafts, rand);
}
