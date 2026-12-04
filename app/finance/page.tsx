import { ResourceFinderLink } from '@/components/resources/resource-finder-link';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BadgePercent, Fuel, PiggyBank, Scale, Users, WalletCards } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import { HubHero } from '@/components/hub-hero';
import { shots } from '@/components/peek-shot';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { moneyTools } from '@/lib/money-tools';
import { shareImageFor } from '@/lib/share-images';

export const metadata: Metadata = {
  title: { absolute: 'Everyday Finance Calculators | Zalea Studio' },
  description: 'Choose the right calculator for a discount, unit-price comparison, shared bill, savings timeline, fuel estimate, or cashback offer.',
  alternates: { canonical: '/finance' },
  openGraph: { images: [shareImageFor('/finance')],
    title: 'Everyday Finance Calculators | Zalea Studio',
    description: 'Match an everyday money decision to the right calculator before comparing the result.',
    url: '/finance',
    type: 'website',
  },
};

const icons = {
  'badge-percent': BadgePercent,
  users: Users,
  'piggy-bank': PiggyBank,
  scale: Scale,
  fuel: Fuel,
  'wallet-cards': WalletCards,
};

export default function MoneyToolsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <HubHero title="Everyday Money Tools" shot={shots.unitPrice} tilt={-2} intro="Which pack is really cheaper? How do we split this bill fairly? How long until we reach the savings goal? Small money questions, sorted in a minute." /><ResourceFinderLink />

        <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24" aria-labelledby="calculators-heading">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Choose a calculator</p>
            <h2 id="calculators-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Six practical tools, ready to use</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {moneyTools.map((tool) => {
              const Icon = icons[tool.icon];
              return (
                <Link key={tool.slug} href={`/finance/${tool.slug}`} className="group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <Card className="h-full border-border/60 shadow-sm transition-all group-hover:-translate-y-1 group-hover:shadow-md">
                    <CardHeader>
                      <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                      <CardTitle className="flex items-center justify-between gap-3 text-xl">{tool.title}<ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" /></CardTitle>
                    </CardHeader>
                    <CardContent><p className="leading-relaxed text-muted-foreground">{tool.description}</p></CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="border-y border-border/60 bg-secondary/30">
          <div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-3xl"><p className="text-sm font-semibold uppercase tracking-wider text-primary">Choose by decision</p><h2 className="mt-2 text-3xl font-bold tracking-tight">What are you trying to compare or plan?</h2><p className="mt-4 leading-relaxed text-muted-foreground">The tools are grouped around everyday decisions rather than financial products. You can check a price before buying, divide a shared expense, or estimate the time and cost involved in a future goal.</p></div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-border/70 bg-white p-6"><h3 className="text-xl font-bold">What will I pay after a sale?</h3><p className="mt-3 leading-relaxed text-muted-foreground">Use the <Link href="/finance/discount-calculator" className="font-semibold text-primary hover:underline">Discount Calculator</Link> when the offer reduces today&apos;s price by a percentage.</p></div>
              <div className="rounded-2xl border border-border/70 bg-white p-6"><h3 className="text-xl font-bold">Which pack is cheaper for the amount?</h3><p className="mt-3 leading-relaxed text-muted-foreground">Use the <Link href="/finance/unit-price-calculator" className="font-semibold text-primary hover:underline">Unit Price Calculator</Link> when package sizes or multipacks differ.</p></div>
              <div className="rounded-2xl border border-border/70 bg-white p-6"><h3 className="text-xl font-bold">What reward will I receive later?</h3><p className="mt-3 leading-relaxed text-muted-foreground">Use the <Link href="/finance/cashback-calculator" className="font-semibold text-primary hover:underline">Cashback Calculator</Link> for eligible spend, percentage rewards and caps.</p></div>
              <div className="rounded-2xl border border-border/70 bg-white p-6"><h3 className="text-xl font-bold">How should we settle this bill?</h3><p className="mt-3 leading-relaxed text-muted-foreground">Use the <Link href="/finance/split-bill-calculator" className="font-semibold text-primary hover:underline">Split Bill Calculator</Link> only after deciding that an equal split is appropriate.</p></div>
              <div className="rounded-2xl border border-border/70 bg-white p-6"><h3 className="text-xl font-bold">How long could this savings goal take?</h3><p className="mt-3 leading-relaxed text-muted-foreground">Use the <Link href="/finance/savings-goal-calculator" className="font-semibold text-primary hover:underline">Savings Goal Calculator</Link> to test current savings and sustainable monthly contributions.</p></div>
              <div className="rounded-2xl border border-border/70 bg-white p-6"><h3 className="text-xl font-bold">What might this journey cost in fuel?</h3><p className="mt-3 leading-relaxed text-muted-foreground">Use the <Link href="/finance/fuel-cost-calculator" className="font-semibold text-primary hover:underline">Fuel Cost Calculator</Link> with distance, vehicle efficiency and price per litre.</p></div>
            </div>
          </div>
        </section>

        <GoodToKnow note="These calculators support everyday arithmetic and planning. They do not provide personalised financial, tax, credit or investment advice. Confirm important decisions with current receipts, provider terms or an appropriately qualified professional.">
          <Fold title="How do I use the estimates responsibly?"><p>Results are calculated from the numbers and options entered; they do not retrieve live prices, bank rates or merchant terms. Check the currency, quantities, percentage rates, limits and time period before comparing two scenarios.</p><p>For a more realistic plan, test more than one input. A fuel price, monthly contribution or purchase amount can change, so a range of results is often more useful than one exact-looking number.</p></Fold>
          <Fold title="What should I check before I calculate?"><p>A calculator can organise arithmetic, but the useful input usually comes from a receipt, product label, offer terms or a plan you can realistically maintain.</p><div className="zalea-table-wrap"><table><caption className="sr-only">Evidence to check before using each finance calculator</caption><thead><tr><th>Decision</th><th>Check first</th><th>Use</th><th>Does not answer</th></tr></thead><tbody><tr><td>Is the sale cheaper?</td><td>Original price and extra charges</td><td><Link href="/finance/discount-calculator">Discount</Link></td><td>Whether you need the item</td></tr><tr><td>Which pack is better value?</td><td>Comparable net quantities</td><td><Link href="/finance/unit-price-calculator">Unit price</Link></td><td>Quality or waste</td></tr><tr><td>What will the reward really be?</td><td>Eligibility, cap and redemption terms</td><td><Link href="/finance/cashback-calculator">Cashback</Link></td><td>Whether approval is guaranteed</td></tr><tr><td>When could I reach a goal?</td><td>Current savings and sustainable contribution</td><td><Link href="/finance/savings-goal-calculator">Savings goal</Link></td><td>Interest or future price changes</td></tr></tbody></table></div></Fold>
          <Fold title="A sale, a bigger pack and cashback: which comes first?"><p>Suppose two detergent packs have different sizes, one is discounted, and the store offers capped cashback. First calculate each sale price, then compare both on the same unit—such as cost per 100 ml—and only then apply cashback to eligible spending. A large percentage badge does not guarantee the lowest final unit cost.</p><p>That order matters because the calculators answer different questions: discount changes the checkout price, unit price compares quantity, and cashback describes a later reward subject to merchant rules. Keep the intermediate figures rather than treating the three percentages as interchangeable.</p><p><Link href="/guides/percentage-points-vs-percentage-change">Understand another commonly confused percentage comparison</Link></p></Fold>
          <Fold title="Do I need an account or to share my finances?"><p>No. Zalea Studio&apos;s Money Tools make common calculations easier to understand. Use them to check a sale price, share a restaurant bill, plan a savings goal, compare product value, estimate a journey, or understand a cashback offer. No account or personal financial information is required.</p></Fold>
        </GoodToKnow>
      </main>
      <SiteFooter />
    </div>
  );
}

