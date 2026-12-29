// Pendidikan Islam Tahun 2 (KSSR Semakan 2017): "Taman Rama-rama", a butterfly garden with seven flower beds.
// Learning-standard codes and short titles follow the DSKP below; all stories, wording and activities are our own.
//
// Rules for this file:
// - No text of the Qur'an, hadis, doa or zikir, and never a computer voice for any of them. Naming a doa is fine.
// - No rulings: nothing here says an act is wajib, sunnah or berdosa. The conditions of solat are listed plainly.
// - Left for a teacher: 1.x (recitation, memorising, tajwid), 2.x (attributes and names of Allah, angels), 3.1, 3.2.1,
//   3.2.3, 3.3, 3.4, 4.1, 4.2.2, 4.3, 5.1.2, 5.2.2, 5.3 and 5.4.
// - No prophet, companion or angel is ever drawn or speaks. Stories are about small garden animals or about "you".
// - No qualified religious teacher has checked it yet, and the pages say so.
import { giveRound, jarRound, stories, tale, THEN, WHY, type GiveRound, type JarRound, type Pair, type StoryRound, type Tale } from './act-rounds';
import { bi, type Bi } from './lang';
import { orderRound, sortRound, type LevelInfo, type OrderRound, type SortItem, type SortRound } from './play-rounds';
import { pick, sample, shuffle, type Rand } from './rand';
import { tamanPath, type GameId, type Level } from './tahun-2';

export const dskpIslam2 = { title: 'Dokumen Standard Kurikulum dan Pentaksiran Pendidikan Islam Tahun 2, KSSR (Semakan 2017)', publisher: 'Kementerian Pendidikan Malaysia' } as const;

export type BedId = 'piknik' | 'bangku' | 'titip' | 'sedia' | 'ulat' | 'sayap' | 'denai';
export type Bed = { id: BedId; slug: string; name: Bi; topic: string; text: Bi; route: string; game: GameId; icon: string };
const b = (id: BedId, slug: string, ms: string, en: string, topic: string, tms: string, ten: string, icon: string): Bed => ({ id, slug, name: bi(ms, en), topic, text: bi(tms, ten), route: `${tamanPath}/${slug}`, game: id, icon });
export const beds: readonly Bed[] = [
  b('piknik', 'piknik-taman', 'Piknik Taman', 'Garden Picnic', '5.1', 'Adab makan dan minum', 'Manners for eating and drinking', 'bakul'),
  b('bangku', 'bangku-kawan', 'Bangku Kawan', 'Friendship Bench', '5.2', 'Adab bersahabat', 'Being a good friend', 'bangku'),
  b('titip', 'kotak-amanah', 'Kotak Amanah', 'Trust Box', '4.2', 'Menjadi orang yang amanah', 'Being someone people can trust', 'kotakamanah'),
  b('sedia', 'pondok-sedia', 'Pondok Sedia', 'Ready Hut', '3.2', 'Bersedia untuk solat', 'Getting ready for solat', 'sejadah'),
  b('ulat', 'ulat-kata', 'Ulat Kata', 'Word Caterpillar', '6.1', 'Perkataan Jawi', 'Words in Jawi', 'ulatdaun'),
  b('sayap', 'sayap-frasa', 'Sayap Frasa', 'Phrase Wings', '6.2', 'Rangkai kata Jawi', 'Phrases in Jawi', 'rama'),
  b('denai', 'denai-ayat', 'Denai Ayat', 'Sentence Path', '6.3', 'Ayat dan teks Jawi', 'Sentences in Jawi', 'denai'),
];
export const islamStandards: Record<string, Bi> = {
  '3.2.2': bi('Syarat sah solat', 'The conditions for a valid solat'), '3.2.4': bi('Mengamalkan tuntutan syarat sah solat', 'Putting those conditions into practice'),
  '4.2.1': bi('Sifat amanah Nabi Muhammad SAW', 'The trustworthiness of Prophet Muhammad (peace be upon him)'), '4.2.3': bi('Mengamalkan sifat amanah', 'Being trustworthy every day'),
  '5.1.1': bi('Adab makan dan minum', 'Manners for eating and drinking'), '5.1.3': bi('Mengamalkan adab makan dan minum', 'Using those manners'), '5.1.4': bi('Kepentingan adab makan dan minum', 'Why those manners matter'),
  '5.2.1': bi('Maksud sahabat', 'What a friend is'), '5.2.3': bi('Mengamalkan adab bersahabat', 'Being a good friend'), '5.2.4': bi('Kepentingan adab bersahabat', 'Why it matters'),
  '6.1.1': bi('Membaca perkataan tiga suku kata', 'Reading words of three syllables'), '6.1.2': bi('Membina perkataan tiga suku kata', 'Building words of three syllables'),
  '6.2.1': bi('Membaca rangkai kata', 'Reading phrases'), '6.2.2': bi('Membina rangkai kata', 'Building phrases'),
  '6.3.1': bi('Membaca ayat dan teks pendek', 'Reading sentences and short texts'), '6.3.2': bi('Membina ayat', 'Building sentences'),
};

/** The animals of the garden. */
export type Bug = 'uli' | 'riri' | 'kiko' | 'bibi' | 'kumbi';
export const bugs: Record<Bug, string> = { uli: 'Uli', riri: 'Riri', kiko: 'Kiko', bibi: 'Bibi', kumbi: 'Kumbi' };

// ---- Round shapes that only the garden has ----
/** Food and drink to put in the right hand. */
export type HandRound = { kind: 'tangan'; code: string; ask: Bi; items: { id: string; icon: string; name: Bi }[]; fact: Bi };
/** Remember who left what, then give everything back. */
export type TrustRound = { kind: 'titip'; code: string; owners: { who: Bug; thing: string }[]; tray: string[]; fact: Bi };
/** Five petals: the conditions of solat among things that are not. */
export type PetalRound = { kind: 'kelopak'; code: string; cards: { id: string; name: Bi; good: boolean }[]; fact: Bi };
/** Turn the prayer mat until it faces the qibla sign. Directions are eighths of a turn, 0 at the top. */
export type QiblaRound = { kind: 'kiblat'; code: string; sign: number; start: number; fact: Bi };
/** Bits of Jawi to put in a row from right to left: syllables of a word or words of a sentence. */
export type RowRound = { kind: 'rangkai'; look: 'ulat' | 'denai'; code: string; rumi: string; en: string; /** The first `count` bits, in order, are the answer; the rest are extras. */ count: number; bits: Bit[]; tray: number[]; whole: string; icon?: string; fact: Bi };
export type Bit = { jawi: string; rumi: string };
/** Read Jawi and choose the picture or the words that match. */
export type ReadRound = { kind: 'jawi'; code: string; show: string[]; ask: Bi; options: { id: string; icon?: string; look?: Look; text?: Bi }[]; answer: string; clue: Bi; fact: Bi };
export type WingRound = { kind: 'sayap'; code: string; look: Look; rumi: string; en: string; right: string; left: string; tray: string[]; fact: Bi };

const lv = (level: Level, ms: string, en: string, codes: string[]): LevelInfo => ({ level, name: bi(ms, en), codes });
const words = (rows: [string, string, string][]): SortItem[] => rows.map(([bin, ms, en], i) => ({ id: `${bin}${i}`, name: bi(ms, en), bin }));
const steps = (...rows: [string, string][]) => rows.map(([ms, en], i) => ({ id: String(i), name: bi(ms, en) }));
const pair = (who: Bug | undefined, ms: string, en: string, id: string, icon: string | undefined, tms: string, ten: string): Pair => ({ target: { id, who, text: bi(ms, en) }, thing: { id, icon, name: bi(tms, ten) } });

