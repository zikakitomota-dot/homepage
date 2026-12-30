'use client';

// Car Park Escape: slide the cars and vans along their lanes until the yellow car can drive out of
// the exit. Plays by dragging a vehicle, by tapping a vehicle then a highlighted square, or with the
// keyboard (Tab to a vehicle, arrow keys to slide it). Built on the shared game kit, puzzle-box world.
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, Brain, Lightbulb, LayoutGrid, RotateCcw, Undo2 } from 'lucide-react';
import { GameIcon } from '@/components/games/game-icon';
import { Fox } from '@/components/games/kit/art';
import { Chip, GameFrame, Say, Stars, Sticker, TopBar } from '@/components/games/kit/kit';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { CAR_PARK_GAME_ID, CAR_PARK_SIZE, EXIT_ROW, carParkLevels, carParkStars, describeMove, isEscaped, slideLimits, solveCarPark, startPositions, type CarParkMove, type Vehicle } from '@/lib/games/car-park-escape';
import { recordSticker } from '@/lib/games/stickers';
import { steadyTouch } from '@/lib/steady-touch';
import './puzzle-box.css';

type Phase = 'intro' | 'playing' | 'results';
type Grab = { i: number; pointer: number; anchor: number; x0: number; y0: number; at: number; bounds: [number, number]; moved: boolean };
const BEST_KEY = 'zalea-car-park-escape-v1';
const STICKER_COLOUR = '#6b3fa0';
const N = CAR_PARK_SIZE;
const pars = carParkLevels.map((level) => solveCarPark(level.vehicles, startPositions(level))?.moves ?? 0);

function readBests(): Record<number, number> {
  try {
    const value = JSON.parse(window.localStorage.getItem(BEST_KEY) ?? '{}') as unknown;
    if (!value || typeof value !== 'object') return {};
    return Object.fromEntries(Object.entries(value).filter(([, moves]) => typeof moves === 'number' && moves > 0)) as Record<number, number>;
  } catch { return {}; }
}

