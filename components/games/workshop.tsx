'use client';

// Maths as a toy workshop: each game builds one toy for the shelf (a block tower for addition, a
// train for subtraction, an abacus for number sense, a shape sorter for shapes). A toy that has not
// been built yet stands on the shelf as a blueprint.
import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Chip, Stars, TopBar } from '@/components/games/kit/kit';
import { Bolt } from '@/components/games/kit/art';
import { STICKER_EVENT, readStickerBook } from '@/lib/games/stickers';
import '@/components/games/kit/game-kit.css';
import './workshop.css';

export type WorkshopGame = { slug: string; title: string; description: string; detail: string; route: string };

/** One toy per game, with the colour of its card mark (white text on each is at least 5:1). */
export const workshopToys: Record<string, { name: string; colour: string; mark: string }> = {
  'addition-level-1': { name: 'Block tower', colour: '#c2412d', mark: '+' },
  'subtraction-level-1': { name: 'Toy train', colour: '#1d7a43', mark: '−' },
  'number-sense': { name: 'Abacus', colour: '#1f4f8a', mark: '12' },
  'shapes-and-geometry': { name: 'Shape sorter', colour: '#6b2fb3', mark: '△' },
};

const blue = '#1f4f8a';

/** The drawn toy, in colour once built, or as a dashed blueprint before that. */
export function ToyArt({ slug, built, size = 112 }: { slug: string; built: boolean; size?: number }) {
  const props = { viewBox: '0 0 120 120', width: size, height: size, 'aria-hidden': true as const, focusable: 'false' as const };
  const line = { fill: 'none', stroke: blue, strokeWidth: 2.5 };
  if (slug === 'addition-level-1') return built
    ? <svg {...props}><rect x="22" y="80" width="38" height="36" rx="4" fill="#e8503a" /><rect x="60" y="80" width="38" height="36" rx="4" fill="#2f80ed" /><rect x="41" y="44" width="38" height="36" rx="4" fill="#27ae60" /><rect x="47" y="8" width="26" height="36" rx="4" fill="#ffce00" stroke="#1a1a1a" strokeWidth="2" /><g fontFamily="var(--z-font-display),sans-serif" fontSize="20" textAnchor="middle" fill="#fff"><text x="41" y="105">1</text><text x="79" y="105">2</text><text x="60" y="69">3</text><text x="60" y="33" fill="#1a1a1a" fontSize="18">4</text></g></svg>
    : <svg {...props}><g {...line} strokeDasharray="6 5" strokeWidth="3"><rect x="22" y="80" width="38" height="36" rx="4" /><rect x="60" y="80" width="38" height="36" rx="4" /><rect x="41" y="44" width="38" height="36" rx="4" /><rect x="47" y="8" width="26" height="36" rx="4" /></g></svg>;
  if (slug === 'subtraction-level-1') return built
    ? <svg {...props}><rect x="8" y="62" width="44" height="36" rx="5" fill="#27ae60" /><rect x="14" y="40" width="22" height="24" rx="3" fill="#1d7a43" /><rect x="40" y="46" width="8" height="18" fill="#1a1a1a" /><rect x="18" y="46" width="14" height="12" rx="2" fill="#bfe6ff" /><rect x="58" y="66" width="54" height="32" rx="5" fill="#e8503a" /><rect x="66" y="72" width="16" height="12" rx="2" fill="#ffe27a" /><rect x="88" y="72" width="16" height="12" rx="2" fill="#ffe27a" /><path d="M52 86h6" stroke="#1a1a1a" strokeWidth="4" /><g fill="#1a1a1a"><circle cx="20" cy="104" r="8" /><circle cx="42" cy="104" r="8" /><circle cx="70" cy="104" r="8" /><circle cx="100" cy="104" r="8" /></g></svg>
    : <svg {...props}><g {...line} strokeDasharray="6 5" strokeWidth="3"><rect x="8" y="62" width="44" height="36" rx="5" /><rect x="14" y="40" width="22" height="24" rx="3" /><rect x="58" y="66" width="54" height="32" rx="5" /></g><g {...line}><circle cx="20" cy="104" r="8" /><circle cx="42" cy="104" r="8" /><circle cx="70" cy="104" r="8" /><circle cx="100" cy="104" r="8" /></g></svg>;
  if (slug === 'number-sense') {
    const rows = [[30, 46], [30, 46, 62], [30]];
    return built
      ? <svg {...props}><rect x="14" y="14" width="92" height="96" rx="6" fill="#a8742a" /><rect x="22" y="22" width="76" height="80" rx="3" fill="#fff4dc" /><g stroke="#7d531c" strokeWidth="2.5"><path d="M22 40h76M22 62h76M22 84h76" /></g>{rows.map((beads, r) => beads.map((x, i) => <circle key={`${r}-${i}`} cx={x} cy={40 + r * 22} r="8" fill={['#e8503a', '#2f80ed', '#27ae60'][r]} />))}<circle cx="88" cy="40" r="8" fill="#e8503a" opacity=".35" /></svg>
      : <svg {...props}><rect x="14" y="14" width="92" height="96" rx="6" {...line} strokeWidth="3" strokeDasharray="6 5" /><g stroke={blue} strokeWidth="2"><path d="M14 40h92M14 62h92M14 84h92" /></g>{rows.map((beads, r) => beads.map((x, i) => <circle key={`${r}-${i}`} cx={x} cy={40 + r * 22} r="7" {...line} />))}</svg>;
  }
  return built
    ? <svg {...props}><rect x="14" y="44" width="92" height="64" rx="6" fill="#6b2fb3" /><g fill="#3e1a6b"><circle cx="38" cy="66" r="8" /><rect x="54" y="58" width="16" height="16" /><path d="M88 58l9 16H79z" /></g><circle cx="38" cy="28" r="11" fill="#e8503a" /><rect x="56" y="18" width="20" height="20" fill="#2f80ed" /><path d="M92 16l12 22H80z" fill="#ffce00" stroke="#1a1a1a" strokeWidth="1.5" /></svg>
    : <svg {...props}><rect x="14" y="44" width="92" height="64" rx="6" {...line} strokeWidth="3" strokeDasharray="6 5" /><g {...line}><circle cx="38" cy="28" r="11" /><rect x="56" y="18" width="20" height="20" /><path d="M92 16l12 22H80z" /><circle cx="38" cy="66" r="8" /><rect x="54" y="58" width="16" height="16" /><path d="M88 58l9 16H79z" /></g></svg>;
}

