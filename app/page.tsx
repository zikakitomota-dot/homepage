import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  FileCheck2,
  Gamepad2,
  GraduationCap,
  HeartHandshake,
  Percent,
  PiggyBank,
  ShieldCheck,
  WalletCards,
  type LucideIcon,
} from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Fold } from '@/components/good-to-know';
import { PeekShot, shots } from '@/components/peek-shot';
import { WhosVisiting } from '@/components/whos-visiting';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getFreebie } from '@/lib/freebies';
import { HEALTH_TOOLS_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Zalea Studio | Free Online Tools & Digital Products' },
  description: 'Discover free online tools, educational games, printable resources, and practical digital products from Zalea Studio.',
  alternates: { canonical: '/' },
};

const resourceAreas = [
  { icon: PiggyBank, title: 'Finance', description: 'Prices, bills and savings', href: '/finance' },
  { icon: Clock3, title: 'Work & Time', description: 'Shifts, overtime and working days', href: '/work-time' },
  { icon: GraduationCap, title: 'Education', description: 'Grades, targets and GPA', href: '/education' },
  { icon: Percent, title: 'Math', description: 'Percentages, fractions and ratios', href: '/math' },
  { icon: Gamepad2, title: 'Learning Games', description: 'English, maths, science and more', href: '/games' },
  { icon: Download, title: 'Free Printables', description: 'Planners, trackers and activities', href: '/freebies' },
] as const;

const featuredTools = [
  { icon: Clock3, title: 'Work Hours Calculator', description: 'Weekly hours and estimated pay', href: '/work-time/work-hours-calculator' },
  { icon: CalendarDays, title: 'Business Days Calculator', description: 'Count the working days between dates', href: '/work-time/business-days-calculator' },
  { icon: Percent, title: 'Percentage Calculator', description: 'Percentages, increases and decreases', href: '/math/percentage-calculator' },
  { icon: GraduationCap, title: 'Grade Calculator', description: 'Overall percentage and letter grade', href: '/education/grade-calculator' },
  { icon: WalletCards, title: 'Unit Price Calculator', description: 'See which pack costs less per unit', href: '/finance/unit-price-calculator' },
  { icon: PiggyBank, title: 'Savings Goal Calculator', description: 'How much to save, and for how long', href: '/finance/savings-goal-calculator' },
] as const;

const learningResources = [
  { icon: Gamepad2, title: 'Free English Games', description: 'Phonics, words and grammar', href: '/games/english' },
  { icon: Calculator, title: 'Addition Level 1', description: 'Adding within 10 and 20', href: '/games/math/addition-level-1' },
  { icon: BookOpen, title: 'English Learning Guide', description: 'Choose practice by skill', href: '/english-games-for-kids' },
  { icon: GraduationCap, title: 'Grammar Games Guide', description: 'See what each game teaches', href: '/grammar-games-for-kids' },
] as const;

const practicalGuides = [
  { title: 'Set a Realistic Savings Goal', href: '/guides/how-to-set-a-realistic-savings-goal' },
  { title: 'Equal vs Unequal Bill Splitting', href: '/guides/equal-vs-unequal-bill-splitting' },
  { title: 'Percentage Points vs Percentage Change', href: '/guides/percentage-points-vs-percentage-change' },
  { title: 'Pre-Writing Skills and Activities', href: '/guides/pre-writing-skills-activities' },
] as const;

const highlightedFreebies = ['grade-tracker', 'study-planner', 'pre-writing-pencil-control', 'savings-goal-tracker'].map((slug) => {
  const freebie = getFreebie(slug);
  if (!freebie) throw new Error(`Homepage freebie is missing: ${slug}`);
  return freebie;
});

