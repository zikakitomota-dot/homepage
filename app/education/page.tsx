import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ClipboardCheck, GraduationCap, Scale, School, Target } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { HubHero } from '@/components/hub-hero';
import { shots } from '@/components/peek-shot';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { educationTools } from '@/lib/education-tools';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { shareImageFor } from '@/lib/share-images';

const title = 'Free Education Calculators & Student Tools | Zalea Studio';
const description = 'Free and easy-to-use education tools for students, parents and teachers. Calculate grades, exam scores, GPA and more without signing up.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/education' },
  openGraph: { images: [shareImageFor('/education')], title, description, url: '/education', type: 'website' },
};

const icons = { 'graduation-cap': GraduationCap, target: Target, scale: Scale, school: School, 'clipboard-check': ClipboardCheck };

export default function EducationToolsPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main>
    <HubHero title="Education Calculators & Student Tools" shot={shots.grade} tilt={-2} intro="Check a test score, find out what you need on the final, or work out a GPA. Made for students keeping an eye on their own grades, and the parents and teachers helping them. No sign-up needed." />
    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="education-calculators-heading"><div className="mb-10"><p className="text-sm font-semibold uppercase tracking-wider text-primary">Choose a calculator</p><h2 id="education-calculators-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Available education tools</h2></div><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{educationTools.map((tool) => { const Icon = icons[tool.icon]; return <Link key={tool.slug} href={`/education/${tool.slug}`} className="group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><Card className="h-full border-border/60 shadow-sm transition-all group-hover:-translate-y-1 group-hover:shadow-md"><CardHeader><span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-6 w-6" aria-hidden="true" /></span><CardTitle className="flex items-center justify-between gap-3 text-xl">{tool.title}<ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" /></CardTitle></CardHeader><CardContent><p className="leading-relaxed text-muted-foreground">{tool.description}</p></CardContent></Card></Link>; })}</div></section>
    <section className="border-y border-border/60 bg-secondary/30"><div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><div className="max-w-3xl"><p className="text-sm font-semibold uppercase tracking-wider text-primary">Choose by question</p><h2 className="mt-2 text-3xl font-bold tracking-tight">Which grade calculator should you use?</h2><p className="mt-4 leading-relaxed text-muted-foreground">The best tool depends on what your teacher or course has given you: raw points, weighted categories, credit hours, or a target for an upcoming final exam.</p></div><div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"><div className="rounded-2xl border border-border/70 bg-white p-6"><h3 className="text-xl font-bold">Add assignment scores</h3><p className="mt-3 leading-relaxed text-muted-foreground">Use the <Link href="/education/grade-calculator" className="font-semibold text-primary hover:underline">Grade Calculator</Link> when you know points earned and points possible. For a single test, the <Link href="/education/test-grade-calculator" className="font-semibold text-primary hover:underline">Test Grade Calculator</Link> also produces a complete score chart.</p></div><div className="rounded-2xl border border-border/70 bg-white p-6"><h3 className="text-xl font-bold">Work with percentages</h3><p className="mt-3 leading-relaxed text-muted-foreground">Choose the <Link href="/education/weighted-grade-calculator" className="font-semibold text-primary hover:underline">Weighted Grade Calculator</Link> when exams, homework or other categories contribute different percentages to the course total.</p></div><div className="rounded-2xl border border-border/70 bg-white p-6"><h3 className="text-xl font-bold">Plan an academic target</h3><p className="mt-3 leading-relaxed text-muted-foreground">Use the <Link href="/education/final-grade-calculator" className="font-semibold text-primary hover:underline">Final Grade Calculator</Link> to estimate the exam score needed for a target, or the <Link href="/education/gpa-calculator" className="font-semibold text-primary hover:underline">GPA Calculator</Link> for letter grades and credit hours.</p></div></div></div></section>
    <GoodToKnow note={<>Letter-grade boundaries, GPA points, rounding, resits and extra-credit rules vary between schools and courses. These tools use the values shown on each calculator page and do not replace an institution&apos;s official grade calculation.</>}>
      <Fold title="What should I check before trusting a result?"><p>A calculator can only follow the grading structure entered. Before relying on a result, check whether your course uses total points, category weights, dropped assignments, extra credit, or a particular GPA scale. Keep units consistent and make sure percentage weights represent the full course.</p><p>The result is most useful as a planning estimate: compare it with the gradebook, then update missing or provisional scores as they become available.</p></Fold>
      <Fold title="I have a mark. Which calculator answers my question?"><div className="zalea-table-wrap"><table><thead><tr><th>What you know</th><th>What you want to find</th><th>Use</th></tr></thead><tbody><tr><td>42 points out of 50</td><td>Percentage and letter estimate</td><td><Link href="/education/test-grade-calculator">Test Grade</Link></td></tr><tr><td>Homework 40%, exams 60%</td><td>Combined course result</td><td><Link href="/education/weighted-grade-calculator">Weighted Grade</Link></td></tr><tr><td>Current grade and final-exam weight</td><td>Score needed for a target</td><td><Link href="/education/final-grade-calculator">Final Grade</Link></td></tr></tbody></table></div></Fold>
      <Fold title="What do I need to have to hand?"><ul className="list-disc space-y-2 pl-5"><li><strong>Points:</strong> earned and possible values for each graded item</li><li><strong>Weights:</strong> category or assessment percentages from the syllabus</li><li><strong>Status:</strong> whether missing, dropped or ungraded work is included</li><li><strong>Policy:</strong> extra credit, rounding, letter cutoffs and the official GPA scale</li></ul></Fold>
    </GoodToKnow>
  </main><SiteFooter /></div>;
}

