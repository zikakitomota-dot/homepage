import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { dulangLevels } from '@/lib/learning/dulang-darab';
import { dskpMatematik2, dulangPath, rooms, standards } from '@/lib/learning/kilang-coklat';
import { bi } from '@/lib/learning/lang';
import { games, kilangPath, misiPath } from '@/lib/learning/tahun-2';
import { cartaLevels, dapurLevels, gudangLevels, jamLevels, kedaiLevels, kotakLevels, mejaLevels, tongLevels } from '@/lib/learning/kilang-rooms';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { GamePage } from '../tahun-2/game-page';
import { DulangDarabGame } from './dulang-darab-game';
import { Factory, FactoryProgress } from './factory';
import { RoomGame, type NewRoom } from './room-game';

const docRef = `${dskpMatematik2.title} (${dskpMatematik2.publisher}, ${dskpMatematik2.edition})`;
const curriculumNote = <T t={bi(`Tajuk dan kod Standard Pembelajaran dirujuk kepada ${docRef}. Aktiviti dan penerangan di sini ialah hasil Zalea Studio sendiri. Ini bukan produk rasmi KPM.`, `Topics and learning-standard codes refer to ${docRef}. English titles are our own translation. The activities and explanations here are Zalea Studio’s own work. This is not an official KPM product.`)} />;
const crumbs = [{ path: misiPath, title: bi('Misi Tahun 2', 'Year 2 Mission') }, { path: kilangPath, title: bi('Matematik Tahun 2', 'Year 2 Mathematics') }];
const starsNote = <T t={bi('Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Semuanya disimpan pada peranti ini sahaja, tanpa akaun dan tanpa iklan.', 'Stars are game rewards, not an official mastery level (Tahap Penguasaan). Everything is kept on this device only, with no account and no ads.')} />;

export function KilangCoklatPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Kilang Coklat: Matematik Tahun 2', url: SITE_URL + kilangPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 2', teaches: rooms.map((r) => r.text.ms) };
  return <CurriculumShell path={kilangPath} title={bi('Kilang Coklat', 'Chocolate Factory')} description={bi('Matematik Tahun 2 · KSSR (Semakan 2017)', 'Year 2 Mathematics · KSSR (2017 revision)')} extraCrumbs={crumbs}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={misiPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke roket', '← Back to the rocket')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Kilang Coklat"><Factory /></section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Kemajuan anak saya', 'My child’s progress')} />}><FactoryProgress /><p>{starsNote}</p></Fold>
      <Fold title={<T t={bi('Apa yang ada di kilang ini?', 'What is in the factory?')} />}><p><T t={bi('Sembilan bilik, tiga tahap setiap satu, untuk semua lapan tajuk Matematik Tahun 2. Anak boleh mula di mana-mana bilik.', 'Nine rooms with three levels each, covering all eight Year 2 maths topics. Your child can start in any room.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

export function DulangDarabPage() {
  const title = bi('Dulang Darab', 'Times Trays');
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Dulang Darab', url: SITE_URL + dulangPath, inLanguage: ['ms-MY', 'en'], applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', isAccessibleForFree: true, educationalLevel: 'Tahun 2', teaches: 'Darab dan bahagi dalam lingkungan fakta asas dan dengan 10' };
  return <CurriculumShell path={dulangPath} title={title} description={bi('Darab dan bahagi · Matematik Tahun 2, KSSR (Semakan 2017)', 'Multiply and divide · Year 2 Mathematics, KSSR (2017 revision)')} extraCrumbs={[...crumbs, { path: dulangPath, title }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Dulang Darab"><DulangDarabGame /></section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}><ul>{dulangLevels.map((l) => <li key={l.level}><b><T t={bi(`Tahap ${l.level}: ${l.name.ms}`, `Level ${l.level}: ${l.name.en}`)} /></b> · SP {l.standards.join(', ')}</li>)}</ul><ul>{games.dulang.codes.map((code) => <li key={code}>SP {code}: <T t={standards[code]} /></li>)}</ul></Fold>
      <Fold title={<T t={bi('Kenapa guna dulang?', 'Why use a tray?')} />}><p><T t={bi('Dulang menunjukkan darab sebagai baris yang sama banyak. 3 baris dengan 4 coklat ialah 4 + 4 + 4. Apabila dulang dipusing, 4 baris dengan 3 coklat memberi jumlah yang sama, jadi anak perlu ingat separuh sifir sahaja. Dulang yang sama juga menunjukkan bahagi: 12 coklat dalam 3 baris memberi 4 setiap baris.', 'A tray shows multiplying as equal rows. 3 rows of 4 chocolates is 4 + 4 + 4. Turn the tray and 4 rows of 3 give the same total, so your child only has to remember half of the tables. The same tray shows dividing too: 12 chocolates in 3 rows gives 4 in each row.')} /></p></Fold>
      <Fold title={<T t={bi('Bagaimana membantu di rumah?', 'How can I help at home?')} />}><p><T t={bi('Susun butang atau syiling dalam baris yang sama banyak. Minta anak sebut ayat penuh, contohnya “tiga darab empat sama dengan dua belas”, kemudian cari susunan lain untuk jumlah yang sama.', 'Set out buttons or coins in equal rows. Ask your child to say the whole sentence, for example “three times four equals twelve”, then find another way to arrange the same total.')} /></p></Fold>
      <Fold title={<T t={bi('Bintang dan data', 'Stars and data')} />}><p>{starsNote}</p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

const levels = { gudang: gudangLevels, tong: tongLevels, meja: mejaLevels, jam: jamLevels, dapur: dapurLevels, kotak: kotakLevels, carta: cartaLevels, kedai: kedaiLevels };
/** The page of one of the eight newer rooms. */
export function RoomPage({ id }: { id: NewRoom }) {
  const room = rooms.find((r) => r.id === id)!;
  return <GamePage id={id} name={room.name} text={room.text} path={room.route} subject={bi('Matematik', 'Mathematics')} crumbs={crumbs} levels={levels[id]} standards={standards} curriculumNote={curriculumNote} starsNote={starsNote}><RoomGame id={id} /></GamePage>;
}
