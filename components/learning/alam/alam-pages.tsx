import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { enName, named } from '@/lib/learning/names';
import { alamPath, dokumenAlam, klinikCeriaPath, klinikSegments, laterSegments, places, tamanAlamPath, tamanSegments, type LaterPlaceId, type Segment } from '@/lib/learning/alam-manusia';
import { laluanPath } from '@/lib/learning/laluan';
import { bi, type Bi } from '@/lib/learning/lang';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { KampungMap, KampungParentCorner } from './kampung-map';
import { BalaiKeselamatanGame } from './balai-keselamatan-game';
import { KlinikCeriaGame } from './klinik-ceria-game';
import { MarkasAdiwiraGame } from './markas-adiwira-game';
import { MenaraTinjauGame } from './menara-tinjau-game';
import { RumahSayaGame } from './rumah-saya-game';
import { TamanAlamGame } from './taman-alam-game';

const crumb = { path: alamPath, title: bi('Alam dan Manusia', 'Nature and People') };
const docRef = `${dokumenAlam.title} (${dokumenAlam.publisher}, ${dokumenAlam.edition})`;
const disclaimer = (name: string) => <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
  <p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><b className="text-foreground"><T t={bi('Penafian.', 'Disclaimer.')} /></b> <T t={bi(`${name} bukan penerbitan atau pengesahan rasmi Kementerian Pendidikan Malaysia (KPM). Tema dan kod Standard Pembelajaran dirujuk kepada ${docRef}; aktiviti, watak dan gambar ialah hasil Zalea Studio sendiri. Lencana dan bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Pilih aktiviti mengikut kesediaan murid, bukan umur semata-mata.`, `${enName(name)} is not an official publication or endorsement of the Ministry of Education Malaysia (KPM). Themes and learning-standard codes refer to the ${docRef}; the activities, characters and pictures are Zalea Studio’s own. Badges and stars are game rewards, not an official mastery level (Tahap Penguasaan). Choose activities by how ready the child is, not by age alone.`)} /></p>
</footer>;

