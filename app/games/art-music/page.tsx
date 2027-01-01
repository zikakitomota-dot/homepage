import { SiteHeader } from '@/components/site-header';
import { Fold } from '@/components/good-to-know';
import { SiteFooter } from '@/components/site-footer';
import { CarouselHub } from '@/components/games/carousel';
import { SubjectPage } from '@/components/games/subject-page';
import { gameRegistry } from '@/lib/games/registry';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({
  title: 'Art & Music Games for Kids | Colours, Beats and Bells',
  description: 'Free art and music games for kids: mix paint, finish a mirror picture, copy a drum beat and put bells in order from low to high.',
  path: '/games/art-music',
});

const games = gameRegistry.filter(game => game.subjectId === 'art-music' && game.status === 'available');

export default function ArtMusicPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Art & Music Games', url: `${SITE_URL}/games/art-music`, mainEntity: { '@type': 'ItemList', itemListElement: games.map((game, index) => ({ '@type': 'ListItem', position: index + 1, name: game.title, url: `${SITE_URL}${game.route}` })) } }) }} />
    <SubjectPage subject="art-music" crumb="Art &amp; Music" title="Art &amp; Music Games"
      intro={<p>Mix colours, finish pictures, copy a beat and sort high and low sounds. Each finished game paints one animal on the carousel and adds its instrument to the tune.</p>}
      gamesId="art-music-games"
      games={<CarouselHub games={games.map(game => ({ slug: game.gameId, title: game.title, route: game.route! }))} />}>
      <Fold title="Sound in these games">
        <p>Copy the Beat and Bell Ladder use sound, and so does the carousel ride. Nothing plays until a button, drum or bell is pressed. Every sound is also shown on the screen, so the games work with the sound off.</p>
      </Fold>
      <Fold title="Try it away from the screen">
        <p>Mix real paint and guess the colour first. Fold a wet painting in half to print its mirror. Clap a short beat and let your child clap it back, then swap. Tap glasses with different amounts of water and put them in order from low to high.</p>
      </Fold>
    </SubjectPage>
  </main><SiteFooter /></div>;
}
