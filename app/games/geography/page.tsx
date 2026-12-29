import { Compass, Globe2, Target } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { WorldMapHub } from '@/components/games/world-map-hub';
import { SkillCards, SubjectPage, SubjectSection, TipsCard } from '@/components/games/subject-page';
import { gameRegistry } from '@/lib/games/registry';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({
  title: 'Free Geography Games for Kids | Zalea Studio',
  description: 'Explore continents, oceans, flags and 30 famous landmarks with free interactive games for beginner geography learners.',
  path: '/games/geography',
});

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'Free Geography Games for Kids', url: `${SITE_URL}/games/geography`, description: 'Beginner geography practice using an interactive world map.', isAccessibleForFree: true },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE_URL}/games` },
      { '@type': 'ListItem', position: 3, name: 'Geography', item: `${SITE_URL}/games/geography` },
    ] },
  ],
};

const details: Record<string, string> = {
  'continent-explorer': '42-question bank · 10 per journey · Free',
  'ocean-explorer': '40-question bank · 10 per voyage · Free',
  'flag-detective': '96-question bank · 54 flags · 10 per case · Free',
  'flag-flash': 'New boards every time · Easy, Medium, Hard · Free',
  'treasure-steps': 'New maps every time · Easy, Medium, Hard · Free',
  'landmark-explorer': '60-question bank · 30 landmarks · 10 per journey · Free',
};
const games = gameRegistry.filter(game => game.subjectId === 'geography' && game.status === 'available');

export default function GeographyGamesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(pageJsonLd) }} />
    <SubjectPage subject="geography" crumb="Geography" title="Geography Games for Young Explorers"
      intro={<p>Build world awareness one clear challenge at a time. Geography Level 1 introduces continents, oceans, countries and national flags through accessible activities and memorable visual clues.</p>}
      badges={['Free · No login required', `${games.length} games · No timers`]}
      cover={{ kicker: 'Explore the', world: 'World Map', icon: Globe2, unit: 'stamps', slugs: games.map(game => game.gameId) }}
      gamesId="geography-level-one" gamesHeading="Explore the World" gamesIntro={<p>Finish a trip to collect its stamp. Made for beginners, about ages 6–9.</p>}
      games={<WorldMapHub games={games.map(game => ({ slug: game.gameId, title: game.title.split(' —')[0], description: game.description, detail: details[game.gameId] ?? 'No timer · Free', route: game.route! }))} />}>
      <SubjectSection band id="geography-practise" heading="What learners will practise">
        <SkillCards items={[
          { icon: Globe2, title: 'Recognise', text: 'Name the seven continents and five oceans, then notice their broad positions.' },
          { icon: Target, title: 'Locate', text: 'Find continents and ocean markers using touch, mouse or keyboard controls.' },
          { icon: Compass, title: 'Connect', text: 'Use countries, oceans and compass directions as geographic clues.' },
        ]} />
        <p style={{ marginTop: 22, fontSize: 14 }}>These are informal educational practice activities, not formal assessments or curriculum-accredited programmes. Children may meet different continent and ocean conventions in different countries and classrooms.</p>
      </SubjectSection>
      <SubjectSection id="geography-names" heading="Why the names sometimes vary">
        <div className="sp-grid-2">
          <div>
            <p>This game uses the common English-language seven-continent model: Africa, Antarctica, Asia, Europe, North America, South America and Australia. Some learning systems combine Europe and Asia as Eurasia, combine the Americas, or use Oceania as the continent name.</p>
            <p>Here, <strong>Australia</strong> names the continent, while <strong>Oceania</strong> describes the wider Pacific region that includes Australia, New Zealand and many island groups. The game explains that convention when it matters.</p>
          </div>
          <TipsCard heading="Continue learning away from the screen" items={['Find the same continents on a globe or classroom map.', 'Choose one country and locate its continent, nearby ocean and neighbours.', 'Compare the relative size and position of two continents.', 'Draw a simple world map from memory, then check it against the game.']} />
        </div>
      </SubjectSection>
    </SubjectPage>
  </main><SiteFooter /></div>;
}
