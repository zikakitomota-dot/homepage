import Link from 'next/link';
import { ChevronRight, Compass, Globe2, Map, Target } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Badge } from '@/components/ui/badge';
import { PassportHub } from '@/components/games/passport';
import { gameRegistry } from '@/lib/games/registry';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  'landmark-explorer': '60-question bank · 30 landmarks · 10 per journey · Free',
};
const games = gameRegistry.filter(game => game.subjectId === 'geography' && game.status === 'available');

export default function GeographyGamesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main style={{ '--primary': '201 96% 32%', '--ring': '201 96% 32%' } as React.CSSProperties}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(pageJsonLd) }} />
    <section className="border-b border-sky-100 bg-gradient-to-br from-sky-50 via-sky-50/60 to-sky-50/50"><div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb"><Link href="/" className="hover:text-foreground">Home</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><Link href="/games" className="hover:text-foreground">Games</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><span aria-current="page">Geography</span></nav>
      <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_auto]"><div><Badge className="bg-sky-100 text-sky-800 hover:bg-sky-100">Free · No login required</Badge><h1 className="mt-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl">Geography Games for Young Explorers</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">Build world awareness one clear challenge at a time. Geography Level 1 introduces continents, oceans, countries and national flags through accessible activities and memorable visual clues.</p></div><Globe2 className="hidden h-36 w-36 text-sky-600/80 lg:block" aria-hidden="true" /></div>
    </div></section>
    <section className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20" aria-labelledby="geography-level-one"><div className="mb-8 flex items-start gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700"><Map className="h-6 w-6" aria-hidden="true" /></span><div><Badge className="mb-2 bg-sky-100 text-sky-800 hover:bg-sky-100">LEVEL 1</Badge><h2 id="geography-level-one" className="text-3xl font-bold tracking-tight">Explore the World</h2><p className="mt-2 text-muted-foreground">Designed for beginners, approximately ages 6–9, with adult support whenever it helps.</p></div></div>
      <PassportHub games={games.map(game => ({ slug: game.gameId, title: game.title.split(' —')[0], description: game.description, detail: details[game.gameId] ?? 'No timer · Free', route: game.route! }))} />
    </section>
    <section className="border-y border-border/60 bg-secondary/30"><div className="mx-auto max-w-[1000px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><h2 className="text-3xl font-bold tracking-tight">What learners will practise</h2><div className="mt-7 grid gap-5 md:grid-cols-3"><Card><CardHeader><Globe2 className="h-7 w-7 text-sky-700" aria-hidden="true" /><CardTitle className="pt-2 text-xl">Recognise</CardTitle></CardHeader><CardContent className="text-muted-foreground">Name the seven continents and five oceans, then notice their broad positions.</CardContent></Card><Card><CardHeader><Target className="h-7 w-7 text-sky-700" aria-hidden="true" /><CardTitle className="pt-2 text-xl">Locate</CardTitle></CardHeader><CardContent className="text-muted-foreground">Find continents and ocean markers using touch, mouse or keyboard controls.</CardContent></Card><Card><CardHeader><Compass className="h-7 w-7 text-sky-700" aria-hidden="true" /><CardTitle className="pt-2 text-xl">Connect</CardTitle></CardHeader><CardContent className="text-muted-foreground">Use countries, continents and nearby oceans as geographic clues.</CardContent></Card></div><p className="mt-7 max-w-3xl text-sm leading-relaxed text-muted-foreground">These are informal educational practice activities, not formal assessments or curriculum-accredited programmes. Children may meet different continent and ocean conventions in different countries and classrooms.</p></div></section>
    <section className="mx-auto max-w-[1000px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><div className="grid gap-8 lg:grid-cols-2"><div><h2 className="text-3xl font-bold tracking-tight">Why the names sometimes vary</h2><p className="mt-4 flex-1 leading-relaxed text-muted-foreground">This game uses the common English-language seven-continent model: Africa, Antarctica, Asia, Europe, North America, South America and Australia. Some learning systems combine Europe and Asia as Eurasia, combine the Americas, or use Oceania as the continent name.</p><p className="mt-4 flex-1 leading-relaxed text-muted-foreground">Here, <strong className="text-foreground">Australia</strong> names the continent, while <strong className="text-foreground">Oceania</strong> describes the wider Pacific region that includes Australia, New Zealand and many island groups. The game explains that convention when it matters.</p></div><div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-6 sm:p-8"><h2 className="text-2xl font-bold">Continue learning away from the screen</h2><ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground"><li>Find the same continents on a globe or classroom map.</li><li>Choose one country and locate its continent, nearby ocean and neighbours.</li><li>Compare the relative size and position of two continents.</li><li>Draw a simple world map from memory, then check it against the game.</li></ul></div></div></section>
  </main><SiteFooter /></div>;
}
