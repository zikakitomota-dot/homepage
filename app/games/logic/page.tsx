import Link from 'next/link';
import { Brain } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { PuzzleBoxHub } from '@/components/games/puzzle-box-hub';
import { gameRegistry } from '@/lib/games/registry';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({ title: 'Logic & Brain Games | Free Patterns & Memory Games', description: 'Play Pattern Detective, Memory Match and Car Park Escape: free games for visual patterns, memory, planning and beginner reasoning.', path: '/games/logic' });
const details: Record<string, string> = {
  'memory-match': '4, 6 or 8 pairs · 24 picture symbols · Free',
  'car-park-escape': '8 car parks · drag, tap or keyboard · No timer · Free',
  'pattern-detective': '60 reviewed puzzles · 10 per session · No timer · Free',
};
const games = gameRegistry.filter(game => game.subjectId === 'logic' && game.status === 'available');
export default function LogicPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Logic & Brain Games', url: `${SITE_URL}/games/logic`, mainEntity: { '@type': 'ItemList', itemListElement: games.map((game, index) => ({ '@type': 'ListItem', position: index + 1, name: game.title, url: `${SITE_URL}${game.route}` })) } }) }} />
    <section className="border-b border-purple-200 bg-purple-50/60"><div className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"><nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-muted-foreground"><Link href="/" className="underline">Home</Link><span aria-hidden="true">/</span><Link href="/games" className="underline">Games</Link><span aria-hidden="true">/</span><span aria-current="page">Logic &amp; Brain Games</span></nav><Brain className="mt-7 h-12 w-12 text-purple-800" aria-hidden="true" /><h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Logic &amp; Brain Games</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">Explore patterns, sequences and clever visual puzzles that build observation and problem-solving skills. Start with a clue you can see, count or describe.</p></div></section>
    <section className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="logic-available"><h2 id="logic-available" className="text-3xl font-bold">Ready to play</h2><div className="mt-7"><PuzzleBoxHub games={games.map(game => ({ slug: game.gameId, title: game.title.split(' —')[0], description: game.description, detail: details[game.gameId] ?? 'No timer · Free', route: game.route! }))} /></div></section>
    <section className="border-y bg-secondary/20"><div className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:px-8"><h2 className="text-2xl font-bold">Look, notice, explain</h2><p className="mt-4 max-w-3xl leading-8 text-muted-foreground">Young beginners can recognise a repeating group before naming its rule. Count the objects, compare one feature at a time, and explain what changes. Reading the explanation matters more than rushing to the next answer.</p><p className="mt-4 max-w-3xl leading-8 text-muted-foreground">Pictures use distinct shapes and directions, with text descriptions for nonvisual play. Completed practice joins the same private, browser-local Learning Journey as the other subjects.</p><div className="mt-5 flex flex-wrap gap-5"><Link href="/games/my-learning-journey" className="inline-flex min-h-12 items-center rounded font-semibold text-purple-800 underline focus-visible:ring-2 focus-visible:ring-purple-700">My Learning Journey</Link><Link href="/games/math" className="inline-flex min-h-12 items-center rounded font-semibold text-purple-800 underline focus-visible:ring-2 focus-visible:ring-purple-700">Explore Mathematics Games</Link><Link href="/resources" className="inline-flex min-h-12 items-center rounded font-semibold text-purple-800 underline focus-visible:ring-2 focus-visible:ring-purple-700">Find another free resource</Link></div></div></section>
  </main><SiteFooter /></div>;
}
