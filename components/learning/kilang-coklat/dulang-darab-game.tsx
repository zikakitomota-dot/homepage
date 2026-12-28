'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { addLine, checkSecond, checkTray, countHint, dulangLevels, dulangVisit, fact, orderText, pourRows, prompt, secondFact, startTray, sumLine, TRAY_COLS, TRAY_ROWS, type DulangRound } from '@/lib/learning/dulang-darab';
import { kilangPath, recordGame, starsFor, type Answer, type Level } from '@/lib/learning/tahun-2';
import type { Bi } from '@/lib/learning/lang';
import { useLang } from '../lang';
import { useSteadyDrag } from '../tahun-2/use-steady-drag';
import { useTahun2 } from '../tahun-2/use-tahun-2';
import { Customer, Koko, Star } from './art';
import './kilang-coklat.css';

const clamp = (n: number, max: number) => Math.min(max, Math.max(1, n));

/** Dulang Darab: pull a tray to size, pour the chocolate, see the sum. */
export function DulangDarabGame() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const [stage, setStage] = useState<'pick' | 'play' | 'done'>('pick');
  const [level, setLevel] = useState<Level>(1);
  const [visit, setVisit] = useState<DulangRound[]>([]);
  const [index, setIndex] = useState(0);
  const [rows, setRows] = useState(1);
  const [cols, setCols] = useState(1);
  const [step, setStep] = useState<'build' | 'pour' | 'count' | 'right'>('build');
  const [poured, setPoured] = useState(0); // rows filled so far
  const [first, setFirst] = useState<readonly [number, number] | null>(null); // set while looking for a second way
  const [gold, setGold] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [wrong, setWrong] = useState<number[]>([]);
  const [hint, setHint] = useState<Bi | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [stars, setStars] = useState(0);
  const shell = useRef<HTMLDivElement>(null), bubble = useRef<HTMLDivElement>(null), heading = useRef<HTMLHeadingElement>(null), forward = useRef<HTMLButtonElement>(null), tray = useRef<HTMLDivElement>(null);
  const pulling = useRef<'handle' | 'tray' | null>(null), grip = useRef([0, 0]), start = useRef<[number, number] | null>(null); // grip: where on the handle the finger is; start: set until the handle is really moved
  const [pulled, setPulled] = useState(false); // the handle waves until it has been used once
  const round = visit[index];

  // The button a child has just used is gone, so move focus to what comes next and bring the game back into view.
  useEffect(() => {
    if (stage === 'pick') return;
    (stage === 'done' ? heading : bubble).current?.focus({ preventScroll: true });
    if ((shell.current?.getBoundingClientRect().top ?? 88) < 80) shell.current?.scrollIntoView({ block: 'start' });
  }, [stage, index, visit]);
  useEffect(() => { if (step === 'right') forward.current?.focus({ preventScroll: true }); else if (step !== 'build') bubble.current?.focus({ preventScroll: true }); }, [step]);

  useSteadyDrag(shell, stage);
  useEffect(() => () => clearTimeout(timer.current), []);

  const load = (r: DulangRound, i: number) => { setPoured(0); setFirst(null); setGold(false); const s = startTray(r); setIndex(i); setRows(s.rows); setCols(s.cols); setStep('build'); setWrong([]); setHint(null); };
  const begin = (l: Level) => { const v = dulangVisit(l); setLevel(l); setVisit(v); setAnswers([]); setStage('play'); load(v[0], 0); };
  const mark = (correct: boolean) => setAnswers((a) => [...a, { code: round.code, correct }]);
  // Every tray is poured one row at a time with a running total, right or wrong, so the sum is seen adding up.
  const settle = () => {
    const problem = first ? checkSecond(round, first, rows, cols) : checkTray(round, rows, cols);
    if (problem) {
      // Looking for a second way is extra, and one long line does hold the order, so neither costs a star.
      if (!first && !(round.kind === 'pesan' && rows * cols === round.total)) mark(false);
      setHint(problem); setStep('build'); return;
    }
    if (round.kind === 'sifir') { setStep('count'); return; }
    if (first) setGold(true); else mark(true);
    setStep('right');
  };
  const pour = () => {
    const wrongShape = round.kind === 'sifir' && checkTray(round, rows, cols), again = first && rows === first[0] && cols === first[1], last = pourRows(round, rows, cols);
    if (wrongShape || again || !last) { settle(); return; }
    setHint(null); setStep('pour');
    const wait = Math.min(550, 3000 / last);
    let n = 0;
    const tick = () => { n++; setPoured(n); timer.current = setTimeout(n < last ? tick : settle, n < last ? wait : 500); };
    timer.current = setTimeout(tick, 150);
  };
  const another = () => { setFirst([rows, cols]); setRows(1); setCols(1); setPoured(0); setHint(null); setStep('build'); };
  const count = (n: number) => {
    if (round.kind !== 'sifir' || step !== 'count' || wrong.includes(n)) return;
    if (n === round.total) { mark(true); setHint(null); setStep('right'); } else { mark(false); setWrong([...wrong, n]); setHint(countHint(round)); }
  };
  const next = () => {
    if (index < visit.length - 1) { load(visit[index + 1], index + 1); return; }
    const s = starsFor(answers.filter((a) => !a.correct).length);
    recordGame('dulang', level, s, answers); setStars(s); setStage('done');
  };
  const starRow = (n: number, className: string) => <span className={className} role="img" aria-label={L(`${n} daripada 3 bintang`, `${n} of 3 stars`)}>{[1, 2, 3].map((s) => <Star key={s} on={s <= n} />)}</span>;

  if (stage === 'pick') return <div className="kc kc-game" data-game-phase="intro" lang={lang}>
    <div className="kc-top"><strong>{L('Dulang Darab', 'Times Trays')}</strong><Link href={kilangPath}>{L('← Kilang', '← Factory')}</Link></div>
    <div className="kc-body">
      <div className="kc-talk"><Koko /><div className="kc-say"><p>{L('Tarik butang kuning untuk besarkan dulang, kemudian tuang dan kira baris demi baris. Pilih tahap!', 'Pull the yellow handle to stretch the tray, then pour and count row by row. Pick a level!')}</p></div></div>
      {dulangLevels.map((l) => <button key={l.level} type="button" className="kc-level" onClick={() => begin(l.level)}><i>{l.level}</i><span><b>{l.name[lang]}</b><small>{l.detail[lang]}</small></span>{starRow(progress?.games.dulang?.stars[l.level] ?? 0, 'kc-stars')}</button>)}
    </div>
  </div>;

  if (stage === 'done') return <div ref={shell} className="kc kc-game" data-game-phase="results" lang={lang}>
    <div className="kc-top"><strong>{L('Dulang Darab', 'Times Trays')}</strong><Link href={kilangPath}>{L('← Kilang', '← Factory')}</Link></div>
    <div className="kc-body kc-done">
      <Koko />
      <h2 ref={heading} tabIndex={-1}>{L('Semua pesanan siap!', 'Every order is ready!')}</h2>
      {starRow(stars, 'kc-bigstars')}
      <p>{stars === 3 ? L('Tiada kesilapan langsung. Hebat!', 'No mistakes at all. Brilliant!') : L('Bagus! Main lagi untuk lebih banyak bintang.', 'Well done! Play again for more stars.')}</p>
      {level < 3 && <button type="button" className="kc-go" onClick={() => begin((level + 1) as Level)}>{L(`Cuba Tahap ${level + 1}`, `Try Level ${level + 1}`)}</button>}
      <button type="button" className={level < 3 ? 'kc-soft' : 'kc-go'} onClick={() => begin(level)}>{L('Main lagi', 'Play again')}</button>
      <Link href={kilangPath} className="kc-soft">{L('Kembali ke kilang', 'Back to the factory')}</Link>
    </div>
  </div>;

  if (!round) return null;
  const lock = startTray(round), building = step === 'build', tried = building && poured > 0;
  const resize = (r: number, c: number) => {
    const nr = lock.lockRows ? rows : clamp(r, TRAY_ROWS), nc = lock.lockCols ? cols : clamp(c, TRAY_COLS);
    setPulled(true);
    if (nr === rows && nc === cols) return;
    setRows(nr); setCols(nc); setPoured(0); setHint(null);
  };
  const pull = (e: PointerEvent) => {
    const box = tray.current!.getBoundingClientRect(), pad = 10;
    // The handle sits on the tray's corner, so it snaps to the nearest line; a touch on a square includes that square.
    const snap = pulling.current === 'handle' ? Math.round : Math.ceil;
    const [gx, gy] = pulling.current === 'handle' ? grip.current : [0, 0];
    resize(snap((e.clientY - gy - box.top - pad) / ((box.height - pad * 2) / TRAY_ROWS)), snap((e.clientX - gx - box.left - pad) / ((box.width - pad * 2) / TRAY_COLS)));
  };
  const press = (e: PointerEvent) => {
    if (!building) return;
    const handle = (e.target as Element).closest('.kc-handle')?.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    pulling.current = handle ? 'handle' : 'tray';
    // Taking hold of the handle changes nothing until it is moved.
    start.current = handle ? [e.clientX, e.clientY] : null;
    if (handle) grip.current = [e.clientX - handle.left - handle.width / 2, e.clientY - handle.top - handle.height / 2]; else pull(e);
  };
  const drag = (e: PointerEvent) => {
    if (!pulling.current || !building) return;
    if (start.current && Math.hypot(e.clientX - start.current[0], e.clientY - start.current[1]) < 5) return;
    start.current = null;
    pull(e);
  };
  const release = (e: PointerEvent) => {
    // On a phone the handle covers the squares beside it, so a tap there picks the square underneath.
    if (start.current && building) { pulling.current = 'tray'; pull(e); }
    pulling.current = null; start.current = null;
  };
  const nudge = (e: KeyboardEvent) => {
    const move = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (move) { e.preventDefault(); resize(rows + move[0], cols + move[1]); }
  };
  const sizeText = L(`${rows} baris × ${cols} sebaris`, `${rows} ${rows === 1 ? 'row' : 'rows'} × ${cols} in a row`);
  const ask = step === 'right' ? (first ? secondFact(first, rows, cols) : fact(round, rows, cols))[lang] : step === 'pour' ? L('Kira bersama saya, baris demi baris!', 'Count with me, row by row!') : building && first ? L(`${first[0]} × ${first[1]} sudah dibuat. Cari cara lain untuk ${round.total}!`, `You made ${first[0]} × ${first[1]}. Find another way to make ${round.total}!`) : step === 'count' ? L('Bagus! Berapa coklat semuanya?', 'Good! How many chocolates altogether?') : prompt(round)[lang];
  return <div ref={shell} className="kc kc-game" data-game-phase="playing" data-round={round.kind} data-step={step} lang={lang}>
    <div className="kc-top"><strong>{L('Dulang Darab', 'Times Trays')} · {L('Tahap', 'Level')} {level}</strong><span>{index + 1}/{visit.length}</span></div>
    <div className="kc-body">
      <div className="kc-talk"><Koko /><div ref={bubble} tabIndex={-1} className="kc-say" aria-live="polite">{/* A hint takes the question's place, so the tray never moves under a finger. */}<p className={hint ? 'kc-hint' : undefined}>{hint ? hint[lang] : ask}</p></div></div>
      <p className="kc-order"><Customer who={index} mood={step === 'right' ? 'happy' : hint ? 'hmm' : 'wait'} /><b>{orderText(round)}</b>{round.kind === 'pesan' && L('coklat', 'chocolates')}</p>
      <div className={`kc-bench${lock.lockRows || lock.lockCols ? ' kc-boxes' : ''}${gold ? ' kc-gold' : ''}`} style={{ '--r': rows, '--c': cols } as CSSProperties}>
        <div className="kc-rule kc-across" aria-hidden="true">{Array.from({ length: TRAY_COLS }, (_, i) => <b key={i} className={i < cols ? 'kc-lit' : undefined}>{i + 1}</b>)}</div>
        <div className="kc-rule kc-down" aria-hidden="true">{Array.from({ length: TRAY_ROWS }, (_, i) => i < poured ? <b key={`t${i}`} className="kc-total">{round.kind === 'sifir' && step !== 'right' && i === rows - 1 ? '?' : (i + 1) * cols}</b> : <b key={i} className={i < rows ? 'kc-lit' : undefined}>{i + 1}</b>)}</div>
        <div ref={tray} className={`kc-tray${building ? '' : ' kc-full'}`} role="group" aria-label={L(`Dulang ${rows} baris, ${cols} sebaris`, `Tray with ${rows} ${rows === 1 ? 'row' : 'rows'} of ${cols}`)}
          onPointerDown={press} onPointerMove={drag}
          onPointerUp={release} onPointerCancel={() => { pulling.current = null; start.current = null; }}>
          {Array.from({ length: TRAY_ROWS * TRAY_COLS }, (_, i) => { const r = Math.floor(i / TRAY_COLS), c = i % TRAY_COLS; return <i key={i} className={r < rows && c < cols ? (r < poured ? 'kc-on kc-choc' : 'kc-on') : undefined} style={{ '--n': c } as CSSProperties} />; })}
          {building && <div className={`kc-handle${pulled ? '' : ' kc-wave'}`} role="slider" tabIndex={0} onKeyDown={nudge} aria-label={L('Saiz dulang. Guna kekunci anak panah.', 'Tray size. Use the arrow keys.')} aria-valuemin={1} aria-valuemax={TRAY_ROWS * TRAY_COLS} aria-valuenow={(rows - 1) * TRAY_COLS + cols} aria-valuetext={sizeText}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ transform: `rotate(${lock.lockRows ? 0 : lock.lockCols ? 90 : 45}deg)` }}><path d="M8 6L2.5 12 8 18M16 6l5.5 6L16 18M3 12h18" fill="none" stroke="#3b1d12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>}
        </div>
      </div>
      <p className="kc-add">{poured > 0 && <>{addLine(cols, poured)}{poured > 1 && (step === 'right' || tried) ? ` = ${poured * cols}` : ''}{step === 'count' ? ' = ?' : ''}</>}</p>
      <p className="kc-sum">{building ? `${sizeText} = ${tried && round.kind !== 'sifir' && poured === rows ? rows * cols : '?'}` : sumLine(round, rows, cols, step === 'right')}</p>
      {(building || step === 'pour') && <button type="button" className="kc-go" disabled={tried || step === 'pour'} onClick={pour}>{L('Tuang coklat', 'Pour the chocolate')}</button>}
      {step === 'count' && round.kind === 'sifir' && <div className="kc-choices">{round.choices.map((n) => <button key={n} type="button" className={wrong.includes(n) ? 'kc-wrong' : undefined} aria-disabled={wrong.includes(n) || undefined} onClick={() => count(n)}>{n}</button>)}</div>}
      {step === 'right' && <button ref={forward} type="button" className="kc-go" onClick={next}>{index < visit.length - 1 ? L('Pesanan seterusnya', 'Next order') : L('Lihat bintang', 'See my stars')}</button>}
      {step === 'right' && round.kind === 'pesan' && !gold && <button type="button" className="kc-soft" onClick={another}>{L('Dapatkan coklat emas!', 'Win golden chocolate!')}</button>}
    </div>
  </div>;
}
