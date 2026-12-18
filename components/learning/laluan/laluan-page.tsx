import { CurriculumShell, CurriculumActivityCards } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { laluanPath, openSubjects, subjects } from '@/lib/learning/laluan';
import { bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { TrainMap } from './train-map';

/** Tahun 1 hub: the Laluan Tahun 1 train map, one station per subject, then the plain activity list. */
export function LaluanPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Laluan Tahun 1', url: SITE_URL + laluanPath, inLanguage: ['ms-MY', 'en'], educationalLevel: 'Tahun 1 (SK)', hasPart: openSubjects.map((s) => ({ '@type': 'LearningResource', name: `${s.world!.name}: ${s.name} Tahun 1`, url: SITE_URL + s.world!.route })) };
  return <CurriculumShell path={laluanPath} title={bi('Laluan Tahun 1', 'Laluan Tahun 1 (Year 1 Line)')}
    description={bi('Setiap stesen ialah satu subjek Tahun 1 (SK). Turun di stesen untuk masuk ke dunia subjek itu, main aktivitinya dan kumpul cop tiket.', 'Each station is one Year 1 (SK) subject. Get off at a station to enter that subject’s world, play its activities and collect ticket stamps.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-8 sm:px-6 sm:py-12" aria-label="Laluan Tahun 1"><TrainMap /></section>

    <section className="mx-auto max-w-5xl px-4 pb-4 sm:px-6" aria-labelledby="lt-list">
      <h2 id="lt-list" className="text-3xl font-bold tracking-tight"><T t={bi('Lebih suka senarai?', 'Prefer a list?')} /></h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted-foreground"><T t={bi('Semua aktiviti yang sudah dibuka, mengikut subjek. Setiap dunia subjek ada Sudut ibu bapa dengan kemajuan mengikut kod Standard Pembelajaran (SP).', 'Every activity that is open, by subject. Each subject world has a Parent corner showing progress by learning-standard (SP) code.')} /></p>
      <div className="mt-6"><CurriculumActivityCards /></div>
    </section>

    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Kenapa kereta api?', 'Why a train?')} />}><p><T t={bi('Setiap subjek ialah satu stesen dan setiap subjek mempunyai dunianya sendiri: Bahasa Melayu ialah stesen radio Radio Kata, Matematik ialah Pulau Nombor. Anak memilih stesen sendiri, dan tiket mendapat cop bagi setiap subjek yang dimainkan.', 'Each subject is a station with a world of its own: Bahasa Melayu is the Radio Kata radio station, Matematik is Pulau Nombor (Number Island). Children choose their own station, and the ticket gets a stamp for each subject they play.')} /></p></Fold>
      <Fold title={<T t={bi('Subjek mana yang ada?', 'Which subjects are there?')} />}><p><T t={bi(`Tujuh stesen mengikut mata pelajaran teras Tahun 1 Sekolah Kebangsaan dalam Kurikulum Persekolahan 2027 (KP2027): ${subjects.map((s) => s.name).join(', ')}. Dalam Tahap I, sains, seni dan kesihatan diajar dalam Alam dan Manusia. ${openSubjects.length} stesen sudah dibuka; yang lain sedang dibina.`, `Seven stations follow the Year 1 Sekolah Kebangsaan core subjects in the 2027 school curriculum (KP2027): ${subjects.map((s) => s.name).join(', ')}. In Tahap I, science, arts and health are taught inside Alam dan Manusia. ${openSubjects.length} stations are open; the others are being built.`)} /></p></Fold>
      <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Cop dan bintang dikira daripada kemajuan setiap dunia subjek yang disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun dan tiada iklan.', 'Stamps and stars are counted from each subject world’s progress, which is kept in this browser on this device only. No account and no ads.')} /></p></Fold>
    </GoodToKnow>

    <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
      <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><b className="text-foreground"><T t={bi('Penafian.', 'Disclaimer.')} /></b> <T t={bi('Koleksi ini bukan penerbitan atau pengesahan rasmi Kementerian Pendidikan Malaysia (KPM). Senarai subjek mengikut mata pelajaran teras Tahun 1 Sekolah Kebangsaan di bawah KP2027; bahasa tambahan yang ditawarkan sekolah tidak disenaraikan. Bintang dan cop ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Pilih aktiviti mengikut kesediaan murid, bukan umur semata-mata.', 'This collection is not an official publication or endorsement of the Ministry of Education Malaysia (KPM). The subject list follows the Year 1 Sekolah Kebangsaan core subjects under KP2027; additional languages offered by schools are not listed. Stars and stamps are game rewards, not an official mastery level (Tahap Penguasaan). Choose activities by how ready the child is, not by age alone.')} /></p>
    </footer>
  </CurriculumShell>;
}
