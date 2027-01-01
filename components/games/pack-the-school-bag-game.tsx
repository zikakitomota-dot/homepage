'use client';

// Pack the School Bag: drag or tap what today needs into the bag, take out what it does not, then zip it up.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Bug, CloudRain, Flag, Library, Lightbulb, Moon, Mountain, PencilLine, Sun, ToyBrick, Utensils, Waves, type LucideIcon } from 'lucide-react';
import { GameIcon } from '@/components/games/game-icon';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { townPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { TileName } from '@/components/games/tile-name';
import { TownLight, TownSign } from '@/components/games/town';
import { TownPicture } from '@/components/games/town-pictures';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { BAG_ID, BAG_STARS_KEY, MORNINGS_PER_GAME, checkBag, createMornings, thingNames, type Morning } from '@/lib/games/pack-the-school-bag';
import type { PictureId } from '@/lib/games/town-things';
import './level-games.css';
import './world-games.css';

const title = 'Pack the School Bag';
const notes: Record<LogicDifficulty, string> = { easy: 'Use a list', medium: 'Work it out', hard: 'Swap old things' };
const planIcons: Record<string, LucideIcon> = { rain: CloudRain, sun: Sun, swim: Waves, library: Library, lunch: Utensils, write: PencilLine, race: Flag, bugs: Bug, shadows: Moon, toy: ToyBrick, walk: Mountain };
const nameOf = (id: PictureId) => thingNames[id] ?? id;
const plural = (id: PictureId) => id === 'pyjamas' || id === 'shoes' || id === 'blocks';

export function PackTheSchoolBagGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(BAG_ID, BAG_STARS_KEY, 1, heading, townPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [mornings, setMornings] = useState<readonly Morning[]>([]);
  const [number, setNumber] = useState(1);
  const [bag, setBag] = useState<readonly PictureId[]>([]);
  const [glow, setGlow] = useState<PictureId | null>(null);
  const [zipped, setZipped] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);
  const morning = mornings[number - 1];

  const move = (id: PictureId, into: boolean) => {
    if (zipped || bag.includes(id) === into) return;
    setBag(into ? [...bag, id] : bag.filter((other) => other !== id)); setGlow(null);
    setSay(into ? `${nameOf(id)}: in the bag.` : `${nameOf(id)}: back in the room.`);
  };
  const { drag, target, start } = useDragDrop<PictureId>((id, landed, tapped) => { if (tapped) move(id, !bag.includes(id)); else if (landed) move(id, landed === 'bag'); });

  const enter = (list: readonly Morning[], n: number) => {
    setMornings(list); setNumber(n); setBag(list[n - 1].bag); setGlow(null); setZipped(false);
    setSay(difficultyAt(list[n - 1]) === 'easy' ? 'Look at the list. Put those things in the bag.' : list[n - 1].bag.length ? 'This bag is from yesterday! Take out what you do not need today.' : 'Read today’s plan. What will you need?');
  };
  const difficultyAt = (at: Morning): LogicDifficulty => at.plans.length === 0 ? 'easy' : at.bag.length ? 'hard' : 'medium';
  const begin: typeof game.begin = (at) => { enter(createMornings(at.difficulty), 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !morning) return <PuzzleIntro game={screens} heading={heading} id={BAG_ID} title={title} note="" count={1} unit="morning" notes={notes} start="Start packing"
    cover={<TownSign icon={<GameIcon id={BAG_ID} />} title={title} titleId={`${BAG_ID}-title`} headingRef={heading} detail={`${MORNINGS_PER_GAME} mornings a game · no timer`} />}>
    <p>Time for school! Pack what you need today.</p><p>Leave the rest at home.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={BAG_ID} title={title} unit="morning" count={1} prize={(isNew) => <TownLight slug={BAG_ID} isNew={isNew} />}
    words="Ready for school!" line={`${MORNINGS_PER_GAME} mornings · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every bag was right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  /** Says what is wrong. A hint also points at the thing itself. */
  const tell = (hint: boolean) => {
    const found = checkBag(morning, bag);
    if (found.ok) return false;
    setSlips(slips + 1);
    if (found.extra) { setSay(`Do you need the ${nameOf(found.extra)} today? ${plural(found.extra) ? 'They' : 'It'} can stay at home.`); setGlow(found.extra); return true; }
    const missing = found.missing!;
    setSay(hint ? `${found.plan ? `${found.plan.text}: take` : 'You need'} the ${nameOf(missing)}.` : found.plan ? `Look at “${found.plan.text}”. What else do you need for that?` : 'Something on the list is not in the bag yet.');
    setGlow(hint ? missing : null);
    return true;
  };
  const zip = () => {
    if (zipped) return;
    if (!bag.length) { setSay('The bag is empty. Put something in first.'); return; }
    if (tell(false)) return;
    setZipped(true); setSay('Zip! You have everything you need, and nothing extra.');
    if (number === MORNINGS_PER_GAME) game.finish(slipStars(slips), 2600);
  };
  const hint = () => { if (!zipped && !tell(true)) setSay('The bag looks just right. Zip it up!'); };

  const thing = (id: PictureId, inside: boolean) => <button key={id} type="button" className={`wg-thing${glow === id ? ' wg-look' : ''}${drag?.moved && drag.item === id ? ' lg-lifted' : ''}`} data-thing={id} aria-disabled={zipped} aria-label={inside ? `Take out the ${nameOf(id)}` : `Pack the ${nameOf(id)}`}
    onPointerDown={zipped ? undefined : start(id)} onClick={(e) => { if (e.detail === 0) move(id, !inside); }}><TownPicture id={id} /><TileName>{nameOf(id)}</TileName></button>;
  const over = drag?.moved ? drag.over : null;

  return <GameFrame world="town" phase="playing" labelledBy={`${BAG_ID}-ask`} attrs={{ 'data-needs': JSON.stringify(morning.needs), 'data-done': String(zipped) }}>
    <TopBar title={title}><Chip label={`Morning ${number} of ${MORNINGS_PER_GAME}`}>{number}/{MORNINGS_PER_GAME}</Chip></TopBar>
    <div className="pb-play wg-play wg-packing">
      <h2 id={`${BAG_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title">{morning.plans.length ? 'What does today need?' : 'Pack the things on the list'}</h2>
      <Say guide={townPlace.guide} live><p className="wg-first">{say}</p></Say>
      {morning.plans.length
        ? <ul className="wg-plans" aria-label="Today’s plan">{morning.plans.map(({ id, text }) => { const Icon = planIcons[id]; return <li key={id}><Icon aria-hidden="true" />{text}</li>; })}</ul>
        : <ul className="wg-plans wg-list" aria-label="Packing list">{morning.needs.map((id) => <li key={id} className={bag.includes(id) ? 'wg-ticked' : undefined}><TownPicture id={id} /><span>{nameOf(id)}{bag.includes(id) ? ' ✓' : ''}</span></li>)}</ul>}
      <div ref={target('room')} className={over === 'room' ? 'wg-room lg-over' : 'wg-room'} role="group" aria-label="In the room">{morning.things.filter((id) => !bag.includes(id)).map((id) => thing(id, false))}</div>
      <div ref={target('bag')} className={`wg-bag${over === 'bag' ? ' lg-over' : ''}${zipped ? ' wg-zipped' : ''}`} role="group" aria-label={`School bag, ${bag.length} ${bag.length === 1 ? 'thing' : 'things'}`}>
        <span className="wg-strap" aria-hidden="true" />
        <div className="wg-inside">{bag.length ? bag.map((id) => thing(id, true)) : <em>Drag or tap things to pack them</em>}</div>
        <span className="wg-zip" aria-hidden="true"><i /></span>
      </div>
      {zipped ? number < MORNINGS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(mornings, number + 1)}>Next morning<ArrowRight aria-hidden="true" /></button>
        : <div className="lg-tools"><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button><button type="button" className="gk-btn gk-go" onClick={zip}>Zip it up</button></div>}
    </div>
    {drag?.moved && <span className="lg-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y }}><TownPicture id={drag.item} /></span>}
  </GameFrame>;
}
