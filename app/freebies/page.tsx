import { ResourceFinderLink } from '@/components/resources/resource-finder-link';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { HubHero } from '@/components/hub-hero';
import { PrintableFan } from '@/components/printable-fan';
import { FreebiesFilter } from '@/components/freebies/freebies-filter';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { publishedCategoryKeys, publishedFreebies } from '@/lib/freebies';
import { safeJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { shareImageFor } from '@/lib/share-images';

const title = 'Zalea Freebies | Zalea Studio';
const description = 'Choose free Zalea Studio printables by task, audience and format, with clear page lists for study, early learning and money planning.';
const path = '/freebies';

export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: path },
  openGraph: { images: [shareImageFor('/freebies')], title, description, url: path, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Freebies', item: `${SITE_URL}${path}` },
  ],
};

export default function FreebiesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }} />
        <HubHero
          title="Free Printables & Downloads"
          intro="Planners, trackers and early-learning activity packs, all free. Each one comes in A4 and US Letter, and its page shows exactly what is inside before you print."
          aside={<PrintableFan caption="Real pages, ready to print" covers={[{ slug: 'study-planner', title: 'Study Planner' }, { slug: 'numbers-1-10-activity-pack', title: 'Numbers 1–10 Activity Pack' }, { slug: 'savings-goal-tracker', title: 'Savings Goal Tracker' }]} />}
        /><ResourceFinderLink />
        <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20" aria-labelledby="browse-freebies">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div><h2 id="browse-freebies" className="text-3xl font-bold tracking-tight">Pick a printable</h2></div>
            <Download className="hidden h-9 w-9 text-primary sm:block" aria-hidden="true" />
          </div>
          <FreebiesFilter freebies={publishedFreebies} categories={publishedCategoryKeys} />
        </section>
        <section className="mx-auto max-w-[1100px] px-4 pt-4 sm:px-6 lg:px-8"><div className="flex flex-col gap-5 rounded-3xl bg-[var(--z-grown-bg)] p-6 text-[color:var(--z-grown-fg)] sm:flex-row sm:items-center sm:justify-between sm:p-8"><div className="max-w-2xl"><h2 className="text-2xl font-bold">Rather make your own? Build a Maths worksheet</h2><p className="mt-3 leading-relaxed">Choose addition, subtraction or mixed practice within 10 or 20, then print an A4 worksheet with an optional matching answer key.</p></div><Link href="/worksheets?subject=mathematics" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-md bg-[var(--z-grown-fg)] px-5 font-semibold text-[color:var(--z-grown-bg)] hover:opacity-90">Open Worksheet Studio<ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></Link></div></section>
        <GoodToKnow>
          <Fold title="How do I know what is inside before I download?"><p>The collection is not a set of mystery download buttons. Each freebie page identifies its audience, exact page count, included pages, paper sizes and any supervision or educational notice. Where a worked example is available, it shows how the sheet can be filled in before you download it.</p><ul className="list-disc space-y-2 pl-5"><li><Link href="/freebies/fine-motor-activity-cards">48 activity cards in a 20-page pack</Link>: the contents list also identifies the grown-up guide, materials guide, planning sheet and observation pages.</li><li><Link href="/freebies/grade-tracker">Four clearly named study pages</Link>: Cover, Grade Tracker, Assignment Tracker and Final Grade Planner—so students can check the scope before printing.</li><li><Link href="/freebies/big-purchase-planner">A filled planning example</Link>: the landing page uses a laptop example to distinguish headline price, relevant extras, total cost and the amount still needed.</li></ul></Fold>
          <Fold title="Which printable fits what I need to do?"><p><strong>Organise a learning week.</strong> Use the <Link href="/freebies/study-planner">Study Planner</Link> for upcoming work, or the <Link href="/freebies/grade-tracker">Grade Tracker</Link> when the main need is recording scores and deadlines.</p><p><strong>Support one early skill.</strong> Choose phonics for first sounds, pre-writing for pencil paths, scissor practice for cutting, or the observation tracker when an adult needs factual notes rather than another child worksheet.</p><p><strong>Plan a specific money goal.</strong> A savings tracker records progress, the big-purchase sheet compares full costs, and the emergency-fund sheet separates unexpected essentials from planned spending.</p><p>Preview each landing page before downloading. The page list, intended audience, safety notes and filled illustration—where provided—help you decide whether the printable fits the task.</p></Fold>
          <Fold title="What is in each collection?"><p><strong>School &amp; Study:</strong> plan study time, keep grades organised and record learning observations for students, teachers, tutors and parents.</p><p><strong>Kids &amp; Early Learning:</strong> simple printable activities for early learners and the adults supporting relaxed, age-appropriate practice.</p><p><strong>Money &amp; Budgeting:</strong> planning sheets for savings goals, larger purchases and emergency funds. They offer general educational support, not financial advice.</p></Fold>
          <Fold title="How do the downloads work?"><ol className="list-decimal space-y-2 pl-5"><li>Choose a freebie from the collection.</li><li>Preview what is included on its landing page.</li><li>Download A4, US Letter or the ZIP containing both sizes.</li><li>Print the pages you need and start using them.</li></ol><p>The PDFs and combined ZIP files are free. The separate <Link href="/shop">Zalea Shop</Link> contains paid digital products; visiting or buying from the shop is not required to use these downloads.</p></Fold>
          <Fold title="A4 or US Letter: which should I print?"><p><strong>A4</strong> is the common paper size used internationally. <strong>US Letter</strong> is the common paper size used in the United States and Canada.</p><p>Every current freebie includes both versions, so you can select the one that matches your printer settings.</p></Fold>
          <Fold title="What else can I use alongside these?"><p>Continue with practical calculators, learning games and digital products when they fit what you are working on: <Link href="/education">education and planning calculators</Link>, <Link href="/games/english/academy">Zalea English Academy</Link> for structured English practice, <Link href="/games">free educational games</Link>, and the <Link href="/shop">Shop</Link> for digital products and templates.</p></Fold>
        </GoodToKnow>
      </main>
      <SiteFooter />
    </div>
  );
}



