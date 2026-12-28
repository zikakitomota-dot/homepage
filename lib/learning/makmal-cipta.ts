// Sains Tahun 2 (KSSR Semakan 2017): "Makmal Cipta", ten stations along one long pipe.
// Learning-standard codes and short titles follow the DSKP below; all wording and activities are our own.
import { bi, type Bi } from './lang';
import { orderRound, sortRound, type LevelInfo, type OrderRound, type SortItem, type SortRound } from './play-rounds';
import { between, pick, range, sample, shuffle, type Rand } from './rand';
import { makmalPath, type GameId, type Level } from './tahun-2';

export const dskpSains2 = { title: 'Dokumen Standard Kurikulum dan Pentaksiran Sains Tahun 2, KSSR (Semakan 2017)', publisher: 'Bahagian Pembangunan Kurikulum, Kementerian Pendidikan Malaysia', edition: 'Terbitan 2016' } as const;

export type StationId = 'alat' | 'besar' | 'haiwan' | 'kebun' | 'bayang' | 'litar' | 'campur' | 'air' | 'angin' | 'bina';
export type Station = { id: StationId; slug: string; name: Bi; topic: string; text: Bi; route: string; game: GameId; icon: string };
const st = (id: StationId, slug: string, ms: string, en: string, topic: string, tms: string, ten: string, icon: string): Station => ({ id, slug, name: bi(ms, en), topic, text: bi(tms, ten), route: `${makmalPath}/${slug}`, game: id, icon });
export const stations: readonly Station[] = [
  st('alat', 'rak-alat', 'Rak Alat', 'Tool Rack', '1.0, 2.0', 'Alat dan peraturan', 'Tools and rules', 'kanta'),
  st('besar', 'dinding-tumbesaran', 'Dinding Tumbesaran', 'Growing Wall', '3.0', 'Manusia membesar', 'How people grow', 'kanak'),
  st('haiwan', 'kapsul-haiwan', 'Kapsul Haiwan', 'Animal Capsule', '4.0', 'Telur, anak dan kitar hidup', 'Eggs, young and life cycles', 'rama'),
  st('kebun', 'pod-benih', 'Pod Benih', 'Seed Pod', '5.0', 'Apa tumbuhan perlu', 'What plants need', 'cambah'),
  st('bayang', 'skrin-bayang', 'Skrin Bayang', 'Shadow Screen', '6.0', 'Terang, gelap dan bayang', 'Light, dark and shadows', 'suluh'),
  st('litar', 'papan-litar', 'Papan Litar', 'Circuit Board', '7.0', 'Nyalakan mentol', 'Light the bulb', 'mentol'),
  st('campur', 'mesin-asing', 'Mesin Asing', 'Separator', '8.0', 'Campuran dan larutan', 'Mixing and dissolving', 'penapis'),
  st('air', 'menara-air', 'Menara Air', 'Water Tower', '9.1', 'Aliran dan kitar air', 'Water flow and cycle', 'hujan'),
  st('angin', 'terowong-angin', 'Terowong Angin', 'Wind Tunnel', '9.2', 'Udara dan angin', 'Air and wind', 'kincir'),
  st('bina', 'bengkel-binaan', 'Bengkel Binaan', 'Building Workshop', '10.0', 'Pasang dan buka', 'Build and take apart', 'robot'),
];

export const scienceStandards: Record<string, Bi> = {
  '1.1.3': bi('Mengukur dan menggunakan nombor', 'Measuring and using numbers'), '1.2.4': bi('Membersihkan peralatan sains', 'Cleaning science tools'), '1.2.5': bi('Menyimpan peralatan sains', 'Storing science tools'), '2.1.1': bi('Mematuhi peraturan bilik sains', 'Following science room rules'),
  '3.1.2': bi('Perubahan diri sejak lahir', 'How we change from birth'), '3.1.3': bi('Tumbesaran berbeza antara individu', 'People grow differently'), '3.1.4': bi('Ciri yang diwarisi daripada keluarga', 'Traits come from family'), '3.1.5': bi('Contoh ciri yang diwarisi', 'Examples of inherited traits'),
  '4.1.2': bi('Mengelas haiwan ikut cara membiak', 'Sorting animals by how they have young'), '4.1.3': bi('Haiwan bertelur banyak dan sedikit', 'Animals that lay many or few eggs'), '4.1.4': bi('Haiwan melahirkan banyak dan sedikit anak', 'Animals that have many or few young'), '4.1.5': bi('Perubahan dalam kitar hidup haiwan', 'Changes in animal life cycles'), '4.1.6': bi('Anak yang menyerupai induk atau tidak', 'Young that look like the parent or not'),
  '5.1.2': bi('Keperluan biji benih untuk bercambah', 'What seeds need to sprout'), '5.1.4': bi('Urutan tumbesaran tumbuhan', 'Order of plant growth'), '5.1.5': bi('Keperluan tumbuhan untuk membesar', 'What plants need to grow'),
  '6.1.1': bi('Sumber cahaya', 'Sources of light'), '6.1.2': bi('Aktiviti dalam terang dan gelap', 'Activities in light and dark'), '6.1.3': bi('Bagaimana bayang terhasil', 'How shadows are made'), '6.1.4': bi('Kejelasan bayang-bayang', 'How clear a shadow is'),
  '7.1.1': bi('Komponen litar elektrik', 'Parts of a circuit'), '7.1.2': bi('Fungsi komponen litar', 'What each part does'), '7.1.3': bi('Membina litar lengkap', 'Building a complete circuit'), '7.1.4': bi('Sebab mentol tidak menyala', 'Why a bulb does not light'), '7.1.6': bi('Konduktor dan penebat', 'Conductors and insulators'),
  '8.1.2': bi('Cara mengasingkan campuran', 'Ways to separate mixtures'), '8.1.3': bi('Bahan yang larut dan tidak larut', 'What dissolves and what does not'), '8.1.4': bi('Cara melarutkan dengan lebih cepat', 'Dissolving things faster'),
  '9.1.1': bi('Sumber air semula jadi', 'Natural sources of water'), '9.1.2': bi('Arah aliran air', 'Which way water flows'), '9.1.4': bi('Urutan kitar air', 'Order of the water cycle'), '9.2.2': bi('Gas dalam udara', 'Gases in air'), '9.2.3': bi('Udara yang bergerak ialah angin', 'Moving air is wind'), '9.2.4': bi('Kesan angin dalam kehidupan', 'How wind affects life'),
  '10.1.2': bi('Mengenal pasti komponen binaan', 'Finding the parts of a build'), '10.1.3': bi('Memasang komponen ikut manual', 'Building from a manual'), '10.1.5': bi('Membuka binaan mengikut urutan', 'Taking a build apart in order'),
};

