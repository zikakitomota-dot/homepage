// Markas Adiwira: Kampung Adiwira, Tema 6.0 Adiwira Cilik, tajuk 6.1 Pemikir Adiwira and 6.2 Pentas Adiwira.
// Five everyday problems, one for each of the other places. Each place's idea is written on its button, so the finale
// can be played first. Making the thing (SP 6.1.4) and doing the show (SP 6.2.4) happen away from the screen.
import { bi, type Bi } from './lang';
import { pick, shuffle, type PlaceId, type Rand } from './alam-manusia';

export type PowerId = Exclude<PlaceId, 'markas'>;
/** What each place taught, short enough to fit on a button. */
export const powers: Record<PowerId, Bi> = {
  rumah: bi('Tunjuk kasih sayang', 'Show love'),
  klinik: bi('Jaga kebersihan', 'Keep clean'),
  balai: bi('Kekal selamat', 'Stay safe'),
  taman: bi('Benda hidup perlu air', 'Living things need water'),
  menara: bi('Cahaya bantu kita melihat', 'Light helps us see'),
};
export const powerIds = Object.keys(powers) as PowerId[];
export const powerSilly: Record<PowerId, Bi> = {
  rumah: bi('Kad comel keluar dari mesin. Comel, tapi masalah masih ada!', 'Out pops a cute card. Cute, but the problem is still there!'),
  klinik: bi('Pop! Mesin keluarkan buih sabun. Wangi, tapi masalah masih ada!', 'Pop! The machine blows soap bubbles. Nice smell, same problem!'),
  balai: bi('Wiu, wiu! Mesin bunyikan siren. Bising, tapi masalah masih ada!', 'Wee-oo! The machine sounds a siren. Loud, but same problem!'),
  taman: bi('Splash! Mesin basah kuyup. Masalah masih ada!', 'Splash! The machine is soaked. Same problem!'),
  menara: bi('Ting! Mesin bersinar terang. Cantik, tapi masalah masih ada!', 'Ting! The machine glows. Pretty, but same problem!'),
};

export type ProblemId = 'nenek' | 'tangan' | 'tangga' | 'pokok' | 'selipar';
/** spots: three things in the scene, the first is the problem. steps: in the only order that works. */
export type Problem = { power: PowerId; scene: Bi; spots: readonly { name: Bi; silly?: Bi }[]; problem: Bi; steps: readonly Bi[]; solved: Bi };
export const problems: Record<ProblemId, Problem> = {
  nenek: { power: 'rumah', scene: bi('Di ruang tamu', 'In the living room'), spots: [{ name: bi('Nenek yang sunyi', 'lonely Grandma') }, { name: bi('jam', 'clock'), silly: bi('Tik, tok! Jam baik-baik sahaja.', 'Tick, tock! The clock is fine.') }, { name: bi('bunga dalam pasu', 'flowers in a vase'), silly: bi('Bunga ini segar. Ia sedang bergaya!', 'These flowers are fresh. They’re posing!') }], problem: bi('Nenek rasa sunyi.', 'Grandma feels lonely.'), steps: [bi('Ambil kertas dan pensel warna.', 'Get paper and colour pencils.'), bi('Lukis kad untuk Nenek.', 'Draw a card for Grandma.'), bi('Beri kad itu kepada Nenek.', 'Give Grandma the card.')], solved: bi('Nenek tersenyum lebar!', 'Grandma has a huge smile!') },
  tangan: { power: 'klinik', scene: bi('Sebelum makan', 'Before a meal'), spots: [{ name: bi('tangan berlumpur', 'muddy hands') }, { name: bi('pinggan nasi', 'plate of rice'), silly: bi('Nasi ini sudah sedia. Ia tunggu kamu!', 'The rice is ready. It’s waiting for you!') }, { name: bi('cawan air', 'cup of water'), silly: bi('Cawan ini tidak buat salah apa-apa!', 'The cup did nothing wrong!') }], problem: bi('Tangan kotor sebelum makan.', 'Hands are dirty before eating.'), steps: [bi('Basahkan tangan dan ambil sabun.', 'Wet your hands and take soap.'), bi('Gosok sampai berbuih.', 'Rub until it bubbles.'), bi('Bilas, kemudian lap kering.', 'Rinse, then dry.')], solved: bi('Tangan bersih. Selamat makan!', 'Clean hands. Enjoy your meal!') },
  tangga: { power: 'balai', scene: bi('Di tangga', 'On the stairs'), spots: [{ name: bi('mainan di anak tangga', 'toys on the steps') }, { name: bi('gambar di dinding', 'picture on the wall'), silly: bi('Gambar ini senyum. Tiada masalah!', 'The picture is smiling. No problem!') }, { name: bi('pintu', 'door'), silly: bi('Tok, tok! Pintu ini sihat.', 'Knock, knock! The door is well.') }], problem: bi('Mainan di tangga boleh buat orang jatuh.', 'Toys on the stairs can make people fall.'), steps: [bi('Ambil satu kotak kosong.', 'Get an empty box.'), bi('Kutip mainan ke dalam kotak.', 'Pick the toys up into the box.'), bi('Simpan kotak penuh itu di tepi.', 'Put the full box away.')], solved: bi('Tangga selamat semula!', 'The stairs are safe again!') },
  pokok: { power: 'taman', scene: bi('Di beranda', 'On the porch'), spots: [{ name: bi('pokok yang layu', 'droopy plant') }, { name: bi('kucing tidur', 'sleeping cat'), silly: bi('Syyy, kucing ini cuma bermimpi ikan.', 'Shhh, the cat is just dreaming of fish.') }, { name: bi('bola', 'ball'), silly: bi('Bola ini bulat. Memang patut bulat!', 'The ball is round. Just as it should be!') }], problem: bi('Pokok layu kerana tidak disiram.', 'The plant droops because nobody watered it.'), steps: [bi('Isi air ke dalam bekas siram.', 'Fill the watering can.'), bi('Siram pokok.', 'Water the plant.'), bi('Simpan bekas yang sudah kosong.', 'Put the empty can away.')], solved: bi('Pokok segar semula!', 'The plant is fresh again!') },
  selipar: { power: 'menara', scene: bi('Di dalam bilik', 'In the bedroom'), spots: [{ name: bi('tempat gelap di bawah katil', 'dark space under the bed') }, { name: bi('bantal', 'pillow'), silly: bi('Bantal ini gebu. Jangan tertidur!', 'What a fluffy pillow. Don’t nod off!') }, { name: bi('almari', 'cupboard'), silly: bi('Almari ini berdiri tegak. Bagus!', 'The cupboard stands tall. Good job!') }], problem: bi('Selipar hilang di tempat gelap.', 'A slipper is lost in the dark.'), steps: [bi('Ambil lampu suluh.', 'Get a torch.'), bi('Hidupkan lampu suluh.', 'Switch the torch on.'), bi('Suluh ke bawah katil.', 'Shine it under the bed.')], solved: bi('Jumpa! Selipar pulang ke kaki.', 'Found it! The slipper is back on its foot.') },
};
export const problemIds = Object.keys(problems) as ProblemId[];
export const PROBLEMS_PER_MISSION = 3;

