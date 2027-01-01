import Link from 'next/link';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { takalLevels } from '@/lib/learning/kren-takal';
import { bi } from '@/lib/learning/lang';
import { mozekLevels } from '@/lib/learning/lantai-mozek';
import { dskp3, games, kapalPath, openSea, pageWords3, pausPath, seaPlaces, selamPath, shipRooms, standards3, whaleRooms, type GameId } from '@/lib/learning/tahun-3';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { BackLink } from '../back-link';
import { T } from '../lang';
import { YearGamePage } from '../tahun-2/game-page';
import { MosaicFloorGame } from './mosaic-floor-game';
import { PulleyCraneGame } from './pulley-crane-game';
import { SeaHub } from './sea-hub';
import { SeaProgress, SeaWorld, type World } from './sea-world';

const hubTitle = bi('Selaman Tahun 3', 'Year 3 Dive'), parents = bi('Untuk ibu bapa dan guru', 'For parents and teachers');
const starsNote = <T t={bi('Bintang dan lencana ialah ganjaran permainan, bukan Tahap Penguasaan rasmi. Semuanya disimpan pada peranti ini sahaja, tanpa akaun dan tanpa iklan.', 'Stars and badges are game rewards, not an official mastery level (Tahap Penguasaan). Everything is kept on this device only, with no account and no ads.')} />;
const note = (ref: string) => <T t={bi(`Tajuk dan kod Standard Pembelajaran dirujuk kepada ${ref}. Aktiviti dan penerangan di sini ialah hasil Zalea Studio sendiri. Ini bukan produk rasmi KPM.`, `Topics and learning-standard codes refer to ${ref}. English titles are our own translation. The activities and explanations here are Zalea Studio’s own work. This is not an official KPM product.`)} />;

/** Tahun 3 hub: one place on the sea bed per subject. */
export function SelamPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: hubTitle.ms, url: SITE_URL + selamPath, inLanguage: ['ms-MY', 'en'], educationalLevel: 'Tahun 3 (SK)', hasPart: openSea.map((p) => ({ '@type': 'LearningResource', name: `${p.world!.ms}: ${p.subject.ms} Tahun 3`, url: SITE_URL + p.route })) };
  return <CurriculumShell path={selamPath} title={hubTitle} description={bi('Naik kapal selam ke dunia subjek kamu.', 'Take the submarine to your subject’s world.')} extraCrumbs={[{ path: selamPath, title: hubTitle }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-8 sm:px-6 sm:py-12" aria-label={hubTitle.ms}><SeaHub /></section>
    <GoodToKnow title={<T t={parents} />}>
      <Fold title={<T t={bi('Senarai permainan yang dibuka', 'List of open games')} />}><ul>{[...shipRooms, ...whaleRooms].filter((r) => r.route).map((r) => <li key={r.id}><Link href={r.route!} className="inline-flex min-h-[44px] items-center underline underline-offset-4"><T t={r.name} /></Link>: <T t={r.text} /></li>)}</ul></Fold>
      <Fold title={<T t={bi('Kurikulum mana yang diikuti?', 'Which curriculum does it follow?')} />}><p><T t={bi(`Tahun 3 mengikut KSSR (Semakan 2017), iaitu kurikulum murid Tahun 3 sekarang. Subjek: ${seaPlaces.map((p) => p.subject.ms).join(', ')}. Matematik dan Sains dibuka dahulu.`, `Year 3 follows KSSR (2017 revision), the curriculum Year 3 pupils use now. Subjects: ${seaPlaces.map((p) => p.subject.en).join(', ')}. Mathematics and Science open first.`)} /></p></Fold>
      <Fold title={<T t={bi('Bintang dan data', 'Stars and data')} />}><p>{starsNote}</p></Fold>
    </GoodToKnow>
    <footer className="mx-auto max-w-5xl px-4 pb-12 sm:px-6"><p className="border-t pt-4 text-sm leading-7 text-muted-foreground"><T t={bi('Koleksi ini bukan penerbitan atau pengesahan rasmi KPM.', 'This collection is not an official KPM publication or endorsement.')} /></p></footer>
  </CurriculumShell>;
}

const worlds = {
  kapal: { path: kapalPath, title: bi('Kapal Karam', 'The Sunken Ship'), subject: bi('Matematik', 'Mathematics'), ref: dskp3.mat, rooms: shipRooms },
  paus: { path: pausPath, title: bi('Paus Besi', 'The Iron Whale'), subject: bi('Sains', 'Science'), ref: dskp3.sn, rooms: whaleRooms },
} as const;
const crumbsTo = (w: World) => [{ path: selamPath, title: hubTitle }, { path: worlds[w].path, title: bi(`${worlds[w].subject.ms} Tahun 3`, `Year 3 ${worlds[w].subject.en}`) }];

export function SeaWorldPage({ world }: { world: World }) {
  const { path, title, subject, ref, rooms } = worlds[world];
  const schema = { '@context': 'https://schema.org', '@type': 'LearningResource', name: `${title.ms}: ${subject.ms} Tahun 3`, url: SITE_URL + path, inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, educationalLevel: 'Tahun 3', teaches: rooms.filter((r) => r.route).map((r) => r.text.ms) };
  return <CurriculumShell path={path} title={title} description={bi(`${subject.ms} Tahun 3 · KSSR (Semakan 2017)`, `Year 3 ${subject.en} · KSSR (2017 revision)`)} extraCrumbs={crumbsTo(world)}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <BackLink to="selam" />
    <section className="px-3 pb-8 pt-2 sm:px-6 sm:pb-12" aria-label={title.ms}><SeaWorld world={world} /></section>
    <GoodToKnow title={<T t={parents} />}>
      <Fold title={<T t={bi('Kemajuan anak saya', 'My child’s progress')} />}><SeaProgress world={world} /><p>{starsNote}</p></Fold>
      <Fold title={<T t={bi('Apa yang akan dibuka?', 'What is coming?')} />}><ul>{rooms.filter((r) => !r.route).map((r) => <li key={r.id}><T t={r.name} />: <T t={r.text} /></li>)}</ul></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{note(ref)}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}

const pages = { mozek: { world: 'kapal', room: shipRooms[0], levels: mozekLevels, game: <MosaicFloorGame /> }, takal: { world: 'paus', room: whaleRooms[0], levels: takalLevels, game: <PulleyCraneGame /> } } as const;
export function SeaGamePage({ id }: { id: GameId }) {
  const { world, room, levels, game } = pages[id], { subject, ref } = worlds[world];
  return <YearGamePage year={3} codes={games[id].codes} tip={pageWords3[id].tip} name={room.name} text={room.text} path={room.route!} subject={subject} crumbs={crumbsTo(world)} levels={levels} standards={standards3[id]} curriculumNote={note(ref)} starsNote={starsNote}>{game}</YearGamePage>;
}
export const seaGameMetadata = (id: GameId) => createEducationalMetadata({ title: `${pageWords3[id].seoTitle} | Zalea Studio`, description: pageWords3[id].seo, path: pages[id].room.route! });