const lv = (level: Level, ms: string, en: string, ...codes: string[]): LevelInfo => ({ level, name: bi(ms, en), codes });
/** "id|Malay|English|bin" lines, with the picture named after the id unless a fifth part says otherwise ("-" for none). */
const things = (...lines: string[]): SortItem[] => lines.map((l) => { const [id, ms, en, bin, icon] = l.split('|'); return { id, name: bi(ms, en), bin, icon: icon === '-' ? undefined : icon ?? id }; });
const steps = (...lines: string[]) => lines.map((l) => { const [id, ms, en, icon] = l.split('|'); return { id, name: bi(ms, en), icon: icon === '-' ? undefined : icon ?? id }; });
const bin = (id: string, ms: string, en: string, wms: string, wen: string) => ({ id, name: bi(ms, en), why: bi(wms, wen) });

// ---- 1 Rak Alat ----
export const alatLevels = [lv(1, 'Pilih alat', 'Pick the tool', '1.1.3'), lv(2, 'Kemas makmal', 'Tidy the lab', '1.2.4', '1.2.5'), lv(3, 'Selamat atau bahaya?', 'Safe or unsafe?', '2.1.1')];
const rules = things('r1|Ikut arahan guru|Follow the teacher|ok|-', 'r2|Basuh tangan selepas siap|Wash hands afterwards|ok|-', 'r3|Beritahu guru jika kaca pecah|Tell the teacher if glass breaks|ok|-', 'r4|Simpan alat di tempatnya|Put tools back|ok|-', 'r5|Berjalan perlahan|Walk slowly|ok|-', 'r6|Lap air yang tumpah|Wipe up spills|ok|-',
  'x1|Berlari di bilik sains|Run in the science room|no|-', 'x2|Makan semasa eksperimen|Eat during an experiment|no|-', 'x3|Rasa bahan yang tidak dikenali|Taste unknown things|no|-', 'x4|Main tolak-menolak|Push each other|no|-', 'x5|Kutip kaca dengan tangan|Pick up glass by hand|no|-', 'x6|Guna alat tanpa kebenaran|Use tools without asking|no|-');
export type AlatRound = SortRound | OrderRound;
export function alatVisit(level: Level, rand: Rand): AlatRound[] {
  if (level === 1) return shuffle([
    ['pembaris|Pembaris|Ruler|a', 'penimbang|Penimbang|Scale|b', 'silinder|Silinder penyukat|Measuring cylinder|c', 'a|Tinggi pokok|Height of a plant', 'b|Jisim batu|Mass of a stone', 'c|Isi padu air|Volume of water'],
    ['pita|Pita ukur|Tape measure|a', 'penimbang|Penimbang|Scale|b', 'jam|Jam randik|Stopwatch|c', 'a|Lilitan batang|Around a trunk', 'b|Jisim badan|Body mass', 'c|Masa larian|Time of a run'],
    ['kanta|Kanta pembesar|Magnifying glass|a', 'silinder|Silinder penyukat|Measuring cylinder|b', 'pembaris|Pembaris|Ruler|c', 'a|Lihat semut dekat-dekat|Look closely at an ant', 'b|Sukat 50 ml air|Measure 50 ml of water', 'c|Panjang daun|Length of a leaf'],
  ], rand).map((r) => sortRound('1.1.3', bi('Hantar alat yang betul kepada setiap tugas.', 'Send the right tool to each job.'), r.slice(3).map((l) => { const [id, ms, en] = l.split('|'); return bin(id, ms, en, `Alat ini untuk: ${ms.toLowerCase()}.`, `This tool is for: ${en.toLowerCase()}.`); }), things(...r.slice(0, 3)), 1, bi('Alat yang betul, ukuran yang betul!', 'The right tool gives the right measurement!'), rand));
  if (level === 2) return [
    orderRound('1.2.4', bi('Eksperimen sudah siap. Susun cara kemas bikar.', 'The experiment is over. Put the steps for cleaning the beaker in order.'), steps('b1|Kosongkan bikar|Empty the beaker|-', 'b2|Cuci dengan air|Wash it with water|-', 'b3|Lap hingga kering|Wipe it dry|-', 'b4|Simpan di rak|Put it on the rack|-'), bi('Kosong, cuci, lap, simpan. Kemas!', 'Empty, wash, dry, store. Tidy!'), rand),
    sortRound('1.2.5', bi('Di mana patut disimpan?', 'Where should each thing go?'), [bin('kaca', 'Rak alat kaca', 'Glass rack', 'Ini kaca. Simpan di rak kaca supaya tidak pecah.', 'This is glass. The glass rack keeps it safe.'), bin('ukur', 'Laci alat ukur', 'Measuring drawer', 'Ini alat mengukur, bukan kaca.', 'This measures things and is not glass.')], things('bikar|Bikar|Beaker|kaca', 'silinder|Silinder penyukat|Measuring cylinder|kaca', 'balang|Balang|Jar|kaca', 'pembaris|Pembaris|Ruler|ukur', 'pita|Pita ukur|Tape measure|ukur', 'jam|Jam randik|Stopwatch|ukur'), 3, bi('Setiap alat ada tempatnya.', 'Every tool has its place.'), rand),
    sortRound('1.2.4', bi('Mana perlu dicuci dahulu?', 'Which ones need washing first?'), [bin('cuci', 'Cuci dahulu', 'Wash first', 'Ini masih kotor.', 'This is still dirty.'), bin('simpan', 'Terus simpan', 'Store now', 'Ini sudah bersih dan kering.', 'This is clean and dry.')], things('c1|Bikar berlumpur|Muddy beaker|cuci|bikar', 'c2|Sudu melekit|Sticky spoon|cuci|sudu', 'c3|Balang berminyak|Oily jar|cuci|balang', 's1|Bikar bersih|Clean beaker|simpan|bikar', 's2|Pembaris kering|Dry ruler|simpan|pembaris', 's3|Kanta yang sudah dilap|Wiped lens|simpan|kanta'), 2, bi('Cuci yang kotor sebelum simpan.', 'Wash dirty things before storing them.'), rand),
  ];
  const mixed = shuffle(rules, rand);
  return range(0, 2).map((i) => sortRound('2.1.1', bi('Selamat atau bahaya di bilik sains?', 'Safe or unsafe in the science room?'), [bin('ok', 'Selamat', 'Safe', 'Ini membantu semua orang selamat.', 'This keeps everyone safe.'), bin('no', 'Bahaya', 'Unsafe', 'Ini boleh mencederakan seseorang.', 'Someone could get hurt.')], ['ok', 'no'].flatMap((b) => mixed.filter((r) => r.bin === b).slice(i * 2, i * 2 + 2)), 2, bi('Peraturan menjaga kita semua.', 'Rules keep us all safe.'), rand));
}

