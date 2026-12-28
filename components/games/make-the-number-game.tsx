'use client';

// Make the Number: join number tiles with + or − until one of them shows the target.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Lightbulb, Undo2 } from 'lucide-react';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { workshopPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { WorkshopBuilt, WorkshopSign } from '@/components/games/workshop';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { MAKE_NUMBER_ID, MAKE_NUMBER_STARS_KEY, TARGETS_PER_GAME, createNumbers, joinNumbers, joinTiles, numberLevels, solveNumbers, type Sign } from '@/lib/games/make-the-number';
import './level-games.css';

const title = 'Make the Number';
const notes: Record<LogicDifficulty, string> = { easy: '3 tiles, add', medium: '3 tiles, + and −', hard: '4 tiles, + and −' };
const FIRST = 'Tap a number, then a sign, then another number.';

export function MakeTheNumberGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(MAKE_NUMBER_ID, MAKE_NUMBER_STARS_KEY, 1, heading, workshopPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [target, setTarget] = useState(0);
  // Every set of tiles so far; the last one is on the bench and Undo removes it.
  const [steps, setSteps] = useState<readonly (readonly number[])[]>([]);
  const [first, setFirst] = useState<number | null>(null);
  const [sign, setSign] = useState<Sign | null>(null);
  const [number, setNumber] = useState(1);
  const [hints, setHints] = useState(0);
  const [say, setSay] = useState(FIRST);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const enter = (level: LogicDifficulty, n: number) => { const set = createNumbers(level); setTarget(set.target); setSteps([set.tiles]); setFirst(null); setSign(null); setNumber(n); setSay(FIRST); };
  const begin: typeof game.begin = (at) => { enter(at.difficulty, 1); setHints(0); game.begin(at); };
  const screens = { ...game, begin };
  const tiles = steps[steps.length - 1];

  if (phase === 'intro' || !tiles) return <PuzzleIntro game={screens} heading={heading} id={MAKE_NUMBER_ID} title={title} note="" count={1} unit="number" notes={notes} start="Start building"
    cover={<WorkshopSign slug={MAKE_NUMBER_ID} title={title} titleId={`${MAKE_NUMBER_ID}-title`} headingRef={heading} detail={`${TARGETS_PER_GAME} numbers a game · no timer`} />}>
    <p>Join two numbers and they turn into a new one. Keep going until you make the target.</p>
    <p>You do not have to use every tile.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={MAKE_NUMBER_ID} title={title} unit="number" count={1} prize={(isNew) => <WorkshopBuilt slug={MAKE_NUMBER_ID} isNew={isNew} />}
    words="You made every number!" line={`${TARGETS_PER_GAME} numbers · ${difficultyLabels[difficulty]}`}
    message={hints === 0 ? 'No hints at all. Super thinking!' : `${hints} ${hints === 1 ? 'hint' : 'hints'} used. Can you use fewer next time?`} />;

  const { signs } = numberLevels[difficulty];
  const made = tiles.includes(target);
  const clear = () => { setFirst(null); setSign(null); };
  const tapTile = (i: number) => {
    if (made) return;
    if (first === null || !sign || first === i) {
      const next = first === i ? null : i;
      setFirst(next); setSign(null); setSay(next === null ? FIRST : `${tiles[i]}. Now tap a sign.`);
      return;
    }
    const value = joinNumbers(tiles[first], sign, tiles[i]);
    const next = joinTiles(tiles, [first, sign, i]);
    if (value === null || !next) { setSay('Put the bigger number first when you take away.'); return; }
    const sum = `${tiles[first]} ${sign} ${tiles[i]} = ${value}`;
    setSteps([...steps, next]); clear();
    if (value === target) {
      setSay(`${sum}. You made it!`);
      if (number === TARGETS_PER_GAME) game.finish(slipStars(hints), 2200);
      return;
    }
    setSay(next.length === 1 ? `${sum}. That is not ${target}. Press Undo and try another way.` : `${sum}. What next?`);
  };
  const tapSign = (next: Sign) => {
    if (made) return;
    if (first === null) { setSay('Tap a number first.'); return; }
    setSign(next); setSay(`${tiles[first]} ${next} … now tap another number.`);
  };
  const undo = () => { setSteps(steps.slice(0, -1)); clear(); setSay('Back one step.'); };
  const hint = () => {
    const way = solveNumbers(tiles, target, signs)?.[0];
    clear(); setHints(hints + 1);
    setSay(way ? `Try ${tiles[way[0]]} ${way[1]} ${tiles[way[2]]}.` : `These tiles cannot make ${target} now. Press Undo.`);
  };

  return <GameFrame world="workshop" phase="playing" labelledBy="make-the-number-target">
    <TopBar title={title}><Chip label={`Number ${number} of ${TARGETS_PER_GAME}`}>{number}/{TARGETS_PER_GAME}</Chip></TopBar>
    <div className="pb-play">
      <h2 id="make-the-number-target" ref={heading} tabIndex={-1} className="pb-board-title lg-target">Make <b>{target}</b></h2>
      <Say guide={workshopPlace.guide} live><p>{say}</p></Say>
      <div className="lg-row lg-tiles" role="group" aria-label="Number tiles">
        {tiles.map((value, i) => <button key={`${steps.length}-${i}`} type="button" className={`lg-number${made && value === target ? ' lg-picked' : ''}`} aria-pressed={first === i} aria-disabled={made} onClick={() => tapTile(i)}>{value}</button>)}
      </div>
      <div className="lg-row" role="group" aria-label="Signs">
        {signs.map((item) => <button key={item} type="button" className="lg-number lg-sign" aria-label={item === '+' ? 'plus' : 'take away'} aria-pressed={sign === item} aria-disabled={made} onClick={() => tapSign(item)}>{item}</button>)}
      </div>
      {made ? number < TARGETS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(difficulty, number + 1)}>Next number<ArrowRight aria-hidden="true" /></button>
        : <div className="lg-tools">
          <button type="button" className="gk-btn gk-soft" disabled={steps.length < 2} onClick={undo}><Undo2 aria-hidden="true" />Undo</button>
          <button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button>
        </div>}
    </div>
  </GameFrame>;
}
