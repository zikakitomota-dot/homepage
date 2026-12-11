import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Badge } from '@/components/ui/badge';
import { FieldNotebookHub } from '@/components/games/field-notebook';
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
  'weather-explorer': '80 challenges · 2 modes · No timer · Free',
};
const games = gameRegistry.filter(game => game.subjectId === 'science' && game.status === 'available');

export default function ScienceGamesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
    <section className="border-b border-[#d8decf] bg-gradient-to-br from-[#edf3e7] via-[#f5f1e7] to-emerald-50"><div className="mx-auto max-w-[1000px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><nav className="flex items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><Link href="/games">Games</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><span aria-current="page">Science</span></nav><Badge className="mt-8 bg-green-100 text-green-800 hover:bg-green-100">Free · No login required</Badge><h1 className="mt-4 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Science Games for Young Explorers</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">Observe animals, plants, objects and environments. Each short activity helps children notice evidence and explain a scientific choice.</p></div></section>
    <section className="mx-auto max-w-[1000px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20" aria-labelledby="science-available"><h2 id="science-available" className="text-3xl font-bold">Ready to explore</h2><div className="mt-7"><FieldNotebookHub games={games.map(game => ({ slug: game.gameId, title: game.title.split(' —')[0], description: game.description, detail: details[game.gameId] ?? 'No timer · Free', route: game.route! }))} /></div><div className="mt-12 rounded-2xl border border-[#cad6bd] bg-[#f1f6ed] p-6 sm:p-8"><h2 className="text-2xl font-bold">Think like a scientist</h2><p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">Science starts with careful observation. In Animal Habitats, learners connect visible features with environmental needs. In Living or Non-Living?, they look beyond movement and use evidence such as growth, cells and life processes. In Five Senses Explorer, they connect a supplied observation with a sense and make careful, safe decisions. Weather Explorer connects observations with fictional forecasts, suitable clothing and weather-safety choices.</p></div></section>
  </main><SiteFooter /></div>;
}