// ---- Piknik Taman (5.1) ----
export type PiknikRound = OrderRound | HandRound | SortRound | StoryRound | JarRound;
export const piknikLevels = [lv(1, 'Sebelum makan', 'Before eating', ['5.1.1']), lv(2, 'Semasa makan', 'While eating', ['5.1.3']), lv(3, 'Kenapa beradab?', 'Why manners matter', ['5.1.4'])] as const;
const mealOrder = (rand: Rand): OrderRound => ({ ...orderRound('5.1.1', bi('Paip dekat pagar, tikar bawah pokok. Susun langkah Uli.', 'The tap is by the fence, the mat under a tree. Order Uli’s steps.'), steps(['Basuh tangan di paip', 'Wash hands at the tap'], ['Duduk di atas tikar', 'Sit down on the mat'], ['Baca doa makan', 'Say the doa before eating'], ['Makan dengan tangan kanan', 'Eat with the right hand']), bi('Tangan bersih, duduk, doa, kemudian makan. Uli sudah bersedia!', 'Clean hands, sit, doa, then eat. Uli is ready!'), rand), clue: bi('Bayangkan Uli berjalan dari paip ke tikar. Apa dahulu?', 'Picture Uli walking from the tap to the mat. What comes first?') });
const beforeMeal: Tale[] = [
  tale('uli', bi('Uli baru habis bermain tanah. Kuih sudah dihidang.', 'Uli has just been playing in the soil. The cakes are ready.'), bi('Basuh tangan dahulu', 'Wash hands first'), bi('Tangan Uli bersih. Sekarang boleh makan.', 'Uli’s hands are clean. Now it is time to eat.'), [bi('Lap tangan pada baju', 'Wipe hands on the shirt'), bi('Tangan masih kotor, baju pun kotor.', 'The hands are still dirty, and now the shirt is too.')], [bi('Terus ambil kuih', 'Grab a cake at once'), bi('Tanah terkena kuih. Tidak bersih.', 'Soil gets on the cake. That is not clean.')]),
  tale('kiko', bi('Kiko lapar dan sampai dahulu. Kawan lain belum duduk.', 'Kiko is hungry and arrives first. The others have not sat down yet.'), bi('Tunggu dan makan bersama', 'Wait and eat together'), bi('Semua duduk, kemudian makan bersama. Lebih seronok!', 'Everyone sits, then eats together. Much nicer!'), [bi('Habiskan semua dahulu', 'Finish it all first'), bi('Kawan sampai, tetapi pinggan sudah kosong.', 'The friends arrive to empty plates.')], [bi('Marah kerana mereka lambat', 'Be cross that they are slow'), bi('Kawan jadi sedih. Tunggu sekejap sahaja.', 'The friends feel sad. It is only a short wait.')]),
  tale('bibi', bi('Makanan sudah di depan mata. Bibi teringat sesuatu sebelum makan.', 'The food is right there. Bibi remembers something to do before eating.'), bi('Baca doa makan', 'Say the doa before eating'), bi('Bibi berdoa dahulu, kemudian makan dengan tenang.', 'Bibi says the doa first, then eats calmly.'), [bi('Bermain dengan sudu', 'Play with the spoon'), bi('Makanan jadi sejuk. Apa yang Bibi teringat?', 'The food goes cold. What did Bibi remember?')], [bi('Pilih yang paling besar', 'Pick the biggest one'), bi('Tunggu dahulu. Ada sesuatu yang dibaca sebelum makan.', 'Wait. There is something to say before eating.')]),
  tale('kumbi', bi('Datuk Siput datang ke piknik. Hanya tinggal satu tempat duduk.', 'Grandpa Snail comes to the picnic. There is one seat left.'), bi('Jemput Datuk Siput duduk', 'Invite Grandpa Snail to sit'), bi('Datuk Siput tersenyum. Yang tua didahulukan.', 'Grandpa Snail smiles. Older guests go first.'), [bi('Duduk cepat-cepat', 'Sit down quickly'), bi('Datuk Siput terpaksa berdiri.', 'Grandpa Snail has to stand.')], [bi('Letak beg di situ', 'Put a bag there'), bi('Beg duduk, Datuk Siput pula berdiri.', 'The bag gets a seat, and Grandpa Snail does not.')]),
];
const foods = [['kurma', 'kurma', 'date'], ['roti', 'roti', 'bread'], ['cawan', 'air', 'drink'], ['pisang', 'pisang', 'banana'], ['kuih', 'kuih', 'cake'], ['epal', 'epal', 'apple']].map(([icon, ms, en]) => ({ id: icon, icon, name: bi(ms, en) }));
const handRound = (rand: Rand): HandRound => ({ kind: 'tangan', code: '5.1.3', ask: bi('Ini tangan kamu. Letak makanan pada tangan untuk makan.', 'These are your hands. Put the food in the hand you eat with.'), items: sample(foods, 3, rand), fact: bi('Betul! Makan dan minum dengan tangan kanan.', 'Yes! Eat and drink with the right hand.') });
const mealSort = words([['ya', 'Makan sambil duduk', 'Sitting down to eat'], ['ya', 'Kunyah perlahan-lahan', 'Chewing slowly'], ['ya', 'Ambil makanan yang dekat', 'Taking the food nearest to you'], ['ya', 'Habiskan makanan sendiri', 'Finishing your food'], ['ya', 'Kongsi dengan kawan', 'Sharing with a friend'], ['tidak', 'Makan sambil berlari', 'Running while eating'], ['tidak', 'Bercakap dengan mulut penuh', 'Talking with a full mouth'], ['tidak', 'Berebut makanan', 'Fighting over food'], ['tidak', 'Ambil terlalu banyak', 'Taking far too much'], ['tidak', 'Mencela makanan', 'Saying the food is horrid']]);
const atMeal: Tale[] = [
  tale('uli', bi('Uli nampak kuih kegemarannya di hujung sana, depan Kiko.', 'Uli sees a favourite cake at the far end, in front of Kiko.'), bi('Ambil yang dekat, atau minta dengan sopan', 'Take what is near, or ask politely'), bi('Kiko menghulurkan kuih itu. Senang hati!', 'Kiko passes the cake over. Happy to help!'), [bi('Panjat meja dan capai', 'Climb over and grab'), bi('Air tumpah dan Kiko terkejut.', 'The drink spills and Kiko gets a fright.')], [bi('Tarik pinggan Kiko', 'Pull Kiko’s plate away'), bi('Kiko sedih. Minta dahulu.', 'Kiko is sad. Ask first.')]),
  tale('bibi', bi('Bibi tidak berapa suka sup itu. Ibu Lebah memasaknya sejak pagi.', 'Bibi does not much like the soup. Mother Bee has cooked since morning.'), bi('Rasa sedikit dan ucap terima kasih', 'Taste a little and say thank you'), bi('Ibu Lebah gembira usahanya dihargai.', 'Mother Bee is glad the work was noticed.'), [bi('Kata “Tak sedap!”', 'Say “Yuck!”'), bi('Ibu Lebah berkecil hati.', 'Mother Bee’s feelings are hurt.')], [bi('Buang sup itu', 'Throw the soup away'), bi('Makanan terbuang begitu sahaja.', 'Good food is wasted.')]),
  tale('kiko', bi('Kiko mahu cepat bermain, tetapi belum habis makan.', 'Kiko wants to go and play but has not finished eating.'), bi('Duduk dan habiskan dahulu', 'Sit and finish first'), bi('Kiko kenyang. Sekarang masa bermain!', 'Kiko is full. Now it is playtime!'), [bi('Berlari sambil mengunyah', 'Run while chewing'), bi('Bahaya! Kiko boleh tercekik.', 'Dangerous! Kiko could choke.')], [bi('Sorok makanan bawah tikar', 'Hide the food under the mat'), bi('Semut datang dan makanan terbuang.', 'Ants come, and the food is wasted.')]),
  tale('kumbi', bi('Ada banyak buah di dalam dulang. Kumbi rasa sangat lapar.', 'There is a lot of fruit on the tray. Kumbi feels very hungry.'), bi('Ambil sedikit, tambah jika perlu', 'Take a little, and more if needed'), bi('Cukup untuk Kumbi, dan cukup untuk semua.', 'Enough for Kumbi, and enough for everyone.'), [bi('Ambil semuanya', 'Take it all'), bi('Kumbi tidak larat habiskan, kawan pula tiada buah.', 'Kumbi cannot finish it, and the friends get none.')], [bi('Gigit setiap satu', 'Bite every one'), bi('Orang lain tidak boleh makan buah itu lagi.', 'Nobody else can eat that fruit now.')]),
];
const mealWhy: Tale[] = [
  tale('uli', bi('Uli bertanya, “Kenapa ambil sedikit dahulu?”', 'Uli asks, “Why take just a little first?”'), bi('Supaya tiada yang membazir', 'So that nothing is wasted'), bi('Ya. Makanan ialah nikmat yang kita hargai.', 'Yes. Food is a blessing, and we value it.'), [bi('Supaya kawan tidak nampak', 'So that friends do not see'), bi('Bukan. Tiada apa yang perlu disorok.', 'No. There is nothing to hide.')], [bi('Supaya cepat habis', 'So that it is over quickly'), bi('Kita tidak perlu tergesa-gesa.', 'There is no need to rush.')], WHY),
  tale('kiko', bi('Kiko bertanya, “Kenapa makan sambil duduk?”', 'Kiko asks, “Why sit down to eat?”'), bi('Lebih sopan, tenang dan selamat', 'It is polite, calm and safer'), bi('Betul. Duduk membuat kita makan dengan tenang.', 'Right. Sitting helps us eat calmly.'), [bi('Supaya kaki tidak kotor', 'To keep our feet clean'), bi('Bukan itu sebabnya. Fikir tentang adab.', 'That is not why. Think about manners.')], [bi('Supaya boleh tidur', 'So that we can sleep'), bi('Belum masa tidur! Fikir semula.', 'It is not bedtime! Think again.')], WHY),
  tale('bibi', bi('Bibi mengunyah kuat dan bercakap dengan mulut penuh.', 'Bibi chews loudly and talks with a full mouth.'), bi('Kawan di sebelah tidak selesa', 'The friend beside Bibi feels uncomfortable'), bi('Ya. Beradab bermakna kita menjaga perasaan orang lain.', 'Yes. Good manners means thinking of others.'), [bi('Makanan jadi lebih sedap', 'The food tastes better'), bi('Rasa makanan sama sahaja.', 'The food tastes just the same.')], [bi('Semua orang bertepuk tangan', 'Everybody claps'), bi('Tiada siapa suka melihatnya.', 'Nobody enjoys seeing that.')], THEN),
  tale('kumbi', bi('Kumbi tidak basuh tangan sebelum makan.', 'Kumbi does not wash before eating.'), bi('Kuman masuk bersama makanan', 'Germs go in with the food'), bi('Betul. Tangan bersih menjaga badan kita.', 'Right. Clean hands look after our bodies.'), [bi('Makanan jadi panas', 'The food gets hot'), bi('Bukan. Fikir tentang apa yang ada pada tangan.', 'No. Think about what is on the hands.')], [bi('Pinggan jadi besar', 'The plate gets bigger'), bi('Pinggan tidak berubah! Cuba lagi.', 'The plate stays the same! Try again.')], THEN),
];
const goodMeal = [bi('Makanan tidak membazir', 'No food is wasted'), bi('Kawan rasa selesa', 'Friends feel at ease'), bi('Badan terjaga', 'We stay healthy'), bi('Semua dapat bahagian', 'Everyone gets a share'), bi('Tukang masak dihargai', 'The cook feels valued')];
const badMeal = [bi('Boleh berlagak', 'We can show off'), bi('Boleh ambil semua', 'We can take it all'), bi('Tidak perlu berkongsi', 'We need not share')];
const mealJar = (rand: Rand) => jarRound('5.1.4', bi('Apa yang adab makan bawa? Isi balang dengan kebaikannya.', 'What do good table manners bring? Fill the jar with the good things.'), goodMeal, badMeal, bi('Itu bukan kebaikan adab makan. Cari yang lain.', 'That is not something good manners bring. Try another.'), bi('Balang penuh! Adab makan baik untuk kita dan orang lain.', 'A full jar! Good table manners are good for everyone.'), rand);
export function piknikVisit(level: Level, rand: Rand): PiknikRound[] {
  if (level === 1) return [mealOrder(rand), ...stories('5.1.1', beforeMeal, 3, rand)];
  if (level === 2) return [handRound(rand), ...stories('5.1.3', atMeal, 2, rand), sortRound('5.1.3', bi('Beradab atau tidak? Asingkan.', 'Good manners or not? Sort them.'), [{ id: 'ya', name: bi('Beradab', 'Good manners'), why: bi('Itu sopan dan baik untuk semua. Ia beradab.', 'That is polite and good for everyone. It is good manners.') }, { id: 'tidak', name: bi('Tidak beradab', 'Not good manners'), why: bi('Itu mengganggu atau membazir. Ia tidak beradab.', 'That bothers others or wastes food. It is not good manners.') }], mealSort, 3, bi('Hebat! Kamu tahu adab di meja makan.', 'Great! You know your table manners.'), rand)];
  return [...stories('5.1.4', mealWhy, 3, rand), mealJar(rand)];
}

