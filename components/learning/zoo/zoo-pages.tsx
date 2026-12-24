import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { enName, named } from '@/lib/learning/names';
import { bangunSegments, bangunZooPath, corners, dokumenJasmani, movedStandards, zooPath, type CornerDayId } from '@/lib/learning/zoo-gerak-geri';
import { laluanPath } from '@/lib/learning/laluan';
import { bi, type Bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { cornerDays } from '@/lib/learning/zoo-days';
import { BangunZooGame } from './bangun-zoo-game';
import { CornerGame } from './corner-game';
import { ZooMap, ZooParentCorner } from './zoo-map';

const crumb = { path: zooPath, title: bi('Pendidikan Jasmani', 'Physical Education') };
const docRef = `${dokumenJasmani.title} (${dokumenJasmani.publisher}, ${dokumenJasmani.edition})`;
const disclaimer = (name: string) => <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
  <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><b className="text-foreground"><T t={bi('Penafian.', 'Disclaimer.')} /></b> <T t={bi(`${name} bukan penerbitan atau pengesahan rasmi Kementerian Pendidikan Malaysia (KPM). Kod Standard Pembelajaran dirujuk kepada ${docRef}; aktiviti, watak dan gambar ialah hasil Zalea Studio sendiri. Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi.`, `${enName(name)} is not an official publication or endorsement of the Ministry of Education Malaysia (KPM). Learning-standard codes refer to the ${docRef}; the activities, characters and pictures are Zalea Studio’s own. Stars are game rewards, not an official mastery level (Tahap Penguasaan).`)} /></p>
</footer>;
const parentCorner = <section className="mx-auto max-w-5xl px-4 pb-4 sm:px-6" aria-labelledby="zg-parent">
  <h2 id="zg-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
  <div className="mt-6"><ZooParentCorner /></div>
</section>;
const dataFold = <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Haiwan yang sudah bangun, bintang terbaik dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun dan tiada iklan pada halaman ini.', 'The animals already awake, best stars and answer counts are kept in this browser on this device only. No account and no ads on this page.')} /></p></Fold>;

/** What each code is about, in our own words. */
const spText: Record<string, Bi> = {
  'K1.4.2': bi('Meneka haiwan daripada gaya geraknya.', 'Guessing an animal from the way it moves.'),
  'K1.4.1': bi('Mengira tangan dan kaki yang digunakan.', 'Counting the hands and feet used.'),
  'K1.1.7': bi('Arah dan aras: ke tepi, tinggi, rendah.', 'Directions and levels: sideways, high, low.'),
  'K1.1.9': bi('Beza laju dengan perlahan.', 'Telling fast from slow.'),
  'K1.1.10': bi('Gerakan ringan dan berat.', 'Light and heavy movements.'),
  'P1.4.1': bi('Bergerak seperti haiwan.', 'Moving like animals.'),
  'P1.4.2': bi('Mengimbang dengan sebelah kaki.', 'Balancing on one leg.'),
  'P1.1.3': bi('Bergerak ke arah yang ditunjukkan.', 'Moving in the direction shown.'),
  'P1.1.5': bi('Mengawal kelajuan.', 'Controlling speed.'),
  'P1.1.6': bi('Mencuba gerakan ringan dan berat.', 'Trying light and heavy movements.'),
  'P1.3.1': bi('Meniru seperti cermin.', 'Copying like a mirror.'),
  'A1.1.3': bi('Bergerak di ruang yang selamat.', 'Moving in a safe space.'),
  'K1.1.8': bi('Melakar laluan yang diikuti.', 'Tracing the pathway followed.'),
  'K1.2.1': bi('Gerakan yang berpindah tempat, seperti berjalan.', 'Movements that travel, such as walking.'),
  'K1.2.5': bi('Gerakan di tempat sendiri, seperti meregang.', 'Movements on the spot, such as stretching.'),
  'K1.3.1': bi('Kanan dan kiri, macam cermin.', 'Right and left, like a mirror.'),
  'K1.3.3': bi('Menamakan gerakan dalam empat kiraan.', 'Naming the movement in a count of four.'),
  'K2.1.1': bi('Cara membaling ke sasaran.', 'How to throw at a target.'),
  'K2.1.2': bi('Kedudukan tangan semasa menangkap.', 'Where the hands go when catching.'),
  'K2.1.5': bi('Cara menendang bola.', 'How to kick a ball.'),
  'K2.1.6': bi('Tempat menyentuh bola.', 'Where to hit the ball.'),
  'K3.1.1': bi('Gerakan dalam permainan Datuk Harimau.', 'Movements used in Old Tiger.'),
  'K3.1.2': bi('Cara bermain Datuk Harimau dan congkak.', 'How to play Old Tiger and congkak.'),
  'K4.1.1': bi('Jantung dan nafas semasa memanaskan badan.', 'Heart and breathing while warming up.'),
  'K4.1.2': bi('Jantung dan nafas selepas menyejukkan badan.', 'Heart and breathing after cooling down.'),
  'K4.1.4': bi('Menamakan aktiviti memanaskan dan menyejukkan badan.', 'Naming warm-up and cool-down activities.'),
  'K4.1.5': bi('Minum air sebelum, semasa dan selepas.', 'Drinking water before, during and after.'),
  'K4.2.1': bi('Organ yang mengepam darah.', 'The organ that pumps blood.'),
  'P1.2.1': bi('Berjalan dan bergerak dari satu tempat ke tempat lain.', 'Walking and travelling movements.'),
  'P1.2.4': bi('Meregang, menolak dan membongkok.', 'Stretching, pushing and bending.'),
  'P1.3.3': bi('Bergerak dalam empat kiraan.', 'Moving on a count of four.'),
  'P2.1.1': bi('Membaling (di sini, tanpa bola).', 'Throwing (here, without a ball).'),
  'P2.1.2': bi('Menangkap (di sini, tanpa bola).', 'Catching (here, without a ball).'),
  'P2.1.6': bi('Menendang (di sini, tanpa bola).', 'Kicking (here, without a ball).'),
  'P3.1.1': bi('Bermain Datuk Harimau.', 'Playing Old Tiger.'),
  'P4.1.1': bi('Memanaskan badan.', 'Warming up.'),
  'P4.1.2': bi('Menyejukkan badan.', 'Cooling down.'),
  'A1.2.2': bi('Bergerak di ruang yang selamat.', 'Moving in a safe space.'),
  'A3.1.3': bi('Bergerak di ruang yang selamat.', 'Moving in a safe space.'),
};
const codes = (list: readonly string[]) => <ul>{list.map((code) => <li key={code}><b>{code}</b> <T t={spText[code]} /></li>)}</ul>;

/** Pendidikan Jasmani Tahun 1: the Zoo Gerak-Geri world. */
export function ZooPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Zoo Gerak-Geri: Pendidikan Jasmani Tahun 1', url: SITE_URL + zooPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', teaches: corners.map((c) => c.idea.ms), hasPart: corners.map((c) => ({ '@type': 'LearningResource', name: c.name, url: SITE_URL + c.route })) };
  return <CurriculumShell path={zooPath} title={named('Zoo Gerak-Geri')} extraCrumbs={[crumb]} description={bi('Pendidikan Jasmani Tahun 1. Bangun dan bergerak bersama Jojo.', 'Physical Education for Year 1. Get up and move with Jojo.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={laluanPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('Kembali ke peta kereta api', 'Back to the train map')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Zoo Gerak-Geri"><ZooMap /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Apakah tujuh sudut ini?', 'What are the seven corners?')} />}><p><T t={bi('Setiap sudut mengikut satu bahagian dokumen kurikulum, daripada asas pergerakan hingga kecergasan. Semua sudah dibuka.', 'Each corner follows one part of the curriculum document, from basic movement to fitness. All are open.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang tidak ada di sini?', 'What is left out?')} />}><p><T t={bi('Guling, putaran, trampolin, imbangan songsang dan aktiviti air tidak dimasukkan. Pelajari kemahiran itu bersama guru, dengan alatan yang sesuai.', 'Rolls, turns, trampolines, upside-down balances and water skills are not included. Learn those with a teacher and the right equipment.')} /></p></Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer('Zoo Gerak-Geri')}
  </CurriculumShell>;
}

