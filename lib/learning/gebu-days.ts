// Pekan Gebu's other four places: Kedai Cermin (1.0), Rumah Sarung Tangan (2.0), Taman Pompom (4.0) and Dataran Perca (5.0).
// Each is one day with Moli: per Subbidang, think (Fikir), do (Buat), then feel (Rasa), the same shape as Sekolah Topi.
// All situations are our own. No game asks for a real name, age or religion, and family practices are never scored or kept.
import { bi, type Bi } from './lang';
import { gebuPath, type Choice, type DayPlaceId } from './pekan-gebu';

/** `pic` names a drawing in day-art.tsx; `show` is the drawing that replaces the scene's middle after this choice. */
export type DayChoice = Choice & { pic: string; show?: string };
export type DaySituation = { id: string; stop: string; text: string; pic: string; friend?: string; mood?: 'tenang' | 'terkejut'; choices: readonly DayChoice[] };
export type Card = { id: string; pic: string; title: string; text: string };
export type Option = { id: string; text: string; pic: string };
export type Round = { mood?: 'terkejut'; line: string; pic: string; answer: string; options: readonly Option[]; done: string };
export type Task =
  | { kind: 'match'; rounds: readonly Round[] }
  | { kind: 'order'; ask: string; steps: readonly Option[]; end: string }
  | { kind: 'gather'; ask: string; cards: readonly Card[]; end: string; quiz?: readonly Round[] }
  | { kind: 'mirror'; ask: string; end: string; coats: readonly { id: string; text: string; colour: string }[]; likes: readonly Option[] }
  | { kind: 'shop'; ask: string; money: number; goods: readonly (Option & { price: number; use: 'makan' | 'minum' | 'lain' })[]; end: string }
  | { kind: 'share'; ask: string; jobs: readonly Option[]; people: readonly { id: string; name: string }[]; end: string }
  | { kind: 'any'; ask: string; options: readonly Option[]; end: string };
export type DayStop = { id: string; code: string; name: Bi; standards: readonly string[]; real: string; feel: string; task: Task };
export type DayPlace = { id: DayPlaceId; route: string; name: string; hello: string; line: string; win: string; missions: readonly string[]; stops: readonly DayStop[]; situations: readonly DaySituation[] };

const good = (id: string, text: string, next: string, pic: string, show?: string): DayChoice => ({ id, text, good: true, next, pic, show });
const oops = (id: string, text: string, next: string, pic: string, show?: string): DayChoice => ({ id, text, good: false, next, pic, show });
const opt = (id: string, text: string, pic = id): Option => ({ id, text, pic });

