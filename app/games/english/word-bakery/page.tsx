import Link from 'next/link';
import { WordBakeryGame } from '@/components/games/word-bakery-game';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const path = '/games/english/word-bakery';
export const metadata = createEducationalMetadata({
  title: 'Word Bakery | Free Phonics and Spelling Game for Kids',
  description: 'Hear a word, then bake it with letter biscuits. A free phonics and spelling game with short words and letter teams like sh and ck. No timer.',
  path,
});
const jsonLd = { '@context': 'https://schema.org', '@graph': [
  { '@type': ['LearningResource', 'WebApplication'], name: 'Word Bakery', url: `${SITE_URL}${path}`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any modern web browser', educationalLevel: 'Beginner', isAccessibleForFree: true, learningResourceType: 'Interactive game', teaches: ['Hearing sounds in short words', 'Spelling three-sound words', 'Reading short words', 'Letter teams: sh, ch, ck, ng and ll'] },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE_URL}/games` }, { '@type': 'ListItem', position: 3, name: 'English Games', item: `${SITE_URL}/games/english` }, { '@type': 'ListItem', position: 4, name: 'Word Bakery', item: `${SITE_URL}${path}` }] },
] };
const link = 'inline-flex min-h-[44px] items-center font-semibold text-violet-800 underline focus-visible:ring-2 focus-visible:ring-violet-700';

export default function WordBakeryPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main data-subject-tone="english"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
    <section className="border-b border-violet-200 bg-violet-50/70"><div className="mx-auto max-w-[1000px] px-4 py-8 sm:px-6 lg:px-8"><nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-muted-foreground"><Link href="/" className="underline">Home</Link><span aria-hidden="true">/</span><Link href="/games" className="underline">Games</Link><span aria-hidden="true">/</span><Link href="/games/english" className="underline">English Games</Link><span aria-hidden="true">/</span><span aria-current="page">Word Bakery</span></nav><h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">Word Bakery</h1><p className="mt-3 max-w-2xl text-lg leading-8 text-muted-foreground">Hear it, spell it, read it.</p></div></section>
    <div className="px-3 py-8 sm:px-6 sm:py-12"><WordBakeryGame /></div>
    <section className="mx-auto max-w-[1000px] px-4 pb-12 sm:px-6 lg:px-8"><h2 className="text-2xl font-bold">Three small steps</h2>
      <ol className="mt-5 grid gap-4 sm:grid-cols-3">{[['1', 'One letter', 'Find the first, last or middle sound.'], ['2', 'Whole words', 'Spell it all, or change one letter to make a new word.'], ['3', 'Letter teams', 'Two letters, one sound: sh, ch, ck, ng and ll.']].map(([number, title, text]) => <li key={number} className="rounded-xl border bg-white p-5"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-900">{number}</span><h3 className="mt-3 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></li>)}</ol>
      <details className="mt-6 max-w-3xl rounded-xl border bg-white p-5"><summary className="cursor-pointer font-bold">For parents and teachers</summary><p className="mt-3 leading-7 text-muted-foreground">Say the sounds, not the letter names: “c, a, t”, then slide them together. If a word is hard, press Listen and ask, “What sound comes first?” In the reading rounds the voice waits until your child has answered, so they read it for themselves.</p><p className="mt-3 leading-7 text-muted-foreground">The voice is computer-made and says whole words, not separate sounds. No sign-in. Stars stay on this device. We only count that a game was started or finished, not the answers.</p></details>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1"><Link href="/games/english/a-or-an" className={link}>Play A or An?</Link><Link href="/games/english" className={link}>Back to English Games</Link></div>
    </section>
  </main><SiteFooter /></div>;
}