const spText: Record<string, { ms: string; en: string }> = {
  'SP 1.1.1': { ms: 'Menyatakan bahagian tubuh, di sini mata, telinga, hidung, mulut, tangan dan kaki.', en: 'Naming body parts, here eyes, ears, nose, mouth, hands and feet.' },
  'SP 1.1.4': { ms: 'Mengenal pasti bahagian tubuh yang berkaitan dengan deria.', en: 'Matching body parts to the senses.' },
  'SP 1.1.7': { ms: 'Mengenal pasti perubahan diri sejak dilahirkan: makin besar dan tinggi.', en: 'Noticing how we change from birth: bigger and taller.' },
  'SP 1.1.11': { ms: 'Menyenaraikan ahli keluarga terdekat. Semua pilihan diterima.', en: 'Listing close family. Every choice is accepted.' },
  'SP 1.1.14': { ms: 'Memilih cara menunjukkan kasih sayang kepada keluarga.', en: 'Choosing ways to show love to the family.' },
  'SP 3.1.1': { ms: 'Menyatakan situasi selamat dan tidak selamat.', en: 'Saying which situations are safe and unsafe.' },
  'SP 3.1.2': { ms: 'Mengenal pasti situasi itu di rumah, di sekolah dan di luar.', en: 'Spotting them at home, at school and outside.' },
  'SP 3.1.3': { ms: 'Mengenal pasti maklumat diri yang tidak boleh diberi kepada orang yang tidak dikenali.', en: 'Knowing which personal details not to give to strangers.' },
  'SP 3.1.7': { ms: 'Memilih tindakan apabila situasi tidak selamat.', en: 'Choosing what to do when it isn’t safe.' },
  'SP 3.1.10': { ms: 'Mengenal pasti pasukan keselamatan dan tugas mereka.', en: 'Knowing the safety services and their jobs.' },
  'SP 5.1.1': { ms: 'Menyatakan sumber cahaya.', en: 'Naming light sources.' },
  'SP 5.1.2': { ms: 'Menyatakan kepentingan cahaya.', en: 'Saying why light matters.' },
  'SP 5.1.3': { ms: 'Membanding aktiviti dalam keadaan terang dan gelap.', en: 'Comparing activities in the light and in the dark.' },
  'SP 5.1.7': { ms: 'Meneroka kraf yang menggunakan cahaya: wayang kulit, tanglung dan pelita.', en: 'Exploring crafts that use light: shadow puppets, lanterns and oil lamps.' },
  'SP 5.2.2': { ms: 'Mengenal pasti tiga mercu tanda Malaysia.', en: 'Recognising three Malaysian landmarks.' },
  'SP 5.2.3': { ms: 'Mengenal pasti empat mercu tanda luar negara.', en: 'Recognising four landmarks abroad.' },
  'SP 6.1.1': { ms: 'Mengenal pasti masalah harian.', en: 'Spotting an everyday problem.' },
  'SP 6.1.2': { ms: 'Memilih idea untuk menyelesaikan masalah itu.', en: 'Choosing an idea that solves it.' },
  'SP 6.1.3': { ms: 'Menyusun langkah penyelesaian.', en: 'Putting the steps of the solution in order.' },
  'SP 6.2.1': { ms: 'Mengenal jenis persembahan, contohnya pameran dan lakonan.', en: 'Getting to know kinds of show, such as an exhibition or a play.' },
  'SP 6.2.2': { ms: 'Memilih satu persembahan. Semua pilihan diterima.', en: 'Choosing one show. Every choice is accepted.' },
  'SP 6.2.3': { ms: 'Memilih kerja untuk bersedia. Semua pilihan diterima.', en: 'Choosing jobs to get ready. Every choice is accepted.' },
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

const Skills = ({ segments }: { segments: readonly Segment[] }) => <section className="mx-auto max-w-5xl px-4 pb-6 sm:px-6" aria-labelledby="ka-skills">
  <h2 id="ka-skills" className="text-3xl font-bold tracking-tight"><T t={bi('Apa yang dilatih', 'What it practises')} /></h2>
  <div className="mt-6 grid gap-4 sm:grid-cols-3">{segments.map((s) => <article key={s.id} className="rounded-2xl bg-card p-5">
    <h3 className="text-xl font-bold"><T t={s.name} /></h3>
    <ul className="mt-3 space-y-2 text-sm leading-6">{s.standards.map((code) => <li key={code}><b>{code}</b> <T t={bi(spText[code].ms, spText[code].en)} /></li>)}</ul>
  </article>)}</div>
</section>;

/** Alam dan Manusia Tahun 1: the Kampung Adiwira world. */
export function KampungPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Kampung Adiwira: Alam dan Manusia Tahun 1', url: SITE_URL + alamPath, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', teaches: places.map((p) => p.themeName), hasPart: places.map((p) => ({ '@type': 'LearningResource', name: p.name, url: SITE_URL + p.route })) };
  return <CurriculumShell path={alamPath} title={named('Kampung Adiwira')} extraCrumbs={[crumb]}
    description={bi('Alam dan Manusia: Pembelajaran Bersepadu Tahun 1 (SK). Jalan-jalan di kampung, singgah di enam tempat dan kumpul lencana untuk jadi adiwira cilik. Percuma dan tanpa akaun.', 'Nature and People, integrated learning for Year 1 (SK). Walk round the village, stop at six places and collect badges to become a little superhero. Free, with no account.')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <p className="mx-auto max-w-5xl px-4 pt-6 sm:px-6"><Link href={laluanPath} className="inline-flex min-h-[44px] items-center font-semibold text-blue-800 underline underline-offset-4"><T t={bi('← Kembali ke Laluan Tahun 1', '← Back to the Year 1 train map')} /></Link></p>
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label="Kampung Adiwira"><KampungMap /></section>

    <section className="mx-auto max-w-5xl px-4 pb-6 sm:px-6" aria-labelledby="ka-places">
      <h2 id="ka-places" className="text-3xl font-bold tracking-tight"><T t={bi('Enam tempat, enam tema', 'Six places, six themes')} /></h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted-foreground"><T t={bi('Setiap tempat mengikut satu tema Alam dan Manusia Tahun 1.', 'Each place follows one Nature and People Year 1 theme.')} /></p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{places.map((p) => <article key={p.id} className="flex flex-col rounded-2xl bg-card p-5">
        <p className="text-sm font-semibold text-muted-foreground"><T t={bi(`Tema ${p.theme} · ${p.themeName}`, `Theme ${p.theme} · ${p.themeNameEn}`)} /></p>
        <h3 className="mt-1 text-xl font-bold"><T t={bi(p.name, p.nameEn)} /></h3>
        <p className="mt-2 flex-1 text-sm leading-6"><T t={p.idea} /></p>
        <Link href={p.route} className="mt-4 inline-flex min-h-[48px] items-center justify-center self-start rounded-lg bg-primary px-5 font-bold text-primary-foreground hover:bg-primary/90"><T t={bi(`Main ${p.name} →`, `Play ${p.nameEn} →`)} /></Link>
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
      <Fold title={<T t={bi('Tema Kekal Selamat', 'The Staying Safe theme')} />}><p><T t={bi('Bahagian tentang sentuhan selamat ialah panduan pendek untuk ibu bapa di halaman Balai Keselamatan, bukan permainan.', 'The part about safe touch is a short guide for parents on the Safety Station page, not a game.')} /></p></Fold>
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

// ---- The four places opened last share one page frame; only the words and folds differ.
type FoldText = { title: Bi; body: React.ReactNode };
const data: FoldText = { title: bi('Apakah data yang disimpan?', 'What data is kept?'), body: <p><T t={bi('Lencana, bintang terbaik dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun dan tiada iklan pada halaman ini.', 'Badges, best stars and answer counts are kept in this browser on this device only. No account and no ads on this page.')} /></p> };
const para = (title: Bi, text: Bi): FoldText => ({ title, body: <p><T t={text} /></p> });
function PlacePage({ id, description, teaches, folds, children }: { id: LaterPlaceId; description: Bi; teaches: string; folds: FoldText[]; children: React.ReactNode }) {
  const p = places.find((x) => x.id === id)!;
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: p.name, url: SITE_URL + p.route, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 1 (SK)', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', teaches };
  return <CurriculumShell path={p.route} title={named(p.name)} extraCrumbs={[crumb, { path: p.route, title: named(p.name) }]} description={bi(`Kampung Adiwira · Tema ${p.theme} ${p.themeName}. ${description.ms}`, `Superhero Village · Theme ${p.theme} ${p.themeNameEn}. ${description.en}`)}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label={p.name}>{children}</section>

    <Skills segments={laterSegments[id]} />

    <section className="mx-auto max-w-5xl px-4 pb-4 sm:px-6" aria-labelledby="ka-parent">
      <h2 id="ka-parent" className="text-3xl font-bold tracking-tight"><T t={bi('Sudut ibu bapa', 'Parent corner')} /></h2>
      <div className="mt-6"><KampungParentCorner /></div>
    </section>

    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      {[...folds, data].map((f) => <Fold key={f.title.ms} title={<T t={f.title} />}>{f.body}</Fold>)}
    </GoodToKnow>
    {disclaimer(p.name)}
  </CurriculumShell>;
}
const how = bi('Bagaimana anak bermain?', 'How does my child play?');
const tried = bi('Apa yang tidak disemak?', 'What isn’t checked?');
const reference = bi('Rujukan kurikulum', 'Curriculum reference');