// ---- 1.0 Pembentukan Diri
const washing = [opt('sabun', 'Sabun dan air'), opt('gigi', 'Berus gigi'), opt('sikat', 'Sikat'), opt('baju', 'Baju bersih')];
const cermin: DayPlace = {
  id: 'cermin', route: gebuPath + '/kedai-cermin', name: 'Kedai Cermin', hello: 'Jom lihat diri dalam cermin!', line: 'Kenal diri, sayang diri, dan jadi lebih gebu.', win: 'Cermin pun tersenyum!',
  missions: ['Gosok gigi sebelum tidur.', 'Kemas beg sekolah malam ini.', 'Simpan sedikit duit dalam tabung.', 'Beritahu keluarga satu perkara yang kamu suka.'],
  stops: [
    { id: 'diri', code: '1.1', name: bi('Kenali diri', 'Knowing myself'), standards: ['1.1.1', '1.1.2'], real: '1.1.3', feel: 'Tiada orang lain yang sama macam kamu.', task: { kind: 'mirror', ask: 'Hias cermin ini supaya jadi macam kamu.', end: 'Itulah kamu! Tiada yang sama.',
      coats: [{ id: 'ungu', text: 'Ungu', colour: '#a57be0' }, { id: 'hijau', text: 'Hijau', colour: '#7fd1b9' }, { id: 'jingga', text: 'Jingga', colour: '#f7a968' }, { id: 'biru', text: 'Biru', colour: '#8fbdf0' }],
      likes: [opt('lukis', 'Melukis'), opt('bola', 'Bermain bola'), opt('buku', 'Membaca'), opt('jerit', 'Menyanyi')] } },
    { id: 'cuci', code: '1.2', name: bi('Sayangi diri', 'Caring for myself'), standards: ['1.2.1', '1.2.2'], real: '1.2.3', feel: 'Badan kamu sudah bersih dan segar.', task: { kind: 'match', rounds: [
      { line: 'Tangan Moli kotor.', pic: 'tangan', answer: 'sabun', options: washing, done: 'Buih, buih! Tangan sudah bersih.' },
      { line: 'Moli baru lepas makan. Ada sisa di gigi.', pic: 'mulut', answer: 'gigi', options: washing, done: 'Gigi Moli berkilat!' },
      { line: 'Bulu Moli kusut.', pic: 'kusut', answer: 'sikat', options: washing, done: 'Sikat, sikat. Licin semula!' },
      { line: 'Baju Moli ada kesan kicap.', pic: 'bajukotor', answer: 'baju', options: washing, done: 'Segak! Baju kotor masuk bakul.' }] } },
    { id: 'masa', code: '1.3', name: bi('Disiplin diri', 'Using my time well'), standards: ['1.3.1', '1.3.2'], real: '1.3.3', feel: 'Semua kerja siap pada masanya.', task: { kind: 'order', ask: 'Susun hari Moli, dari pagi sampai malam.', end: 'Satu hari yang teratur!', steps: [opt('matahari', 'Bangun pagi'), opt('sekolah', 'Pergi ke sekolah'), opt('tulis', 'Buat kerja sekolah'), opt('tidur', 'Tidur malam')] } },
    { id: 'belanja', code: '1.4', name: bi('Hemat berbelanja', 'Spending wisely'), standards: ['1.4.1', '1.4.2'], real: '1.4.3', feel: 'Perut kenyang, dan duit masih ada.', task: { kind: 'shop', ask: 'Kamu ada RM4. Beli makanan dan minuman sahaja.', money: 4, end: 'Bagus! Baki RM1 masuk ke dalam tabung.', goods: [
      { id: 'nasi', text: 'Nasi', pic: 'makanan', price: 2, use: 'makan' }, { id: 'air', text: 'Air', pic: 'air', price: 1, use: 'minum' }, { id: 'belon', text: 'Belon', pic: 'belon', price: 2, use: 'lain' }, { id: 'pelekat', text: 'Pelekat', pic: 'bintang', price: 1, use: 'lain' }] } },
  ],
  situations: [
    { id: 'kenal', stop: 'diri', text: 'Kawan baharu bertanya nama kamu.', pic: 'bual', friend: 'tam', choices: [
      good('sebut', 'Sebut nama saya', 'Kawan baharu pun sebut namanya.', 'nama'), oops('lari', 'Lari', 'Eh! Kawan baharu tercari-cari kamu.', 'jalan', 'hilang'), oops('tutup', 'Tutup muka', 'Kawan baharu sangka kamu main cak-cak!', 'tangan')] },
    { id: 'suka', stop: 'diri', text: 'Cikgu Wawa tanya apa yang kamu suka buat.', pic: 'bual', friend: 'wawa', choices: [
      good('beritahu', 'Beritahu dengan yakin', '“Wah, menariknya!” kata Cikgu Wawa.', 'jerit', 'bintang'), good('lukis', 'Tunjuk dengan lukisan', 'Lukisan kamu digantung di dinding!', 'lukis', 'lukis'), oops('tiru', 'Ikut jawapan kawan', 'Eh, semua jawapan sama. Yang mana kamu?', 'salin', 'salin')] },
    { id: 'lumpur', stop: 'cuci', text: 'Kaki kamu penuh lumpur.', pic: 'kaki', choices: [
      good('cuci', 'Cuci kaki', 'Kaki bersih. Lantai pun selamat.', 'sabun', 'sabun'), oops('sofa', 'Naik ke atas sofa', 'Alamak! Sofa jadi coklat.', 'sofa', 'sofa'), oops('langsir', 'Lap pada langsir', 'Langsir pun berlumpur!', 'langsir', 'langsir')] },
    { id: 'manis', stop: 'cuci', text: 'Kamu baru makan gula-gula. Masa untuk tidur.', pic: 'gula', choices: [
      good('gosok', 'Gosok gigi dahulu', 'Gigi berkilat. Selamat malam!', 'gigi', 'gigi'), oops('terus', 'Terus tidur', 'Semut berbaris ke bantal kamu!', 'tidur', 'semut'), oops('lagi', 'Makan lagi', 'Perut berbunyi, “Cukuplah!”', 'gula')] },
    { id: 'malam', stop: 'masa', text: 'Sudah malam. Esok ada sekolah.', pic: 'bulan', choices: [
      good('tidur', 'Masuk tidur', 'Esok pagi, kamu bangun dengan segar.', 'tidur', 'tidur'), oops('main', 'Main sampai lewat', 'Esoknya, Moli terlelap dalam bubur!', 'bola', 'makanan'), oops('tonton', 'Tonton lagi', 'Mata Moli bulat macam burung hantu!', 'tablet', 'mata')] },
    { id: 'kerja', stop: 'masa', text: 'Kerja sekolah belum siap. Kiki ajak main.', pic: 'tulis', friend: 'kiki', choices: [
      good('dulu', 'Siapkan dahulu, kemudian main', 'Kerja siap. Main pun puas!', 'tulis', 'bola'), good('sama', 'Ajak Kiki siapkan bersama', 'Dua kepala, cepat siap!', 'kawan', 'buku'), oops('sorok', 'Sorok buku', 'Buku di bawah katil. Hacum! Berhabuk.', 'sorok', 'sorok')] },
    { id: 'mainan', stop: 'belanja', text: 'Duit kamu untuk makan. Eh, ada mainan baharu!', pic: 'mainan', choices: [
      good('makan', 'Beli makanan', 'Perut kenyang. Baki duit disimpan.', 'makanan', 'makanan'), oops('beli', 'Beli mainan', 'Krukkk! Perut Moli berbunyi kuat.', 'mainan'), oops('pinjam', 'Guna duit Tam', 'Tam pula tak cukup duit untuk makan.', 'duit', 'hilang')] },
    { id: 'baki', stop: 'belanja', text: 'Ada baki duit selepas makan.', pic: 'duit', choices: [
      good('simpan', 'Simpan dalam tabung', 'Kting! Tabung makin berat.', 'tabung', 'tabung'), oops('borong', 'Beli banyak gula-gula', 'Poket Moli jadi melekit!', 'gula', 'gula'), oops('letak', 'Letak merata-rata', 'Duit itu entah ke mana.', 'hilang', 'hilang')] },
  ],
};

