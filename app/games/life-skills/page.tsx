import { House } from 'lucide-react';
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
  'daily-routine-builder': 'Morning, after school or bedtime · 6 jobs, then your own plan · No timer · Free',
  'ten-second-bell': '3 goes a game · Easy, Medium, Hard · Free',
  'needs-vs-wants': '5 market days, picked from 9 · No timer · Free',
  'money-match': '80 validated challenges per currency · MYR and USD · 10 per session · No timer · Free',
};

export default function LifeSkillsPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Life Skills Games', url: `${SITE_URL}/games/life-skills`, mainEntity: { '@type': 'ItemList', itemListElement: available.map((game, index) => ({ '@type': 'ListItem', position: index + 1, name: game.title, url: `${SITE_URL}${game.route}` })) } }) }} />
    <SubjectPage subject="life-skills" crumb="Life Skills" title="Life Skills Games"
      intro={<p>Practise useful everyday skills through interactive challenges about time, money, routines and making decisions.</p>}
      badges={['Free · No login', `${available.length} games · No rush`]}
      cover={{ kicker: 'Welcome to', world: 'My Town', icon: House, unit: 'lights on', slugs: available.map(game => game.gameId) }}
      gamesId="life-skills-ready" gamesHeading="Choose a game" gamesIntro={<p>Finish a game to light up its building in town.</p>}
      games={<TownHub games={available.map(game => ({ slug: game.gameId, title: game.title.split(' —')[0], description: game.description, detail: details[game.gameId] ?? 'No timer · Free', route: game.route! }))} planned={planned.map(game => ({ slug: game.gameId, title: game.title }))} />}>
      <SubjectSection id="life-skills-practise" heading="Practise, explain, use it again">
        <p>Life Skills games use clear examples without suggesting that every family, school or community follows the same routine. Learners can take their time, read the feedback, and connect the skill to a situation that is familiar to them.</p>
        <SubjectLinks links={[{ href: '/games/my-learning-journey', label: 'My Learning Journey' }, { href: '/games/math', label: 'Explore Mathematics Games' }, { href: '/resources', label: 'Find another free resource' }]} />
      </SubjectSection>
    </SubjectPage>
  </main><SiteFooter /></div>;
}
