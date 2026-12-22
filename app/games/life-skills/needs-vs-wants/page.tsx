import Link from 'next/link';
import { NeedsVsWantsGame } from '@/components/games/needs-vs-wants-game';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const path = '/games/life-skills/needs-vs-wants';
export const metadata = createEducationalMetadata({
  title: 'Needs vs Wants | Free Money Choices Game for Kids',
  description: 'Shop with a few coins. Get what today needs first, then choose a treat or save what is left. A free game for kids with no timer.',
  path,
});
const jsonLd = { '@context': 'https://schema.org', '@graph': [
  { '@type': ['LearningResource', 'WebApplication'], name: 'Needs vs Wants', url: `${SITE_URL}${path}`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any modern web browser', educationalLevel: 'Beginner', isAccessibleForFree: true, learningResourceType: 'Interactive game', teaches: ['Telling needs from wants', 'Choosing within a budget', 'Saving or spending what is left'] },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE_URL}/games` }, { '@type': 'ListItem', position: 3, name: 'Life Skills', item: `${SITE_URL}/games/life-skills` }, { '@type': 'ListItem', position: 4, name: 'Needs vs Wants', item: `${SITE_URL}${path}` }] },
] };
const link = 'inline-flex min-h-[44px] items-center font-semibold text-orange-800 underline focus-visible:ring-2 focus-visible:ring-orange-700';

export default function Page() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main data-subject-tone="life-skills"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
    <section className="border-b border-orange-200 bg-orange-50/60"><div className="mx-auto max-w-[1000px] px-4 py-8 sm:px-6 lg:px-8"><nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-muted-foreground"><Link href="/" className="underline">Home</Link><span aria-hidden="true">/</span><Link href="/games" className="underline">Games</Link><span aria-hidden="true">/</span><Link href="/games/life-skills" className="underline">Life Skills</Link><span aria-hidden="true">/</span><span aria-current="page">Needs vs Wants</span></nav><h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">Needs vs Wants</h1><p className="mt-3 max-w-2xl text-lg leading-8 text-muted-foreground">A few coins, a busy market. What does today need?</p></div></section>
    <div className="bg-orange-50/30 px-3 py-8 sm:px-6 sm:py-12"><NeedsVsWantsGame /></div>
    <section className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:px-8"><h2 className="text-2xl font-bold">What children practise</h2>
      <ol className="mt-5 grid gap-4 sm:grid-cols-3">{[['1', 'Needs first', 'What today really calls for.'], ['2', 'Coins that run out', 'If it costs too much, put something back.'], ['3', 'Treat or save', 'Both are good choices.']].map(([number, title, text]) => <li key={number} className="rounded-xl border bg-white p-5"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-900">{number}</span><h3 className="mt-3 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></li>)}</ol>
      <details className="mt-6 max-w-3xl rounded-xl border bg-white p-5"><summary className="cursor-pointer font-bold">For parents and teachers</summary><p className="mt-3 leading-7 text-muted-foreground">The same thing can be a need on one day and a want on another: an umbrella in the rain, or an umbrella at the pool. Wants are never marked wrong. Families decide differently, so ask, “What would we need today?” The coins are made up and do not show real prices.</p><p className="mt-3 leading-7 text-muted-foreground">No sign-in. Stars stay on this device. We only count that a game was started or finished, not the answers.</p></details>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1"><Link href="/games/life-skills/daily-routine-builder" className={link}>Play Daily Routine Builder</Link><Link href="/games/life-skills" className={link}>Back to Life Skills Games</Link></div>
    </section>
  </main><SiteFooter /></div>;
}
