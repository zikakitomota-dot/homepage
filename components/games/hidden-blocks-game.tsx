'use client';

// Hidden Blocks: count every block in a drawn pile, also the hidden ones. Five piles make a game.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { workshopPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { WorkshopBuilt, WorkshopSign } from '@/components/games/workshop';
import { HIDDEN_BLOCKS_ID, HIDDEN_BLOCKS_STARS_KEY, PILES_PER_GAME, createPile, type Pile } from '@/lib/games/hidden-blocks';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import './level-games.css';

const title = 'Hidden Blocks';
const notes: Record<LogicDifficulty, string> = { easy: 'Up to 7 blocks', medium: '8 to 12 blocks', hard: '13 to 20 blocks' };
const ASK = 'How many blocks? Count the ones you cannot see too.';
const faces = [['#ffce00', '#e0a400', '#b98f00'], ['#5cc3e0', '#2f9cbd', '#1f7490'], ['#f08a6a', '#d1593a', '#a3361a']];

/** The pile seen from a corner, drawn from the back so the front blocks cover the ones behind. */
function PileArt({ pile, showHeights }: { pile: Pile; showHeights: boolean }) {
  const { wide, deep, tall, heights } = pile;
  const [w, d, h] = [30, 17, 34];
  const path = (points: number[][]) => `M${points.map((p) => p.join(' ')).join('L')}Z`;
  const label = heights.flatMap((height, i) => (height ? [`${height}`] : i ? [] : ['0'])).join(', ');
  return <svg viewBox={`0 0 ${(wide + deep) * w + 12} ${tall * h + (wide + deep) * d + 14}`} role="img" aria-label={`A pile of blocks. The stacks, from back to front, are this tall: ${label}`}>
    {heights.map((height, i) => Array.from({ length: height }, (_, z) => {
      const x = deep * w + 6 + (i % wide - Math.floor(i / wide)) * w;
      const y = tall * h + 6 + (i % wide + Math.floor(i / wide)) * d - (z + 1) * h;
      return <g key={`${i}-${z}`} stroke="#1a1a1a" strokeWidth="2" strokeLinejoin="round">
        <path d={path([[x, y], [x + w, y + d], [x, y + 2 * d], [x - w, y + d]])} fill={faces[z][0]} />
        <path d={path([[x - w, y + d], [x, y + 2 * d], [x, y + 2 * d + h], [x - w, y + d + h]])} fill={faces[z][1]} />
        <path d={path([[x + w, y + d], [x, y + 2 * d], [x, y + 2 * d + h], [x + w, y + d + h]])} fill={faces[z][2]} />
        {showHeights && z === height - 1 && <text x={x} y={y + d + 7} textAnchor="middle" stroke="none" fill="#1a1a1a" className="lg-height">{height}</text>}
      </g>;
    }))}
  </svg>;
}

export function HiddenBlocksGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(HIDDEN_BLOCKS_ID, HIDDEN_BLOCKS_STARS_KEY, 1, heading, workshopPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [pile, setPile] = useState<Pile | null>(null);
  const [number, setNumber] = useState(1);
  const [wrong, setWrong] = useState<number[]>([]);
  const [help, setHelp] = useState(false);
  const [done, setDone] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState(ASK);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const enter = (level: LogicDifficulty, n: number) => { setPile(createPile(level)); setNumber(n); setWrong([]); setHelp(false); setDone(false); setSay(ASK); };
  const begin: typeof game.begin = (at) => { enter(at.difficulty, 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !pile) return <PuzzleIntro game={screens} heading={heading} id={HIDDEN_BLOCKS_ID} title={title} note="" count={1} unit="pile" notes={notes} start="Start counting"
    cover={<WorkshopSign slug={HIDDEN_BLOCKS_ID} title={title} titleId={`${HIDDEN_BLOCKS_ID}-title`} headingRef={heading} detail={`${PILES_PER_GAME} piles a game · no timer`} />}>
    <p>Some blocks hide behind and under others. Nothing floats!</p>
    <p>Count them all, then tap the number.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={HIDDEN_BLOCKS_ID} title={title} unit="pile" count={1} prize={(isNew) => <WorkshopBuilt slug={HIDDEN_BLOCKS_ID} isNew={isNew} />}
    words="You counted them all!" line={`${PILES_PER_GAME} piles · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'No slips and no hints. Brilliant counting!' : `${slips} ${slips === 1 ? 'slip or hint' : 'slips and hints'}. Try to beat that next time!`} />;

  const answer = (choice: number) => {
    if (done || wrong.includes(choice)) return;
    setHelp(true);
    if (choice !== pile.total) {
      setSlips(slips + 1); setWrong([...wrong, choice]);
      setSay('Not quite. Each number shows how tall that stack is. Add them up!');
      return;
    }
    setDone(true);
    setSay(`Yes! ${pile.heights.filter(Boolean).join(' + ')} = ${pile.total}. ${pile.hidden === 1 ? '1 block was' : `${pile.hidden} blocks were`} hiding.`);
    if (number === PILES_PER_GAME) game.finish(slipStars(slips), 2600);
  };
  const hint = () => { setHelp(true); setSlips(slips + 1); setSay('Each number shows how tall that stack is. Add them up!'); };

  return <GameFrame world="workshop" phase="playing" labelledBy="hidden-blocks-pile">
    <TopBar title={title}><Chip label={`Pile ${number} of ${PILES_PER_GAME}`}>{number}/{PILES_PER_GAME}</Chip></TopBar>
    <div className="pb-play">
      <h2 id="hidden-blocks-pile" ref={heading} tabIndex={-1} className="pb-board-title">{difficultyLabels[difficulty]} · pile {number} of {PILES_PER_GAME}</h2>
      <Say guide={workshopPlace.guide} live><p>{say}</p></Say>
      <div className="lg-card lg-pile"><PileArt pile={pile} showHeights={help} /></div>
      <div className="lg-row" role="group" aria-label="How many blocks?">
        {pile.choices.map((choice) => <button key={choice} type="button" className={`lg-number${done && choice === pile.total ? ' lg-picked' : ''}`} aria-disabled={done || wrong.includes(choice)} onClick={() => answer(choice)}>{choice}</button>)}
      </div>
      {done ? number < PILES_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(difficulty, number + 1)}>Next pile<ArrowRight aria-hidden="true" /></button>
        : <button type="button" className="gk-btn gk-soft pb-start" disabled={help} onClick={hint}><Lightbulb aria-hidden="true" />Hint</button>}
    </div>
  </GameFrame>;
}
