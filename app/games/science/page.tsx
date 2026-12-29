import { Tent } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { NatureCamp } from '@/components/games/nature-camp';
import { SubjectLinks, SubjectPage, SubjectSection } from '@/components/games/subject-page';
import { gameRegistry } from '@/lib/games/registry';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({ title: 'Free Science Games for Kids | Zalea Studio', description: 'Explore animal habitats, living and non-living things, the five senses and weather with free interactive Level 1 science games.', path: '/games/science' });
const jsonLd = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'CollectionPage', name: 'Free Science Games for Kids', url: `${SITE_URL}/games/science`, description: 'Free interactive Level 1 science games for young learners.', isAccessibleForFree: true },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE_URL}/games` }, { '@type': 'ListItem', position: 3, name: 'Science', item: `${SITE_URL}/games/science` }] },
] };

const details: Record<string, string> = {
  'animal-habitats': '16 animals · 3 difficulties · Free',
  'living-or-non-living': '60-challenge bank · 10 per session · Free',
  'five-senses-explorer': '80 challenges · 2 modes · No timer · Free',
  'weigh-it-up': 'New parcels every time · Easy, Medium, Hard · Free',
  'mirror-maze': 'New mazes every time · Easy, Medium, Hard · Free',
  'weather-explorer': '80 challenges · 2 modes · No timer · Free',
};
const games = gameRegistry.filter(game => game.subjectId === 'science' && game.status === 'available');

export default function ScienceGamesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
    <SubjectPage subject="science" crumb="Science" title="Science Games for Young Explorers"
      intro={<p>Observe animals, plants, objects and environments. Each short activity helps children notice evidence and explain a scientific choice.</p>}
      badges={['Free · No login required', `${games.length} games · No timers`]}
      cover={{ kicker: 'Welcome to', world: 'Nature Camp', icon: Tent, unit: 'specimens', slugs: games.map(game => game.gameId) }}
      gamesId="science-available" gamesHeading="Choose a game" gamesIntro={<p>Follow the trail. Finish a game to wake up its stop and collect a specimen.</p>}
      games={<NatureCamp games={games.map(game => ({ slug: game.gameId, title: game.title.split(' —')[0], description: game.description, detail: details[game.gameId] ?? 'No timer · Free', route: game.route! }))} />}>
      <SubjectSection band id="science-think" heading="Think like a scientist">
        <p>Science starts with careful observation. In Animal Habitats, learners connect visible features with environmental needs. In Living or Non-Living?, they look beyond movement and use evidence such as growth, cells and life processes. In Five Senses Explorer, they connect a supplied observation with a sense and make careful, safe decisions. Weather Explorer connects observations with fictional forecasts, suitable clothing and weather-safety choices. Mirror Maze shows how light travels and bounces.</p>
        <SubjectLinks links={[{ href: '/games/my-learning-journey', label: 'My Learning Journey' }, { href: '/resources', label: 'Find another free resource' }]} />
      </SubjectSection>
    </SubjectPage>
  </main><SiteFooter /></div>;
}
