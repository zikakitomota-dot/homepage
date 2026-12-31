'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Apple, ArrowRight, Bookmark, Check, Coins, Cookie, CupSoda, House, NotebookPen, Pencil, Puzzle, RotateCcw, Scissors, ShoppingBag, Sprout, Ticket, X, type LucideIcon } from 'lucide-react';
import { Cat } from '@/components/games/kit/art';
import { Chip, GameFrame, Progress, Stars, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { TownLight, TownSign } from '@/components/games/town';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { createSessionId } from '@/lib/games/learning-journey';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import {
  describeMoneyGroup,
  formatAccessibleMoney,
  formatMoney,
  generateMoneySession,
  getEducationalDenominations,
  getMoneyCurrency,
  getMoneyDenomination,
  MONEY_CURRENCY_STORAGE_KEY,
  MONEY_GAME_ID,
  moneyCurrencyCodes,
  moneyMechanicLabels,
  moneyMechanics,
  readMoneyCurrencyPreference,
  saveMoneyCurrencyPreference,
  sumMoney,
  type MoneyChallenge,
  type MoneyCurrencyCode,
  type MoneyDenomination,
  type MoneyMode,
  type MoneyVisual,
} from '@/lib/games/money-match';

const baseEvent = { game: MONEY_GAME_ID, subject: 'life-skills', level: '1' };
const townChip = <Link href="/games/life-skills" className="gk-chip"><House aria-hidden="true" />Town</Link>;
/** A drawn icon for each shop item, so the price card shows what is being bought. */
const itemIcons: Record<string, LucideIcon> = { notebook: NotebookPen, 'pencil set': Pencil, 'fruit cup': Apple, 'bus ticket': Ticket, 'craft paper': Scissors, 'water bottle': CupSoda, bookmark: Bookmark, 'snack box': Cookie, 'plant pot': Sprout, 'puzzle book': Puzzle };

function ItemCard({ item, price, currency }: { item: string; price: number; currency: MoneyCurrencyCode }) {
  const Icon = itemIcons[item] ?? ShoppingBag;
  return <div className="tw-panel tw-item"><span className="tw-item-icon"><Icon aria-hidden="true" /></span><div><strong>{item}</strong><span className="tw-price">{formatMoney(price, currency)}</span></div></div>;
}

export function MoneyMatchGame() {
  const [phase, setPhase] = useState<'settings' | 'playing' | 'results'>('settings');
  const [currency, setCurrency] = useState<MoneyCurrencyCode>('MYR');
  const [mode, setMode] = useState<MoneyMode>('intro');
  const [challenges, setChallenges] = useState<MoneyChallenge[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [payment, setPayment] = useState<string[]>([]);
  const [submittedPayment, setSubmittedPayment] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const [newLight, setNewLight] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState('Malaysian Ringgit is selected by default.');
  const running = useRef(false);
  const completed = useRef(false);
  const settingsHeading = useRef<HTMLHeadingElement>(null);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const resultsHeading = useRef<HTMLHeadingElement>(null);
  const { startLearningSession, completeLearningSession } = useLearningSession(MONEY_GAME_ID, { trackAchievementEvents: false });
  const challenge = challenges[index];
  const answered = selectedChoice !== null || submittedPayment !== null;
  const score = answers.filter(Boolean).length;
  const paymentTotal = challenge ? sumMoney(payment, challenge.currency) : 0;
  const correct = challenge ? challenge.interaction === 'payment'
    ? submittedPayment === challenge.answerAmount
    : selectedChoice === challenge.correctChoiceId : false;

  useEffect(() => {
    const saved = readMoneyCurrencyPreference(); setCurrency(saved);
    const onStorage = (event: StorageEvent) => {
      if (event.key === MONEY_CURRENCY_STORAGE_KEY && phase === 'settings' && moneyCurrencyCodes.includes(event.newValue as MoneyCurrencyCode)) {
        const next = event.newValue as MoneyCurrencyCode; setCurrency(next); setSettingsMessage(`${getMoneyCurrency(next).displayName} was selected in another tab.`);
      }
    };
    window.addEventListener('storage', onStorage); return () => window.removeEventListener('storage', onStorage);
  }, [phase]);

  useEffect(() => {
    const target = phase === 'settings' ? settingsHeading.current : phase === 'results' ? resultsHeading.current : answered ? nextButton.current : questionHeading.current;
    target?.focus({ preventScroll: true }); target?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [phase, index, answered]);

  const selectCurrency = (next: MoneyCurrencyCode) => {
    if (phase !== 'settings') return;
    setCurrency(next); saveMoneyCurrencyPreference(next); setSettingsMessage(`${getMoneyCurrency(next).displayName} selected and saved on this browser.`);
  };

  const start = () => {
    if (running.current) return;
    const session = generateMoneySession(createSessionId(), currency, mode);
    running.current = true; completed.current = false;
    setChallenges(session); setIndex(0); setAnswers([]); setSelectedChoice(null); setPayment([]); setSubmittedPayment(null); setAnnouncement(''); setPhase('playing');
    startLearningSession({ currency, mode });
    trackEvent('game_started', { ...baseEvent, mode });
  };

  const choose = (id: string) => {
    if (answered || challenge.interaction !== 'choice' || !challenge.choices.some(choice => choice.id === id)) return;
    setSelectedChoice(id); setAnswers(current => [...current, id === challenge.correctChoiceId]);
  };

  const addMoney = (denomination: MoneyDenomination) => {
    if (answered) return;
    setPayment(current => [...current, denomination.id]);
    setAnnouncement(`${denomination.accessibleLabel} added. New total ${formatAccessibleMoney(paymentTotal + denomination.value, challenge.currency)}.`);
  };

  const removeMoney = (denomination: MoneyDenomination) => {
    if (answered) return;
    const last = payment.lastIndexOf(denomination.id); if (last < 0) return;
    const next = payment.filter((_, indexValue) => indexValue !== last); setPayment(next);
    setAnnouncement(`${denomination.accessibleLabel} removed. New total ${formatAccessibleMoney(sumMoney(next, challenge.currency), challenge.currency)}.`);
  };

  const resetPayment = () => {
    if (answered || !payment.length) return;
    setPayment([]); setAnnouncement('Selected money cleared. Current total is zero.');
  };

  const submitPayment = () => {
    if (answered || challenge.interaction !== 'payment' || !payment.length) return;
    setSubmittedPayment(paymentTotal); setAnswers(current => [...current, paymentTotal === challenge.answerAmount]);
  };

  const next = () => {
    if (!answered || completed.current) return;
    if (index === 9) {
      completed.current = true; running.current = false;
      completeLearningSession(score, 10); setPhase('results');
      setNewLight(recordSticker('life-skills', 'money-match', starsForScore(score, 10)).isNew);
      trackEvent('game_completed', { ...baseEvent, mode });
      return;
    }
    setSelectedChoice(null); setPayment([]); setSubmittedPayment(null); setAnnouncement(''); setIndex(current => current + 1);
  };

  const returnToSettings = () => {
    if (running.current) return;
    setCurrency(readMoneyCurrencyPreference()); setPhase('settings'); setSettingsMessage('Choose the currency and starting point for the next session.');
  };

  if (phase === 'settings') return <GameFrame world="town" phase="intro" labelledBy="money-settings" attrs={{ 'data-money-phase': 'settings' }}>
    <TopBar title="Money Match">{townChip}</TopBar>
    <div className="tw-intro">
      <TownSign icon={<Coins aria-hidden="true" />} title="Money Match" titleId="money-settings" headingRef={settingsHeading} detail="The shop · 10 challenges · no timer" />
      <div className="gk-guide"><Cat /><div className="gk-say"><p>Welcome to my shop! Recognise, count and use simplified educational money illustrations. There is no timer, exchange-rate conversion or penalty.</p></div></div>
      <fieldset className="tw-fieldset"><legend className="tw-legend">Choose a currency</legend><p className="tw-small">Your explicit choice is saved only on this browser. It is not inferred from your location.</p><div className="tw-grid" style={{ marginTop: 8 }}>{moneyCurrencyCodes.map(code => {
        const config = getMoneyCurrency(code); return <button key={code} type="button" aria-pressed={currency === code} onClick={() => selectCurrency(code)} className="tw-choice tw-option"><strong>{config.displayName}</strong><span>{code} · {config.symbol} · {config.smallestExerciseIncrement} {config.minorUnit.plural} steps</span></button>;
      })}</div></fieldset>
      <p className="tw-status" role="status" aria-live="polite">{settingsMessage}</p>
      <fieldset className="tw-fieldset"><legend className="tw-legend">Choose a Level 1 starting point</legend><div className="tw-grid">
        <ModeButton selected={mode === 'intro'} onClick={() => setMode('intro')} title="Start with the basics" description="Recognise and count money, match prices and build exact payments." />
        <ModeButton selected={mode === 'full'} onClick={() => setMode('full')} title="Full Level 1 practice" description="Use all four activities, including simple change calculations." />
      </div></fieldset>
      <div className="tw-panel"><h3 className="tw-legend">Educational illustrations</h3><p className="tw-small">Values, sizes, shapes and patterns help distinguish each piece. These original drawings are learning aids, not reproductions of official currency.</p><div className="tw-sample">{getEducationalDenominations(currency).slice(0, 5).map(denomination => <MoneyPiece key={denomination.id} denomination={denomination} currency={currency} />)}</div></div>
      <button type="button" onClick={start} className="gk-btn gk-go tw-start">Start Money Match<ArrowRight aria-hidden="true" /></button>
    </div>
  </GameFrame>;

  if (phase === 'results') {
    const practised = moneyMechanics.filter(mechanic => challenges.some(item => item.mechanic === mechanic));
    return <GameFrame world="town" phase="results" labelledBy="money-results" attrs={{ 'data-money-phase': 'results' }}>
      <TopBar title="Money Match">{townChip}</TopBar>
      <div className="gk-center">
        <TownLight slug="money-match" isNew={newLight} />
        <h2 id="money-results" ref={resultsHeading} tabIndex={-1} className="tw-heading">Money Match session complete</h2>
        <Stars count={starsForScore(score, 10)} big />
        <p className="tw-score">You solved <strong>{score}</strong> of 10 money challenges.</p>
        <p className="tw-message">{getMoneyCurrency(currency).displayName} · {mode === 'intro' ? 'Start with the basics' : 'Full Level 1 practice'}. Your score is saved privately in My Learning Journey.</p>
        <h3 className="tw-legend">Skills you practised</h3><ul className="tw-skills">{practised.map(mechanic => <li key={mechanic}>{moneyMechanicLabels[mechanic]}</li>)}</ul>
        <div className="tw-actions"><button type="button" onClick={start} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />New session, same settings</button><button type="button" onClick={returnToSettings} className="gk-btn gk-soft">Change currency or mode</button></div>
        <nav aria-label="Continue learning" className="tw-links"><Link href="/games/life-skills/money-match-level-2" className="tw-link">Try Money Match Level 2</Link><Link href="/games/my-learning-journey" className="tw-link">My Learning Journey</Link><Link href="/games/life-skills/time-detective" className="tw-link">Play Time Detective</Link><Link href="/games/life-skills" className="tw-link">Back to town</Link></nav>
      </div>
    </GameFrame>;
  }

  return <GameFrame world="town" phase="playing" labelledBy="money-question" attrs={{ 'data-money-phase': 'playing', 'data-challenge-id': challenge.id, 'data-mechanic': challenge.mechanic, 'data-currency': challenge.currency, 'data-mode': mode }}>
    <TopBar title="Money Match"><Chip label={`Challenge ${index + 1} of 10`}>{index + 1}/10</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="tw-play">
      <Progress results={answers} current={index} total={10} />
      <div className="tw-panel">
        <p className="tw-kind">{moneyMechanicLabels[challenge.mechanic]} · {challenge.currency}</p>
        <h2 id="money-question" ref={questionHeading} tabIndex={-1} className="tw-heading">{challenge.prompt}</h2>
        <p id="money-instruction" className="tw-text">{challenge.instruction}</p>
      </div>
      {(challenge.mechanic === 'match' || challenge.mechanic === 'pay') && challenge.price !== null && <ItemCard item={challenge.item} price={challenge.price} currency={challenge.currency} />}
      {(challenge.mechanic === 'count' || challenge.mechanic === 'change') && <div className="tw-counter"><p className="tw-counter-label" style={{ flexBasis: '100%', textAlign: 'center' }}>{challenge.mechanic === 'change' ? `Money paid: ${formatMoney(challenge.paid!, challenge.currency)}` : 'Money on the counter'}</p><MoneyGroup denominationIds={challenge.displayMoney} currency={challenge.currency} /></div>}
      {challenge.interaction === 'choice' && <fieldset className="tw-fieldset" aria-describedby="money-instruction"><legend className="tw-legend">{challenge.mechanic === 'match' ? 'Choose the matching money group' : 'Choose the amount'}</legend><div className="tw-grid">{challenge.choices.map((choice, choiceIndex) => {
        const right = answered && choice.id === challenge.correctChoiceId; const wrong = selectedChoice === choice.id && !right;
        return <button key={choice.id} type="button" data-choice-id={choice.id} disabled={answered} aria-pressed={selectedChoice === choice.id} aria-label={challenge.mechanic === 'match' ? `Option ${choiceIndex + 1}: ${describeMoneyGroup(choice.denominationIds, challenge.currency)}` : `Choose ${formatAccessibleMoney(choice.amount, challenge.currency)}`} onClick={() => choose(choice.id)} className={`tw-choice motion-safe:transition-shadow ${right ? 'tw-right' : wrong ? 'tw-wrong' : ''}`}>{challenge.mechanic === 'match' ? <MoneyGroup denominationIds={choice.denominationIds} currency={challenge.currency} decorative compact /> : <span className="tw-big">{formatMoney(choice.amount, challenge.currency)}</span>}{right && <span className="tw-tag"><Check aria-hidden="true" />Correct</span>}{wrong && <span className="tw-tag"><X aria-hidden="true" />Your choice</span>}</button>;
      })}</div></fieldset>}
      {challenge.interaction === 'payment' && <PaymentBuilder currency={challenge.currency} target={challenge.answerAmount} payment={payment} total={paymentTotal} answered={answered} announcement={announcement} onAdd={addMoney} onRemove={removeMoney} onReset={resetPayment} onSubmit={submitPayment} />}
      <div role="status" aria-live="polite" aria-atomic="true">{answered && <div className="gk-guide"><Cat /><div className="gk-say"><p>{correct ? '✓ That money matches!' : 'Good try. Check each value.'}</p>{submittedPayment !== null && !correct && <p>Your payment total was {formatMoney(submittedPayment, challenge.currency)}.</p>}<p>{challenge.explanation}</p></div></div>}</div>
      {answered && <button type="button" ref={nextButton} onClick={next} className="gk-btn gk-go tw-start">{index === 9 ? 'See results' : 'Next challenge'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}

function ModeButton({ selected, onClick, title, description }: { selected: boolean; onClick: () => void; title: string; description: string }) {
  return <button type="button" aria-pressed={selected} onClick={onClick} className="tw-choice tw-option"><strong>{title}</strong><span>{description}</span></button>;
}

/** Pay at the counter: drag notes and coins from the till onto the counter, or tap or press them to add. */
function PaymentBuilder({ currency, target, payment, total, answered, announcement, onAdd, onRemove, onReset, onSubmit }: { currency: MoneyCurrencyCode; target: number; payment: readonly string[]; total: number; answered: boolean; announcement: string; onAdd: (denomination: MoneyDenomination) => void; onRemove: (denomination: MoneyDenomination) => void; onReset: () => void; onSubmit: () => void }) {
  const denominations = getEducationalDenominations(currency);
  const selected = useMemo(() => denominations.map(denomination => ({ denomination, count: payment.filter(id => id === denomination.id).length })).filter(item => item.count), [denominations, payment]);
  const { drag, target: dropTarget, start } = useDragDrop<MoneyDenomination>((denomination, landed, tapped) => { if (tapped || landed === 'counter') onAdd(denomination); });
  return <div className="tw-panel"><h3 className="tw-legend">Build a payment of {formatMoney(target, currency)}</h3><p className="tw-small">Drag money onto the counter, or tap a note or coin to add it. Choose any combination that reaches the exact total.</p>
    <div ref={dropTarget('counter')} className={`tw-counter ${drag?.moved && drag.over === 'counter' ? 'tw-counter-over' : ''}`} aria-hidden="true">{payment.length ? payment.map((id, place) => <MoneyPiece key={`${id}-${place}`} denomination={getMoneyDenomination(currency, id)!} currency={currency} decorative />) : <p className="tw-counter-empty">Put money here</p>}</div>
    <div className="tw-total"><h4 className="tw-legend" style={{ margin: 0 }}>On the counter</h4><strong data-payment-total={total}>{formatMoney(total, currency)}</strong></div>
    <div className="tw-till">{denominations.map(denomination => <button key={denomination.id} type="button" data-denomination-id={denomination.id} disabled={answered} onPointerDown={start(denomination)} onClick={event => { if (event.detail === 0) onAdd(denomination); }} aria-label={`Add ${denomination.accessibleLabel}`} className="tw-money"><MoneyPiece denomination={denomination} currency={currency} decorative /><span>Add {denomination.shortLabel}</span></button>)}</div>
    {drag?.moved && <span className="tw-ghost" style={{ left: drag.x, top: drag.y }}><MoneyPiece denomination={drag.item} currency={currency} decorative /></span>}
    {selected.length > 0 && <ul className="tw-picked">{selected.map(({ denomination, count }) => <li key={denomination.id}><span>{count} × {denomination.shortLabel}</span><button type="button" disabled={answered} data-remove-denomination={denomination.id} onClick={() => onRemove(denomination)} aria-label={`Remove one ${denomination.accessibleLabel}`} className="tw-mini">Remove one</button></li>)}</ul>}
    <p className="tw-status" aria-live="polite" aria-atomic="true">{announcement}</p>
    <div className="tw-actions"><button type="button" onClick={onSubmit} disabled={answered || !payment.length} className="gk-btn gk-go">Check payment</button><button type="button" onClick={onReset} disabled={answered || !payment.length} className="gk-btn gk-soft">Reset selected money</button></div>
  </div>;
}

function patternImage(pattern: MoneyVisual['pattern'], colour: string) {
  if (pattern === 'dots') return `radial-gradient(${colour}55 1px, transparent 1px)`;
  if (pattern === 'lines') return `repeating-linear-gradient(45deg, transparent 0 6px, ${colour}33 6px 8px)`;
  if (pattern === 'rings') return `radial-gradient(circle, transparent 35%, ${colour}33 36% 42%, transparent 43%)`;
  if (pattern === 'waves') return `repeating-radial-gradient(ellipse at 0 50%, transparent 0 8px, ${colour}33 9px 11px)`;
  if (pattern === 'grid') return `linear-gradient(${colour}22 1px, transparent 1px), linear-gradient(90deg, ${colour}22 1px, transparent 1px)`;
  return `radial-gradient(${colour}44 1.5px, transparent 2px)`;
}

export function MoneyPiece({ denomination, currency, decorative = false }: { denomination: MoneyDenomination; currency: MoneyCurrencyCode; decorative?: boolean }) {
  const coinSizes = { xs: 'h-14 w-14', sm: 'h-16 w-16', md: 'h-[4.5rem] w-[4.5rem]', lg: 'h-20 w-20', xl: 'h-20 w-20' } as const;
  const noteSizes = { xs: 'h-12 w-20', sm: 'h-14 w-24', md: 'h-16 w-28', lg: 'h-[4.5rem] w-32', xl: 'h-20 w-36' } as const;
  const rounded = denomination.visual.shape === 'round' ? 'rounded-full' : denomination.visual.shape === 'scalloped' ? 'rounded-[38%]' : 'rounded-lg';
  return <span data-money-piece={denomination.id} role={decorative ? undefined : 'img'} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : denomination.accessibleLabel} className={`relative flex shrink-0 flex-col items-center justify-center overflow-hidden border-2 border-current p-1 text-center shadow-sm ${rounded} ${denomination.kind === 'coin' ? coinSizes[denomination.visual.size] : noteSizes[denomination.visual.size]}`} style={{ backgroundColor: denomination.visual.background, color: denomination.visual.foreground, backgroundImage: patternImage(denomination.visual.pattern, denomination.visual.foreground), backgroundSize: denomination.visual.pattern === 'grid' ? '12px 12px' : '18px 18px' }}><span className="relative z-10 rounded bg-white/75 px-1 text-sm font-black leading-tight sm:text-base">{denomination.shortLabel}</span><span className="relative z-10 mt-0.5 text-[9px] font-bold uppercase tracking-wide">{currency} · EDU</span></span>;
}

function MoneyGroup({ denominationIds, currency, decorative = false, compact = false }: { denominationIds: readonly string[]; currency: MoneyCurrencyCode; decorative?: boolean; compact?: boolean }) {
  const label = describeMoneyGroup(denominationIds, currency);
  return <div role={decorative ? undefined : 'img'} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : `Educational money group: ${label}`} className={`flex min-w-0 flex-wrap items-end justify-center ${compact ? 'gap-1.5' : 'gap-3'}`}>{denominationIds.map((id, index) => <MoneyPiece key={`${id}-${index}`} denomination={getMoneyDenomination(currency, id)!} currency={currency} decorative />)}</div>;
}
