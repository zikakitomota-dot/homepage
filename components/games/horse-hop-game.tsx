'use client';

// Horse Hop: hop in an L and eat every carrot, using each square once. Tap a square with a white
// edge, or Tab to it and press Enter. Hint says when to go back as well as where to go.
import { useMemo, useRef, useState } from 'react';
import { Lightbulb, RotateCcw, Undo2 } from 'lucide-react';
import { Fox } from '@/components/games/kit/art';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { HORSE_HOP_ID, HORSE_STARS_KEY, horseBoards, horseHint, isFed, openHops, parseHorseBoard } from '@/lib/games/horse-hop';
import { difficultyLabels, hintStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { Carrot, Horse } from './logic-puzzle-art';

const COUNT = horseBoards.easy.length;
const notes: Record<LogicDifficulty, string> = { easy: '5 to 9 carrots', medium: '10 to 13 carrots', hard: '14 to 24 carrots' };
const START = 'Tap a square with a white edge to hop there.';

export function HorseHopGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(HORSE_HOP_ID, HORSE_STARS_KEY, COUNT, heading);
  const { difficulty, index } = game.picked;
  const board = useMemo(() => parseHorseBoard(horseBoards[difficulty][index]), [difficulty, index]);
  const [path, setPath] = useState<number[]>([]);
  const [target, setTarget] = useState<number | null>(null);
  const [hints, setHints] = useState(0);
  const [say, setSay] = useState(START);

  const begin: typeof game.begin = (at) => {
    setPath([parseHorseBoard(horseBoards[at.difficulty][at.index]).start]); setTarget(null); setHints(0); setSay(START);
    game.begin(at);
  };
  const screens = { ...game, begin };

  if (game.phase === 'intro') return <PuzzleIntro game={screens} heading={heading} id={HORSE_HOP_ID} title="Horse Hop" note={`${COUNT * 3} boards · no timer`} count={COUNT} unit="board" notes={notes} start="Start hopping">
    <p>The horse hops in an L: two squares, then one to the side.</p>
    <p>Eat every carrot. Each square can be used once, so look ahead!</p>
  </PuzzleIntro>;

  const carrots = board.squares - 1;
  if (game.phase === 'results') return <PuzzleResults game={screens} heading={heading} id={HORSE_HOP_ID} title="Horse Hop" colour="#2f7d3c" unit="board" count={COUNT}
    words={game.next ? 'All the carrots are gone!' : 'The last board is done!'}
    line={`${carrots} carrots eaten · ${difficultyLabels[difficulty]} board ${index + 1}`}
    message={game.result.stars === 3 ? 'You did it with no hints!' : `You used ${hints} ${hints === 1 ? 'hint' : 'hints'}. Can you do it with fewer?`} />;

  const here = path[path.length - 1];
  const open = openHops(board, path);
  const fed = isFed(board, path);

  const hop = (cell: number) => {
    if (fed || cell === here) return;
    if (!open.includes(cell)) { setSay(path.includes(cell) ? 'That square is used up.' : 'The horse can’t reach that one from here.'); return; }
    const next = [...path, cell];
    setPath(next); setTarget(null);
    if (isFed(board, next)) { setSay('All the carrots are gone!'); game.finish(hintStars(hints)); return; }
    setSay(openHops(board, next).length ? 'Good hop! Where next?' : 'No hops left! Undo and try another way.');
  };
  const undo = () => { setPath(path.slice(0, -1)); setTarget(null); setSay('Back one hop.'); };
  const restart = () => { setPath([board.start]); setTarget(null); setSay(START); };
  const hint = () => {
    const found = horseHint(board, path);
    setHints(hints + 1);
    if ('next' in found) { setTarget(found.next); setSay('Try the gold square.'); }
    else { setTarget(null); setSay(`This way gets stuck. Undo ${found.back} ${found.back === 1 ? 'hop' : 'hops'}, then try another way.`); }
  };

  return <GameFrame world="puzzle" phase="playing" labelledBy="horse-hop-board">
    <TopBar title="Horse Hop"><Chip>{path.length - 1} of {carrots} carrots</Chip></TopBar>
    <div className="pb-play">
      <h2 id="horse-hop-board" ref={heading} tabIndex={-1} className="pb-board-title">{difficultyLabels[difficulty]} board {index + 1}</h2>
      <Say guide={<Fox />} live><p>{say}</p></Say>
      <div className="lp-field" role="group" aria-label={`Field, ${board.height} rows of ${board.width} squares`} style={{ gridTemplateColumns: `repeat(${board.width},minmax(0,1fr))`, maxWidth: board.width * 92 }}>
        {Array.from({ length: board.width * board.height }, (_, cell) => {
          const row = Math.floor(cell / board.width), column = cell % board.width;
          if (board.ponds.has(cell)) return <span key={cell} className="lp-pond" />;
          const step = path.indexOf(cell), isHere = cell === here, can = !fed && open.includes(cell);
          const what = isHere ? 'the horse' : step >= 0 ? `used, stop ${step + 1}` : can ? 'carrot, the horse can hop here' : 'carrot';
          return <button key={cell} type="button" onClick={() => hop(cell)} tabIndex={can || isHere ? 0 : -1} aria-disabled={!can}
            className={`lp-square${(row + column) % 2 ? ' lp-dark' : ''}${isHere ? ' lp-here' : step >= 0 ? ' lp-used' : ''}${can ? ' lp-can' : ''}${target === cell ? ' lp-hint' : ''}`}
            aria-label={`Row ${row + 1}, column ${column + 1}: ${what}${target === cell ? ', hint' : ''}`}>
            {isHere ? <Horse /> : step >= 0 ? step + 1 : <Carrot />}
          </button>;
        })}
      </div>
      <div className="pb-tools">
        <button type="button" className={open.length || fed ? 'gk-btn gk-soft' : 'gk-btn'} onClick={undo} disabled={path.length < 2 || fed}><Undo2 aria-hidden="true" />Undo</button>
        <button type="button" className="gk-btn gk-soft" onClick={hint} disabled={fed}><Lightbulb aria-hidden="true" />Hint</button>
        <button type="button" className="gk-btn gk-soft" onClick={restart} disabled={path.length < 2 || fed}><RotateCcw aria-hidden="true" />Restart</button>
      </div>
    </div>
  </GameFrame>;
}
