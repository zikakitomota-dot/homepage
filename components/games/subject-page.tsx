// One layout for every game-subject page: a band in the subject's own colour with the title and the games.
// Children see nothing else to read; the notes for grown-ups are folded away at the foot of the page.
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Fold, GoodToKnow } from '@/components/good-to-know';
import './subject-page.css';

export type SubjectKey = 'english' | 'maths' | 'science' | 'geography' | 'logic' | 'life-skills' | 'art-music';

export function SubjectPage({ subject, crumb, title, intro, gamesId, games, children }: {
  subject: SubjectKey;
  crumb: string;
  title: string;
  /** What the games are about, for grown-ups: the first fold at the foot of the page. */
  intro: ReactNode;
  gamesId: string;
  games: ReactNode;
  /** More folds for grown-ups. */
  children?: ReactNode;
}) {
  return <div className="sp" data-subject={subject}>
    <section className="sp-hero" aria-labelledby="sp-title">
      <div className="sp-wrap">
        <nav aria-label="Breadcrumb" className="sp-crumbs"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/games">Games</Link><span aria-hidden="true">/</span><span aria-current="page">{crumb}</span></nav>
        <h1 id="sp-title">{title}</h1>
        <div id={gamesId} className="sp-games">{games}</div>
      </div>
    </section>
    <GoodToKnow title="For grown-ups">
      <Fold title="About these games">{intro}<SubjectLinks links={[{ href: '/games/my-learning-journey', label: 'My Learning Journey' }, { href: '/resources', label: 'Find another free resource' }]} /></Fold>
      {children}
    </GoodToKnow>
  </div>;
}

export function SkillCards({ items }: { items: readonly { icon: LucideIcon; title: string; text: ReactNode }[] }) {
  return <div className="sp-skills">{items.map(({ icon: Icon, title, text }) => <div key={title} className="sp-card">
    <span className="sp-skill-icon"><Icon aria-hidden="true" /></span>
    <h3>{title}</h3>
    <p>{text}</p>
  </div>)}</div>;
}

/** The dark "tips for grown-ups" card. */
export function TipsCard({ heading, items }: { heading: string; items: readonly ReactNode[] }) {
  return <div className="sp-tips"><h3>{heading}</h3><ul>{items.map((item, index) => <li key={index}>{item}</li>)}</ul></div>;
}

export function SubjectLinks({ links }: { links: readonly { href: string; label: string }[] }) {
  return <div className="sp-links">{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</div>;
}