/** Kampung Adiwira place 1: Rumah Saya (Tema 1.0 Saya Unik dan Istimewa). */
export function RumahSayaPage() {
  return <PlacePage id="rumah" teaches="Bahagian tubuh, deria, perubahan diri dan kasih sayang dalam keluarga" description={bi('Betulkan cermin ajaib, cuba baju lama dan isi bingkai keluarga.', 'Fix the magic mirror, try on old shirts and fill the family frame.')} folds={[
    para(how, bi('Anak meletakkan mata, telinga dan bahagian lain di tempatnya, memilih deria yang sesuai, memadankan baju dengan tiga peringkat umur, kemudian memilih ahli keluarga dan cara menunjukkan kasih sayang.', 'Your child puts eyes, ears and other parts back in place, picks the right sense, matches shirts to three ages, then chooses family members and ways to show love.')),
    para(bi('Setiap keluarga berbeza', 'Every family is different'), bi('Anak boleh memilih sesiapa sahaja, termasuk penjaga, dan bilangan pilihan tidak dihadkan. Pilihan itu tidak disimpan. Ciri yang diwarisi (SP 1.1.12 dan 1.1.13) tidak dimasukkan kerana ia boleh menyentuh perasaan anak angkat atau anak yatim; bincangkannya mengikut keadaan keluarga anda.', 'Your child can pick anyone, a guardian included, and as many as they like. The choice is not saved. Inherited features (SP 1.1.12 and 1.1.13) are left out because they can be sensitive for adopted or orphaned children; talk about them in the way that suits your family.')),
    para(tried, bi('Skrin tidak boleh menguji bau, rasa atau sentuhan sebenar. Anak hanya memadankan deria dengan bahagian tubuh. Menggunakan deria pada objek sebenar (SP 1.1.6), membandingkan tumbesaran dengan rakan, melukis dan menyanyi perlu dibuat di luar skrin. Dokumen kurikulum turut menamakan bahagian sulit; permainan ini tidak, jadi terangkannya sendiri di rumah atau ikut guru.', 'A screen can’t test real smell, taste or touch. Your child only matches a sense to a body part. Using the senses on real objects (SP 1.1.6), comparing growth with friends, drawing and singing belong off screen. The curriculum document also names the private parts; this game does not, so explain those yourself at home or follow the teacher.')),
    para(reference, bi(`Tajuk 1.1 Diri Saya dan Keluarga dalam ${docRef}. Situasi, gambar dan ayat ialah hasil Zalea Studio sendiri.`, `Topic 1.1 Diri Saya dan Keluarga in the ${docRef}. The situations, pictures and wording are Zalea Studio’s own.`)),
  ]}><RumahSayaGame /></PlacePage>;
}

