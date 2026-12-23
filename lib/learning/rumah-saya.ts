// Rumah Saya: Kampung Adiwira, Tema 1.0 Saya Unik dan Istimewa, tajuk 1.1 Diri Saya dan Keluarga.
// The silly lines, scenes and wording are ours. Families differ: nothing here assumes a mother or a father, every
// choice of family is accepted, and it is never saved. Inherited looks (SP 1.1.12, 1.1.13) are left out on purpose.
import { bi, type Bi } from './lang';
import { pick, shuffle, type Rand } from './alam-manusia';

// ---- Part 1: put the body back together (SP 1.1.1), then use a sense (SP 1.1.4).
export type PartId = 'mata' | 'telinga' | 'hidung' | 'mulut' | 'tangan' | 'kaki';
/** at: where the part is drawn on the 220 x 310 figure; tap: the middle of its button; silly: said when it lands elsewhere. */
export const parts: Record<PartId, { name: Bi; at: readonly [number, number][]; tap: readonly [number, number]; where: Bi; silly: Bi }> = {
  mata: { name: bi('mata', 'eyes'), at: [[82, 62], [138, 62]], tap: [110, 58], where: bi('bahagian atas muka', 'upper face'), silly: bi('Mata di situ? Nanti kena pakai cermin mata yang pelik!', 'Eyes there? You’d need very odd glasses!') },
  telinga: { name: bi('telinga', 'ears'), at: [[30, 90], [190, 90]], tap: [28, 90], where: bi('sisi kepala', 'side of the head'), silly: bi('Telinga di situ? Susahlah nak dengar kawan berbisik!', 'Ears there? Whispers would be hard to hear!') },
  hidung: { name: bi('hidung', 'nose'), at: [[110, 94]], tap: [110, 94], where: bi('tengah muka', 'middle of the face'), silly: bi('Hidung di situ? Hati-hati kalau bersin!', 'A nose there? Watch out when you sneeze!') },
  mulut: { name: bi('mulut', 'mouth'), at: [[110, 130]], tap: [110, 130], where: bi('bahagian bawah muka', 'lower face'), silly: bi('Mulut di situ? Macam mana nak makan nasi?', 'A mouth there? How would you eat your rice?') },
  tangan: { name: bi('tangan', 'hands'), at: [[34, 226], [186, 226]], tap: [186, 226], where: bi('hujung lengan', 'end of the arm'), silly: bi('Tangan di situ? Hai, saya melambai dengan cara baharu!', 'Hands there? What a new way to wave!') },
  kaki: { name: bi('kaki', 'feet'), at: [[84, 288], [136, 288]], tap: [110, 286], where: bi('bahagian paling bawah', 'the very bottom'), silly: bi('Kaki di situ? Di mana nak pakai kasut?', 'Feet there? Where would the shoes go?') },
};
export const partIds = Object.keys(parts) as PartId[];

export type OrganId = 'mata' | 'telinga' | 'hidung' | 'lidah' | 'kulit';
export const organs: Record<OrganId, { name: Bi; sense: Bi; silly: Bi }> = {
  mata: { name: bi('mata', 'eyes'), sense: bi('deria penglihatan', 'sight'), silly: bi('Mata terkebil-kebil. Belum dapat jawapan!', 'Blink, blink. The eyes still don’t know!') },
  telinga: { name: bi('telinga', 'ears'), sense: bi('deria pendengaran', 'hearing'), silly: bi('Telinga pasang radar. Bip, bip… belum dapat jawapan!', 'Ears on radar. Beep, beep… no answer yet!') },
  hidung: { name: bi('hidung', 'nose'), sense: bi('deria bau', 'smell'), silly: bi('Sniff, sniff! Hidung geli, tapi belum dapat jawapan.', 'Sniff, sniff! A tickly nose, but no answer yet.') },
  lidah: { name: bi('lidah', 'tongue'), sense: bi('deria rasa', 'taste'), silly: bi('Eh, jangan jilat! Simpan lidah dahulu.', 'Oh no, don’t lick that! Put the tongue away.') },
  kulit: { name: bi('kulit', 'skin'), sense: bi('deria sentuhan', 'touch'), silly: bi('Jari sudah geletek udara. Belum dapat jawapan!', 'Fingers tickle the air. No answer yet!') },
};
export const organIds = Object.keys(organs) as OrganId[];
export const mysteries: Record<OrganId, { clue: Bi; found: Bi }> = {
  mata: { clue: bi('Ada belon di sebalik langsir. Apakah warnanya?', 'There’s a balloon behind the curtain. What colour is it?'), found: bi('Merah! Mata melihat warna.', 'Red! Eyes see colours.') },
  telinga: { clue: bi('Ada bunyi di sebalik langsir. Siapa itu?', 'There’s a sound behind the curtain. Who is it?'), found: bi('Meow! Telinga mendengar bunyi.', 'Meow! Ears hear sounds.') },
  hidung: { clue: bi('Periuk ini bertutup. Bau apakah ini?', 'This pot has its lid on. What’s that smell?'), found: bi('Kari! Hidung menghidu bau.', 'Curry! The nose smells things.') },
  lidah: { clue: bi('Mangga ini masak. Manis atau masam?', 'This mango is ripe. Is it sweet or sour?'), found: bi('Manis! Lidah mengecap rasa.', 'Sweet! The tongue tastes.') },
  kulit: { clue: bi('Ada sesuatu di dalam kotak gelap. Lembut atau kasar?', 'Something is in the dark box. Is it soft or rough?'), found: bi('Lembut! Kulit merasa sentuhan.', 'Soft! Skin feels touch.') },
};

