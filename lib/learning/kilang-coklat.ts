// Matematik Tahun 2 (KSSR Semakan 2017): "Kilang Coklat", one room per topic.
// Learning-standard codes and short titles follow the DSKP below. Only codes and short titles are cited;
// every explanation and activity on the site is our own wording.
import { bi, type Bi } from './lang';
import { kilangPath, type GameId } from './tahun-2';

export const dulangPath = kilangPath + '/dulang-darab';
export const dskpMatematik2 = {
  title: 'Dokumen Standard Kurikulum dan Pentaksiran Matematik Tahun 2, KSSR (Semakan 2017)',
  publisher: 'Bahagian Pembangunan Kurikulum, Kementerian Pendidikan Malaysia',
  edition: 'Terbitan 2016',
} as const;

export type RoomId = 'gudang' | 'tong' | 'dulang' | 'meja' | 'jam' | 'dapur' | 'kotak' | 'carta' | 'kedai';
/** `topic` is the DSKP topic (tajuk) the room follows. */
export type Room = { id: RoomId; name: Bi; topic: string; text: Bi; route?: string; game?: GameId };
export const rooms: readonly Room[] = [
  { id: 'gudang', name: bi('Gudang Seribu', 'Thousand Store'), topic: '1.0', text: bi('Nombor hingga 1000', 'Numbers to 1000') },
  { id: 'tong', name: bi('Tong Adunan', 'Mixing Tanks'), topic: '2.0', text: bi('Tambah dan tolak', 'Add and subtract') },
  { id: 'dulang', name: bi('Dulang Darab', 'Times Trays'), topic: '2.0', text: bi('Darab dan bahagi', 'Multiply and divide'), route: dulangPath, game: 'dulang' },
  { id: 'meja', name: bi('Meja Potong', 'Cutting Table'), topic: '3.0', text: bi('Pecahan dan perpuluhan', 'Fractions and decimals') },
  { id: 'jam', name: bi('Jam Kilang', 'Factory Clock'), topic: '5.0', text: bi('Jam dan minit', 'Hours and minutes') },
  { id: 'dapur', name: bi('Dapur Sukat', 'Measuring Kitchen'), topic: '6.0', text: bi('Panjang, jisim, isi padu', 'Length, mass, volume') },
  { id: 'kotak', name: bi('Bilik Kotak', 'Box Room'), topic: '7.0', text: bi('Bentuk 3D dan 2D', '3D and 2D shapes') },
  { id: 'carta', name: bi('Papan Carta', 'Chart Board'), topic: '8.0', text: bi('Data dan carta palang', 'Data and bar charts') },
  { id: 'kedai', name: bi('Kedai Coklat', 'Chocolate Shop'), topic: '4.0', text: bi('Wang hingga RM100', 'Money to RM100') },
];
export const openRooms = rooms.filter((r) => r.route);

/** Short titles of the standards the open rooms practise. English titles are our own translation. */
export const standards: Record<string, Bi> = {
  '2.3.1': bi('Mendarab dalam lingkungan fakta asas', 'Multiplying within the basic facts'),
  '2.3.2': bi('Mendarab nombor satu digit dengan 10', 'Multiplying one-digit numbers by 10'),
  '2.4.1': bi('Membahagi dalam lingkungan fakta asas', 'Dividing within the basic facts'),
  '2.4.2': bi('Membahagi nombor dua digit dengan 10', 'Dividing two-digit numbers by 10'),
};
