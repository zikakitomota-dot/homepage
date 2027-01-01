'use client';

// The shared frame for Tahun 2 and Tahun 3 games (pick a level, play the rounds, get stars) and the hands-on pieces they use:
// things to drag or tap into place, a handle to pull, and a number pad. Dulang Darab has its own frame.
import Link from 'next/link';
import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import type { Bi, Lang } from '@/lib/learning/lang';
import type { LevelInfo } from '@/lib/learning/play-rounds';
import type { Rand } from '@/lib/learning/rand';
import { tahun2Store, type GameId } from '@/lib/learning/tahun-2';
import type { GameId as GameId3 } from '@/lib/learning/tahun-3';
import { starsFor, type Answer, type Level, type YearStore } from '@/lib/learning/year-progress';
import { Star } from '../kilang-coklat/art';
import { useLang } from '../lang';
import { useSteadyDrag } from './use-steady-drag';
import { useYearProgress } from './use-tahun-2';
import '../kilang-coklat/kilang-coklat.css';
import './play.css';
import './act-boards.css';
import './garden-boards.css';

export type Play<R> = {
  round: R; index: number; level: Level; done: boolean; /** Mistakes so far in this round. */ misses: number; lang: Lang; L: (ms: string, en: string) => string;
  /** The round is finished. */ win: (text: Bi) => void;
  /** A mistake, with a clue. */ slip: (clue: Bi) => void;
  /** Say something that is not a mistake; null goes back to the question. */ say: (text: Bi | null) => void;
};
type Props<R> = {
  game: GameId | GameId3; /** Where the stars go. Tahun 2 unless told otherwise. */ store?: YearStore; name: Bi; look: 'kapal' | 'paus' | 'kilang' | 'makmal' | 'pustaka' | 'sarkas' | 'bot' | 'ninja' | 'taman'; /** Language subjects: the whole game stays in this language. */ speak?: Lang; home: string; homeName: Bi; helper: ReactNode; intro: Bi;
  levels: readonly LevelInfo[]; visit: (level: Level, rand: Rand) => R[]; ask: (round: R) => Bi; Board: ComponentType<{ p: Play<R> }>;
};

