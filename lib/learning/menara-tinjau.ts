// Menara Tinjau: Kampung Adiwira, Tema 5.0 Jendela Dunia, tajuk 5.1 Kraf Cahaya and 5.2 Mercu Tanda.
// Landmark facts are kept to one plain, checked fact each (UNESCO World Heritage List, the Eiffel Tower's own site,
// Penang Bridge and Petronas Twin Towers references). No heights, dates or records that may change.
import { bi, type Bi } from './lang';
import { shuffle, type Rand } from './alam-manusia';

// ---- Part 1: light sources (SP 5.1.1), a torch in the dark (SP 5.1.2, SP 5.1.3).
export type GlowId = 'matahari' | 'lilin' | 'api' | 'suluh' | 'bantal' | 'sudu' | 'kasut';
export const glows: Record<GlowId, { name: Bi; light: boolean; say: Bi }> = {
  matahari: { name: bi('matahari', 'the Sun'), light: true, say: bi('Matahari bersinar!', 'The Sun shines!') },
  lilin: { name: bi('lilin menyala', 'a lit candle'), light: true, say: bi('Lilin memberi cahaya!', 'A candle gives light!') },
  api: { name: bi('unggun api', 'a campfire'), light: true, say: bi('Api memberi cahaya!', 'Fire gives light!') },
  suluh: { name: bi('lampu suluh', 'a torch'), light: true, say: bi('Klik! Lampu suluh menyala!', 'Click! The torch is on!') },
  bantal: { name: bi('bantal', 'a pillow'), light: false, say: bi('Bantal tidak bersinar. Ia mengantuk!', 'Pillows don’t shine. It’s sleepy!') },
  sudu: { name: bi('sudu', 'a spoon'), light: false, say: bi('Sudu cuma tahu menyuap nasi!', 'A spoon only knows about rice!') },
  kasut: { name: bi('kasut', 'a shoe'), light: false, say: bi('Kasut tidak bersinar. Berbau, mungkin!', 'Shoes don’t shine. They may smell, though!') },
};
export const glowIds = Object.keys(glows) as GlowId[];
export type LostId = 'kunci' | 'buku' | 'kucing';
export const lost: Record<LostId, Bi> = { kunci: bi('kunci', 'key'), buku: bi('buku', 'book'), kucing: bi('kucing', 'cat') };
export const lostIds = Object.keys(lost) as LostId[];
/** The dark room is a 6 x 4 grid. The torch lights one square; a lost thing is found when its square is lit. */
export const ROOM = { cols: 6, rows: 4 } as const;
export const lightQs: readonly { ask: Bi; answer: Bi; wrong: readonly Bi[]; silly: Bi }[] = [
  { ask: bi('Kenapa cahaya penting?', 'Why does light matter?'), answer: bi('Untuk membantu kita melihat.', 'It helps us see.'), wrong: [bi('Untuk mendengar lagu.', 'To hear songs.'), bi('Untuk merasa gula.', 'To taste sugar.')], silly: bi('Lampu suluh geleng kepala. Cuba lagi!', 'The torch shakes its head. Try again!') },
  { ask: bi('Bila lebih mudah membaca dan naik tangga?', 'When is it easier to read and climb stairs?'), answer: bi('Dalam keadaan terang.', 'When it’s bright.'), wrong: [bi('Dalam keadaan gelap.', 'When it’s dark.')], silly: bi('Dalam gelap, Adi terbaca buku terbalik!', 'In the dark, Adi read the book upside down!') },
];

// ---- Part 2: light crafts and a shadow screen (SP 5.1.7).
export type CraftId = 'wayang' | 'tanglung' | 'pelita';
export const crafts: Record<CraftId, { name: Bi; clue: Bi; found: Bi; silly: Bi }> = {
  wayang: { name: bi('wayang kulit', 'shadow puppets'), clue: bi('Bayang patung menari di atas layar.', 'A puppet’s shadow dances on a screen.'), found: bi('Wayang kulit guna cahaya di belakang layar.', 'Shadow puppets need a light behind the screen.'), silly: bi('Patung itu malu. Ia mahu layar dahulu!', 'The puppet is shy. It wants a screen first!') },
  tanglung: { name: bi('tanglung', 'lantern'), clue: bi('Kertas berwarna, cahaya di dalamnya.', 'Coloured paper with a light inside.'), found: bi('Tanglung bercahaya dari dalam.', 'A lantern glows from inside.'), silly: bi('Tanglung berpusing-pusing. Bukan yang ini!', 'The lantern spins round. Not this one!') },
  pelita: { name: bi('pelita', 'oil lamp'), clue: bi('Api kecil menyala dengan minyak.', 'A small flame that burns oil.'), found: bi('Pelita menyala dengan minyak. Orang dewasa sahaja yang nyalakan!', 'An oil lamp burns oil. Only a grown-up lights it!'), silly: bi('Pelita berkelip. Bukan yang ini!', 'The oil lamp winks. Not this one!') },
};
export const craftIds = Object.keys(crafts) as CraftId[];
/** The puppet stands at 1 (near the screen) to 5 (near the lamp): the nearer the lamp, the bigger its shadow. */
export const SHADOW = { near: 1, far: 5, start: 1, goal: 4 } as const;
export const shadowScale = (at: number) => 1 / (1.18 - at * 0.15);

