import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { apiLevels, bolaLevels, dskpPJPK2, hartaLevels, hatiLevels, imbangLevels, jagaLevels, lompatLevels, ninjaStandards, rehatLevels, rentakLevels, sihatLevels, stones, storLevels, type StoneId } from '@/lib/learning/kem-ninja';
import { bi } from '@/lib/learning/lang';
import { misiPath, ninjaPath } from '@/lib/learning/tahun-2';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { GamePage } from '../tahun-2/game-page';
import { NinjaGame } from './ninja-game';
import { NinjaHub, NinjaProgress } from './ninja-hub';

const docRef = `${dskpPJPK2.title} (${dskpPJPK2.publisher}, ${dskpPJPK2.edition})`;
const curriculumNote = <T t={bi(`Kod Standard Pembelajaran dirujuk kepada ${docRef}. Tajuk pendek, aktiviti dan cerita di sini ialah hasil Zalea Studio sendiri. Ini bukan produk rasmi KPM.`, `Learning-standard codes refer to ${docRef}. The short titles, activities and stories are Zalea Studio’s own work. This is not an official KPM product.`)} />;
const starsNote = <T t={bi('Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Semuanya disimpan pada peranti ini sahaja, tanpa akaun dan tanpa iklan.', 'Stars are game rewards, not an official mastery level (Tahap Penguasaan). Everything is kept on this device only, with no account and no ads.')} />;
const careNote = <T t={bi('Untuk gerakan sebenar, lapangkan ruang, temani anak dan berhenti jika terasa sakit. Kemahiran air, guling dan imbangan songsang perlu diajar oleh guru atau jurulatih, jadi tiada di sini. Sentuhan selamat, tembakau, alkohol, dadah dan berat badan juga tiada: bincangkan dengan guru atau petugas kesihatan. Halaman ini untuk pembelajaran umum, bukan nasihat perubatan. Jika anak sakit, rujuk doktor. Kecemasan: 999.', 'For real movement, clear some space, stay with your child and stop if anything hurts. Water skills, rolls and upside-down balances need a teacher or coach, so they are not here. Safe touch, tobacco, alcohol, drugs and body weight are not here either: talk to a teacher or health worker. This page is for general learning, not medical advice. If your child is ill, see a doctor. Emergencies: 999.')} />;
const crumbs = [{ path: misiPath, title: bi('Misi Tahun 2', 'Year 2 Mission') }, { path: ninjaPath, title: bi('Jasmani dan Kesihatan Tahun 2', 'Year 2 PE and Health') }];
const levels = { stor: storLevels, api: apiLevels, lompat: lompatLevels, imbang: imbangLevels, bola: bolaLevels, rentak: rentakLevels, harta: hartaLevels, rehat: rehatLevels, hati: hatiLevels, sihat: sihatLevels, jaga: jagaLevels };

export function NinjaPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Kem Ninja: Jasmani dan Kesihatan Tahun 2', url: SITE_URL + ninjaPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 2', teaches: stones.map((s) => s.text.ms) };
  return <CurriculumShell path={ninjaPath} title={bi('Kem Ninja', 'Ninja Camp')} description={bi('Jasmani dan Kesihatan Tahun 2 · KSSR (Semakan 2017)', 'Year 2 PE and Health · KSSR (2017 revision)')} extraCrumbs={crumbs}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={misiPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke roket', '← Back to the rocket')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Kem Ninja"><NinjaHub /></section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Kemajuan anak saya', 'My child’s progress')} />}><NinjaProgress /><p>{starsNote}</p></Fold>
      <Fold title={<T t={bi('Apa yang ada di sini?', 'What is in here?')} />}><p><T t={bi('Sebelas batu, tiga tahap setiap satu: tujuh untuk Pendidikan Jasmani (kod PJ) dan empat untuk Pendidikan Kesihatan (kod PK). Permainan mengajar caranya; gerakan sebenar perlu dibuat di luar skrin.', 'Eleven stones with three levels each: seven for Physical Education (PJ codes) and four for Health Education (PK codes). The games teach how; the real moving happens away from the screen.')} /></p></Fold>
      <Fold title={<T t={bi('Keselamatan dan kesihatan', 'Safety and health')} />}><p>{careNote}</p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

/** The page of one place. */
export function NinjaPlacePage({ id }: { id: StoneId }) {
  const s = stones.find((x) => x.id === id)!;
  return <GamePage id={id} name={s.name} text={s.text} path={s.route} subject={bi('Jasmani dan Kesihatan', 'PE and Health')} crumbs={crumbs} levels={levels[id]} standards={ninjaStandards} curriculumNote={curriculumNote} starsNote={starsNote} care={careNote}><NinjaGame id={id} /></GamePage>;
}