// ---- 2 Dinding Tumbesaran ----
export type Hair = 'lurus' | 'kerinting' | 'ikal';
export type Look = { hair: Hair; hairColour: 'hitam' | 'perang'; eyes: 'hitam' | 'coklat'; skin: 0 | 1 | 2 };
export type BesarRound = SortRound | OrderRound
  | { kind: 'dinding'; code: '3.1.2' | '3.1.3'; people: { name: Bi; cm: number; who: number }[]; fact: Bi }
  | { kind: 'waris'; code: '3.1.4'; mum: Look; dad: Look; child: Look; ask: 'rambut' | 'mata' | 'kulit'; answer: 'ibu' | 'bapa' };
export const besarLevels = [lv(1, 'Dari bayi ke dewasa', 'From baby to adult', '3.1.2'), lv(2, 'Siapa sama?', 'Who shares it?', '3.1.4', '3.1.5'), lv(3, 'Tinggi kita berbeza', 'We are all different', '3.1.3')];
export function besarVisit(level: Level, rand: Rand): BesarRound[] {
  if (level === 1) {
    const base = between(rand, 0, 3);
    return [
      orderRound('3.1.2', bi('Susun daripada paling muda.', 'Put them in order, youngest first.'), steps('bayi|Bayi|Baby', 'kanak|Kanak-kanak|Child', 'remaja|Remaja|Teenager', 'dewasa|Dewasa|Adult'), bi('Kita bertambah besar, tinggi dan berat.', 'We get bigger, taller and heavier.'), rand),
      { kind: 'dinding', code: '3.1.2', people: [{ name: bi('Umur 1', 'Age 1'), cm: 72 + base, who: 0 }, { name: bi('Umur 4', 'Age 4'), cm: 99 + base, who: 0 }, { name: bi('Umur 8', 'Age 8'), cm: 124 + base, who: 0 }], fact: bi('Orang yang sama, semakin tinggi!', 'The same person, getting taller!') },
      orderRound('3.1.2', bi('Susun apa yang boleh dibuat semasa membesar.', 'Put in order what we can do as we grow.'), steps('m1|Meniarap|Roll onto the tummy|-', 'm2|Merangkak|Crawl|-', 'm3|Berjalan|Walk|-', 'm4|Mengayuh basikal|Ride a bicycle|-'), bi('Badan kita makin kuat apabila membesar.', 'Our bodies get stronger as we grow.'), rand),
    ];
  }
  if (level === 2) {
    const waris = (ask: 'rambut' | 'mata' | 'kulit'): BesarRound => {
      const flip = rand() < 0.5, answer = rand() < 0.5 ? 'ibu' as const : 'bapa' as const;
      const mum: Look = { hair: flip ? 'kerinting' : 'lurus', hairColour: flip ? 'perang' : 'hitam', eyes: rand() < 0.5 ? 'coklat' : 'hitam', skin: pick([0, 2] as const, rand) };
      const dad: Look = { hair: flip ? 'lurus' : 'kerinting', hairColour: flip ? 'hitam' : 'perang', eyes: mum.eyes === 'coklat' ? 'hitam' : 'coklat', skin: mum.skin === 0 ? 2 : 0 };
      const from = (part: typeof ask) => (part === ask ? answer : rand() < 0.5 ? 'ibu' : 'bapa') === 'ibu' ? mum : dad, h = from('rambut');
      return { kind: 'waris', code: '3.1.4', mum, dad, child: { hair: h.hair, hairColour: h.hairColour, eyes: from('mata').eyes, skin: from('kulit').skin }, ask, answer };
    };
    return [waris('rambut'), waris('mata'), waris('kulit'),
      sortRound('3.1.5', bi('Diwarisi daripada keluarga atau tidak?', 'Passed on by family, or not?'), [bin('ya', 'Diwarisi', 'Passed on', 'Kita lahir dengan ciri ini.', 'We are born with this.'), bin('tidak', 'Tidak diwarisi', 'Not passed on', 'Ini datang selepas kita lahir.', 'This comes after we are born.')], things('w1|Warna mata|Eye colour|ya|-', 'w2|Jenis rambut|Type of hair|ya|-', 'w3|Warna kulit|Skin colour|ya|-', 't1|Parut di lutut|A scar on the knee|tidak|-', 't2|Baju kegemaran|A favourite shirt|tidak|-', 't3|Pandai berbasikal|Riding a bicycle|tidak|-'), 3, bi('Mata, rambut dan kulit diwarisi daripada keluarga.', 'Eyes, hair and skin are passed on by family.'), rand)];
  }
  const names = shuffle(['Aina', 'Wei', 'Devi', 'Jo', 'Sam', 'Mei'], rand);
  return range(0, 2).map((i) => { const [a, b] = sample(range(116, 136), 2, rand); return { kind: 'dinding', code: '3.1.3', people: [a, b].map((cm, k) => ({ name: bi(`${names[i * 2 + k]}, 8 tahun`, `${names[i * 2 + k]}, age 8`), cm, who: i * 2 + k + 1 })), fact: bi(`Umur sama, tetapi beza ${Math.abs(a - b)} cm. Itu biasa!`, `Same age, but ${Math.abs(a - b)} cm apart. That is normal!`) }; });
}

