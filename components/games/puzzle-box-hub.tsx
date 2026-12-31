'use client';

// The Logic hub as an open puzzle box: one big jigsaw piece per game, joined in the tray, each showing a
// small preview of its puzzle. A piece turns from plain card to full colour when its game is finished.
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Fox } from '@/components/games/kit/art';
import { Chip, Say, Stars, TopBar } from '@/components/games/kit/kit';
import { useEarnedStars } from '@/hooks/use-earned-stars';
import { Carrot, Horse, RoomThingArt, TanglePicture, roomHex, tangleColours } from './logic-puzzle-art';
import { FoodArt, MonsterArt } from './secret-rule-art';
import '@/components/games/kit/game-kit.css';
import './puzzle-box-hub.css';

export type PuzzleBoxGame = { slug: string; title: string; description: string; detail: string; route: string; isNew?: boolean };

// One colour per puzzle, matching the sticker each game gives on its results screen.
export const logicStickerColours: Record<string, string> = { 'pattern-detective': '#b5462a', 'memory-match': '#1f6f8b', 'car-park-escape': '#6b3fa0', 'horse-hop': '#2f7d3c', 'tangle-free': '#c23c27', 'what-changed': '#a8327a', 'secret-rule': '#1d6b5c', 'pattern-detective-level-2': '#8a5300' };

const art = { viewBox: '0 0 240 150', 'aria-hidden': true as const, focusable: 'false' as const };
const star = 'm0-18 5.3 11.3 12.4 1.6-9 8.6 2.2 12.3L0 9.8l-10.9 6 2.2-12.3-9-8.6 12.4-1.6z';

/** Places one of the games' own drawings inside a preview. */
const at = (x: number, y: number, size: number, drawing: ReactNode) => <svg x={x} y={y} width={size} height={size} className="pj-inner">{drawing}</svg>;

const previews: Record<string, ReactNode> = {
  // A grid with a shape for each row and a colour for each column, and one piece on its way back.
  'pattern-detective-level-2': <svg {...art}>
    <rect x="20" y="8" width="136" height="134" rx="12" fill="#fff" stroke="#8a5300" strokeWidth="3" />
    {(['circle', 'square', 'star'] as const).map((shape, row) => (['red', 'blue', 'yellow'] as const).map((colour, column) => (row === 1 && column === 2 ? null : <g key={colour + shape}>{at(28 + column * 42, 15 + row * 42, 36, <FoodArt food={{ shape, colour, size: 'big' }} />)}</g>)))}
    <rect x="112" y="57" width="36" height="36" rx="6" fill="#fff3cf" stroke="#b9861a" strokeWidth="3" strokeDasharray="6 5" />{at(180, 78, 46, <FoodArt food={{ shape: 'square', colour: 'yellow', size: 'big' }} />)}<path d="M196 66c-4-18-18-20-34-8m1-12-3 14 14 1" fill="none" stroke="#22173a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  'horse-hop': <svg {...art}>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={24 + (i % 4) * 49} y={26 + Math.floor(i / 4) * 49} width="46" height="46" rx="8" fill={(i % 4 + Math.floor(i / 4)) % 2 ? '#8cc46d' : '#a8d58a'} />)}
    {at(27, 28, 42, <Horse />)}{at(127, 80, 36, <Carrot />)}{at(176, 31, 36, <Carrot />)}{at(78, 80, 36, <Carrot />)}
    <path d="M70 49h52v24" fill="none" stroke="#22173a" strokeWidth="4" strokeDasharray="7 6" />
  </svg>,
  'tangle-free': <svg {...art}>
    <path d="M36 36h168v78h-56" fill="none" stroke={tangleColours[0]} strokeWidth="14" strokeLinejoin="round" /><path d="M36 114h56V75h56" fill="none" stroke={tangleColours[1]} strokeWidth="14" strokeLinejoin="round" />
    {[[36, 36, 0], [148, 114, 0], [36, 114, 1], [148, 75, 1]].map(([x, y, pair]) => <g key={`${x}-${y}`} transform={`translate(${x - 23} ${y - 23}) scale(.46)`}><TanglePicture pair={pair} /></g>)}
  </svg>,
  'what-changed': <svg {...art}>
    <path d="M16 116h208v10H16z" fill="#8a5a33" />
    {at(22, 56, 60, <RoomThingArt thing="hat" colour={roomHex.red} />)}{at(92, 56, 60, <RoomThingArt thing="cup" colour={roomHex.blue} />)}{at(162, 52, 62, <RoomThingArt thing="kite" colour={roomHex.yellow} />)}
    <path d="M108 34c0-22 28-20 26-2-1 10-13 9-13 18" fill="none" stroke="#a8327a" strokeWidth="7" strokeLinecap="round" />
  </svg>,
  'secret-rule': <svg {...art}>
    {at(60, 14, 120, <MonsterArt mood="happy" />)}{at(8, 14, 46, <FoodArt food={{ shape: 'circle', colour: 'red', size: 'big' }} />)}{at(8, 84, 46, <FoodArt food={{ shape: 'star', colour: 'red', size: 'big' }} />)}{at(188, 48, 46, <FoodArt food={{ shape: 'square', colour: 'blue', size: 'big' }} />)}
    <path d="m194 112 32 30M226 112l-32 30" stroke="#c23c27" strokeWidth="7" strokeLinecap="round" />
  </svg>,
  // Circle, square, square; circle, square, and what comes next?
  'pattern-detective': <svg {...art}>
    <circle cx="48" cy="44" r="20" fill="#e8503a" /><rect x="101" y="25" width="38" height="38" rx="5" fill="#2f80ed" /><rect x="173" y="25" width="38" height="38" rx="5" fill="#2f80ed" />
    <circle cx="48" cy="106" r="20" fill="#e8503a" /><rect x="101" y="87" width="38" height="38" rx="5" fill="#2f80ed" />
    <rect x="170" y="84" width="44" height="44" rx="8" fill="#fff3cf" stroke="#b9861a" strokeWidth="3" strokeDasharray="7 6" /><text x="192" y="118" textAnchor="middle" fontSize="32" fontWeight="700" fontFamily="var(--z-font-display),sans-serif" fill="#22173a">?</text>
  </svg>,
  'memory-match': <svg {...art}>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const x = 26 + (i % 3) * 66; const y = 12 + Math.floor(i / 3) * 66; const open = i === 1 || i === 5;
      return <g key={i}><rect x={x} y={y} width="56" height="58" rx="8" fill={open ? '#fff' : '#1f6f8b'} stroke={open ? '#1f6f8b' : '#15506a'} strokeWidth="3" />
        {open ? <path d={star} transform={`translate(${x + 28} ${y + 30})`} fill="#ffc727" stroke="#b9861a" strokeWidth="2" /> : <path d={`M${x + 28} ${y + 17}l12 12-12 12-12-12z`} fill="#8ec5d8" />}</g>;
    })}
  </svg>,
  'car-park-escape': <svg {...art}>
    <rect x="20" y="8" width="200" height="134" rx="10" fill="#5d6673" /><path d="M70 14v122M120 14v122M170 14v122" stroke="#fff" strokeWidth="2" strokeDasharray="8 8" opacity=".6" /><path d="M214 56h16v38h-16z" fill="#fff" /><path d="m214 75 14 0m-6-7 7 7-7 7" stroke="#2f7d3c" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <g><rect x="32" y="58" width="78" height="34" rx="9" fill="#ffc727" /><rect x="54" y="63" width="32" height="24" rx="5" fill="#3b4a5a" /><path d="M106 65v6M106 79v6" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></g>
    <g><rect x="128" y="18" width="34" height="76" rx="9" fill="#e8503a" /><rect x="133" y="38" width="24" height="30" rx="5" fill="#3b4a5a" /></g>
    <g><rect x="32" y="102" width="82" height="32" rx="9" fill="#4a90d9" /><rect x="54" y="107" width="32" height="22" rx="5" fill="#3b4a5a" /></g>
  </svg>,
};

