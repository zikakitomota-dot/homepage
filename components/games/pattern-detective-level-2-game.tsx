'use client';

// Pattern Detective Level 2: drag the missing pieces back into the pattern. Pieces that do not fit come back
// to the tray with a clue about where to look.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Lightbulb } from 'lucide-react';
import { Fox } from '@/components/games/kit/art';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { logicStickerColours } from '@/components/games/puzzle-box-hub';
import { FoodArt } from '@/components/games/secret-rule-art';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { PATTERNS_PER_GAME, PATTERN_TWO_ID, PATTERN_TWO_STARS_KEY, createPatterns, patternClue, patternWords, pieceName, samePiece, type PatternRound, type Piece } from '@/lib/games/pattern-level-two';
import './level-games.css';

const title = 'Pattern Detective Level 2';
const notes: Record<LogicDifficulty, string> = { easy: 'Groups of three', medium: 'Two patterns at once', hard: 'Rows and columns' };
const asks: Record<PatternRound['kind'], string> = { group: 'Mend the pattern', 'two-rules': 'Two patterns in one!', grid: 'Mend the grid' };
const starts: Record<PatternRound['kind'], string> = {
  group: 'Three pieces repeat again and again. Drag or tap pieces to fill the gaps.',
  'two-rules': 'The shapes have one pattern. The colours have another. Fill the gaps!',
  grid: 'Look along the rows, then down the columns. Fill the gaps!',
};
const Art = ({ piece }: { piece: Piece }) => <FoodArt food={{ ...piece, size: 'big' }} />;

export function PatternDetectiveLevelTwoGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(PATTERN_TWO_ID, PATTERN_TWO_STARS_KEY, 1, heading);
  const { phase } = game; const { difficulty } = game.picked;
  const [rounds, setRounds] = useState<readonly PatternRound[]>([]);
  const [number, setNumber] = useState(1);
  // For each tray piece, the gap it is in, or null while it is on the tray.
  const [places, setPlaces] = useState<readonly (number | null)[]>([]);
  const [glow, setGlow] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const round = rounds[number - 1];
  const inGap = (gap: number) => places.indexOf(gap);
  /** Puts a piece in a gap (sending back what was there), or back on the tray. */
  const place = (at: number, gap: number | null) => {
    if (done || !round) return;
    const next = places.map((now, i) => (i === at ? gap : gap !== null && now === gap ? null : now));
    setPlaces(next); setGlow(null);
    setSay(gap === null ? `The ${pieceName(round.tray[at])} is back on the tray.` : round.gaps.every((spot) => next.includes(spot)) ? 'All full! Say the pattern out loud, then press Check.' : `${pieceName(round.tray[at])[0].toUpperCase()}${pieceName(round.tray[at]).slice(1)}. Keep going!`);
  };
  const tap = (at: number) => {
    if (!round) return;
    if (places[at] !== null) { place(at, null); return; }
    const free = round.gaps.find((gap) => !places.includes(gap));
    if (free === undefined) setSay('The gaps are full. Tap a piece in the pattern to take it out.'); else place(at, free);
  };
  const { drag, target, start } = useDragDrop<number>((at, landed, tapped) => {
    if (tapped) tap(at);
    else if (landed?.startsWith('gap-')) place(at, Number(landed.slice(4)));
    else if (places[at] !== null) place(at, null);
  });

  const enter = (list: readonly PatternRound[], n: number) => {
    const next = list[n - 1];
    setRounds(list); setNumber(n); setPlaces(next.tray.map(() => null)); setGlow(null); setDone(false); setSay(starts[next.kind]);
  };
  const begin: typeof game.begin = (at) => { enter(createPatterns(at.difficulty), 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !round) return <PuzzleIntro game={screens} heading={heading} id={PATTERN_TWO_ID} title={title} note={`${PATTERNS_PER_GAME} patterns a game · no timer`} count={1} unit="pattern" notes={notes} start="Start mending">
    <p>Some pieces fell out of my patterns!</p><p>Find the rule, then put the right pieces back.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={PATTERN_TWO_ID} title={title} colour={logicStickerColours[PATTERN_TWO_ID]} unit="pattern" count={1}
    words="Patterns mended!" line={`${PATTERNS_PER_GAME} patterns · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every pattern right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  const check = () => {
    if (done) return;
    if (round.gaps.some((gap) => inGap(gap) < 0)) { setSay('Fill every gap first.'); return; }
    const off = round.gaps.filter((gap) => !samePiece(round.tray[inGap(gap)], round.cells[gap]));
    if (!off.length) {
      setDone(true); setGlow(null); setSay(`Yes! ${patternWords(round)}`);
      if (number === PATTERNS_PER_GAME) game.finish(slipStars(slips), 3600);
      return;
    }
    setSlips(slips + 1); setGlow(off[0]);
    setSay(`${off.length === 1 ? 'One piece does' : `${off.length} pieces do`} not fit. ${patternClue(round, off[0], round.tray[inGap(off[0])])}`);
    setPlaces(places.map((now) => (now !== null && off.includes(now) ? null : now)));
  };
  const hint = () => {
    if (done) return;
    const gap = round.gaps.find((spot) => !samePiece(round.tray[inGap(spot)], round.cells[spot]));
    if (gap === undefined) { setSay('It looks right to me. Press Check!'); return; }
    setSlips(slips + 1); setGlow(gap); setSay(patternClue(round, gap, round.tray[inGap(gap)]));
  };
  const piece = (at: number, where: 'tray' | 'gap') => <button type="button" className={drag?.moved && drag.item === at ? 'lg-food lg-lifted' : 'lg-food'} data-piece={pieceName(round.tray[at])} aria-disabled={done}
    aria-label={where === 'tray' ? `Put the ${pieceName(round.tray[at])} in the next gap` : `${pieceName(round.tray[at])}. Take it out`}
    onPointerDown={done ? undefined : start(at)} onClick={(e) => { if (e.detail === 0 && !done) tap(at); /* keyboard and screen readers; pointers are handled by the drag */ }}><Art piece={round.tray[at]} /></button>;

  return <GameFrame world="puzzle" phase="playing" labelledBy={`${PATTERN_TWO_ID}-ask`} attrs={{ 'data-fix': JSON.stringify(round.gaps.map((gap) => pieceName(round.cells[gap]))), 'data-done': String(done) }}>
    <TopBar title={title}><Chip label={`Pattern ${number} of ${PATTERNS_PER_GAME}`}>{number}/{PATTERNS_PER_GAME}</Chip></TopBar>
    <div className="pb-play">
      <h2 id={`${PATTERN_TWO_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title">{asks[round.kind]}</h2>
      <Say guide={<Fox />} live><p>{say}</p></Say>
      <ol className="lg-pattern" data-kind={round.kind} aria-label={round.kind === 'grid' ? 'Grid with three rows and three columns' : 'Pattern, in order'}>
        {round.cells.map((cell, i) => {
          const gap = round.gaps.includes(i), at = gap ? inGap(i) : -1;
          return <li key={i} ref={gap ? target(`gap-${i}`) : undefined} className={`lg-spot${gap ? ' lg-gap' : ''}${drag?.moved && drag.over === `gap-${i}` ? ' lg-over' : ''}${glow === i ? ' lg-look' : ''}${gap && done ? ' lg-fits' : ''}`}>
            {!gap ? <><Art piece={cell} /><span className="pb-sr">{pieceName(cell)}</span></> : at >= 0 ? piece(at, 'gap') : <><b aria-hidden="true">?</b><span className="pb-sr">Gap</span></>}
          </li>;
        })}
      </ol>
      {done ? number < PATTERNS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(rounds, number + 1)}>Next pattern<ArrowRight aria-hidden="true" /></button> : <>
        <ul className="lg-foods lg-spares" aria-label="Loose pieces">{round.tray.map((_, at) => <li key={at}>{places[at] === null ? piece(at, 'tray') : <i />}</li>)}</ul>
        <div className="lg-tools"><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button><button type="button" className="gk-btn gk-go" onClick={check}><Check aria-hidden="true" />Check</button></div>
      </>}
    </div>
    {drag?.moved && <span className="lg-food lg-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y }}><Art piece={round.tray[drag.item]} /></span>}
  </GameFrame>;
}