// ---- 3 Kapsul Haiwan ----
export const haiwanLevels = [lv(1, 'Telur atau anak?', 'Eggs or live young?', '4.1.2'), lv(2, 'Kitar hidup', 'Life cycles', '4.1.5'), lv(3, 'Anak dan induk', 'Young and parents', '4.1.3', '4.1.4', '4.1.6')];
const animals = things('ayam|Ayam|Hen|telur', 'katak|Katak|Frog|telur', 'penyu|Penyu|Turtle|telur', 'rama|Rama-rama|Butterfly|telur', 'ular|Ular sawa|Python|telur', 'ikan|Ikan emas|Goldfish|telur', 'kucing|Kucing|Cat|anak', 'lembu|Lembu|Cow|anak', 'arnab|Arnab|Rabbit|anak', 'gajah|Gajah|Elephant|anak', 'paus|Paus|Whale|anak', 'tikus|Tikus|Mouse|anak');
export type HaiwanRound = SortRound | OrderRound;
export function haiwanVisit(level: Level, rand: Rand): HaiwanRound[] {
  if (level === 1) { const mixed = shuffle(animals, rand); return range(0, 1).map((i) => sortRound('4.1.2', bi('Bertelur atau melahirkan anak?', 'Does it lay eggs or give birth?'), [bin('telur', 'Bertelur', 'Lays eggs', 'Anaknya menetas daripada telur.', 'Its young hatch from eggs.'), bin('anak', 'Melahirkan anak', 'Gives birth', 'Anaknya lahir terus, bukan daripada telur.', 'Its young are born, not hatched.')], ['telur', 'anak'].flatMap((b) => mixed.filter((r) => r.bin === b).slice(i * 3, i * 3 + 3)), 3, bi('Haiwan membiak dengan dua cara ini.', 'Animals have young in these two ways.'), rand)); }
  if (level === 2) return [
    orderRound('4.1.5', bi('Susun kitar hidup rama-rama.', 'Put the butterfly’s life in order.'), steps('telur|Telur|Egg', 'ulat|Ulat|Caterpillar', 'kepompong|Kepompong|Pupa', 'rama|Rama-rama|Butterfly'), bi('Kemudian rama-rama bertelur dan kitar bermula lagi.', 'Then the butterfly lays eggs and it starts again.'), rand),
    orderRound('4.1.5', bi('Susun kitar hidup katak.', 'Put the frog’s life in order.'), steps('telurkatak|Telur|Eggs', 'berudu|Berudu|Tadpole', 'berudukaki|Berudu berkaki|Tadpole with legs', 'katak|Katak|Frog'), bi('Berudu tidak kelihatan seperti katak!', 'A tadpole looks nothing like a frog!'), rand),
    orderRound('4.1.5', bi('Susun kitar hidup nyamuk.', 'Put the mosquito’s life in order.'), steps('telurnyamuk|Telur|Eggs', 'jentik|Jentik-jentik|Larva', 'pupa|Pupa|Pupa', 'nyamuk|Nyamuk|Mosquito'), bi('Jentik-jentik hidup dalam air bertakung.', 'The larvae live in still water.'), rand),
    orderRound('4.1.5', bi('Susun kitar hidup lembu.', 'Put the cow’s life in order.'), steps('anaklembu|Anak lembu|Calf', 'lembumuda|Lembu muda|Young cow', 'lembu|Lembu dewasa|Adult cow'), bi('Anak lembu serupa ibunya, cuma kecil.', 'A calf looks like its mother, only smaller.'), rand),
  ];
  return [
    sortRound('4.1.6', bi('Anaknya serupa induk atau tidak?', 'Does the young look like its parent?'), [bin('ya', 'Serupa induk', 'Looks like it', 'Bentuknya sama, cuma kecil.', 'It has the same shape, only small.'), bin('tidak', 'Tidak serupa', 'Looks different', 'Bentuknya berubah semasa membesar.', 'Its shape changes as it grows.')], things('anaklembu|Anak lembu|Calf|ya', 'anakkucing|Anak kucing|Kitten|ya', 'anakgajah|Anak gajah|Baby elephant|ya', 'ulat|Ulat (rama-rama)|Caterpillar (butterfly)|tidak', 'berudu|Berudu (katak)|Tadpole (frog)|tidak', 'jentik|Jentik-jentik (nyamuk)|Larva (mosquito)|tidak'), 3, bi('Ada anak yang serupa induk, ada yang tidak.', 'Some young look like the parent and some do not.'), rand),
    sortRound('4.1.3', bi('Bertelur banyak atau sedikit?', 'Many eggs or just a few?'), [bin('banyak', 'Banyak telur', 'Many eggs', 'Haiwan ini bertelur berpuluh-puluh atau lebih.', 'This one lays dozens of eggs or more.'), bin('sikit', 'Sedikit telur', 'A few eggs', 'Haiwan ini bertelur beberapa biji sahaja.', 'This one lays only a few eggs.')], things('penyu|Penyu|Turtle|banyak', 'katak|Katak|Frog|banyak', 'ikan|Ikan emas|Goldfish|banyak', 'merpati|Merpati|Pigeon|sikit', 'enggang|Enggang|Hornbill|sikit', 'penguin|Penguin|Penguin|sikit'), 3, bi('Penyu boleh bertelur kira-kira seratus biji sekali!', 'A turtle can lay about a hundred eggs at once!'), rand),
    sortRound('4.1.4', bi('Biasanya seekor atau banyak anak sekali lahir?', 'Usually one baby at a time, or many?'), [bin('sikit', 'Biasanya seekor', 'Usually one', 'Biasanya seekor sahaja sekali lahir.', 'It usually has just one at a time.'), bin('banyak', 'Beberapa ekor', 'Several', 'Haiwan ini melahirkan beberapa ekor sekali.', 'This one has several at once.')], things('gajah|Gajah|Elephant|sikit', 'lembu|Lembu|Cow|sikit', 'paus|Paus|Whale|sikit', 'kucing|Kucing|Cat|banyak', 'arnab|Arnab|Rabbit|banyak', 'tikus|Tikus|Mouse|banyak'), 3, bi('Haiwan besar biasanya melahirkan seekor sahaja.', 'Big animals usually have just one baby.'), rand),
  ];
}

