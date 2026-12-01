import Link from 'next/link';
import { ChevronRight, Hash } from 'lucide-react';
import { NumberSenseGame } from '@/components/games/number-sense-game';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { createEducationalMetadata, safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const path = '/games/math/number-sense';
export const metadata = createEducationalMetadata({
  title: 'Number Sense — Level 1 | Free Numbers 0–20 Game',
  description: 'Compare quantities, arrange numbers, fill counting gaps and explore number lines. Free ten-question Number Sense sessions for beginners, with Intro 0–10 and Full Level 1 0–20 modes.',
  path,
});
const jsonLd = {'@context':'https://schema.org','@graph':[
  {'@type':['LearningResource','WebApplication'],name:'Number Sense — Level 1',url:`${SITE_URL}${path}`,applicationCategory:'EducationalApplication',operatingSystem:'Any modern web browser',educationalLevel:'Beginner',isAccessibleForFree:true,learningResourceType:'Interactive game',teaches:['Quantities from 0 to 20','Greater, smaller and equal quantities','Ascending and descending number order','Counting in ones','Number-line positions']},
  {'@type':'BreadcrumbList',itemListElement:[{ '@type':'ListItem',position:1,name:'Home',item:SITE_URL},{'@type':'ListItem',position:2,name:'Games',item:`${SITE_URL}/games`},{'@type':'ListItem',position:3,name:'Mathematics',item:`${SITE_URL}/games/math`},{'@type':'ListItem',position:4,name:'Number Sense',item:`${SITE_URL}${path}`}]},
]};

export default function NumberSensePage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main style={{'--primary':'347 77% 40%','--ring':'347 77% 40%'} as React.CSSProperties}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(jsonLd)}} />
    <section className="border-b border-rose-100 bg-gradient-to-br from-rose-50 to-rose-50/40"><div className="mx-auto max-w-[1000px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14"><nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"><Link href="/">Home</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><Link href="/games">Games</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><Link href="/games/math">Mathematics</Link><ChevronRight className="h-4 w-4" aria-hidden="true" /><span aria-current="page">Number Sense</span></nav><p className="mt-7 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-rose-800"><Hash className="h-5 w-5" aria-hidden="true" />Free Mathematics Game · Level 1</p><h1 className="mt-2 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Number Sense — Level 1</h1><p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">Build a feel for what numbers mean before working out sums. Compare two quantities, put numbers in order, follow a counting sequence and find a place on the number line.</p></div></section>
    <section className="bg-rose-50/35 px-3 py-8 sm:px-6 sm:py-12"><NumberSenseGame /></section>
    <section className="mx-auto max-w-[1000px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><h2 className="text-3xl font-bold">Four ways to understand a number</h2><div className="mt-7 grid gap-5 sm:grid-cols-2">
      <Info title="Compare without guessing">A numeral and a group can show the same quantity. Count each counter once, notice an empty group as zero, then decide which quantity is greater, smaller or equal. The task uses words as well as pictures.</Info>
      <Info title="Order, then check">Place each tile into a row from smallest to largest or in the opposite direction. Remove a tile or undo a choice before checking. Moving a number tile changes its place in the row, not its value.</Info>
      <Info title="Follow a clear counting rule">Every sequence counts forwards or backwards in ones. Look at the neighbouring numbers to fill the gap. Intro uses four-number sequences; Full Level 1 uses five, with all values inside the selected range.</Info>
      <Info title="Read equal steps on a line">Every tick represents one step, with zero at the left endpoint. Find a named number or read the neighbours of a marked tick. Scroll along the line or use the labelled selector to answer without precise pointer movements.</Info>
    </div></section>
    <section className="border-y bg-secondary/25"><div className="mx-auto grid max-w-[1000px] gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8"><div><h2 className="text-2xl font-bold">Choose a comfortable range</h2><p className="mt-4 leading-7">Start with Intro when counting to ten still needs objects or a spoken number sequence. Try Full Level 1 when numbers to twenty are familiar. Both modes include zero, equal quantities, forward and backward counting, and the endpoints of a number line.</p><p className="mt-3 leading-7">Each mode has 80 challenges. A session selects ten different tasks: three comparisons, three ordering tasks, two missing numbers and two number-line tasks. Replaying selects a fresh mix.</p></div><div className="rounded-2xl border border-rose-200 bg-white p-6"><h2 className="text-2xl font-bold">Take the idea off screen</h2><ul className="mt-4 list-disc space-y-3 pl-5 leading-7"><li>Compare two small groups of buttons, then rearrange them and check whether the quantity changed.</li><li>Write four number cards and explain why one belongs before another.</li><li>Make a floor number line, including zero, and take one step at a time.</li></ul><nav aria-label="Related Mathematics games" className="mt-5 flex flex-col items-start gap-2">{[['addition-level-1','Practise joining with Addition'],['subtraction-level-1','Try Subtraction Adventure'],['shapes-and-geometry','Explore Shapes & Geometry']].map(([slug,label])=><Link key={slug} href={`/games/math/${slug}`} className="inline-flex min-h-[44px] items-center rounded font-bold text-rose-800 underline focus-visible:ring-2 focus-visible:ring-rose-700">{label}<ChevronRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>)}</nav></div></div></section>
    <section className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:px-8"><h2 className="text-2xl font-bold">Private, unhurried practice</h2><p className="mt-4 max-w-3xl leading-7">There is no account, timer, penalty or leaderboard. Individual answers, scores and Learning Journey progress stay in this browser. Only aggregate start and completion events with the game and range are sent when analytics consent allows. Scores describe this practice session, not a formal assessment.</p></section>
  </main><SiteFooter /></div>;
}
function Info({title,children}:{title:string;children:React.ReactNode}) {
  return <div className="rounded-2xl border border-rose-100 bg-white p-5"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-muted-foreground">{children}</p></div>;
}
