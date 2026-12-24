import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { enName, named } from '@/lib/learning/names';
import { dokumenMoral, gebuPath, places, sekolahTopiPath, stops, type DayPlaceId } from '@/lib/learning/pekan-gebu';
import { laluanPath } from '@/lib/learning/laluan';
import { bi, type Bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { GebuMap, GebuParentCorner } from './gebu-map';
import { DayGame } from './day-game';
import { SekolahTopiGame } from './sekolah-topi-game';
import { dayPlaces } from '@/lib/learning/gebu-days';

const crumb = { path: gebuPath, title: bi('Pendidikan Moral', 'Moral Education') };
const docRef = `${dokumenMoral.title} (${dokumenMoral.publisher}, ${dokumenMoral.edition})`;
const disclaimer = (name: string) => <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
  <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><b className="text-foreground"><T t={bi('Penafian.', 'Disclaimer.')} /></b> <T t={bi(`${name} bukan penerbitan atau pengesahan rasmi Kementerian Pendidikan Malaysia (KPM). Kod Standard Pembelajaran dirujuk kepada ${docRef}; aktiviti, watak dan gambar ialah hasil Zalea Studio sendiri. Butang dan bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi.`, `${enName(name)} is not an official publication or endorsement of the Ministry of Education Malaysia (KPM). Learning-standard codes refer to the ${docRef}; the activities, characters and pictures are Zalea Studio’s own. Buttons and stars are game rewards, not an official mastery level (Tahap Penguasaan).`)} /></p>
</footer>;
/** Provisional, as for the other subjects: matched by us against the final document, not yet reviewed by a teacher. */
const provisional = <p><T t={bi('Penjajaran ini masih sementara: kami memadankannya dengan Dokumen Kurikulum KP2027, tetapi guru Pendidikan Moral belum menyemaknya.', 'This alignment is provisional: we matched it to the KP2027 curriculum document, but a Moral Education teacher has not reviewed it yet.')} /></p>;
const parentCorner = <section className="mx-auto max-w-5xl px-4 pb-4 sm:px-6" aria-labelledby="pg-parent">
  <h2 id="pg-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
  <div className="mt-6"><GebuParentCorner /></div>
</section>;
const dataFold = <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Butang, bintang terbaik dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Pilihan perasaan tidak disimpan. Tiada akaun dan tiada iklan pada halaman ini.', 'Buttons, best stars and answer counts are kept in this browser on this device only. The feelings your child picks are not kept. No account and no ads on this page.')} /></p></Fold>;

/** Pendidikan Moral Tahun 1: the Pekan Gebu world. */
export function GebuPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Pekan Gebu: Pendidikan Moral Tahun 1', url: SITE_URL + gebuPath, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', teaches: places.map((p) => p.area), hasPart: places.map((p) => ({ '@type': 'LearningResource', name: p.name, url: SITE_URL + p.route })) };
  return <CurriculumShell path={gebuPath} title={named('Pekan Gebu')} extraCrumbs={[crumb]} description={bi('Pendidikan Moral Tahun 1. Buat baik, jadi lebih gebu!', 'Moral Education for Year 1. Be kind and grow fluffier!')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={laluanPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('Kembali ke peta kereta api', 'Back to the train map')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Pekan Gebu"><GebuMap /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Apakah lima tempat ini?', 'What are the five places?')} />}><p><T t={bi('Satu tempat untuk setiap Bidang Pembelajaran dalam dokumen kurikulum: diri, keluarga, sekolah, pergaulan dan negara. Kelima-limanya sudah dibuka.', 'One place for each learning area in the curriculum document: myself, family, school, getting along with others, and country. All five are open.')} /></p>{provisional}</Fold>
      <Fold title={<T t={bi('Siapa yang belajar Pendidikan Moral?', 'Who takes Moral Education?')} />}><p><T t={bi('Di sekolah, subjek ini untuk murid bukan beragama Islam. Permainan di sini tidak mengajar mana-mana agama dan boleh dimainkan oleh semua kanak-kanak.', 'At school, this subject is for pupils who are not Muslim. The games here do not teach any religion, and every child is welcome to play.')} /></p></Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer('Pekan Gebu')}
  </CurriculumShell>;
}

