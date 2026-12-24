// The English name of every Tahun 1 subject, world and activity, for readers who choose EN.
// Names with no entry (The Wobbly Hotel, Room Service...) are the same in both languages.
import { bi, type Bi } from './lang';

const english: Record<string, string> = {
  'Bahasa Melayu': 'Malay Language', 'Bahasa Inggeris': 'English', Matematik: 'Mathematics', 'Alam dan Manusia': 'Nature and People',
  'Pendidikan Islam': 'Islamic Education', 'Pendidikan Moral': 'Moral Education', 'Pendidikan Jasmani': 'Physical Education',
  'Radio Kata': 'Word Radio', 'Pulau Nombor': 'Number Island', 'Kampung Adiwira': 'Superhero Village',
  'Rumah Pokok Kelip': 'Kelip’s Tree House', 'Pekan Gebu': 'Fluffy Town', 'Zoo Gerak-Geri': 'The Copycat Zoo',
  'Detektif Bunyi': 'Sound Detective', 'Dengar, Sebut dan Pilih': 'Listen, Say and Choose', 'Bilik Berita': 'Newsroom',
  'Studio Poster': 'Poster Studio', 'Pentas Konsert': 'Concert Stage',
  'Bas Sekolah': 'School Bus', 'Kedai Guli': 'Marble Shop', 'Pasar Malam': 'Night Market',
  'Rumah Bentuk': 'Shape House', 'Menara Jam': 'Clock Tower', 'Taman Ulat': 'Caterpillar Garden', 'Kebun Buah': 'Fruit Orchard',
  'Taman Alam': 'Nature Park', 'Klinik Ceria': 'Cheerful Clinic', 'Rumah Saya': 'My House', 'Balai Keselamatan': 'Safety Station', 'Menara Tinjau': 'Lookout Tower', 'Markas Adiwira': 'Superhero HQ',
  'Jamuan Kelip': 'Kelip’s Feast', 'Sekolah Topi': 'Hat School', 'Beranda Huruf': 'Letter Balcony', 'Tangga Salam': 'Salam Stairs', 'Meja Jawi': 'Jawi Desk', 'Jendela Langit': 'Sky Window', 'Perigi Jernih': 'Clear Well', 'Sudut Kisah': 'Story Corner', 'Denai Ular': 'Snake Trail', 'Titi Monyet': 'Monkey Bridge', 'Pentas Cicak': 'Gecko Stage', 'Kolam Anjing Laut': 'Seal Pool', 'Sarang Datuk Harimau': 'Old Tiger’s Den', 'Bukit Kambing': 'Goat Hill', 'Kedai Cermin': 'Mirror Shop', 'Rumah Sarung Tangan': 'Mitten House', 'Taman Pompom': 'Pompom Park', 'Dataran Perca': 'Patchwork Square', 'Bangun, Zoo!': 'Wake Up, Zoo!',
};

export const enName = (name: string) => english[name] ?? name;
export const named = (name: string): Bi => bi(name, enName(name));