// ---- Part 3: the telescope (SP 5.2.2, SP 5.2.3).
export type MarkId = 'klcc' | 'jambatan' | 'kinabalu' | 'giza' | 'eiffel' | 'tembok' | 'fuji';
export const marks: Record<MarkId, { name: Bi; place: Bi; fact: Bi; hint: Bi; malaysia: boolean }> = {
  klcc: { name: bi('Menara Berkembar Petronas', 'Petronas Twin Towers'), place: bi('Kuala Lumpur', 'Kuala Lumpur'), fact: bi('Ada jambatan di antara dua menara ini.', 'A bridge joins the two towers.'), hint: bi('Cari dua menara yang sama.', 'Look for two towers that match.'), malaysia: true },
  jambatan: { name: bi('Jambatan Pulau Pinang', 'Penang Bridge'), place: bi('Pulau Pinang', 'Penang'), fact: bi('Jambatan ini merentasi laut.', 'This bridge goes over the sea.'), hint: bi('Cari jalan di atas laut.', 'Look for a road above the sea.'), malaysia: true },
  kinabalu: { name: bi('Gunung Kinabalu', 'Mount Kinabalu'), place: bi('Sabah', 'Sabah'), fact: bi('Ini gunung tertinggi di Malaysia.', 'This is the highest mountain in Malaysia.'), hint: bi('Cari puncak batu yang bergerigi.', 'Look for a jagged, rocky top.'), malaysia: true },
  giza: { name: bi('Piramid Giza', 'Pyramids of Giza'), place: bi('Mesir', 'Egypt'), fact: bi('Piramid ini dibina daripada batu.', 'These pyramids are built of stone.'), hint: bi('Cari bentuk segi tiga di padang pasir.', 'Look for triangles in the desert.'), malaysia: false },
  eiffel: { name: bi('Menara Eiffel', 'Eiffel Tower'), place: bi('Paris, Perancis', 'Paris, France'), fact: bi('Menara ini dibina daripada besi.', 'This tower is built of iron.'), hint: bi('Cari menara tinggi yang berlubang-lubang.', 'Look for a tall tower full of gaps.'), malaysia: false },
  tembok: { name: bi('Tembok Besar Cina', 'Great Wall of China'), place: bi('China', 'China'), fact: bi('Tembok ini sangat panjang.', 'This wall is very, very long.'), hint: bi('Cari tembok yang melalui bukit.', 'Look for a wall running over hills.'), malaysia: false },
  fuji: { name: bi('Gunung Fuji', 'Mount Fuji'), place: bi('Jepun', 'Japan'), fact: bi('Gunung ini ialah gunung berapi.', 'This mountain is a volcano.'), hint: bi('Cari gunung dengan salji di puncak.', 'Look for a mountain with snow on top.'), malaysia: false },
};
export const markIds = Object.keys(marks) as MarkId[];

export type MenaraMission = { glowTiles: GlowId[]; lostAt: Record<LostId, number>; lightQs: { q: (typeof lightQs)[number]; choices: Bi[] }[]; crafts: CraftId[]; craftTiles: CraftId[]; tours: { malaysia: boolean; view: MarkId[]; ask: MarkId[] }[] };
export function createMenaraMission(rand: Rand = Math.random): MenaraMission {
  // Never the square where the torch starts (0).
  const squares = shuffle(Array.from({ length: ROOM.cols * ROOM.rows - 1 }, (_, n) => n + 1), rand);
  const tour = (malaysia: boolean) => { const ids = markIds.filter((id) => marks[id].malaysia === malaysia); return { malaysia, view: shuffle(ids, rand), ask: shuffle(ids, rand) }; };
  return {
    glowTiles: shuffle(glowIds, rand),
    lostAt: { kunci: squares[0], buku: squares[1], kucing: squares[2] },
    lightQs: lightQs.map((q) => ({ q, choices: shuffle([q.answer, ...q.wrong], rand) })),
    crafts: shuffle(craftIds, rand), craftTiles: shuffle(craftIds, rand),
    tours: [tour(true), tour(false)],
  };
}
export const menaraScored = { cahaya: glowIds.filter((id) => glows[id].light).length + lightQs.length, kraf: craftIds.length, mercu: markIds.length };