/** The town's first place: Sekolah Topi (3.0 Hubungan Saya dengan Sekolah). */
export function SekolahTopiPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Sekolah Topi', url: SITE_URL + sekolahTopiPath, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: stops.map((s) => s.name.ms) };
  return <CurriculumShell path={sekolahTopiPath} title={named('Sekolah Topi')} extraCrumbs={[crumb, { path: sekolahTopiPath, title: named('Sekolah Topi') }]} description={bi('Fikir, buat dan rasa. Tolong Moli sepanjang hari di sekolah.', 'Think, do and feel. Help Moli through a day at school.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Sekolah Topi"><SekolahTopiGame /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Satu hari ada empat bahagian. Setiap satu bermula dengan memilih tindakan, diikuti tugas kecil dan soalan perasaan. Jika pilihan kurang sesuai, anak melihat apa yang berlaku dan mencuba cara lain. Tiada suara, jadi bacakan ayat bersama-sama jika perlu.', 'One day has four parts. Each starts with choosing what to do, then a small job and a question about feelings. After an unhelpful choice, your child sees what happens next and tries another way. There is no voice, so read the sentences together if needed.')} /></p></Fold>
      <Fold title={<T t={bi('Ada jawapan perasaan yang salah?', 'Can a feeling be wrong?')} />}><p><T t={bi('Tidak. Semua perasaan dan semua cara menyapa diterima. Tanya anak, “Kenapa kamu rasa begitu?”', 'No. Every feeling and every way of greeting is accepted. Ask your child, “What makes you feel that way?”')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}>
        <ul>{stops.map((s) => <li key={s.id}><b>SP {s.standards.join(', ')}</b> <T t={s.name} /></li>)}</ul>
        <p><T t={bi('Bagi setiap bahagian, anak memilih cara yang baik dan menyatakan perasaan. SP yang meminta murid melakukannya sendiri (3.1.3, 3.2.3, 3.3.3 dan 3.4.3) perlu diamalkan di sekolah. “Misi sebenar” pada akhir permainan boleh menjadi permulaan.', 'In each part, your child picks a good way to act and says how it feels. The standards that ask pupils to do it for real (3.1.3, 3.2.3, 3.3.3 and 3.4.3) need practice at school. The “Misi sebenar” (real mission) at the end is a good start.')} /></p>
        {provisional}
      </Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer('Sekolah Topi')}
  </CurriculumShell>;
}

/** What each of the other places is about, for its page. */
const dayText: Record<DayPlaceId, { about: Bi; note: Bi }> = {
  cermin: { about: bi('Kenali diri, jaga kebersihan, urus masa dan belanja dengan hemat.', 'Know yourself, keep clean, use time well and spend wisely.'), note: bi('Permainan tidak meminta nama, umur atau maklumat sebenar anak. Warna dan kesukaan yang dipilih pada cermin tidak disimpan. Berbual tentang nama dan umur bersama-sama di rumah.', 'The game never asks for your child’s real name, age or details. The colour and hobby picked at the mirror are not kept. Talk about names and ages together at home.') },
  rumah: { about: bi('Kongsi kerja, sayangi dan hormati ahli keluarga.', 'Share the chores, and love and respect your family.'), note: bi('Dalam permainan ini, sesiapa sahaja boleh membuat mana-mana kerja rumah. Amalan keluarga ditunjukkan secara umum: tiada agama dinamakan, semua jawapan diterima dan pilihan anak tidak disimpan. Ganti watak “Ibu” dan “Ayah” dengan sesiapa yang menjaga anak anda.', 'In this game, anyone can do any chore. Family practices are shown in general: no religion is named, every answer is accepted and your child’s picks are not kept. Swap “Ibu” (mum) and “Ayah” (dad) for whoever looks after your child.') },
  taman: { about: bi('Bercakap sopan, sayangi haiwan dan guna peranti dengan baik.', 'Speak politely, care for animals and use devices well.'), note: bi('Ajar anak supaya tidak menyentuh haiwan yang tidak dikenali, dan minta izin sebelum menggunakan peranti. Tetapkan masa bersama-sama.', 'Teach your child not to touch animals they don’t know, and to ask before using a device. Set the time limit together.') },
  dataran: { about: bi('Jahit selimut Malaysia: banyak bangsa, bahasa, budaya dan kepercayaan.', 'Sew the Malaysia quilt: many peoples, languages, cultures and beliefs.'), note: bi('Senarai ini hanya beberapa contoh; Malaysia mempunyai banyak lagi kaum, bahasa, budaya dan kepercayaan. Permainan menamakan tempat ibadat tetapi tidak mengajar mana-mana agama. Tambah contoh daripada keluarga dan kawan anda sendiri.', 'These are only a few examples; Malaysia has many more peoples, languages, cultures and beliefs. The game names places of worship but does not teach any religion. Add examples from your own family and friends.') },
};

/** One of the other four places: a day with Moli, built from gebu-days.ts. */
export function DayPlacePage({ id }: { id: DayPlaceId }) {
  const day = dayPlaces[id], place = places.find((p) => p.id === id)!, text = dayText[id], real = day.stops.map((s) => s.real);
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: day.name, url: SITE_URL + place.route, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: day.stops.map((s) => s.name.ms) };
  return <CurriculumShell path={place.route} title={named(day.name)} extraCrumbs={[crumb, { path: place.route, title: named(day.name) }]} description={text.about}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label={day.name}><DayGame id={id} /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Perkara yang baik untuk tahu', 'Good to know')} />}><p><T t={text.note} /></p><p><T t={bi('Tiada suara, jadi bacakan ayat bersama-sama jika perlu. Semua perasaan diterima.', 'There is no voice, so read the sentences together if needed. Every feeling is accepted.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}>
        <ul>{day.stops.map((s) => <li key={s.id}><b>SP {s.standards.join(', ')}</b> <T t={s.name} /></li>)}</ul>
        <p><T t={bi(`SP yang meminta murid melakukannya sendiri (${real.join(', ')}) perlu diamalkan di rumah dan sekolah. “Misi sebenar” pada akhir permainan boleh menjadi permulaan.`, `The standards that ask pupils to do it for real (${real.join(', ')}) need practice at home and school. The “Misi sebenar” (real mission) at the end is a good start.`)} /></p>
        {provisional}
      </Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer(day.name)}
  </CurriculumShell>;
}