// ---- Bangku Kawan (5.2) ----
export type BangkuRound = StoryRound | JarRound | GiveRound | SortRound;
export const bangkuLevels = [lv(1, 'Siapa sahabat?', 'What is a friend?', ['5.2.1']), lv(2, 'Jadi kawan yang baik', 'Being a good friend', ['5.2.3']), lv(3, 'Kenapa penting?', 'Why it matters', ['5.2.4'])] as const;
const friendJar = (rand: Rand) => jarRound('5.2.1', bi('Apa yang ada pada sahabat yang baik? Isi balang ini.', 'What makes a good friend? Fill the jar.'), [bi('Suka menolong', 'Likes to help'), bi('Bercakap jujur', 'Tells the truth'), bi('Menegur dengan lembut', 'Corrects you kindly'), bi('Menyimpan rahsia', 'Keeps a secret'), bi('Memaafkan', 'Forgives')], [bi('Suka mengejek', 'Likes to tease'), bi('Berkawan bila perlu sahaja', 'Friendly only when it suits'), bi('Mengajak berbuat jahat', 'Leads you into trouble')], bi('Itu membuat kawan sedih atau susah. Cari yang lain.', 'That makes a friend sad or sorry. Try another.'), bi('Inilah sahabat yang baik. Kamu pun boleh jadi begini!', 'This is a good friend. You can be one too!'), rand);
const friendIs: Tale[] = [
  tale('riri', bi('Riri bertanya, “Apa maksud sahabat?”', 'Riri asks, “What is a friend?”'), bi('Kawan yang rapat dan saling menyayangi', 'Someone close, and you care for each other'), bi('Betul. Sahabat ada semasa senang dan susah.', 'Yes. A friend is there in good times and bad.'), [bi('Orang yang selalu memberi hadiah', 'Someone who always gives you presents'), bi('Hadiah boleh habis. Kasih sayang lebih penting.', 'Presents run out. Caring matters more.')], [bi('Orang yang mesti menurut kata kita', 'Someone who must do as we say'), bi('Sahabat bukan untuk disuruh-suruh.', 'Friends are not there to be ordered about.')], bi('Apa maksud sahabat?', 'What is a friend?')),
  tale('kiko', bi('Kiko jatuh. Bibi berhenti bermain dan datang menolong.', 'Kiko falls. Bibi stops playing and comes to help.'), bi('Bibi sahabat yang baik', 'Bibi is a good friend'), bi('Ya. Bibi menolong ketika Kiko susah.', 'Yes. Bibi helped when Kiko was in trouble.'), [bi('Bibi suka menyibuk', 'Bibi is being nosy'), bi('Bibi datang untuk menolong, bukan mengganggu.', 'Bibi came to help, not to bother.')], [bi('Bibi mahu upah', 'Bibi wants a reward'), bi('Bibi tidak minta apa-apa.', 'Bibi did not ask for anything.')], bi('Apa kata kamu tentang Bibi?', 'What do you think of Bibi?')),
  tale('uli', bi('Kawan mengajak Uli memetik bunga jiran tanpa izin.', 'A friend asks Uli to pick the neighbour’s flowers without asking.'), bi('Tolak dan ajak buat perkara baik', 'Say no, and suggest something good'), bi('Uli menjaga dirinya dan juga kawannya.', 'Uli looks after both of them.'), [bi('Ikut sahaja', 'Go along with it'), bi('Jiran sedih melihat bunganya hilang.', 'The neighbour is sad to lose the flowers.')], [bi('Petik lebih banyak', 'Pick even more'), bi('Itu menambah masalah.', 'That makes things worse.')]),
];
const kindSort = words([['ya', 'Beri salam', 'Greeting with salam'], ['ya', 'Ajak bermain bersama', 'Inviting someone to play'], ['ya', 'Mendengar cerita kawan', 'Listening to a friend'], ['ya', 'Pinjamkan pensel', 'Lending a pencil'], ['ya', 'Minta maaf', 'Saying sorry'], ['tidak', 'Mengejek nama kawan', 'Making fun of a name'], ['tidak', 'Tidak menepati janji', 'Breaking a promise'], ['tidak', 'Membuka rahsia kawan', 'Telling a friend’s secret'], ['tidak', 'Memulaukan kawan', 'Leaving someone out'], ['tidak', 'Mengambil tanpa izin', 'Taking without asking']]);
const needPairs: Pair[] = [pair('kiko', 'Kiko sakit di rumah.', 'Kiko is ill at home.', 'ziarah', 'bunga', 'Ziarah', 'A visit'), pair('uli', 'Uli lupa membawa bekal.', 'Uli forgot to bring lunch.', 'kongsi', 'roti', 'Kongsi roti', 'Shared bread'), pair('bibi', 'Bibi basah kena hujan.', 'Bibi is wet from the rain.', 'tuala', 'tuala', 'Tuala', 'A towel'), pair('kumbi', 'Kumbi kehilangan pensel.', 'Kumbi lost a pencil.', 'pensel', 'pensil', 'Pinjam pensel', 'A pencil to borrow'), pair('riri', 'Riri sedih dan mahu bercerita.', 'Riri is sad and wants to talk.', 'dengar', 'ear', 'Dengar', 'Someone to listen')];
const needRound = (rand: Rand): GiveRound => giveRound('5.2.3', bi('Apa yang setiap kawan perlukan? Beri kepada mereka.', 'What does each friend need? Give it to them.'), needPairs, 3, 1, bi('Itu bukan yang dia perlukan. Baca semula ceritanya.', 'That is not what this friend needs. Read it again.'), bi('Kamu faham keperluan kawan. Semua gembira!', 'You saw what each friend needed. Everyone is happy!'), rand);
const friendDo: Tale[] = [
  tale('kumbi', bi('Kumbi baru berpindah ke taman ini dan duduk seorang diri.', 'Kumbi has just moved to the garden and sits alone.'), bi('Beri salam dan ajak bermain', 'Say salam and invite Kumbi to play'), bi('Kumbi tersenyum. Sekarang ada kawan baharu!', 'Kumbi smiles. A new friend!'), [bi('Pandang dari jauh', 'Stare from far away'), bi('Kumbi masih sunyi.', 'Kumbi is still lonely.')], [bi('Bisik-bisik tentang Kumbi', 'Whisper about Kumbi'), bi('Kumbi nampak dan berasa sedih.', 'Kumbi notices and feels sad.')]),
  tale('bibi', bi('Kamu terlanggar menara pasir Bibi. Menara itu runtuh.', 'You bump into Bibi’s sand tower. It falls down.'), bi('Minta maaf dan bina semula bersama', 'Say sorry and rebuild it together'), bi('Bibi memaafkan kamu. Menara baharu lebih tinggi!', 'Bibi forgives you. The new tower is taller!'), [bi('Lari dari situ', 'Run away'), bi('Bibi menangis seorang diri.', 'Bibi cries alone.')], [bi('Kata angin yang buat', 'Say the wind did it'), bi('Itu tidak benar. Kawan perlukan kejujuran.', 'That is not true. Friends need honesty.')]),
  tale('kiko', bi('Kiko tersalah menyebut satu perkataan di depan kelas.', 'Kiko says a word wrongly in front of the class.'), bi('Bantu dengan suara lembut', 'Help in a gentle voice'), bi('Kiko belajar tanpa rasa malu.', 'Kiko learns without feeling ashamed.'), [bi('Ketawa kuat-kuat', 'Laugh out loud'), bi('Kiko malu untuk mencuba lagi.', 'Kiko is afraid to try again.')], [bi('Cerita kepada semua orang', 'Tell everybody'), bi('Kiko sedih kerana aibnya dibuka.', 'Kiko is hurt that everyone knows.')]),
  tale('riri', bi('Kamu berjanji mahu menyiram bunga bersama Riri petang ini.', 'You promised to water the flowers with Riri this afternoon.'), bi('Datang seperti yang dijanjikan', 'Come as you promised'), bi('Riri menunggu, dan kamu datang. Janji ditepati!', 'Riri waited, and you came. Promise kept!'), [bi('Terus bermain di rumah', 'Keep playing at home'), bi('Riri menunggu lama. Bunga pun layu.', 'Riri waits and waits. The flowers wilt.')], [bi('Kata kamu terlupa', 'Say that you forgot'), bi('Itu tidak benar. Tepati janji kamu.', 'That is not true. Keep your promise.')]),
];
const friendWhy: Tale[] = [
  tale('uli', bi('Uli selalu menolong kawan. Hari ini Uli pula yang susah.', 'Uli always helps friends. Today Uli is the one in trouble.'), bi('Kawan datang menolong Uli', 'The friends come to help'), bi('Ya. Kebaikan membuat kita saling menjaga.', 'Yes. Kindness makes us look after each other.'), [bi('Semua kawan lari', 'All the friends run off'), bi('Uli selalu baik. Kawan tidak lupa.', 'Uli has always been kind. Friends remember.')], [bi('Uli mesti membayar mereka', 'Uli must pay them'), bi('Kawan menolong tanpa minta bayaran.', 'Friends help without asking for pay.')], THEN),
  tale('kiko', bi('Riri membuka rahsia Kiko kepada semua orang.', 'Riri tells Kiko’s secret to everyone.'), bi('Kiko susah mahu percaya lagi', 'Kiko finds it hard to trust again'), bi('Betul. Kepercayaan perlu dijaga.', 'Right. Trust must be looked after.'), [bi('Kiko makin suka berkongsi', 'Kiko shares even more'), bi('Kiko malu dan takut berkongsi lagi.', 'Kiko is ashamed and afraid to share.')], [bi('Tiada apa-apa berlaku', 'Nothing happens'), bi('Hati Kiko terluka walaupun tidak nampak.', 'Kiko is hurt, even if you cannot see it.')], THEN),
  tale('bibi', bi('Bibi dan Kumbi bergaduh. Kemudian mereka saling memaafkan.', 'Bibi and Kumbi quarrel. Then they forgive each other.'), bi('Mereka berkawan semula', 'They are friends again'), bi('Ya. Memaafkan membuat hati lapang.', 'Yes. Forgiving makes the heart light.'), [bi('Mereka bergaduh lebih teruk', 'They fight even more'), bi('Maaf memadamkan marah.', 'Forgiving puts anger out.')], [bi('Mereka mesti berpindah', 'They have to move away'), bi('Tidak perlu. Maaf sudah cukup.', 'No need. Forgiving is enough.')], THEN),
  tale('kumbi', bi('Kumbi bertanya, “Kenapa kita tidak boleh memulaukan kawan?”', 'Kumbi asks, “Why should we not leave a friend out?”'), bi('Dia akan sunyi dan sedih', 'They will be lonely and sad'), bi('Betul. Semua orang mahu rasa diterima.', 'Right. Everyone wants to belong.'), [bi('Permainan jadi terlalu cepat', 'The game gets too fast'), bi('Bukan itu. Fikir tentang perasaannya.', 'Not that. Think how they would feel.')], [bi('Kita akan dapat hadiah', 'We will get a prize'), bi('Kita berbuat baik bukan kerana hadiah.', 'We are not kind for a prize.')], WHY),
];
export function bangkuVisit(level: Level, rand: Rand): BangkuRound[] {
  if (level === 1) return [...stories('5.2.1', friendIs, 3, rand), friendJar(rand)];
  if (level === 2) return [needRound(rand), ...stories('5.2.3', friendDo, 2, rand), sortRound('5.2.3', bi('Kawan yang baik buat atau tidak buat?', 'Would a good friend do this, or not?'), [{ id: 'ya', name: bi('Buat', 'Would do'), why: bi('Itu menyenangkan hati kawan. Kawan yang baik buat begitu.', 'That makes a friend glad. A good friend would do it.') }, { id: 'tidak', name: bi('Tidak buat', 'Would not do'), why: bi('Itu menyakitkan hati kawan. Kawan yang baik tidak buat.', 'That hurts a friend. A good friend would not do it.') }], kindSort, 3, bi('Bagus! Bangku ini sentiasa ada tempat untuk kawan.', 'Well done! This bench always has room for friends.'), rand)];
  return stories('5.2.4', friendWhy, 4, rand);
}

