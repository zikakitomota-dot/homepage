import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { enName, named } from '@/lib/learning/names';
import { dokumenIslam, jamuanPath, openRooms, pokokPath, rooms, type RoomPlayId } from '@/lib/learning/rumah-pokok';
import { laluanPath } from '@/lib/learning/laluan';
import { bi, type Bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { roomPlays } from '@/lib/learning/pokok-rooms';
import { JamuanGame } from './jamuan-game';
import { RoomGame } from './room-game';
import { TreeMap, TreeParentCorner } from './tree-map';

const crumb = { path: pokokPath, title: bi('Pendidikan Islam', 'Islamic Education') };
const docRef = `${dokumenIslam.title} (${dokumenIslam.publisher}, ${dokumenIslam.edition})`;

/** The same promise on every room: what is left out, and what is kept. */
const leftOut = <Fold title={<T t={bi('Apa yang tiada di sini?', 'What is not here?')} />}><p><T t={bi('Tiada bacaan al-Quran, hadis, doa atau zikir, dan tiada suara komputer. Untuk hukum, sebutan dan bacaan, rujuk guru Pendidikan Islam anak anda.', 'There is no recitation of al-Quran, hadis, doa or zikir, and no computer voice. For rulings, pronunciation and recitation, ask your child’s Islamic Education teacher.')} /></p></Fold>;
const kept = <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Pelita, bintang terbaik dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun dan tiada iklan pada halaman ini.', 'Lanterns, best stars and answer counts are kept in this browser on this device only. No account and no ads on this page.')} /></p></Fold>;
const RoomFolds = ({ note, standards }: { note: Bi; standards: readonly string[] }) => <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
  <Fold title={<T t={bi('Perkara yang baik untuk tahu', 'Good to know')} />}><p><T t={note} /></p></Fold>
  <Fold title={<T t={bi('Rujukan kurikulum (sementara)', 'Curriculum reference (provisional)')} />}><p><T t={bi(`Penjajaran KP2027 ini sementara: ${standards.join(', ')} dalam ${docRef}.`, `This KP2027 alignment is provisional: ${standards.join(', ')} in the ${docRef}.`)} /></p></Fold>
  {leftOut}{kept}
</GoodToKnow>;

const Folds = () => <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
  <Fold title={<T t={bi('Rujukan kurikulum (sementara)', 'Curriculum reference (provisional)')} />}><p><T t={bi(`Penjajaran KP2027 ini sementara. Aktiviti merujuk SP 5.1.3 (makan dan minum secara sopan) dan SP 5.1.4 (bertanggungjawab terhadap ahli keluarga) dalam ${docRef}. Dokumen itu tidak menyenaraikan contoh situasi; situasi, urutan, gambar dan ayat di sini ialah hasil Zalea Studio sendiri.`, `This KP2027 alignment is provisional. The activity refers to SP 5.1.3 (eating and drinking politely) and SP 5.1.4 (being responsible towards family) in the ${docRef}. That document does not list example situations; the situations, the order of steps, the pictures and the wording here are Zalea Studio’s own.`)} /></p></Fold>
  <Fold title={<T t={bi('Apa yang tiada di sini?', 'What is not here?')} />}><p><T t={bi('Tiada bacaan al-Quran, hadis, doa atau zikir, dan tiada suara komputer. Permainan ini melatih adab harian sahaja. Untuk hukum dan bacaan, rujuk guru Pendidikan Islam anak anda.', 'There is no recitation of al-Quran, hadis, doa or zikir, and no computer voice. The game only practises everyday manners. For rulings and recitation, ask your child’s Islamic Education teacher.')} /></p></Fold>
  <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Pelita, bintang terbaik dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun dan tiada iklan pada halaman ini.', 'Lanterns, best stars and answer counts are kept in this browser on this device only. No account and no ads on this page.')} /></p></Fold>
</GoodToKnow>;

const Disclaimer = ({ name }: { name: string }) => <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
  <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><b className="text-foreground"><T t={bi('Penafian.', 'Disclaimer.')} /></b> <T t={bi(`${name} bukan penerbitan atau pengesahan rasmi Kementerian Pendidikan Malaysia (KPM). Pelita dan bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi.`, `${enName(name)} is not an official publication or endorsement of the Ministry of Education Malaysia (KPM). Lanterns and stars are game rewards, not an official mastery level (Tahap Penguasaan).`)} /></p>
</footer>;

const ParentCorner = () => <section className="mx-auto max-w-5xl px-4 pb-4 sm:px-6" aria-labelledby="rp-parent">
  <h2 id="rp-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
  <div className="mt-6"><TreeParentCorner /></div>
</section>;

/** Pendidikan Islam Tahun 1: the Rumah Pokok Kelip world. */
export function TreePage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Rumah Pokok Kelip: Pendidikan Islam Tahun 1', url: SITE_URL + pokokPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', hasPart: openRooms.map((r) => ({ '@type': 'LearningResource', name: r.id === 'akhlak' ? 'Jamuan Kelip' : r.name, url: SITE_URL + r.route })) };
  return <CurriculumShell path={pokokPath} title={named('Rumah Pokok Kelip')} extraCrumbs={[crumb]}
    description={bi('Pendidikan Islam Tahun 1 (SK). Panjat rumah pokok dan nyalakan pelita di setiap bilik. Percuma dan tanpa akaun.', 'Islamic Education for Year 1 (SK). Climb the tree house and light the lantern in every room. Free, with no account.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={laluanPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke Laluan Tahun 1', '← Back to the Year 1 train map')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Rumah Pokok Kelip"><TreeMap /></section>
    <ParentCorner />
    <GoodToKnow title={<T t={bi('Tujuh bilik, tujuh bidang', 'Seven rooms, seven fields')} />}>
      <Fold title={<T t={bi('Mengapa tiga bilik masih ditutup?', 'Why are three rooms still closed?')} />}><p><T t={bi('Akidah, ibadah dan sirah ialah ajaran agama. Bilik itu akan dibuka selepas teksnya disemak oleh guru yang bertauliah.', 'Faith, worship and the life of the Prophet are religious teaching. Those rooms will open once a qualified teacher has checked the text.')} /></p></Fold>
      <Fold title={<T t={bi('Apa ada di setiap bilik?', 'What is in each room?')} />}><ul className="space-y-2">{rooms.map((r) => <li key={r.id}><b><T t={bi(r.name, r.nameEn)} />:</b> <span lang="ms">{r.topics}</span>{!r.route && <> · <T t={bi('akan datang', 'coming soon')} /></>}</li>)}</ul></Fold>
    </GoodToKnow>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>{leftOut}{kept}</GoodToKnow>
    <Disclaimer name="Rumah Pokok Kelip" />
  </CurriculumShell>;
}

