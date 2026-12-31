'use client';

// Money Match Level 2: the child keeps the toy shop. Drag or tap coins and notes onto the counter to add two
// prices together, or to give a customer the right change.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, HandCoins, Lightbulb } from 'lucide-react';
import { GameIcon } from '@/components/games/game-icon';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { Kid } from '@/components/games/kit/art';
import { townPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { MoneyPiece } from '@/components/games/money-match-game';
import { TownLight, TownSign } from '@/components/games/town';
import { TownPicture } from '@/components/games/town-pictures';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import {
  formatAccessibleMoney, formatMoney, getEducationalDenominations, getMoneyCurrency, getMoneyDenomination, moneyCurrencyCodes, readMoneyCurrencyPreference, saveMoneyCurrencyPreference, sumMoney,
  type MoneyCurrencyCode, type MoneyDenomination,
} from '@/lib/games/money-match';
import { COUNTER_LIMIT, CUSTOMERS_PER_GAME, MONEY_TWO_ID, MONEY_TWO_STARS_KEY, countUp, createCustomers, type Customer } from '@/lib/games/money-level-two';
import './level-games.css';

const title = 'Money Match Level 2';
const notes: Record<LogicDifficulty, string> = { easy: 'Add two prices', medium: 'Give change', hard: 'Add, then change' };

export function MoneyMatchLevelTwoGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(MONEY_TWO_ID, MONEY_TWO_STARS_KEY, 1, heading, townPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [currency, setCurrency] = useState<MoneyCurrencyCode>('MYR');
  const [customers, setCustomers] = useState<readonly Customer[]>([]);
  const [number, setNumber] = useState(1);
  const [counter, setCounter] = useState<readonly string[]>([]);
  const [helped, setHelped] = useState(false);
  const [done, setDone] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  useEffect(() => { setCurrency(readMoneyCurrencyPreference()); }, []);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const money = (amount: number) => formatMoney(amount, currency);
  const customer = customers[number - 1];
  const down = sumMoney(counter, currency);

  const add = ({ id, accessibleLabel, value }: MoneyDenomination) => {
    if (done || !customer) return;
    if (counter.length >= COUNTER_LIMIT) { setSay('The counter is full. Tap some money to put it back, then use bigger coins or notes.'); return; }
    setCounter([...counter, id]);
    const now = down + value;
    setSay(customer.paid !== null && difficulty === 'medium' ? now <= customer.target ? `${money(customer.total)} and ${money(now)} makes ${money(customer.total + now)}.` : `That goes past ${money(customer.paid)}. Take some back.` : `${accessibleLabel}. That makes ${money(now)}.`);
  };
  const { drag, target, start } = useDragDrop<MoneyDenomination>((piece, landed, tapped) => { if (tapped || landed === 'counter') add(piece); });

  /** The last game's coins belong to the old currency, so they go away with it. */
  const changeCurrency = (code: MoneyCurrencyCode) => { setCustomers([]); setCounter([]); setCurrency(code); saveMoneyCurrencyPreference(code); };
  const enter = (list: readonly Customer[], n: number) => {
    const next = list[n - 1];
    setCustomers(list); setNumber(n); setCounter([]); setHelped(false); setDone(false);
    setSay(next.paid === null ? 'Add the two prices. Then put that much money on the counter.' : next.things.length === 1 ? `Count up from ${money(next.total)} to ${money(next.paid)}. Put the change on the counter.` : 'First add the two prices. Then work out the change.');
  };
  const begin: typeof game.begin = (at) => { enter(createCustomers(at.difficulty), 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !customer) return <PuzzleIntro game={screens} heading={heading} id={MONEY_TWO_ID} title={title} note="" count={1} unit="customer" notes={notes} start="Open the shop"
    cover={<><TownSign icon={<GameIcon id={MONEY_TWO_ID} />} title={title} titleId={`${MONEY_TWO_ID}-title`} headingRef={heading} detail={`${CUSTOMERS_PER_GAME} customers a game · no timer`} />
      <fieldset className="pb-levels"><legend>Choose your money</legend><div>{moneyCurrencyCodes.map((code) => <button key={code} type="button" className="pb-level" aria-pressed={currency === code} onClick={() => changeCurrency(code)}><span>{getMoneyCurrency(code).symbol}</span><small>{getMoneyCurrency(code).displayName}</small></button>)}</div></fieldset></>}>
    <p>The toy shop is yours today!</p><p>Add up the prices and give the right change.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={MONEY_TWO_ID} title={title} unit="customer" count={1} prize={(isNew) => <TownLight slug={MONEY_TWO_ID} isNew={isNew} />}
    words="Great shopkeeping!" line={`${CUSTOMERS_PER_GAME} customers · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every amount right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  const { things, total, paid } = customer;
  const adding = things.map(({ price }) => money(price)).join(' + ');
  const check = () => {
    if (done) return;
    if (!counter.length) { setSay('Put some money on the counter first.'); return; }
    if (down === customer.target) {
      setDone(true);
      setSay(paid === null ? `Yes! ${adding} = ${money(total)}.` : `${things.length > 1 ? `Yes! ${adding} = ${money(total)}. ` : 'Yes! '}${money(total)} and ${money(down)} makes ${money(paid)}.`);
      if (number === CUSTOMERS_PER_GAME) game.finish(slipStars(slips), 3200);
      return;
    }
    setSlips(slips + 1);
    if (paid === null) setSay(`${money(down)} is too ${down > total ? 'much' : 'little'}. Add the ${total < 500 ? 'big money' : 'whole amounts'} first, then the ${getMoneyCurrency(currency).minorUnit.plural}.`);
    else setSay(`${money(total)} and ${money(down)} makes ${money(total + down)}, not ${money(paid)}. ${down > customer.target ? 'Take some back.' : 'Add some more.'}`);
    setHelped(true);
  };
  const hint = () => {
    if (done) return;
    setSlips(slips + 1); setHelped(true);
    if (paid === null) { setSay(`${adding} makes ${money(total)}. Build it on the counter.`); return; }
    const stops = countUp(total, paid);
    setSay(`${things.length > 1 ? `They cost ${money(total)}. ` : ''}${stops.slice(1).map((stop, i) => `From ${money(stops[i])} to ${money(stop)} is ${money(stop - stops[i])}`).join('. ')}.`);
  };
  const back = (at: number) => {
    if (done) return;
    const rest = counter.filter((_, i) => i !== at);
    setCounter(rest); setSay(`${getMoneyDenomination(currency, counter[at])!.accessibleLabel} put back. ${money(sumMoney(rest, currency))} on the counter.`);
  };
  // Medium always shows where the counting has got to; elsewhere it appears after a try or a hint.
  const line = paid !== null && (difficulty === 'medium' || helped || done) ? { from: total, now: total + down, to: paid } : null;
  const part = (n: number) => `${Math.min(100, Math.max(0, (n - line!.from) / (line!.to - line!.from) * 100))}%`;

  return <GameFrame world="town" phase="playing" labelledBy={`${MONEY_TWO_ID}-ask`} attrs={{ 'data-target': String(customer.target), 'data-done': String(done) }}>
    <TopBar title={title}><Chip label={`Customer ${number} of ${CUSTOMERS_PER_GAME}`}>{number}/{CUSTOMERS_PER_GAME}</Chip></TopBar>
    <div className="pb-play">
      <h2 id={`${MONEY_TWO_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title">{paid === null ? 'How much for both?' : 'How much change?'}</h2>
      <Say guide={townPlace.guide} live><p>{say}</p></Say>
      <div className="lg-shop">
        <ul className="lg-things">{things.map((thing) => <li key={thing.name}><TownPicture id={thing.picture} /><span>{thing.name}</span><b>{money(thing.price)}</b></li>)}</ul>
        {paid !== null && <div className="lg-payer"><span className="lg-payer-kid"><Kid n={number + 1} /></span><p>pays with <b>{money(paid)}</b></p></div>}
      </div>
      {line && <div className="lg-climb" role="img" aria-label={`From ${formatAccessibleMoney(line.from, currency)}, now at ${formatAccessibleMoney(line.now, currency)}, going to ${formatAccessibleMoney(line.to, currency)}`}>
        <span>{money(line.from)}</span><span className="lg-climb-bar"><i style={{ width: part(line.now) }} />{countUp(line.from, line.to).slice(1, -1).map((stop) => <u key={stop} style={{ left: part(stop) }} />)}</span><span>{money(line.to)}</span>
        <p>{line.now > line.to ? 'Too far: ' : 'Now at '}<b>{money(line.now)}</b></p>
      </div>}
      <div ref={target('counter')} className={drag?.moved && drag.over === 'counter' ? 'lg-counter lg-over' : 'lg-counter'} role="group" aria-label={`Counter: ${formatAccessibleMoney(down, currency)}`}>
        <p className="lg-count">{paid === null ? 'On the counter' : 'Change'} <b>{money(down)}</b></p>
        <span className="lg-pay">{counter.length ? counter.map((id, i) => <button key={`${id}-${i}`} type="button" className="lg-paid" aria-disabled={done} aria-label={`Put back ${getMoneyDenomination(currency, id)!.accessibleLabel}`} onClick={() => back(i)}><MoneyPiece denomination={getMoneyDenomination(currency, id)!} currency={currency} decorative /></button>) : <em>Drag or tap money to put it here</em>}</span>
      </div>
      {done ? number < CUSTOMERS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(customers, number + 1)}>Next customer<ArrowRight aria-hidden="true" /></button> : <>
        <div className="lg-till" role="group" aria-label="Till">{getEducationalDenominations(currency).filter(({ value }) => value % 5 === 0 && value <= 500).map((piece) => <button key={piece.id} type="button" className="lg-money" data-value={piece.value} aria-label={`Add ${piece.accessibleLabel}`} onPointerDown={start(piece)} onClick={(e) => { if (e.detail === 0) add(piece); /* keyboard and screen readers; pointers are handled by the drag */ }}><MoneyPiece denomination={piece} currency={currency} decorative /></button>)}</div>
        <div className="lg-tools"><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button><button type="button" className="gk-btn gk-go" onClick={check}><HandCoins aria-hidden="true" />{paid === null ? 'Pay' : 'Give it'}</button></div>
      </>}
    </div>
    {drag?.moved && <span className="lg-ghost lg-money-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y }}><MoneyPiece denomination={drag.item} currency={currency} decorative /></span>}
  </GameFrame>;
}