export function GameFrame<R extends { code: string; kind: string }>({ game, store = tahun2Store, name, look, speak, home, homeName, helper, intro, levels, visit: make, ask, Board }: Props<R>) {
  const page = useLang(), lang = speak ?? page, progress = useYearProgress(store);
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const [stage, setStage] = useState<'pick' | 'play' | 'done'>('pick');
  const [level, setLevel] = useState<Level>(1);
  const [visit, setVisit] = useState<R[]>([]);
  const [turn, setTurn] = useState(0); // a new number for every visit, so each board starts fresh
  const [index, setIndex] = useState(0);
  const [talk, setTalk] = useState<{ text: Bi; clue: boolean } | null>(null);
  const [done, setDone] = useState(false), [misses, setMisses] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [stars, setStars] = useState(0);
  const shell = useRef<HTMLDivElement>(null), bubble = useRef<HTMLDivElement>(null), heading = useRef<HTMLHeadingElement>(null), forward = useRef<HTMLButtonElement>(null);
  const round = visit[index];

  useEffect(() => {
    if (stage === 'pick') return;
    (stage === 'done' ? heading : bubble).current?.focus({ preventScroll: true });
    if ((shell.current?.getBoundingClientRect().top ?? 88) < 80) shell.current?.scrollIntoView({ block: 'start' });
  }, [stage, index, turn]);
  useSteadyDrag(shell, stage);
  useEffect(() => { if (done) forward.current?.focus({ preventScroll: true }); }, [done]);

  const begin = (l: Level) => { setLevel(l); setVisit(make(l, Math.random)); setTurn((t) => t + 1); setIndex(0); setAnswers([]); setTalk(null); setDone(false); setMisses(0); setStage('play'); };
  const mark = (correct: boolean) => setAnswers((a) => [...a, { code: round.code, correct }]);
  const next = () => {
    if (index < visit.length - 1) { setIndex(index + 1); setTalk(null); setDone(false); setMisses(0); return; }
    const s = starsFor(answers.filter((a) => !a.correct).length);
    store.record(game, level, s, answers); setStars(s); setStage('done');
  };
  const starRow = (n: number, className: string) => <span className={className} role="img" aria-label={L(`${n} daripada 3 bintang`, `${n} of 3 stars`)}>{[1, 2, 3].map((s) => <Star key={s} on={s <= n} />)}</span>;
  const top = (end: ReactNode) => <div className="kc-top"><strong>{name[page]}{stage === 'play' && <> · <span className="t2-nowrap">{L('Tahap', 'Level')} {level}</span></>}</strong>{end}</div>;
  const back = <Link href={home}>← {homeName[lang]}</Link>;
  const wrap = `kc kc-game t2-${look}`;

  if (stage === 'pick') return <div className={wrap} data-game-phase="intro" lang={lang}>
    {top(back)}
    <div className="kc-body">
      <div className="kc-talk">{helper}<div className="kc-say"><p>{intro[lang]}</p></div></div>
      {levels.map((l) => <button key={l.level} type="button" className="kc-level" onClick={() => begin(l.level)}><i>{l.level}</i><span><b>{l.name[lang]}</b></span>{starRow(progress?.games[game]?.stars[l.level] ?? 0, 'kc-stars')}</button>)}
    </div>
  </div>;

  if (stage === 'done') return <div ref={shell} className={wrap} data-game-phase="results" lang={lang}>
    {top(back)}
    <div className="kc-body kc-done">
      {helper}
      <h2 ref={heading} tabIndex={-1}>{L('Kerja siap!', 'All done!')}</h2>
      {starRow(stars, 'kc-bigstars')}
      <p>{stars === 3 ? L('Tiada kesilapan langsung. Hebat!', 'No mistakes at all. Brilliant!') : L('Bagus! Main lagi untuk lebih banyak bintang.', 'Well done! Play again for more stars.')}</p>
      {level < 3 && <button type="button" className="kc-go" onClick={() => begin((level + 1) as Level)}>{L(`Cuba Tahap ${level + 1}`, `Try Level ${level + 1}`)}</button>}
      <button type="button" className={level < 3 ? 'kc-soft' : 'kc-go'} onClick={() => begin(level)}>{L('Main lagi', 'Play again')}</button>
      <Link href={home} className="kc-soft">{L('Kembali', 'Go back')}</Link>
    </div>
  </div>;

  if (!round) return null;
  const p: Play<R> = {
    round, index, level, done, misses, lang, L,
    win: (text) => { if (done) return; mark(true); setTalk({ text, clue: false }); setDone(true); },
    slip: (text) => { if (done) return; mark(false); setMisses((n) => n + 1); setTalk({ text, clue: true }); },
    say: (text) => { if (!done) setTalk(text && { text, clue: false }); },
  };
  return <div ref={shell} className={wrap} data-game-phase="playing" data-round={round.kind} data-done={done || undefined} lang={lang}>
    {top(<span>{index + 1}/{visit.length}</span>)}
    <div className="kc-body">
      <div className="kc-talk">{helper}<div ref={bubble} tabIndex={-1} className="kc-say" aria-live="polite"><p className={talk?.clue ? 'kc-hint' : undefined}>{(talk?.text ?? ask(round))[lang]}</p></div></div>
      <Board key={`${turn}-${index}`} p={p} />
      {done && <button ref={forward} type="button" className="kc-go t2-next" onClick={next}>{index < visit.length - 1 ? L('Seterusnya', 'Next') : L('Lihat bintang', 'See my stars')}</button>}
    </div>
  </div>;
}

/**
 * Things to drag into places. Works three ways: drag it there, tap it and then tap the place, or use the keyboard.
 * With `onTap` a plain tap acts at once instead of picking the thing up.
 */