/** The toy appearing on the shelf on a game's results screen. */
export function WorkshopBuilt({ slug, isNew }: { slug: string; isNew: boolean }) {
  const toy = workshopToys[slug];
  return <>
    <div className="ws-built" role="img" aria-label={`${toy.name}, built`}>
      <ToyArt slug={slug} built size={150} />
      <span className="ws-plank" />
    </div>
    <p className="ws-note">{isNew ? `Your ${toy.name.toLowerCase()} is on the workshop shelf!` : `Your ${toy.name.toLowerCase()} is already on the shelf.`}</p>
  </>;
}

/** The blueprint card pinned to the pegboard on each game's intro screen. */
export function WorkshopSign({ slug, title, titleId, detail, headingRef }: { slug: string; title: string; titleId: string; detail: string; headingRef?: React.Ref<HTMLHeadingElement> }) {
  return <div className="ws-sign">
    <span className="ws-sign-art"><ToyArt slug={slug} built={false} size={84} /></span>
    <span className="ws-sign-text">
      <span className="ws-kind">Blueprint · {workshopToys[slug]?.name}</span>
      <h2 id={titleId} ref={headingRef} tabIndex={headingRef ? -1 : undefined} className="ws-sign-title">{title}</h2>
      <span className="ws-sign-detail">{detail}</span>
    </span>
  </div>;
}

/** Bolt with a speech bubble. */
export function BoltSays({ children, live = false }: { children: ReactNode; live?: boolean }) {
  return <div className="gk-guide"><Bolt /><div className="gk-say" role={live ? 'status' : undefined} aria-live={live ? 'polite' : undefined}>{children}</div></div>;
}

export function WorkshopHub({ games }: { games: readonly WorkshopGame[] }) {
  const [earned, setEarned] = useState<Record<string, number>>({});
  useEffect(() => {
    const update = () => {
      const shelf = readStickerBook().maths ?? {};
      setEarned(Object.fromEntries(Object.entries(shelf).map(([slug, record]) => [slug, record.stars])));
    };
    update();
    window.addEventListener(STICKER_EVENT, update);
    window.addEventListener('storage', update);
    return () => { window.removeEventListener(STICKER_EVENT, update); window.removeEventListener('storage', update); };
  }, []);

  const built = (slug: string) => (earned[slug] ?? 0) > 0;
  const count = games.filter((game) => built(game.slug)).length;
  const waiting = games.filter((game) => !built(game.slug)).map((game) => workshopToys[game.slug]?.name.toLowerCase()).filter(Boolean);
  const tip = count === games.length ? 'You built every toy! Play any game again to earn more stars.'
    : count === 0 ? 'Hi, I\'m Bolt! Finish a game to build its toy for the shelf.'
    : `Hi, I'm Bolt! Finish a game to build its toy. Still blueprints: ${waiting.join(', ')}.`;
  return <div className="gk gk-workshop gk-frame ws-hub" data-theme-keep="">
    <TopBar title="Toy Workshop"><Chip>{count} of {games.length} toys built</Chip></TopBar>
    <div className="ws-body">
      <h3 className="ws-h">My toy shelf</h3>
      <ul className="ws-shelf">
        {games.map((game) => { const toy = workshopToys[game.slug]; const done = built(game.slug); return <li key={game.slug}>
          <Link href={game.route} className={`ws-toy${done ? '' : ' ws-toy-plan'}`} tabIndex={-1} aria-hidden="true" data-ga-event="game_launch" data-ga-label={game.slug}><ToyArt slug={game.slug} built={done} /></Link>
          <span className="ws-toy-name"><strong>{toy?.name}</strong><span className={done ? 'ws-done' : 'ws-plan'}>{done ? 'Built' : 'Blueprint'}</span></span>
        </li>; })}
      </ul>
      <BoltSays><p>{tip}</p></BoltSays>
      <h3 className="ws-h">Pick a toy to build</h3>
      <ul className="ws-games">
        {games.map((game) => {
          const stars = earned[game.slug] ?? 0; const toy = workshopToys[game.slug];
          return <li key={game.slug}>
            <Link href={game.route} className="ws-game" data-ga-event="game_launch" data-ga-label={game.slug}>
              <span className="ws-mark" style={{ background: toy?.colour }} aria-hidden="true">{toy?.mark}</span>
              <span className="ws-game-text">
                <span className="ws-kind">{toy?.name}</span>
                <strong>{game.title}</strong>
                <span className="ws-desc">{game.description}</span>
                <span className="ws-desc">{game.detail}</span>
                <span className="ws-go">{stars > 0 ? 'Build again' : 'Build it'}<ArrowRight aria-hidden="true" /></span>
              </span>
              <span className="ws-meta">{stars > 0 ? <Stars count={stars} /> : <span className="ws-new">New</span>}</span>
            </Link>
          </li>;
        })}
      </ul>
    </div>
  </div>;
}
