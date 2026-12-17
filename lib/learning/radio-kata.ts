// Radio Kata: the Bahasa Melayu Tahun 1 (SK) world. One room per area of the KP2027 Dokumen Kurikulum
// Bahasa Melayu SK Tahun 1 (Bahagian Pembangunan Kurikulum, Terbitan 2026, ISBN 978-967-420-797-7):
// 1.0 Mendengar, 2.0 Bertutur, 3.0 Membaca, 4.0 Menulis and the Aspek Seni Bahasa.
// Only area codes and short titles are cited; every description is our own wording.
import { bi, type Bi } from './lang';
import { dengarSebutPilih, detektifBunyi, type CurriculumActivity } from './curriculum';
import { beritaPath, beritaStandards } from './bilik-berita';
import { posterPath, posterStandards } from './studio-poster';
import { konsertPath, konsertStandards } from './pentas-konsert';

export const dokumenKurikulumBM = {
  title: 'Dokumen Kurikulum Bahasa Melayu Sekolah Kebangsaan Tahun 1, Kurikulum Persekolahan 2027',
  publisher: 'Bahagian Pembangunan Kurikulum, Kementerian Pendidikan',
  edition: 'Terbitan 2026',
  isbn: '978-967-420-797-7',
} as const;

export type RadioRoom = {
  id: 'dengar' | 'tutur' | 'baca' | 'tulis' | 'seni';
  number: number;
  area: Bi;          // the curriculum area, with its code where it has one
  name: Bi;          // the room in the radio station
  idea: Bi;          // what happens in the room
  activity?: CurriculumActivity;                          // the original listening/speaking activities
  game?: { title: string; route: string; codes: string[] }; // newer rooms with their own on-device progress
};

export const radioRooms: readonly RadioRoom[] = [
  { id: 'dengar', number: 1, area: bi('1.0 Kemahiran Mendengar', '1.0 Listening skills'), name: bi('Bilik Kesan Bunyi', 'Sound Effects Room'),
    idea: bi('Dengar bunyi di sekeliling kita, teka puncanya, kemudian cuba tiru bunyi itu.', 'Listen to sounds around us, guess where they come from, then try making the sound.'), activity: detektifBunyi },
  { id: 'tutur', number: 2, area: bi('2.0 Kemahiran Bertutur', '2.0 Speaking skills'), name: bi('Studio Siaran', 'On-Air Studio'),
    idea: bi('Dengar nama huruf, suku kata, perkataan dan ujaran, kemudian sebut semula seperti DJ.', 'Hear letter names, syllables, words and phrases, then say them back like a DJ.'), activity: dengarSebutPilih },
  { id: 'baca', number: 3, area: bi('3.0 Kemahiran Membaca', '3.0 Reading skills'), name: bi('Bilik Berita', 'Newsroom'),
    idea: bi('Kenal abjad, gabungkan suku kata menjadi perkataan (ba + ju = baju) dan baca berita pendek.', 'Know the letters, join syllables into words (ba + ju = baju) and read a short news item.'), game: { title: 'Bilik Berita', route: beritaPath, codes: beritaStandards } },
  { id: 'tulis', number: 4, area: bi('4.0 Kemahiran Menulis', '4.0 Writing skills'), name: bi('Studio Poster', 'Poster Studio'),
    idea: bi('Lakar corak, tekap abjad, dan bina perkataan serta ayat untuk poster radio.', 'Draw patterns, trace letters, and build words and sentences for a radio poster.'), game: { title: 'Studio Poster', route: posterPath, codes: posterStandards } },
  { id: 'seni', number: 5, area: bi('Aspek Seni Bahasa', 'Language arts'), name: bi('Pentas Konsert', 'Concert Stage'),
    idea: bi('Lagu, cerita dan lakonan kanak-kanak ciptaan kami sendiri yang mengandungi nilai murni.', 'Our own children’s songs, stories and plays with good values.'), game: { title: 'Pentas Konsert', route: konsertPath, codes: konsertStandards } },
];
export const openRadioRooms = radioRooms.filter((room) => room.activity || room.game).length;
