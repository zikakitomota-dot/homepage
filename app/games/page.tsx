import { ResourceFinderLink } from '@/components/resources/resource-finder-link';
import Link from 'next/link';
import { ArrowRight, BookOpen, Brain, Clock3, Compass, Globe2, GraduationCap, Leaf, Shapes, Trophy } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { GameRoadmap } from '@/components/games/game-roadmap';
import { GameLaunchLink } from '@/components/games/game-launch-link';
import { InstallGamesApp } from '@/components/games/install-games-app';
import { createEducationalMetadata } from '@/lib/seo';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import '@/components/games/subject-page.css';

export const metadata = createEducationalMetadata({
  title: 'Free Learning Games for Kids | Zalea Studio',
  description: 'Choose a free English, Math, Science, Geography, Logic or Life Skills game by subject and the clues a learner is ready to use. No login required.',
  path: '/games',
});

const subjects = [
  { subject: 'english', launch: 'english', href: '/games/english', icon: BookOpen, title: 'English Games', text: 'Spelling, grammar and sentences', cta: 'Play English' },
  { subject: 'maths', launch: 'mathematics', href: '/games/math', icon: Shapes, title: 'Math Games', text: 'Numbers, sums and shapes', cta: 'Play Math' },
  { subject: 'science', launch: 'science', href: '/games/science', icon: Leaf, title: 'Science Games', text: 'Animals, senses and weather', cta: 'Play Science' },
  { subject: 'geography', launch: 'geography', href: '/games/geography', icon: Globe2, title: 'Geography Games', text: 'Continents, flags and oceans', cta: 'Play Geography' },
  { subject: 'logic', launch: 'logic', href: '/games/logic', icon: Brain, title: 'Logic & Brain Games', text: 'Patterns and brain puzzles', cta: 'Play Logic' },
  { subject: 'life-skills', launch: 'life-skills', href: '/games/life-skills', icon: Clock3, title: 'Life Skills Games', text: 'Time, money and routines', cta: 'Play Life Skills' },
] as const;

const more = [
  { href: '/learning/malaysia/curriculum', icon: GraduationCap, title: 'Malaysia Curriculum', text: 'Tahun 1, by school subject' },
  { href: '/games/missions', icon: Compass, title: 'Learning Missions', text: 'Follow a short path of games' },
  { href: '/games/my-learning-journey', icon: Trophy, title: 'My Learning Journey', text: 'See what you have played' },
] as const;