// ---- 2.0 Keluarga Saya. Jobs belong to nobody in particular: any person may take any job.
const care = [opt('air', 'Segelas air'), opt('selimut', 'Selimut'), opt('peluk', 'Pelukan'), opt('sup', 'Sup panas')];
const words = [opt('boleh', '“Boleh saya masuk?”', 'pintu'), opt('terima', '“Terima kasih!”', 'peluk'), opt('pergi', '“Saya pergi dulu, ya.”', 'jalan')];
const rumah: DayPlace = {
  id: 'rumah', route: gebuPath + '/rumah-sarung-tangan', name: 'Rumah Sarung Tangan', hello: 'Selamat datang ke rumah Moli!', line: 'Lima jari, satu sarung tangan. Semua saling menjaga.', win: 'Rumah Moli paling hangat!',
  missions: ['Susun pinggan sebelum makan.', 'Peluk seorang ahli keluarga.', 'Ketuk pintu sebelum masuk.', 'Tanya ibu, ayah atau penjaga, “Boleh saya tolong?”'],
  stops: [
    { id: 'peranan', code: '2.1', name: bi('Peranan ahli keluarga', 'What each of us does'), standards: ['2.1.1', '2.1.2'], real: '2.1.3', feel: 'Semua orang ada peranan di rumah.', task: { kind: 'share', ask: 'Bahagikan kerja. Seorang satu kerja.', end: 'Semua membantu. Kerja cepat siap!', jobs: [opt('sapu', 'Menyapu'), opt('periuk', 'Memasak'), opt('siram', 'Menyiram pokok'), opt('baju', 'Melipat baju')], people: [{ id: 'ibu', name: 'Ibu' }, { id: 'ayah', name: 'Ayah' }, { id: 'kakak', name: 'Kakak' }, { id: 'moli', name: 'Moli' }] } },
    { id: 'sayang', code: '2.2', name: bi('Sayangi ahli keluarga', 'Loving my family'), standards: ['2.2.1', '2.2.2'], real: '2.2.3', feel: 'Keluarga rasa disayangi.', task: { kind: 'match', rounds: [
      { line: 'Ayah dahaga selepas berkebun.', pic: 'ayah', answer: 'air', options: care, done: 'Gluk, gluk! Ayah segar semula.' },
      { line: 'Nenek kesejukan.', pic: 'nenek', answer: 'selimut', options: care, done: 'Nenek hangat macam roti bakar.' },
      { line: 'Adik takut bunyi guruh.', mood: 'terkejut', pic: 'adik', answer: 'peluk', options: care, done: 'Adik tak takut lagi.' }] } },
    { id: 'hormati', code: '2.3', name: bi('Hormati ahli keluarga', 'Respecting my family'), standards: ['2.3.1', '2.3.2'], real: '2.3.3', feel: 'Kata-kata kamu buat semua selesa.', task: { kind: 'match', rounds: [
      { line: 'Kamu mahu masuk ke bilik Kakak.', pic: 'kakak', answer: 'boleh', options: words, done: '“Boleh, masuklah!”' },
      { line: 'Ibu masak makanan kegemaran kamu.', pic: 'ibu', answer: 'terima', options: words, done: 'Ibu senyum lebar.' },
      { line: 'Kamu mahu keluar bermain.', pic: 'ayah', answer: 'pergi', options: words, done: '“Baik. Balik sebelum gelap, ya.”' }] } },
    { id: 'amalan', code: '2.4', name: bi('Amalan keluarga', 'What our family practises'), standards: ['2.4.1', '2.4.2'], real: '2.4.3', feel: 'Setiap keluarga ada cara sendiri.', task: { kind: 'any', ask: 'Apa yang keluarga kamu buat bersama-sama? Pilih mana-mana.', end: 'Seronoknya! Setiap keluarga ada cara sendiri.', options: [opt('makan', 'Makan bersama', 'makanan'), opt('doa', 'Berdoa ikut cara keluarga', 'tenang'), opt('lawat', 'Melawat saudara', 'rumah'), opt('tolong', 'Menolong jiran', 'peluk')] } },
  ],
  situations: [
    { id: 'meja', stop: 'peranan', text: 'Semua sibuk menyediakan makan malam.', pic: 'periuk', friend: 'ibu', choices: [
      good('susun', 'Susun pinggan', 'Meja siap. Jom makan!', 'pinggan', 'pinggan'), good('basuh', 'Tolong basuh sayur', 'Sayur bersih. Ibu gembira.', 'lobak', 'lobak'), oops('lapar', 'Jerit “Lapar!”', 'Suara Moli sampai ke rumah jiran!', 'jerit', 'jerit')] },
    { id: 'lipat', stop: 'peranan', text: 'Baju bersih bertimbun di atas sofa.', pic: 'baju', friend: 'ayah', choices: [
      good('lipat', 'Tolong lipat', 'Timbunan jadi susunan. Terima kasih, Moli!', 'baju', 'bintang'), oops('lompat', 'Lompat ke dalamnya', 'Moli hilang dalam baju!', 'lompat', 'hilang'), oops('pakai', 'Pakai semuanya', 'Moli jadi bulat macam bola!', 'sorok', 'bola')] },
    { id: 'letih', stop: 'sayang', text: 'Ibu baru balik kerja. Ibu nampak letih.', pic: 'pintu', friend: 'ibu', mood: 'tenang', choices: [
      good('air', 'Bawakan air', '“Sedapnya. Terima kasih, sayang.”', 'air', 'air'), good('peluk', 'Peluk ibu', 'Letih ibu hilang sedikit.', 'peluk', 'peluk'), oops('ajak', 'Ajak ibu main sekarang', 'Ibu terlelap sambil memegang bola.', 'bola', 'bola')] },
    { id: 'blok', stop: 'sayang', text: 'Menara blok Adik runtuh. Adik menangis.', pic: 'blok', friend: 'adik', mood: 'terkejut', choices: [
      good('bina', 'Bina semula bersama', 'Lebih tinggi daripada tadi!', 'blok', 'bintang'), oops('gelak', 'Ketawakan Adik', 'Adik menangis lebih kuat.', 'ketawa'), oops('ambil', 'Ambil blok Adik', 'Kamu tarik, Adik tarik. Habis bersepah!', 'tarik', 'tarik')] },
    { id: 'cerita', stop: 'hormati', text: 'Nenek sedang bercerita. Kamu pun ada cerita.', pic: 'bual', friend: 'nenek', choices: [
      good('dengar', 'Dengar sampai habis', '“Sekarang giliran kamu,” kata Nenek.', 'telinga', 'peluk'), oops('potong', 'Potong cakap Nenek', 'Dua cerita bercampur. Naga makan nasi lemak?', 'jerit', 'makanan'), oops('tutup', 'Tutup telinga', 'Nenek berhenti bercerita. Sunyinya.', 'tangan')] },
    { id: 'bilik', stop: 'hormati', text: 'Pintu bilik Kakak tertutup.', pic: 'pintu', friend: 'kakak', choices: [
      good('ketuk', 'Ketuk dahulu', '“Masuklah!” kata Kakak.', 'pintu', 'peluk'), oops('terjah', 'Terus masuk', 'Bum! Cat Kakak tertumpah.', 'jalan', 'lukis'), oops('jerit', 'Jerit dari luar', 'Adik terjaga. Uwaaa!', 'jerit', 'jerit')] },
    { id: 'tenang', stop: 'amalan', text: 'Keluarga kamu sedang berdoa.', pic: 'tenang', friend: 'ayah', mood: 'tenang', choices: [
      good('duduk', 'Duduk dengan tenang', 'Rumah terasa damai.', 'tenang'), good('ikut', 'Ikut serta', 'Keluarga gembira kamu ada bersama.', 'kawan', 'peluk'), oops('dram', 'Main dram', 'Dum, dum, dum! Semua terkejut.', 'dram', 'dram')] },
    { id: 'raya', stop: 'amalan', text: 'Esok hari perayaan. Semua bersiap.', pic: 'kuih', friend: 'nenek', choices: [
      good('bantu', 'Tolong mengemas', 'Rumah kemas. Semua ceria!', 'sapu', 'bintang'), oops('habis', 'Makan semua kuih', 'Tetamu datang. Balang sudah kosong!', 'kuih', 'hilang'), oops('kasut', 'Sorok kasut semua orang', 'Semua berkaki ayam di muka pintu!', 'kasut', 'kasut')] },
  ],
};

