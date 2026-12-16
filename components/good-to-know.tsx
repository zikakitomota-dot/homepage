/**
 * The longer "how it works" explanations at the foot of a hub page, folded into questions people can
 * open. The text stays on the page (and in search results); it just stops crowding the screen.
 */
export function GoodToKnow({ title = 'Good to know', note, children }: { title?: React.ReactNode; note?: React.ReactNode; children: React.ReactNode }) {
  return <section className="zalea-know" aria-labelledby="good-to-know">
    <div className="mx-auto max-w-[860px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <h2 id="good-to-know" className="text-3xl font-bold tracking-tight">{title}</h2>
      <div className="mt-6 space-y-3">{children}</div>
      {note && <p className="zalea-know-note">{note}</p>}
    </div>
  </section>;
}

export function Fold({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return <details className="zalea-fold">
    <summary><h3>{title}</h3></summary>
    <div className="zalea-fold-body">{children}</div>
  </details>;
}
