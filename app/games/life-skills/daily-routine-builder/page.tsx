import Link from 'next/link';
import { DailyRoutineGame } from '@/components/games/daily-routine-game';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const path = '/games/life-skills/daily-routine-builder';
export const metadata = createEducationalMetadata({
  title: 'Daily Routine Builder | Free Routine Game for Kids',
  description: 'Put morning, after-school and bedtime steps in an order that works, then make a routine of your own. A free game with no timer.',
  path,
});
const jsonLd = { '@context': 'https://schema.org', '@graph': [
  { '@type': ['LearningResource', 'WebApplication'], name: 'Daily Routine Builder', url: `${SITE_URL}${path}`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any modern web browser', educationalLevel: 'Beginner', isAccessibleForFree: true, learningResourceType: 'Interactive game', teaches: ['Putting steps in order', 'Everyday self-care steps', 'Planning a simple routine'] },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE_URL}/games` }, { '@type': 'ListItem', position: 3, name: 'Life Skills', item: `${SITE_URL}/games/life-skills` }, { '@type': 'ListItem', position: 4, name: 'Daily Routine Builder', item: `${SITE_URL}${path}` }] },
] };
const link = 'inline-flex min-h-[44px] items-center font-semibold text-orange-800 underline focus-visible:ring-2 focus-visible:ring-orange-700';

export default function Page() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main data-subject-tone="life-skills"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
    <section className="border-b border-orange-200 bg-orange-50/60"><div className="mx-auto max-w-[1000px] px-4 py-8 sm:px-6 lg:px-8"><nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-muted-foreground"><Link href="/" className="underline">Home</Link><span aria-hidden="true">/</span><Link href="/games" className="underline">Games</Link><span aria-hidden="true">/</span><Link href="/games/life-skills" className="underline">Life Skills</Link><span aria-hidden="true">/</span><span aria-current="page">Daily Routine Builder</span></nav><h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">Daily Routine Builder</h1><p className="mt-3 max-w-2xl text-lg leading-8 text-muted-foreground">Help the cat sort out the day, then plan your own.</p></div></section>
    <div className="bg-orange-50/30 px-3 py-8 sm:px-6 sm:py-12"><DailyRoutineGame /></div>
    <section className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:px-8"><h2 className="text-2xl font-bold">What children practise</h2>
      <ol className="mt-5 grid gap-4 sm:grid-cols-3">{[['1', 'Steps in order', 'What has to come first, and why.'], ['2', 'Small fixes', 'What to do when something goes wrong.'], ['3', 'My own plan', 'Three to five cards, in any order.']].map(([number, title, text]) => <li key={number} className="rounded-xl border bg-white p-5"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-900">{number}</span><h3 className="mt-3 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></li>)}</ol>
      <details className="mt-6 max-w-3xl rounded-xl border bg-white p-5"><summary className="cursor-pointer font-bold">For parents and teachers</summary><p className="mt-3 leading-7 text-muted-foreground">Families do things in different orders, so the game checks only what truly has to come first, such as socks before shoes. Any order that makes sense is accepted, and the plan at the end has no wrong answers. Try it with a real job at home and ask, “What comes next?”</p><p className="mt-3 leading-7 text-muted-foreground">No sign-in. Stars stay on this device. We only count that a game was started or finished, not the answers.</p></details>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1"><Link href="/games/life-skills/needs-vs-wants" className={link}>Play Needs vs Wants</Link><Link href="/games/life-skills" className={link}>Back to Life Skills Games</Link></div>
    </section>
  </main><SiteFooter /></div>;
}
