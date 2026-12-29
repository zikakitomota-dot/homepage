import { Brain } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { PuzzleBoxHub } from '@/components/games/puzzle-box-hub';
import { SubjectLinks, SubjectPage, SubjectSection } from '@/components/games/subject-page';
import { gameRegistry } from '@/lib/games/registry';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({ title: 'Logic & Brain Games | Free Patterns & Memory Games', description: 'Play Secret Rule, Horse Hop, What Changed? and more: free games for patterns, memory, planning and beginner reasoning.', path: '/games/logic' });
const details: Record<string, string> = {
  'secret-rule': 'New monsters every time · Easy, Medium, Hard · No timer · Free',
  'horse-hop': '24 boards · Easy, Medium, Hard · No timer · Free',
  'tangle-free': '24 boards · Easy, Medium, Hard · No timer · Free',
  'what-changed': 'New rooms every time · Easy, Medium, Hard · No timer · Free',
  'memory-match': '4, 6 or 8 pairs · 24 picture symbols · Free',
  'car-park-escape': '8 car parks · drag, tap or keyboard · No timer · Free',
  'pattern-detective': '60 reviewed puzzles · 10 per session · No timer · Free',
};
// The newest puzzles come first in the box and carry a New tag.
const newest = ['secret-rule', 'horse-hop', 'tangle-free', 'what-changed'];
const logicGames = gameRegistry.filter(game => game.subjectId === 'logic' && game.status === 'available');
const games = [...newest.flatMap(id => logicGames.filter(game => game.gameId === id)), ...logicGames.filter(game => !newest.includes(game.gameId))];
export default function LogicPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Logic & Brain Games', url: `${SITE_URL}/games/logic`, mainEntity: { '@type': 'ItemList', itemListElement: games.map((game, index) => ({ '@type': 'ListItem', position: index + 1, name: game.title, url: `${SITE_URL}${game.route}` })) } }) }} />
    <SubjectPage subject="logic" crumb="Logic & Brain Games" title="Logic & Brain Games"
      intro={<p>Explore patterns, sequences and clever visual puzzles that build observation and problem-solving skills. Start with a clue you can see, count or describe.</p>}
      badges={['Free · No login', `${games.length} games · No timers`]}
      cover={{ kicker: 'Open up', world: 'The Puzzle Box', icon: Brain, unit: 'pieces solved', slugs: games.map(game => game.gameId) }}
      gamesId="logic-available" gamesHeading="Choose a game" gamesIntro={<p>Solve a puzzle to fill its jigsaw piece with colour.</p>}
      games={<PuzzleBoxHub games={games.map(game => ({ slug: game.gameId, title: game.title.split(' —')[0], description: game.description, detail: details[game.gameId] ?? 'No timer · Free', route: game.route!, isNew: newest.includes(game.gameId) }))} />}>
      <SubjectSection band id="logic-explain" heading="Look, notice, explain">
        <p>Young beginners can recognise a repeating group before naming its rule. Count the objects, compare one feature at a time, and explain what changes. Reading the explanation matters more than rushing to the next answer.</p>
        <p>Pictures use distinct shapes and directions, with text descriptions for nonvisual play. Completed practice joins the same private, browser-local Learning Journey as the other subjects.</p>
        <SubjectLinks links={[{ href: '/games/my-learning-journey', label: 'My Learning Journey' }, { href: '/games/math', label: 'Explore Mathematics Games' }, { href: '/resources', label: 'Find another free resource' }]} />
      </SubjectSection>
    </SubjectPage>
  </main><SiteFooter /></div>;
}
