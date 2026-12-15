import { House, ListChecks, Scale } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { TownHub } from '@/components/games/town';
import { SubjectLinks, SubjectPage, SubjectSection } from '@/components/games/subject-page';
import { gameRegistry } from '@/lib/games/registry';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({
  title: 'Life Skills Games | Free Everyday Learning Activities',
  description: 'Practise useful everyday skills through free interactive challenges about telling time, money, routines and making decisions.',
  path: '/games/life-skills',
});

const games = gameRegistry.filter(game => game.subjectId === 'life-skills');
const available = games.filter(game => game.status === 'available');
const planned = games.filter(game => game.status === 'planned');
const details: Record<string, string> = {
  'time-detective': '60 reviewed time challenges · 10 per session · No timer · Free',
  'money-match': '80 validated challenges per currency · MYR and USD · 10 per session · No timer · Free',
};
const plannedIcons = { 'daily-routine-builder': ListChecks, 'needs-vs-wants': Scale } as const;

export default function LifeSkillsPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Life Skills Games', url: `${SITE_URL}/games/life-skills`, mainEntity: { '@type': 'ItemList', itemListElement: available.map((game, index) => ({ '@type': 'ListItem', position: index + 1, name: game.title, url: `${SITE_URL}${game.route}` })) } }) }} />
    <SubjectPage subject="life-skills" crumb="Life Skills" title="Life Skills Games"
      intro={<p>Practise useful everyday skills through interactive challenges about time, money, routines and making decisions.</p>}
      badges={['Free · No login', `${available.length} games · No timers`]}
      cover={{ kicker: 'Welcome to', world: 'My Town', icon: House, unit: 'lights on', slugs: available.map(game => game.gameId) }}
      gamesId="life-skills-ready" gamesHeading="Choose a game" gamesIntro={<p>Finish a game to light up its building in town.</p>}
      games={<TownHub games={available.map(game => ({ slug: game.gameId, title: game.title.split(' —')[0], description: game.description, detail: details[game.gameId] ?? 'No timer · Free', route: game.route! }))} planned={planned.map(game => ({ slug: game.gameId, title: game.title }))} />}>
      <SubjectSection band id="life-skills-planned" heading="More Life Skills adventures are planned">
        <p>These ideas are part of the roadmap, but they are not playable links yet. We will only mark them available when their learning content and interactions are complete.</p>
        <div className="sp-skills" style={{ marginTop: 22 }}>{planned.map(game => { const Icon = plannedIcons[game.gameId as keyof typeof plannedIcons]; return <article key={game.gameId} className="sp-card"><span className="sp-skill-icon"><Icon aria-hidden="true" /></span><h3>{game.title}</h3><p>Planned · {game.description}</p></article>; })}</div>
      </SubjectSection>
      <SubjectSection id="life-skills-practise" heading="Practise, explain, use it again">
        <p>Life Skills games use clear examples without suggesting that every family, school or community follows the same routine. Learners can take their time, read the feedback, and connect the skill to a situation that is familiar to them.</p>
        <SubjectLinks links={[{ href: '/games/my-learning-journey', label: 'My Learning Journey' }, { href: '/games/math', label: 'Explore Mathematics Games' }, { href: '/resources', label: 'Find another free resource' }]} />
      </SubjectSection>
    </SubjectPage>
  </main><SiteFooter /></div>;
}