// ---- 4.0 Kemoralan Sosial
const polite = [opt('pinjam', '“Boleh saya pinjam?”', 'tulis'), opt('kasih', '“Terima kasih!”', 'peluk'), opt('maaf', '“Maaf, ya.”', 'maaf')];
const pets = [opt('mangkuk', 'Air bersih', 'air'), opt('lobak', 'Lobak'), opt('teduh', 'Tempat teduh')];
const taman: DayPlace = {
  id: 'taman', route: gebuPath + '/taman-pompom', name: 'Taman Pompom', hello: 'Jom main di Taman Pompom!', line: 'Bercakap sopan, sayang haiwan, guna peranti dengan baik.', win: 'Taman jadi lebih ceria!',
  missions: ['Ucap “terima kasih” tiga kali hari ini.', 'Tengok seekor burung dari jauh, tanpa mengganggunya.', 'Minta izin sebelum guna telefon atau tablet.', 'Ajak seorang kawan bermain.'],
  stops: [
    { id: 'sopan', code: '4.1', name: bi('Bercakap dengan sopan', 'Speaking politely'), standards: ['4.1.1', '4.1.2'], real: '4.1.3', feel: 'Kata sopan buat kawan senang.', task: { kind: 'match', rounds: [
      { line: 'Beruang mainan ada pensel. Kamu perlukannya.', pic: 'beruang', answer: 'pinjam', options: polite, done: '“Ambillah!” kata Beruang.' },
      { line: 'Arnab mainan beri kamu biskut.', pic: 'arnab', answer: 'kasih', options: polite, done: '“Sama-sama!” kata Arnab.' },
      { line: 'Kamu terpijak kaki Gajah mainan.', pic: 'gajah', answer: 'maaf', options: polite, done: '“Tak apa,” kata Gajah.' }] } },
    { id: 'haiwan', code: '4.2', name: bi('Sayangi haiwan', 'Caring for animals'), standards: ['4.2.1', '4.2.2'], real: '4.2.3', feel: 'Haiwan rasa selamat dekat kamu.', task: { kind: 'match', rounds: [
      { line: 'Kucing dahaga.', pic: 'kucing', answer: 'mangkuk', options: pets, done: 'Slurp, slurp! Prrr.' },
      { line: 'Arnab lapar.', pic: 'arnab', answer: 'lobak', options: pets, done: 'Rap, rap, rap!' },
      { line: 'Kura-kura kepanasan.', pic: 'kurakura', answer: 'teduh', options: pets, done: 'Ahh. Sejuk di bawah pokok.' }] } },
    { id: 'peranti', code: '4.3', name: bi('Guna peranti dengan baik', 'Using devices well'), standards: ['4.3.1', '4.3.2'], real: '4.3.3', feel: 'Tablet berehat. Mata pun berehat.', task: { kind: 'order', ask: 'Mahu guna tablet? Susun langkahnya.', end: 'Begitulah cara yang baik!', steps: [opt('izin', 'Minta izin', 'bual'), opt('jam', 'Tetapkan masa'), opt('tablet', 'Guna bersama orang dewasa'), opt('simpan', 'Tutup dan simpan', 'sorok')] } },
  ],
  situations: [
    { id: 'buaian', stop: 'sopan', text: 'Kiki sedang naik buaian. Kamu pun mahu.', pic: 'buaian', friend: 'kiki', choices: [
      good('tanya', 'Tanya, “Boleh saya selepas ini?”', '“Boleh!” Kiki beri kamu giliran.', 'bual', 'peluk'), oops('tolak', 'Tolak Kiki', 'Buaian terbalik. Dua-dua jatuh!', 'tarik', 'lompat'), oops('cepat', 'Jerit “Cepat!”', 'Kiki terkejut. Buaian melantun!', 'jerit', 'jerit')] },
    { id: 'aiskrim', stop: 'sopan', text: 'Kamu terlanggar Tam. Aiskrimnya jatuh.', pic: 'aiskrim', friend: 'tam', mood: 'terkejut', choices: [
      good('maaf', 'Minta maaf dan tolong', '“Tak apa,” kata Tam. Kamu berkongsi aiskrim.', 'maaf', 'aiskrim'), oops('jalan', 'Jalan terus', 'Tam sedih. Aiskrim mencair.', 'jalan', 'titik'), oops('bukan', 'Kata “Bukan saya!”', 'Eh, kasut kamu penuh aiskrim!', 'bual', 'kasut')] },
    { id: 'kucing', stop: 'haiwan', text: 'Seekor kucing sedang tidur.', pic: 'kucing', choices: [
      good('biar', 'Biarkan ia tidur', 'Prrr. Kucing mendengkur.', 'tenang'), oops('ekor', 'Tarik ekornya', 'Meow! Kucing lari ke atas pokok.', 'tarik', 'teduh'), oops('kejut', 'Buat bunyi kuat', 'Kucing melompat tinggi!', 'dram', 'lompat')] },
    { id: 'sarang', stop: 'haiwan', text: 'Ada sarang burung di dahan rendah.', pic: 'sarang', choices: [
      good('jauh', 'Tengok dari jauh', 'Ibu burung datang bawa makanan.', 'mata', 'burung'), oops('telur', 'Ambil telurnya', 'Ibu burung tercari-cari telurnya.', 'telur', 'hilang'), oops('goncang', 'Goncang dahan', 'Sarang bergoyang. Bahaya!', 'teduh')] },
    { id: 'tablet', stop: 'peranti', text: 'Tablet Ayah ada di atas bangku.', pic: 'tablet', friend: 'ayah', choices: [
      good('izin', 'Minta izin dahulu', '“Boleh, sekejap sahaja,” kata Ayah.', 'bual', 'jam'), oops('senyap', 'Guna senyap-senyap', 'Eh, terpanggil Nenek! “Helo?”', 'sorok', 'nenek'), oops('lari', 'Bawa lari', 'Bateri habis. Moli pun letih!', 'jalan', 'hilang')] },
    { id: 'tamat', stop: 'peranti', text: 'Masa menonton sudah tamat.', pic: 'jam', choices: [
      good('simpan', 'Tutup dan simpan', 'Mata berehat. Jom main di luar!', 'sorok', 'matahari'), oops('lagi', 'Tonton satu lagi, dan satu lagi', 'Mata Moli jadi petak!', 'tablet', 'mata'), oops('selimut', 'Sorok di bawah selimut', 'Selimut bercahaya. Semua nampak!', 'selimut', 'selimut')] },
  ],
};