// ---- The family show (SP 6.2.1 to 6.2.3): every choice is accepted.
export type ShowId = 'pameran' | 'demo' | 'lakonan' | 'nyanyian';
export const shows: Record<ShowId, { name: Bi; how: Bi }> = {
  pameran: { name: bi('pameran', 'exhibition'), how: bi('Susun hasil kerja di atas meja dan ajak keluarga melawat.', 'Lay your work on a table and invite the family to visit.') },
  demo: { name: bi('tunjuk cara', 'demonstration'), how: bi('Tunjuk langkah penyelesaian kamu satu demi satu.', 'Show the steps of your solution one by one.') },
  lakonan: { name: bi('lakonan', 'play'), how: bi('Lakonkan masalah itu dan cara kamu menyelesaikannya.', 'Act out the problem and how you solved it.') },
  nyanyian: { name: bi('nyanyian', 'song'), how: bi('Nyanyikan lagu ciptaan kamu tentang masalah itu.', 'Sing a song you made up about the problem.') },
};
export const showIds = Object.keys(shows) as ShowId[];
export type JobId = 'poster' | 'latih' | 'kostum' | 'kerusi' | 'jemput' | 'muzik';
export const jobs: Record<JobId, Bi> = {
  poster: bi('buat poster', 'make a poster'), latih: bi('berlatih dua kali', 'practise twice'), kostum: bi('pakai jubah adiwira', 'wear a superhero cape'),
  kerusi: bi('susun kerusi', 'set out chairs'), jemput: bi('jemput keluarga', 'invite the family'), muzik: bi('pilih muzik', 'choose some music'),
};
export const jobIds = Object.keys(jobs) as JobId[];
export const JOBS_TO_PICK = 3;

export type MarkasMission = { rounds: { id: ProblemId; spots: number[]; steps: number[] }[]; powers: PowerId[] };
export function createMarkasMission(rand: Rand = Math.random): MarkasMission {
  const steps = () => { const s = shuffle([0, 1, 2], rand); return s.every((n, i) => n === i) ? [1, 2, 0] : s; }; // never already in order
  return { rounds: pick(problemIds, PROBLEMS_PER_MISSION, rand).map((id) => ({ id, spots: shuffle([0, 1, 2], rand), steps: steps() })), powers: shuffle(powerIds, rand) };
}
export const markasScored = { masalah: PROBLEMS_PER_MISSION * 2, rancang: PROBLEMS_PER_MISSION, pentas: 0 };
