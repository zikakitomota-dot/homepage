'use client';

// Ten-Second Bell: the clock counts the first seconds, hides, and the child rings the bell when they
// think the time is up. There is no time limit and only the closest of three goes counts.
import { useEffect, useRef, useState } from 'react';
import { Bell, Play } from 'lucide-react';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { GameIcon } from '@/components/games/game-icon';
import { townPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { TownLight, TownSign } from '@/components/games/town';
import { difficultyLabels, type LogicDifficulty } from '@/lib/games/logic-levels';
import { BELL_ID, BELL_STARS_KEY, GOES_PER_GAME, bellCall, bellStars, bellTargets, clockShows, closestGo, toTenths } from '@/lib/games/ten-second-bell';
import './level-games.css';

const title = 'Ten-Second Bell';
const notes: Record<LogicDifficulty, string> = { easy: '3 seconds', medium: '5 seconds', hard: '10 seconds' };
const calls = { 'spot-on': 'Wow, spot on!', early: 'A bit early. Count slower.', late: 'A bit late. Count faster.' };
const seconds = (n: number) => `${n.toFixed(1)} ${n === 1 ? 'second' : 'seconds'}`;

export function TenSecondBellGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(BELL_ID, BELL_STARS_KEY, 1, heading, townPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const target = bellTargets[difficulty];
  const [goes, setGoes] = useState<readonly number[]>([]);
  const [running, setRunning] = useState(false);
  const [clock, setClock] = useState<number | null>(0);
  const [say, setSay] = useState('');
  const startedAt = useRef(0);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, heading]);
  // The clock counts whole seconds, then goes behind the curtain (null).
  useEffect(() => {
    if (!running) return;
    const tick = setInterval(() => {
      const passed = (performance.now() - startedAt.current) / 1000;
      setClock(passed < clockShows(target) ? Math.floor(passed) : null);
    }, 60);
    return () => clearInterval(tick);
  }, [running, target]);

  const begin: typeof game.begin = (at) => { const next = bellTargets[at.difficulty]; setGoes([]); setRunning(false); setSay(`Ring the bell after ${next} seconds. Count in your head!`); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro') return <PuzzleIntro game={screens} heading={heading} id={BELL_ID} title={title} note="" count={1} unit="time" notes={notes} start="Go to the bell"
    cover={<TownSign icon={<GameIcon id={BELL_ID} />} title={title} titleId={`${BELL_ID}-title`} headingRef={heading} detail={`${GOES_PER_GAME} goes · your closest one counts`} />}>
    <p>Press Start and count in your head. The clock will hide!</p>
    <p>Ring the bell when you think the time is up.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={BELL_ID} title={title} unit="time" count={1} prize={(isNew) => <TownLight slug={BELL_ID} isNew={isNew} />}
    words="Ding! Well counted!" line={`Closest go: ${seconds(closestGo(target, goes))} away from ${target}`}
    message={game.result.stars === 3 ? 'You really know how long that feels!' : 'Tip: say “one elephant, two elephant” as you count.'} />;

  const finished = goes.length === GOES_PER_GAME;
  const last = goes[goes.length - 1];
  const press = () => {
    if (finished) return;
    if (!running) {
      startedAt.current = performance.now(); setClock(0); setRunning(true);
      setSay(`The clock hides soon. Keep counting to ${target}!`);
      return;
    }
    const passed = (performance.now() - startedAt.current) / 1000;
    if (passed < 0.6) return; // a double tap on Start is not a go
    const next = [...goes, passed];
    setRunning(false); setGoes(next); setSay(`${calls[bellCall(target, passed)]} You rang at ${seconds(toTenths(passed))}.`);
    if (next.length === GOES_PER_GAME) game.finish(bellStars(target, next), 2600);
  };

  return <GameFrame world="town" phase="playing" labelledBy="ten-second-bell-target">
    <TopBar title={title}><Chip>Go {Math.min(goes.length + 1, GOES_PER_GAME)} of {GOES_PER_GAME}</Chip></TopBar>
    <div className="pb-play">
      <h2 id="ten-second-bell-target" ref={heading} tabIndex={-1} className="pb-board-title">{difficultyLabels[difficulty]} · ring at {target} seconds</h2>
      <Say guide={townPlace.guide} live><p>{say}</p></Say>
      <div className={running && clock === null ? 'lg-clock lg-curtain' : 'lg-clock'} aria-hidden="true">
        {running && clock === null ? <span>Keep counting…</span> : <><b>{running ? clock : last === undefined ? target : toTenths(last).toFixed(1)}</b><span>{running ? 'seconds' : last === undefined ? 'seconds to find' : 'seconds when you rang'}</span></>}
      </div>
      {!finished && <button type="button" className={running ? 'gk-btn pb-start lg-bell' : 'gk-btn gk-go pb-start lg-bell'} onClick={press}>{running ? <><Bell aria-hidden="true" />Ring the bell!</> : <><Play aria-hidden="true" />{goes.length ? 'Go again' : 'Start'}</>}</button>}
      {goes.length > 0 && <ol className="lg-goes">
        {goes.map((rang, i) => <li key={i}><span>Go {i + 1}</span><span className="lg-bar" aria-hidden="true"><i style={{ width: `${Math.min(100, rang / target * 66.6)}%` }} /><u /></span><span>{toTenths(rang).toFixed(1)} s</span></li>)}
      </ol>}
      {goes.length > 0 && <p className="lg-key" aria-hidden="true">The dark line is {target} seconds.</p>}
    </div>
  </GameFrame>;
}