// ---- Part 2: growing bigger and taller (SP 1.1.7).
export type SizeId = 's' | 'm' | 'l';
export const ages: readonly { id: SizeId; name: Bi }[] = [
  { id: 's', name: bi('masa bayi', 'as a baby') },
  { id: 'm', name: bi('masa kecil', 'as a toddler') },
  { id: 'l', name: bi('sekarang', 'now') },
];
export const shirtNames: Record<SizeId, Bi> = { s: bi('baju kecil', 'small shirt'), m: bi('baju sederhana', 'medium shirt'), l: bi('baju besar', 'big shirt') };
const sizes: SizeId[] = ['s', 'm', 'l'];
/** How a shirt fits: too small, just right or too big. */
export const fit = (shirt: SizeId, body: SizeId): -1 | 0 | 1 => Math.sign(sizes.indexOf(shirt) - sizes.indexOf(body)) as -1 | 0 | 1;
export const fitSilly: Record<-1 | 1, Bi> = { [-1]: bi('Ketatnya! Baju itu sudah jadi skaf.', 'So tight! That shirt is now a scarf.'), 1: bi('Besarnya! Baju itu sudah jadi khemah.', 'So big! That shirt is now a tent.') };
export const growQ = {
  ask: bi('Apa yang berubah sejak kita dilahirkan?', 'What has changed since we were born?'),
  answer: bi('Badan kita makin besar dan tinggi.', 'Our body gets bigger and taller.'),
  wrong: [bi('Kita tumbuh ekor.', 'We grow a tail.'), bi('Badan kita makin kecil.', 'Our body gets smaller.')],
};

// ---- Part 3: my family (SP 1.1.11, every choice accepted) and showing love (SP 1.1.14).
export type KinId = 'ibu' | 'bapa' | 'adik' | 'abang' | 'kakak' | 'datuk' | 'nenek' | 'penjaga';
export const kin: Record<KinId, Bi> = {
  ibu: bi('ibu', 'mother'), bapa: bi('bapa', 'father'), adik: bi('adik', 'younger brother or sister'), abang: bi('abang', 'older brother'),
  kakak: bi('kakak', 'older sister'), datuk: bi('datuk', 'grandfather'), nenek: bi('nenek', 'grandmother'), penjaga: bi('penjaga', 'guardian'),
};
export const kinIds = Object.keys(kin) as KinId[];
export type LoveId = 'kata' | 'kemas' | 'kad' | 'dengar' | 'sorok' | 'kek' | 'hon';
export const loves: Record<LoveId, { name: Bi; love: boolean; say: Bi }> = {
  kata: { name: bi('kata “Saya sayang kamu”', 'say “I love you”'), love: true, say: bi('Ayat pendek, senyuman panjang!', 'Short words, long smiles!') },
  kemas: { name: bi('tolong kemas meja', 'help clear the table'), love: true, say: bi('Meja bersih, hati senang!', 'Clean table, happy hearts!') },
  kad: { name: bi('beri kad buatan sendiri', 'give a handmade card'), love: true, say: bi('Wah, kad istimewa!', 'Wow, a special card!') },
  dengar: { name: bi('dengar cerita mereka', 'listen to their stories'), love: true, say: bi('Telinga kamu baik hati!', 'What kind ears you have!') },
  sorok: { name: bi('sorok sebelah kasut', 'hide one of their shoes'), love: false, say: bi('Alamak, mereka terlompat-lompat dengan sebelah kasut!', 'Oh dear, now they’re hopping in one shoe!') },
  kek: { name: bi('habiskan semua kek', 'eat all the cake'), love: false, say: bi('Yang tinggal cuma serbuk kek!', 'Only crumbs are left!') },
  hon: { name: bi('tiup hon di telinga', 'blow a horn in their ear'), love: false, say: bi('POOON! Rambut mereka tegak berdiri!', 'HOOONK! Their hair stands on end!') },
};
const loveIds = Object.keys(loves) as LoveId[];
export const LOVES_TO_FIND = loveIds.filter((id) => loves[id].love).length;

export type RumahMission = { tray: PartId[]; senses: OrganId[]; shirts: SizeId[]; growChoices: Bi[]; loveTiles: LoveId[] };
export function createRumahMission(rand: Rand = Math.random): RumahMission {
  return {
    tray: shuffle(partIds, rand),
    senses: shuffle(organIds, rand),
    shirts: shuffle(sizes, rand),
    growChoices: shuffle([growQ.answer, ...growQ.wrong], rand),
    loveTiles: shuffle([...loveIds.filter((id) => loves[id].love), ...pick(loveIds.filter((id) => !loves[id].love), 2, rand)], rand),
  };
}
/** Scored answers in one mission. */
export const rumahScored = { tubuh: partIds.length + organIds.length, besar: ages.length + 1, kasih: LOVES_TO_FIND };