/** The zoo's first open corner: Bangun, Zoo! (1.4 Gimnastik Asas, animal movements and one-leg balance). */
export function BangunZooPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Bangun, Zoo!', url: SITE_URL + bangunZooPath, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'Pergerakan haiwan, imbangan, arah, aras, kelajuan dan daya' };
  return <CurriculumShell path={bangunZooPath} title={named('Bangun, Zoo!')} extraCrumbs={[crumb, { path: bangunZooPath, title: named('Bangun, Zoo!') }]} description={bi('Teka gaya Jojo, kemudian bangun dan tiru.', 'Guess what Jojo is acting out, then get up and copy.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Bangun, Zoo!"><BangunZooGame /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Letakkan skrin di tempat yang mudah dilihat dari jauh. Anak teka haiwan, tiru gerakan Jojo dalam kiraan empat, kemudian jawab satu teka-teki. Satu pagi ada empat haiwan dan satu perarakan.', 'Stand the screen where it can be seen from a distance. Your child guesses the animal, copies Jojo on a count of four, then answers one riddle. A morning has four animals and a parade.')} /></p></Fold>
      <Fold title={<T t={bi('Bagaimana jika anak tidak boleh berdiri?', 'What if my child can’t stand?')} />}><p><T t={bi('Tekan Duduk. Jojo akan duduk dan menunjukkan cara lain bagi setiap gerakan. Anak juga boleh berpegang pada kerusi yang kukuh, buat lebih kecil atau lebih perlahan, atau langkau.', 'Press Duduk (seated). Jojo sits down and shows another way to do each movement. Your child can also hold a sturdy chair, move smaller or slower, or skip.')} /></p></Fold>
      <Fold title={<T t={bi('Adakah halaman ini melihat anak saya?', 'Does this page watch my child?')} />}><p><T t={bi('Tidak. Kamera dan mikrofon tidak digunakan. Halaman ini tidak tahu sama ada anak bergerak atau betul caranya. Bintang adalah untuk tekaan dan teka-teki sahaja.', 'No. The camera and microphone are never used. The page cannot tell whether your child moved, or how well. Stars are only for the guesses and riddles.')} /></p></Fold>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}>
        <p><T t={bi('Dijawab pada skrin:', 'Answered on screen:')} /></p>{codes(bangunSegments.flatMap((s) => s.standards))}
        <p><T t={bi('Dicuba dengan badan, tidak disemak:', 'Tried by moving, not checked:')} /></p>{codes(movedStandards)}
      </Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer('Bangun, Zoo!')}
  </CurriculumShell>;
}

