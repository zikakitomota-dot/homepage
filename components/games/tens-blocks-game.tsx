'use client';

// The board for Addition Level 2 and Subtraction Level 2. Rods are tens and small cubes are ones. Adding: drag
// blocks from the tray onto the mat and swap ten ones for a ten. Taking away: drag blocks into the box, and
// open a ten when there are not enough ones.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Lightbulb, RefreshCw } from 'lucide-react';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { workshopPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { WorkshopBuilt, WorkshopSign } from '@/components/games/workshop';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import {
  ADDITION_TWO_ID, ADDITION_TWO_STARS_KEY, SUBTRACTION_TWO_ID, SUBTRACTION_TWO_STARS_KEY, SUMS_PER_GAME,
  addBlock, allAdded, allTaken, blocksFor, createBlockSums, openBlock, startBoard, swapTen, takeBlock, type BlockBoard, type BlockMove, type BlockSum, type Blocks, type Part,
} from '@/lib/games/tens-and-ones';
import './level-games.css';

type Lift = { from: 'tray' | 'mat'; part: keyof Blocks };
const games = {
  add: {
    id: ADDITION_TWO_ID, key: ADDITION_TWO_STARS_KEY, title: 'Addition Level 2', sign: '+',
    notes: { easy: '27 + 5', medium: '38 + 25', hard: 'Past 100' } satisfies Record<LogicDifficulty, string>,
    intro: ['Long blocks are tens. Small blocks are ones.', 'Put them together. When you have ten ones, swap them for one ten!'],
  },
  take: {
    id: SUBTRACTION_TWO_ID, key: SUBTRACTION_TWO_STARS_KEY, title: 'Subtraction Level 2', sign: '−',
    notes: { easy: '32 − 7', medium: '52 − 27', hard: 'From past 100' } satisfies Record<LogicDifficulty, string>,
    intro: ['Long blocks are tens. Small blocks are ones.', 'Put blocks in the box to take them away. Not enough ones? Open a ten!'],
  },
};

export function Cube() { return <svg viewBox="0 0 24 24" className="lg-cube" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="#ffc727" stroke="#7a5200" strokeWidth="2.5" /><path d="M6 7h9" stroke="#fff3c4" strokeWidth="3" strokeLinecap="round" /></svg>; }
export function Rod() { return <svg viewBox="0 0 16 104" className="lg-rod" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="101" rx="3" fill="#2f80ed" stroke="#123a78" strokeWidth="2.5" /><path d={Array.from({ length: 9 }, (_, i) => `M2 ${11.5 + i * 10.1}h12`).join('')} stroke="#123a78" strokeWidth="1.8" /></svg>; }
function Flat() { return <svg viewBox="0 0 104 104" className="lg-flat" aria-hidden="true"><rect x="2" y="2" width="100" height="100" rx="4" fill="#27ae60" stroke="#0f4f2a" strokeWidth="3" /><path d={Array.from({ length: 9 }, (_, i) => `M${12 + i * 10} 3v98M3 ${12 + i * 10}h98`).join('')} stroke="#0f4f2a" strokeWidth="1.3" /></svg>; }
const art = { hundreds: <Flat />, tens: <Rod />, ones: <Cube /> };
const names = { hundreds: 'hundred', tens: 'ten', ones: 'one' };
const many = (n: number, part: keyof Blocks) => `${n} ${names[part]}${n === 1 ? '' : 's'}`;

