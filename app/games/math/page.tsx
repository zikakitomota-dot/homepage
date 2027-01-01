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
  { slug: 'addition-level-1', title: 'Addition Level 1', description: 'Join quantities and solve addition within 10 and 20.', detail: '10 questions per round · No timer · Free', route: '/games/math/addition-level-1' },
  { slug: 'addition-level-2', title: 'Addition Level 2', description: 'Add bigger numbers with blocks, and swap ten ones for one ten.', detail: 'New sums every time · Easy, Medium, Hard · Free', route: '/games/math/addition-level-2' },
  { slug: 'subtraction-level-1', title: 'Subtraction Adventure', description: 'Take objects away, find missing numbers and move backwards on number lines.', detail: '60-question bank · No timer · Free', route: '/games/math/subtraction-level-1' },
  { slug: 'subtraction-level-2', title: 'Subtraction Level 2', description: 'Take away bigger numbers with blocks, and open a ten when the ones run out.', detail: 'New sums every time · Easy, Medium, Hard · Free', route: '/games/math/subtraction-level-2' },
  { slug: 'number-sense', title: 'Number Sense', description: 'Compare and order quantities, fill counting gaps and explore number lines from 0 to 20.', detail: '80 challenges per mode · No timer · Free', route: '/games/math/number-sense' },
  { slug: 'shapes-and-geometry', title: 'Shapes & Geometry', description: 'Name 2D shapes, count sides and corners, match objects and find simple symmetry.', detail: '60-question bank · No timer · Free', route: '/games/math/shapes-and-geometry' },
  { slug: 'hidden-blocks', title: 'Hidden Blocks', description: 'Count every block in the pile, even the ones you cannot see.', detail: 'New piles every time · Easy, Medium, Hard · Free', route: '/games/math/hidden-blocks' },
  { slug: 'make-the-number', title: 'Make the Number', description: 'Join number tiles with plus and minus to make the target.', detail: 'New numbers every time · Easy, Medium, Hard · Free', route: '/games/math/make-the-number' },
  { slug: 'share-it-out', title: 'Share It Out', description: 'Share treats so every friend gets the same.', detail: 'New shares every time · Easy, Medium, Hard · Free', route: '/games/math/share-it-out' },
  { slug: 'times-table-parade', title: 'Times Table Parade', description: 'March robots out in rows to see how times tables work.', detail: 'New parades every time · Easy, Medium, Hard · Free', route: '/games/math/times-table-parade' },
  { slug: 'pizza-party', title: 'Pizza Party', description: 'Cut a pizza into fair shares and fill orders for halves, thirds and quarters.', detail: 'New orders every time · Easy, Medium, Hard · Free', route: '/games/math/pizza-party' },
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
