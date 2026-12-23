import Link from 'next/link';
import type { ReactNode } from 'react';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { basSekolahPath, busLevels, dokumenKurikulum, kebunBuahPath, kedaiGuliPath, matematikPath, menaraJamPath, pasarMalamPath, places, rumahBentukPath, tamanUlatPath, topics } from '@/lib/learning/matematik';
import { guliLevels } from '@/lib/learning/kedai-guli';
import { pasarLevels } from '@/lib/learning/pasar-malam';
import { bentukLevels } from '@/lib/learning/rumah-bentuk';
import { CALENDAR_YEAR, jamLevels } from '@/lib/learning/menara-jam';
import { ulatLevels } from '@/lib/learning/taman-ulat';
import { kebunLevels } from '@/lib/learning/kebun-buah';
import { bi, type Bi } from '@/lib/learning/lang';
import { laluanPath } from '@/lib/learning/laluan';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { BasSekolahGame } from './bas-sekolah-game';
import { KedaiGuliGame } from './kedai-guli-game';
import { PasarMalamGame } from './pasar-malam-game';
import { RumahBentukGame } from './rumah-bentuk-game';
import { MenaraJamGame } from './menara-jam-game';
import { TamanUlatGame } from './taman-ulat-game';
import { KebunBuahGame } from './kebun-buah-game';
import { MatematikParentCorner, PulauNomborMap } from './pulau-nombor-map';

const docRef = `${dokumenKurikulum.title} (${dokumenKurikulum.publisher}, ${dokumenKurikulum.edition}, ISBN ${dokumenKurikulum.isbn})`;
const curriculumNote = <T t={bi(`Tajuk dan kod Standard Pembelajaran dirujuk kepada ${docRef}. Aktiviti dan penerangan di sini ialah hasil Zalea Studio sendiri. Ini bukan produk rasmi KPM.`, `Topic titles and learning-standard codes refer to ${docRef}. English titles are our own translation. The activities and explanations here are Zalea Studio’s own work. This is not an official KPM product.`)} />;
const crumb = { path: matematikPath, title: bi('Matematik Tahun 1', 'Year 1 Mathematics') };

function StandardsList({ topicIds }: { topicIds: string[] }) {
  return <div className="grid gap-4 sm:grid-cols-2">
    {topics.filter((t) => topicIds.includes(t.id)).map((t) => {
      const place = places.find((p) => p.topicId === t.id)!;
      return <article key={t.id} className="rounded-2xl bg-card p-5">
        <p className="text-sm font-semibold text-muted-foreground"><T t={bi(t.area, t.areaEn)} /></p>
        <h3 className="mt-1 text-xl font-bold">{t.number} <T t={bi(t.title, t.titleEn)} /></h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground"><T t={bi(t.scope, t.scopeEn)} /></p>
        <ul className="mt-3 space-y-1 text-sm leading-6">{t.standards.map((s) => <li key={s.code}><b>SP {s.code}</b> <T t={bi(s.title, s.titleEn)} /></li>)}</ul>
        <p className="mt-3 text-sm font-semibold"><Link href={place.route} className="text-primary underline underline-offset-4"><T t={bi(`Main ${place.name}`, `Play ${place.nameEn}`)} /></Link></p>
      </article>;
    })}
  </div>;
}

