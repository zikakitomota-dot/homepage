import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { basSekolahPath, busLevels, dokumenKurikulum, matematikPath, places, topics } from '@/lib/learning/matematik';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { BasSekolahGame } from './bas-sekolah-game';
import { MatematikParentCorner, PulauNomborMap } from './pulau-nombor-map';

const curriculumNote = <>Tajuk dan kod Standard Pembelajaran dirujuk kepada <i>{dokumenKurikulum.title}</i> ({dokumenKurikulum.publisher}, {dokumenKurikulum.edition}, ISBN {dokumenKurikulum.isbn}). Aktiviti dan penerangan di sini ialah hasil Zalea Studio sendiri. Ini bukan produk rasmi KPM.</>;

function StandardsList({ topicIds }: { topicIds: string[] }) {
  return <div className="grid gap-4 sm:grid-cols-2">
    {topics.filter((t) => topicIds.includes(t.id)).map((t) => {
      const place = places.find((p) => p.topicId === t.id);
      return <article key={t.id} className="rounded-2xl bg-card p-5">
        <p className="text-sm font-semibold text-muted-foreground">{t.area}</p>
        <h3 className="mt-1 text-xl font-bold">{t.number} {t.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{t.scope}</p>
        <ul className="mt-3 space-y-1 text-sm leading-6">{t.standards.map((s) => <li key={s.code}><b>SP {s.code}</b> {s.title}</li>)}</ul>
        <p className="mt-3 text-sm font-semibold">{place?.route ? <Link href={place.route} className="text-primary underline underline-offset-4">Main {place.name}</Link> : <span className="text-muted-foreground">{place?.name}: akan datang</span>}</p>
      </article>;
    })}
  </div>;
}

export function MatematikSubjectPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: 'Pulau Nombor: Matematik Tahun 1', url: SITE_URL + matematikPath, inLanguage: 'ms-MY', isAccessibleForFree: true, educationalLevel: 'Tahun 1', teaches: topics.map((t) => t.title) };
  return <CurriculumShell path={matematikPath} title="Matematik Tahun 1" description="Pulau Nombor: belajar matematik sambil bermain. Satu tempat untuk setiap tajuk Matematik Tahun 1 (KP2027), percuma dan tanpa akaun." extraCrumbs={[{ path: matematikPath, title: 'Matematik Tahun 1' }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-8 sm:px-6 sm:py-12" aria-label="Peta Pulau Nombor"><PulauNomborMap /></section>
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6" aria-labelledby="topics">
      <h2 id="topics" className="text-3xl font-bold tracking-tight">Tujuh tajuk, tujuh tempat</h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">Setiap tempat di pulau mengikut satu tajuk Matematik Tahun 1 dan had kandungannya, contohnya tambah hingga 30 dan masa dalam jam sahaja. Bas Sekolah sudah dibuka; tempat lain sedang dibina.</p>
      <div className="mt-6"><StandardsList topicIds={topics.map((t) => t.id)} /></div>
    </section>
    <section className="mx-auto max-w-5xl px-4 pb-6 sm:px-6" aria-labelledby="parent">
      <h2 id="parent" className="text-3xl font-bold tracking-tight">Sudut ibu bapa</h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">Lihat kemajuan anak mengikut Standard Pembelajaran yang dilatih.</p>
      <div className="mt-6 max-w-3xl"><MatematikParentCorner /></div>
    </section>
    <GoodToKnow title="Maklumat lanjut">
      <Fold title="Bagaimana anak bermain?"><p>Anak memilih satu tempat di peta pulau. Di setiap tempat, mereka menggerakkan benda sebenar di skrin, seperti murid yang naik dan turun bas, kemudian menjawab. Setiap perjalanan pendek, kira-kira dua hingga tiga minit, dengan bintang dan pelekat sebagai ganjaran.</p><p>Kesilapan ditunjukkan dengan petunjuk yang membantu, bukan hukuman. Kami cadangkan ibu bapa duduk bersama untuk beberapa perjalanan pertama dan minta anak sebut ayat matematik dengan kuat.</p></Fold>
      <Fold title="Adakah ini mengikut KP2027?"><p>{curriculumNote}</p><p>Had kandungan dipatuhi: contohnya, operasi tambah dan tolak tidak melebihi 30 dan penyelesaian masalah hanya satu langkah. Bintang ialah ganjaran permainan, bukan Tahap Penguasaan rasmi.</p></Fold>
      <Fold title="Apakah data yang disimpan?"><p>Bintang, pelekat dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun, nama, umur atau sekolah anak diminta, dan tiada iklan pada halaman ini.</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

export function BasSekolahPage() {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: 'Bas Sekolah', url: SITE_URL + basSekolahPath, inLanguage: 'ms-MY', applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', isAccessibleForFree: true, educationalLevel: 'Tahun 1', teaches: 'Tambah hingga 30 dan tolak dalam lingkungan 30' };
  return <CurriculumShell path={basSekolahPath} title="Bas Sekolah" description="Tambah dan tolak dalam lingkungan 30 · Matematik Tahun 1 (KP2027)" extraCrumbs={[{ path: matematikPath, title: 'Matematik Tahun 1' }, { path: basSekolahPath, title: 'Bas Sekolah' }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label="Permainan Bas Sekolah"><BasSekolahGame /></section>
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6" aria-labelledby="levels">
      <h2 id="levels" className="text-3xl font-bold tracking-tight">Tiga tahap</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {busLevels.map((l) => <article key={l.level} className="rounded-2xl bg-card p-5"><h3 className="text-xl font-bold">Tahap {l.level}: {l.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{l.detail}</p><p className="mt-2 text-sm font-semibold">SP {l.standards.join(' dan ')}</p></article>)}
      </div>
    </section>
    <GoodToKnow title="Untuk ibu bapa dan guru">
      <Fold title="Kenapa bas ada baris sepuluh?"><p>Tempat duduk disusun dalam tiga baris sepuluh. Apabila murid naik melepasi satu baris penuh, anak nampak sendiri bagaimana &quot;mengumpul semula&quot; berlaku: satu baris sepuluh dan beberapa lagi. Ini membantu anak mengira 2 baris penuh dan 6 lagi sebagai 26, bukan mengira satu demi satu.</p></Fold>
      <Fold title="Bagaimana membantu di rumah?"><p>Selepas setiap jawapan, minta anak sebut ayat penuh, contohnya &quot;18 tambah 5 sama dengan 23&quot;. Kemudian cuba soalan yang sama dengan benda sebenar seperti kancing baju atau biji guli, disusun dalam baris sepuluh.</p></Fold>
      <Fold title="Rujukan kurikulum"><p>{curriculumNote}</p><p>Bas Sekolah melatih SP 2.1.1 hingga 2.1.3 (tambah hingga 30) dan SP 2.2.1 hingga 2.2.3 (tolak dalam lingkungan 30). Soalan cerita hanya melibatkan satu langkah.</p><p><Link href={matematikPath}>Kembali ke peta Pulau Nombor</Link></p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}