/** Dapur Kelip's activity: Jamuan Kelip (Bidang 5.0 Akhlak dan Tasawuf). */
export function JamuanPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Jamuan Kelip', url: SITE_URL + jamuanPath, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'Kesopanan makan dan minum, bertanggungjawab terhadap ahli keluarga' };
  return <CurriculumShell path={jamuanPath} title={named('Jamuan Kelip')} extraCrumbs={[crumb, { path: jamuanPath, title: named('Jamuan Kelip') }]}
    description={bi('Dapur Kelip · Akhlak dan Tasawuf. Sambut tetamu, kongsi kuih dan bantu keluarga.', 'Kelip’s Kitchen · Akhlak dan Tasawuf. Welcome the guests, share the kuih and help the family. The game is in Malay.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Jamuan Kelip"><JamuanGame /></section>
    <ParentCorner />
    <Folds />
    <Disclaimer name="Jamuan Kelip" />
  </CurriculumShell>;
}

/** Beranda Huruf, Tangga Salam or Meja Jawi, from pokok-rooms.ts. */
export function RoomPage({ id }: { id: RoomPlayId }) {
  const room = roomPlays[id];
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: room.name, url: SITE_URL + room.route, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: room.about.ms };
  return <CurriculumShell path={room.route} title={named(room.name)} extraCrumbs={[crumb, { path: room.route, title: named(room.name) }]} description={room.about}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label={room.name}><RoomGame id={id} /></section>
    <ParentCorner />
    <RoomFolds note={room.note} standards={room.standards} />
    <Disclaimer name={room.name} />
  </CurriculumShell>;
}
