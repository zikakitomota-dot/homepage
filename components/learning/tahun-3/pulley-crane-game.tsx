'use client';

// Kren Takal: a rope over one fixed wheel. The chest rises exactly as far as the rope is pulled down.
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { checkChest, guessClue, meanings, metres, takalAsk, takalFact, takalLevels, takalVisit, uses, WINDOWS, type CraneRound, type MeaningRound, type PulleyRound, type UseRound } from '@/lib/learning/kren-takal';
import { bi } from '@/lib/learning/lang';
import { pageWords3, pausPath, tahun3Store, whaleRooms } from '@/lib/learning/tahun-3';
import { steadyTouch } from '@/lib/steady-touch';
import { GameFrame, type Play } from '../tahun-2/play';
import { Choose } from '../tahun-2/shared-boards';
import { Crab, CrabShape, UseArt } from './sea-art';
import { Bubbles } from './sea-hub';
import './sea.css';

const METRE = 44, BED = 336; // drawing units for one metre, and the height of the sea bed
const windows = Array.from({ length: WINDOWS }, (_, i) => i + 1);
const k = { stroke: '#0e2a3d', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const near = (n: number) => Math.round(n * 2) / 2;

function CraneBoard({ p, r }: { p: Play<PulleyRound>; r: CraneRound }) {
  const { L, done } = p, byHand = r.kind === 'tarik';
  const [at, setAt] = useState(r.start), [busy, setBusy] = useState(false), [tried, setTried] = useState<number[]>([]), [guess, setGuess] = useState<number | null>(null);
  const drag = useRef<{ id: number; y: number; at: number; unit: number } | null>(null), frame = useRef(0), pause = useRef<number | undefined>(undefined);
  useEffect(() => () => { cancelAnimationFrame(frame.current); clearTimeout(pause.current); }, []);

  const y = BED - at * METRE, hand = 104 + at * METRE, rope = `M206 ${y - 32}V58a34 34 0 0 1 68 0V${hand}`;
  const pulled = Math.round((at - r.start) * 10) / 10;
  const crab = r.kind === 'tunggu' && !done ? guess : r.goal;
  const limit = (n: number) => Math.min(WINDOWS, Math.max(0, n));

  const down = (e: PointerEvent<SVGGElement>) => {
    steadyTouch(e);
    drag.current = { id: e.pointerId, y: e.clientY, at, unit: (e.currentTarget.ownerSVGElement!.getBoundingClientRect().height / 400) * METRE };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => { const d = drag.current; if (d?.id === e.pointerId) setAt(limit(d.at + (e.clientY - d.y) / d.unit)); };
  /** Let go near a window and the chest settles level with it. */
  const drop = () => { if (!drag.current) return; drag.current = null; setAt((v) => (Math.abs(v - Math.round(v)) < 0.3 ? Math.round(v) : near(v))); };
  const keys = (e: KeyboardEvent) => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); setAt((v) => limit(Math.round(v) + d)); } };
  const send = () => {
    if (!at) { p.say(bi('Peti masih di dasar laut. Tarik tali.', 'The chest is still on the sea bed. Pull the rope.')); return; }
    const clue = checkChest(r, at);
    if (clue) p.slip(clue); else p.win(takalFact(r));
  };

  const run = (from: number, to: number, end: () => void) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setAt(to); pause.current = window.setTimeout(end, 300); return; }
    let begun = 0; const long = Math.abs(to - from) * 380 + 1;
    const step = (now: number) => { begun ||= now; const t = Math.min(1, (now - begun) / long); setAt(from + (to - from) * t); if (t < 1) frame.current = requestAnimationFrame(step); else end(); };
    frame.current = requestAnimationFrame(step);
  };
  const choose = (n: number) => {
    if (busy || done) return;
    const pull = r.kind === 'kira' ? n : r.pull, stop = Math.min(WINDOWS + 0.6, r.start + pull), right = r.kind === 'kira' ? n === r.pull : n === r.goal;
    setBusy(true); setGuess(n); p.say(bi(`Tarik ${metres(pull).ms}…`, `Pulling ${metres(pull).en}…`));
    run(r.start, stop, () => {
      if (right) { setBusy(false); p.win(takalFact(r)); return; }
      setTried((t) => [...t, n]); p.slip(guessClue(r, n));
      pause.current = window.setTimeout(() => run(stop, r.start, () => { setBusy(false); setGuess(null); }), 1300);
    });
  };

  return <>
    <div className="t3-crane"><svg viewBox="0 0 400 400" role="group" aria-label={L('Kren dengan takal', 'Crane with a pulley')}>
      <path d="M0 0h400v400H0z" fill="#2c89a5" /><path d="M0 372q100-16 200-4t200-4v40H0z" fill="#f2d9a0" /><Bubbles n={4} x={330} y={330} />
      <path d="M0 30h104q16 0 16 16v330H0z" fill="#7fb0c2" {...k} />
      {windows.map((n) => { const wy = BED - n * METRE; return <g key={n}><circle cx="62" cy={wy} r="19" fill={crab === n ? '#ffc93c' : '#0f3b56'} {...k} /><text x="22" y={wy + 7} textAnchor="middle" className="t3-num">{n}</text>{crab === n && <g transform={`translate(62 ${wy + 3}) scale(.5)`}><CrabShape /></g>}<path d={`M112 ${wy}h14`} {...k} /></g>; })}
      <path d="M96 30h180" stroke="#0e2a3d" strokeWidth="18" strokeLinecap="round" /><path d="M96 30h180" stroke="#d8432b" strokeWidth="10" strokeLinecap="round" /><path d="M240 30v26" stroke="#0e2a3d" strokeWidth="10" />
      <path d={rope} fill="none" stroke="#0e2a3d" strokeWidth="9" /><path d={rope} fill="none" stroke="#fff3cf" strokeWidth="4" strokeDasharray="9 4" strokeDashoffset={-at * METRE} />
      <g transform={`rotate(${Math.round(at * 74)} 240 58)`}><circle cx="240" cy="58" r="34" fill="#ffc93c" {...k} /><path d="M240 30v56M212 58h56" {...k} /><circle cx="240" cy="58" r="7" fill="#fff" {...k} /></g>
      <g transform={`translate(206 ${y + 2})`} {...k}><path d="M-28-18C-28-40 28-40 28-18z" fill="#b9793f" /><path d="M-28-18h56v32h-56z" fill="#8a4f24" /><path d="M-5-22H5v14H-5z" fill="#ffc93c" /></g>
      <g transform={`translate(274 ${hand})`} {...(byHand && !done ? { className: 't3-rope', tabIndex: 0, role: 'slider', 'aria-orientation': 'vertical' as const, 'aria-label': L('Tali. Tarik ke bawah', 'Rope. Pull it down'), 'aria-valuemin': 0, 'aria-valuemax': WINDOWS, 'aria-valuenow': pulled, 'aria-valuetext': metres(pulled)[p.lang], onPointerDown: down, onPointerMove: move, onPointerUp: drop, onPointerCancel: drop, onKeyDown: keys } : {})}>
        <path d="M-38-28h76v70h-76z" fill="transparent" /><path d="M-26 0h52" stroke="#0e2a3d" strokeWidth="20" strokeLinecap="round" /><path d="M-26 0h52" stroke="#d8432b" strokeWidth="12" strokeLinecap="round" />
        {byHand && !done && <path className="t3-nudge" d="M0 18v16M-8 27l8 8 8-8" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      </g>
      <rect x="312" y="10" width="80" height="46" rx="12" fill="#fff" {...k} /><text x="352" y="41" textAnchor="middle" className="t3-num">{pulled} m</text>
    </svg></div>
    {!done && (byHand ? <button type="button" className="kc-go" data-check onClick={send}>{L('Hantar peti', 'Deliver')}</button>
      : <div className="t3-nums" role="group" aria-label={r.kind === 'kira' ? L('Meter tali', 'Metres of rope') : L('Nombor tingkap', 'Window number')}>{windows.map((n) => <button key={n} type="button" data-pick={n} disabled={busy || tried.includes(n)} onClick={() => choose(n)}>{n}</button>)}</div>)}
  </>;
}

