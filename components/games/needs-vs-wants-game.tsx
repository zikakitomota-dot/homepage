'use client';

// Needs vs Wants: spend a few game coins at the market. Get what today needs, then choose whether the
// coins left over become a treat or stay saved.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, House, RotateCcw, Scale, ShoppingBasket } from 'lucide-react';
import { Cat } from '@/components/games/kit/art';
import { Chip, GameFrame, Progress, Stars, TopBar } from '@/components/games/kit/kit';
import { TownLight, TownSign } from '@/components/games/town';
import { GameCoin, TownPicture } from '@/components/games/town-pictures';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { NEEDS_GAME_ID, NEEDS_ROUNDS, coinWord, coinsLeft, createMarketWeek, doneMessage, extras, missingNeeds, type MarketDay, type StallItem } from '@/lib/games/needs-vs-wants';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import type { PictureId } from '@/lib/games/town-things';

const baseEvent = { game: NEEDS_GAME_ID, subject: 'life-skills', level: '1' };
const townChip = <Link href="/games/life-skills" className="gk-chip"><House aria-hidden="true" />Town</Link>;

export function NeedsVsWantsGame() {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'results'>('intro');
  const [week, setWeek] = useState<MarketDay[]>([]);
  const [index, setIndex] = useState(0);
  const [basket, setBasket] = useState<PictureId[]>([]);
  const [slip, setSlip] = useState(false);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState('');
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [saved, setSaved] = useState(0);
  const [newLight, setNewLight] = useState(false);
  const running = useRef(false);
  const first = useRef(true);
  const heading = useRef<HTMLHeadingElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const { startLearningSession, completeLearningSession } = useLearningSession(NEEDS_GAME_ID, { trackAchievementEvents: false });
  const day = week[index];
  const left = day ? coinsLeft(day, basket) : 0;
  const score = answers.filter(Boolean).length;

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const target = done ? nextButton.current : heading.current;
    target?.focus({ preventScroll: true }); target?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [phase, index, done]);

  const begin = () => {
    if (running.current) return;
    running.current = true;
    setWeek(createMarketWeek()); setIndex(0); setBasket([]); setSlip(false); setDone(false); setMessage(''); setAnswers([]); setSaved(0); setPhase('playing');
    startLearningSession(); trackEvent('game_started', baseEvent);
  };
  const toggle = (item: StallItem) => {
    if (done) return;
    if (basket.includes(item.id)) { setBasket(basket.filter((id) => id !== item.id)); setMessage(`${item.name} is back on the stall. You have ${coinWord(left + item.price)}.`); return; }
    if (item.price > left) { setMessage(`${item.name} costs ${coinWord(item.price)}. You have ${coinWord(left)}. You can put something back.`); return; }
    setBasket([...basket, item.id]); setMessage(`${item.name} is in the basket. You have ${coinWord(left - item.price)} left.`);
  };
  const ready = () => {
    if (done || !basket.length) return;
    const missing = missingNeeds(day, basket);
    if (missing.length) { setSlip(true); setMessage(missing[0].note); return; }
    const odd = extras(day, basket).find((item) => item.note);
    setDone(true); setSaved(saved + left); setAnswers([...answers, !slip]);
    setMessage(`${doneMessage(day, basket)}${odd ? ` ${odd.note}` : ''}`);
  };
  const next = () => {
    if (!done) return;
    if (index + 1 < week.length) { setIndex(index + 1); setBasket([]); setSlip(false); setDone(false); setMessage(''); return; }
    running.current = false;
    completeLearningSession(score, week.length);
    setNewLight(recordSticker('life-skills', NEEDS_GAME_ID, starsForScore(score, week.length)).isNew);
    trackEvent('game_completed', baseEvent);
    setPhase('results');
  };

  if (phase === 'intro') return <GameFrame world="town" phase="intro" labelledBy="needs-title">
    <TopBar title="Needs vs Wants">{townChip}</TopBar>
    <div className="tw-intro">
      <TownSign icon={<Scale aria-hidden="true" />} title="Needs vs Wants" titleId="needs-title" headingRef={heading} detail={`The market · ${NEEDS_ROUNDS} days · no timer`} />
      <div className="gk-guide"><Cat /><div className="gk-say"><p>I am going to the market with a few coins. Get what today <b>needs</b> first. Then you choose: a treat, or save!</p></div></div>
      <button type="button" onClick={begin} className="gk-btn gk-go tw-start">Go to the market<ArrowRight aria-hidden="true" /></button>
    </div>
  </GameFrame>;

  if (phase === 'results') return <GameFrame world="town" phase="results" labelledBy="needs-results">
    <TopBar title="Needs vs Wants">{townChip}</TopBar>
    <div className="gk-center">
      <TownLight slug={NEEDS_GAME_ID} isNew={newLight} />
      <h2 id="needs-results" ref={heading} tabIndex={-1} className="tw-heading">Shopping done!</h2>
      <Stars count={starsForScore(score, week.length)} big />
      <p className="tw-score"><strong>{score}</strong> of {week.length} days right the first time.</p>
      <p className="tw-message">{saved ? `You saved ${coinWord(saved)}.` : 'You used all your coins.'}</p>
      <div className="tw-actions"><button type="button" onClick={begin} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Play again</button></div>
      <nav aria-label="Continue learning" className="tw-links"><Link href="/games/life-skills/daily-routine-builder" className="tw-link">Play Daily Routine Builder</Link><Link href="/games/life-skills" className="tw-link">Back to town</Link></nav>
    </div>
  </GameFrame>;

  return <GameFrame world="town" phase="playing" labelledBy="needs-question" attrs={{ 'data-day': day.id }}>
    <TopBar title="Needs vs Wants"><Chip label={`Day ${index + 1} of ${week.length}`}>{index + 1}/{week.length}</Chip></TopBar>
    <div className="tw-play">
      <Progress results={answers} current={index} total={week.length} />
      <h2 id="needs-question" ref={heading} tabIndex={-1} className="tw-heading">{day.title}</h2>
      <div className="gk-guide"><Cat /><div className="gk-say"><p>{day.story}</p></div></div>
      <div className="tw-purse" role="img" aria-label={`${coinWord(left)} left of ${day.coins}`}>{Array.from({ length: day.coins }, (_, i) => <GameCoin key={i} spent={i >= left} />)}</div>
      <div className="tw-stall">
        <div className="tw-awning" aria-hidden="true" />
        <div className="tw-goods">{day.items.map((item) => { const inside = basket.includes(item.id); return <button key={item.id} type="button" data-item={item.id} aria-pressed={inside} aria-label={`${item.name}, ${coinWord(item.price)}`} disabled={done} onClick={() => toggle(item)} className="tw-good">
          <TownPicture id={item.id} /><strong>{item.name}</strong>
          {done && (item.need || inside) ? <span className="tw-good-tag">{item.need ? 'Need today' : 'Want'}</span> : <span className="tw-cost">{item.price}<GameCoin /></span>}
          {inside && <span className="tw-in"><ShoppingBasket aria-hidden="true" /></span>}
        </button>; })}</div>
      </div>
      <p className="tw-status" role="status" aria-live="polite">{message || 'Tap things to put them in the basket.'}</p>
      {done ? <button type="button" ref={nextButton} onClick={next} className="gk-btn gk-go tw-start">{index + 1 < week.length ? 'Next day' : 'See my stars'}<ArrowRight aria-hidden="true" /></button>
        : <button type="button" onClick={ready} disabled={!basket.length} className="gk-btn gk-go tw-start">I am ready</button>}
    </div>
  </GameFrame>;
}
