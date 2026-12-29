'use client';

// Treasure Steps: read the clue, count the squares from the start and dig.
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { GameIcon } from '@/components/games/game-icon';
import { mapPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { PassportCover, PassportStamp } from '@/components/games/passport';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { MAPS_PER_GAME, TREASURE_STEPS_ID, TREASURE_STEPS_STARS_KEY, createTreasureMap, legWords, walk, whereIs, type Landmark, type TreasureMap } from '@/lib/games/treasure-steps';
import './level-games.css';

const title = 'Treasure Steps';
const notes: Record<LogicDifficulty, string> = { easy: 'North and east', medium: 'All 4 ways', hard: '3-part clues' };

const ink = { stroke: '#3a2a08', strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const landmarkArt: Record<Landmark, ReactNode> = {
  boat: <g {...ink}><path d="M10 62h64L62 80H22z" fill="#c23c27" /><path d="M42 60V10" /><path d="M46 14 70 54H46z" fill="#fff" /><path d="M38 24v30H18z" fill="#ffd36b" /></g>,
  'palm tree': <g {...ink}><path d="M38 80c4-18 4-28 0-42h9c5 16 4 28 2 42z" fill="#a8692f" /><path d="M42 40C28 26 14 30 8 42c12-4 22-4 34-2zM42 40c0-18-12-26-24-24 10 6 18 14 24 24zM42 40c14-14 28-10 34 2-12-4-22-4-34-2zM42 40c0-18 12-26 24-24-10 6-18 14-24 24z" fill="#3f9a4b" /></g>,
  hut: <g {...ink}><path d="M16 42h52v38H16z" fill="#f0cf9c" /><path d="M6 44 42 12l36 32z" fill="#8a5a24" /><path d="M34 54h16v26H34z" fill="#6f4120" /></g>,
  'big rock': <path {...ink} d="M8 76 14 46 34 22l24 6 18 26v22z" fill="#9aa5ab" />,
};
const Mark = ({ name }: { name: Landmark }) => <svg viewBox="0 0 84 84" aria-hidden="true">{landmarkArt[name]}</svg>;

function Compass() {
  return <svg className="lg-compass" viewBox="0 0 120 120" role="img" aria-label="Compass: north is up, east is right, south is down, west is left">
    <circle cx="60" cy="60" r="56" fill="#fff" stroke="#1c3a5e" strokeWidth="5" /><path d="M60 26 70 60H50z" fill="#c23c27" /><path d="M60 94 70 60H50z" fill="#8aa0b0" />
    <g fill="#13293d" fontFamily="var(--z-font-display),sans-serif" fontWeight="700" fontSize="20" textAnchor="middle"><text x="60" y="24">N</text><text x="101" y="67">E</text><text x="60" y="111">S</text><text x="19" y="67">W</text></g>
  </svg>;
}

export function TreasureStepsGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(TREASURE_STEPS_ID, TREASURE_STEPS_STARS_KEY, 1, heading, mapPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [map, setMap] = useState<TreasureMap | null>(null);
  const [holes, setHoles] = useState<readonly number[]>([]);
  const [hinted, setHinted] = useState(0);
  const [done, setDone] = useState(false);
  const [number, setNumber] = useState(1);
  const [slips, setSlips] = useState(0);
  const [cursor, setCursor] = useState(0);
  const [say, setSay] = useState('');
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const enter = (level: LogicDifficulty, n: number) => {
    const next = createTreasureMap(level);
    setMap(next); setHoles([]); setHinted(0); setDone(false); setNumber(n); setCursor(next.places[next.start]!); setSay(`Start at the ${next.start}. Tap the square where the clue ends.`);
  };
  const begin: typeof game.begin = (at) => { enter(at.difficulty, 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !map) return <PuzzleIntro game={screens} heading={heading} id={TREASURE_STEPS_ID} title={title} note="" count={1} unit="map" notes={notes} start="Open the map"
    cover={<PassportCover icon={<GameIcon id={TREASURE_STEPS_ID} />} title={title} titleId={`${TREASURE_STEPS_ID}-title`} headingRef={heading} detail={`${MAPS_PER_GAME} maps a game · no timer`} />}>
    <p>North is up, east is right, south is down and west is left.</p>
    <p>Follow the clue, count the squares and dig!</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={TREASURE_STEPS_ID} title={title} unit="map" count={1} prize={(isNew) => <PassportStamp slug={TREASURE_STEPS_ID} isNew={isNew} />}
    words="You found all the treasure!" line={`${MAPS_PER_GAME} maps · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Right every time. A true explorer!' : `${slips} ${slips === 1 ? 'empty hole or hint' : 'empty holes and hints'}. Try to beat that next time!`} />;

  const { size, legs, start, treasure } = map;
  const from = map.places[start]!;
  const path = walk(size, from, legs)!;
  const steps = done ? path : hinted ? walk(size, from, legs.slice(0, hinted))! : [];
  const here = (cell: number) => (Object.keys(map.places) as Landmark[]).find((place) => map.places[place] === cell);
  const dig = (cell: number) => {
    if (done) return;
    if (cell === from) { setSay(`That is the ${start}, where you start. Now count the squares.`); return; }
    if (cell === treasure) {
      setDone(true); setSay('Treasure! You read the clue well.');
      if (number === MAPS_PER_GAME) game.finish(slipStars(slips), 2800);
      return;
    }
    if (!holes.includes(cell)) { setHoles([...holes, cell]); setSlips(slips + 1); }
    setSay(`Nothing here. This square is ${whereIs(size, from, cell)} of the ${start}.`);
  };
  const hint = () => {
    // Shows one more part of the way each time, but never the last part.
    const next = Math.min(hinted + 1, legs.length - 1);
    setHinted(next); setSlips(slips + 1); setSay(`${next === 1 ? 'The first part is' : 'Two parts are'} on the map. Now go ${legWords(legs[next])}.`);
  };
  const key = (cell: number) => (e: KeyboardEvent) => {
    const x = cell % size, y = Math.floor(cell / size);
    const to = e.key === 'ArrowLeft' && x > 0 ? cell - 1 : e.key === 'ArrowRight' && x < size - 1 ? cell + 1 : e.key === 'ArrowUp' && y > 0 ? cell - size : e.key === 'ArrowDown' && y < size - 1 ? cell + size : null;
    if (e.key.startsWith('Arrow')) e.preventDefault();
    if (to !== null) { setCursor(to); cells.current[to]?.focus(); }
  };

  return <GameFrame world="passport" phase="playing" labelledBy="treasure-steps-clue" attrs={{ 'data-treasure': String(treasure) }}>
    <TopBar title={title}><Chip label={`Map ${number} of ${MAPS_PER_GAME}`}>{number}/{MAPS_PER_GAME}</Chip></TopBar>
    <div className="pb-play lp-wide">
      <h2 id="treasure-steps-clue" ref={heading} tabIndex={-1} className="pb-board-title">{difficultyLabels[difficulty]} · map {number} of {MAPS_PER_GAME}</h2>
      <Say guide={mapPlace.guide} live><p>{say}</p></Say>
      <div className="lg-clue"><Compass /><div><p>From the <b>{start}</b>, go</p><ol>{legs.map((leg, i) => <li key={i}>{legWords(leg)}</li>)}</ol></div></div>
      <div className="lg-island" role="group" aria-label={`Map, ${size} rows of ${size} squares. Use the arrow keys to move and Enter to dig.`} style={{ gridTemplateColumns: `repeat(${size},minmax(0,1fr))` }}>
        {Array.from({ length: size * size }, (_, cell) => {
          const mark = here(cell), hole = holes.includes(cell), step = steps.includes(cell) && !mark;
          const what = mark ?? (done && cell === treasure ? 'treasure' : hole ? 'an empty hole' : step ? 'on the way' : 'sand');
          return <button key={cell} type="button" ref={(el) => { cells.current[cell] = el; }} tabIndex={cursor === cell ? 0 : -1} data-cell={cell} aria-disabled={done}
            className={`${(cell % size + Math.floor(cell / size)) % 2 ? 'lg-sand lg-dark' : 'lg-sand'}${cell === from ? ' lg-from' : ''}${step ? ' lg-step' : ''}`}
            aria-label={`${cell === from ? 'Start, ' : whereIs(size, from, cell) + ': '}${what}`} onFocus={() => setCursor(cell)} onKeyDown={key(cell)} onClick={() => dig(cell)}>
            {mark ? <Mark name={mark} /> : done && cell === treasure ? <svg viewBox="0 0 84 84" aria-hidden="true" className="lg-chest"><g {...ink}><path d="M12 38h60v34H12z" fill="#8a4b1a" /><path d="M12 38c0-22 60-22 60 0z" fill="#a8692f" /><path d="M12 38h60M24 24v48M60 24v48" /><rect x="35" y="33" width="14" height="16" rx="3" fill="#ffce00" /></g></svg>
              : hole ? <svg viewBox="0 0 84 84" aria-hidden="true"><ellipse cx="42" cy="48" rx="28" ry="16" fill="#6f4a1c" /><path d="M14 48c6-14 50-14 56 0" fill="none" stroke="#a87b3d" strokeWidth="6" /></svg> : null}
          </button>;
        })}
      </div>
      {done ? number < MAPS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(difficulty, number + 1)}>Next map<ArrowRight aria-hidden="true" /></button>
        : <button type="button" className="gk-btn gk-soft pb-start" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button>}
    </div>
  </GameFrame>;
}
