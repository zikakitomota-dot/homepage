import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { enName, named } from '@/lib/learning/names';
import { alamPath, dokumenAlam, klinikCeriaPath, klinikSegments, openPlaces, places, tamanAlamPath, tamanSegments, type Segment } from '@/lib/learning/alam-manusia';
import { laluanPath } from '@/lib/learning/laluan';
import { bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { KampungMap, KampungParentCorner } from './kampung-map';
import { KlinikCeriaGame } from './klinik-ceria-game';
import { TamanAlamGame } from './taman-alam-game';

const crumb = { path: alamPath, title: bi('Alam dan Manusia', 'Nature and People') };
const docRef = `${dokumenAlam.title} (${dokumenAlam.publisher}, ${dokumenAlam.edition})`;
const disclaimer = (name: string) => <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
  <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><b className="text-foreground"><T t={bi('Penafian.', 'Disclaimer.')} /></b> <T t={bi(`${name} bukan penerbitan atau pengesahan rasmi Kementerian Pendidikan Malaysia (KPM). Tema dan kod Standard Pembelajaran dirujuk kepada ${docRef}; aktiviti, watak dan gambar ialah hasil Zalea Studio sendiri. Lencana dan bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Pilih aktiviti mengikut kesediaan murid, bukan umur semata-mata.`, `${enName(name)} is not an official publication or endorsement of the Ministry of Education Malaysia (KPM). Themes and learning-standard codes refer to the ${docRef}; the activities, characters and pictures are Zalea Studio’s own. Badges and stars are game rewards, not an official mastery level (Tahap Penguasaan). Choose activities by how ready the child is, not by age alone.`)} /></p>
</footer>;

const spText: Record<string, { ms: string; en: string }> = {
  'SP 2.1.1': { ms: 'Menyatakan cara menjaga kesihatan diri.', en: 'Naming ways to stay healthy.' },
  'SP 2.1.2': { ms: 'Mengaitkan gosok gigi, potong kuku dan mandi dengan kepentingannya.', en: 'Linking brushing teeth, cutting nails and bathing to why they matter.' },
  'SP 2.1.3': { ms: 'Menunjuk cara menjaga kebersihan diri, di sini mencuci tangan.', en: 'Showing how to keep clean, here by washing hands.' },
  'SP 2.1.7': { ms: 'Menyatakan tiga hidangan makan utama.', en: 'Naming the three main meals.' },
  'SP 2.1.8': { ms: 'Menyatakan kepentingan hidangan makan utama.', en: 'Saying why main meals matter.' },
  'SP 2.1.9': { ms: 'Merancang menu untuk sehari.', en: 'Planning a menu for the day.' },
  'SP 2.1.13': { ms: 'Memilih postur yang betul semasa menulis, menyanyi Negaraku dan mengambil barang.', en: 'Choosing good posture for writing, singing Negaraku and picking things up.' },
  'SP 2.1.14': { ms: 'Menyatakan kepentingan tidur dan rehat yang cukup.', en: 'Saying why enough sleep and rest matter.' },
  'SP 4.1.1': { ms: 'Mengenal pasti benda hidup dan benda bukan hidup.', en: 'Telling living and non-living things apart.' },
  'SP 4.1.2': { ms: 'Membandingkan ciri benda hidup dan benda bukan hidup, contohnya bernafas dan membesar.', en: 'Comparing the features of living and non-living things, such as breathing and growing.' },
  'SP 4.1.3': { ms: 'Mengenal pasti keperluan asas manusia, haiwan dan tumbuhan.', en: 'Naming the basic needs of people, animals and plants.' },
  'SP 4.1.5': { ms: 'Mengaitkan keperluan asas dengan kepentingannya, contohnya udara untuk bernafas.', en: 'Linking each basic need to why it matters, such as air for breathing.' },
  'SP 4.1.7': { ms: 'Mengenal pasti kehendak, contohnya mainan dan telefon pintar.', en: 'Recognising wants, such as toys and smartphones.' },
  'SP 4.1.8': { ms: 'Membezakan keperluan asas dengan kehendak.', en: 'Telling basic needs and wants apart.' },
  'SP 4.1.15': { ms: 'Mengenal pasti perasaan berdasarkan situasi.', en: 'Naming a feeling from a situation.' },
  'SP 4.1.16': { ms: 'Memilih cara mengurus perasaan dalam situasi itu.', en: 'Choosing a way to manage the feeling in that situation.' },
};

/** "A", "A dan B", "A, B dan C". */
const list = (names: string[], and: string) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${and} ${names[names.length - 1]}`);
const openNow = bi(`Sudah dibuka: ${list(openPlaces.map((p) => p.name), 'dan')}. Tempat lain sedang dibina.`, `Open now: ${list(openPlaces.map((p) => p.nameEn), 'and')}. The other places are being built.`);

const Skills = ({ segments }: { segments: readonly Segment[] }) => <section className="mx-auto max-w-5xl px-4 pb-6 sm:px-6" aria-labelledby="ka-skills">
  <h2 id="ka-skills" className="text-3xl font-bold tracking-tight"><T t={bi('Apa yang dilatih', 'What it practises')} /></h2>
  <div className="mt-6 grid gap-4 sm:grid-cols-3">{segments.map((s) => <article key={s.id} className="rounded-2xl bg-card p-5">
    <h3 className="text-xl font-bold"><T t={s.name} /></h3>
    <ul className="mt-3 space-y-2 text-sm leading-6">{s.standards.map((code) => <li key={code}><b>{code}</b> <T t={bi(spText[code].ms, spText[code].en)} /></li>)}</ul>
  </article>)}</div>
</section>;

/** Alam dan Manusia Tahun 1: the Kampung Adiwira world. */
export function KampungPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Kampung Adiwira: Alam dan Manusia Tahun 1', url: SITE_URL + alamPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', teaches: places.map((p) => p.themeName), hasPart: openPlaces.map((p) => ({ '@type': 'LearningResource', name: p.name, url: SITE_URL + p.route })) };
  return <CurriculumShell path={alamPath} title={named('Kampung Adiwira')} extraCrumbs={[crumb]}
    description={bi('Alam dan Manusia: Pembelajaran Bersepadu Tahun 1 (SK). Jalan-jalan di kampung, singgah di enam tempat dan kumpul lencana untuk jadi adiwira cilik. Percuma dan tanpa akaun.', 'Nature and People, integrated learning for Year 1 (SK). Walk round the village, stop at six places and collect badges to become a little superhero. Free, with no account.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={laluanPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke Laluan Tahun 1', '← Back to the Year 1 train map')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Kampung Adiwira"><KampungMap /></section>

    <section className="mx-auto max-w-5xl px-4 pb-6 sm:px-6" aria-labelledby="ka-places">
      <h2 id="ka-places" className="text-3xl font-bold tracking-tight"><T t={bi('Enam tempat, enam tema', 'Six places, six themes')} /></h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted-foreground"><T t={bi('Setiap tempat mengikut satu tema Alam dan Manusia Tahun 1.', 'Each place follows one Nature and People Year 1 theme.')} /> <T t={openNow} /></p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{places.map((p) => <article key={p.id} className="flex flex-col rounded-2xl bg-card p-5">
        <p className="text-sm font-semibold text-muted-foreground"><T t={bi(`Tema ${p.theme} · ${p.themeName}`, `Theme ${p.theme} · ${p.themeNameEn}`)} /></p>
        <h3 className="mt-1 text-xl font-bold"><T t={bi(p.name, p.nameEn)} /></h3>
        <p className="mt-2 flex-1 text-sm leading-6"><T t={p.idea} /></p>
        {p.route ? <Link href={p.route} className="mt-4 inline-flex min-h-[48px] items-center justify-center self-start rounded-lg bg-primary px-5 font-bold text-primary-foreground hover:bg-primary/90"><T t={bi(`Main ${p.name} →`, `Play ${p.nameEn} →`)} /></Link> : <p className="mt-4 text-sm font-semibold text-muted-foreground"><T t={bi('Akan datang', 'Coming soon')} /></p>}
      </article>)}</div>
    </section>

    <section className="mx-auto max-w-5xl px-4 pb-4 sm:px-6" aria-labelledby="ka-parent">
      <h2 id="ka-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted-foreground"><T t={bi('Kemajuan mengikut tema dan Standard Pembelajaran (SP) yang dilatih.', 'Progress by theme and the learning standards (SP) practised.')} /></p>
      <div className="mt-6"><KampungParentCorner /></div>
    </section>

    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Apakah Alam dan Manusia?', 'What is Nature and People (Alam dan Manusia)?')} />}><p><T t={bi('Dalam KP2027, murid Tahap I mempelajari sains, seni dan kesihatan secara bersepadu dalam satu mata pelajaran mengikut enam tema. Kampung Adiwira mempunyai satu tempat bagi setiap tema, dan tema terakhir, Adiwira Cilik, menggabungkan semuanya.', 'Under KP2027, Tahap I pupils learn science, arts and health together in one subject, organised into six themes. Superhero Village has one place per theme, and the last theme, Adiwira Cilik (Little Superheroes), brings them all together.')} /></p></Fold>
      <Fold title={<T t={bi('Lebih banyak di luar skrin', 'More away from the screen')} />}><p><T t={bi('Subjek ini banyak menggunakan seni, kraf, nyanyian dan projek. Misi di skrin pendek sahaja; setiap misi berakhir dengan cadangan aktiviti di rumah atau di luar.', 'This subject uses a lot of art, craft, singing and projects. The screen missions are short, and each one ends with an idea to try at home or outdoors.')} /></p></Fold>
      <Fold title={<T t={bi('Tema Kekal Selamat', 'The Staying Safe theme')} />}><p><T t={bi('Apabila Balai Keselamatan dibuka, bahagian tentang sentuhan selamat akan menjadi panduan pendek untuk ibu bapa, dibuat bersama anak, bukan permainan.', 'When the Safety Station opens, the part about safe touch will be a short guide for parents to go through with their child, not a game.')} /></p></Fold>
      <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Lencana, bilangan misi dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun dan tiada iklan pada halaman ini.', 'Badges, mission counts and answer counts are kept in this browser on this device only. No account and no ads on this page.')} /></p></Fold>
    </GoodToKnow>
    {disclaimer('Kampung Adiwira')}
  </CurriculumShell>;
}

/** Kampung Adiwira place 4: Taman Alam (Tema 4.0 Indahnya Alam). */
export function TamanAlamPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Taman Alam', url: SITE_URL + tamanAlamPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'Benda hidup dan bukan hidup, keperluan asas dan kehendak, perasaan' };
  return <CurriculumShell path={tamanAlamPath} title={bi('Taman Alam', 'Nature Park')} extraCrumbs={[crumb, { path: tamanAlamPath, title: bi('Taman Alam', 'Nature Park') }]}
    description={bi('Kampung Adiwira · Tema 4.0 Indahnya Alam. Isih benda hidup dan bukan hidup, pilih keperluan asas dan kehendak, kemudian kenal dan urus perasaan.', 'Superhero Village · Theme 4.0 Beautiful Nature. Sort living and non-living things, pick basic needs and wants, then name and manage feelings.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Taman Alam"><TamanAlamGame /></section>

    <Skills segments={tamanSegments} />

    <section className="mx-auto max-w-5xl px-4 pb-4 sm:px-6" aria-labelledby="ka-parent">
      <h2 id="ka-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
      <div className="mt-6"><KampungParentCorner /></div>
    </section>

    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Satu misi mengambil masa kira-kira tujuh minit dalam tiga bahagian: isih enam benda, pilih keperluan asas dan bezakan keperluan dengan kehendak, kemudian dua situasi tentang perasaan. Siapkan misi untuk mendapat lencana Taman Alam.', 'One mission takes about seven minutes in three parts: sort six things, choose basic needs and tell needs from wants, then two situations about feelings. Finishing earns the Nature Park badge.')} /></p></Fold>
      <Fold title={<T t={bi('Perasaan tidak ada jawapan salah', 'Feelings have no wrong answer')} />}><p><T t={bi('Dokumen kurikulum menyatakan orang berbeza boleh rasa berbeza dalam situasi yang sama. Jadi pilihan perasaan anak sentiasa diterima; hanya cara mengurusnya disemak. Bincangkan bersama anak mengapa dia rasa begitu.', 'The curriculum document says different people can feel differently in the same situation. So whatever feeling your child picks is accepted; only the way to manage it is checked. Talk with your child about why they feel that way.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p><T t={bi(`Tajuk 4.1 Inspirasi Alam dalam ${docRef}. Situasi perasaan mengikut contoh dalam dokumen itu. Benda, gambar dan ayat ialah hasil Zalea Studio sendiri.`, `Topic 4.1 Inspirasi Alam in the ${docRef}. The feeling situations follow the examples in that document. The things, pictures and wording are Zalea Studio’s own.`)} /></p></Fold>
      <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Lencana, bintang terbaik dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun dan tiada iklan pada halaman ini.', 'Badges, best stars and answer counts are kept in this browser on this device only. No account and no ads on this page.')} /></p></Fold>
    </GoodToKnow>
    {disclaimer('Taman Alam')}
  </CurriculumShell>;
}

/** Kampung Adiwira place 2: Klinik Ceria (Tema 2.0 Saya Sihat, Saya Gembira). */
export function KlinikCeriaPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Klinik Ceria', url: SITE_URL + klinikCeriaPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches: 'Kebersihan diri, hidangan makan utama, postur yang betul, tidur dan rehat' };
  return <CurriculumShell path={klinikCeriaPath} title={bi('Klinik Ceria', 'Cheerful Clinic')} extraCrumbs={[crumb, { path: klinikCeriaPath, title: bi('Klinik Ceria', 'Cheerful Clinic') }]}
    description={bi('Kampung Adiwira · Tema 2.0 Saya Sihat, Saya Gembira. Jaga kebersihan, rancang menu dan pilih postur yang betul.', 'Superhero Village · Theme 2.0 I Am Healthy, I Am Happy. Keep clean, plan a menu and choose good posture.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Klinik Ceria"><KlinikCeriaGame /></section>

    <Skills segments={klinikSegments} />

    <section className="mx-auto max-w-5xl px-4 pb-4 sm:px-6" aria-labelledby="ka-parent">
      <h2 id="ka-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
      <div className="mt-6"><KampungParentCorner /></div>
    </section>

    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Bagaimana anak bermain?', 'How does my child play?')} />}><p><T t={bi('Satu misi ada tiga bahagian pendek: kebersihan diri dan cuci tangan, tiga hidangan makan utama, kemudian postur dan tidur. Siapkan misi untuk mendapat lencana Klinik Ceria.', 'One mission has three short parts: keeping clean and washing hands, the three main meals, then posture and sleep. Finishing earns the Cheerful Clinic badge.')} /></p></Fold>
      <Fold title={<T t={bi('Menu tidak ada jawapan salah', 'The menu has no wrong answer')} />}><p><T t={bi('Semua hidangan yang dipilih diterima. Permainan ini melatih anak merancang makan utama; ia bukan nasihat pemakanan. Ikut keperluan dan alahan anak anda.', 'Any dish your child picks is accepted. The game practises planning main meals; it is not dietary advice. Follow your own child’s needs and allergies.')} /></p></Fold>
      <Fold title={<T t={bi('Teruskan di luar skrin', 'Carry on off screen')} />}><p><T t={bi('Tajuk ini juga ada nyanyian, alat perkusi, poster dan model makanan (SP 2.1.4 hingga 2.1.6 dan 2.1.10 hingga 2.1.12). Bahagian itu lebih sesuai dibuat bersama di rumah atau di kelas, jadi ia tiada dalam misi.', 'This topic also has singing, percussion, posters and food models (SP 2.1.4 to 2.1.6 and 2.1.10 to 2.1.12). Those are better done together at home or in class, so they are not in the mission.')} /></p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p><T t={bi(`Tajuk 2.1 Segar dan Ceria dalam ${docRef}. Fakta kesihatan mengikut dokumen itu. Dokumen itu menyebut cuci tangan tetapi tidak menyenaraikan langkahnya; lima langkah di sini, hidangan, gambar dan ayat ialah hasil Zalea Studio sendiri.`, `Topic 2.1 Segar dan Ceria in the ${docRef}. The health facts follow that document. It names hand washing but does not list the steps; the five steps here, the dishes, pictures and wording are Zalea Studio’s own.`)} /></p></Fold>
      <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Lencana, bintang terbaik dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun dan tiada iklan pada halaman ini.', 'Badges, best stars and answer counts are kept in this browser on this device only. No account and no ads on this page.')} /></p></Fold>
    </GoodToKnow>
    {disclaimer('Klinik Ceria')}
  </CurriculumShell>;
}
