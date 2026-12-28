import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { airLevels, alatLevels, anginLevels, bayangLevels, besarLevels, binaLevels, campurLevels, dskpSains2, haiwanLevels, kebunLevels, litarLevels, scienceStandards, stations, type StationId } from '@/lib/learning/makmal-cipta';
import { bi } from '@/lib/learning/lang';
import { makmalPath, misiPath } from '@/lib/learning/tahun-2';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { GamePage } from '../tahun-2/game-page';
import { Lab, LabProgress } from './lab';
import { StationGame } from './station-game';

const docRef = `${dskpSains2.title} (${dskpSains2.publisher}, ${dskpSains2.edition})`;
const curriculumNote = <T t={bi(`Tajuk dan kod Standard Pembelajaran dirujuk kepada ${docRef}. Aktiviti dan penerangan di sini ialah hasil Zalea Studio sendiri. Ini bukan produk rasmi KPM.`, `Topics and learning-standard codes refer to ${docRef}. English titles are our own translation. The activities and explanations here are Zalea Studio’s own work. This is not an official KPM product.`)} />;
const starsNote = <T t={bi('Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Semuanya disimpan pada peranti ini sahaja, tanpa akaun dan tanpa iklan.', 'Stars are game rewards, not an official mastery level (Tahap Penguasaan). Everything is kept on this device only, with no account and no ads.')} />;
const crumbs = [{ path: misiPath, title: bi('Misi Tahun 2', 'Year 2 Mission') }, { path: makmalPath, title: bi('Sains Tahun 2', 'Year 2 Science') }];
const levels = { alat: alatLevels, besar: besarLevels, haiwan: haiwanLevels, kebun: kebunLevels, bayang: bayangLevels, litar: litarLevels, campur: campurLevels, air: airLevels, angin: anginLevels, bina: binaLevels };

export function MakmalCiptaPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Makmal Cipta: Sains Tahun 2', url: SITE_URL + makmalPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 2', teaches: stations.map((s) => s.text.ms) };
  return <CurriculumShell path={makmalPath} title={bi('Makmal Cipta', 'Inventor’s Lab')} description={bi('Sains Tahun 2 · KSSR (Semakan 2017)', 'Year 2 Science · KSSR (2017 revision)')} extraCrumbs={crumbs}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={misiPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke roket', '← Back to the rocket')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Makmal Cipta"><Lab /></section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Kemajuan anak saya', 'My child’s progress')} />}><LabProgress /><p>{starsNote}</p></Fold>
      <Fold title={<T t={bi('Apa yang ada di makmal ini?', 'What is in the lab?')} />}><p><T t={bi('Sepuluh stesen, tiga tahap setiap satu, untuk semua tajuk Sains Tahun 2. Ini pelengkap, bukan ganti, bagi eksperimen sebenar bersama orang dewasa.', 'Ten stations with three levels each, covering every Year 2 Science topic. They go alongside real experiments with a grown-up, and do not replace them.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

/** The page of one station. */
export function StationPage({ id }: { id: StationId }) {
  const s = stations.find((x) => x.id === id)!;
  return <GamePage id={id} name={s.name} text={s.text} path={s.route} subject={bi('Sains', 'Science')} crumbs={crumbs} levels={levels[id]} standards={scienceStandards} curriculumNote={curriculumNote} starsNote={starsNote}><StationGame id={id} /></GamePage>;
}