/** Kampung Adiwira place 3: Balai Keselamatan (Tema 3.0 Kekal Selamat). Touch safety is the parent guide below, never a game. */
export function BalaiKeselamatanPage() {
  const link = 'inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4';
  return <PlacePage id="balai" teaches="Situasi selamat dan tidak selamat, pasukan keselamatan dan maklumat diri" description={bi('Jaga skrin rondaan, hantar pasukan dan kunci rahsia daripada Musang Sibuk.', 'Watch the patrol screens, send the team and lock secrets away from Nosy Fox.')} folds={[
    para(how, bi('Anak mencari situasi yang tidak selamat pada skrin, mendail 999 pada telefon mainan, menghantar pasukan yang betul, kemudian menentukan maklumat yang perlu dirahsiakan. Telefon itu tidak membuat panggilan dan permainan tidak meminta maklumat sebenar.', 'Your child finds unsafe situations on the screens, dials 999 on a toy phone, sends the right team, then decides which details to keep secret. The phone makes no calls and the game never asks for real details.')),
    { title: bi('Panduan ibu bapa: sentuhan selamat', 'Parent guide: safe touch'), body: <>
      <p><T t={bi('Bahagian ini untuk dibaca oleh orang dewasa, kemudian dibincangkan bersama anak dengan tenang. Ia bukan sebahagian daripada permainan (SP 3.1.4 hingga 3.1.6).', 'This part is for a grown-up to read, then talk through calmly with the child. It is not part of the game (SP 3.1.4 to 3.1.6).')} /></p>
      <ul>
        <li><T t={bi('Sentuhan tidak selamat boleh menyakiti badan atau perasaan. Contoh dalam dokumen kurikulum ialah sentuhan pada bahagian sulit dan dada.', 'Unsafe touch can hurt the body or feelings. The curriculum document’s examples are touching the private parts and the chest.')} /></li>
        <li><T t={bi('Sentuhan tidak selesa ialah sentuhan yang anak tidak suka, contohnya dipeluk atau dipegang tangan ketika dia tidak mahu.', 'Uncomfortable touch is touch the child doesn’t like, such as a hug or hand-holding they don’t want.')} /></li>
        <li><T t={bi('Ajar tiga langkah: kata “Jangan sentuh saya!” dengan tegas, pergi dari situ, dan beritahu orang dewasa yang dipercayai.', 'Teach three steps: say “Don’t touch me!” firmly, get away, and tell a grown-up you trust.')} /></li>
        <li><T t={bi('Bantu anak menamakan beberapa orang dewasa yang dipercayai. Jika anak bercerita, dengar dengan tenang dan jangan salahkan dia.', 'Help your child name a few grown-ups they trust. If your child tells you something, listen calmly and don’t blame them.')} /></li>
      </ul>
      <p><T t={bi('Jika anda bimbang tentang penderaan atau pengabaian kanak-kanak, hubungi Talian Kasih 15999 (24 jam, bebas tol) atau WhatsApp 019-261 5999. Dalam kecemasan, hubungi 999.', 'If you are worried about child abuse or neglect, call Talian Kasih on 15999 (24 hours, toll-free) or WhatsApp 019-261 5999. In an emergency, call 999.')} /></p>
      <p><T t={bi('Nombor disemak pada 23 Disember 2026:', 'Numbers checked on 23 December 2026:')} /> <a className={link} href="https://www.malaysia.gov.my/my/topics/talian-kasih-15999">Talian Kasih, malaysia.gov.my</a>, <a className={link} href="https://www.malaysia.gov.my/my/topics/talian-kecemasan-mers-999">MERS 999, malaysia.gov.my</a></p>
    </> },
    para(bi('Tentang 999', 'About 999'), bi('999 ialah nombor kecemasan Malaysia untuk polis, bomba dan ambulans. Terangkan kepada anak bahawa nombor ini untuk kecemasan sebenar sahaja, dan beritahu orang dewasa dahulu jika boleh.', '999 is Malaysia’s emergency number for police, fire and ambulance. Explain to your child that it is for real emergencies only, and to tell a grown-up first if they can.')),
    para(tried, bi('Anak memilih tindakan pada skrin sahaja. Kemahiran berkata TIDAK, bertenang dan meminta tolong perlu dilatih bersama orang dewasa. Lagu, poster dan pameran tidak dimasukkan. Ambulans ialah tambahan kami; dokumen kurikulum memberi contoh polis, bomba dan tentera.', 'Your child only chooses actions on screen. Saying NO, staying calm and asking for help need practice with a grown-up. Songs, posters and displays are not included. The ambulance is our addition; the curriculum document’s examples are police, fire service and army.')),
    para(reference, bi(`Tajuk 3.1 Jaga Diri, Jaga Kita dalam ${docRef}. Situasi, gambar dan ayat ialah hasil Zalea Studio sendiri.`, `Topic 3.1 Jaga Diri, Jaga Kita in the ${docRef}. The situations, pictures and wording are Zalea Studio’s own.`)),
  ]}><BalaiKeselamatanGame /></PlacePage>;
}