export function PuzzleBoxHub({ games }: { games: readonly PuzzleBoxGame[] }) {
  const earned = useEarnedStars('logic');
  const count = games.filter((game) => earned[game.slug]).length;
  const tip = count === 0 ? 'Pick a piece! Solve its puzzle and the piece fills with colour.'
    : count === games.length ? 'The box is complete! Solve any puzzle again to earn more stars.'
    : `${count} ${count === 1 ? 'piece is' : 'pieces are'} in full colour. Which one is next?`;
  return <div className="gk gk-puzzle gk-frame pj-box" data-theme-keep="">
    <TopBar title="The Puzzle Box"><Chip>{count} of {games.length} pieces solved</Chip></TopBar>
    <div className="pj-body">
      <Say guide={<Fox />}><p>{tip}</p></Say>
      <ul className="pj-tray">
        {games.map((game, index) => {
          const stars = earned[game.slug] ?? 0;
          return <li key={game.slug} style={{ ['--pj-row' as string]: index }}>
            <Link href={game.route} className={stars > 0 ? 'pj-piece pj-solved' : 'pj-piece'} style={{ ['--pj-colour' as string]: logicStickerColours[game.slug] ?? '#6b3fa0' }} data-ga-event="game_launch" data-ga-label={game.slug}>
              {game.isNew && stars === 0 && <span className="pj-new">New</span>}
              <span className="pj-art">{previews[game.slug]}</span>
              <strong>{game.title}</strong>
              <span className="pj-desc">{game.description}</span>
              <span className="pj-small">{game.detail}</span>
              <span className="pj-foot"><span className="pj-go">Solve<ArrowRight aria-hidden="true" /></span>{stars > 0 && <Stars count={stars} label={`Solved, ${stars} of 3 stars`} />}</span>
            </Link>
          </li>;
        })}
      </ul>
    </div>
  </div>;
}
