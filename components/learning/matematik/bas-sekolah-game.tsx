'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  BUS_SEATS, busChoices, busLevels, busPrompt, busStandard, busTrip, matematikPath, readMatematikProgress, recordBusTrip,
  starsFor, tensExplanation, type BusLevel, type BusRound, type MatematikProgress,
} from '@/lib/learning/matematik';
import { BusSticker, Driver, Guide, Hills, Kid, Star } from './art';
import { useLang } from '../lang';
import { steadyTouch } from '@/lib/steady-touch';
import './pulau-nombor.css';

type Stage = 'pick' | 'play' | 'done';
type Phase = 'move' | 'ask' | 'right';
type Drag = { from: 'bus' | 'stop'; x: number; y: number; moved: boolean; gx: number; gy: number; kid: number; over: boolean };

/** Bas Sekolah: children get on and off a 30-seat bus with rows of ten, then the child says how many. */
export function BasSekolahGame() {
  const [stage, setStage] = useState<Stage>('pick');
  const [level, setLevel] = useState<BusLevel>(1);
  const [trip, setTrip] = useState<BusRound[]>([]);
  const [index, setIndex] = useState(0);
  const [onBus, setOnBus] = useState(0);
  const [moved, setMoved] = useState(0);
  const [phase, setPhase] = useState<Phase>('move');
  const [choices, setChoices] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [answers, setAnswers] = useState<{ code: string; correct: boolean }[]>([]);
  const [say, setSay] = useState('');
  const [hop, setHop] = useState(-1);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [result, setResult] = useState<{ stars: number; progress: MatematikProgress } | null>(null);
  const [progress, setProgress] = useState<MatematikProgress | null>(null);
  const busRef = useRef<HTMLDivElement>(null);
  const stopRef = useRef<HTMLDivElement>(null);
  const round = trip[index];
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);

  useEffect(() => { setProgress(readMatematikProgress()); }, [stage]);
  // Switching BM / EN mid-trip re-reads the current stop's instruction in the new language.
  useEffect(() => { if (stage === 'play' && trip[index]) setSay(busPrompt(trip[index], index, lang)); }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  function begin(l: BusLevel) {
    const t = busTrip(l);
    setLevel(l); setTrip(t); setMistakes(0); setAnswers([]); setStage('play'); loadRound(t, 0);
  }
  function loadRound(t: BusRound[], i: number) {
    const r = t[i];
    setIndex(i); setOnBus(r.a); setMoved(0); setWrong([]); setHop(-1);
    setChoices(busChoices(r.answer));
    // Story stops ask straight away; the bus stays there to help if the child wants it.
    setPhase(r.story ? 'ask' : 'move');
    setSay(busPrompt(r, i, lang));
  }
  function moveOne() {
    if (!round || phase === 'right' || moved >= round.b) return;
    const next = moved + 1;
    if (round.op === '+') { setOnBus(onBus + 1); setHop(onBus); } else { setOnBus(onBus - 1); setHop(BUS_SEATS + next); }
    setMoved(next);
    if (round.story) return;
    if (next === round.b) { setPhase('ask'); setSay(L('Berapa murid dalam bas sekarang? Kira baris sepuluh dahulu!', 'How many children are on the bus now? Count the rows of ten first!')); }
    else setSay(round.op === '+' ? L(`Bagus! Lagi ${round.b - next} murid mahu naik.`, `Great! ${round.b - next} more want to get on.`) : L(`Bagus! Lagi ${round.b - next} murid perlu turun.`, `Great! ${round.b - next} more need to get off.`));
  }
  function answer(v: number) {
    if (!round || phase !== 'ask' || wrong.includes(v)) return;
    const code = busStandard(level, round.op);
    if (v !== round.answer) {
      setWrong([...wrong, v]); setMistakes(mistakes + 1); setAnswers([...answers, { code, correct: false }]);
      setSay(round.story ? L('Hampir! Cuba gerakkan murid dalam gambar untuk membantu, kemudian kira baris sepuluh.', 'Nearly! Try moving the children in the picture to help, then count the rows of ten.') : L('Hampir! Kira baris yang penuh dahulu: setiap baris ada 10 murid. Kemudian kira yang lain.', 'Nearly! Count the full rows first: each row has 10 children. Then count the rest.'));
      return;
    }
    // A story stop answered in the head: show the bus as it really ends up.
    if (round.story) { setOnBus(round.answer); setMoved(round.b); }
    setAnswers([...answers, { code, correct: true }]); setPhase('right'); setSay(wrong.length ? L('Betul! Kamu cuba lagi dan berjaya.', 'Correct! You tried again and got it.') : L('Betul! Hebat!', 'Correct! Brilliant!'));
  }
  function next() {
    if (index < trip.length - 1) { loadRound(trip, index + 1); return; }
    const stars = starsFor(mistakes);
    const saved = recordBusTrip(level, stars, answers);
    setResult({ stars, progress: saved }); setStage('done');
  }

  // Tap or drag: a child at the stop goes onto the bus (adding); a child on the bus goes to the stop (taking away).
  const canTake = (from: 'bus' | 'stop') => round && phase !== 'right' && moved < round.b && ((round.op === '+') === (from === 'stop'));
  const target = (from: 'bus' | 'stop') => (from === 'stop' ? busRef.current : stopRef.current);
  const inside = (el: HTMLElement | null, x: number, y: number) => { const r = el?.getBoundingClientRect(); return !!r && x > r.left && x < r.right && y > r.top && y < r.bottom; };
  useEffect(() => {
    if (!drag) return;
    const move = (e: PointerEvent) => { const over = inside(target(drag.from), e.clientX, e.clientY); setDrag((d) => d && { ...d, gx: e.clientX, gy: e.clientY, over, moved: d.moved || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8 }); };
    const up = (e: PointerEvent) => {
      const d = drag; setDrag(null);
      if (!d.moved || inside(target(d.from), e.clientX, e.clientY)) moveOne();
    };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up, { once: true });
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
  });
  const startDrag = (from: 'bus' | 'stop', kid: number) => (e: React.PointerEvent) => {
    if (!canTake(from)) return;
    e.preventDefault();
    steadyTouch(e);
    setDrag({ from, x: e.clientX, y: e.clientY, gx: e.clientX, gy: e.clientY, moved: false, kid, over: false });
  };
  const keyMove = (from: 'bus' | 'stop') => (e: React.KeyboardEvent) => { if ((e.key === 'Enter' || e.key === ' ') && canTake(from)) { e.preventDefault(); moveOne(); } };

  if (stage === 'pick') {
    return <div className="pn pn-shell pn-game" data-game-phase="intro" lang={lang}>
      <div className="pn-top"><strong>{L('Bas Sekolah', 'School Bus')}</strong><Link href={matematikPath} className="pn-chip">{L('Peta pulau', 'Island map')}</Link></div>
      <div className="pn-panel"><div className="pn-guide"><Guide /><div className="pn-say">{L('Selamat datang ke Bas Sekolah! Bantu murid naik dan turun bas, kemudian kira berapa orang dalam bas. Pilih tahap.', 'Welcome to the School Bus! Help children get on and off the bus, then count how many are on board. Pick a level.')}</div></div></div>
      <div className="pn-levels">
        {busLevels.map((l) => {
          const got = progress?.stars.bas?.[l.level] ?? 0;
          return <button key={l.level} type="button" className="pn-level" onClick={() => begin(l.level)}>
            <span className="pn-num">{l.level}</span>
            <span><strong>{L(l.title, l.titleEn)}</strong><span>{L(l.detail, l.detailEn)} · SP {l.standards.join(', ')}</span></span>
            <span className="pn-stars" aria-label={L(`${got} bintang`, `${got} ${got === 1 ? 'star' : 'stars'}`)}>{[1, 2, 3].map((s) => <Star key={s} on={s <= got} />)}</span>
          </button>;
        })}
      </div>
    </div>;
  }

  if (stage === 'done' && result) {
    return <div className="pn pn-shell pn-game" data-game-phase="results" lang={lang}>
      <div className="pn-center" role="status">
        <div className="pn-bigstars" aria-label={L(`${result.stars} bintang`, `${result.stars} ${result.stars === 1 ? 'star' : 'stars'}`)}>{[1, 2, 3].map((s) => <Star key={s} on={s <= result.stars} />)}</div>
        <h2>{L('Semua murid sampai!', 'Everyone got there!')}</h2>
        <p className="pn-muted">{result.stars === 3 ? L('Tiada kesilapan langsung. Hebat!', 'No mistakes at all. Brilliant!') : L('Bagus! Main lagi untuk dapat lebih banyak bintang.', 'Well done! Play again to earn more stars.')} {L('Pelekat bas ada di pulau kamu.', 'The bus sticker is on your island.')}</p>
        <BusSticker />
        <button type="button" className="pn-btn pn-go" onClick={() => begin(level)}>{L('Main lagi', 'Play again')}</button>
        {level < 3 && <button type="button" className="pn-btn pn-go" onClick={() => begin((level + 1) as BusLevel)}>{L(`Cuba Tahap ${level + 1}`, `Try Level ${level + 1}`)}</button>}
        <Link href={matematikPath} className="pn-btn pn-soft" style={{ display: 'grid', placeItems: 'center', textDecoration: 'none', maxWidth: 340, width: '100%', marginTop: 12 }}>{L('Kembali ke peta', 'Back to the map')}</Link>
      </div>
    </div>;
  }

  if (!round) return null;
  const queue = round.op === '+' ? round.b - moved : moved;
  const fullRows = Math.floor(onBus / 10);
  return <div className="pn pn-shell pn-game" data-game-phase="playing" lang={lang}>
    <div className="pn-top"><strong>{L(`Bas Sekolah · Tahap ${level}`, `School Bus · Level ${level}`)}</strong><span className="pn-chip">{L('Hentian', 'Stop')} {index + 1}/{trip.length}</span></div>
    <div className="pn-scene">
      <Hills />
      <div ref={busRef} className={`pn-bus${drag?.moved && drag.from === 'stop' && drag.over ? ' pn-drop-on' : ''}`} aria-label={L(`Bas sekolah, ${BUS_SEATS} tempat duduk dalam tiga baris sepuluh`, `School bus, ${BUS_SEATS} seats in three rows of ten`)}>
        <span className="pn-driver"><Driver /></span>
        <div className="pn-seats">
          {Array.from({ length: BUS_SEATS }, (_, i) => <div key={i} className="pn-seat">
            {i < onBus && <button type="button" className={`pn-kid${hop === i ? ' pn-hop' : ''}`} aria-label={L('Murid dalam bas', 'Child on the bus')} disabled={!canTake('bus')}
              style={{ opacity: drag?.moved && drag.from === 'bus' && i === onBus - 1 ? 0.3 : 1 }}
              onPointerDown={startDrag('bus', i)} onKeyDown={keyMove('bus')}><Kid n={i} /></button>}
            {phase === 'right' && i % 10 === 9 && i < fullRows * 10 && <span className="pn-rowtag">10</span>}
          </div>)}
        </div>
        <span className="pn-wheel" style={{ left: 56 }} /><span className="pn-wheel" style={{ right: 40 }} />
        <span className="pn-buslabel">{L('BAS SEKOLAH', 'SCHOOL BUS')}</span>
      </div>
      <div className="pn-road" aria-hidden="true" />
      <div className="pn-pave">
        <div ref={stopRef} className={`pn-stop${drag?.moved && drag.from === 'bus' && drag.over ? ' pn-drop-on' : ''}`}>
          <h3>{round.op === '+' ? L('Hentian bas: murid menunggu', 'Bus stop: children waiting') : L('Hentian bas', 'Bus stop')}</h3>
          <div className="pn-queue">
            {queue ? Array.from({ length: queue }, (_, i) => <button key={i} type="button" className={`pn-kid${round.op === '-' && i === queue - 1 && hop > BUS_SEATS ? ' pn-hop' : ''}`} aria-label={L('Murid di hentian', 'Child at the stop')} disabled={!canTake('stop')}
              style={{ opacity: drag?.moved && drag.from === 'stop' && i === 0 ? 0.3 : 1 }}
              onPointerDown={startDrag('stop', i)} onKeyDown={keyMove('stop')}><Kid n={i + 11} /></button>)
              : <span className="pn-muted">{L('Tiada sesiapa lagi.', 'No one left.')}</span>}
          </div>
        </div>
      </div>
      {drag?.moved && <div className="pn-ghost" style={{ left: drag.gx, top: drag.gy }}><Kid n={drag.from === 'stop' ? drag.kid + 11 : drag.kid} /></div>}
    </div>
    <div className="pn-panel">
      <div className="pn-guide"><Guide /><div className="pn-say" aria-live="polite">{say}</div></div>
      {phase !== 'move' && phase !== 'right' && <div className="pn-choices">{choices.map((v) => <button key={v} type="button" className={`pn-btn${wrong.includes(v) ? ' pn-wrong' : ''}`} onClick={() => answer(v)} disabled={wrong.includes(v)}>{v}</button>)}</div>}
      {phase === 'right' && <>
        <div className="pn-sum">{round.a} {round.op === '+' ? '+' : '−'} {round.b} = {round.answer}<small>{tensExplanation(round.answer, lang)}</small></div>
        <button type="button" className="pn-btn pn-go" onClick={next}>{index < trip.length - 1 ? L('Hentian seterusnya', 'Next stop') : L('Lihat bintang', 'See my stars')}</button>
      </>}
      <div className="pn-progress" aria-hidden="true">{trip.map((_, i) => <i key={i} className={i < index ? 'pn-ok' : i === index ? 'pn-on' : ''} />)}</div>
    </div>
  </div>;
}