// ---- 5.0 Negaraku Malaysia. The people of the town are fluffy creatures, so no group is ever drawn as a type.
const greet = [opt('ms', 'Selamat pagi', 'bual'), opt('zh', 'Nǐ hǎo · 你好', 'bual'), opt('ta', 'Vanakkam · வணக்கம்', 'bual'), opt('kd', 'Kopivosian', 'bual')];
const arts = [opt('wau', 'Wau bulan'), opt('sape', 'Sape'), opt('singa', 'Tarian singa'), opt('kolam', 'Kolam')];
const houses = [opt('masjid', 'Masjid'), opt('tokong', 'Tokong'), opt('kuil', 'Kuil'), opt('gereja', 'Gereja'), opt('gurdwara', 'Gurdwara')];
const pick = (from: readonly Option[], ...ids: string[]) => ids.map((id) => from.find((o) => o.id === id)!);
const dataran: DayPlace = {
  id: 'dataran', route: gebuPath + '/dataran-perca', name: 'Dataran Perca', hello: 'Jom jahit selimut Malaysia!', line: 'Banyak warna, satu selimut. Semua perca penting.', win: 'Selimut Malaysia sudah siap!',
  missions: ['Belajar satu sapaan baharu daripada seorang kawan.', 'Tanya kawan tentang makanan kegemaran keluarganya.', 'Ajak seorang kawan baharu bermain.', 'Cari satu corak cantik di sekeliling kamu.'],
  stops: [
    { id: 'bangsa', code: '5.1', name: bi('Kepelbagaian bangsa', 'Our many peoples'), standards: ['5.1.1', '5.1.2'], real: '5.1.3', feel: 'Kita berbeza, dan kita bersama.', task: { kind: 'gather', ask: 'Jahit semua perca pada selimut.', end: 'Dan banyak lagi! Selimut ini cukup besar untuk semua.', cards: [
      { id: 'melayu', pic: 'perca1', title: 'Melayu', text: '' }, { id: 'cina', pic: 'perca2', title: 'Cina', text: '' }, { id: 'india', pic: 'perca3', title: 'India', text: '' }, { id: 'asli', pic: 'perca4', title: 'Orang Asli', text: '' }, { id: 'iban', pic: 'perca5', title: 'Iban', text: '' }, { id: 'kadazan', pic: 'perca6', title: 'Kadazan-Dusun', text: '' }] } },
    { id: 'bahasa', code: '5.2', name: bi('Kepelbagaian bahasa', 'Our many languages'), standards: ['5.2.1', '5.2.2'], real: '5.2.3', feel: 'Satu sapaan boleh jadi satu kawan.', task: { kind: 'gather', ask: 'Tekan setiap kawan. Apa sapaannya?', end: 'Empat cara menyapa!', cards: [
      { id: 'ms', pic: 'moli', title: 'Selamat pagi', text: 'Bahasa Melayu' }, { id: 'zh', pic: 'kiki', title: 'Nǐ hǎo · 你好', text: 'Bahasa Mandarin' }, { id: 'ta', pic: 'tam', title: 'Vanakkam · வணக்கம்', text: 'Bahasa Tamil' }, { id: 'kd', pic: 'wawa', title: 'Kopivosian', text: 'Bahasa Kadazandusun' }],
      quiz: [{ line: 'Kawan kamu bertutur bahasa Tamil. Sapa dia!', pic: 'tam', answer: 'ta', options: pick(greet, 'ms', 'zh', 'ta'), done: 'Dia membalas, “Vanakkam!”' }, { line: 'Sapa kawan dalam bahasa Kadazandusun.', pic: 'wawa', answer: 'kd', options: pick(greet, 'kd', 'zh', 'ta'), done: '“Kopivosian!” Dia tersenyum.' }] } },
    { id: 'budaya', code: '5.3', name: bi('Kepelbagaian budaya', 'Our many cultures'), standards: ['5.3.1', '5.3.2'], real: '5.3.3', feel: 'Banyaknya seni yang cantik di Malaysia.', task: { kind: 'gather', ask: 'Apa ada di pameran? Tekan semuanya.', end: 'Cantik semuanya!', cards: [
      { id: 'wau', pic: 'wau', title: 'Wau bulan', text: 'Layang-layang besar dari Kelantan.' }, { id: 'sape', pic: 'sape', title: 'Sape', text: 'Alat muzik Orang Ulu di Sarawak.' }, { id: 'singa', pic: 'singa', title: 'Tarian singa', text: 'Meriah pada Tahun Baharu Cina.' }, { id: 'kolam', pic: 'kolam', title: 'Kolam', text: 'Corak berwarna di lantai pada Deepavali.' }],
      quiz: [{ line: 'Kita mahu dengar muzik. Pilih yang mana?', pic: 'jerit', answer: 'sape', options: pick(arts, 'wau', 'sape', 'kolam'), done: 'Tring, tring! Merdunya.' }, { line: 'Angin kuat! Apa boleh kita terbangkan?', pic: 'angin', answer: 'wau', options: pick(arts, 'wau', 'singa', 'kolam'), done: 'Wau bulan naik tinggi!' }] } },
    { id: 'agama', code: '5.4', name: bi('Kepelbagaian agama atau kepercayaan', 'Our many religions and beliefs'), standards: ['5.4.1', '5.4.2'], real: '5.4.3', feel: 'Kita saling menghormati.', task: { kind: 'gather', ask: 'Jalan-jalan di pekan. Tekan setiap bangunan.', end: 'Rakyat Malaysia ada pelbagai agama dan kepercayaan. Semuanya kita hormati.', cards: [
      { id: 'masjid', pic: 'masjid', title: 'Masjid', text: 'Tempat ibadat orang Islam.' }, { id: 'tokong', pic: 'tokong', title: 'Tokong', text: 'Tempat ibadat penganut Buddha dan Tao.' }, { id: 'kuil', pic: 'kuil', title: 'Kuil', text: 'Tempat ibadat penganut Hindu.' }, { id: 'gereja', pic: 'gereja', title: 'Gereja', text: 'Tempat ibadat penganut Kristian.' }, { id: 'gurdwara', pic: 'gurdwara', title: 'Gurdwara', text: 'Tempat ibadat penganut Sikh.' }],
      quiz: [{ line: 'Kawan kamu beragama Hindu. Di mana keluarganya beribadat?', pic: 'kawan', answer: 'kuil', options: pick(houses, 'masjid', 'kuil', 'gurdwara'), done: 'Ya, di kuil.' }, { line: 'Kawan kamu beragama Kristian. Di mana keluarganya beribadat?', pic: 'kawan', answer: 'gereja', options: pick(houses, 'tokong', 'gereja', 'masjid'), done: 'Ya, di gereja.' }] } },
  ],
  situations: [
    { id: 'baharu', stop: 'bangsa', text: 'Ada kawan baharu. Pakaiannya lain daripada kamu.', pic: 'baju', friend: 'kiki', choices: [
      good('kenal', 'Senyum dan berkenalan', 'Rupa-rupanya dia pun suka melukis!', 'senyum', 'lukis'), oops('bisik', 'Berbisik tentang dia', 'Kawan baharu tunduk. Dia sedih.', 'bual', 'titik'), oops('pusing', 'Pandang ke lain', 'Kamu terlepas kawan yang kelakar!', 'jalan', 'hilang')] },
    { id: 'pasukan', stop: 'bangsa', text: 'Kamu memilih kawan untuk satu pasukan.', pic: 'bola', friend: 'tam', choices: [
      good('semua', 'Ajak semua', 'Lagi ramai, lagi seronok!', 'kawan', 'kawan'), oops('sama', 'Pilih yang sama macam kamu', 'Dua orang sahaja. Bola pun bosan!', 'salin', 'salin'), oops('seorang', 'Main seorang', 'Baling, kutip. Baling, kutip. Penatnya!', 'bola')] },
    { id: 'faham', stop: 'bahasa', text: 'Kawan bercakap bahasa yang kamu tidak faham.', pic: 'bual', friend: 'tam', choices: [
      good('ajar', 'Minta dia ajar satu perkataan', 'Kamu dapat satu perkataan baharu!', 'buku', 'bintang'), oops('ajuk', 'Ajuk cakapnya', 'Kawan terdiam. Dia malu.', 'ketawa', 'titik'), oops('kuat', 'Jerit lebih kuat', 'Kuat pun, masih tidak faham!', 'jerit', 'jerit')] },
    { id: 'nama', stop: 'bahasa', text: 'Nama kawan kamu susah disebut.', pic: 'nama', friend: 'kiki', choices: [
      good('tanya', 'Tanya cara menyebutnya', 'Dua kali cuba, dapat! Kawan gembira.', 'bual', 'peluk'), oops('hei', 'Panggil “Hei, kamu!”', 'Lima orang menoleh serentak!', 'jerit', 'kawan'), oops('tukar', 'Tukar namanya', '“Itu bukan nama saya,” kata kawan.', 'salin', 'hilang')] },
    { id: 'bekal', stop: 'budaya', text: 'Bekal kawan nampak lain daripada bekal kamu.', pic: 'makanan', friend: 'tam', choices: [
      good('resipi', 'Tanya tentang makanan itu', 'Itu resipi neneknya. Menariknya!', 'bual', 'nenek'), oops('eee', 'Kata “Eee!”', 'Senyuman kawan hilang.', 'mulut', 'titik'), oops('hidung', 'Tutup hidung', 'Kawan menutup bekalnya.', 'tangan', 'sorok')] },
    { id: 'tarian', stop: 'budaya', text: 'Ada tarian di dataran.', pic: 'reben', friend: 'kiki', choices: [
      good('tepuk', 'Tonton dan tepuk tangan', 'Penari melambai kepada kamu!', 'tepuk', 'bintang'), oops('tengah', 'Lari di tengah pentas', 'Alamak! Moli tersangkut reben.', 'jalan', 'tarik'), oops('gelak', 'Ketawakan bajunya', 'Muzik terhenti. Semua diam.', 'ketawa', 'titik')] },
    { id: 'ibadat', stop: 'agama', text: 'Kawan kamu sedang beribadat.', pic: 'tenang', friend: 'kiki', mood: 'tenang', choices: [
      good('tunggu', 'Tunggu dengan tenang', 'Selepas itu, kamu bermain bersama.', 'tenang', 'bola'), oops('panggil', 'Panggil kuat-kuat', 'Semua orang menoleh ke arah kamu.', 'jerit', 'mata'), oops('tarik', 'Tarik bajunya', 'Kawan terkejut.', 'tarik', 'tarik')] },
    { id: 'jemput', stop: 'agama', text: 'Hari ini perayaan kawan kamu.', pic: 'kuih', friend: 'tam', choices: [
      good('ucap', 'Ucap “Selamat menyambut perayaan!”', '“Terima kasih! Jemput masuk.”', 'peluk', 'kuih'), oops('bukan', 'Kata “Itu bukan perayaan saya”', 'Kawan terdiam di muka pintu.', 'bual', 'titik'), oops('pergi', 'Buat tidak tahu', 'Kawan menunggu di muka pintu.', 'jalan', 'pintu')] },
  ],
};