export function useCarry(onDrop: (item: string, zone: string) => void, { onTap }: { onTap?: (item: string) => void } = {}) {
  const [held, setHeld] = useState<string | null>(null);
  const drag = useRef<{ id: string; x: number; y: number; el: HTMLElement; moved: boolean } | null>(null), moved = useRef(false);
  const stop = () => { const d = drag.current; if (d) { d.el.style.translate = ''; d.el.classList.remove('t2-flying'); } drag.current = null; return d; };
  const item = (id: string, className = '') => ({
    type: 'button' as const, 'data-item': id, className: `t2-item ${className}${held === id ? ' t2-held' : ''}`, 'aria-pressed': onTap ? undefined : held === id,
    onPointerDown: (e: PointerEvent<HTMLButtonElement>) => { moved.current = false; drag.current = { id, x: e.clientX, y: e.clientY, el: e.currentTarget, moved: false }; e.currentTarget.setPointerCapture(e.pointerId); },
    onPointerMove: (e: PointerEvent<HTMLButtonElement>) => {
      const d = drag.current; if (!d || d.id !== id) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.moved && Math.hypot(dx, dy) < 7) return;
      if (!d.moved) { d.moved = true; d.el.classList.add('t2-flying'); }
      d.el.style.translate = `${dx}px ${dy}px`;
    },
    onPointerUp: (e: PointerEvent<HTMLButtonElement>) => {
      const d = stop(); if (!d?.moved) return;
      moved.current = true; setHeld(null);
      const zone = document.elementsFromPoint(e.clientX, e.clientY).map((x) => (d.el.contains(x) ? undefined : x.closest<HTMLElement>('[data-zone]')?.dataset.zone)).find(Boolean);
      if (zone) onDrop(id, zone);
    },
    onPointerCancel: () => { stop(); },
    onClick: () => { if (moved.current) { moved.current = false; return; } if (onTap) onTap(id); else setHeld(held === id ? null : id); },
  });
  /** Put inside a place (which needs data-zone): while something is held, tapping the place drops it there. */
  const here = (zone: string, label: string) => held !== null && <button type="button" className="t2-here" aria-label={label} onClick={() => { const h = held; setHeld(null); onDrop(h, zone); }} />;
  return { held, item, here };
}

/** A handle on a track. Pull it, tap the track, or use the arrow keys. */
export function Pull({ value, min = 0, max, step = 1, onChange, onEnd, label, text, upright = false, disabled = false, children, className = '' }: { value: number; min?: number; max: number; step?: number; onChange: (n: number) => void; /** The handle was let go here (or moved here by a key). */ onEnd?: (n: number) => void; label: string; text: string; upright?: boolean; disabled?: boolean; children?: ReactNode; className?: string }) {
  const track = useRef<HTMLDivElement>(null), pulling = useRef(false), last = useRef(value);
  const at = (value - min) / (max - min);
  const go = (n: number) => { const v = Math.min(max, Math.max(min, Math.round((n - min) / step) * step + min)); last.current = v; if (v !== value) onChange(v); return v; };
  const pull = (e: PointerEvent) => { const b = track.current!.getBoundingClientRect(); go(min + (max - min) * (upright ? (b.bottom - e.clientY) / b.height : (e.clientX - b.left) / b.width)); };
  const keys = (e: KeyboardEvent) => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d && !disabled) { e.preventDefault(); const v = go(value + d * step); if (v !== value) onEnd?.(v); } };
  return <div ref={track} className={`t2-pull${upright ? ' t2-up' : ''} ${className}`} style={{ '--at': at } as CSSProperties}
    onPointerDown={(e) => { if (disabled) return; pulling.current = true; e.currentTarget.setPointerCapture(e.pointerId); pull(e); }} onPointerMove={(e) => { if (pulling.current && !disabled) pull(e); }}
    onPointerUp={() => { if (pulling.current) { pulling.current = false; onEnd?.(last.current); } }} onPointerCancel={() => { pulling.current = false; }}>
    {children}
    <div className="t2-grip" role="slider" tabIndex={disabled ? -1 : 0} aria-disabled={disabled || undefined} aria-label={label} aria-orientation={upright ? 'vertical' : 'horizontal'} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} aria-valuetext={text} onKeyDown={keys}><i /></div>
  </div>;
}

/** A big number pad. */
export function Pad({ digits = 3, onOk, L }: { digits?: number; onOk: (n: number) => void; L: (ms: string, en: string) => string }) {
  const [text, setText] = useState(''), [sent, setSent] = useState(false); // after an answer the next digit starts a new number
  const type = (n: number) => { setText(sent || text.length >= digits || text === '0' ? String(n) : text + n); setSent(false); };
  return <div className="t2-pad">
    <output aria-label={L('Jawapan kamu', 'Your answer')}>{text || '?'}</output>
    <div>{[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => <button key={n} type="button" onClick={() => type(n)}>{n}</button>)}
      <button type="button" className="t2-rub" aria-label={L('Padam', 'Rub out')} onClick={() => { setText(text.slice(0, -1)); setSent(false); }}>⌫</button>
      <button type="button" className="t2-ok" disabled={!text} onClick={() => { setSent(true); onOk(+text); }}>{L('Hantar', 'Send')}</button></div>
  </div>;
}