/** One of the six other corners, built from zoo-days.ts. */
export function CornerPage({ id }: { id: CornerDayId }) {
  const d = cornerDays[id];
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: d.name, url: SITE_URL + d.route, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: corners.find((c) => c.id === id)!.idea.ms };
  return <CurriculumShell path={d.route} title={named(d.name)} extraCrumbs={[crumb, { path: d.route, title: named(d.name) }]} description={d.about}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label={d.name}><CornerGame id={id} /></section>
    {parentCorner}
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Perkara yang baik untuk tahu', 'Good to know')} />}>
        {d.note && <p><T t={d.note} /></p>}
        <p><T t={bi('Tidak boleh berdiri? Tekan Duduk untuk cara lain. Boleh juga buat lebih kecil, lebih perlahan, atau langkau.', 'Can’t stand? Press Duduk (seated) for another way. Your child can also move smaller, slower, or skip.')} /></p>
        <p><T t={bi('Tiada kamera atau mikrofon. Halaman ini tidak tahu sama ada anak bergerak; bintang untuk soalan sahaja.', 'No camera or microphone. The page cannot tell whether your child moved; stars are for the questions only.')} /></p>
      </Fold>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}>
        <p><T t={bi('Dijawab pada skrin:', 'Answered on screen:')} /></p>{codes(d.answered)}
        <p><T t={bi('Dicuba dengan badan, tidak disemak:', 'Tried by moving, not checked:')} /></p>{codes(d.moved)}
      </Fold>
      {dataFold}
    </GoodToKnow>
    {disclaimer(d.name)}
  </CurriculumShell>;
}
