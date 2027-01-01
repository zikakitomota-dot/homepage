'use client';

// Cross the Road: tap each side to look, wait for the cars, look again, then walk the two people over the crossing.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Eye, Hand } from 'lucide-react';
import { Car, PlaceArt, RoadArt, Walkers } from '@/components/games/cross-the-road-art';
import { GameIcon } from '@/components/games/game-icon';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { townPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { TownLight, TownSign } from '@/components/games/town';
import { ROADS_PER_GAME, ROAD_ID, ROAD_STARS_KEY, canCross, createRoads, crossingPlaces, isGreen, look, sides, startRoad, viewOf, wait, type Crossing, type PlaceId, type Road, type RoadState, type Side } from '@/lib/games/cross-the-road';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import './level-games.css';
import './world-games.css';

const title = 'Cross the Road';
const notes: Record<LogicDifficulty, string> = { easy: 'Zebra crossing', medium: 'Green man', hard: 'Pick a safe place' };
const colours = ['#e8503a', '#2f80ed', '#27ae60', '#f4b63f'];
const DRIVE_MS = 1000;
const goalNames = ['school', 'the park', 'the library'];
const stopWords: Record<Exclude<Crossing, 'ok'>, string> = {
  press: 'Press the button first. Then wait for the green man.',
  red: 'The red man means wait. Stay on the pavement.',
  look: 'Stop! Look both ways first.',
  car: 'Stop! A car is coming. Let it go past.',
};

export function CrossTheRoadGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(ROAD_ID, ROAD_STARS_KEY, 1, heading, townPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [roads, setRoads] = useState<readonly Road[]>([]);
  const [number, setNumber] = useState(1);
  const [state, setState] = useState<RoadState | null>(null);
  const [place, setPlace] = useState<PlaceId | null>(null);
  const [tried, setTried] = useState<readonly PlaceId[]>([]);
  const [passing, setPassing] = useState<readonly Side[] | null>(null);
  const [over, setOver] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, place, heading]);
  const road = roads[number - 1];
  const { drag, target, start } = useDragDrop<'walkers'>((_, landed, tapped) => { if (tapped || landed === 'far') cross(); });

  const hello = (at: Road) => at.kind === 'lights' ? 'Stop at the kerb. Press the button, and wait for the green man.' : 'Stop at the kerb and hold hands. Tap each side to look.';
  const enter = (list: readonly Road[], n: number) => {
    const next = list[n - 1];
    setRoads(list); setNumber(n); setState(startRoad(next)); setPlace(next.places.length ? null : next.kind); setTried([]); setPassing(null); setOver(false);
    setSay(next.places.length ? 'Where is the safest place to cross?' : hello(next));
  };
  const begin: typeof game.begin = (at) => { enter(createRoads(at.difficulty), 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  function cross() {
    if (!road || !state || passing || over) return;
    const answer = canCross(road, state);
    if (answer !== 'ok') { setSlips(slips + 1); setSay(stopWords[answer]); return; }
    setOver(true); setSay(`All clear. Walk across, do not run. You made it to ${goalNames[number - 1]}!`);
    if (number === ROADS_PER_GAME) game.finish(slipStars(slips), 3000);
  }

  if (phase === 'intro' || !road || !state) return <PuzzleIntro game={screens} heading={heading} id={ROAD_ID} title={title} note="" count={1} unit="road" notes={notes} start="Go for a walk"
    cover={<TownSign icon={<GameIcon id={ROAD_ID} />} title={title} titleId={`${ROAD_ID}-title`} headingRef={heading} detail={`${ROADS_PER_GAME} roads a game · no timer`} />}>
    <p><b>Stop. Look. Wait.</b> Then walk across.</p><p>On a real road, always hold a grown-up’s hand.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={ROAD_ID} title={title} unit="road" count={1} prize={(isNew) => <TownLight slug={ROAD_ID} isNew={isNew} />}
    words="You crossed safely!" line={`${ROADS_PER_GAME} roads · ${difficultyLabels[difficulty]}`}
    message={`${slips === 0 ? 'You looked and waited every time.' : `${slips} ${slips === 1 ? 'time' : 'times'} to stop and think.`} On a real road, hold a grown-up’s hand.`} />;

  const choosePlace = (id: PlaceId) => {
    if (tried.includes(id)) return;
    const { safe, why } = crossingPlaces[id];
    if (!safe) { setTried([...tried, id]); setSlips(slips + 1); setSay(`${why} Pick a safer place.`); return; }
    setPlace(id); setSay(`${why} ${hello(road)}`);
  };
  const green = isGreen(road, state);
  const lookAt = (side: Side) => {
    if (passing || over || state.seen[side]) return;
    const next = look(state, side), view = viewOf(road, next, side), other = side === 'left' ? 'right' : 'left';
    setState(next);
    const seen = { coming: green ? `On the ${side}, a car is still moving. Wait for it.` : `On the ${side}, a car is coming. Wait!`, stopped: `On the ${side}, the cars have stopped.`, clear: `On the ${side}, no cars.` }[view];
    const then = view === 'coming' ? '' : !next.seen[other] ? ` Now look ${other}.` : canCross(road, next) === 'ok' ? ' Both sides are safe. Walk across!' : canCross(road, next) === 'car' ? ' But a car is coming on the other side.' : '';
    setSay(seen + then);
  };
  const press = () => { if (state.pressed || passing || over) return; setState({ ...state, pressed: true }); setSay('Beep! Now wait for the green man.'); };
  const hold = () => {
    if (passing || over) return;
    if (canCross(road, state) === 'ok') { setSay('Both sides are safe now. You can walk across.'); return; }
    if (road.kind === 'lights' && !state.pressed) { setSay(stopWords.press); return; }
    const gone = sides.filter((side) => state.cars[side] > 0), next = wait(state);
    if (!gone.length && road.kind === 'zebra') { setSay('Tap each side to look for cars.'); return; }
    setPassing(gone); setSay('Waiting…');
    timer.current = setTimeout(() => {
      setPassing(null); setState(next);
      setSay(isGreen(road, next) ? green ? 'Look both ways again.' : 'Green man! But look both ways before you step out.' : road.kind === 'lights' ? 'Still the red man. Keep waiting.' : 'It went past. More could come, so look both ways again.');
    }, DRIVE_MS);
  };

  const car = (side: Side, kind: 'there' | 'drive') => <span key={`${side}-${kind}`} className={`wg-car wg-${side}${kind === 'drive' ? ' wg-drive' : ''}`}><Car colour={colours[(number + state.waits + (side === 'left' ? 1 : 0)) % 4]} /></span>;
  return <GameFrame world="town" phase="playing" labelledBy={`${ROAD_ID}-ask`} attrs={{ 'data-busy': String(Boolean(passing)), 'data-done': String(over), 'data-next': place ? canCross(road, state) : 'place', 'data-safe': road.kind }}>
    <TopBar title={title}><Chip label={`Road ${number} of ${ROADS_PER_GAME}`}>{number}/{ROADS_PER_GAME}</Chip></TopBar>
    <div className="pb-play wg-play">
      <h2 id={`${ROAD_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title">{place ? `Cross to ${goalNames[number - 1]}` : 'Where will you cross?'}</h2>
      <Say guide={townPlace.guide} live><p>{say}</p></Say>
      {!place ? <div className="wg-places">{road.places.map((id) => <button key={id} type="button" className="wg-place" data-place={id} aria-disabled={tried.includes(id)} onClick={() => choosePlace(id)}><PlaceArt id={id} /><span>{crossingPlaces[id].name}</span></button>)}</div> : <>
        <div className="wg-road">
          <RoadArt goal={number - 1} lights={road.kind === 'lights'} green={green} />
          <div ref={target('far')} className={drag?.moved ? `wg-far${drag.over === 'far' ? ' lg-over' : ''}` : 'wg-far'} aria-hidden="true" />
          {passing ? passing.map((side) => car(side, 'drive')) : sides.filter((side) => state.seen[side] && viewOf(road, state, side) !== 'clear').map((side) => car(side, 'there'))}
          {!passing && !over && sides.map((side) => { const seen = state.seen[side]; return <button key={side} type="button" className={`wg-side wg-side-${side}${seen ? ' wg-seen' : ''}`} data-side={side} aria-disabled={seen} aria-label={seen ? `Looked ${side}` : `Look ${side}`} onClick={() => lookAt(side)}>{!seen && <><Eye aria-hidden="true" /><span>Look</span></>}{seen && <b>{{ coming: 'Car!', stopped: 'Stopped', clear: 'Clear' }[viewOf(road, state, side)]}</b>}</button>; })}
          {road.kind === 'lights' && !over && <button type="button" className={state.pressed ? 'wg-button wg-pressed' : 'wg-button'} aria-disabled={state.pressed} onClick={press}>{state.pressed ? 'Pressed' : 'Press'}</button>}
          <button type="button" className={`wg-walkers${over ? ' wg-over' : ''}${drag?.moved ? ' lg-lifted' : ''}`} aria-label="Walk across" aria-disabled={over} onPointerDown={over ? undefined : start('walkers')} onClick={(e) => { if (e.detail === 0) cross(); }}><Walkers /></button>
        </div>
        {over ? number < ROADS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(roads, number + 1)}>Next road<ArrowRight aria-hidden="true" /></button>
          : <div className="lg-tools"><button type="button" className="gk-btn gk-soft" onClick={hold}><Hand aria-hidden="true" />Wait</button><button type="button" className="gk-btn gk-go" onClick={cross}>Walk across</button></div>}
      </>}
    </div>
    {drag?.moved && <span className="lg-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y }}><Walkers /></span>}
  </GameFrame>;
}
