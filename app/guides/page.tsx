import { ResourceFinderLink } from '@/components/resources/resource-finder-link';
import type { Metadata } from 'next';
import { guides } from '@/lib/guides';
import Link from 'next/link';
import { ArrowRight, Calculator, GraduationCap } from 'lucide-react';
import { HubHero } from '@/components/hub-hero';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { shareImageFor } from '@/lib/share-images';

const title = 'Practical Guides for Everyday Decisions | Zalea Studio';
const description = 'Understand savings, shared costs, percentage language and pre-writing practice before choosing a related calculator, download or activity.';

export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: '/guides' },
  openGraph: { images: [shareImageFor('/guides')], title, description, url: '/guides', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

const guideIcons = { calculator: Calculator, learning: GraduationCap };

export default function GuidesPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <HubHero
      title="Practical Guides"
      intro="Short reads for the bit a calculator can’t answer on its own: how big a savings goal should be, how to split a bill fairly, what a change in a percentage really means, and how to practise early writing without pressure."
      aside={<aside className="zalea-note" aria-label="Example from the percentage guide">
        <p className="font-semibold text-muted-foreground">A rate goes from 20% to 25%.</p>
        <p className="zalea-note-sum">That’s up 5 percentage points, or a 25% increase.</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">Both are true. They just answer different questions.</p>
        <Link href="/guides/percentage-points-vs-percentage-change" className="mt-5 inline-flex min-h-11 items-center font-semibold text-primary hover:underline">See why in the guide<ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" /></Link>
      </aside>}
    /><ResourceFinderLink />
    <section className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><div className="mb-8 max-w-3xl"><h2 className="text-3xl font-bold tracking-tight">Read by the decision you need to make</h2><p className="mt-3 leading-7 text-muted-foreground">Money-planning guides clarify targets and fair divisions; the percentage guide clarifies reporting language; the early-learning guide helps adults choose and observe low-pressure practice.</p></div><div className="grid gap-6 md:grid-cols-2">{guides.map((guide) => { const Icon = guideIcons[guide.icon]; return <Card key={guide.href} className="border-border/60 shadow-sm"><CardHeader><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-6 w-6" aria-hidden="true" /></span><p className="pt-3 text-xs font-bold uppercase tracking-[0.14em] text-sage-foreground">{guide.category}</p><CardTitle className="text-2xl">{guide.title}</CardTitle></CardHeader><CardContent><p className="leading-7 text-muted-foreground">{guide.description}</p><Link href={guide.href} className="mt-5 inline-flex min-h-11 items-center font-semibold text-primary hover:underline">Read guide<ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" /></Link></CardContent></Card>; })}</div></section>
    <GoodToKnow>
      <Fold title="When is a guide more useful than a calculator?"><p>A calculator can divide a bill or produce a savings contribution, but it cannot decide what is fair, affordable, or realistic for the people involved. The money guides focus on those choices before linking to a tool for the arithmetic.</p><p>The math guide explains language that changes how a result should be reported. The early-learning guide focuses on observing and supporting practice rather than producing a score.</p></Fold>
      <Fold title="What is the best way to read a guide?"><ol className="list-decimal space-y-2 pl-5"><li>Start with the definition or decision rule.</li><li>Work through the example without a calculator.</li><li>Use the linked tool or printable if it fits your situation.</li><li>Return to the limitations before relying on the result.</li></ol></Fold>
      <Fold title="Guide, calculator, download or game: what is the difference?"><ul className="list-disc space-y-2 pl-5"><li><strong>Guide:</strong> explains a concept, trade-off or practice routine before recommending a next step.</li><li><strong>Calculator:</strong> produces a result from your inputs; assumptions and limitations still need judgment.</li><li><strong>Download:</strong> a printable record, planner or activity to use away from the browser.</li><li><strong>Game:</strong> interactive practice with feedback; useful for rehearsal, not a formal assessment.</li></ul></Fold>
      <Fold title="How are these guides written?"><p>Each guide defines the topic, uses a concrete example, separates calculation from judgment, and points to a related tool only when it helps. Limitations, educational notices and safer interpretations belong beside the advice—not hidden after a call to action.</p></Fold>
    </GoodToKnow>
  </main><SiteFooter /></div>;
}

