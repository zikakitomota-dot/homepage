import { Fold } from '@/components/good-to-know';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { WorkshopHub } from '@/components/games/workshop';
import { SubjectPage } from '@/components/games/subject-page';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({ title: 'Free Mathematics Games for Kids | Zalea Studio', description: 'Practise early addition, subtraction, number sense and shapes, count hidden blocks and solve number puzzles with free maths games for young learners.', path: '/games/math' });
const jsonLd = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'CollectionPage', name: 'Free Mathematics Games for Kids', url: `${SITE_URL}/games/math`, description: 'Free interactive addition, subtraction, number, shapes and counting games.', isAccessibleForFree: true },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE_URL}/games` }, { '@type': 'ListItem', position: 3, name: 'Mathematics', item: `${SITE_URL}/games/math` }] },
] };

const workshopGames = [
  { slug: 'addition-level-1', title: 'Addition Level 1', route: '/games/math/addition-level-1' },
  { slug: 'addition-level-2', title: 'Addition Level 2', route: '/games/math/addition-level-2' },
  { slug: 'subtraction-level-1', title: 'Subtraction Adventure', route: '/games/math/subtraction-level-1' },
  { slug: 'subtraction-level-2', title: 'Subtraction Level 2', route: '/games/math/subtraction-level-2' },
  { slug: 'number-sense', title: 'Number Sense', route: '/games/math/number-sense' },
  { slug: 'shapes-and-geometry', title: 'Shapes & Geometry', route: '/games/math/shapes-and-geometry' },
  { slug: 'hidden-blocks', title: 'Hidden Blocks', route: '/games/math/hidden-blocks' },
  { slug: 'make-the-number', title: 'Make the Number', route: '/games/math/make-the-number' },
  { slug: 'share-it-out', title: 'Share It Out', route: '/games/math/share-it-out' },
  { slug: 'times-table-parade', title: 'Times Table Parade', route: '/games/math/times-table-parade' },
  { slug: 'pizza-party', title: 'Pizza Party', route: '/games/math/pizza-party' },
];

export default function MathematicsGamesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
    <SubjectPage subject="maths" crumb="Mathematics" title="Mathematics Games for Young Learners"
      intro={<p>Build early mathematical thinking through short adventures. Compare and order numbers, join groups, take quantities away, or explore shapes and symmetry.</p>}
      gamesId="maths-games"
      games={<WorkshopHub games={workshopGames} />}>
      <Fold title="Choosing where to start">
        <p>Start with Addition when a learner is joining groups, choose Subtraction when they are taking part of a group away, or use Shapes &amp; Geometry to practise visual properties and spatial language. Choose Number Sense for comparing, ordering, counting sequences and number-line positions before arithmetic. Those four use immediate feedback and ten-question sessions. When those feel easy, Addition and Subtraction Level 2 use blocks to teach tens and ones. Share It Out shows dividing as fair sharing, and Times Table Parade shows multiplying as equal rows. Hidden Blocks and Make the Number are puzzles with Easy, Medium and Hard.</p>
      </Fold>
    </SubjectPage></main><SiteFooter /></div>;
}