const UseBoard = ({ p, r }: { p: Play<PulleyRound>; r: UseRound }) => <Choose list={r.choices} right={r.answer} done={p.done} className="t2-wordy t3-uses" face={(id) => <><UseArt id={id} />{uses[id].name[p.lang]}</>}
  onRight={() => p.win(bi('Ya! Tali melalui roda untuk menaikkan beban.', 'Yes! The rope goes over a wheel to lift a load.'))} onWrong={() => p.slip(bi('Cari roda yang ada tali di atasnya.', 'Look for a wheel with a rope over it.'))} />;
const MeaningBoard = ({ p, r }: { p: Play<PulleyRound>; r: MeaningRound }) => <Choose list={r.choices} right={0} done={p.done} className="t2-wordy t3-lines" face={(i) => meanings[r.id].answers[i][p.lang]}
  onRight={() => p.win(bi('Betul! Takal tetap menukar arah tarikan kita.', 'Yes! A fixed pulley changes the direction of our pull.'))} onWrong={() => p.slip(bi('Fikirkan kren tadi: roda, tali dan peti.', 'Think of the crane: the wheel, the rope and the chest.'))} />;

function Board({ p }: { p: Play<PulleyRound> }) {
  const r = p.round;
  return r.kind === 'guna' ? <UseBoard p={p} r={r} /> : r.kind === 'maksud' ? <MeaningBoard p={p} r={r} /> : <CraneBoard p={p} r={r} />;
}
export function PulleyCraneGame() {
  return <GameFrame game="takal" store={tahun3Store} name={whaleRooms[0].name} look="paus" home={pausPath} homeName={bi('Paus', 'Whale')} helper={<Crab />} intro={pageWords3.takal.intro} levels={takalLevels} visit={takalVisit} ask={takalAsk} Board={Board} />;
}
