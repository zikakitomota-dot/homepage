import { ArrowRight, Hash, Minus, Plus, Shapes } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { GameLaunchLink } from '@/components/games/game-launch-link';
import { SubjectLinks, SubjectPage, SubjectSection } from '@/components/games/subject-page';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({ title: 'Free Mathematics Games for Kids | Zalea Studio', description: 'Practise early addition, subtraction, number sense, shapes and geometry with free ten-question mathematics games for young learners.', path: '/games/math' });
const jsonLd = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'CollectionPage', name: 'Free Mathematics Games for Kids', url: `${SITE_URL}/games/math`, description: 'Free interactive Level 1 addition, subtraction, shapes and geometry games.', isAccessibleForFree: true },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE_URL}/games` }, { '@type': 'ListItem', position: 3, name: 'Mathematics', item: `${SITE_URL}/games/math` }] },
] };

export default function MathematicsGamesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
    <SubjectPage subject="maths" crumb="Mathematics" title="Mathematics Games for Young Learners"
      intro={<p>Build early mathematical thinking through short Level 1 adventures. Compare and order numbers, join groups, take quantities away, or explore shapes and symmetry.</p>}
      badges={['Free · No login required', '4 games · Level 1']}
      cover={{ kicker: 'Level 1', world: 'Maths Games', icon: Shapes, slugs: ['addition-level-1', 'subtraction-level-1', 'shapes-and-geometry', 'number-sense'] }}
      gamesId="maths-games" gamesHeading="Choose a game"
      games={<div className="sp-skills"><GameCard icon={<Plus />} title="Addition Level 1" description="Join quantities and solve addition within 10 and 20." href="/games/math/addition-level-1" label="Play Addition Level 1" badge="10 questions per round" /><GameCard icon={<Minus />} title="Subtraction Adventure" description="Take objects away, find missing numbers and move backwards on number lines." href="/games/math/subtraction-level-1" label="Play Subtraction Adventure" badge="60-question bank" /><GameCard icon={<Shapes />} title="Shapes & Geometry — Level 1" description="Name 2D shapes, count sides and corners, match objects and find simple symmetry." href="/games/math/shapes-and-geometry" label="Play Shapes & Geometry" badge="60-question bank" /><GameCard icon={<Hash />} title="Number Sense — Level 1" description="Compare and order quantities, fill counting gaps and explore number lines from 0 to 20." href="/games/math/number-sense" label="Play Number Sense" badge="New · 80 challenges per mode" /></div>}>
      <SubjectSection band id="maths-start" heading="Choosing where to start">
        <p>Start with Addition when a learner is joining groups, choose Subtraction when they are taking part of a group away, or use Shapes &amp; Geometry to practise visual properties and spatial language. Choose Number Sense for comparing, ordering, counting sequences and number-line positions before arithmetic. All four games use immediate feedback and ten-question sessions.</p>
        <SubjectLinks links={[{ href: '/games/my-learning-journey', label: 'My Learning Journey' }, { href: '/resources', label: 'Find another free resource' }]} />
      </SubjectSection>
    </SubjectPage></main><SiteFooter /></div>;
}

function GameCard({ icon, title, description, href, label, badge }: { icon: React.ReactNode; title: string; description: string; href: string; label: string; badge: string }) {
  return <article className="sp-card sp-game"><span className="sp-skill-icon" aria-hidden="true">{icon}</span><p className="sp-muted">{badge}</p><h3>{title}</h3><p className="sp-muted">{description}</p><GameLaunchLink subject="mathematics" className="sp-launch" href={href} data-ga-event="game_launch" data-ga-label={href.split('/').pop()}>{label}<ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></GameLaunchLink></article>;
}