export default function Home() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main id="home">
    <WhosVisiting />

    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="peek-heading"><div className="mb-12 max-w-2xl"><h2 id="peek-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">Take a peek inside</h2><p className="mt-4 text-lg leading-relaxed text-muted-foreground">Real screens from the site. Tap one to try it.</p></div><div className="zalea-peek"><PeekShot shot={shots.worksheet} tilt={-3} /><PeekShot shot={shots.memoryMatch} tilt={2} /><PeekShot shot={shots.workHours} tilt={-1.5} /></div></section>

    <section id="free-tools" className="scroll-mt-20 border-b border-border/60 bg-secondary/30" aria-labelledby="resource-areas"><div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"><div className="mx-auto mb-10 max-w-3xl text-center"><h2 id="resource-areas" className="text-3xl font-bold tracking-tight sm:text-4xl">Find what you need</h2></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{resourceAreas.map((area) => <ResourceCard key={area.href} {...area} />)}</div></div></section>

    <section className="border-b border-border/60" aria-labelledby="practical-guides"><div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"><div className="flex flex-wrap items-end justify-between gap-4"><div className="max-w-3xl"><h2 id="practical-guides" className="text-3xl font-bold tracking-tight">Practical guides</h2></div><Link href="/guides" className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline">View all Guides<ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></div><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{practicalGuides.map((guide) => <Link key={guide.href} href={guide.href} className="group rounded-2xl border border-border/60 bg-card p-5 outline-none transition hover:border-primary/50 hover:shadow-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><BookOpen className="h-5 w-5 text-primary" aria-hidden="true" /><h3 className="mt-3 font-bold leading-snug">{guide.title}</h3><span className="mt-3 inline-flex items-center text-sm font-semibold text-primary">Read guide<ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span></Link>)}</div></div></section>

    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="featured-tools"><div className="mb-10 max-w-3xl"><h2 id="featured-tools" className="text-3xl font-bold tracking-tight sm:text-4xl">Popular free tools</h2></div><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{featuredTools.map((tool) => <ResourceCard key={tool.href} {...tool} />)}</div></section>

    <section className="border-y border-border/60 bg-secondary" aria-labelledby="learning-resources"><div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"><div className="mb-10 max-w-3xl"><h2 id="learning-resources" className="text-3xl font-bold tracking-tight sm:text-4xl">Learning games and guides</h2></div><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{learningResources.map((resource) => <ResourceCard key={resource.href} {...resource} />)}</div><Link href="/games" className="mt-7 inline-flex min-h-11 items-center font-semibold text-primary hover:underline">Explore all learning games<ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></div></section>

    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="free-downloads"><div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div className="max-w-3xl"><h2 id="free-downloads" className="text-3xl font-bold tracking-tight sm:text-4xl">Free printables</h2><p className="mt-3 leading-relaxed text-muted-foreground">A4 and US Letter.</p></div><Button asChild variant="outline"><Link href="/freebies">Browse all Freebies</Link></Button></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{highlightedFreebies.map((freebie) => <Link key={freebie.slug} href={`/freebies/${freebie.slug}`} className="group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><Card className="h-full border-border/60 shadow-sm transition-all group-hover:-translate-y-1 group-hover:shadow-md"><CardHeader><div className="flex items-center justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Download className="h-5 w-5" aria-hidden="true" /></span><Badge variant="secondary" className="border-sage/30 bg-sage-soft text-sage-foreground">Free</Badge></div><CardTitle className="pt-2 text-xl">{freebie.title}</CardTitle></CardHeader><CardContent><p className="text-sm font-semibold text-primary">View download<ArrowRight className="ml-1 inline h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></p></CardContent></Card></Link>)}</div></section>

    <section className="border-y border-border/60 bg-secondary/30" aria-labelledby="zalea-approach"><div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"><div className="max-w-3xl"><h2 id="zalea-approach" className="text-3xl font-bold tracking-tight sm:text-4xl">How Zalea works</h2></div><div className="mt-9 grid gap-5 md:grid-cols-3"><TrustCard icon={CheckCircle2} title="Built for a clear task">One page, one job.</TrustCard><TrustCard icon={FileCheck2} title="Methods are explained">See the formula behind the answer.</TrustCard><TrustCard icon={ShieldCheck} title="Limits are stated">Estimates and practice, not professional advice.</TrustCard></div><div className="mt-6"><Fold title="How we check our tools"><p>Each public page is built around a specific calculation, planning task or learning idea. Where a formula or assumption affects the result, the page explains it and notes relevant limitations.</p><p>Tools are checked with ordinary examples, boundary values and invalid entries, and pages are reviewed for mobile and keyboard use. If something appears incorrect, Zalea provides a contact path so it can be investigated and corrected.</p><Link href="/about" className="mt-6 inline-flex min-h-11 items-center font-semibold text-primary hover:underline">Read about Zalea Studio&apos;s approach<ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></Fold></div></div></section>

    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="digital-shop-heading"><div className="mx-auto max-w-3xl rounded-[2.5rem_1.75rem_2.75rem_2rem] border border-border/60 bg-card px-6 py-12 text-center shadow-sm sm:px-12"><h2 id="digital-shop-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">Digital shop</h2><p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">Spreadsheets, printables and English learning materials to buy.</p><Button asChild size="lg" className="mt-7"><Link href="/shop" data-ga-event="cta_click" data-ga-label="home_browse_digital_shop">Browse the digital shop<ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></Button></div></section>

    <section className="border-t border-border/60 bg-secondary/30"><div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"><div className="relative overflow-hidden rounded-[3rem_2rem_3.25rem_2.25rem] bg-primary px-6 py-16 text-center text-primary-foreground shadow-lg sm:px-12"><HeartHandshake className="mx-auto h-10 w-10" aria-hidden="true" /><h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Choose what is useful today</h2><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Button asChild size="lg" className="h-12 bg-card px-6 text-card-foreground hover:bg-secondary"><Link href="#free-tools" data-ga-event="cta_click" data-ga-label="home_final_free_resources">Explore Free Resources</Link></Button><Button asChild size="lg" variant="outline" className="h-12 border-current bg-transparent px-6 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link href={HEALTH_TOOLS_URL} data-ga-event="cta_click" data-ga-label="home_health_tools">Health Calculators</Link></Button><Button asChild size="lg" variant="outline" className="h-12 border-current bg-transparent px-6 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link href="/shop" data-ga-event="cta_click" data-ga-label="home_final_browse_shop">Browse the Shop</Link></Button></div></div></div></section>
  </main><SiteFooter /></div>;
}

function ResourceCard({ icon: Icon, title, description, href }: { icon: LucideIcon; title: string; description: string; href: string }) {
  return <Link href={href} className="group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><Card className="h-full border-border/60 shadow-sm transition-all group-hover:-translate-y-1 group-hover:shadow-md"><CardHeader><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span><CardTitle className="flex items-center justify-between gap-3 pt-2 text-xl">{title}<ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" /></CardTitle></CardHeader><CardContent><p className="leading-relaxed text-muted-foreground">{description}</p></CardContent></Card></Link>;
}

function TrustCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return <Card className="border-border/60 shadow-sm"><CardHeader><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span><CardTitle className="pt-2 text-xl">{title}</CardTitle></CardHeader><CardContent><p className="leading-relaxed text-muted-foreground">{children}</p></CardContent></Card>;
}
