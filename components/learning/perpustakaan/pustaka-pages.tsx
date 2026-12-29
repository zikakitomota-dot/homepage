import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { ayatLevels, books, ceritaLevels, dengarLevels, dskpBM2, ejaLevels, imbuhanLevels, namaLevels, pantunLevels, pustakaStandards, sifatLevels, tugasLevels, tulisLevels, type BookId } from '@/lib/learning/perpustakaan';
import { bi } from '@/lib/learning/lang';
import { misiPath, pustakaPath } from '@/lib/learning/tahun-2';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { GamePage } from '../tahun-2/game-page';
import { PustakaGame } from './pustaka-game';
import { PustakaHub, PustakaProgress } from './pustaka-hub';

const docRef = `${dskpBM2.title} (${dskpBM2.publisher}, ${dskpBM2.edition})`;
const curriculumNote = <T t={bi(`Kod Standard Pembelajaran dirujuk kepada ${docRef}. Tajuk pendek, aktiviti, ayat dan cerita di sini ialah hasil Zalea Studio sendiri. Ini bukan produk rasmi KPM.`, `Learning-standard codes refer to ${docRef}. The short titles, activities, sentences and stories are Zalea Studio’s own work. This is not an official KPM product.`)} />;
const starsNote = <T t={bi('Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Semuanya disimpan pada peranti ini sahaja, tanpa akaun dan tanpa iklan. Cerita atau ayat yang dicipta anak tidak disimpan.', 'Stars are game rewards, not an official mastery level (Tahap Penguasaan). Everything is kept on this device only, with no account and no ads. Stories and sentences your child makes up are not saved.')} />;
const crumbs = [{ path: misiPath, title: bi('Misi Tahun 2', 'Year 2 Mission') }, { path: pustakaPath, title: bi('Bahasa Melayu Tahun 2', 'Year 2 Malay Language') }];
const levels = { dengar: dengarLevels, eja: ejaLevels, nama: namaLevels, sifat: sifatLevels, tugas: tugasLevels, imbuhan: imbuhanLevels, ayat: ayatLevels, cerita: ceritaLevels, pantun: pantunLevels, tulis: tulisLevels };

export function PustakaPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Perpustakaan Ajaib: Bahasa Melayu Tahun 2', url: SITE_URL + pustakaPath, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 2', teaches: books.map((s) => s.text.ms) };
  return <CurriculumShell path={pustakaPath} title={bi('Perpustakaan Ajaib', 'Magic Library')} description={bi('Bahasa Melayu Tahun 2 · KSSR (Semakan 2017)', 'Year 2 Malay Language · KSSR (2017 revision)')} extraCrumbs={crumbs}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={misiPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke roket', '← Back to the rocket')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Perpustakaan Ajaib"><PustakaHub /></section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Kemajuan anak saya', 'My child’s progress')} />}><PustakaProgress /><p>{starsNote}</p></Fold>
      <Fold title={<T t={bi('Apa yang ada di perpustakaan ini?', 'What is in the library?')} />}><p><T t={bi('Sepuluh buku, tiga tahap setiap satu: mendengar, membaca, menulis, seni bahasa dan tatabahasa. Bertutur, tulisan tangan dan nyanyian perlu dilatih bersama orang dewasa. Aktivitinya dalam Bahasa Melayu.', 'Ten books with three levels each: listening, reading, writing, language arts and grammar. Speaking, handwriting and singing need practice with a grown-up. The activities are in Malay.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

/** The page of one place. */
export function PustakaPlacePage({ id }: { id: BookId }) {
  const s = books.find((x) => x.id === id)!;
  return <GamePage id={id} name={s.name} text={s.text} path={s.route} subject={bi('Bahasa Melayu', 'Malay Language')} crumbs={crumbs} levels={levels[id]} standards={pustakaStandards} curriculumNote={curriculumNote} starsNote={starsNote}><PustakaGame id={id} /></GamePage>;
}