/** A vehicle seen from above, drawn facing right and turned to face down when it is upright. */
function VehicleArt({ vehicle }: { vehicle: Vehicle }) {
  const L = vehicle.length * 100, c = vehicle.colour, v = vehicle;
  const drawing = v.kind === 'bike'
    ? <>
      <rect x="10" y="34" width="56" height="32" rx="14" fill="#2a2f33" /><rect x="134" y="34" width="56" height="32" rx="14" fill="#2a2f33" />
      <rect x="40" y="22" width="112" height="56" rx="24" fill={c} stroke="rgba(0,0,0,.3)" strokeWidth="4" />
      <circle cx="88" cy="50" r="24" fill="#3c4a57" /><circle cx="93" cy="45" r="13" fill="#fff" opacity=".35" />
      <path d="M150 14v72" stroke="#4a5560" strokeWidth="9" strokeLinecap="round" /><rect x="176" y="40" width="12" height="20" rx="4" fill="#fff6c2" />
    </>
    : <>
      <rect x="9" y="14" width={L - 14} height="80" rx="20" fill="rgba(0,0,0,.18)" />
      {[0.22, 0.74].map((f) => <g key={f}><rect x={L * f - 14} y="4" width="28" height="12" rx="4" fill="#2a2f33" /><rect x={L * f - 14} y="84" width="28" height="12" rx="4" fill="#2a2f33" /></g>)}
      <rect x="5" y="10" width={L - 12} height="80" rx="20" fill={c} stroke="rgba(0,0,0,.28)" strokeWidth="3" />
      <rect x="14" y="16" width={L - 32} height="6" rx="3" fill="#fff" opacity=".35" />
      {v.kind === 'van'
        ? <><rect x={L - 92} y="20" width="22" height="60" rx="8" fill="#2f4552" /><rect x="22" y="20" width={L - 124} height="60" rx="8" fill="rgba(0,0,0,.08)" />
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${40 + k * 36} 26v48`} stroke="#fff" strokeOpacity=".3" strokeWidth="4" />)}</>
        : <><rect x={L * 0.6} y="20" width="22" height="60" rx="8" fill="#2f4552" /><rect x={L * 0.2} y="22" width="16" height="56" rx="6" fill="#2f4552" />
          <rect x={L * 0.2 + 20} y="20" width={L * 0.4 - 24} height="60" rx="8" fill="rgba(255,255,255,.18)" /></>}
      {v.kind === 'hero' && <path d={`M${L * 0.42} 36l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z`} fill="#fff" stroke="#b98a00" strokeWidth="2" />}
      <rect x={L - 16} y="20" width="8" height="14" rx="3" fill="#fff6c2" /><rect x={L - 16} y="66" width="8" height="14" rx="3" fill="#fff6c2" />
      <rect x="7" y="22" width="6" height="12" rx="2" fill="#c9473a" /><rect x="7" y="66" width="6" height="12" rx="2" fill="#c9473a" />
    </>;
  return <svg viewBox={v.horizontal ? `0 0 ${L} 100` : `0 0 100 ${L}`} aria-hidden="true" preserveAspectRatio="none">
    {v.horizontal ? drawing : <g transform="rotate(90) translate(0 -100)">{drawing}</g>}
  </svg>;
}

const cellName = (row: number, col: number) => `row ${row + 1}, column ${col + 1}`;
function whereIs(v: Vehicle, at: number) {
  return v.horizontal ? `row ${v.lane + 1}, columns ${at + 1} to ${at + v.length}` : `column ${v.lane + 1}, rows ${at + 1} to ${at + v.length}`;
}

export function CarParkEscapeGame() {
  const { startLearningSession, completeLearningSession, abandonLearningSession } = useLearningSession(CAR_PARK_GAME_ID, { trackAchievementEvents: false });
  const [phase, setPhase] = useState<Phase>('intro');
  const [level, setLevel] = useState(0);
  const [positions, setPositions] = useState<number[]>(() => startPositions(carParkLevels[0]));
  const [history, setHistory] = useState<number[][]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [hint, setHint] = useState<CarParkMove | null>(null);
  const [grab, setGrab] = useState<Grab | null>(null);
  const [escaping, setEscaping] = useState(false);
  const [bests, setBests] = useState<Record<number, number>>({});
  const [newSticker, setNewSticker] = useState(false);
  const [message, setMessage] = useState('');
  const grid = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = carParkLevels[level];
  const vehicles = current.vehicles;
  const par = pars[level];
  const moves = history.length;

  useEffect(() => { setBests(readBests()); return () => { if (timer.current) clearTimeout(timer.current); }; }, []);

  const firstStep = useCallback((p: readonly number[]) => solveCarPark(vehicles, p)?.first ?? null, [vehicles]);

  const begin = (index: number) => {
    if (timer.current) clearTimeout(timer.current);
    const lvl = carParkLevels[index];
    const start = startPositions(lvl);
    abandonLearningSession();
    setLevel(index); setPositions(start); setHistory([]); setSelected(null); setGrab(null); setEscaping(false);
    // The first car park teaches by showing each move.
    setHint(index === 0 ? solveCarPark(lvl.vehicles, start)?.first ?? null : null);
    setMessage('');
    setPhase('playing');
    startLearningSession();
    trackEvent('game_started', { game: CAR_PARK_GAME_ID, subject: 'logic', level: String(index + 1) });
  };

  const win = (finalMoves: number) => {
    setEscaping(true);
    const stars = carParkStars(finalMoves, par);
    completeLearningSession(stars, 3);
    trackEvent('game_completed', { game: CAR_PARK_GAME_ID, subject: 'logic', level: String(level + 1) });
    setNewSticker(recordSticker('logic', CAR_PARK_GAME_ID, stars).isNew);
    const nextBests = { ...readBests(), [level]: Math.min(readBests()[level] ?? Infinity, finalMoves) };
    try { window.localStorage.setItem(BEST_KEY, JSON.stringify(nextBests)); } catch { /* storage may be full or blocked */ }
    setBests(nextBests);
    setMessage('The yellow car is out!');
    timer.current = setTimeout(() => setPhase('results'), window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 300 : 750);
  };

  /** Slides vehicle i so its first square is at `to`. Returns whether it moved. */
  const move = (i: number, to: number) => {
    if (escaping) return false;
    const [lo, hi] = slideLimits(vehicles, positions, i);
    if (to === positions[i] || to < lo || to > hi) return false;
    const next = positions.slice(); next[i] = to;
    setHistory((h) => [...h, positions]);
    setPositions(next);
    const d = describeMove(vehicles, positions, [i, to]);
    if (isEscaped(next)) { setHint(null); setSelected(null); win(moves + 1); return true; }
    setHint(level === 0 ? firstStep(next) : null);
    setMessage(`Moved the ${vehicles[i].name} ${d.direction} ${d.squares} ${d.squares === 1 ? 'square' : 'squares'}.`);
    return true;
  };

  const undo = () => {
    if (!history.length || escaping) return;
    const previous = history[history.length - 1];
    setHistory((h) => h.slice(0, -1)); setPositions(previous); setSelected(null);
    setHint(level === 0 ? firstStep(previous) : null);
    setMessage('Took back the last move.');
  };

  const showHint = () => {
    const step = firstStep(positions);
    setHint(step); setSelected(null);
    if (step) buttons.current[step[0]]?.focus({ preventScroll: true });
  };

  // Dragging: the vehicle follows the finger along its lane and snaps to the nearest square.
  const cellPx = () => (grid.current?.getBoundingClientRect().width ?? 0) / N;
  const onPointerDown = (i: number) => (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (escaping || e.button !== 0) return;
    steadyTouch(e);
    e.currentTarget.setPointerCapture(e.pointerId);
    const v = vehicles[i];
    setGrab({ i, pointer: e.pointerId, anchor: v.horizontal ? e.clientX : e.clientY, x0: e.clientX, y0: e.clientY, at: positions[i], bounds: slideLimits(vehicles, positions, i), moved: false });
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!grab || grab.pointer !== e.pointerId) return;
    const v = vehicles[grab.i], size = cellPx();
    if (!size) return;
    const moved = grab.moved || Math.hypot(e.clientX - grab.x0, e.clientY - grab.y0) > 6;
    const at = Math.max(grab.bounds[0], Math.min(grab.bounds[1], positions[grab.i] + ((v.horizontal ? e.clientX : e.clientY) - grab.anchor) / size));
    setGrab({ ...grab, at, moved });
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!grab || grab.pointer !== e.pointerId) return;
    const { i, at, moved } = grab;
    setGrab(null);
    if (moved) { if (!move(i, Math.round(at))) setSelected(null); }
    else setSelected((s) => (s === i ? null : i));
  };

  const onKeyDown = (i: number) => (e: KeyboardEvent<HTMLButtonElement>) => {
    const v = vehicles[i];
    const back = v.horizontal ? 'ArrowLeft' : 'ArrowUp', forward = v.horizontal ? 'ArrowRight' : 'ArrowDown';
    if (e.key === back || e.key === forward) {
      e.preventDefault();
      setSelected(i);
      if (!move(i, positions[i] + (e.key === forward ? 1 : -1))) setMessage(`The ${v.name} can't go that way.`);
    } else if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      setMessage(`The ${v.name} only slides ${v.horizontal ? 'left and right' : 'up and down'}.`);
    } else if (e.key === 'Escape') setSelected(null);
  };

  // Squares the selected vehicle can reach, so a tap there slides it.
  const spots = useMemo(() => {
    if (selected === null || escaping) return [];
    const v = vehicles[selected], [lo, hi] = slideLimits(vehicles, positions, selected), p = positions[selected];
    const list: { row: number; col: number; to: number }[] = [];
    for (let k = lo; k < p; k += 1) list.push({ ...(v.horizontal ? { row: v.lane, col: k } : { row: k, col: v.lane }), to: k });
    for (let k = p + v.length; k < hi + v.length; k += 1) list.push({ ...(v.horizontal ? { row: v.lane, col: k } : { row: k, col: v.lane }), to: k - v.length + 1 });
    return list;
  }, [selected, escaping, vehicles, positions]);

  if (phase === 'intro') {
    return <GameFrame world="puzzle" phase="intro" label="Car Park Escape">
      <TopBar title="Car Park Escape"><Link href="/games/logic" className="gk-chip"><Brain aria-hidden="true" />Puzzle Box</Link></TopBar>
      <div className="pb-intro">
        <div className="pb-lid">
          <span className="pb-lid-icon"><GameIcon id={CAR_PARK_GAME_ID} /></span>
          <h2>Car Park Escape</h2>
          <p>{carParkLevels.length} car parks · no timer</p>
        </div>
        <Say guide={<Fox />}>
          <p>The yellow car wants to go home! Slide the other cars out of its way until it can drive out of the exit.</p>
          <p>Cars only go forwards and backwards. Drag one, or tap it and then tap a glowing square.</p>
        </Say>
        <fieldset className="pb-levels">
          <legend>Choose a car park</legend>
          <div role="radiogroup" aria-label="Choose a car park">
            {carParkLevels.map((lvl, i) => {
              const best = bests[i];
              return <button key={lvl.id} type="button" role="radio" aria-checked={level === i} onClick={() => setLevel(i)} className="pb-level" aria-label={`Car park ${i + 1}: ${lvl.name}${best ? `, best ${best} moves` : ''}`}>
                <span>{i + 1}</span>
                {best ? <Stars count={carParkStars(best, pars[i])} label={`${carParkStars(best, pars[i])} stars`} /> : <small>New</small>}
              </button>;
            })}
          </div>
        </fieldset>
        <p className="gk-muted pb-chosen">Car park {level + 1}: <b>{carParkLevels[level].name}</b> · can be done in {pars[level]} moves</p>
        <button type="button" onClick={() => begin(level)} className="gk-btn gk-go pb-start">Start driving<ArrowRight aria-hidden="true" /></button>
      </div>
    </GameFrame>;
  }

  if (phase === 'results') {
    const stars = carParkStars(moves, par);
    const last = level === carParkLevels.length - 1;
    return <GameFrame world="puzzle" phase="results" label="Car Park Escape">
      <TopBar title="Car Park Escape"><Link href="/games/logic" className="gk-chip"><Brain aria-hidden="true" />Puzzle Box</Link></TopBar>
      <div className="gk-center">
        <Sticker colour={STICKER_COLOUR} size="big" label="Car Park Escape sticker"><GameIcon id={CAR_PARK_GAME_ID} /></Sticker>
        <p className="pb-sticker-note">{newSticker ? 'New sticker for your collection!' : 'Your sticker is in your collection.'}</p>
        <h2>{last ? 'Every car park cleared!' : 'You’re out!'}</h2>
        <Stars count={stars} big />
        <p className="pb-score"><strong>{moves}</strong> moves · car park {level + 1}, {current.name}</p>
        <p className="pb-message">{stars === 3 ? `Perfect! That is the fewest moves possible.` : `It can be done in ${par} moves. Can you find a shorter way?`}</p>
        <div className="pb-actions">
          {last
            ? <button type="button" onClick={() => begin(0)} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Play from the start</button>
            : <button type="button" onClick={() => begin(level + 1)} className="gk-btn gk-go">Next car park<ArrowRight aria-hidden="true" /></button>}
          <button type="button" onClick={() => begin(level)} className="gk-btn gk-soft"><RotateCcw aria-hidden="true" />Try again</button>
        </div>
        <button type="button" onClick={() => setPhase('intro')} className="pb-link"><LayoutGrid aria-hidden="true" />Choose another car park</button>
      </div>
    </GameFrame>;
  }

  const hintText = hint ? (() => { const d = describeMove(vehicles, positions, hint); return d.index === 0 ? `Slide the yellow car ${d.direction} to the exit.` : `Slide the ${vehicles[d.index].name} ${d.direction} ${d.squares} ${d.squares === 1 ? 'square' : 'squares'}.`; })() : null;
  const say = escaping ? 'Off it goes! The yellow car is out.' : hintText ?? (selected !== null ? `The ${vehicles[selected].name} is picked. Tap a glowing square, or drag it.` : 'Clear a path so the yellow car can drive out of the exit on the right.');

  return <GameFrame world="puzzle" phase="playing" label="Car Park Escape">
    <TopBar title="Car Park Escape"><Chip label={`Car park ${level + 1} of ${carParkLevels.length}`}>{level + 1}/{carParkLevels.length}</Chip><Chip>{moves} {moves === 1 ? 'move' : 'moves'}</Chip></TopBar>
    <div className="pb-play">
      <Say guide={<Fox />}><p>{say}</p></Say>
      <p className="pb-sr" role="status" aria-live="polite">{message}</p>
      <div className="pb-yard">
        <div className="pb-signs" aria-hidden="true">
          <span className="pb-sign pb-sign-p"><b>P</b>Car park</span>
          <span className="pb-sign">Level {level + 1}</span>
          <span className="pb-sign pb-sign-slow">Slow</span>
        </div>
        <div className="pb-lot">
          <div ref={grid} className="pb-grid" role="group" aria-label={`Car park ${level + 1}, ${current.name}. ${N} by ${N} squares. The exit is on the right of row ${EXIT_ROW + 1}. Tab to a vehicle and use the arrow keys to slide it.`}>
            {Array.from({ length: N * N }, (_, k) => <span key={k} className="pb-bay" aria-hidden="true" />)}
            <span className="pb-exit" aria-hidden="true"><span>EXIT</span></span>
            {spots.map((s) => <button key={`${s.row}-${s.col}`} type="button" className="pb-spot" style={{ ['--x' as string]: s.col, ['--y' as string]: s.row }}
              aria-label={`Slide the ${vehicles[selected!].name} to ${cellName(s.row, s.col)}`} onClick={() => move(selected!, s.to)} />)}
            {vehicles.map((v, i) => {
              const dragging = grab?.i === i;
              const at = dragging ? grab.at : positions[i] + (i === 0 && escaping ? 3.2 : 0);
              const style = { ['--x' as string]: v.horizontal ? at : v.lane, ['--y' as string]: v.horizontal ? v.lane : at, ['--w' as string]: v.horizontal ? v.length : 1, ['--h' as string]: v.horizontal ? 1 : v.length };
              const cls = `pb-vehicle pb-${v.kind}${v.horizontal ? '' : ' pb-upright'}${dragging ? ' pb-dragging' : ''}${selected === i ? ' pb-selected' : ''}${hint?.[0] === i && !dragging ? ' pb-hinted' : ''}${i === 0 && escaping ? ' pb-escaping' : ''}`;
              return <button key={i} ref={(el) => { buttons.current[i] = el; }} type="button" className={cls} style={style}
                aria-label={`${v.name[0].toUpperCase()}${v.name.slice(1)}, slides ${v.horizontal ? 'left and right' : 'up and down'}, ${whereIs(v, positions[i])}`}
                aria-pressed={selected === i}
                onPointerDown={onPointerDown(i)} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={() => setGrab(null)}
                onClick={(e) => { if (e.detail === 0) setSelected((s) => (s === i ? null : i)); /* keyboard presses; pointer taps are handled on pointer up */ }}
                onKeyDown={onKeyDown(i)}>
                <VehicleArt vehicle={v} />
                {hint?.[0] === i && !dragging && !escaping && <span className={`pb-arrow pb-arrow-${describeMove(vehicles, positions, hint).direction}`} aria-hidden="true" />}
              </button>;
            })}
          </div>
        </div>
      </div>
      <div className="pb-tools">
        <button type="button" className="gk-btn gk-soft" onClick={undo} disabled={!moves || escaping}><Undo2 aria-hidden="true" />Undo</button>
        <button type="button" className="gk-btn gk-soft" onClick={showHint} disabled={escaping}><Lightbulb aria-hidden="true" />Hint</button>
        <button type="button" className="gk-btn gk-soft" onClick={() => begin(level)} disabled={escaping}><RotateCcw aria-hidden="true" />Restart</button>
      </div>
      <p className="gk-muted pb-par">Fewest moves for this car park: {par}{bests[level] ? ` · your best: ${bests[level]}` : ''}</p>
    </div>
  </GameFrame>;
}

