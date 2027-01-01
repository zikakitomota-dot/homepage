import { SiteHeader } from '@/components/site-header';
import { Fold } from '@/components/good-to-know';
import { SiteFooter } from '@/components/site-footer';
import { PuzzleBoxHub } from '@/components/games/puzzle-box-hub';
import { SubjectLinks, SubjectPage } from '@/components/games/subject-page';
import { gameRegistry } from '@/lib/games/registry';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({ title: 'Logic & Brain Games | Free Patterns & Memory Games', description: 'Play Secret Rule, Horse Hop, What Changed? and more: free games for patterns, memory, planning and beginner reasoning.', path: '/games/logic' });
// The newest puzzles come first in the box and carry a New tag.
const newest = ['pattern-detective-level-2', 'secret-rule', 'horse-hop', 'tangle-free', 'what-changed'];
const logicGames = gameRegistry.filter(game => game.subjectId === 'logic' && game.status === 'available');
const games = [...newest.flatMap(id => logicGames.filter(game => game.gameId === id)), ...logicGames.filter(game => !newest.includes(game.gameId))];
export default function LogicPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Logic & Brain Games', url: `${SITE_URL}/games/logic`, mainEntity: { '@type': 'ItemList', itemListElement: games.map((game, index) => ({ '@type': 'ListItem', position: index + 1, name: game.title, url: `${SITE_URL}${game.route}` })) } }) }} />
    <SubjectPage subject="logic" crumb="Logic & Brain Games" title="Logic & Brain Games"
      intro={<p>Explore patterns, sequences and clever visual puzzles that build observation and problem-solving skills. Start with a clue you can see, count or describe.</p>}
      gamesId="logic-available"
      games={<PuzzleBoxHub games={games.map(game => ({ slug: game.gameId, title: game.title.split(' —')[0], route: game.route!, isNew: newest.includes(game.gameId) }))} />}>
      <Fold title="Look, notice, explain">
        <p>Young beginners can recognise a repeating group before naming its rule. Count the objects, compare one feature at a time, and explain what changes. Reading the explanation matters more than rushing to the next answer.</p>
        <p>Pictures use distinct shapes and directions, with text descriptions for nonvisual play. Completed practice joins the same private, browser-local Learning Journey as the other subjects.</p>
        <SubjectLinks links={[{ href: '/games/math', label: 'Explore Mathematics Games' }]} />
      </Fold>
    </SubjectPage>
  </main><SiteFooter /></div>;
}