// ---- Kotak Amanah (4.2). One plain fact about the title al-Amin; everything else is everyday life. ----
export type TitipRound = StoryRound | SortRound | TrustRound;
export const titipLevels = [lv(1, 'Apa itu amanah?', 'What is amanah?', ['4.2.1']), lv(2, 'Simpan dan pulangkan', 'Keep it, give it back', ['4.2.3']), lv(3, 'Lebih banyak amanah', 'More to look after', ['4.2.3'])] as const;
const amin: Tale = tale('riri', bi('Nabi Muhammad SAW digelar al-Amin oleh masyarakat Makkah.', 'The people of Makkah called Prophet Muhammad (peace be upon him) al-Amin.'), bi('Yang dipercayai', 'The trustworthy one'), bi('Betul. Al-Amin bermaksud yang dipercayai.', 'Yes. Al-Amin means the trustworthy one.'), [bi('Yang paling kaya', 'The richest one'), bi('Bukan. Gelaran itu tentang sifat amanah.', 'No. The name is about being trustworthy.')], [bi('Yang paling tinggi', 'The tallest one'), bi('Bukan. Gelaran itu tentang sifat amanah.', 'No. The name is about being trustworthy.')], bi('Apakah maksud al-Amin?', 'What does al-Amin mean?'));
const amanahIs: Tale[] = [
  tale('kiko', bi('Kiko bertanya, “Apa maksud amanah?”', 'Kiko asks, “What does amanah mean?”'), bi('Boleh dipercayai dan menjaga tanggungjawab', 'Being trusted, and doing what you are trusted with'), bi('Betul. Orang yang amanah menjaga kepercayaan orang lain.', 'Yes. A trustworthy person looks after people’s trust.'), [bi('Pandai menyanyi', 'Being good at singing'), bi('Itu kebolehan. Amanah ialah tentang kepercayaan.', 'That is a skill. Amanah is about trust.')], [bi('Suka mengumpul barang', 'Liking to collect things'), bi('Bukan. Fikir tentang kepercayaan.', 'No. Think about trust.')], bi('Apa maksud amanah?', 'What does amanah mean?')),
  tale('bibi', bi('Bibi diminta menjaga bekas madu. Tiada siapa melihat.', 'Bibi is asked to look after a honey pot. Nobody is watching.'), bi('Jaga dan jangan usik', 'Look after it and leave it alone'), bi('Bibi amanah walaupun tiada siapa melihat.', 'Bibi is trustworthy even when nobody is watching.'), [bi('Rasa sedikit', 'Taste a little'), bi('Itu bukan milik Bibi. Minta izin dahulu.', 'It is not Bibi’s. Ask first.')], [bi('Tinggalkan di tepi jalan', 'Leave it by the road'), bi('Semut masuk ke dalam madu.', 'Ants get into the honey.')]),
];
const trustSort = words([['ya', 'Memulangkan barang yang dipinjam', 'Giving back what you borrowed'], ['ya', 'Menyampaikan pesanan dengan betul', 'Passing on a message correctly'], ['ya', 'Memulangkan baki wang', 'Handing back the change'], ['ya', 'Menyiapkan tugas', 'Finishing your job'], ['tidak', 'Menyimpan barang orang yang hilang', 'Keeping something you found'], ['tidak', 'Mengubah pesanan', 'Changing a message'], ['tidak', 'Merosakkan barang pinjaman', 'Spoiling what you borrowed'], ['tidak', 'Meninggalkan tugas', 'Walking away from a job']]);
const things = ['belon', 'buku', 'payung', 'epal', 'loceng', 'topi', 'kasut', 'bola'];
export const trustThings: Record<string, Bi> = { belon: bi('belon', 'balloon'), buku: bi('buku', 'book'), payung: bi('payung', 'umbrella'), epal: bi('epal', 'apple'), loceng: bi('loceng', 'bell'), topi: bi('topi', 'hat'), kasut: bi('kasut', 'shoes'), bola: bi('bola', 'ball') };
export function trustRound(code: string, count: number, rand: Rand): TrustRound {
  const who = sample(Object.keys(bugs) as Bug[], count, rand), what = sample(things, count, rand);
  let tray = shuffle(what, rand); if (tray.every((x, i) => x === what[i])) tray = [...tray].reverse();
  return { kind: 'titip', code, owners: who.map((w, i) => ({ who: w, thing: what[i] })), tray, fact: bi('Semua barang pulang kepada pemiliknya. Kamu amanah!', 'Everything went back to its owner. You can be trusted!') };
}
const trustDo: Tale[] = [
  tale('kumbi', bi('Kumbi jumpa duit syiling di atas denai taman.', 'Kumbi finds a coin on the garden path.'), bi('Beri kepada orang dewasa untuk cari pemiliknya', 'Give it to a grown-up to find the owner'), bi('Pemiliknya dijumpai. Lega hatinya!', 'The owner is found, and so relieved!'), [bi('Simpan sendiri', 'Keep it'), bi('Ada orang yang sedang mencarinya.', 'Someone is looking for it.')], [bi('Baling ke dalam kolam', 'Throw it in the pond'), bi('Sekarang pemiliknya tidak boleh mengambilnya.', 'Now the owner can never get it back.')]),
  tale('uli', bi('Cikgu Siput meminta Uli menyampaikan pesan: “Esok bawa topi.”', 'Teacher Snail asks Uli to pass on: “Bring a hat tomorrow.”'), bi('Sampaikan pesan itu dengan tepat', 'Pass on the message exactly'), bi('Esoknya, semua bertopi. Pesan sampai dengan selamat.', 'Next day, everyone has a hat. The message arrived safely.'), [bi('Kata “Esok cuti!”', 'Say “No school tomorrow!”'), bi('Kawan tidak datang ke sekolah!', 'The friends do not come to school!')], [bi('Diamkan sahaja', 'Say nothing'), bi('Semua kepanasan tanpa topi.', 'Everyone is hot without a hat.')]),
  tale('bibi', bi('Bibi terkoyakkan sedikit buku yang dipinjam daripada Riri.', 'Bibi tears a book borrowed from Riri, just a little.'), bi('Beritahu Riri dan baiki', 'Tell Riri and mend it'), bi('Riri memaafkan. Bibi jujur dan amanah.', 'Riri forgives. Bibi is honest and trustworthy.'), [bi('Pulangkan senyap-senyap', 'Slip it back quietly'), bi('Riri terkejut melihat bukunya koyak.', 'Riri is shocked to find the tear.')], [bi('Sorok buku itu', 'Hide the book'), bi('Riri mencari bukunya di merata tempat.', 'Riri looks for the book everywhere.')]),
  tale('kiko', bi('Ibu Siput memberi Kiko RM5 untuk membeli roti. Bakinya RM2.', 'Mother Snail gives Kiko RM5 for bread. The change is RM2.'), bi('Pulangkan RM2 kepada ibu', 'Give the RM2 back'), bi('Ibu percaya kepada Kiko. Lain kali boleh pergi lagi.', 'Mother trusts Kiko to go again next time.'), [bi('Beli gula-gula senyap-senyap', 'Quietly buy sweets'), bi('Itu wang ibu. Minta izin dahulu.', 'That is Mother’s money. Ask first.')], [bi('Kata tiada baki', 'Say there was no change'), bi('Itu tidak benar. Ibu akan sedih.', 'That is not true. Mother would be sad.')]),
];
export function titipVisit(level: Level, rand: Rand): TitipRound[] {
  if (level === 1) return [...shuffle([amin, ...amanahIs], rand).flatMap((t) => stories('4.2.1', [t], 1, rand)), sortRound('4.2.1', bi('Amanah atau tidak? Asingkan.', 'Trustworthy or not? Sort them.'), [{ id: 'ya', name: bi('Amanah', 'Trustworthy'), why: bi('Itu menjaga kepercayaan orang. Ia amanah.', 'That looks after people’s trust. It is trustworthy.') }, { id: 'tidak', name: bi('Tidak amanah', 'Not trustworthy'), why: bi('Itu merosakkan kepercayaan. Ia tidak amanah.', 'That breaks trust. It is not trustworthy.') }], trustSort, 3, bi('Sekarang kamu kenal sifat amanah.', 'Now you know what amanah looks like.'), rand)];
  if (level === 2) return [trustRound('4.2.3', 3, rand), ...stories('4.2.3', trustDo, 2, rand), trustRound('4.2.3', 3, rand)];
  return [trustRound('4.2.3', 4, rand), ...stories('4.2.3', trustDo, 2, rand), trustRound('4.2.3', 5, rand)];
}

