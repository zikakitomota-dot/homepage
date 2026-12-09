import Link from 'next/link';
import { ArrowRight, BookOpen, Check, ChevronRight, Languages, Sparkles } from 'lucide-react';
import { StoryBookshelf } from '@/components/games/story-bookshelf';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { englishGames } from '@/lib/games/english-games';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const metadata = createEducationalMetadata({
  title: 'Free English Games for Kids | Grammar Games | Zalea Studio',
  description: 'Choose among 10 free English grammar games by language clue and practice stage, from articles and plurals to pronouns, verbs and position words.',
  path: '/games/english',
});

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      name: 'Free English Games for Kids',
      url: `${SITE_URL}/games/english`,
      description: 'Ten free, mobile-friendly English grammar games covering articles, number, pronouns, verbs, ownership and position.',
      isAccessibleForFree: true,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE_URL}/games` },
        { '@type': 'ListItem', position: 3, name: 'English Games', item: `${SITE_URL}/games/english` },
      ],
    },
  ],
};

export default function EnglishGamesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(pageJsonLd) }} />
    <section className="border-b border-border/60 bg-blue-50/70"><div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb"><Link href="/" className="hover:text-foreground">Home</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><Link href="/games" className="hover:text-foreground">Games</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><span aria-current="page">English Games</span></nav>
      <Badge className="mt-7 bg-green-100 text-green-800 hover:bg-green-100">10 free games · No login</Badge>
      <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl">Free English Games for Kids</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">Practise articles, singular and plural nouns, pronouns, verb forms, ownership and position through ten short interactive activities. Every free game works on phones, tablets and computers, with no account or login required.</p>
      <div className="mt-7 flex flex-wrap gap-3"><Button asChild variant="outline"><Link href="#grammar-level-one">Free Games</Link></Button><Button asChild variant="outline"><Link href="/worksheets?subject=english">Create an English worksheet</Link></Button><Button asChild variant="outline"><Link href="/games/english/academy">Zalea English Academy</Link></Button></div>
    </div></section>
    <section className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20" aria-labelledby="grammar-level-one">
      <div className="mb-9 flex items-start gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><BookOpen className="h-6 w-6" aria-hidden="true" /></span><div><Badge className="mb-2 bg-green-100 text-green-800 hover:bg-green-100">FREE</Badge><h2 id="grammar-level-one" className="text-3xl font-bold tracking-tight">Grammar — Level 1</h2><p className="mt-2 text-muted-foreground">10 free picture-book games. Drag the right word into each sentence and collect a sticker for every story. No login required.</p></div></div>
      <StoryBookshelf games={englishGames} />
    </section>
    <section className="border-y border-violet-200 bg-violet-50/70"><div className="mx-auto max-w-[900px] px-4 py-14 text-center sm:px-6 lg:px-8 lg:py-20">
      <Sparkles className="mx-auto h-10 w-10 text-violet-700" aria-hidden="true" /><Badge className="mt-4 bg-violet-100 text-violet-800 hover:bg-violet-100">ACADEMY</Badge><h2 className="mt-3 text-3xl font-bold tracking-tight text-violet-950 sm:text-4xl">Ready for the next level?</h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-violet-900">Zalea English Academy – Lifetime Access adds two learning areas while the Grammar Level 1 collection stays completely free.</p>
      <div className="mx-auto mt-7 grid max-w-2xl gap-3 text-left sm:grid-cols-2">{['Grammar Level 2 — 10 games', 'Vocabulary Level 1 — 10 games', 'Three difficulty modes', 'Mobile, tablet and desktop friendly', 'One-time purchase', 'Lifetime Access'].map((feature) => <p key={feature} className="flex items-start gap-2 font-medium text-violet-950"><Check className="mt-0.5 h-5 w-5 shrink-0 text-violet-700" aria-hidden="true" />{feature}</p>)}</div>
      <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-3" aria-label="English learning areas"><div className="rounded-xl border border-green-200 bg-white p-4"><Badge className="bg-green-100 text-green-800 hover:bg-green-100">FREE</Badge><p className="mt-2 font-bold">Grammar Level 1</p></div><div className="rounded-xl border border-violet-200 bg-white p-4"><Badge className="bg-violet-100 text-violet-800 hover:bg-violet-100">ACADEMY</Badge><p className="mt-2 font-bold">Grammar Level 2</p></div><div className="rounded-xl border border-violet-200 bg-white p-4"><Badge className="bg-violet-100 text-violet-800 hover:bg-violet-100">ACADEMY</Badge><p className="mt-2 font-bold">Vocabulary Level 1</p></div></div>
      <Button asChild size="lg" className="mt-7 min-h-12 bg-violet-700 hover:bg-violet-800"><Link href="/games/english/academy">Explore Zalea English Academy<ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></Link></Button>
    </div></section>
    <section className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><div className="grid gap-5 rounded-2xl border border-border/60 bg-white p-6 sm:grid-cols-3 sm:p-8"><div><Languages className="h-7 w-7 text-primary" aria-hidden="true" /><h2 className="mt-3 text-xl font-bold">Choose a learning path</h2><p className="mt-2 leading-relaxed text-muted-foreground">Use these parent-friendly guides to find suitable practice without another login or complicated setup.</p></div><div><Link href="/grammar-games-for-kids" className="font-semibold text-primary hover:underline">English Grammar Games</Link><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Explore what each free Level 1 grammar game teaches.</p></div><div><Link href="/vocabulary-games-for-kids" className="font-semibold text-primary hover:underline">Vocabulary Games for Kids</Link><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Learn about the Academy vocabulary topics available with Lifetime Access.</p></div></div></section>
    <GoodToKnow>
      <Fold title="Which game should a first-time learner start with?"><p>There is no required level sequence, but starting with a visible clue can make the next grammar decision easier. Move on when the learner can explain the clue, not only when a score is high.</p><ol className="list-decimal space-y-2 pl-5"><li><strong>Notice one or many.</strong> Begin with <Link href="/games/english/one-or-many">One or Many?</Link>, then combine number with distance in <Link href="/games/english/this-that-these-those">This, That, These or Those?</Link>.</li><li><strong>Identify who or what.</strong> Use <Link href="/games/english/he-she-it">He, She, It</Link> and <Link href="/games/english/who-is-it">Who Is It?</Link> before asking the subject to control a verb.</li><li><strong>Match subject and verb.</strong> Practise <Link href="/games/english/is-am-are">Is, Am, Are</Link> and <Link href="/games/english/has-or-have">Has or Have?</Link> by saying the subject pair aloud.</li><li><strong>Add meaning relationships.</strong> Use <Link href="/games/english/whose-is-it">Whose Is It?</Link> for ownership and <Link href="/games/english/where-is-it">Where Is It?</Link> for position.</li></ol></Fold>
      <Fold title="My child keeps mixing something up. Which game helps?"><p><strong>Number and distance.</strong> If a learner mixes up one and many, begin with <Link href="/games/english/one-or-many">One or Many?</Link>. When number is secure, <Link href="/games/english/this-that-these-those">This, That, These or Those?</Link> adds the near-or-far clue.</p><p><strong>The sentence subject.</strong> Use <Link href="/games/english/he-she-it">He, She, It</Link> to identify the subject first. Then practise how that subject changes the verb in <Link href="/games/english/is-am-are">Is, Am, Are</Link> or <Link href="/games/english/has-or-have">Has or Have?</Link>.</p><p>Position and ownership use different clues: <Link href="/games/english/where-is-it">Where Is It?</Link> asks where an object is, while <Link href="/games/english/whose-is-it">Whose Is It?</Link> asks who owns it. Practising the question meaning before the answer choices helps prevent random matching.</p></Fold>
      <Fold title="Does a high score mean they have learned it?"><p>Not on its own. The learner recognises a fitting answer from the choices. A high score may show familiarity with that question set, but it does not by itself show that the learner can produce the form in a new sentence.</p><p>To extend it, ask the learner to say the completed sentence, name the clue, then make one different example. For vocabulary, ask what a word means in context; for grammar, listen for the form inside a complete sentence.</p><p><strong>Repeat</strong> when answers are guessed, explanations rely on the screen, or the same clue is missed in a new example. <strong>Move on</strong> when the learner answers across different questions and can explain or use the pattern without copying. These are practical observations, not a formal language assessment.</p></Fold>
      <Fold title="How do the games work, and what is saved?"><p>Each game selects 10 questions from a larger original question bank, gives immediate child-friendly feedback, and works without an account. Children can practise independently or play with a parent or teacher. Progress stays on the device and never includes a child&apos;s name, age, school, or contact details.</p></Fold>
    </GoodToKnow>
  </main><SiteFooter /></div>;
}