/** Kampung Adiwira place 5: Menara Tinjau (Tema 5.0 Jendela Dunia). */
export function MenaraTinjauPage() {
  return <PlacePage id="menara" teaches="Sumber cahaya, kraf cahaya dan mercu tanda di Malaysia dan luar negara" description={bi('Nyalakan menara, besarkan bayang dan ambil foto mercu tanda.', 'Light the tower, grow a giant shadow and photograph landmarks.')} folds={[
    para(how, bi('Anak mencari sumber cahaya, menyuluh stor yang gelap, menyalakan tiga kraf, membesarkan bayang, kemudian memusing teropong untuk mencari tujuh mercu tanda.', 'Your child finds light sources, shines a torch round a dark store room, lights three crafts, grows a shadow, then turns a telescope to find seven landmarks.')),
    para(bi('Cahaya yang selamat', 'Light safely'), bi('Lilin, api dan pelita dinyalakan oleh orang dewasa sahaja. Untuk tanglung atau wayang kulit di rumah, guna lampu suluh. Jangan pandang terus ke arah matahari.', 'Only grown-ups light candles, fires and oil lamps. For a lantern or shadow show at home, use a torch. Never look straight at the Sun.')),
    para(tried, bi('Bayang raksasa ialah penerokaan, jadi ia tidak dikira. Membuat kraf, melukis dan membina model mercu tanda, lagu, kesan cahaya peranti digital pada mata (SP 5.1.4) dan mercu tanda setempat (SP 5.2.1) tidak dimasukkan. Cari satu mercu tanda berdekatan bersama anak.', 'The giant shadow is for exploring, so it isn’t counted. Making crafts, drawing and building landmark models, songs, how device light affects eyes (SP 5.1.4) and local landmarks (SP 5.2.1) are not included. Look for a landmark near you together.')),
    para(reference, bi(`Tajuk 5.1 Kraf Cahaya dan 5.2 Mercu Tanda dalam ${docRef}. Mercu tanda dilukis sendiri oleh Zalea Studio dan dipermudahkan, jadi bentuk dan saiznya tidak tepat.`, `Topics 5.1 Kraf Cahaya and 5.2 Mercu Tanda in the ${docRef}. Zalea Studio drew the landmarks and simplified them, so shapes and sizes are not exact.`)),
  ]}><MenaraTinjauGame /></PlacePage>;
}

