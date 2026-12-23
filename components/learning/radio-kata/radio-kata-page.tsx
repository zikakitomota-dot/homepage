import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { named } from '@/lib/learning/names';
import { bahasaMelayuPath, curriculumActivities } from '@/lib/learning/curriculum';
import { dokumenKurikulumBM, radioRooms } from '@/lib/learning/radio-kata';
import { beritaPath } from '@/lib/learning/bilik-berita';
import { posterPath } from '@/lib/learning/studio-poster';
import { konsertPath } from '@/lib/learning/pentas-konsert';
import { laluanPath } from '@/lib/learning/laluan';
import Link from 'next/link';
import { bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { RadioKataParentCorner, RadioKataStation } from './radio-kata';

const docRef = `${dokumenKurikulumBM.title} (${dokumenKurikulumBM.publisher}, ${dokumenKurikulumBM.edition}, ISBN ${dokumenKurikulumBM.isbn})`;

/** Bahasa Melayu Tahun 1 (SK) as one world: the Radio Kata station, its parent corner and the notes. */
export function RadioKataPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Radio Kata: Bahasa Melayu Tahun 1', url: SITE_URL + bahasaMelayuPath, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', teaches: radioRooms.map((r) => r.area.ms), hasPart: [...curriculumActivities.map((a) => ({ '@type': 'LearningResource', name: a.title, url: SITE_URL + a.route })), { '@type': 'LearningResource', name: 'Bilik Berita', url: SITE_URL + beritaPath }, { '@type': 'LearningResource', name: 'Studio Poster', url: SITE_URL + posterPath }, { '@type': 'LearningResource', name: 'Pentas Konsert', url: SITE_URL + konsertPath }] };
  return <CurriculumShell path={bahasaMelayuPath} title={named('Radio Kata')}
    description={bi('Bahasa Melayu Tahun 1 (SK). Jadi DJ cilik di stesen radio kanak-kanak: setiap bilik melatih satu kemahiran bahasa. Percuma dan tanpa akaun.', 'Year 1 Malay Language (SK). Be a junior DJ at a children’s radio station: each room practises one language skill. Free, with no account.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={laluanPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke Laluan Tahun 1', '← Back to the Year 1 train map')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Radio Kata"><RadioKataStation /></section>

    <section className="mx-auto max-w-5xl px-4 pb-4 sm:px-6" aria-labelledby="rk-parent">
      <h2 id="rk-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted-foreground"><T t={bi('Kemajuan mengikut kemahiran dan Standard Pembelajaran (SP) yang dilatih. Bahan A4 ada di halaman setiap aktiviti.', 'Progress by skill area and the learning standards (SP) practised. Each activity page has an A4 printable.')} /></p>
      <div className="mt-6"><RadioKataParentCorner /></div>
    </section>

    <GoodToKnow title={<T t={bi('Maklumat lanjut', 'Good to know')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Anak memilih bilik yang lampunya menyala. Setiap bilik ialah satu kemahiran Bahasa Melayu. Jawapan mendengar dan membaca disemak secara interaktif; latihan bertutur dan bacaan kuat dilakukan secara lisan, dan sebutan tidak dinilai secara automatik.', 'Your child picks a room with its light on. Each room is one Malay Language skill. Listening and reading answers are checked interactively; speaking and reading aloud are done out loud, and pronunciation is not marked automatically.')} /></p><p><T t={bi('Aktiviti untuk murid kekal dalam Bahasa Melayu kerana ia mengajar Bahasa Melayu. Butang BM / EN di atas hanya menukar teks untuk ibu bapa dan guru.', 'The children’s activities stay in Malay Language because they teach Malay Language. The BM / EN switch above changes only the text for parents and teachers.')} /></p></Fold>
      <Fold title={<T t={bi('Adakah ini mengikut KP2027?', 'Does this follow KP2027?')} />}><p><T t={bi(`Lima bilik mengikut bidang dalam ${docRef}: 1.0 Kemahiran Mendengar, 2.0 Kemahiran Bertutur, 3.0 Kemahiran Membaca, 4.0 Kemahiran Menulis dan Aspek Seni Bahasa. Aktiviti dan penerangan ialah hasil Zalea Studio sendiri.`, `The five rooms follow the areas in ${docRef}: 1.0 Listening, 2.0 Speaking, 3.0 Reading, 4.0 Writing and the Language Arts aspect. The activities and explanations are Zalea Studio’s own work.`)} /></p><p><T t={bi('Bintang dan sesi ialah ganjaran permainan, bukan Tahap Penguasaan rasmi.', 'Stars and sessions are game rewards, not an official mastery level (Tahap Penguasaan).')} /></p></Fold>
      <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Keputusan dan catatan latihan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun, nama, umur, mikrofon atau rakaman suara, dan tiada iklan pada halaman ini.', 'Results and practice notes are kept in this browser on this device only. No account, name, age, microphone or voice recording, and no ads on this page.')} /></p></Fold>
    </GoodToKnow>

    <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
      <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><b className="text-foreground"><T t={bi('Penafian.', 'Disclaimer.')} /></b> <T t={bi('Radio Kata bukan penerbitan atau pengesahan rasmi Kementerian Pendidikan Malaysia (KPM). Kod Standard Pembelajaran dirujuk kepada Dokumen Kurikulum Bahasa Melayu SK Tahun 1 (KP2027); huraian ialah penerangan aktiviti kami sendiri, bukan petikan rasmi. Bintang dan sesi ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Pilih aktiviti mengikut kesediaan murid, bukan umur semata-mata.', 'Word Radio is not an official publication or endorsement of the Ministry of Education Malaysia (KPM). Learning-standard codes refer to the Dokumen Kurikulum Bahasa Melayu SK Tahun 1 (KP2027); descriptions explain our own activities and are not official quotations. Stars and sessions are game rewards, not an official mastery level (Tahap Penguasaan). Choose activities by how ready the child is, not by age alone.')} /></p>
    </footer>
  </CurriculumShell>;
}
