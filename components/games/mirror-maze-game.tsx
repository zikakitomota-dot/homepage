'use client';

// Mirror Maze: tap a mirror to turn it, and watch where the light goes. Bring it to the flower.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { GameIcon } from '@/components/games/game-icon';
import { NotebookCover, SpecimenCard } from '@/components/games/field-notebook';
import { campPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { MAZES_PER_GAME, MIRROR_MAZE_ID, MIRROR_MAZE_STARS_KEY, createMaze, flip, shine, solveMaze, type Maze, type Mirrors } from '@/lib/games/mirror-maze';
import './level-games.css';

const title = 'Mirror Maze';
const notes: Record<LogicDifficulty, string> = { easy: '2 mirrors', medium: '4 mirrors', hard: '6 mirrors' };
const FIRST = 'Tap a mirror to turn it. Where does the light go?';
const petals = [0, 60, 120, 180, 240, 300];

export function MirrorMazeGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(MIRROR_MAZE_ID, MIRROR_MAZE_STARS_KEY, 1, heading, campPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [maze, setMaze] = useState<Maze | null>(null);
  const [mirrors, setMirrors] = useState<Mirrors>({});
  const [number, setNumber] = useState(1);
  const [hints, setHints] = useState(0);
  const [glow, setGlow] = useState<number | null>(null);
  const [say, setSay] = useState(FIRST);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const enter = (level: LogicDifficulty, n: number) => { const next = createMaze(level); setMaze(next); setMirrors(next.mirrors); setNumber(n); setGlow(null); setSay(FIRST); };
  const begin: typeof game.begin = (at) => { enter(at.difficulty, 1); setHints(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !maze) return <PuzzleIntro game={screens} heading={heading} id={MIRROR_MAZE_ID} title={title} note="" count={1} unit="maze" notes={notes} start="Turn on the torch"
    cover={<NotebookCover icon={<GameIcon id={MIRROR_MAZE_ID} />} title={title} titleId={`${MIRROR_MAZE_ID}-title`} headingRef={heading} detail={`${MAZES_PER_GAME} mazes a game · no timer`} />}>
    <p>Light travels in straight lines. A mirror bounces it a new way.</p>
    <p>Turn the mirrors to send the light to the flower.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={MIRROR_MAZE_ID} title={title} unit="maze" count={1} prize={(isNew) => <SpecimenCard slug={MIRROR_MAZE_ID} isNew={isNew} />}
    words="Every flower is open!" line={`${MAZES_PER_GAME} mazes · ${difficultyLabels[difficulty]}`}
    message={hints === 0 ? 'No hints at all. You followed the light!' : `${hints} ${hints === 1 ? 'hint' : 'hints'} used. Can you use fewer next time?`} />;

  const { size, torch, flower, rocks } = maze;
  const beam = shine(maze, mirrors);
  const done = beam.end === 'flower';
  const turn = (cell: number) => {
    if (done) return;
    const next = { ...mirrors, [cell]: flip(mirrors[cell]) };
    const { end, cells } = shine(maze, next);
    setMirrors(next); setGlow(null);
    if (end === 'flower') {
      setSay('The light reaches the flower and it opens!');
      if (number === MAZES_PER_GAME) game.finish(slipStars(hints), 2600);
    } else setSay(!cells.includes(cell) ? 'The light does not touch that mirror yet.' : end === 'rock' ? 'A rock blocks the light. Try another turn.' : 'The light runs off the edge. Follow it and try again.');
  };
  const hint = () => {
    const way = solveMaze(maze, mirrors) ?? [];
    // Help with the first wrong mirror that the light already touches, so the change can be seen.
    const next = beam.cells.find((cell) => way.includes(cell)) ?? way[0];
    setHints(hints + 1); setGlow(next); setSay('Turn the mirror with the gold ring.');
  };

  const x = (cell: number) => (cell % size) * 100 + 50, y = (cell: number) => Math.floor(cell / size) * 100 + 50;
  const last = beam.cells[beam.cells.length - 1];
  // Light that hits a rock or leaves the board is drawn as far as the edge of its last square.
  const tail = beam.end === 'flower' ? '' : last === undefined ? 'L0 0' : `L${x(last) + beam.out[0] * 50} ${y(last) + beam.out[1] * 50}`;
  const line = last === undefined ? '' : `M-24 ${torch * 100 + 50}L${beam.cells.map((cell) => `${x(cell)} ${y(cell)}`).join('L')}${tail}`;
  return <GameFrame world="notebook" phase="playing" labelledBy="mirror-maze-board" attrs={{ 'data-maze': JSON.stringify({ ...maze, mirrors }) }}>
    <TopBar title={title}><Chip label={`Maze ${number} of ${MAZES_PER_GAME}`}>{number}/{MAZES_PER_GAME}</Chip></TopBar>
    <div className="pb-play lp-wide">
      <h2 id="mirror-maze-board" ref={heading} tabIndex={-1} className="pb-board-title">{difficultyLabels[difficulty]} · maze {number} of {MAZES_PER_GAME}</h2>
      <Say guide={campPlace.guide} live><p>{say}</p></Say>
      <div className="lg-maze" style={{ aspectRatio: `${size * 100 + 70} / ${size * 100}` }}>
        <svg viewBox={`-70 0 ${size * 100 + 70} ${size * 100}`} aria-hidden="true">
          {Array.from({ length: size * size }, (_, cell) => <rect key={cell} x={x(cell) - 46} y={y(cell) - 46} width="92" height="92" rx="12" fill="#2c4a63" />)}
          <g transform={`translate(-35 ${torch * 100 + 50})`}><path d="M-32-15H4L20-26V26L4 15H-32z" fill="#ef5b3f" stroke="#fff" strokeWidth="4" strokeLinejoin="round" /><path d="M20-26V26" stroke="#ffe14d" strokeWidth="8" strokeLinecap="round" /></g>
          {rocks.map((cell) => <path key={cell} transform={`translate(${x(cell)} ${y(cell)})`} d="M-36 28-30-8-8-30 18-26 36 0 34 28z" fill="#8f9aa0" stroke="#dfe6ea" strokeWidth="4" strokeLinejoin="round" />)}
          <path d={line} fill="none" stroke="#ffe14d" strokeOpacity=".35" strokeWidth="26" strokeLinejoin="round" /><path d={line} fill="none" stroke="#ffe14d" strokeWidth="10" strokeLinejoin="round" />
          <g transform={`translate(${x(flower)} ${y(flower)})`} className={done ? 'lg-bloom' : undefined}>{petals.map((a) => <ellipse key={a} cy={done ? -24 : -15} rx={done ? 14 : 9} ry={done ? 18 : 13} transform={`rotate(${a})`} fill={done ? '#ff9ec0' : '#b9a7c9'} />)}<circle r={done ? 14 : 10} fill={done ? '#ffc727' : '#efe6d2'} /></g>
        </svg>
        {Object.entries(mirrors).map(([key, lean]) => {
          const cell = Number(key), wide = size * 100 + 70;
          return <button key={key} type="button" className={`lg-mirror${glow === cell ? ' lg-glow' : ''}`} data-cell={cell} aria-disabled={done}
            aria-label={`Mirror, row ${Math.floor(cell / size) + 1}, column ${(cell % size) + 1}, leaning ${lean === '/' ? 'right' : 'left'}${beam.cells.includes(cell) ? ', in the light' : ''}`}
            style={{ left: `${((x(cell) + 24) / wide) * 100}%`, top: `${((y(cell) - 46) / (size * 100)) * 100}%`, width: `${(92 / wide) * 100}%`, height: `${(92 / (size * 100)) * 100}%` }} onClick={() => turn(cell)}><span style={{ rotate: lean === '/' ? '-45deg' : '45deg' }} /></button>;
        })}
      </div>
      {done ? number < MAZES_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(difficulty, number + 1)}>Next maze<ArrowRight aria-hidden="true" /></button>
        : <button type="button" className="gk-btn gk-soft pb-start" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button>}
    </div>
  </GameFrame>;
}
