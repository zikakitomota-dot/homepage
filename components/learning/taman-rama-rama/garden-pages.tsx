import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { bi } from '@/lib/learning/lang';
import { misiPath, tamanPath } from '@/lib/learning/tahun-2';
import { bangkuLevels, beds, denaiLevels, dskpIslam2, islamStandards, piknikLevels, sayapLevels, sediaLevels, titipLevels, ulatLevels, type BedId } from '@/lib/learning/taman-rama-rama';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { GamePage } from '../tahun-2/game-page';
import { TamanGame } from './garden-game';
import { TamanHub, TamanProgress } from './garden-hub';

const docRef = `${dskpIslam2.title} (${dskpIslam2.publisher})`;
const curriculumNote = <T t={bi(`Kod Standard Pembelajaran dirujuk kepada ${docRef}. Tajuk pendek, aktiviti dan cerita di sini ialah hasil Zalea Studio sendiri. Ini bukan produk rasmi KPM.`, `Learning-standard codes refer to ${docRef}. The short titles, activities and stories are Zalea Studio’s own work. This is not an official KPM product.`)} />;
const starsNote = <T t={bi('Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Semuanya disimpan pada peranti ini sahaja, tanpa akaun dan tanpa iklan.', 'Stars are game rewards, not an official mastery level (Tahap Penguasaan). Everything is kept on this device only, with no account and no ads.')} />;
const crumbs = [{ path: misiPath, title: bi('Misi Tahun 2', 'Year 2 Mission') }, { path: tamanPath, title: bi('Pendidikan Islam Tahun 2', 'Year 2 Islamic Education') }];
const levels = { piknik: piknikLevels, bangku: bangkuLevels, titip: titipLevels, sedia: sediaLevels, ulat: ulatLevels, sayap: sayapLevels, denai: denaiLevels };

const leftOut = <Fold title={<T t={bi('Apa yang tiada di sini?', 'What is not here?')} />}>
  <p><T t={bi('Tiada bacaan al-Quran, hadis, doa atau zikir, dan tiada suara komputer. Untuk hukum, sebutan dan bacaan, rujuk guru Pendidikan Islam anak anda.', 'There is no recitation of al-Quran, hadis, doa or zikir, and no computer voice. For rulings, pronunciation and recitation, ask your child’s Islamic Education teacher.')} /></p>
  <p><T t={bi('Topik yang perlu dipelajari dengan guru: surah an-Nas dan al-Falaq, tajwid, sifat dan nama Allah, malaikat, istinjak, syarat wajib solat, bacaan dalam solat, tanda kenabian, para sahabat Nabi SAW, adab berdoa dan adab mengasihi Rasulullah SAW.', 'Topics to learn with a teacher: surah an-Nas and al-Falaq, tajwid, the attributes and names of Allah, angels, istinja, who must pray, the words of solat, the signs of prophethood, the Prophet’s companions, manners of doa, and loving the Prophet (peace be upon him).')} /></p>
</Fold>;
const unchecked = <Fold title={<T t={bi('Sudahkah guru agama menyemaknya?', 'Has a religious teacher checked this?')} />}><p><T t={bi('Belum. Adab, syarat sah solat, gelaran al-Amin dan ejaan Jawi di sini menggunakan fakta asas daripada rujukan umum, tetapi belum disemak oleh guru yang bertauliah. Jika ada perbezaan, ikut guru dan buku teks sekolah.', 'Not yet. The manners, the conditions of solat, the title al-Amin and the Jawi spellings here are basic facts from general references, but no qualified teacher has checked them. If anything differs, follow the school teacher and textbook.')} /></p></Fold>;

export function TamanPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Taman Rama-rama: Pendidikan Islam Tahun 2', url: SITE_URL + tamanPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 2', teaches: beds.map((s) => s.text.ms) };
  return <CurriculumShell path={tamanPath} title={bi('Taman Rama-rama', 'Butterfly Garden')} description={bi('Pendidikan Islam Tahun 2 · KSSR (Semakan 2017)', 'Year 2 Islamic Education · KSSR (2017 revision)')} extraCrumbs={crumbs}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={misiPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke roket', '← Back to the rocket')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Taman Rama-rama"><TamanHub /></section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Kemajuan anak saya', 'My child’s progress')} />}><TamanProgress /><p>{starsNote}</p></Fold>
      {unchecked}
      {leftOut}
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

/** The page of one bed. */
export function TamanPlacePage({ id }: { id: BedId }) {
  const s = beds.find((x) => x.id === id)!;
  return <GamePage id={id} name={s.name} text={s.text} path={s.route} subject={bi('Pendidikan Islam', 'Islamic Education')} crumbs={crumbs} levels={levels[id]} standards={islamStandards} curriculumNote={curriculumNote} starsNote={starsNote} folds={<>{unchecked}{leftOut}</>}><TamanGame id={id} /></GamePage>;
}
