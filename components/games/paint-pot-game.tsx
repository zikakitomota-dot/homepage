'use client';

// Paint Pot: drag or tap paint into the pot, then stir to see what colour it makes.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Lightbulb, RotateCw, Trash2 } from 'lucide-react';
import { Pip } from '@/components/games/kit/art';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { CarouselPainted, CarouselSign } from '@/components/games/carousel';
import { carouselPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { MIXES_PER_GAME, PAINT_POT_ID, PAINT_POT_STARS_KEY, POT_HOLDS, checkMix, countDrops, createMixes, paintColours, paints, stirred, type Mix, type Paint } from '@/lib/games/paint-pot';
import './level-games.css';
import './carousel.css';

const title = 'Paint Pot';
const notes: Record<LogicDifficulty, string> = { easy: 'Two colours', medium: 'Add white', hard: 'How much?' };
const line = { stroke: '#2b1420', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const pot = 'M38 52h164l-14 116c-2 12-134 12-136 0z';

function Drop({ paint }: { paint: Paint }) {
  return <svg viewBox="0 0 54 60" aria-hidden="true"><path d="M27 5c12 16 19 25 19 35a19 18 0 0 1-38 0C8 30 15 21 27 5z" fill={paintColours[paint]} {...line} strokeWidth={3} /><path d="M17 40c0 6 4 9 8 10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></svg>;
}

export function PaintPotGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(PAINT_POT_ID, PAINT_POT_STARS_KEY, 1, heading, carouselPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [list, setList] = useState<readonly Mix[]>([]);
  const [number, setNumber] = useState(1);
  const [drops, setDrops] = useState<readonly Paint[]>([]);
  const [colour, setColour] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const add = (paint: Paint) => {
    if (done) return;
    if (drops.length >= POT_HOLDS) { setSay('The pot is full. Stir it, or empty it.'); return; }
    const next = [...drops, paint];
    setDrops(next); setColour(null); setSay(`Plop! ${next.join(', ')}.`);
  };
  const { drag, target, start } = useDragDrop<Paint>((paint, landed, tapped) => { if (tapped || landed === 'pot') add(paint); });

  const enter = (mixes: readonly Mix[], n: number) => { setList(mixes); setNumber(n); setDrops([]); setColour(null); setDone(false); setSay(`Make ${mixes[n - 1].name}! Drag paint into the pot, then stir.`); };
  const begin: typeof game.begin = (at) => { enter(createMixes(at.difficulty), 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };
  const want = list[number - 1];

  if (phase === 'intro' || !want) return <PuzzleIntro game={screens} heading={heading} id={PAINT_POT_ID} title={title} note="" count={1} unit="mix" notes={notes} start="Start mixing"
    cover={<CarouselSign slug={PAINT_POT_ID} title={title} titleId={`${PAINT_POT_ID}-title`} headingRef={heading} detail={`${MIXES_PER_GAME} colours a game · no timer`} />}>
    <p>Mix paint to make new colours, and paint the snail!</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={PAINT_POT_ID} title={title} unit="mix" count={1} prize={(isNew) => <CarouselPainted slug={PAINT_POT_ID} isNew={isNew} />}
    words="Super mixing!" line={`${MIXES_PER_GAME} colours · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every colour right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  const needed = paints.filter((p) => want.parts[p]), goal = stirred(want.parts);
  const empty = () => { setDrops([]); setColour(null); setSay(`All clean. Make ${want.name}!`); };
  const hint = () => {
    setSlips(slips + 1);
    const more = needed.find((p) => want.parts[p] === 2);
    setSay(more ? `Use 2 drops of ${more} and 1 drop of ${needed.find((p) => p !== more)}.` : `Try ${needed.slice(0, -1).join(', ')} and ${needed.at(-1)}, the same of each.`);
  };
  const stir = () => {
    if (!drops.length) { setSay('The pot is empty. Put some paint in first.'); return; }
    const got = countDrops(drops), found = checkMix(want, got);
    setColour(stirred(got));
    if (found.result === 'right') {
      const names = needed.map((p) => want.parts[p] === 2 ? `2 ${p}` : p).join(' and ');
      setDone(true); setSay(`Yes! ${names[0].toUpperCase()}${names.slice(1)} make ${want.name}.`);
      if (number === MIXES_PER_GAME) game.finish(slipStars(slips), 2800);
      return;
    }
    setSlips(slips + 1);
    setSay(found.result === 'extra' ? `Not ${want.name}. There should be no ${found.paint}. Empty the pot and try again.` : found.result === 'missing' ? `Not yet. It still needs ${found.paint}.` : `The right paints! Now change how much. ${difficulty === 'hard' && needed.some((p) => want.parts[p] === 2) ? 'One needs more.' : 'Use the same of each.'}`);
  };
  const top = 168 - (drops.length ? drops.length * 17 + 16 : 0);

  return <GameFrame world="carousel" phase="playing" labelledBy={`${PAINT_POT_ID}-ask`} attrs={{ 'data-mix': JSON.stringify(want), 'data-drops': drops.join() }}>
    <TopBar title={title}><Chip label={`Colour ${number} of ${MIXES_PER_GAME}`}>{number}/{MIXES_PER_GAME}</Chip></TopBar>
    <div className="pb-play cr-play-area">
      <h2 id={`${PAINT_POT_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title">Make {want.name}</h2>
      <Say guide={<Pip colour={done ? goal : undefined} />} live><p>{say}</p></Say>
      <div className="cr-mix">
        <svg viewBox="0 0 120 120" role="img" aria-label={`The colour to make: ${want.name}`}><path d="M18 40C10 14 50 4 70 16c26-8 48 20 36 44 8 30-20 52-46 44-34 8-54-30-42-64z" fill={goal} {...line} /></svg>
        <div ref={target('pot')} className={`cr-pot${drag?.moved && drag.over === 'pot' ? ' cr-over' : ''}`}><svg viewBox="0 0 240 200" role="img" aria-label={colour ? 'The stirred paint' : `Pot with ${drops.length} ${drops.length === 1 ? 'drop' : 'drops'} of paint`}>
          <clipPath id="cr-pot-inside"><path d={pot} /></clipPath><path d={pot} fill="#fff" />
          <g clipPath="url(#cr-pot-inside)">{colour ? <path className="cr-stirred" d={`M20 ${top}q50-14 100 0t100 0v120H20z`} fill={colour} /> : drops.map((paint, i) => <path key={i} d={`M20 ${150 - i * 17}q50-14 100 0t100 0v30H20z`} fill={paintColours[paint]} stroke={paint === 'white' ? '#c9a9b6' : undefined} strokeWidth="2" />)}</g>
          <path d={pot} fill="none" {...line} strokeWidth={5} /><ellipse cx="120" cy="52" rx="82" ry="13" fill="none" {...line} strokeWidth={5} /><path key={colour ?? 'still'} className={colour ? 'cr-stick' : undefined} d="M150 96L196 8" stroke="#a8742a" strokeWidth="11" strokeLinecap="round" />
        </svg></div>
      </div>
      {done ? number < MIXES_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(list, number + 1)}>Next colour<ArrowRight aria-hidden="true" /></button> : <>
        <div className="cr-tubes" role="group" aria-label="Paint">{paints.map((paint) => <button key={paint} type="button" data-paint={paint} className="cr-tube" aria-label={`Add ${paint}`} onPointerDown={start(paint)} onClick={(e) => { if (e.detail === 0) add(paint); }}><Drop paint={paint} />{paint[0].toUpperCase()}{paint.slice(1)}</button>)}</div>
        <div className="lg-tools cr-tools"><button type="button" className="gk-btn gk-soft" onClick={empty}><Trash2 aria-hidden="true" />Empty</button><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button><button type="button" className="gk-btn gk-go" onClick={stir}><RotateCw aria-hidden="true" />Stir</button></div>
      </>}
    </div>
    {drag?.moved && <span className="lg-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y }}><Drop paint={drag.item} /></span>}
  </GameFrame>;
}