// ---- 4 Pod Benih ----
export type Need = 'air' | 'udara' | 'suhu' | 'nutrien' | 'cahaya' | 'muzik';
export const needs: Record<Need, Bi> = { air: bi('Air', 'Water'), udara: bi('Udara', 'Air'), suhu: bi('Suhu sesuai', 'Right warmth'), nutrien: bi('Nutrien', 'Nutrients'), cahaya: bi('Cahaya matahari', 'Sunlight'), muzik: bi('Muzik', 'Music') };
export type KebunRound = OrderRound | { kind: 'pod'; code: '5.1.2' | '5.1.5'; stage: 'benih' | 'pokok'; must: Need[]; panel: Need[]; on: Need[]; story: Bi; fact: Bi };
export const kebunLevels = [lv(1, 'Bangunkan benih', 'Wake the seed', '5.1.2'), lv(2, 'Dari benih ke buah', 'From seed to fruit', '5.1.4'), lv(3, 'Selamatkan pokok', 'Save the plant', '5.1.5')];
export function kebunVisit(level: Level, rand: Rand): KebunRound[] {
  const seed: Need[] = ['air', 'udara', 'suhu'], plant: Need[] = ['air', 'udara', 'nutrien', 'cahaya'];
  if (level === 1) return shuffle([
    { on: ['udara', 'suhu'], story: bi('Benih ini kering di dalam pasu.', 'This seed is sitting in a dry pot.') },
    { on: ['udara', 'air'], story: bi('Benih ini disimpan dalam peti sejuk.', 'This seed was kept in the fridge.') },
    { on: ['air', 'suhu'], story: bi('Benih ini dalam beg yang ditutup rapat.', 'This seed is in a tightly sealed bag.') },
    { on: ['muzik'], story: bi('Benih ini di dalam radio lama!', 'This seed is inside an old radio!') },
  ] as { on: Need[]; story: Bi }[], rand).map((r) => ({ kind: 'pod', code: '5.1.2', stage: 'benih', must: seed, panel: [...seed, 'muzik'], ...r, fact: bi('Air, udara dan suhu sesuai. Benih pun bercambah!', 'Water, air and the right warmth. The seed sprouts!') }));
  if (level === 2) return [
    orderRound('5.1.4', bi('Susun tumbesaran pokok ini.', 'Put this plant’s growth in order.'), steps('benih|Biji benih|Seed', 'cambah|Bercambah|Sprout', 'anakpokok|Anak pokok|Young plant', 'berbunga|Berbunga|Flowers', 'berbuah|Berbuah|Fruit'), bi('Buah ada biji benih, dan semuanya bermula lagi.', 'The fruit holds seeds, and it starts again.'), rand),
    orderRound('5.1.4', bi('Susun tumbesaran pokok kelapa.', 'Put the coconut palm’s growth in order.'), steps('kelapa|Buah kelapa|Coconut', 'kelapacambah|Bercambah|Sprout', 'kelapamuda|Anak pokok|Young palm', 'kelapapokok|Pokok berbuah|Palm with fruit'), bi('Buah kelapa sendiri boleh jadi pokok baharu.', 'The coconut itself can become a new palm.'), rand),
    orderRound('5.1.4', bi('Kacang hijau ditanam hari ini. Apa jadi dahulu?', 'A mung bean is planted today. What happens first?'), steps('k1|Akar keluar|A root comes out|-', 'k2|Batang muncul|A stem comes up|-', 'k3|Daun pertama terbuka|The first leaves open|-', 'k4|Pokok berbunga|The plant flowers|-'), bi('Akar dahulu, supaya benih boleh minum.', 'The root comes first, so the seed can drink.'), rand),
  ];
  return shuffle([
    { on: ['udara', 'nutrien', 'cahaya'], story: bi('Tanahnya kering dan daunnya layu.', 'The soil is dry and the leaves droop.') },
    { on: ['air', 'udara', 'nutrien'], story: bi('Pokok ini disimpan dalam almari gelap.', 'This plant was kept in a dark cupboard.') },
    { on: ['air', 'udara', 'cahaya'], story: bi('Tanahnya lama tidak dibaja.', 'The soil has had no plant food.') },
    { on: ['nutrien', 'muzik'], story: bi('Pokok ini dalam kotak yang ditutup rapat.', 'This plant was left in a tightly closed box.') },
  ] as { on: Need[]; story: Bi }[], rand).map((r) => ({ kind: 'pod', code: '5.1.5', stage: 'pokok', must: plant, panel: [...plant, 'muzik'], ...r, fact: bi('Air, udara, nutrien dan cahaya matahari. Pokok segar semula!', 'Water, air, nutrients and sunlight. The plant is fresh again!') }));
}