export function TensBlocksGame({ kind }: { kind: BlockSum['kind'] }) {
  const { id, key, title, sign, notes, intro } = games[kind];
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(id, key, 1, heading, workshopPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [sums, setSums] = useState<readonly BlockSum[]>([]);
  const [number, setNumber] = useState(1);
  const [board, setBoard] = useState<BlockBoard | null>(null);
  const [wrong, setWrong] = useState<readonly number[]>([]);
  const [done, setDone] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const sum = sums[number - 1];
  const ready = !!board && !!sum && (kind === 'add' ? allAdded(board) : allTaken(sum, board));

  /** Shows what a move did, or says why it cannot be done yet. */
  const show = (move: BlockMove, good: (board: BlockBoard) => string, bad: Partial<Record<BlockMove['why'], string>>) => {
    if (!move.board || !sum) { setSay(bad[move.why] ?? ''); return; }
    setBoard(move.board);
    const finished = kind === 'add' ? allAdded(move.board) : allTaken(sum, move.board);
    setSay(finished ? kind === 'add' ? 'All together now. How many is that?' : `You took away ${sum.b}. How many are left?` : good(move.board));
  };
  const swap = (part: Part) => { if (board) show(swapTen(board, part), ({ mat }) => part === 'ones' ? `Ten ones make one ten! Now there are ${many(mat.tens, 'tens')}.` : 'Ten tens make one hundred!', { 'swap-first': 'The tens are full. Swap ten tens for a hundred first.' }); };
  const put = (part: Part) => {
    if (board) show(addBlock(board, part), ({ mat }) => mat[part] === 10 ? `Ten ${part}! Tap Swap to change them for one ${part === 'ones' ? 'ten' : 'hundred'}.` : `${many(mat[part], part)} on the mat.`,
      { 'swap-first': `You have ten ${part}. Tap Swap first.` });
  };
  const open = (part: 'hundreds' | 'tens') => {
    if (board && sum) show(openBlock(sum, board, part), ({ mat }) => part === 'tens' ? `One ten opens into ten ones. Now there are ${many(mat.ones, 'ones')}.` : `One hundred opens into ten tens. Now there are ${many(mat.tens, 'tens')}.`,
      { enough: `You have enough ${part === 'tens' ? 'ones' : 'tens'}, so this can stay closed.`, 'open-first': 'There are no tens to open. Open the hundred.' });
  };
  const take = (part: Part) => {
    if (!board || !sum) return;
    const wanted = blocksFor(sum.b)[part];
    show(takeBlock(sum, board, part), ({ away }) => `${many(away[part], part)} of ${wanted} in the box.`,
      { enough: `That is all the ${part} you need to take: ${wanted}.`, 'open-first': part === 'ones' ? board.mat.tens ? 'Not enough ones! Tap a ten to open it.' : 'Not enough ones, and no tens. Open the hundred.' : 'Not enough tens! Tap the hundred to open it.' });
  };
  /** A tap does the useful thing: a ten goes in the box while tens are needed, then opens when ones run out. */
  const tap = ({ from, part }: Lift) => {
    if (!board || !sum || done) return;
    if (from === 'tray') { if (part !== 'hundreds') put(part); return; }
    if (kind === 'add') return;
    if (part === 'hundreds') open('hundreds');
    else if (part === 'tens' && board.away.tens >= blocksFor(sum.b).tens) open('tens');
    else take(part);
  };
  const { drag, target, start } = useDragDrop<Lift>((lift, landed, tapped) => {
    if (tapped) { tap(lift); return; }
    if (!landed || done) return;
    if (lift.from === 'tray') { tap(lift); return; }
    if (landed === 'box') { if (lift.part === 'hundreds') setSay('A whole hundred is too many. Open it first.'); else take(lift.part); }
    else if (landed === 'mat-ones' && lift.part === 'tens') open('tens');
    else if (landed === 'mat-tens' && lift.part === 'hundreds') open('hundreds');
  });

  const enter = (list: readonly BlockSum[], n: number) => {
    const next = list[n - 1];
    setSums(list); setNumber(n); setBoard(startBoard(next)); setWrong([]); setDone(false);
    setSay(kind === 'add' ? `${next.a} is on the mat. Add ${next.b}: drag or tap the blocks below.` : `Take away ${next.b}: drag or tap blocks to put them in the box.`);
  };
  const begin: typeof game.begin = (at) => { enter(createBlockSums(kind, at.difficulty), 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !sum || !board) return <PuzzleIntro game={screens} heading={heading} id={id} title={title} note="" count={1} unit="sum" notes={notes} start="Start building"
    cover={<WorkshopSign slug={id} title={title} titleId={`${id}-title`} headingRef={heading} detail={`${SUMS_PER_GAME} sums a game · no timer`} />}>
    {intro.map((line) => <p key={line}>{line}</p>)}
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={id} title={title} unit="sum" count={1} prize={(isNew) => <WorkshopBuilt slug={id} isNew={isNew} />}
    words={kind === 'add' ? 'Super adding!' : 'Super taking away!'} line={`${SUMS_PER_GAME} sums · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every answer right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  const { mat, away } = board, goal = blocksFor(sum.b);
  const answer = (n: number) => {
    if (done || wrong.includes(n)) return;
    if (n === sum.answer) {
      setSay(`Yes! ${sum.a} ${sign} ${sum.b} = ${sum.answer}.`); setDone(true);
      if (number === SUMS_PER_GAME) game.finish(slipStars(slips), 2600);
      return;
    }
    setSlips(slips + 1); setWrong([...wrong, n]);
    setSay(`Not ${n}. Count the ${mat.hundreds ? 'hundred, then the ' : ''}tens: ${Array.from({ length: Math.min(mat.tens, 9) }, (_, i) => (mat.hundreds * 10 + i + 1) * 10).join(', ') || 'there are none'}. Then the ones.`);
  };
  const hint = () => {
    setSlips(slips + 1);
    if (ready) setSay(`There ${mat.tens === 1 && !mat.hundreds ? 'is' : 'are'} ${mat.hundreds ? '1 hundred, ' : ''}${many(mat.tens, 'tens')} and ${many(mat.ones, 'ones')}.`);
    else if (kind === 'add') setSay(mat.tens === 10 ? 'Tap Swap to change ten tens for a hundred.' : mat.ones === 10 ? 'Tap Swap to change ten ones for a ten.' : `Move the ${away.ones ? 'small ones' : 'long tens'} from the tray to the mat.`);
    else setSay(away.ones < goal.ones ? mat.ones ? 'Start with the small ones. Put them in the box.' : mat.tens ? 'You need more ones. Drag a ten onto the ones side to open it.' : 'Open the hundred, then open a ten.' : mat.tens ? 'Now put the tens in the box.' : 'Open the hundred to get more tens.');
  };

  /** A group of blocks that can be lifted: tap anywhere on it, or drag one block off. */
  const lifted = (from: Lift['from'], part: keyof Blocks) => !!drag?.moved && drag.item.from === from && drag.item.part === part;
  const pile = (from: Lift['from'], part: keyof Blocks, count: number, label: string, inside: ReactNode) => <button type="button" className="lg-blocks" data-part={part} data-from={from} aria-label={label} aria-disabled={done || !count}
    onPointerDown={count && !done ? start({ from, part }) : undefined} onClick={(e) => { if (e.detail === 0) tap({ from, part }); /* keyboard and screen readers; pointers are handled by the drag */ }}>{inside}</button>;
  const pieces = (part: keyof Blocks, count: number, fade: boolean) => Array.from({ length: count }, (_, i) => <span key={i} className={fade && i === count - 1 ? 'lg-lifted' : undefined}>{art[part]}</span>);
  const column = (part: keyof Blocks) => {
    const count = mat[part], full = kind === 'add' && count === 10 && part !== 'hundreds';
    const shapes = <span className="lg-pieces" data-part={part} data-frame={part === 'ones' && kind === 'add' ? '' : undefined}>{pieces(part, count, lifted('mat', part))}
      {part === 'ones' && kind === 'add' && Array.from({ length: 10 - count }, (_, i) => <i key={i} />)}</span>;
    return <div key={part} ref={target(`mat-${part}`)} className={drag?.moved && drag.over === `mat-${part}` ? 'lg-column lg-over' : 'lg-column'} data-part={part}>
      <p className="lg-count">{part[0].toUpperCase() + part.slice(1)} <b>{count}</b></p>
      {kind === 'take' && !done && !ready && count > 0 ? pile('mat', part, count, `${many(count, part)}. ${part === 'hundreds' ? 'Open it into ten tens' : part === 'tens' && away.tens >= goal.tens ? 'Open one into ten ones' : `Put one ${names[part]} in the box`}`, shapes) : shapes}
      {full && <button type="button" className="lg-swap" onClick={() => swap(part)}><RefreshCw aria-hidden="true" />Swap<span className="pb-sr"> ten {part} for one {part === 'ones' ? 'ten' : 'hundred'}</span></button>}
    </div>;
  };
  const parts = (difficulty === 'hard' ? ['hundreds', 'tens', 'ones'] : ['tens', 'ones']) as (keyof Blocks)[];
  const boxed = <div ref={target('box')} className={drag?.moved && drag.over === 'box' ? 'lg-box lg-over' : 'lg-box'} data-goal={sum.b}>
    <p className="lg-count">Take away <b>{sum.b}</b></p>
    <span className="lg-boxed">{(['tens', 'ones'] as const).map((part) => goal[part] > 0 && <span key={part} className="lg-pieces" data-part={part} data-small="">{pieces(part, away[part], false)}{Array.from({ length: goal[part] - away[part] }, (_, i) => <i key={i} />)}</span>)}</span>
  </div>;

  return <GameFrame world="workshop" phase="playing" labelledBy={`${id}-ask`} attrs={{ 'data-sum': JSON.stringify({ kind, a: sum.a, b: sum.b, answer: sum.answer }), 'data-ready': String(ready), 'data-done': String(done) }}>
    <TopBar title={title}><Chip label={`Sum ${number} of ${SUMS_PER_GAME}`}>{number}/{SUMS_PER_GAME}</Chip></TopBar>
    <div className="pb-play">
      <h2 id={`${id}-ask`} ref={heading} tabIndex={-1} className="pb-board-title lg-sum">{sum.a} {sign} {sum.b} = {done ? sum.answer : '?'}</h2>
      <Say guide={workshopPlace.guide} live><p>{say}</p></Say>
      <div className="lg-mat" data-columns={parts.length} role="group" aria-label="Mat">{parts.map(column)}</div>
      {kind === 'take' ? !done && boxed : !done && !ready && (away.tens > 0 || away.ones > 0) && <div className="lg-box lg-tray" role="group" aria-label={`Blocks to add: ${sum.b}`}>
        <p className="lg-count">Add <b>{sum.b}</b></p>
        <span className="lg-boxed">{(['tens', 'ones'] as const).map((part) => away[part] > 0 && <span key={part} className="lg-lift">{pile('tray', part, away[part], `${many(away[part], part)} to add. Put one on the mat`, <span className="lg-pieces" data-part={part}>{pieces(part, away[part], lifted('tray', part))}</span>)}</span>)}</span>
      </div>}
      {ready && !done && <div className="lg-row lg-picks" role="group" aria-label="Choose the answer">{sum.choices.map((n) => <button key={n} type="button" className="lg-number" aria-disabled={wrong.includes(n)} onClick={() => answer(n)}>{n}</button>)}</div>}
      {done ? number < SUMS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(sums, number + 1)}>Next sum<ArrowRight aria-hidden="true" /></button>
        : <div className="lg-tools"><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button></div>}
    </div>
    {drag?.moved && <span className="lg-ghost lg-block-ghost" data-part={drag.item.part} aria-hidden="true" style={{ left: drag.x, top: drag.y }}>{art[drag.item.part]}</span>}
  </GameFrame>;
}