export const dayPlaces: Record<DayPlaceId, DayPlace> = { cermin, rumah, taman, dataran };

type Rand = () => number;
export function mixUp<T>(list: readonly T[], rand: Rand): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const mixRounds = (rounds: readonly Round[], rand: Rand): Round[] => mixUp(rounds, rand).map((r) => ({ ...r, options: mixUp(r.options, rand) }));
/** The same task, shuffled so that the answer is never in the same spot twice. */
export function dealTask(task: Task, rand: Rand): Task {
  if (task.kind === 'match') return { ...task, rounds: mixRounds(task.rounds, rand).slice(0, 3) };
  if (task.kind === 'gather') return { ...task, quiz: task.quiz && mixRounds(task.quiz, rand) };
  return task;
}
export type Outing = { situations: DaySituation[]; tasks: Task[]; mission: string };
/** One day in a place. Situations played last time are swapped for the other one at that stop. */
export function createOuting(place: DayPlace, rand: Rand = Math.random, last: readonly string[] = []): Outing {
  return {
    situations: place.stops.map((s) => {
      const pool = place.situations.filter((x) => x.stop === s.id), fresh = pool.filter((x) => !last.includes(x.id));
      const it = mixUp(fresh.length ? fresh : pool, rand)[0];
      return { ...it, choices: mixUp(it.choices, rand) };
    }),
    tasks: place.stops.map((s) => dealTask(s.task, rand)),
    mission: mixUp(place.missions, rand)[0],
  };
}
/** Steps to tap in order, never handed out already in order. */
export function mixSteps(steps: readonly Option[], rand: Rand = Math.random): Option[] {
  const out = mixUp(steps, rand);
  return out.every((s, n) => s.id === steps[n].id) ? [...out].reverse() : out;
}
/** What the canteen says about a basket: null means it is just right. */
export function checkBasket(task: Extract<Task, { kind: 'shop' }>, basket: readonly string[]): string | null {
  const got = task.goods.filter((g) => basket.includes(g.id));
  if (got.some((g) => g.use === 'lain')) return `${got.find((g) => g.use === 'lain')!.text} bukan untuk makan. Fikir sekali lagi.`;
  if (!got.some((g) => g.use === 'makan')) return 'Perut masih lapar. Apa yang boleh dimakan?';
  if (!got.some((g) => g.use === 'minum')) return 'Tekak masih kering. Apa yang boleh diminum?';
  return null;
}