export function MatematikSubjectPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Pulau Nombor: Matematik Tahun 1', url: SITE_URL + matematikPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 1', teaches: topics.map((t) => t.title) };
  return <CurriculumShell path={matematikPath} title={bi('Matematik Tahun 1', 'Year 1 Mathematics')} description={bi('Pulau Nombor: belajar matematik sambil bermain. Satu tempat untuk setiap tajuk Matematik Tahun 1 (KP2027), percuma dan tanpa akaun.', 'Number Island: learn maths through play. One place for each Year 1 Maths topic (KP2027), free and with no account.')} extraCrumbs={[crumb]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={laluanPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke Laluan Tahun 1', '← Back to the Year 1 train map')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Pulau Nombor"><PulauNomborMap /></section>
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6" aria-labelledby="topics">
      <h2 id="topics" className="text-3xl font-bold tracking-tight"><T t={bi('Tujuh tajuk, tujuh tempat', 'Seven topics, seven places')} /></h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted-foreground"><T t={bi('Setiap tempat di pulau mengikut satu tajuk Matematik Tahun 1 dan had kandungannya, contohnya tambah hingga 30 dan masa dalam jam sahaja. Semua tempat sudah dibuka.', 'Each place on the island follows one Year 1 Maths topic and its limits, for example adding to 30 and time in hours only. Every place is open.')} /></p>
      <div className="mt-6"><StandardsList topicIds={topics.map((t) => t.id)} /></div>
    </section>
    <section className="mx-auto max-w-5xl px-4 pb-6 sm:px-6" aria-labelledby="parent">
      <h2 id="parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted-foreground"><T t={bi('Lihat kemajuan anak mengikut Standard Pembelajaran yang dilatih.', 'See your child’s progress by the learning standards practised.')} /></p>
      <div className="mt-6 max-w-3xl"><MatematikParentCorner /></div>
    </section>
    <GoodToKnow title={<T t={bi('Maklumat lanjut', 'Good to know')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Anak memilih satu tempat di peta pulau. Di setiap tempat, mereka menggerakkan benda sebenar di skrin, seperti murid yang naik dan turun bas, kemudian menjawab. Setiap perjalanan pendek, kira-kira dua hingga tiga minit, dengan bintang dan pelekat sebagai ganjaran.', 'Your child picks a place on the island map. At each place they move real things on screen, like children getting on and off a bus, then answer. Each trip is short, about two to three minutes, with stars and stickers as rewards.')} /></p><p><T t={bi('Kesilapan ditunjukkan dengan petunjuk yang membantu, bukan hukuman. Kami cadangkan ibu bapa duduk bersama untuk beberapa perjalanan pertama dan minta anak sebut ayat matematik dengan kuat.', 'Mistakes get a helpful hint, not a penalty. We suggest sitting with your child for the first few trips and asking them to say the number sentence out loud.')} /></p></Fold>
      <Fold title={<T t={bi('Boleh main dalam bahasa Inggeris?', 'Can my child play in English?')} />}><p><T t={bi('Boleh. Tekan EN di bahagian atas halaman. Pulau Nombor dan permainannya bertukar ke bahasa Inggeris, sesuai untuk sekolah Program Dwibahasa (DLP). Pilihan ini disimpan pada peranti ini.', 'Yes. Press EN at the top of the page. Number Island and its games switch to English, which suits Dual Language Programme (DLP) schools. The choice is remembered on this device.')} /></p></Fold>
      <Fold title={<T t={bi('Adakah ini mengikut KP2027?', 'Does this follow KP2027?')} />}><p>{curriculumNote}</p><p><T t={bi('Had kandungan dipatuhi: contohnya, operasi tambah dan tolak tidak melebihi 30 dan penyelesaian masalah hanya satu langkah. Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi.', 'The content limits are kept: for example, adding and subtracting never go past 30 and problem solving is one step only. Stars are game rewards, not an official mastery level (Tahap Penguasaan).')} /></p></Fold>
      <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Bintang, pelekat dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun, nama, umur atau sekolah anak diminta, dan tiada iklan pada halaman ini.', 'Stars, stickers and answer counts are kept in this browser on this device only. We never ask for an account or your child’s name, age or school, and there are no ads on this page.')} /></p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

export function BasSekolahPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Bas Sekolah', url: SITE_URL + basSekolahPath, inLanguage: ['ms-MY', 'en'], applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', isAccessibleForFree: true, educationalLevel: 'Tahun 1', teaches: 'Tambah hingga 30 dan tolak dalam lingkungan 30' };
  return <CurriculumShell path={basSekolahPath} title={bi('Bas Sekolah', 'School Bus')} description={bi('Tambah dan tolak dalam lingkungan 30 · Matematik Tahun 1 (KP2027)', 'Adding and subtracting within 30 · Year 1 Mathematics (KP2027)')} extraCrumbs={[crumb, { path: basSekolahPath, title: bi('Bas Sekolah', 'School Bus') }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Bas Sekolah"><BasSekolahGame /></section>
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6" aria-labelledby="levels">
      <h2 id="levels" className="text-3xl font-bold tracking-tight"><T t={bi('Tiga tahap', 'Three levels')} /></h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {busLevels.map((l) => <article key={l.level} className="rounded-2xl bg-card p-5"><h3 className="text-xl font-bold"><T t={bi(`Tahap ${l.level}: ${l.title}`, `Level ${l.level}: ${l.titleEn}`)} /></h3><p className="mt-2 text-sm leading-6 text-muted-foreground"><T t={bi(l.detail, l.detailEn)} /></p><p className="mt-2 text-sm font-semibold"><T t={bi(`SP ${l.standards.join(' dan ')}`, `SP ${l.standards.join(' and ')}`)} /></p></article>)}
      </div>
    </section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Kenapa bas ada baris sepuluh?', 'Why does the bus have rows of ten?')} />}><p><T t={bi('Tempat duduk disusun dalam tiga baris sepuluh. Apabila murid naik melepasi satu baris penuh, anak nampak sendiri bagaimana "mengumpul semula" berlaku: satu baris sepuluh dan beberapa lagi. Ini membantu anak mengira 2 baris penuh dan 6 lagi sebagai 26, bukan mengira satu demi satu.', 'The seats are set out in three rows of ten. When children fill a whole row, your child sees for themselves how regrouping works: one row of ten and a few more. This helps them count 2 full rows and 6 more as 26, instead of counting one by one.')} /></p></Fold>
      <Fold title={<T t={bi('Bagaimana membantu di rumah?', 'How can I help at home?')} />}><p><T t={bi('Selepas setiap jawapan, minta anak sebut ayat penuh, contohnya "18 tambah 5 sama dengan 23". Kemudian cuba soalan yang sama dengan benda sebenar seperti kancing baju atau biji guli, disusun dalam baris sepuluh.', 'After each answer, ask your child to say the whole sentence, for example "18 add 5 equals 23". Then try the same question with real things like buttons or marbles, set out in rows of ten.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p><p><T t={bi('Bas Sekolah melatih SP 2.1.1 hingga 2.1.3 (tambah hingga 30) dan SP 2.2.1 hingga 2.2.3 (tolak dalam lingkungan 30). Soalan cerita hanya melibatkan satu langkah.', 'The School Bus practises SP 2.1.1 to 2.1.3 (adding to 30) and SP 2.2.1 to 2.2.3 (subtracting within 30). Story questions are one step only.')} /></p><p><Link href={matematikPath}><T t={bi('Kembali ke peta Pulau Nombor', 'Back to the Number Island map')} /></Link></p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

export function KedaiGuliPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Kedai Guli', url: SITE_URL + kedaiGuliPath, inLanguage: ['ms-MY', 'en'], applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', isAccessibleForFree: true, educationalLevel: 'Tahun 1', teaches: 'Nombor bulat hingga 100 dan ikatan nombor hingga 18' };
  return <CurriculumShell path={kedaiGuliPath} title={bi('Kedai Guli', 'Marble Shop')} description={bi('Nombor hingga 100 · Matematik Tahun 1 (KP2027)', 'Numbers to 100 · Year 1 Mathematics (KP2027)')} extraCrumbs={[crumb, { path: kedaiGuliPath, title: bi('Kedai Guli', 'Marble Shop') }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Kedai Guli"><KedaiGuliGame /></section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}><ul>{guliLevels.map((l) => <li key={l.level}><b><T t={bi(`Tahap ${l.level}: ${l.name.ms}`, `Level ${l.level}: ${l.name.en}`)} /></b> · SP {l.standards.join(', ')}</li>)}</ul></Fold>
      <Fold title={<T t={bi('Kenapa guli dalam beg sepuluh?', 'Why are the marbles in bags of ten?')} />}><p><T t={bi('Supaya anak nampak puluh dan sa. 34 ialah 3 beg sepuluh dan 4 guli lagi. Apabila ada 10 guli, semuanya masuk ke dalam satu beg.', 'So your child can see tens and ones. 34 is 3 bags of ten and 4 more marbles. When there are 10 single marbles, they go into a bag.')} /></p></Fold>
      <Fold title={<T t={bi('Bagaimana membantu di rumah?', 'How can I help at home?')} />}><p><T t={bi('Kira benda sebenar seperti butang atau klip kertas dalam kumpulan sepuluh. Kemudian sorok sebahagian dan tanya berapa yang tersembunyi.', 'Count real things like buttons or paper clips in groups of ten. Then hide some and ask how many are hidden.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

export function PasarMalamPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Pasar Malam', url: SITE_URL + pasarMalamPath, inLanguage: ['ms-MY', 'en'], applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', isAccessibleForFree: true, educationalLevel: 'Tahun 1', teaches: 'Wang kertas hingga RM10 dan duit syiling hingga RM1' };
  return <CurriculumShell path={pasarMalamPath} title={bi('Pasar Malam', 'Night Market')} description={bi('Ringgit dan sen · Matematik Tahun 1 (KP2027)', 'Ringgit and sen · Year 1 Mathematics (KP2027)')} extraCrumbs={[crumb, { path: pasarMalamPath, title: bi('Pasar Malam', 'Night Market') }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Pasar Malam"><PasarMalamGame /></section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}><ul>{pasarLevels.map((l) => <li key={l.level}><b><T t={bi(`Tahap ${l.level}: ${l.name.ms}`, `Level ${l.level}: ${l.name.en}`)} /></b> · SP {l.standards.join(', ')}</li>)}</ul></Fold>
      <Fold title={<T t={bi('Adakah ini gambar wang sebenar?', 'Are these pictures of real money?')} />}><p><T t={bi('Tidak. Wang di sini ialah lukisan kami sendiri. Warna, nilai dan susunan saiz syiling mengikut wang Malaysia supaya anak mudah mengenalnya di dalam dompet.', 'No. The money here is our own drawing. The colours, values and order of coin sizes follow Malaysian money, so your child can recognise it in a purse.')} /></p></Fold>
      <Fold title={<T t={bi('Kenapa ringgit dan sen tidak dicampur?', 'Why are ringgit and sen kept apart?')} />}><p><T t={bi('Tahun 1 mengira, menukar dan membanding wang kertas dengan wang kertas, dan syiling dengan syiling sahaja.', 'Year 1 counts, swaps and compares notes with notes, and coins with coins only.')} /></p></Fold>
      <Fold title={<T t={bi('Bagaimana membantu di rumah?', 'How can I help at home?')} />}><p><T t={bi('Kumpulkan beberapa syiling dan minta anak buat 50 sen dengan dua cara. Semasa membeli-belah, biar anak bayar barang yang harganya tepat.', 'Gather a few coins and ask your child to make 50 sen in two ways. When you shop, let your child pay for something with the exact money.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

type PlacePageProps = { path: string; name: Bi; about: Bi; teaches: string; levels: readonly { level: number; name: Bi; standards: string[] }[]; game: ReactNode; folds: { title: Bi; text: Bi }[] };
/** Page for the four newer places: the game first, then folded notes for grown-ups. */
function PlacePage({ path, name, about, teaches, levels, game, folds }: PlacePageProps) {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: name.ms, url: SITE_URL + path, inLanguage: ['ms-MY', 'en'], applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', isAccessibleForFree: true, educationalLevel: 'Tahun 1', teaches };
  return <CurriculumShell path={path} title={name} description={bi(`${about.ms} · Matematik Tahun 1 (KP2027)`, `${about.en} · Year 1 Mathematics (KP2027)`)} extraCrumbs={[crumb, { path, title: name }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label={name.ms}>{game}</section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}><ul>{levels.map((l) => <li key={l.level}><b><T t={bi(`Tahap ${l.level}: ${l.name.ms}`, `Level ${l.level}: ${l.name.en}`)} /></b> · SP {l.standards.join(', ')}</li>)}</ul></Fold>
      {folds.map((f) => <Fold key={f.title.ms} title={<T t={f.title} />}><p><T t={f.text} /></p></Fold>)}
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}
const atHome = bi('Bagaimana membantu di rumah?', 'How can I help at home?');

export function RumahBentukPage() {
  return <PlacePage path={rumahBentukPath} name={bi('Rumah Bentuk', 'Shape House')} about={bi('Segi empat sama, segi empat tepat, segi tiga dan bulatan', 'Squares, rectangles, triangles and circles')} teaches="Bentuk dua dimensi, pola dan gabungan bentuk" levels={bentukLevels} game={<RumahBentukGame />} folds={[
    { title: bi('Kenapa segi tiga nampak berbeza-beza?', 'Why do the triangles look so different?'), text: bi('Supaya anak mengenal segi tiga melalui 3 sisi dan 3 bucu, bukan melalui satu gambar yang sama. Ada yang tinggi, senget atau terbalik.', 'So your child knows a triangle by its 3 sides and 3 corners, not by one familiar picture. Some are tall, some lean and some are upside down.') },
    { title: bi('Segi empat sama atau segi empat tepat?', 'Square or rectangle?'), text: bi('Kedua-duanya ada 4 sisi dan 4 bucu. Segi empat sama mempunyai semua sisi yang sama panjang. Dalam permainan ini, segi empat tepat mempunyai dua sisi panjang dan dua sisi pendek.', 'Both have 4 sides and 4 corners. All the sides of a square are the same length. In this game a rectangle has two long sides and two short sides.') },
    { title: atHome, text: bi('Cari satu benda untuk setiap bentuk di dapur. Kemudian potong roti menjadi dua segi tiga dan cantumkan semula.', 'Find one thing of each shape in the kitchen. Then cut a slice of bread into two triangles and put it back together.') },
  ]} />;
}
export function MenaraJamPage() {
  return <PlacePage path={menaraJamPath} name={bi('Menara Jam', 'Clock Tower')} about={bi('Masa dalam jam dan kalendar', 'Time in hours, and the calendar')} teaches="Masa dalam jam, urutan masa dalam sehari dan kalendar" levels={jamLevels} game={<MenaraJamGame />} folds={[
    { title: bi('Kenapa tiada minit?', 'Why are there no minutes?'), text: bi('Tahun 1 membaca masa dalam jam sahaja. Jarum panjang berpusing satu pusingan penuh setiap kali jarum pendek bergerak ke nombor seterusnya, supaya anak nampak kaitannya.', 'Year 1 reads whole hours only. The long hand goes all the way round each time the short hand moves to the next number, so your child can see how they belong together.') },
    { title: bi('Kalendar tahun berapa?', 'Which year is the calendar?'), text: bi(`Kalendar sebenar tahun ${CALENDAR_YEAR}. Peristiwa seperti hari sukan ialah rekaan kami.`, `The real calendar for ${CALENDAR_YEAR}. Events such as sports day are made up by us.`) },
    { title: atHome, text: bi('Sebut masa semasa makan dan tidur, contohnya "pukul 8 malam". Tandakan hari istimewa keluarga pada kalendar dan kira hari Ahad bersama-sama.', 'Say the time at meals and bedtime, for example "8 o’clock at night". Mark family days on a calendar and count the Sundays together.') },
  ]} />;
}
export function TamanUlatPage() {
  return <PlacePage path={tamanUlatPath} name={bi('Taman Ulat', 'Caterpillar Garden')} about={bi('Ukuran panjang', 'Length')} teaches="Ukuran panjang dengan unit bukan piawai dan sentimeter" levels={ulatLevels} game={<TamanUlatGame />} folds={[
    { title: bi('Adakah 1 cm di skrin ini 1 cm sebenar?', 'Is 1 cm on this screen a real centimetre?'), text: bi('Tidak semestinya. Saiz skrin berbeza, jadi pembaris di sini ialah lukisan. Satu petak pada pembaris itu mewakili 1 cm. Gunakan pembaris sebenar untuk mengukur benda sebenar.', 'Not always. Screens come in different sizes, so the ruler here is a drawing. One gap on it stands for 1 cm. Use a real ruler to measure real things.') },
    { title: bi('Kenapa ulat tidak bermula di 0?', 'Why does the caterpillar not always start at 0?'), text: bi('Supaya anak membilang jarak dari ekor ke kepala, bukan hanya membaca nombor terakhir. Jika tersilap, ulat akan berundur ke 0.', 'So your child counts the distance from tail to head instead of only reading the last number. After a mistake, the caterpillar backs up to 0.') },
    { title: atHome, text: bi('Ukur meja dengan jengkal anak dan jengkal anda. Kenapa jawapannya berbeza? Kemudian ukur pensel dengan pembaris sebenar, bermula di 0.', 'Measure a table with your child’s hand spans and yours. Why are the answers different? Then measure a pencil with a real ruler, starting at 0.') },
  ]} />;
}
export function KebunBuahPage() {
  return <PlacePage path={kebunBuahPath} name={bi('Kebun Buah', 'Fruit Orchard')} about={bi('Gundal dan piktograf', 'Tally marks and pictographs')} teaches="Mengumpul data, gundal dan piktograf" levels={kebunLevels} game={<KebunBuahGame />} folds={[
    { title: bi('Apa itu gundal?', 'What are tally marks?'), text: bi('Satu garis untuk setiap benda. Garis kelima memotong empat garis yang lain, jadi setiap ikatan ialah 5.', 'One line for each thing. The fifth line crosses the other four, so every bundle is 5.') },
    { title: bi('Kenapa petunjuk penting?', 'Why does the key matter?'), text: bi('Dalam piktograf, satu gambar boleh mewakili 1 atau 10. Tiga gambar mungkin 3 biji atau 30 biji. Minta anak baca petunjuk dahulu.', 'In a pictograph, one picture can stand for 1 or 10. Three pictures may be 3 fruits or 30. Ask your child to read the key first.') },
    { title: atHome, text: bi('Kira kasut di pintu dengan gundal: selipar, kasut sekolah, kasut sukan. Kemudian buat piktograf dengan pelekat.', 'Tally the shoes by the door: slippers, school shoes, trainers. Then make a pictograph with stickers.') },
  ]} />;
}