// ---- Pondok Sedia (3.2). The five conditions as a plain list; details belong to the teacher. ----
export type SediaRound = PetalRound | GiveRound | StoryRound | QiblaRound;
export const sediaLevels = [lv(1, 'Lima syarat sah', 'Five conditions', ['3.2.2']), lv(2, 'Jom bersedia', 'Let’s get ready', ['3.2.4']), lv(3, 'Apa yang belum sedia?', 'What is not ready yet?', ['3.2.4'])] as const;
export const conditions: readonly Bi[] = [bi('Suci daripada hadas', 'Being free from hadas'), bi('Badan, pakaian dan tempat bersih daripada najis', 'Body, clothes and place free from najis'), bi('Menutup aurat', 'Covering the aurat'), bi('Masuk waktu solat', 'The prayer time has begun'), bi('Menghadap kiblat', 'Facing the qibla')];
const notConditions = [bi('Memakai baju baharu', 'Wearing new clothes'), bi('Bilik yang besar', 'A big room'), bi('Sejadah berwarna hijau', 'A green prayer mat'), bi('Perut kenyang', 'A full tummy')];
const petals = (rand: Rand): PetalRound => ({ kind: 'kelopak', code: '3.2.2', cards: shuffle([...conditions.map((name, i) => ({ id: `y${i}`, name, good: true })), ...sample(notConditions, 2, rand).map((name, i) => ({ id: `n${i}`, name, good: false }))], rand), fact: bi('Lima kelopak, lima syarat sah solat. Bunga sudah kembang!', 'Five petals, five conditions. The flower is open!') });
const readyPairs: Pair[] = [pair(undefined, 'Suci daripada hadas', 'Being free from hadas', 'wuduk', 'paip', 'Ambil wuduk', 'Take wuduk'), pair(undefined, 'Pakaian bersih daripada najis', 'Clothes free from najis', 'baju', 'baju', 'Tukar pakaian', 'Change clothes'), pair(undefined, 'Masuk waktu solat', 'The prayer time has begun', 'waktu', 'jam', 'Semak waktu', 'Check the time'), pair(undefined, 'Menghadap kiblat', 'Facing the qibla', 'kiblat', 'kompas', 'Cari arah kiblat', 'Find the qibla')];
const readyGive = (code: string, rand: Rand) => giveRound(code, bi('Apa yang perlu dibuat untuk setiap syarat?', 'What do we do for each condition?'), readyPairs, 3, 1, bi('Itu untuk syarat yang lain. Baca syarat ini semula.', 'That one is for another condition. Read this one again.'), bi('Setiap syarat ada persediaannya. Bagus!', 'Each condition has something to prepare. Good!'), rand);
const ready: Tale[] = [
  tale('riri', bi('Kamu mahu solat Zuhur, tetapi waktunya belum masuk.', 'You want to pray Zuhur, but its time has not begun.'), bi('Tunggu sehingga masuk waktu', 'Wait until the time begins'), bi('Masuk waktu ialah satu daripada syarat sah solat.', 'The time having begun is one of the conditions.'), [bi('Solat sekarang juga', 'Pray right now'), bi('Waktunya belum masuk. Semak waktu solat.', 'It is not time yet. Check the prayer times.')], [bi('Tidak jadi solat', 'Skip it altogether'), bi('Tunggu sekejap sahaja. Waktunya akan tiba.', 'It is only a short wait. The time will come.')]),
  tale('riri', bi('Kamu sudah bersedia. Kemudian kamu nampak najis cicak pada baju.', 'You are ready. Then you see gecko droppings on your shirt.'), bi('Tukar kepada pakaian yang bersih', 'Change into clean clothes'), bi('Pakaian perlu bersih daripada najis. Sekarang sudah sedia.', 'Clothes must be free from najis. Now you are ready.'), [bi('Biarkan sahaja', 'Leave it'), bi('Pakaian perlu bersih daripada najis dahulu.', 'The clothes need to be free from najis first.')], [bi('Lipat supaya tidak nampak', 'Fold it out of sight'), bi('Najis itu masih ada, walaupun tidak nampak.', 'It is still there, even if hidden.')]),
  tale('riri', bi('Kamu baru keluar dari tandas. Orang lain sudah bersedia untuk solat.', 'You have just been to the toilet. The others are ready to pray.'), bi('Ambil wuduk dahulu', 'Take wuduk first'), bi('Suci daripada hadas ialah satu daripada syarat sah solat.', 'Being free from hadas is one of the conditions.'), [bi('Terus berdiri bersama mereka', 'Join them straight away'), bi('Tunggu! Kamu perlu berwuduk dahulu.', 'Wait! You need wuduk first.')], [bi('Pakai minyak wangi', 'Put on perfume'), bi('Wangi itu baik, tetapi ia bukan wuduk.', 'Smelling nice is good, but it is not wuduk.')]),
  tale('riri', bi('Kamu di rumah nenek dan tidak tahu arah kiblat.', 'You are at Grandma’s and do not know the qibla direction.'), bi('Tanya orang dewasa atau guna kompas', 'Ask a grown-up or use a compass'), bi('Sekarang kamu tahu arah kiblat di situ.', 'Now you know the qibla there.'), [bi('Teka sahaja', 'Just guess'), bi('Lebih baik bertanya supaya pasti.', 'Better to ask and be sure.')], [bi('Menghadap televisyen', 'Face the television'), bi('Televisyen tidak menunjukkan arah kiblat.', 'The television does not show the qibla.')]),
  tale('riri', bi('Kamu masih memakai baju mandi yang pendek. Waktu solat sudah masuk.', 'You are still in short swimwear. The prayer time has begun.'), bi('Pakai pakaian yang menutup aurat', 'Put on clothes that cover the aurat'), bi('Menutup aurat ialah satu daripada syarat sah solat.', 'Covering the aurat is one of the conditions.'), [bi('Solat begitu sahaja', 'Pray just like that'), bi('Aurat perlu ditutup dahulu.', 'The aurat must be covered first.')], [bi('Tutup lampu', 'Turn off the light'), bi('Gelap tidak menggantikan pakaian.', 'The dark does not replace clothes.')]),
];
const qibla = (rand: Rand, fine: boolean): QiblaRound => {
  const sign = pick(fine ? [1, 3, 5, 7] : [2, 4, 6], rand), start = pick([0, 2, 4, 6].filter((x) => x !== sign), rand);
  return { kind: 'kiblat', code: '3.2.4', sign, start, fact: bi('Sejadah sudah menghadap kiblat.', 'The prayer mat now faces the qibla.') };
};
export function sediaVisit(level: Level, rand: Rand): SediaRound[] {
  if (level === 1) return [petals(rand), readyGive('3.2.2', rand), petals(rand)];
  if (level === 2) return [qibla(rand, false), ...stories('3.2.4', ready, 2, rand), readyGive('3.2.4', rand)];
  return [qibla(rand, true), ...stories('3.2.4', ready, 3, rand), qibla(rand, true)];
}

