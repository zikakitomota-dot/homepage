import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { actsLevels, blendLevels, caravanLevels, diaryLevels, drumsLevels, dskpBI2, posterLevels, ringLevels, sarkasStandards, soundsLevels, tents, tourLevels, trunkLevels, type TentId } from '@/lib/learning/big-top';
import { bi } from '@/lib/learning/lang';
import { misiPath, sarkasPath } from '@/lib/learning/tahun-2';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { GamePage } from '../tahun-2/game-page';
import { BigTopGame } from './bigtop-game';
import { BigTopHub, BigTopProgress } from './bigtop-hub';

const docRef = `${dskpBI2.title} (${dskpBI2.publisher}, ${dskpBI2.edition})`;
const curriculumNote = <T t={bi(`Kod Standard Pembelajaran dirujuk kepada ${docRef}. Tajuk pendek, aktiviti, ayat dan cerita di sini ialah hasil Zalea Studio sendiri. Ini bukan produk rasmi KPM.`, `Learning-standard codes refer to ${docRef}. The short titles, activities, sentences and stories are Zalea Studio’s own work. This is not an official KPM product.`)} />;
const starsNote = <T t={bi('Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Semuanya disimpan pada peranti ini sahaja, tanpa akaun dan tanpa iklan. Cerita atau ayat yang dicipta anak tidak disimpan.', 'Stars are game rewards, not an official mastery level (Tahap Penguasaan). Everything is kept on this device only, with no account and no ads. Stories and sentences your child makes up are not saved.')} />;
const crumbs = [{ path: misiPath, title: bi('Misi Tahun 2', 'Year 2 Mission') }, { path: sarkasPath, title: bi('Bahasa Inggeris Tahun 2', 'Year 2 English') }];
const levels = { sounds: soundsLevels, blend: blendLevels, ring: ringLevels, trunk: trunkLevels, acts: actsLevels, caravan: caravanLevels, tour: tourLevels, diary: diaryLevels, poster: posterLevels, drums: drumsLevels };

export function BigTopPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'The Big Top: Bahasa Inggeris Tahun 2', url: SITE_URL + sarkasPath, inLanguage: 'en', isAccessibleForFree: true, educationalLevel: 'Tahun 2', teaches: tents.map((s) => s.text.ms) };
  return <CurriculumShell path={sarkasPath} title={bi('The Big Top', 'The Big Top')} description={bi('Bahasa Inggeris Tahun 2 · KSSR (Semakan 2017)', 'Year 2 English · KSSR (2017 revision)')} extraCrumbs={crumbs}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={misiPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke roket', '← Back to the rocket')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="The Big Top"><BigTopHub /></section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Kemajuan anak saya', 'My child’s progress')} />}><BigTopProgress /><p>{starsNote}</p></Fold>
      <Fold title={<T t={bi('Apa yang ada di sarkas ini?', 'What is in the circus?')} />}><p><T t={bi('Sepuluh khemah, tiga tahap setiap satu: mendengar, fonik, membaca, menulis dan seni bahasa. Bertutur dan tulisan tangan perlu dilatih bersama orang dewasa. Aktivitinya dalam bahasa Inggeris, dan tiada haiwan sebenar dalam sarkas ini.', 'Ten tents with three levels each: listening, phonics, reading, writing and language arts. Speaking and handwriting need practice with a grown-up. The activities are in English, and there are no real animals in this circus.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

/** The page of one place. */
export function BigTopPlacePage({ id }: { id: TentId }) {
  const s = tents.find((x) => x.id === id)!;
  return <GamePage id={id} name={s.name} text={s.text} path={s.route} subject={bi('Bahasa Inggeris', 'English')} crumbs={crumbs} levels={levels[id]} standards={sarkasStandards} curriculumNote={curriculumNote} starsNote={starsNote}><BigTopGame id={id} /></GamePage>;
}
