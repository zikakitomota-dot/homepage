'use client';

// Pizza Party: tap the pizza to cut it into fair shares, or tap slices onto a plate to fill an order.
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, Lightbulb, Utensils } from 'lucide-react';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { Kid } from '@/components/games/kit/art';
import { workshopPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { WorkshopBuilt, WorkshopSign } from '@/components/games/workshop';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { PIZZAS_PER_GAME, PIZZA_PARTY_ID, PIZZA_PARTY_STARS_KEY, createPizzas, fractionWords, pizzaCuts, shareOut, simplest, slicesFor, type PizzaRound } from '@/lib/games/pizza-party';
import './level-games.css';

const title = 'Pizza Party';
const notes: Record<LogicDifficulty, string> = { easy: 'Fair shares', medium: 'One order', hard: 'Two orders' };
const names = ['Mia', 'Ben'];
const many = (n: number) => `${n} ${n === 1 ? 'slice' : 'slices'}`;
const point = (turn: number, r: number) => `${(Math.sin(turn * 2 * Math.PI) * r).toFixed(1)} ${(-Math.cos(turn * 2 * Math.PI) * r).toFixed(1)}`;
/** One slice of a round pizza; a pizza in one piece is a whole circle. */
const wedge = (i: number, of: number, r: number) => of === 1 ? `M0 ${-r}A${r} ${r} 0 1 1 0 ${r}A${r} ${r} 0 1 1 0 ${-r}Z` : `M0 0L${point(i / of, r)}A${r} ${r} 0 0 1 ${point((i + 1) / of, r)}Z`;

function Slice({ i, of }: { i: number; of: number }) {
  // Toppings sit inside each slice, so they stay whole when the cut changes.
  const spots = of === 1 ? [[0.1, 58], [0.3, 58], [0.5, 58], [0.7, 58], [0.9, 58], [0, 0]] : of <= 3 ? [[0.3, 62], [0.7, 62], [0.5, 34]] : of === 4 ? [[0.3, 66], [0.72, 62], [0.5, 34]] : [[0.5, 66]];
  return <><path d={wedge(i, of, 96)} fill="#c98438" /><path d={wedge(i, of, 84)} fill="#ffd36b" />
    {spots.map(([along, r]) => <circle key={along} cx={point((i + along) / of, r).split(' ')[0]} cy={point((i + along) / of, r).split(' ')[1]} r="11" fill="#c43a26" />)}
    <path d={wedge(i, of, 96)} fill="none" stroke="#7d3d12" strokeWidth="4" strokeLinejoin="round" /></>;
}

function Plate({ slices, of }: { slices: number; of: number }) {
  return <svg viewBox="-110 -110 220 220" aria-hidden="true"><circle r="108" fill="#fff" stroke="#8aa0b0" strokeWidth="5" /><circle r="99" fill="none" stroke="#d5e0e7" strokeWidth="4" />{Array.from({ length: slices }, (_, i) => <Slice key={i} i={i} of={of} />)}</svg>;
}

export function PizzaPartyGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(PIZZA_PARTY_ID, PIZZA_PARTY_STARS_KEY, 1, heading, workshopPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [rounds, setRounds] = useState<readonly PizzaRound[]>([]);
  const [number, setNumber] = useState(1);
  const [cut, setCut] = useState(0);
  // Which plate each slice is on; -1 is still on the board.
  const [on, setOn] = useState<readonly number[]>([]);
  const [plate, setPlate] = useState(0);
  const [done, setDone] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const enter = (list: readonly PizzaRound[], n: number) => {
    const next = list[n - 1];
    setRounds(list); setNumber(n); setCut(0); setPlate(0); setDone(false);
    setOn(next.kind === 'order' ? Array(next.slices).fill(-1) : []);
    setSay(next.kind === 'share' ? 'Tap the pizza to cut it.' : next.orders.length > 1 ? 'Tap a plate, then tap slices for it.' : 'Tap slices to put them on the plate.');
  };
  const begin: typeof game.begin = (at) => { enter(createPizzas(at.difficulty), 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };
  const round = rounds[number - 1];

  if (phase === 'intro' || !round) return <PuzzleIntro game={screens} heading={heading} id={PIZZA_PARTY_ID} title={title} note="" count={1} unit="pizza" notes={notes} start="Start the party"
    cover={<WorkshopSign slug={PIZZA_PARTY_ID} title={title} titleId={`${PIZZA_PARTY_ID}-title`} headingRef={heading} detail={`${PIZZAS_PER_GAME} pizzas a game · no timer`} />}>
    <p>Cut the pizza so every friend gets the same.</p>
    <p>Then fill orders like “one half” and “three quarters”.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={PIZZA_PARTY_ID} title={title} unit="pizza" count={1} prize={(isNew) => <WorkshopBuilt slug={PIZZA_PARTY_ID} isNew={isNew} />}
    words="Everyone is full!" line={`${PIZZAS_PER_GAME} pizzas · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every pizza right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  const win = (words: string) => { setSay(words); setDone(true); if (number === PIZZAS_PER_GAME) game.finish(slipStars(slips), 3200); };
  const slip = (words: string) => { setSay(words); setSlips(slips + 1); };
  const slices = round.kind === 'share' ? pizzaCuts[cut] : round.slices;
  const got = (who: number) => on.filter((place) => place === who).length;

  const cutMore = () => {
    if (done) return;
    const next = (cut + 1) % pizzaCuts.length;
    setCut(next); setSay(pizzaCuts[next] === 1 ? 'A whole pizza again.' : `${pizzaCuts[next]} equal slices.`);
  };
  const serve = () => {
    if (round.kind === 'share') {
      const { friends } = round, { each, left } = shareOut(slices, friends);
      if (!each) { slip(`${slices === 1 ? 'One big pizza' : `Only ${many(slices)}`} for ${friends} friends. Cut it some more.`); return; }
      if (left) { slip(`Everyone gets ${many(each)}, but ${left} ${left === 1 ? 'is' : 'are'} left over. Try another cut.`); return; }
      const small = simplest([each, slices]);
      win(small[0] === each ? `${many(each)} each. That is ${fractionWords(small)} of the pizza!` : `${many(each)} each. ${each} out of ${slices} is the same as ${fractionWords(small)}!`);
      return;
    }
    const wrong = round.orders.findIndex((order, who) => got(who) !== slicesFor(order, slices));
    if (wrong >= 0) {
      setPlate(wrong);
      slip(got(wrong) ? `${names[wrong]} has ${got(wrong)} of the ${slices} slices. That is ${got(wrong) > slicesFor(round.orders[wrong], slices) ? 'more' : 'less'} than ${fractionWords(round.orders[wrong])}.` : `${names[wrong]}’s plate is empty.`);
      return;
    }
    win(round.orders.length === 1 ? `Yes! ${many(got(0))} out of ${slices} is ${fractionWords(round.orders[0])}.` : `Yes! ${round.orders.map((order, who) => `${names[who]} has ${fractionWords(order)}`).join(' and ')}.`);
  };
  const hint = () => {
    if (round.kind === 'share') { slip(`Can you share ${pizzaCuts.find((n) => n >= round.friends && n % round.friends === 0)} slices between ${round.friends} friends?`); return; }
    const who = Math.max(0, round.orders.findIndex((order, i) => got(i) !== slicesFor(order, slices)));
    const [top, bottom] = round.orders[who];
    setPlate(who); slip(`For ${names[who]}, share ${slices} slices into ${bottom} equal groups of ${slices / bottom}. Take ${top === 1 ? 'one group' : `${top} groups`}.`);
  };
  const tapSlice = (i: number) => {
    if (done) return;
    const next = on.map((place, k) => (k === i ? (place < 0 ? plate : -1) : place));
    setOn(next); setSay(`${next.filter((place) => place === plate).length} of ${slices} slices on ${names[plate]}’s plate.`);
  };
  const sliceKey = (i: number) => (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapSlice(i); } };

  return <GameFrame world="workshop" phase="playing" labelledBy="pizza-party-ask" attrs={{ 'data-pizza': JSON.stringify(round) }}>
    <TopBar title={title}><Chip label={`Pizza ${number} of ${PIZZAS_PER_GAME}`}>{number}/{PIZZAS_PER_GAME}</Chip></TopBar>
    <div className="pb-play">
      <h2 id="pizza-party-ask" ref={heading} tabIndex={-1} className="pb-board-title">{round.kind === 'share' ? `Share the pizza between ${round.friends} friends` : round.orders.map((order, who) => `${names[who]} wants ${fractionWords(order)}`).join('. ')}</h2>
      <Say guide={workshopPlace.guide} live><p>{say}</p></Say>
      {round.kind === 'share' ? !done && <button type="button" className="lg-pizza" onClick={cutMore} aria-label={slices === 1 ? 'Whole pizza. Cut it' : `Pizza in ${slices} slices. Cut it another way`}>
        <svg viewBox="-100 -100 200 200" aria-hidden="true">{Array.from({ length: slices }, (_, i) => <Slice key={`${slices}-${i}`} i={i} of={slices} />)}</svg>
      </button> : <div className="lg-pizza"><svg viewBox="-100 -100 200 200" role="group" aria-label={`Pizza cut into ${slices} slices`}>
        <circle r="96" fill="#c9b28f" /><circle r="90" fill="#e5d3b3" />
        {on.map((place, i) => <g key={i} role="button" tabIndex={done ? -1 : 0} className="lg-slice" aria-disabled={done} aria-label={`Slice ${i + 1}${place < 0 ? '' : `, on ${names[place]}’s plate`}`} aria-pressed={place >= 0} onClick={() => tapSlice(i)} onKeyDown={sliceKey(i)}>
          {place < 0 ? <Slice i={i} of={slices} /> : <path d={wedge(i, slices, 90)} fill="#e5d3b3" stroke="#b79a6d" strokeWidth="3" strokeDasharray="7 6" />}
        </g>)}
      </svg></div>}
      <div className="lg-plates" data-plates={round.kind === 'share' ? round.friends : round.orders.length} role="group" aria-label="Plates">
        {round.kind === 'share' ? Array.from({ length: round.friends }, (_, i) => <div key={i} className="lg-plate"><span className="lg-kid"><Kid n={i} /></span><Plate slices={done ? slices / round.friends : 0} of={slices} /></div>)
          : round.orders.map((order, who) => {
            const inside = <><span className="lg-kid"><Kid n={who} /></span><Plate slices={got(who)} of={slices} /><span className="lg-order"><b>{order[0]}/{order[1]}</b> {fractionWords(order)}</span></>;
            return round.orders.length === 1 ? <div key={who} className="lg-plate">{inside}</div>
              : <button key={who} type="button" className="lg-plate" aria-pressed={plate === who} aria-disabled={done} aria-label={`${names[who]}’s plate, ${got(who)} of ${slices} slices. ${names[who]} wants ${fractionWords(order)}`} onClick={() => { if (!done) { setPlate(who); setSay(`Now tap slices for ${names[who]}.`); } }}>{inside}</button>;
          })}
      </div>
      {done ? number < PIZZAS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(rounds, number + 1)}>Next pizza<ArrowRight aria-hidden="true" /></button>
        : <div className="lg-tools">
          <button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button>
          <button type="button" className="gk-btn gk-go" onClick={serve}><Utensils aria-hidden="true" />Serve</button>
        </div>}
    </div>
  </GameFrame>;
}