// ---- Jawi. Every spelling below was looked up in the Malay entries of Wiktionary; a Jawi teacher should still read it.
// Left out on purpose: "di" and "ke" (written joined to the next word) and words spelled with hamzah.
export type Word = { rumi: string; en: string; icon: string; bits: readonly Bit[] };
const word = (rumi: string, en: string, icon: string, ...bits: [string, string][]): Word => ({ rumi, en, icon, bits: bits.map(([r, jawi]) => ({ rumi: r, jawi })) });
export const jawiWords: readonly Word[] = [
  word('telinga', 'ear', 'ear', ['te', 'ت'], ['li', 'لي'], ['nga', 'ڠا']), word('kereta', 'car', 'kereta', ['ke', 'ک'], ['re', 'ري'], ['ta', 'تا']), word('sekolah', 'school', 'sekolah', ['se', 'س'], ['ko', 'کو'], ['lah', 'له']),
  word('selipar', 'slippers', 'selipar', ['se', 'س'], ['li', 'لي'], ['par', 'ڤر']), word('pelangi', 'rainbow', 'pelangi', ['pe', 'ڤ'], ['la', 'لا'], ['ngi', 'ڠي']), word('basikal', 'bicycle', 'bike', ['ba', 'با'], ['si', 'سي'], ['kal', 'کل']),
  word('belalang', 'grasshopper', 'belalang', ['be', 'ب'], ['la', 'لا'], ['lang', 'لڠ']), word('kelawar', 'bat', 'kelawar', ['ke', 'ک'], ['la', 'لا'], ['war', 'ور']), word('rambutan', 'rambutan', 'rambutan', ['ram', 'رم'], ['bu', 'بو'], ['tan', 'تن']),
  word('tembikai', 'watermelon', 'tembikai', ['tem', 'تم'], ['bi', 'بي'], ['kai', 'کاي']), word('pelita', 'oil lamp', 'pelita', ['pe', 'ڤ'], ['li', 'لي'], ['ta', 'تا']),
];
export const spell = (bits: readonly Bit[]) => bits.map((x) => x.jawi).join('');
export type JawiRound = RowRound | ReadRound | WingRound;
export type UlatRound = RowRound | ReadRound;
export const ulatLevels = [lv(1, 'Baca perkataan', 'Read the word', ['6.1.1']), lv(2, 'Cantum suku kata', 'Join the syllables', ['6.1.2']), lv(3, 'Cabaran ulat', 'Caterpillar challenge', ['6.1.1', '6.1.2'])] as const;
const RIGHT = bi('Jawi dibaca dari kanan. Sebut suku kata satu demi satu.', 'Jawi is read from the right. Sound out one syllable at a time.');
function readWord(w: Word, rand: Rand): ReadRound {
  const options = shuffle([w, ...sample(jawiWords.filter((x) => x !== w), 2, rand)], rand);
  return { kind: 'jawi', code: '6.1.1', show: [spell(w.bits)], ask: bi('Baca perkataan ini. Gambar mana yang betul?', 'Read this word. Which picture is it?'), options: options.map((x) => ({ id: x.rumi, icon: x.icon })), answer: w.rumi, clue: bi(`Mula dari kanan: “${w.bits[0].rumi}…”`, `Start from the right: “${w.bits[0].rumi}…”`), fact: bi(`Ya, ${w.bits.map((x) => x.rumi).join('-')}: ${w.rumi}!`, `Yes, ${w.bits.map((x) => x.rumi).join('-')}: ${w.rumi}, ${w.en}!`) };
}
function wordRow(w: Word, extra: boolean, rand: Rand): RowRound {
  const other = extra ? pick(jawiWords.flatMap((x) => [...x.bits]).filter((x) => !w.bits.some((y) => y.jawi === x.jawi || y.rumi === x.rumi)), rand) : null;
  return rowRound('ulat', '6.1.2', w.rumi, w.en, w.bits, spell(w.bits), other ? [other] : [], bi(`${w.rumi}! Ulat sudah jadi rama-rama.`, `${w.rumi}, ${w.en}! The caterpillar is now a butterfly.`), rand, w.icon);
}
function rowRound(look: RowRound['look'], code: string, rumi: string, en: string, bits: readonly Bit[], whole: string, extras: Bit[], fact: Bi, rand: Rand, icon?: string): RowRound {
  let tray = shuffle(Array.from({ length: bits.length + extras.length }, (_, i) => i), rand);
  if (bits.every((_, i) => tray[i] === i)) tray = [...tray].reverse();
  return { kind: 'rangkai', look, code, rumi, en, count: bits.length, bits: [...bits, ...extras], tray, whole, icon, fact };
}
export function ulatVisit(level: Level, rand: Rand): UlatRound[] {
  const w = sample(jawiWords, 5, rand);
  if (level === 1) return w.slice(0, 4).map((x) => readWord(x, rand));
  if (level === 2) return w.slice(0, 4).map((x) => wordRow(x, false, rand));
  return [readWord(w[0], rand), wordRow(w[1], true, rand), readWord(w[2], rand), wordRow(w[3], true, rand), wordRow(w[4], true, rand)];
}

