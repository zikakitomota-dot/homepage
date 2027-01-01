import { SiteHeader } from '@/components/site-header';
import { Fold } from '@/components/good-to-know';
import { SiteFooter } from '@/components/site-footer';
import { TownHub } from '@/components/games/town';
import { SubjectLinks, SubjectPage } from '@/components/games/subject-page';
import { gameRegistry } from '@/lib/games/registry';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({
  title: 'Life Skills Games | Free Everyday Learning Activities',
  description: 'Practise useful everyday skills through free interactive challenges about telling time, money, routines, road safety and making decisions.',
  path: '/games/life-skills',
});

const games = gameRegistry.filter(game => game.subjectId === 'life-skills');
const available = games.filter(game => game.status === 'available');
const planned = games.filter(game => game.status === 'planned');

export default function LifeSkillsPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Life Skills Games', url: `${SITE_URL}/games/life-skills`, mainEntity: { '@type': 'ItemList', itemListElement: available.map((game, index) => ({ '@type': 'ListItem', position: index + 1, name: game.title, url: `${SITE_URL}${game.route}` })) } }) }} />
    <SubjectPage subject="life-skills" crumb="Life Skills" title="Life Skills Games"
      intro={<p>Practise useful everyday skills through interactive challenges about time, money, routines and making decisions.</p>}
      gamesId="life-skills-ready"
      games={<TownHub games={available.map(game => ({ slug: game.gameId, title: game.title.split(' —')[0], route: game.route! }))} planned={planned.map(game => ({ slug: game.gameId, title: game.title }))} />}>
      <Fold title="Practise, explain, use it again">
        <p>Life Skills games use clear examples without suggesting that every family, school or community follows the same routine. Learners can take their time, read the feedback, and connect the skill to a situation that is familiar to them.</p>
        <SubjectLinks links={[{ href: '/games/math', label: 'Explore Mathematics Games' }]} />
      </Fold>
    </SubjectPage>
  </main><SiteFooter /></div>;
}
