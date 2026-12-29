import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { rooms } from '@/lib/learning/kilang-coklat';
import { tents } from '@/lib/learning/big-top';
import { decks } from '@/lib/learning/bot-memerang';
import { stones } from '@/lib/learning/kem-ninja';
import { beds } from '@/lib/learning/taman-rama-rama';
import { stations } from '@/lib/learning/makmal-cipta';
import { books } from '@/lib/learning/perpustakaan';
import { laluanPath } from '@/lib/learning/laluan';
import { bi } from '@/lib/learning/lang';
import { misiPath, openPlanets, planets } from '@/lib/learning/tahun-2';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';
import { RocketHub } from './rocket-hub';

/** Tahun 2 hub: Misi Tahun 2, one planet per subject. */
export function MisiPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Misi Tahun 2', url: SITE_URL + misiPath, inLanguage: ['ms-MY', 'en'], educationalLevel: 'Tahun 2 (SK)', hasPart: openPlanets.map((p) => ({ '@type': 'LearningResource', name: `${p.world.ms}: ${p.subject.ms} Tahun 2`, url: SITE_URL + p.route })) };
  const title = bi('Misi Tahun 2', 'Year 2 Mission');
  return <CurriculumShell path={misiPath} title={title} description={bi('Naik roket ke planet subjek kamu.', 'Take the rocket to your subject’s planet.')} extraCrumbs={[{ path: misiPath, title }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-8 sm:px-6 sm:py-12" aria-label="Misi Tahun 2"><RocketHub /></section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Senarai semua aktiviti', 'List of all activities')} />}>
        {[{ title: bi('Matematik: Kilang Coklat', 'Mathematics: Chocolate Factory'), places: rooms }, { title: bi('Sains: Makmal Cipta', 'Science: Inventor’s Lab'), places: stations }, { title: bi('Bahasa Melayu: Perpustakaan Ajaib', 'Malay Language: Magic Library'), places: books }, { title: bi('Bahasa Inggeris: The Big Top', 'English: The Big Top'), places: tents }, { title: bi('Pendidikan Islam: Taman Rama-rama', 'Islamic Education: Butterfly Garden'), places: beds }, { title: bi('Pendidikan Moral: Bot Memerang', 'Moral Education: The Otters’ Boat'), places: decks }, { title: bi('Jasmani dan Kesihatan: Kem Ninja', 'PE and Health: Ninja Camp'), places: stones }].map(({ title: subject, places }) => <div key={subject.ms}>
          <h4 className="font-bold text-foreground"><T t={subject} /></h4>
          <ul>{places.map((r) => <li key={r.id}><Link href={r.route} className="inline-flex min-h-[44px] items-center underline underline-offset-4"><T t={r.name} /></Link>: <T t={r.text} /></li>)}</ul>
        </div>)}
      </Fold>
      <Fold title={<T t={bi('Kurikulum mana yang diikuti?', 'Which curriculum does it follow?')} />}><p><T t={bi(`Tahun 2 mengikut KSSR (Semakan 2017), iaitu kurikulum murid Tahun 2 sekarang. Tahun 1 pula mengikut Kurikulum Persekolahan 2027. Sebab itu kedua-dua tahun ada peta yang berbeza. Subjek: ${planets.map((p) => p.subject.ms).join(', ')}.`, `Year 2 follows KSSR (2017 revision), the curriculum Year 2 pupils use now. Year 1 follows the 2027 school curriculum. That is why each year has its own map. Subjects: ${planets.map((p) => p.subject.en).join(', ')}.`)} /></p><p><Link href={laluanPath}><T t={bi('Pergi ke Laluan Tahun 1', 'Go to the Year 1 train map')} /></Link></p></Fold>
      <Fold title={<T t={bi('Apakah maksud lencana dan bintang?', 'What do the badges and stars mean?')} />}><p><T t={bi('Satu planet memberi satu lencana selepas satu permainan di sana selesai. Bintang dan lencana ialah ganjaran permainan, bukan Tahap Penguasaan rasmi.', 'A planet gives one badge after one game there is finished. Stars and badges are game rewards, not an official mastery level (Tahap Penguasaan).')} /></p></Fold>
      <Fold title={<T t={bi('Apakah data yang disimpan?', 'What data is kept?')} />}><p><T t={bi('Bintang dan kiraan jawapan disimpan dalam pelayar pada peranti ini sahaja. Tiada akaun dan tiada iklan.', 'Stars and answer counts are kept in this browser on this device only. No account and no ads.')} /></p></Fold>
    </GoodToKnow>
    <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6"><p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><T t={bi('Koleksi ini bukan penerbitan atau pengesahan rasmi KPM.', 'This collection is not an official KPM publication or endorsement.')} /></p></footer>
  </CurriculumShell>;
}