/** The word cards for phrases and sentences: Rumi to Jawi. */
export const jawi: Record<string, string> = {
  baju: 'باجو', bunga: 'بوڠا', ikan: 'ايکن', bola: 'بولا', topi: 'توڤي', payung: 'ڤايوڠ', merah: 'ميره', biru: 'بيرو', kuning: 'کونيڠ', hijau: 'هيجاو', besar: 'بسر', kecil: 'کچيل',
  ini: 'اين', itu: 'ايت', ada: 'اد', suka: 'سوک', saya: 'ساي', ibu: 'ايبو', ayah: 'ايه', adik: 'اديق', kakak: 'کاکق', makan: 'ماکن', minum: 'مينوم', baca: 'باچ', buku: 'بوکو', cerita: 'چريتا', kucing: 'کوچيڠ', rumah: 'رومه', susu: 'سوسو', nasi: 'ناسي',
};
export const nouns = ['baju', 'bunga', 'ikan', 'bola', 'topi', 'payung'] as const;
export const colours = ['merah', 'biru', 'kuning', 'hijau'] as const;
export const sizes = ['besar', 'kecil'] as const;
export type Noun = (typeof nouns)[number];
export type How = (typeof colours)[number] | (typeof sizes)[number];
/** A thing with a colour or a size, drawn to match the phrase. */
export type Look = { what: Noun; how: How };
const EN: Record<string, string> = { baju: 'shirt', bunga: 'flower', ikan: 'fish', bola: 'ball', topi: 'hat', payung: 'umbrella', merah: 'red', biru: 'blue', kuning: 'yellow', hijau: 'green', besar: 'big', kecil: 'small' };
const phrase = (x: Look) => ({ rumi: `${x.what} ${x.how}`, en: `${EN[x.how]} ${EN[x.what]}` });
export type SayapRound = ReadRound | WingRound;
export const sayapLevels = [lv(1, 'Baca rangkai kata', 'Read the phrase', ['6.2.1']), lv(2, 'Padankan sayap', 'Match the wings', ['6.2.2']), lv(3, 'Besar atau kecil?', 'Big or small?', ['6.2.1', '6.2.2'])] as const;
const looks = (hows: readonly How[], n: number, rand: Rand): Look[] => sample(nouns, n, rand).map((what) => ({ what, how: pick(hows, rand) }));
function readPhrase(x: Look, hows: readonly How[], rand: Rand): ReadRound {
  const how = pick(hows.filter((h) => h !== x.how), rand), what = pick(nouns.filter((n) => n !== x.what), rand);
  const options = shuffle<Look>([x, { what: x.what, how }, { what, how: x.how }], rand), id = (l: Look) => `${l.what}-${l.how}`, p = phrase(x);
  return { kind: 'jawi', code: '6.2.1', show: [`${jawi[x.what]} ${jawi[x.how]}`], ask: bi('Baca dua perkataan ini. Gambar mana yang betul?', 'Read these two words. Which picture is it?'), options: options.map((l) => ({ id: id(l), look: l })), answer: id(x), clue: bi(`Perkataan di kanan ialah “${x.what}”. Sekarang baca yang di kiri.`, `The word on the right is “${x.what}”. Now read the one on the left.`), fact: bi(`Ya, ${p.rumi}!`, `Yes, ${p.rumi}: ${p.en}!`) };
}
function wings(x: Look, hows: readonly How[], rand: Rand): WingRound {
  const p = phrase(x);
  return { kind: 'sayap', code: '6.2.2', look: x, ...p, right: x.what, left: x.how, tray: shuffle([x.what, x.how, pick(nouns.filter((n) => n !== x.what), rand), pick(hows.filter((h) => h !== x.how), rand)], rand), fact: bi(`${p.rumi}! Dua sayap sepadan, rama-rama boleh terbang.`, `${p.rumi}, ${p.en}! Two matching wings, and off it flies.`) };
}
export function sayapVisit(level: Level, rand: Rand): SayapRound[] {
  if (level === 1) return looks(colours, 4, rand).map((x) => readPhrase(x, colours, rand));
  if (level === 2) return looks(colours, 4, rand).map((x) => wings(x, colours, rand));
  const [a, c, d, e] = looks(sizes, 4, rand);
  return [readPhrase(a, sizes, rand), wings(c, sizes, rand), readPhrase(d, sizes, rand), wings(e, sizes, rand)];
}

