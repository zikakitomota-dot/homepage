import type { ReactNode } from 'react';
import { CurriculumShell } from '@/components/learning/curriculum-pages';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { bi, type Bi } from '@/lib/learning/lang';
import type { LevelInfo } from '@/lib/learning/play-rounds';
import { games } from '@/lib/learning/tahun-2';
import { pageWords, type NewGame } from '@/lib/learning/tahun-2-pages';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { T } from '../lang';

type PageProps = { /** School year. */ year: 2 | 3; codes: readonly string[]; tip: Bi; name: Bi; text: Bi; path: string; subject: Bi; crumbs: { path: string; title: Bi }[]; levels: readonly LevelInfo[]; standards: Record<string, Bi>; curriculumNote: ReactNode; starsNote: ReactNode; /** One more fold, for safety. */ care?: ReactNode; /** More folds, just before the stars. */ folds?: ReactNode; children: ReactNode };
/** The page around one game: the game first, everything for grown-ups folded away below. */
export function YearGamePage({ year, codes, tip, name, text, path, subject, crumbs, levels, standards, curriculumNote, starsNote, care, folds, children }: PageProps) {
  const schema = { '@context': 'https://schema.org', '@type': ['LearningResource', 'WebApplication'], name: name.ms, url: SITE_URL + path, inLanguage: ['ms-MY', 'en'], applicationCategory: 'EducationalApplication', operatingSystem: 'Modern browser', isAccessibleForFree: true, educationalLevel: `Tahun ${year}`, teaches: text.ms };
  return <CurriculumShell path={path} title={name} description={bi(`${text.ms} · ${subject.ms} Tahun ${year}, KSSR (Semakan 2017)`, `${text.en} · Year ${year} ${subject.en}, KSSR (2017 revision)`)} extraCrumbs={[...crumbs, { path, title: name }]}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
    <section className="px-3 py-6 sm:px-6 sm:py-10" aria-label={name.ms}>{children}</section>
    <GoodToKnow title={<T t={bi('Untuk ibu bapa dan guru', 'For parents and teachers')} />}>
      <Fold title={<T t={bi('Apa yang dilatih?', 'What does it practise?')} />}><ul>{levels.map((l) => <li key={l.level}><b><T t={bi(`Tahap ${l.level}: ${l.name.ms}`, `Level ${l.level}: ${l.name.en}`)} /></b> · SP {l.codes.join(', ')}</li>)}</ul><ul>{codes.map((code) => <li key={code}>SP {code}: <T t={standards[code]} /></li>)}</ul></Fold>
      <Fold title={<T t={bi('Bagaimana membantu di rumah?', 'How can I help at home?')} />}><p><T t={tip} /></p></Fold>
      {care && <Fold title={<T t={bi('Keselamatan', 'Safety')} />}><p>{care}</p></Fold>}
      {folds}
      <Fold title={<T t={bi('Bintang dan data', 'Stars and data')} />}><p>{starsNote}</p></Fold>
      <Fold title={<T t={bi('Rujukan kurikulum', 'Curriculum reference')} />}><p>{curriculumNote}</p></Fold>
    </GoodToKnow>
  </CurriculumShell>;
}
type Props = Omit<PageProps, 'year' | 'codes' | 'tip'> & { id: NewGame };
export const GamePage = ({ id, ...rest }: Props) => <YearGamePage year={2} codes={games[id].codes} tip={pageWords[id].tip} {...rest} />;
export const gameMetadata = (id: NewGame, path: string) => createEducationalMetadata({ title: `${pageWords[id].seoTitle} | Zalea Studio`, description: pageWords[id].seo, path });
