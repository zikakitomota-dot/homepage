'use client';

// Maths as a toy workshop: each game builds one toy for the shelf (a block tower for addition, a
// train for subtraction, an abacus for number sense, a shape sorter for shapes, and so on). A toy that has not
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
  'hidden-blocks': { name: 'Puzzle cube', colour: '#8a5300', mark: '?' },
  'make-the-number': { name: 'Rocket', colour: '#1f6f8b', mark: '=' },
  'pizza-party': { name: 'Toy pizza', colour: '#a8327a', mark: '½' },
  'addition-level-2': { name: 'Toy castle', colour: '#a3361a', mark: '10' },
  'share-it-out': { name: 'Tea set', colour: '#7a4aa0', mark: '÷' },
  'times-table-parade': { name: 'Toy robot', colour: '#2f5ea8', mark: '×' },
  'subtraction-level-2': { name: 'Toy boat', colour: '#155e63', mark: '−10' },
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
  if (slug === 'hidden-blocks') {
    // Three faces of a cube, each cut into four squares.
    const face = 'M60 14 104 37 60 60 16 37zM16 37 60 60V112L16 88zM104 37 60 60V112L104 88z';
    const cuts = 'M38 25.5 82 48.5M82 25.5 38 48.5M16 62.500 60 86 104 62.500M38 48.500V100M82 48.500V100';
    return built
      ? <svg {...props}><path d="M60 14 82 25.5 60 37 38 25.5z" fill="#ffce00" /><path d="M38 25.5 60 37 38 48.5 16 37z" fill="#e8503a" /><path d="M82 25.5 104 37 82 48.5 60 37z" fill="#2f80ed" /><path d="M60 37 82 48.5 60 60 38 48.5z" fill="#27ae60" /><path d="M16 37 38 48.5V74L16 62.5z" fill="#2f80ed" /><path d="M38 48.5 60 60V86L38 74z" fill="#ffce00" /><path d="M16 62.5 38 74V100L16 88z" fill="#27ae60" /><path d="M38 74 60 86V112L38 100z" fill="#e8503a" /><path d="M104 37 82 48.5V74L104 62.5z" fill="#27ae60" /><path d="M82 48.5 60 60V86L82 74z" fill="#e8503a" /><path d="M104 62.5 82 74V100L104 88z" fill="#ffce00" /><path d="M82 74 60 86V112L82 100z" fill="#2f80ed" /><path d={`${face}${cuts}`} fill="none" stroke="#1a1a1a" strokeWidth="3" strokeLinejoin="round" /></svg>
      : <svg {...props}><path d={face} {...line} strokeWidth="3" strokeDasharray="6 5" /><path d={cuts} {...line} strokeWidth="2" /></svg>;
  }
  if (slug === 'make-the-number') {
    const body = 'M60 8C80 26 84 52 80 86H40C36 52 40 26 60 8z'; const fins = 'M39 60 20 84V102L41 88zM81 60l19 24v18L79 88z';
    return built
      ? <svg {...props}><path d="M48 90h24l-6 22-6-9-6 9z" fill="#ff9d2e" /><path d={fins} fill="#2f80ed" /><path d={body} fill="#e8503a" /><path d="M60 8c8 7 13 16 16 26H44C47 24 52 15 60 8z" fill="#ffce00" /><circle cx="60" cy="54" r="13" fill="#fff" stroke="#1a1a1a" strokeWidth="3" /><path d="M54 51h12M54 57h12" stroke="#1a1a1a" strokeWidth="3" strokeLinecap="round" /><rect x="42" y="82" width="36" height="9" rx="3" fill="#1a1a1a" /></svg>
      : <svg {...props}><g {...line} strokeWidth="3" strokeDasharray="6 5"><path d={body} /><path d={fins} /></g><g {...line}><path d="M44 34h32M48 92l6 20 6-9 6 9 6-20" /><circle cx="60" cy="54" r="13" /></g></svg>;
  }
  if (slug === 'addition-level-2') {
    const wall = 'M34 62h52v52H34z', towers = 'M12 40h26v74H12zM82 40h26v74H82z', roofs = 'M8 42 25 12l17 30zM78 42l17-30 17 30z', gate = 'M48 114V94a12 12 0 0 1 24 0v20z', tops = 'M34 62V52h10v10h8V52h16v10h8V52h10v10z';
    return built
      ? <svg {...props}><path d={wall} fill="#f0c27a" /><path d={tops} fill="#d99a3e" /><path d={towers} fill="#e8503a" /><path d={roofs} fill="#2f80ed" /><path d={gate} fill="#5a3412" /><g fill="#ffe27a" stroke="#1a1a1a" strokeWidth="2"><rect x="19" y="56" width="12" height="16" rx="6" /><rect x="89" y="56" width="12" height="16" rx="6" /></g><path d="M60 52V26" stroke="#1a1a1a" strokeWidth="3" /><path d="M61 26l20 7-20 7z" fill="#27ae60" /></svg>
      : <svg {...props}><g {...line} strokeWidth="3" strokeDasharray="6 5"><path d={wall} /><path d={towers} /><path d={roofs} /></g><g {...line}><path d={gate} /><path d="M60 52V26l20 7-20 7" /></g></svg>;
  }
  if (slug === 'subtraction-level-2') {
    const hull = 'M10 80h100l-16 30H26z', sails = 'M56 14v58H20zM64 24v48h36z';
    return built
      ? <svg {...props}><path d="M60 8v72" stroke="#7d531c" strokeWidth="5" /><path d="M56 14v58H20z" fill="#ffce00" stroke="#1a1a1a" strokeWidth="2" /><path d="M64 24v48h36z" fill="#2f80ed" /><path d={hull} fill="#e8503a" /><path d="M10 80h100l-5 9H15z" fill="#fff" stroke="#1a1a1a" strokeWidth="1.5" /><g fill="#1a1a1a"><circle cx="42" cy="99" r="4" /><circle cx="60" cy="99" r="4" /><circle cx="78" cy="99" r="4" /></g></svg>
      : <svg {...props}><g {...line} strokeWidth="3" strokeDasharray="6 5"><path d={hull} /><path d={sails} /></g><path d="M60 8v72M15 89h90" {...line} /></svg>;
  }
  if (slug === 'share-it-out') {
    const pot = 'M28 56c0-20 50-20 50 0 8 26-4 40-25 40S20 82 28 56z', spout = 'M76 64c12 0 10-18 24-20-2 20-6 34-24 38', handle = 'M29 60C8 54 8 88 30 84', cup = 'M78 88h32c0 14-5 22-16 22S78 102 78 88z';
    return built
      ? <svg {...props}><path d={handle} fill="none" stroke="#7a4aa0" strokeWidth="8" /><path d={spout} fill="#7a4aa0" /><path d={pot} fill="#b184d6" stroke="#1a1a1a" strokeWidth="2" /><path d="M30 50c6-16 40-16 46 0z" fill="#7a4aa0" /><circle cx="53" cy="33" r="7" fill="#ffce00" stroke="#1a1a1a" strokeWidth="2" /><g fill="#fff"><circle cx="40" cy="70" r="6" /><circle cx="60" cy="66" r="6" /><circle cx="52" cy="84" r="6" /></g><path d={cup} fill="#ffce00" stroke="#1a1a1a" strokeWidth="2" /><path d="M8 112h104" stroke="#e8503a" strokeWidth="6" strokeLinecap="round" /></svg>
      : <svg {...props}><g {...line} strokeWidth="3" strokeDasharray="6 5"><path d={pot} /><path d={cup} /></g><g {...line}><path d={spout} /><path d={handle} /><circle cx="53" cy="33" r="7" /></g></svg>;
  }
  if (slug === 'times-table-parade') {
    const legs = 'M42 96v16M78 96v16', arms = 'M32 70 16 84M88 70l16-16';
    return built
      ? <svg {...props}><path d="M60 22V10" stroke="#1a1a1a" strokeWidth="4" /><circle cx="60" cy="8" r="6" fill="#e8503a" stroke="#1a1a1a" strokeWidth="2" /><path d={legs} stroke="#1a1a1a" strokeWidth="11" strokeLinecap="round" /><path d={arms} stroke="#55606b" strokeWidth="10" strokeLinecap="round" /><rect x="30" y="22" width="60" height="36" rx="9" fill="#2f80ed" stroke="#1a1a1a" strokeWidth="2.5" /><circle cx="47" cy="38" r="7" fill="#fff" /><circle cx="73" cy="38" r="7" fill="#fff" /><circle cx="47" cy="38" r="3" fill="#1a1a1a" /><circle cx="73" cy="38" r="3" fill="#1a1a1a" /><path d="M50 50h20" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><rect x="34" y="62" width="52" height="36" rx="6" fill="#ffce00" stroke="#1a1a1a" strokeWidth="2.5" /><path d="m52 72 16 16M68 72 52 88" stroke="#1a1a1a" strokeWidth="5" strokeLinecap="round" /></svg>
      : <svg {...props}><g {...line} strokeWidth="3" strokeDasharray="6 5"><rect x="30" y="22" width="60" height="36" rx="9" /><rect x="34" y="62" width="52" height="36" rx="6" /></g><g {...line}><path d={legs} /><path d={arms} /><path d="M60 22V10" /><circle cx="47" cy="38" r="7" /><circle cx="73" cy="38" r="7" /></g></svg>;
  }
  if (slug === 'pizza-party') {
    // Six slices on a wooden board, with one pulled out.
    const cuts = 'M54 66V20M54 66 94 43M54 66 94 89M54 66V112M54 66 14 89M54 66 14 43';
    return built
      ? <svg {...props}><circle cx="54" cy="66" r="50" fill="#a8742a" /><circle cx="54" cy="66" r="43" fill="#c98438" /><circle cx="54" cy="66" r="37" fill="#ffd36b" /><path d="M54 66V16a50 50 0 0 1 43 25z" fill="#a8742a" /><g fill="#e8503a"><circle cx="78" cy="66" r="7" /><circle cx="66" cy="88" r="7" /><circle cx="42" cy="88" r="7" /><circle cx="30" cy="66" r="7" /><circle cx="42" cy="44" r="7" /></g><path d={cuts} stroke="#7d3d12" strokeWidth="3" /><path d="M66 56V10a46 46 0 0 1 40 23z" fill="#ffd36b" stroke="#c98438" strokeWidth="6" strokeLinejoin="round" /><circle cx="79" cy="30" r="7" fill="#e8503a" /></svg>
      : <svg {...props}><circle cx="54" cy="66" r="50" {...line} strokeWidth="3" strokeDasharray="6 5" /><circle cx="54" cy="66" r="40" {...line} /><path d={cuts} {...line} strokeWidth="2" /></svg>;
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