// ---- 5 Skrin Bayang ----
export type Puppet = 'arnab' | 'rama' | 'ikan' | 'kucing' | 'gajah' | 'penyu';
export type Clarity = 'jelas' | 'kurang' | 'tiada';
export type BayangRound = SortRound | { kind: 'boneka'; code: '6.1.3'; answer: Puppet; choices: Puppet[] } | { kind: 'bahan'; code: '6.1.4'; name: Bi; clear: Clarity };
export const clarity: Record<Clarity, Bi> = { jelas: bi('Jelas', 'Clear'), kurang: bi('Kurang jelas', 'Faint'), tiada: bi('Tiada bayang', 'No shadow') };
export const bayangLevels = [lv(1, 'Dari mana cahaya?', 'Where is the light?', '6.1.1', '6.1.2'), lv(2, 'Boneka bayang', 'Shadow puppets', '6.1.3'), lv(3, 'Sejelas mana?', 'How clear is it?', '6.1.4')];
export function bayangVisit(level: Level, rand: Rand): BayangRound[] {
  if (level === 1) return [
    sortRound('6.1.1', bi('Mana mengeluarkan cahaya sendiri?', 'Which ones make their own light?'), [bin('ya', 'Sumber cahaya', 'Light source', 'Ini mengeluarkan cahaya sendiri.', 'This makes its own light.'), bin('tidak', 'Bukan sumber cahaya', 'Not a light source', 'Ini tidak mengeluarkan cahaya sendiri.', 'This does not make its own light.')], things('matahari|Matahari|Sun|ya', 'lampu|Lampu|Lamp|ya', 'lilin|Lilin menyala|Lit candle|ya', 'suluh|Lampu suluh|Torch|ya', 'kelip|Kelip-kelip|Firefly|ya', 'cermin|Cermin|Mirror|tidak', 'sudu|Sudu berkilat|Shiny spoon|tidak', 'buku|Buku|Book|tidak', 'kerusi|Kerusi|Chair|tidak'), 3, bi('Cermin cuma memantulkan cahaya.', 'A mirror only bounces light back.'), rand),
    sortRound('6.1.2', bi('Lebih mudah dalam terang atau gelap?', 'Is it easier in the light or in the dark?'), [bin('terang', 'Terang', 'Light', 'Kita perlu nampak dengan jelas.', 'We need to see clearly.'), bin('gelap', 'Gelap', 'Dark', 'Ini lebih mudah apabila gelap.', 'This is easier when it is dark.')], things('a1|Membaca buku|Read a book|terang|-', 'a2|Mencari jarum|Find a needle|terang|-', 'a3|Melukis|Draw|terang|-', 'g1|Melihat bintang|Look at stars|gelap|-', 'g2|Tidur malam|Sleep at night|gelap|-', 'g3|Melihat kelip-kelip|Watch fireflies|gelap|-'), 3, bi('Cahaya membantu kita melihat.', 'Light helps us see.'), rand),
  ];
  if (level === 2) { const all: Puppet[] = ['arnab', 'rama', 'ikan', 'kucing', 'gajah', 'penyu']; return sample(all, 4, rand).map((answer) => ({ kind: 'boneka', code: '6.1.3', answer, choices: shuffle([answer, ...sample(all.filter((p) => p !== answer), 2, rand)], rand) })); }
  return shuffle([['Kad tebal', 'Thick card', 'jelas'], ['Buku', 'A book', 'jelas'], ['Kertas surih', 'Tracing paper', 'kurang'], ['Tisu nipis', 'Thin tissue', 'kurang'], ['Plastik lutsinar', 'Clear plastic', 'tiada']] as const, rand).map(([ms, en, clear]) => ({ kind: 'bahan', code: '6.1.4', name: bi(ms, en), clear }));
}

// ---- 6 Papan Litar ----
export type Comp = 'sel' | 'mentol' | 'suis' | 'wayar';
export const comps: Record<Comp, { name: Bi; job: Bi }> = {
  sel: { name: bi('Sel kering', 'Dry cell'), job: bi('membekalkan elektrik', 'gives the electricity') }, mentol: { name: bi('Mentol', 'Bulb'), job: bi('mengeluarkan cahaya', 'gives out light') },
  suis: { name: bi('Suis', 'Switch'), job: bi('membuka dan menutup litar', 'opens and closes the circuit') }, wayar: { name: bi('Wayar', 'Wire'), job: bi('menyambung semua', 'joins everything up') },
};
export type LitarRound =
  | { kind: 'pasang'; code: '7.1.1' | '7.1.2' | '7.1.3'; missing: Comp[]; tray: string[] }
  | { kind: 'rosak'; code: '7.1.4'; fault: Comp }
  | { kind: 'uji'; code: '7.1.6'; id: string; name: Bi; lights: boolean };
export const litarLevels = [lv(1, 'Pasang litar', 'Build the circuit', '7.1.1', '7.1.2', '7.1.3'), lv(2, 'Cari kerosakan', 'Find the fault', '7.1.4'), lv(3, 'Konduktor atau penebat?', 'Conductor or insulator?', '7.1.6')];
export function litarVisit(level: Level, rand: Rand): LitarRound[] {
  const all: Comp[] = ['sel', 'mentol', 'suis', 'wayar'];
  if (level === 1) { const order = shuffle(all, rand); return [
    { kind: 'pasang', code: '7.1.2', missing: [order[0]], tray: shuffle([order[0], 'batu', 'daun'], rand) },
    { kind: 'pasang', code: '7.1.1', missing: [order[1], order[2]], tray: shuffle([order[1], order[2], 'pensil'], rand) },
    { kind: 'pasang', code: '7.1.3', missing: all, tray: shuffle([...all, 'getah'], rand) },
  ]; }
  if (level === 2) return shuffle(all, rand).map((fault) => ({ kind: 'rosak', code: '7.1.4', fault }));
  const metal = things('paku|Paku besi|Iron nail|y', 'syiling|Duit syiling|Coin|y', 'klip|Klip kertas|Paper clip|y', 'sudu|Sudu logam|Metal spoon|y'), not = things('pensil|Batang pensil kayu|Wooden pencil|n', 'pemadam|Pemadam|Eraser|n', 'pembaris|Pembaris plastik|Plastic ruler|n', 'guli|Guli kaca|Glass marble|n', 'getah|Gelang getah|Rubber band|n');
  return shuffle([...sample(metal, 3, rand), ...sample(not, 2, rand)], rand).map((x) => ({ kind: 'uji', code: '7.1.6', id: x.id, name: x.name, lights: x.bin === 'y' }));
}

// ---- 7 Mesin Asing ----
export type Way = 'penapis' | 'magnet' | 'turas' | 'tangan';
export const ways: Record<Way, { name: Bi; how: Bi }> = {
  penapis: { name: bi('Ayak', 'Sieve'), how: bi('Ayak menahan yang besar dan melepaskan yang halus.', 'A sieve keeps big pieces and lets fine ones through.') }, magnet: { name: bi('Magnet', 'Magnet'), how: bi('Magnet menarik besi.', 'A magnet pulls iron.') },
  turas: { name: bi('Kertas turas', 'Filter paper'), how: bi('Kertas turas melepaskan air dan menahan serbuk.', 'Filter paper lets water through and keeps the powder.') }, tangan: { name: bi('Tangan', 'By hand'), how: bi('Kepingannya besar dan mudah dikutip.', 'The pieces are big and easy to pick up.') },
};
export type Cup = { fine: boolean; stir: boolean };
export type CampurRound =
  | { kind: 'asing'; code: '8.1.2'; name: Bi; a: string; b: string; way: Way }
  | { kind: 'larut'; code: '8.1.3'; name: Bi; colour: string; melts: boolean }
  | { kind: 'lumba'; code: '8.1.4'; left: Cup; right: Cup }
  | { kind: 'cepat'; code: '8.1.4' };
