// One layout for every game-subject page: a band in the subject's own colour holding the title, the
// world's cover and the games, then plain sections for grown-ups. Colours live in subject-page.css.
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { GameWorld } from '@/lib/games/stickers';
import { SubjectCover } from './subject-cover';
import './subject-page.css';

export type SubjectKey = 'english' | 'maths' | 'science' | 'geography' | 'logic' | 'life-skills';

type Cover = { kicker: string; world: string; icon: LucideIcon; unit?: string; slugs: readonly string[] };

export function SubjectPage({ subject, crumb, title, intro, badges, cover, gamesId, gamesHeading, gamesIntro, games, children }: {
  subject: SubjectKey;
  crumb: string;
  title: string;
  intro: ReactNode;
  badges: readonly string[];
  cover: Cover;
  gamesId: string;
  gamesHeading: string;
  gamesIntro?: ReactNode;
  games: ReactNode;
  children?: ReactNode;
}) {
  const world: GameWorld = subject;
  return <div className="sp" data-subject={subject}>
    <section className="sp-hero" aria-labelledby="sp-title">
      <div className="sp-wrap">
        <nav aria-label="Breadcrumb" className="sp-crumbs"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/games">Games</Link><span aria-hidden="true">/</span><span aria-current="page">{crumb}</span></nav>
        <div className="sp-top">
          <div className="sp-lead">
            <div className="sp-badges">{badges.map(badge => <span key={badge} className="sp-chip">{badge}</span>)}</div>
            <h1 id="sp-title">{title}</h1>
            <div className="sp-intro">{intro}</div>
            <div className="sp-actions"><a href={`#${gamesId}`} className="sp-btn">Start playing</a><Link href="/games/my-learning-journey" className="sp-btn sp-btn-line">My Learning Journey</Link></div>
          </div>
          <SubjectCover world={world} kicker={cover.kicker} name={cover.world} unit={cover.unit} slugs={cover.slugs} icon={<cover.icon aria-hidden="true" />} />
        </div>
        <div className="sp-games">
          <h2 id={gamesId}>{gamesHeading}</h2>
          {gamesIntro && <div className="sp-games-intro">{gamesIntro}</div>}
          <div className="sp-games-body">{games}</div>
        </div>
      </div>
    </section>
    {children}
  </div>;
}

/** A plain section under the band. `band` gives it the light grey background. */
export function SubjectSection({ heading, id, band = false, children }: { heading: string; id: string; band?: boolean; children: ReactNode }) {
  return <section className={band ? 'sp-section sp-band' : 'sp-section'} aria-labelledby={id}>
    <div className="sp-wrap"><h2 id={id}>{heading}</h2>{children}</div>
  </section>;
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
