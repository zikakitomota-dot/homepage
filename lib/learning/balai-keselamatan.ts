// Balai Keselamatan: Kampung Adiwira, Tema 3.0 Kekal Selamat, tajuk 3.1 Jaga Diri, Jaga Kita.
// Unsafe and safe touch (SP 3.1.4 to 3.1.6) is never part of this game. The page has a short guide for parents instead.
// The game never asks a child for a real detail: they only decide what to lock away.
import { bi, type Bi } from './lang';
import { shuffle, type Rand } from './alam-manusia';

// ---- Part 1: the wall of screens (SP 3.1.1, SP 3.1.2).
export type ScreenId = 'gunting' | 'mancis' | 'tv' | 'tangga' | 'padang' | 'baca' | 'gelap' | 'jalan' | 'lintasan';
export type SpotPlace = 'rumah' | 'sekolah' | 'luar';
/** say: for an unsafe screen, how it was made safe; for a safe one, the silly reply to a false alarm. */
export const screens: Record<ScreenId, { place: SpotPlace; name: Bi; safe: boolean; say: Bi }> = {
  gunting: { place: 'rumah', name: bi('bermain dengan gunting', 'playing with scissors'), safe: false, say: bi('Benda tajam boleh melukakan. Gunting disimpan!', 'Sharp things can hurt. Scissors put away!') },
  mancis: { place: 'rumah', name: bi('bermain dengan mancis', 'playing with matches'), safe: false, say: bi('Mancis boleh menyebabkan kebakaran. Mancis diberi kepada orang dewasa!', 'Matches can start a fire. Handed to a grown-up!') },
  tv: { place: 'rumah', name: bi('menonton TV bersama keluarga', 'watching TV with family'), safe: true, say: bi('Siren berbunyi! Semua terkejut, bertih jagung terbang. Ini selamat.', 'Siren! Everyone jumps and popcorn flies. This one is safe.') },
  tangga: { place: 'sekolah', name: bi('berlari di tangga', 'running on the stairs'), safe: false, say: bi('Di tangga, kita boleh jatuh. Sekarang mereka berjalan!', 'We can fall on stairs. Now they’re walking!') },
  padang: { place: 'sekolah', name: bi('bermain di padang dengan guru', 'playing on the field with a teacher'), safe: true, say: bi('Siren berbunyi! Bola pun terkejut. Ini selamat, guru ada.', 'Siren! Even the ball jumps. This is safe, a teacher is there.') },
  baca: { place: 'sekolah', name: bi('membaca di perpustakaan', 'reading in the library'), safe: true, say: bi('Syyy! Ini perpustakaan. Ini selamat.', 'Shhh! It’s a library. This one is safe.') },
  gelap: { place: 'luar', name: bi('berjalan seorang diri di tempat gelap', 'walking alone in a dark place'), safe: false, say: bi('Jangan berjalan seorang diri di tempat gelap. Sekarang ada orang dewasa!', 'Don’t walk alone in the dark. Now a grown-up is there!') },
  jalan: { place: 'luar', name: bi('kejar bola ke jalan raya', 'chasing a ball into the road'), safe: false, say: bi('Jalan raya ada kereta. Berhenti, biar orang dewasa ambil!', 'Roads have cars. Stop, let a grown-up get it!') },
  lintasan: { place: 'luar', name: bi('guna lintasan pejalan kaki', 'using a pedestrian crossing'), safe: true, say: bi('Siren berbunyi! Belang lintasan hampir lari. Ini selamat.', 'Siren! The stripes nearly ran away. This one is safe.') },
};
const screenIds = Object.keys(screens) as ScreenId[];
export const spotPlaces: readonly { id: SpotPlace; name: Bi }[] = [{ id: 'rumah', name: bi('Di rumah', 'At home') }, { id: 'sekolah', name: bi('Di sekolah', 'At school') }, { id: 'luar', name: bi('Di luar', 'Outside') }];
export const unsafeIn = (place: SpotPlace) => screenIds.filter((id) => screens[id].place === place && !screens[id].safe);

// ---- Part 2: ring 999, then send the right team (SP 3.1.10). Ambulances come from the 999 service, not the document's list.
export const EMERGENCY = '999';
export type TeamId = 'polis' | 'bomba' | 'tentera' | 'ambulans';
export const teams: Record<TeamId, { name: Bi; job: Bi; silly: Bi }> = {
  polis: { name: bi('polis', 'police'), job: bi('Polis mencegah jenayah dan menjaga keselamatan.', 'The police prevent crime and keep people safe.'), silly: bi('Polis sampai dan beri tabik. Tapi ini kerja pasukan lain!', 'The police arrive and salute. But this is another team’s job!') },
  bomba: { name: bi('bomba', 'fire and rescue'), job: bi('Bomba memadam dan mengawal kebakaran.', 'Firefighters put out and control fires.'), silly: bi('Bomba sampai dan siram pokok bunga. Tapi ini kerja pasukan lain!', 'The firefighters arrive and water the flowers. But this is another team’s job!') },
  tentera: { name: bi('tentera', 'army'), job: bi('Tentera melindungi negara.', 'The army protects the country.'), silly: bi('Tentera sampai sambil berkawad. Kiri, kanan! Tapi ini kerja pasukan lain!', 'The army marches in. Left, right! But this is another team’s job!') },
  ambulans: { name: bi('ambulans', 'ambulance'), job: bi('Ambulans membawa orang sakit atau cedera ke hospital.', 'Ambulances take sick or hurt people to hospital.'), silly: bi('Ambulans sampai dengan plaster gergasi. Tapi ini kerja pasukan lain!', 'The ambulance brings a giant plaster. But this is another team’s job!') },
};
export const teamIds = Object.keys(teams) as TeamId[];
export const calls: Record<TeamId, Bi> = {
  bomba: bi('Ada kebakaran di sebuah rumah!', 'A house is on fire!'),
  polis: bi('Ada pencuri di kedai!', 'There’s a thief in the shop!'),
  ambulans: bi('Seorang pak cik jatuh dan cedera!', 'A man has fallen and is hurt!'),
  tentera: bi('Siapa yang melindungi negara kita?', 'Who protects our country?'),
};