export const campurLevels = [lv(1, 'Asingkan!', 'Separate it!', '8.1.2'), lv(2, 'Larut atau tidak?', 'Does it dissolve?', '8.1.3'), lv(3, 'Lumba larut', 'Dissolving race', '8.1.4')];
export const cupSpeed = (c: Cup) => 1 + (c.fine ? 1 : 0) + (c.stir ? 1 : 0);
export function campurVisit(level: Level, rand: Rand): CampurRound[] {
  if (level === 1) return shuffle([
    ['Kacang tanah dan tepung', 'Peanuts and flour', '#c98a4b', '#fff6e2', 'penapis'], ['Paku besi dan pasir', 'Iron nails and sand', '#6b7680', '#e2c07d', 'magnet'],
    ['Serbuk kapur dan air', 'Chalk powder and water', '#f4f4f0', '#8fd0ee', 'turas'], ['Batu kecil dan pasir', 'Pebbles and sand', '#7d6f64', '#e2c07d', 'penapis'], ['Daun kering dan guli', 'Dry leaves and marbles', '#b9772e', '#4f7fd0', 'tangan'],
  ] as const, rand).map(([ms, en, a, b, way]) => ({ kind: 'asing', code: '8.1.2', name: bi(ms, en), a, b, way }));
  if (level === 2) return shuffle([['Gula', 'Sugar', '#ffffff', true], ['Garam', 'Salt', '#e9eef2', true], ['Kopi segera', 'Instant coffee', '#6b3f22', true], ['Pasir', 'Sand', '#d9b26a', false], ['Beras', 'Rice', '#fbf4df', false], ['Guli', 'Marbles', '#4f7fd0', false]] as const, rand).slice(0, 5).map(([ms, en, colour, melts]) => ({ kind: 'larut', code: '8.1.3', name: bi(ms, en), colour, melts }));
  const race = (a: Cup, b: Cup): CampurRound => (rand() < 0.5 ? { kind: 'lumba', code: '8.1.4', left: a, right: b } : { kind: 'lumba', code: '8.1.4', left: b, right: a });
  return [...shuffle([race({ fine: false, stir: true }, { fine: false, stir: false }), race({ fine: true, stir: false }, { fine: false, stir: false }), race({ fine: true, stir: true }, { fine: false, stir: true })], rand), { kind: 'cepat', code: '8.1.4' }];
}

// ---- 8 Menara Air ----
/** Water falls from column `from`; each chute tilts left (-1) or right (+1); it must land in column `to` of five. */
export type AirRound = SortRound | OrderRound | { kind: 'curam'; code: '9.1.2'; from: number; to: number; tilt: (1 | -1)[] };
export const COLUMNS = 5;
export const airLevels = [lv(1, 'Air semula jadi', 'Natural water', '9.1.1'), lv(2, 'Alirkan air', 'Guide the water', '9.1.2'), lv(3, 'Kitar air', 'The water cycle', '9.1.4')];
export function flow(from: number, tilt: readonly number[]): number[] {
  const path = [from];
  for (const t of tilt) path.push(Math.min(COLUMNS - 1, Math.max(0, path[path.length - 1] + t)));
  return path;
}
export function airVisit(level: Level, rand: Rand): AirRound[] {
  if (level === 1) return [0, 1].map((i) => sortRound('9.1.1', bi('Sumber air semula jadi atau bukan?', 'A natural source of water, or not?'), [bin('ya', 'Semula jadi', 'Natural', 'Ini ada di alam tanpa dibuat orang.', 'This is in nature. Nobody made it.'), bin('tidak', 'Bukan semula jadi', 'Not natural', 'Ini dibuat oleh manusia.', 'People made this.')], i ? things('hujan|Hujan|Rain|ya', 'sungai|Sungai|River|ya', 'paip|Air paip|Tap|tidak', 'baldi|Baldi|Bucket|tidak') : things('laut|Laut|Sea|ya', 'tasik|Tasik|Lake|ya', 'mataair|Mata air|Spring|ya', 'botol|Botol air|Water bottle|tidak', 'kolam|Kolam renang|Swimming pool|tidak'), 3, bi('Hujan, sungai, tasik, laut dan mata air.', 'Rain, rivers, lakes, the sea and springs.'), rand));
  if (level === 2) return [2, 3, 3, 4].map((rowsN) => {
    for (;;) {
      const from = between(rand, 0, 4), way = range(1, rowsN).map(() => (rand() < 0.5 ? 1 : -1) as 1 | -1), tilt = range(1, rowsN).map(() => (rand() < 0.5 ? 1 : -1) as 1 | -1), to = flow(from, way)[rowsN];
      if (flow(from, tilt)[rowsN] !== to) return { kind: 'curam', code: '9.1.2', from, to, tilt };
    }
  });
  const cycle = (ask: Bi, first: string, last: string) => orderRound('9.1.4', ask, steps(first, 'wap|Air jadi wap dan naik|Water turns to vapour and rises', 'awan|Wap membentuk awan|Vapour forms clouds', 'hujan|Hujan turun|Rain falls', last), bi('Kemudian semuanya berulang. Itulah kitar air!', 'Then it all happens again. That is the water cycle!'), rand);
  return [cycle(bi('Mula di laut. Susun kitar air.', 'Start at the sea. Put the water cycle in order.'), 'laut|Matahari panaskan laut|The sun warms the sea', 'sungai|Air mengalir ke laut|Water flows to the sea'), cycle(bi('Mula di sungai. Susun kitar air.', 'Start at the river. Put the water cycle in order.'), 'sungai|Matahari panaskan sungai|The sun warms the river', 'laut|Air berkumpul semula|Water gathers again')];
}

