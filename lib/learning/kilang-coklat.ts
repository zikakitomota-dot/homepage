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
export type Room = { id: RoomId; name: Bi; topic: string; text: Bi; route: string; game: GameId };
export const rooms: readonly Room[] = [
  { id: 'gudang', name: bi('Gudang Seribu', 'Thousand Store'), topic: '1.0', text: bi('Nombor hingga 1000', 'Numbers to 1000'), route: kilangPath + '/gudang-seribu', game: 'gudang' },
  { id: 'tong', name: bi('Tong Adunan', 'Mixing Tanks'), topic: '2.0', text: bi('Tambah dan tolak', 'Add and subtract'), route: kilangPath + '/tong-adunan', game: 'tong' },
  { id: 'dulang', name: bi('Dulang Darab', 'Times Trays'), topic: '2.0', text: bi('Darab dan bahagi', 'Multiply and divide'), route: dulangPath, game: 'dulang' },
  { id: 'meja', name: bi('Meja Potong', 'Cutting Table'), topic: '3.0', text: bi('Pecahan dan perpuluhan', 'Fractions and decimals'), route: kilangPath + '/meja-potong', game: 'meja' },
  { id: 'jam', name: bi('Jam Kilang', 'Factory Clock'), topic: '5.0', text: bi('Jam dan minit', 'Hours and minutes'), route: kilangPath + '/jam-kilang', game: 'jam' },
  { id: 'dapur', name: bi('Dapur Sukat', 'Measuring Kitchen'), topic: '6.0', text: bi('Panjang, jisim, isi padu', 'Length, mass, volume'), route: kilangPath + '/dapur-sukat', game: 'dapur' },
  { id: 'kotak', name: bi('Bilik Kotak', 'Box Room'), topic: '7.0', text: bi('Bentuk 3D dan 2D', '3D and 2D shapes'), route: kilangPath + '/bilik-kotak', game: 'kotak' },
  { id: 'carta', name: bi('Papan Carta', 'Chart Board'), topic: '8.0', text: bi('Data dan carta palang', 'Data and bar charts'), route: kilangPath + '/papan-carta', game: 'carta' },
  { id: 'kedai', name: bi('Kedai Coklat', 'Chocolate Shop'), topic: '4.0', text: bi('Wang hingga RM100', 'Money to RM100'), route: kilangPath + '/kedai-coklat', game: 'kedai' },
];

/** Short titles of the standards the rooms practise. English titles are our own translation. */
export const standards: Record<string, Bi> = {
  '1.1.1': bi('Menamakan nombor hingga 1000', 'Naming numbers to 1000'),
  '1.4.2': bi('Mencerakin nombor mengikut nilai tempat', 'Breaking numbers up by place value'),
  '1.6.1': bi('Membundarkan hingga ratus terdekat', 'Rounding to the nearest hundred'),
  '1.7.2': bi('Melengkapkan pola nombor', 'Completing number patterns'),
  '2.1.1': bi('Menambah dua nombor dalam lingkungan 1000', 'Adding two numbers within 1000'),
  '2.1.2': bi('Menambah tiga nombor dalam lingkungan 1000', 'Adding three numbers within 1000'),
  '2.2.1': bi('Menolak dua nombor dalam lingkungan 1000', 'Subtracting within 1000'),
  '2.2.2': bi('Menolak dua nombor daripada satu nombor', 'Subtracting two numbers from one number'),
  '2.3.1': bi('Mendarab dalam lingkungan fakta asas', 'Multiplying within the basic facts'),
  '2.3.2': bi('Mendarab nombor satu digit dengan 10', 'Multiplying one-digit numbers by 10'),
  '2.4.1': bi('Membahagi dalam lingkungan fakta asas', 'Dividing within the basic facts'),
  '2.4.2': bi('Membahagi nombor dua digit dengan 10', 'Dividing two-digit numbers by 10'),
  '3.1.1': bi('Pecahan wajar dengan pengangka 1', 'Fractions with 1 on top'),
  '3.1.3': bi('Mewakilkan pecahan dengan gambar', 'Showing a fraction as a picture'),
  '3.1.5': bi('Membanding dua pecahan', 'Comparing two fractions'),
  '3.2.1': bi('Menukar pecahan persepuluh kepada perpuluhan', 'Turning tenths into decimals'),
  '3.2.4': bi('Mewakilkan perpuluhan dengan gambar', 'Showing a decimal as a picture'),
  '3.2.6': bi('Membanding dua perpuluhan', 'Comparing two decimals'),
  '3.3.1': bi('Membanding pecahan dan perpuluhan', 'Comparing a fraction and a decimal'),
  '4.1.2': bi('Menentukan nilai wang hingga RM100', 'Finding money values to RM100'),
  '4.2.1': bi('Menambah dua nilai wang', 'Adding two amounts of money'),
  '4.2.2': bi('Menambah tiga nilai wang', 'Adding three amounts of money'),
  '4.3.1': bi('Menolak dua nilai wang', 'Subtracting amounts of money'),
  '4.4.1': bi('Mendarab nilai wang', 'Multiplying money'),
  '4.5.1': bi('Membahagi nilai wang', 'Dividing money'),
  '5.1.2': bi('Menunjukkan waktu dalam jam dan minit', 'Showing the time in hours and minutes'),
  '5.1.3': bi('Menukar waktu daripada perkataan kepada angka', 'Turning time in words into numbers'),
  '5.2.1': bi('Perkaitan hari dengan jam, dan jam dengan minit', 'Days and hours, hours and minutes'),
  '6.1.1': bi('Mengenal unit panjang', 'Knowing units of length'),
  '6.1.2': bi('Mengukur panjang', 'Measuring length'),
  '6.2.1': bi('Mengenal unit jisim', 'Knowing units of mass'),
  '6.2.2': bi('Menimbang objek', 'Weighing objects'),
  '6.3.1': bi('Mengenal unit isi padu cecair', 'Knowing units of volume'),
  '6.3.2': bi('Menyukat isi padu cecair', 'Measuring volume of liquid'),
  '7.1.1': bi('Mengenal bentuk tiga dimensi', 'Knowing 3D shapes'),
  '7.1.2': bi('Mengenal bentuk asas pada bentuk 3D', 'Finding flat shapes on 3D shapes'),
  '7.1.3': bi('Mengenal bentangan bentuk 3D', 'Knowing nets of 3D shapes'),
  '7.2.1': bi('Mengenal bentuk dua dimensi daripada cirinya', 'Knowing 2D shapes by their features'),
  '8.1.1': bi('Mengumpul dan menyusun data', 'Collecting and sorting data'),
  '8.2.1': bi('Membaca carta palang', 'Reading a bar chart'),
  '8.3.1': bi('Menyelesaikan masalah carta palang', 'Solving bar chart problems'),
};
