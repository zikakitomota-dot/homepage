import { CurriculumShell, CurriculumActivityList } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { laluanPath, openSubjects, subjects } from '@/lib/learning/laluan';
import { bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { TrainMap } from './train-map';

/** Tahun 1 hub: the Laluan Tahun 1 train map, one station per subject, with the plain activity list folded below. */
export function LaluanPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Laluan Tahun 1', url: SITE_URL + laluanPath, inLanguage: ['ms-MY', 'en'], educationalLevel: 'Tahun 1 (SK)', hasPart: openSubjects.map((s) => ({ '@type': 'LearningResource', name: `${s.world!.name}: ${s.name} Tahun 1`, url: SITE_URL + s.world!.route })) };
  return <CurriculumShell path={laluanPath} title={bi('Laluan Tahun 1', 'Laluan Tahun 1 (Year 1 Line)')}
    description={bi('Pilih stesen dan mula bermain.', 'Choose a station and start playing.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-8 sm:px-6 sm:py-12" aria-label="Laluan Tahun 1"><TrainMap /></section>

    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Senarai semua aktiviti', 'List of all activities')} />}><CurriculumActivityList /></Fold>
      <Fold title={<T t={bi('Subjek mana yang ada?', 'Which subjects are there?')} />}><p><T t={bi(`Tujuh stesen mengikut mata pelajaran teras Tahun 1 Sekolah Kebangsaan dalam Kurikulum Persekolahan 2027 (KP2027): ${subjects.map((s) => s.name).join(', ')}. Dalam Tahap I, sains, seni dan kesihatan diajar dalam Alam dan Manusia. ${openSubjects.length} stesen sudah dibuka; yang lain sedang dibina. Bahasa tambahan yang ditawarkan sekolah tidak disenaraikan.`, `Seven stations follow the Year 1 Sekolah Kebangsaan core subjects in the 2027 school curriculum (KP2027): ${subjects.map((s) => s.name).join(', ')}. In Tahap I, science, arts and health are taught inside Alam dan Manusia. ${openSubjects.length} stations are open; the others are being built. Additional languages offered by schools are not listed.`)} /></p></Fold>
      <Fold title={<T t={bi('Apakah maksud cop dan bintang?', 'What do the stamps and stars mean?')} />}><p><T t={bi('Tiket mendapat cop bagi setiap subjek yang dimainkan. Bintang dan cop ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Pilih aktiviti mengikut kesediaan murid, bukan umur semata-mata.', 'The ticket gets a stamp for each subject played. Stars and stamps are game rewards, not an official mastery level (Tahap Penguasaan). Choose activities by how ready the child is, not by age alone.')} /></p></Fold>
      <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Cop dan bintang dikira daripada kemajuan setiap dunia subjek yang disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun dan tiada iklan.', 'Stamps and stars are counted from each subject world’s progress, which is kept in this browser on this device only. No account and no ads.')} /></p></Fold>
    </GoodToKnow>

    <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
      <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><T t={bi('Koleksi ini bukan penerbitan atau pengesahan rasmi KPM.', 'This collection is not an official KPM publication or endorsement.')} /></p>
    </footer>
  </CurriculumShell>;
}
