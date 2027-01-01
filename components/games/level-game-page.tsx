// The page around a game with Easy, Medium and Hard: title, the game, how to play and one note for grown-ups.
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

type Area = { name: string; path: string; kicker: string; tone: string; band: string; ink: string; stage: string };
const areas = {
  english: { name: 'English Games', path: '/games/english', kicker: 'Free English Game', tone: 'english', band: 'border-violet-200 bg-violet-50/70', ink: 'text-violet-800', stage: 'bg-violet-50/30' },
  logic: { name: 'Logic & Brain Games', path: '/games/logic', kicker: 'Free Logic Game', tone: 'logic', band: 'border-purple-200 bg-purple-50/60', ink: 'text-purple-800', stage: 'bg-purple-50/30' },
  maths: { name: 'Mathematics', path: '/games/math', kicker: 'Free Mathematics Game', tone: 'maths', band: 'border-rose-100 bg-rose-50/60', ink: 'text-rose-800', stage: 'bg-rose-50/35' },
  science: { name: 'Science', path: '/games/science', kicker: 'Free Science Game', tone: 'science', band: 'border-[#d8decf] bg-[#edf3e7]', ink: 'text-sage-foreground', stage: 'bg-[#f1f6ed]' },
  geography: { name: 'Geography', path: '/games/geography', kicker: 'Free Geography Game', tone: 'geography', band: 'border-sky-100 bg-sky-50/60', ink: 'text-sky-800', stage: 'bg-sky-50/30' },
  'life-skills': { name: 'Life Skills', path: '/games/life-skills', kicker: 'Free Life Skills Game', tone: 'life-skills', band: 'border-orange-200 bg-orange-50/60', ink: 'text-orange-800', stage: 'bg-orange-50/30' },
  'art-music': { name: 'Art & Music', path: '/games/art-music', kicker: 'Free Art & Music Game', tone: 'art-music', band: 'border-teal-100 bg-teal-50/60', ink: 'text-teal-800', stage: 'bg-teal-50/30' },
} satisfies Record<string, Area>;

export function LevelGamePage({ area = 'logic', title, path, kind, intro, teaches, help, note, children }: { area?: keyof typeof areas; title: string; path: string; kind: string; intro: string; teaches: readonly string[]; help: readonly (readonly [string, string])[]; note: string; children: ReactNode }) {
  const place: Area = areas[area];
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': ['LearningResource', 'WebApplication'], name: title, url: `${SITE_URL}${path}`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any modern web browser', educationalLevel: 'Beginner', isAccessibleForFree: true, learningResourceType: 'Interactive game', teaches },
    { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Games', '/games'], [place.name, place.path], [title, path]].map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${SITE_URL}${item}` })) },
  ] };
  return <div className="min-h-screen bg-background"><SiteHeader /><main data-subject-tone={place.tone}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
    <section className={`border-b ${place.band}`}><div className="mx-auto max-w-[1000px] px-4 py-8 sm:px-6 lg:px-8"><nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-muted-foreground"><Link href="/" className="underline">Home</Link><span aria-hidden="true">/</span><Link href="/games" className="underline">Games</Link><span aria-hidden="true">/</span><Link href={place.path} className="underline">{place.name}</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav><p className={`mt-6 text-sm font-bold ${place.ink}`}>{place.kicker} · {kind}</p><h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1><p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">{intro}</p></div></section>
    <div className={`px-3 py-8 sm:px-6 sm:py-12 ${place.stage}`}>{children}</div>
    <section className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:px-8"><h2 className="text-2xl font-bold">How to play</h2><dl className="mt-5 grid gap-5 sm:grid-cols-3">{help.map(([name, text]) => <div key={name} className="rounded-xl border bg-white p-5"><dt className="font-bold">{name}</dt><dd className="mt-2 leading-7 text-muted-foreground">{text}</dd></div>)}</dl>
      <details className="mt-6 max-w-3xl leading-7 text-muted-foreground"><summary className="cursor-pointer py-3 font-bold text-foreground">For grown-ups</summary><p className="mt-2">{note}</p><p className="mt-3">Only aggregate game-start and game-completion events are sent by this game. Stars and stickers stay in this browser.</p></details></section>
  </main><SiteFooter /></div>;
}
