'use client';

// Tangle-Free: join each picture to its twin without crossing the strings. Drag from a picture, tap
// square by square, or use the arrow keys and Enter.
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { Lightbulb, RotateCcw } from 'lucide-react';
import { Fox } from '@/components/games/kit/art';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { difficultyLabels, hintStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { TANGLE_FREE_ID, TANGLE_STARS_KEY, isJoined, isUntangled, joinedCount, newTangle, pictureAt, tangleBoards, tanglePictures, tangleStep, type TangleAction, type TangleNote, type TangleState } from '@/lib/games/tangle-free';
import { steadyTouch } from '@/lib/steady-touch';
import { TanglePicture, tangleColours } from './logic-puzzle-art';

const COUNT = tangleBoards.easy.length;
const notes: Record<LogicDifficulty, string> = { easy: '3 or 4 pairs', medium: '4 or 5 pairs', hard: '5 or 6 pairs' };

function sayFor(note: TangleNote, active: number) {
  const name = tanglePictures[active];
  switch (note) {
    case 'start': return 'Join the pictures that match.';
    case 'find': return `Now find the other ${name}.`;
    case 'going': return `Keep going to the other ${name}.`;
    case 'joined': return 'Joined! Pick another pair.';
    case 'blocked': return 'Something is in the way. Go round it!';
    case 'loop': return 'The string can’t cross itself. Try another way.';
    case 'hint': return `Here is one way for the ${name}.`;
    default: return 'Start on a picture.';
  }
}

export function TangleFreeGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(TANGLE_FREE_ID, TANGLE_STARS_KEY, COUNT, heading);
  const { difficulty, index } = game.picked;
  const board = tangleBoards[difficulty][index];
  const { size } = board;
  // Fast drags send several moves before React draws again, so the newest state is kept in a ref.
  const latest = useRef<TangleState>(newTangle(board));
  const [state, setState] = useState<TangleState>(() => newTangle(board));
  const [hints, setHints] = useState(0);
  const [cursor, setCursor] = useState(0);
  const drawing = useRef(false);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => { const stop = () => { drawing.current = false; }; window.addEventListener('blur', stop); return () => window.removeEventListener('blur', stop); }, []);

  const begin: typeof game.begin = (at) => {
    const next = tangleBoards[at.difficulty][at.index];
    latest.current = newTangle(next); setState(latest.current);
    setHints(0); setCursor(next.strings[0][0]); drawing.current = false;
    game.begin(at);
  };
  const screens = { ...game, begin };

  if (game.phase === 'intro') return <PuzzleIntro game={screens} heading={heading} id={TANGLE_FREE_ID} title="Tangle-Free" note={`${COUNT * 3} boards · no timer`} count={COUNT} unit="board" notes={notes} start="Start joining">
    <p>Join each picture to its twin with string.</p>
    <p>The strings can’t cross. Drag from a picture, or tap one square at a time.</p>
  </PuzzleIntro>;

  if (game.phase === 'results') return <PuzzleResults game={screens} heading={heading} id={TANGLE_FREE_ID} title="Tangle-Free" colour="#c23c27" unit="board" count={COUNT}
    words={game.next ? 'No tangles!' : 'The last board is done!'}
    line={`${board.strings.length} pairs joined · ${difficultyLabels[difficulty]} board ${index + 1}`}
    message={game.result.stars === 3 ? 'You did it with no hints!' : `You used ${hints} ${hints === 1 ? 'hint' : 'hints'}. Can you do it with fewer?`} />;

  const done = isUntangled(board, state);
  const act = (action: TangleAction, used = hints) => {
    const before = latest.current;
    const next = tangleStep(board, before, action);
    if (next === before) return;
    latest.current = next; setState(next);
    if (!isUntangled(board, before) && isUntangled(board, next)) { drawing.current = false; game.finish(hintStars(used)); }
  };
  const hint = () => { setHints(hints + 1); act({ type: 'hint' }, hints + 1); };

  const cellAt = (e: ReactPointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = Math.floor(((e.clientX - box.left) / box.width) * size), y = Math.floor(((e.clientY - box.top) / box.height) * size);
    return x < 0 || y < 0 || x >= size || y >= size ? -1 : y * size + x;
  };
  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !e.isPrimary) return;
    steadyTouch(e);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* the pointer may already be gone */ }
    drawing.current = true;
    act({ type: 'tap', cell: cellAt(e) });
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => { if (drawing.current && e.isPrimary) act({ type: 'drag', cell: cellAt(e) }); };
  const up = () => { drawing.current = false; };
  const key = (cell: number) => (e: KeyboardEvent<HTMLButtonElement>) => {
    const x = cell % size, y = Math.floor(cell / size);
    const to = e.key === 'ArrowLeft' && x > 0 ? cell - 1 : e.key === 'ArrowRight' && x < size - 1 ? cell + 1 : e.key === 'ArrowUp' && y > 0 ? cell - size : e.key === 'ArrowDown' && y < size - 1 ? cell + size : null;
    if (e.key.startsWith('Arrow')) e.preventDefault();
    if (to === null) return;
    setCursor(to); cells.current[to]?.focus();
  };

  const centre = (cell: number) => `${(cell % size) * 100 + 50} ${Math.floor(cell / size) * 100 + 50}`;
  return <GameFrame world="puzzle" phase="playing" labelledBy="tangle-free-board">
    <TopBar title="Tangle-Free"><Chip>{joinedCount(board, state)} of {board.strings.length} joined</Chip></TopBar>
    <div className="pb-play lp-wide">
      <h2 id="tangle-free-board" ref={heading} tabIndex={-1} className="pb-board-title">{difficultyLabels[difficulty]} board {index + 1}</h2>
      <Say guide={<Fox />} live><p>{done ? 'No tangles! Every pair is joined.' : sayFor(state.note, state.active)}</p></Say>
      <div className="lp-board" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <svg viewBox={`0 0 ${size * 100} ${size * 100}`} aria-hidden="true">
          {Array.from({ length: size * size }, (_, cell) => <rect key={cell} x={(cell % size) * 100 + 5} y={Math.floor(cell / size) * 100 + 5} width="90" height="90" rx="16" fill="#f3e6cf" />)}
          {state.lines.map((line, pair) => line.length > 1 && <g key={pair} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={`M${line.map(centre).join('L')}`} stroke={tangleColours[pair]} strokeWidth="34" />
            <path d={`M${line.map(centre).join('L')}`} stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeDasharray="12 14" />
          </g>)}
          {board.strings.map((s, pair) => [s[0], s[s.length - 1]].map((cell) => <g key={cell} transform={`translate(${(cell % size) * 100} ${Math.floor(cell / size) * 100})`}><TanglePicture pair={pair} picked={state.active === pair && !isJoined(board, state, pair)} /></g>))}
        </svg>
        <div className="lp-cells" role="group" aria-label={`Board, ${size} rows of ${size} squares. Use the arrow keys to move and Enter to choose.`} style={{ gridTemplate: `repeat(${size},1fr) / repeat(${size},1fr)` }}>
          {Array.from({ length: size * size }, (_, cell) => {
            const picture = pictureAt(board, cell), line = state.lines.findIndex((l) => l.includes(cell));
            const what = picture >= 0 ? `${tanglePictures[picture]}${isJoined(board, state, picture) ? ', joined' : ''}` : line >= 0 ? `${tanglePictures[line]} string` : 'empty';
            return <button key={cell} type="button" ref={(el) => { cells.current[cell] = el; }} tabIndex={cursor === cell ? 0 : -1} onFocus={() => setCursor(cell)} onKeyDown={key(cell)}
              onClick={(e) => { if (e.detail === 0) act({ type: 'tap', cell }); /* keyboard and screen readers; pointers are handled by the board */ }}
              aria-label={`Row ${Math.floor(cell / size) + 1}, column ${(cell % size) + 1}: ${what}`} />;
          })}
        </div>
      </div>
      <div className="pb-tools lp-two">
        <button type="button" className="gk-btn gk-soft" onClick={hint} disabled={done}><Lightbulb aria-hidden="true" />Hint</button>
        <button type="button" className="gk-btn gk-soft" onClick={() => act({ type: 'reset' })} disabled={done}><RotateCcw aria-hidden="true" />Restart</button>
      </div>
    </div>
  </GameFrame>;
}