/** Kampung Adiwira place 6: Markas Adiwira (Tema 6.0 Adiwira Cilik), the finale. */
export function MarkasAdiwiraPage() {
  return <PlacePage id="markas" teaches="Mengenal pasti masalah harian, memilih idea, merancang penyelesaian dan persembahan" description={bi('Cari masalah, hidupkan mesin idea dan rancang pentas keluarga.', 'Find the trouble, start the idea machine and plan a family show.')} folds={[
    para(how, bi('Dalam tiga masalah harian, anak mencari apa yang tidak kena, memilih idea yang membantu dan menyusun langkahnya. Kemudian dia merancang persembahan untuk keluarga. Tempat lain tidak perlu disiapkan dahulu.', 'In three everyday problems, your child finds what’s wrong, chooses an idea that helps and puts the steps in order. Then they plan a show for the family. The other places don’t have to be finished first.')),
    para(bi('Pentas keluarga di rumah', 'The family show at home'), bi('Pilih satu masalah tadi, buat hasilnya bersama anak (contohnya kad, poster atau kotak mainan), berlatih sekali dan jemput keluarga menonton. Lima minit sudah memadai.', 'Pick one of the problems, make something for it together (a card, a poster or a toy box, for example), practise once and invite the family to watch. Five minutes is plenty.')),
    para(tried, bi('Pilihan persembahan dan kerja sentiasa diterima. Menghasilkan produk (SP 6.1.4) dan membuat pembentangan (SP 6.2.4) berlaku di luar skrin, jadi kami tidak menyemaknya.', 'Any show and any jobs are accepted. Making the product (SP 6.1.4) and giving the presentation (SP 6.2.4) happen off screen, so we don’t check them.')),
    para(reference, bi(`Tajuk 6.1 Pemikir Adiwira dan 6.2 Pentas Adiwira dalam ${docRef}. Masalah, gambar dan ayat ialah hasil Zalea Studio sendiri.`, `Topics 6.1 Pemikir Adiwira and 6.2 Pentas Adiwira in the ${docRef}. The problems, pictures and wording are Zalea Studio’s own.`)),
  ]}><MarkasAdiwiraGame /></PlacePage>;
}