export default function GamesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <section className="border-b border-border/60 bg-blue-50/70"><div className="mx-auto max-w-[1000px] px-4 py-12 text-center sm:px-6 lg:px-8 lg:py-16">
      <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">Free Learning Games for Kids</h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Pick a subject and play. No login needed.</p>
      <InstallGamesApp />
    </div></section><ResourceFinderLink />
    <section className="mx-auto max-w-[1000px] px-4 pt-10 sm:px-6 lg:px-8" aria-label="Learning games by subject"><h2 className="text-3xl font-bold">Pick a subject</h2></section>
    <section className="mx-auto max-w-[1000px] px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-20">
      <div className="grid gap-5 md:grid-cols-2">
        {subjects.map(({ subject, launch, href, icon: Icon, title, text, cta }) => <article key={href} className="sp sp-pick" data-subject={subject}>
          <div className="sp-pick-head"><span className="sp-pick-icon"><Icon className="h-6 w-6" aria-hidden="true" /></span><h3>{title}</h3></div>
          <div className="sp-pick-body"><p>{text}</p><GameLaunchLink subject={launch} href={href} className="sp-pick-go mt-6">{cta}<ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></GameLaunchLink></div>
        </article>)}
      </div>
    </section>
    <section className="border-t border-border/60 bg-secondary/30" aria-labelledby="more-ways"><div className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:px-8">
      <h2 id="more-ways" className="text-3xl font-bold">More ways to play</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {more.map(({ href, icon: Icon, title, text }) => <Link key={href} href={href} className="group flex items-center gap-4 rounded-3xl border border-border/70 bg-card p-5 shadow-sm outline-none transition hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:flex-col md:items-start"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-6 w-6" aria-hidden="true" /></span><span><span className="block text-xl font-bold">{title}</span><span className="mt-1 block text-muted-foreground">{text}</span></span></Link>)}
      </div>
    </div></section>
    <GoodToKnow title="For parents and teachers" note={<>All games on this page are free and ad-free. They are practice, not a formal assessment.</>}>
      <Fold title="See every game"><GameRoadmap /></Fold>
      <Fold title="Which game should we start with?"><p><strong>Recognise a clear clue.</strong> Try <Link href="/games/science/animal-habitats">Where Do I Live?</Link> for habitat features, <Link href="/games/math/addition-level-1">Addition Level 1</Link> for joining quantities, or <Link href="/games/english/a-or-an">A or An?</Link> for a beginning sound.</p><p><strong>Recall and explain a pattern.</strong> Browse the <Link href="/grammar-games-for-kids">grammar games collection</Link> when a learner can choose an answer and is ready to say which number, subject, position or sound clue supports it.</p><p><strong>Apply it away from the game.</strong> After a short session, ask for a new spoken sentence, build a sum with objects, or explain a different animal habitat. <Link href="/games/english/academy">Zalea English Academy</Link> is a separate paid option for a broader English library.</p><p>These general games do not claim alignment with the Malaysian KP2027 curriculum.</p></Fold>
      <Fold title="English guides"><ul><li><Link href="/english-games-for-kids" className="inline-flex min-h-11 items-center">English games for kids</Link></li><li><Link href="/grammar-games-for-kids" className="inline-flex min-h-11 items-center">Grammar games</Link></li><li><Link href="/vocabulary-games-for-kids" className="inline-flex min-h-11 items-center">Vocabulary games</Link></li></ul></Fold>
      <Fold title="How do the free games support practice?"><p>A free session presents ten questions from the selected difficulty. Learners receive feedback after each answer, helping them notice the language pattern instead of seeing only a final score. The activities are designed as practice tools rather than tests, so repeating a game is encouraged.</p><p>For a useful routine, read each question aloud, let the child choose independently, and discuss the explanation when an answer is unfamiliar. A short, calm session is usually more helpful than rushing through several topics at once.</p><ul className="list-disc space-y-2 pl-5"><li><strong>Pick one skill:</strong> use the game title and learning notes to match the activity to the child.</li><li><strong>Practise, then explain:</strong> ask the learner to say why an answer fits.</li><li><strong>Repeat later:</strong> a new set of questions helps check whether the pattern is becoming familiar.</li></ul></Fold>
      <Fold title="How should I run a session?"><p><strong>One focused skill.</strong> Choose one game when the learner is mixing up a specific language form, addition pattern or habitat clue.</p><p><strong>A short check-in.</strong> Let the learner answer without coaching, then notice whether correct choices are explained or guessed. The result guides the next practice; it is not an assessment.</p><p><strong>A paired activity.</strong> Read together, discuss the feedback, and finish with one new example away from the screen. Stop while attention is still steady.</p></Fold>
      <Fold title="How do I turn a right answer into real understanding?"><p>The score shows how many answers matched, but the explanation is where practice becomes transferable. After an English question, ask the child to say the full sentence. After addition, ask them to show the joining with counters or fingers. After an animal-habitat match, ask what feature of the habitat helps that animal live there.</p><p>If the child guesses, replaying immediately may test memory of the screen rather than understanding. Try the same idea later with a new question, household objects, a book, or a short spoken example.</p></Fold>
      <Fold title="What should I try for what I notice?"><div className="zalea-table-wrap"><table><caption className="sr-only">Learning games matched to observed learner needs</caption><thead><tr><th>What the learner does</th><th>Try</th><th>Follow up away from the screen</th></tr></thead><tbody><tr><td>Guesses between small grammar words</td><td><Link href="/games/english">English grammar games</Link></td><td>Say the complete sentence and name the clue.</td></tr><tr><td>Counts every addition fact from the beginning</td><td><Link href="/games/math/addition-level-1">Addition Level 1</Link></td><td>Build the same sum with counters and count on from the larger group.</td></tr><tr><td>Matches an animal but cannot explain why</td><td><Link href="/games/science/animal-habitats">Where Do I Live?</Link></td><td>Name one habitat feature the animal needs, such as water, shelter or temperature.</td></tr></tbody></table></div></Fold>
    </GoodToKnow>
  </main><SiteFooter /></div>;
}