// ---- 9 Terowong Angin ----
export type AnginRound = SortRound | { kind: 'layar'; code: '9.2.3'; island: number };
export const anginLevels = [lv(1, 'Apa angin gerakkan?', 'What can wind move?', '9.2.2', '9.2.3'), lv(2, 'Tiup kapal', 'Blow the boat', '9.2.3'), lv(3, 'Baik atau buruk?', 'Good or bad?', '9.2.4')];
export function anginVisit(level: Level, rand: Rand): AnginRound[] {
  if (level === 1) return [
    sortRound('9.2.3', bi('Mana bergerak apabila ditiup angin perlahan?', 'Which ones move in a gentle wind?'), [bin('ya', 'Bergerak', 'Moves', 'Ini ringan atau dibuat untuk menangkap angin.', 'This is light, or made to catch the wind.'), bin('tidak', 'Tidak bergerak', 'Stays still', 'Ini terlalu berat untuk angin perlahan.', 'This is too heavy for a gentle wind.')], things('layang|Layang-layang|Kite|ya', 'kapal|Kapal layar|Sailing boat|ya', 'kincir|Kincir angin mainan|Toy windmill|ya', 'daun|Daun kering|Dry leaf|ya', 'batu|Batu besar|Big rock|tidak', 'almari|Almari|Cupboard|tidak', 'kereta|Kereta|Car|tidak'), 3, bi('Angin ialah udara yang bergerak.', 'Wind is moving air.'), rand),
    sortRound('9.2.2', bi('Gas dalam udara atau bukan?', 'A gas in the air, or not?'), [bin('ya', 'Gas dalam udara', 'Gas in air', 'Ini gas. Kita tidak nampak, tetapi ada di sekeliling kita.', 'This is a gas. We cannot see it, but it is all around us.'), bin('tidak', 'Bukan gas', 'Not a gas', 'Yang ini boleh dilihat dan disentuh.', 'You can see and touch this one.')], things('o|Oksigen|Oxygen|ya|-', 'c|Karbon dioksida|Carbon dioxide|ya|-', 'batu|Batu|Rock|tidak', 'daun|Daun|Leaf|tidak'), 2, bi('Udara ada oksigen, karbon dioksida dan gas lain.', 'Air has oxygen, carbon dioxide and other gases.'), rand),
  ];
  if (level === 2) return sample(range(1, 6), 4, rand).map((island) => ({ kind: 'layar', code: '9.2.3', island }));
  const good = shuffle(['b1|Baju di ampaian cepat kering|Washing dries quickly', 'b2|Kapal layar belayar|Sailing boats sail', 'b3|Kincir angin berpusing|Windmills turn', 'b4|Badan rasa sejuk|We feel cool', 'b5|Layang-layang terbang|Kites fly', 'b6|Biji benih tersebar|Seeds spread'], rand), bad = shuffle(['x1|Bumbung rumah tercabut|A roof blows off', 'x2|Pokok tumbang|Trees fall', 'x3|Debu masuk ke mata|Dust gets in eyes', 'x4|Payung terbalik|Umbrellas flip', 'x5|Bot kecil terbalik|Small boats tip over', 'x6|Sampah bertaburan|Litter blows around'], rand);
  return range(0, 1).map((i) => sortRound('9.2.4', bi('Kesan angin ini baik atau buruk?', 'Is this effect of wind good or bad?'), [bin('ya', 'Baik', 'Good', 'Ini membantu kita.', 'This helps us.'), bin('tidak', 'Buruk', 'Bad', 'Ini boleh merosakkan atau mencederakan.', 'This can break things or hurt someone.')], things(...good.slice(i * 3, i * 3 + 3).map((x) => `${x}|ya|-`), ...bad.slice(i * 3, i * 3 + 3).map((x) => `${x}|tidak|-`)), 3, bi('Angin boleh membantu, dan boleh juga merosakkan.', 'Wind can help us, and it can also do damage.'), rand));
}

// ---- 10 Bengkel Binaan ----
export type PartId = 'badan' | 'roda' | 'tingkap' | 'atap' | 'pintu' | 'kepala' | 'tangan' | 'kaki' | 'mata' | 'layar' | 'tiang' | 'bilah' | 'menara' | 'bot';
export const partNames: Record<PartId, Bi> = { badan: bi('Badan', 'Body'), roda: bi('Roda', 'Wheels'), tingkap: bi('Tingkap', 'Window'), atap: bi('Bumbung', 'Roof'), pintu: bi('Pintu', 'Door'), kepala: bi('Kepala', 'Head'), tangan: bi('Tangan', 'Arms'), kaki: bi('Kaki', 'Legs'), mata: bi('Mata', 'Eyes'), layar: bi('Layar', 'Sail'), tiang: bi('Tiang', 'Mast'), bilah: bi('Bilah', 'Blades'), menara: bi('Menara', 'Tower'), bot: bi('Badan bot', 'Hull') };
export type ModelId = 'kereta' | 'robot' | 'rumah' | 'bot' | 'kincir';
/** Parts in the order the manual puts them together. */
export const models: Record<ModelId, { name: Bi; parts: PartId[] }> = {
  kereta: { name: bi('Kereta', 'Car'), parts: ['badan', 'atap', 'tingkap', 'roda'] }, robot: { name: bi('Robot', 'Robot'), parts: ['kaki', 'badan', 'tangan', 'kepala', 'mata'] }, rumah: { name: bi('Rumah', 'House'), parts: ['badan', 'pintu', 'tingkap', 'atap'] },
  bot: { name: bi('Bot layar', 'Sailing boat'), parts: ['bot', 'tiang', 'layar'] }, kincir: { name: bi('Kincir angin', 'Windmill'), parts: ['menara', 'pintu', 'bilah'] },
};
export type BinaRound = { kind: 'cari' | 'susun' | 'buka'; code: '10.1.2' | '10.1.3' | '10.1.5'; model: ModelId; tray: PartId[] };
export const binaLevels = [lv(1, 'Cari komponen', 'Find the parts', '10.1.2'), lv(2, 'Ikut manual', 'Follow the manual', '10.1.3'), lv(3, 'Buka ikut urutan', 'Take it apart', '10.1.5')];
export function binaVisit(level: Level, rand: Rand): BinaRound[] {
  const kind = (['cari', 'susun', 'buka'] as const)[level - 1], code = (['10.1.2', '10.1.3', '10.1.5'] as const)[level - 1], all = Object.keys(partNames) as PartId[];
  return sample(Object.keys(models) as ModelId[], 4, rand).map((model) => { const own = models[model].parts; return { kind, code, model, tray: shuffle(level === 1 ? [...own, ...sample(all.filter((p) => !own.includes(p)), 3, rand)] : own, rand) }; });
}
