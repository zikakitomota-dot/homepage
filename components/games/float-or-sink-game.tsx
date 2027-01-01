'use client';

// Float or Sink: the child puts each thing where they think it will end up, then tests all of them at once.
// Hard is a boat to load: it dips lower with every crate, until the water reaches its red line.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Droplets, Lightbulb } from 'lucide-react';
import { NotebookCover, SpecimenCard } from '@/components/games/field-notebook';
import { GameIcon } from '@/components/games/game-icon';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { campPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { CargoBoat, FloatPicture } from '@/components/games/science-pictures';
import { TileName } from '@/components/games/tile-name';
import { FLOAT_ID, FLOAT_STARS_KEY, TANKS_PER_GAME, createBoats, createTanks, finishLoad, floatThings, loadOf, type Boat, type FloatId } from '@/lib/games/float-or-sink';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import './level-games.css';
import './world-games.css';

const title = 'Float or Sink';
const notes: Record<LogicDifficulty, string> = { easy: 'Everyday things', medium: 'Surprising things', hard: 'Load a boat' };
type Guess = 'float' | 'sink';
const SPLASH_MS = 1700;

export function FloatOrSinkGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(FLOAT_ID, FLOAT_STARS_KEY, 1, heading, campPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [tanks, setTanks] = useState<readonly FloatId[][]>([]);
  const [boats, setBoats] = useState<readonly Boat[]>([]);
  const [number, setNumber] = useState(1);
  const [guesses, setGuesses] = useState<Partial<Record<FloatId, Guess>>>({});
  const [chosen, setChosen] = useState<FloatId | null>(null);
  const [on, setOn] = useState<readonly number[]>([]);
  const [sunk, setSunk] = useState(false);
  const [done, setDone] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const tank = tanks[number - 1], boat = boats[number - 1];
  const things = useDragDrop<FloatId>((id, landed, tapped) => { if (tapped) choose(id); else if (landed) guess(id, landed === 'shelf' ? null : landed as Guess); });
  const crates = useDragDrop<number>((i, landed, tapped) => { if (tapped) load(i, !on.includes(i)); else if (landed) load(i, landed === 'boat'); });

  const enter = (n: number, level: LogicDifficulty) => {
    setNumber(n); setGuesses({}); setChosen(null); setOn([]); setSunk(false); setDone(false);
    setSay(level === 'hard' ? 'Drag crates onto the boat. Fill it until the water touches the red line!' : 'Does it float? Drag it to the top. Does it sink? Drag it to the bottom.');
  };
  const begin: typeof game.begin = (at) => {
    const hard = at.difficulty === 'hard';
    setBoats(hard ? createBoats() : []); setTanks(at.difficulty === 'hard' ? [] : createTanks(at.difficulty));
    enter(1, at.difficulty); setSlips(0); game.begin(at);
  };
  const screens = { ...game, begin };

  function choose(id: FloatId) {
    const { name, why, floats } = floatThings[id];
    if (done) { setSay(`${name[0].toUpperCase()}${name.slice(1)}: it ${floats ? 'floats' : 'sinks'}. ${why}`); return; }
    setChosen(chosen === id ? null : id);
    if (chosen !== id) setSay(`Will the ${name} float or sink?`);
  }
  function guess(id: FloatId, where: Guess | null) {
    if (done) return;
    const next = { ...guesses }; if (where) next[id] = where; else delete next[id];
    setGuesses(next); setChosen(null);
    setSay(where ? `You think the ${floatThings[id].name} will ${where}.${tank?.every((other) => next[other]) ? ' Now test them!' : ''}` : 'Back on the shelf.');
  }
  function load(i: number, put: boolean) {
    if (!boat || done || sunk || on.includes(i) === put) return;
    const next = put ? [...on, i] : on.filter((other) => other !== i), total = loadOf(boat, next);
    setOn(next);
    if (total === boat.holds) {
      setDone(true); setSay(`The water is right at the red line. ${next.map((at) => boat.crates[at]).join(' + ')} = ${total}. Off it sails!`);
      if (number === TANKS_PER_GAME) game.finish(slipStars(slips), 3000);
    } else if (total > boat.holds) {
      setSunk(true); setSlips(slips + 1); setSay(`Glug, glug! ${total} kilograms is too heavy for this boat.`);
      timer.current = setTimeout(() => { setSunk(false); setOn(next.filter((other) => other !== i)); setSay(`The boat can hold ${boat.holds} kilograms. Try a different crate.`); }, SPLASH_MS);
    } else setSay(put ? `The boat sits lower now. ${boat.holds - total} more to reach the line.` : `The boat comes up again. ${boat.holds - total} more to reach the line.`);
  }

  if (phase === 'intro' || (!tank && !boat)) return <PuzzleIntro game={screens} heading={heading} id={FLOAT_ID} title={title} note="" count={1} unit="tank" notes={notes} start="Start testing"
    cover={<NotebookCover icon={<GameIcon id={FLOAT_ID} />} title={title} titleId={`${FLOAT_ID}-title`} headingRef={heading} detail={`${TANKS_PER_GAME} tests a game · no timer`} />}>
    <p>Will it float or sink? Guess first, then test it in the water.</p><p>A wrong guess is fine. That is how scientists find out!</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={FLOAT_ID} title={title} unit="tank" count={1} prize={(isNew) => <SpecimenCard slug={FLOAT_ID} isNew={isNew} />}
    words={difficulty === 'hard' ? 'All the boats set sail!' : 'You tested like a scientist!'} line={`${TANKS_PER_GAME} ${difficulty === 'hard' ? 'boats' : 'tanks'} · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every one right the first time!' : `${slips} ${slips === 1 ? 'surprise or hint' : 'surprises and hints'}. Play again and see what you remember.`} />;

  const next = done && number < TANKS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(number + 1, difficulty)}>{boat ? 'Next boat' : 'Next tank'}<ArrowRight aria-hidden="true" /></button>;
  const top = <TopBar title={title}><Chip label={`${boat ? 'Boat' : 'Tank'} ${number} of ${TANKS_PER_GAME}`}>{number}/{TANKS_PER_GAME}</Chip></TopBar>;
  const ask = (text: string) => <><h2 id={`${FLOAT_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title">{text}</h2><Say guide={campPlace.guide} live><p>{say}</p></Say></>;

  if (boat) {
    const { drag, target, start } = crates, weight = loadOf(boat, on);
    const hint = () => {
      if (done || sunk) return;
      const rest = finishLoad(boat, on); setSlips(slips + 1);
      setSay(rest ? `Try the ${boat.crates[rest[0]]} next.` : `These crates cannot make ${boat.holds}. Take off the ${boat.crates[on[on.length - 1]]}.`);
    };
    const crate = (i: number) => <button key={i} type="button" className={`wg-crate${drag?.moved && drag.item === i ? ' lg-lifted' : ''}`} data-crate={i} aria-disabled={done || sunk} aria-label={`${boat.crates[i]} kilogram crate, ${on.includes(i) ? 'on the boat' : 'on the jetty'}`}
      onPointerDown={done || sunk ? undefined : start(i)} onClick={(e) => { if (e.detail === 0) load(i, !on.includes(i)); }}>{boat.crates[i]}<small>kg</small></button>;
    return <GameFrame world="notebook" phase="playing" labelledBy={`${FLOAT_ID}-ask`} attrs={{ 'data-boat': JSON.stringify(boat), 'data-on': JSON.stringify(on), 'data-busy': String(sunk), 'data-done': String(done) }}>
      {top}
      <div className="pb-play wg-play">
        {ask(`This boat holds ${boat.holds} kg`)}
        <div ref={target('boat')} className={drag?.moved && drag.over === 'boat' ? 'wg-harbour lg-over' : 'wg-harbour'} role="group" aria-label={`Boat, carrying ${weight} of ${boat.holds} kilograms`}>
          <p className="wg-load"><b>{weight}</b> of {boat.holds} kg</p>
          <div className={`wg-boat${sunk ? ' wg-sunk' : ''}${done ? ' wg-sail' : ''}`} style={{ ['--wg-dip' as string]: Math.min(1, weight / boat.holds) }}><div className="wg-deck">{on.map(crate)}</div><CargoBoat /></div>
          <div className="wg-sea" aria-hidden="true" />
        </div>
        <div ref={target('jetty')} className="wg-jetty" role="group" aria-label="Crates on the jetty">{boat.crates.map((_, i) => on.includes(i) ? null : crate(i))}</div>
        {next || (!done && <div className="lg-tools"><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button></div>)}
      </div>
      {drag?.moved && <span className="lg-ghost wg-crate" aria-hidden="true" style={{ left: drag.x, top: drag.y }}>{boat.crates[drag.item]}<small>kg</small></span>}
    </GameFrame>;
  }

  const { drag, target, start } = things;
  const truth = (id: FloatId): Guess => floatThings[id].floats ? 'float' : 'sink';
  const test = () => {
    if (done) return;
    if (!tank.every((id) => guesses[id])) { setSay('Guess for every thing first. Put it at the top or the bottom.'); return; }
    const wrong = tank.filter((id) => guesses[id] !== truth(id)), total = slips + wrong.length;
    setSlips(total); setDone(true); setChosen(null);
    setSay(wrong.length ? `Surprise! ${wrong.map((id) => floatThings[id].why).join(' ')}` : `You got them all! ${floatThings[tank[0]].why}`);
    if (number === TANKS_PER_GAME) game.finish(slipStars(total), 6500);
  };
  const thing = (id: FloatId) => { const wrong = done && guesses[id] !== truth(id); return <button key={id} type="button" className={`wg-thing${chosen === id ? ' wg-chosen' : ''}${done ? wrong ? ` wg-${truth(id)}s wg-surprise` : ` wg-${truth(id)}s` : ''}${drag?.moved && drag.item === id ? ' lg-lifted' : ''}`} data-thing={id} aria-pressed={done ? undefined : chosen === id}
    aria-label={done ? `${floatThings[id].name}, it ${truth(id)}s${wrong ? ', a surprise' : ''}` : undefined} onPointerDown={done ? undefined : start(id)} onClick={(e) => { if (done || e.detail === 0) choose(id); }}><FloatPicture id={id} /><TileName>{floatThings[id].name}</TileName></button>; };
  const band = (where: Guess) => <div ref={target(where)} className={`wg-band wg-band-${where}${drag?.moved && drag.over === where ? ' lg-over' : ''}`} role="group" aria-label={where === 'float' ? 'Floats, at the top of the water' : 'Sinks, at the bottom'}>
    {chosen && !done ? <button type="button" className="wg-here" onClick={() => guess(chosen, where)}>{where === 'float' ? 'It floats' : 'It sinks'}</button> : <b className="wg-band-name">{where === 'float' ? 'Floats' : 'Sinks'}</b>}
    <div>{tank.filter((id) => (done ? truth(id) : guesses[id]) === where).map(thing)}</div>
  </div>;
  const left = tank.filter((id) => !guesses[id]);
  return <GameFrame world="notebook" phase="playing" labelledBy={`${FLOAT_ID}-ask`} attrs={{ 'data-truth': JSON.stringify(Object.fromEntries(tank.map((id) => [id, truth(id)]))), 'data-done': String(done) }}>
    {top}
    <div className="pb-play wg-play">
      {ask(done ? 'What happened' : 'Float or sink?')}
      <div className="wg-tank">{band('float')}{band('sink')}</div>
      {done ? next : <>
        <div ref={target('shelf')} className="wg-shelf" role="group" aria-label="On the shelf">{left.length ? left.map(thing) : <em>All guessed!</em>}</div>
        <button type="button" className="gk-btn gk-go pb-start" onClick={test}><Droplets aria-hidden="true" />Test them</button>
      </>}
    </div>
    {drag?.moved && <span className="lg-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y }}><FloatPicture id={drag.item} /></span>}
  </GameFrame>;
}