export type Sentence = { rumi: string; en: string; bits: readonly Bit[] };
const line = (rumi: string, en: string): Sentence => ({ rumi, en, bits: rumi.split(' ').map((x) => ({ rumi: x, jawi: jawi[x] })) });
export const sentences: readonly Sentence[] = [
  line('ini buku saya', 'this is my book'), line('saya makan ikan', 'I eat fish'), line('kucing itu kecil', 'that cat is small'), line('ibu minum susu', 'Mum drinks milk'), line('ayah makan nasi', 'Dad eats rice'), line('rumah itu besar', 'that house is big'), line('saya suka kucing', 'I like cats'),
  line('adik suka bunga merah', 'my younger sibling likes red flowers'), line('adik ada bola biru', 'my younger sibling has a blue ball'), line('kakak baca buku cerita', 'my older sister reads a storybook'), line('ibu ada payung kuning', 'Mum has a yellow umbrella'), line('ayah suka baju hijau', 'Dad likes the green shirt'),
];
const jawiLine = (rumi: string) => rumi.split(' ').map((x) => jawi[x]).join(' ');
export type DenaiRound = RowRound | ReadRound;
export const denaiLevels = [lv(1, 'Baca ayat', 'Read the sentence', ['6.3.1']), lv(2, 'Susun batu ayat', 'Lay the sentence stones', ['6.3.2']), lv(3, 'Teks pendek', 'A short text', ['6.3.1', '6.3.2'])] as const;
function readLine(s: Sentence, rand: Rand): ReadRound {
  const same = sentences.filter((x) => x !== s && x.bits.length === s.bits.length), options = shuffle([s, ...sample(same, 2, rand)], rand);
  return { kind: 'jawi', code: '6.3.1', show: [jawiLine(s.rumi)], ask: bi('Baca ayat ini dari kanan. Ayat Rumi mana yang sama?', 'Read this from the right. Which Rumi sentence is the same?'), options: options.map((x) => ({ id: x.rumi, text: bi(x.rumi, `${x.rumi} (${x.en})`) })), answer: s.rumi, clue: RIGHT, fact: bi(`Ya, “${s.rumi}”.`, `Yes, “${s.rumi}”: ${s.en}.`) };
}
const path = (s: Sentence, rand: Rand) => rowRound('denai', '6.3.2', s.rumi, s.en, s.bits, jawiLine(s.rumi), [], bi(`“${s.rumi}”. Denai sudah siap!`, `“${s.rumi}”: ${s.en}. The path is finished!`), rand);
type Text = { lines: string[]; asks: { ask: Bi; right: Bi; wrong: [Bi, Bi]; clue: Bi }[] };
export const texts: readonly Text[] = [
  { lines: ['adik ada kucing', 'kucing itu kecil', 'kucing suka ikan'], asks: [
    { ask: bi('Baca teks ini. Apa yang kucing suka?', 'Read the text. What does the cat like?'), right: bi('ikan', 'fish'), wrong: [bi('susu', 'milk'), bi('nasi', 'rice')], clue: bi('Lihat baris ketiga. Baca perkataan paling kiri.', 'Look at line three. Read the word on the far left.') },
    { ask: bi('Baca teks ini. Kucing siapa?', 'Read the text. Whose cat is it?'), right: bi('kucing adik', 'the younger sibling’s cat'), wrong: [bi('kucing ayah', 'Dad’s cat'), bi('kucing kakak', 'the older sister’s cat')], clue: bi('Lihat baris pertama. Baca perkataan paling kanan.', 'Look at line one. Read the word on the far right.') }] },
  { lines: ['ibu ada payung merah', 'kakak ada payung biru', 'payung ibu besar'], asks: [
    { ask: bi('Baca teks ini. Apa warna payung kakak?', 'Read the text. What colour is the older sister’s umbrella?'), right: bi('biru', 'blue'), wrong: [bi('merah', 'red'), bi('hijau', 'green')], clue: bi('Lihat baris kedua. Baca perkataan paling kiri.', 'Look at line two. Read the word on the far left.') },
    { ask: bi('Baca teks ini. Payung siapa yang besar?', 'Read the text. Whose umbrella is big?'), right: bi('payung ibu', 'Mum’s umbrella'), wrong: [bi('payung kakak', 'the older sister’s umbrella'), bi('payung ayah', 'Dad’s umbrella')], clue: bi('Lihat baris ketiga. Baca perkataan di tengah.', 'Look at line three. Read the middle word.') }] },
  { lines: ['ini rumah saya', 'rumah saya kecil', 'saya suka rumah ini'], asks: [
    { ask: bi('Baca teks ini. Bagaimana rumah itu?', 'Read the text. What is the house like?'), right: bi('kecil', 'small'), wrong: [bi('besar', 'big'), bi('merah', 'red')], clue: bi('Lihat baris kedua. Baca perkataan paling kiri.', 'Look at line two. Read the word on the far left.') }] },
];
function readText(t: Text, rand: Rand): ReadRound {
  const a = pick(t.asks, rand), options = shuffle([{ id: 'a', text: a.right }, { id: 'b', text: a.wrong[0] }, { id: 'c', text: a.wrong[1] }], rand);
  return { kind: 'jawi', code: '6.3.1', show: t.lines.map(jawiLine), ask: a.ask, options, answer: 'a', clue: a.clue, fact: bi(`Betul: ${a.right.ms}. Kamu sudah membaca teks Jawi!`, `Right: ${a.right.en}. You just read a whole Jawi text!`) };
}
export function denaiVisit(level: Level, rand: Rand): DenaiRound[] {
  const short = sentences.filter((s) => s.bits.length === 3), long = sentences.filter((s) => s.bits.length === 4);
  if (level === 1) return [...sample(short, 2, rand), ...sample(long, 2, rand)].map((s) => readLine(s, rand));
  if (level === 2) return [...sample(short, 3, rand), ...sample(long, 1, rand)].map((s) => path(s, rand));
  const [a, c] = sample(texts, 2, rand), [d, e] = sample(long, 2, rand);
  return [readText(a, rand), path(d, rand), readText(c, rand), path(e, rand)];
}