// ---- Part 3: keep my details private (SP 3.1.3), and what to do when it is not safe (SP 3.1.7).
export type DetailId = 'telefon' | 'alamat' | 'katalaluan' | 'warna' | 'makanan' | 'haiwan';
export const details: Record<DetailId, { ask: Bi; lock: boolean }> = {
  telefon: { ask: bi('Berapa nombor telefon kamu?', 'What’s your phone number?'), lock: true },
  alamat: { ask: bi('Di mana alamat rumah kamu?', 'What’s your home address?'), lock: true },
  katalaluan: { ask: bi('Apa kata laluan kamu?', 'What’s your password?'), lock: true },
  warna: { ask: bi('Warna apa yang cantik?', 'Which colour is pretty?'), lock: false },
  makanan: { ask: bi('Sedap tak pisang goreng?', 'Are banana fritters yummy?'), lock: false },
  haiwan: { ask: bi('Bunyi lembu macam mana?', 'What does a cow say?'), lock: false },
};
const detailIds = Object.keys(details) as DetailId[];
export type Plight = { id: string; text: Bi; answer: Bi; wrong: readonly { text: Bi; silly: Bi }[] };
export const plights: readonly Plight[] = [
  { id: 'sesat', text: bi('Kamu terpisah daripada keluarga di pasar raya.', 'You lose your family in the supermarket.'), answer: bi('Bertenang dan minta tolong pekerja kedai.', 'Stay calm and ask a shop worker for help.'), wrong: [{ text: bi('Menyorok di rak roti.', 'Hide on the bread shelf.'), silly: bi('Sekarang kamu nampak macam roti! Orang susah nak cari.', 'Now you look like bread! Nobody can find you.') }, { text: bi('Ikut orang yang tidak dikenali.', 'Follow a stranger.'), silly: bi('Eh, berhenti dahulu! Jangan ikut orang yang tidak dikenali.', 'Whoa, stop! Don’t go with a stranger.') }] },
  { id: 'ajak', text: bi('Orang yang tidak dikenali ajak kamu naik kereta.', 'A stranger asks you to get in a car.'), answer: bi('Jerit minta tolong dan lari kepada orang dewasa yang dipercayai.', 'Shout for help and run to a grown-up you trust.'), wrong: [{ text: bi('Naik kereta itu.', 'Get in the car.'), silly: bi('Brek kecemasan! Jangan naik.', 'Emergency brake! Don’t get in.') }, { text: bi('Beri alamat rumah.', 'Tell them your address.'), silly: bi('Alamat itu rahsia! Kunci dalam peti.', 'That address is secret! Lock it in the safe.') }] },
  { id: 'api', text: bi('Kamu nampak asap di dapur.', 'You see smoke in the kitchen.'), answer: bi('Keluar dan beritahu orang dewasa.', 'Get out and tell a grown-up.'), wrong: [{ text: bi('Menyorok di bawah katil.', 'Hide under the bed.'), silly: bi('Hanya selipar yang duduk di bawah katil. Kamu, keluar!', 'Only slippers live under the bed. You, get out!') }, { text: bi('Masuk dapur untuk ambil biskut.', 'Go in to fetch the biscuits.'), silly: bi('Biskut boleh tunggu. Kamu tidak!', 'Biscuits can wait. You can’t!') }] },
];

export type BalaiMission = { walls: { place: SpotPlace; tiles: ScreenId[] }[]; calls: TeamId[]; garage: TeamId[]; details: DetailId[]; plights: { plight: Plight; choices: Bi[] }[] };
export function createBalaiMission(rand: Rand = Math.random): BalaiMission {
  const order = shuffle(teamIds.filter((id) => id !== 'tentera'), rand);
  return {
    walls: spotPlaces.map((p) => ({ place: p.id, tiles: shuffle(screenIds.filter((id) => screens[id].place === p.id), rand) })),
    calls: [...order, 'tentera'], // the last one is a question, not a 999 call
    garage: shuffle(teamIds, rand),
    details: shuffle(detailIds, rand),
    plights: shuffle(plights, rand).slice(0, 2).map((plight) => ({ plight, choices: shuffle([plight.answer, ...plight.wrong.map((w) => w.text)], rand) })),
  };
}
export const balaiScored = { situasi: screenIds.filter((id) => !screens[id].safe).length, pasukan: 1 + teamIds.length, maklumat: detailIds.length + 2 };
