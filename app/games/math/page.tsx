import { Blocks } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { WorkshopHub } from '@/components/games/workshop';
import { SubjectLinks, SubjectPage, SubjectSection } from '@/components/games/subject-page';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({ title: 'Free Mathematics Games for Kids | Zalea Studio', description: 'Practise early addition, subtraction, number sense, shapes and geometry with free ten-question mathematics games for young learners.', path: '/games/math' });
const jsonLd = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'CollectionPage', name: 'Free Mathematics Games for Kids', url: `${SITE_URL}/games/math`, description: 'Free interactive Level 1 addition, subtraction, shapes and geometry games.', isAccessibleForFree: true },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE_URL}/games` }, { '@type': 'ListItem', position: 3, name: 'Mathematics', item: `${SITE_URL}/games/math` }] },
] };

const workshopGames = [
  { slug: 'addition-level-1', title: 'Addition Level 1', description: 'Join quantities and solve addition within 10 and 20.', detail: '10 questions per round · No timer · Free', route: '/games/math/addition-level-1' },
  { slug: 'subtraction-level-1', title: 'Subtraction Adventure', description: 'Take objects away, find missing numbers and move backwards on number lines.', detail: '60-question bank · No timer · Free', route: '/games/math/subtraction-level-1' },
  { slug: 'number-sense', title: 'Number Sense', description: 'Compare and order quantities, fill counting gaps and explore number lines from 0 to 20.', detail: '80 challenges per mode · No timer · Free', route: '/games/math/number-sense' },
  { slug: 'shapes-and-geometry', title: 'Shapes & Geometry', description: 'Name 2D shapes, count sides and corners, match objects and find simple symmetry.', detail: '60-question bank · No timer · Free', route: '/games/math/shapes-and-geometry' },
];

export default function MathematicsGamesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
    <SubjectPage subject="maths" crumb="Mathematics" title="Mathematics Games for Young Learners"
      intro={<p>Build early mathematical thinking through short Level 1 adventures. Compare and order numbers, join groups, take quantities away, or explore shapes and symmetry.</p>}
      badges={['Free · No login required', '4 games · Level 1']}
      cover={{ kicker: 'Welcome to the', world: 'Toy Workshop', icon: Blocks, unit: 'toys built', slugs: workshopGames.map(game => game.slug) }}
      gamesId="maths-games" gamesHeading="Choose a game" gamesIntro={<p>Finish a game to build its toy for the workshop shelf.</p>}
      games={<WorkshopHub games={workshopGames} />}>
      <SubjectSection band id="maths-start" heading="Choosing where to start">
        <p>Start with Addition when a learner is joining groups, choose Subtraction when they are taking part of a group away, or use Shapes &amp; Geometry to practise visual properties and spatial language. Choose Number Sense for comparing, ordering, counting sequences and number-line positions before arithmetic. All four games use immediate feedback and ten-question sessions.</p>
        <SubjectLinks links={[{ href: '/games/my-learning-journey', label: 'My Learning Journey' }, { href: '/resources', label: 'Find another free resource' }]} />
      </SubjectSection>
    </SubjectPage></main><SiteFooter /></div>;
}
