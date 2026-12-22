'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { matematikPath, readMatematikProgress, recordTrip, starsFor, type MatematikProgress } from '@/lib/learning/matematik';
import { COUNTER, goodsName, money, pasarFact, pasarHint, pasarLevels, pasarPrompt, pasarVisit, pieceName, purse, total, type PasarLevel, type PasarRound, type Piece, type Side } from '@/lib/learning/pasar-malam';
import type { Bi } from '@/lib/learning/lang';
import { Guide, Star } from './art';
import { GoodsArt, MoneyArt, PasarSticker } from './pasar-art';
import { useLang } from '../lang';
import './pulau-nombor.css';

type Stage = 'pick' | 'play' | 'done';
const PRAISE: Bi = { ms: 'Betul!', en: 'Correct!' };

/** Pasar Malam: know and count ringgit and sen, pay the exact price, swap money, then compare two purses. */
export function PasarMalamGame() {
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const [stage, setStage] = useState<Stage>('pick');
  const [level, setLevel] = useState<PasarLevel>(1);
  const [visit, setVisit] = useState<PasarRound[]>([]);
  const [index, setIndex] = useState(0);
  const [paid, setPaid] = useState<Piece[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const [slips, setSlips] = useState(0);
  const [right, setRight] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [answers, setAnswers] = useState<{ code: string; correct: boolean }[]>([]);
  const [say, setSay] = useState<Bi>({ ms: '', en: '' });
  const [stars, setStars] = useState(0);
  const [progress, setProgress] = useState<MatematikProgress | null>(null);
  const forward = useRef<HTMLButtonElement>(null);
  const round = visit[index];

  useEffect(() => { setProgress(readMatematikProgress()); }, [stage]);
  // The button a child has just used may be gone, so move focus on to the next one.
  useEffect(() => { if (right) forward.current?.focus({ preventScroll: true }); }, [right]);

  const load = (v: PasarRound[], i: number) => { setIndex(i); setPaid([]); setWrong([]); setSlips(0); setRight(false); setSay(pasarPrompt(v[i])); };
  const begin = (l: PasarLevel) => { const v = pasarVisit(l); setLevel(l); setVisit(v); setMistakes(0); setAnswers([]); setStage('play'); load(v, 0); };
  const slip = (key?: string) => {
    setMistakes((n) => n + 1); setSlips((n) => n + 1); setAnswers((a) => [...a, { code: round.code, correct: false }]);
    if (key) setWrong((w) => [...w, key]);
    setSay(pasarHint(round, total(paid)));
  };
  const win = () => { setAnswers((a) => [...a, { code: round.code, correct: true }]); setRight(true); setWrong([]); setSay(PRAISE); };
  const choose = (value: number | Side, answer: number | Side) => { if (right || wrong.includes(String(value))) return; if (value === answer) win(); else slip(String(value)); };
  const next = () => {
    if (index < visit.length - 1) { load(visit, index + 1); return; }
    const s = starsFor(mistakes);
    recordTrip('pasar', level, s, answers); setStars(s); setStage('done');
  };
  const starLabel = (n: number) => L(`${n} bintang`, `${n} ${n === 1 ? 'star' : 'stars'}`);

  if (stage === 'pick') return <div className="pn pn-shell pn-game" data-game-phase="intro" lang={lang}>
    <div className="pn-top"><strong>{L('Pasar Malam', 'Night Market')}</strong><Link href={matematikPath} className="pn-chip">{L('Peta pulau', 'Island map')}</Link></div>
    <div className="pn-panel"><div className="pn-guide"><Guide /><div className="pn-say">{L('Selamat datang ke pasar malam! Pilih tahap.', 'Welcome to the night market! Pick a level.')}</div></div></div>
    <div className="pn-levels">{pasarLevels.map((l) => {
      const got = progress?.stars.pasar?.[l.level] ?? 0;
      return <button key={l.level} type="button" className="pn-level" onClick={() => begin(l.level)}>
        <span className="pn-num">{l.level}</span>
        <span><strong>{l.name[lang]}</strong><span>{l.detail[lang]}</span></span>
        <span className="pn-stars" role="img" aria-label={starLabel(got)}>{[1, 2, 3].map((s) => <Star key={s} on={s <= got} />)}</span>
      </button>;
    })}</div>
  </div>;

  if (stage === 'done') return <div className="pn pn-shell pn-game" data-game-phase="results" lang={lang}>
    <div className="pn-center" role="status">
      <div className="pn-bigstars" role="img" aria-label={starLabel(stars)}>{[1, 2, 3].map((s) => <Star key={s} on={s <= stars} />)}</div>
      <h2>{L('Selesai membeli-belah!', 'Shopping done!')}</h2>
      <p className="pn-muted">{stars === 3 ? L('Tiada kesilapan langsung. Hebat!', 'No mistakes at all. Brilliant!') : L('Bagus! Main lagi untuk dapat lebih banyak bintang.', 'Well done! Play again to earn more stars.')}</p>
      <PasarSticker />
      <button type="button" className="pn-btn pn-go" onClick={() => begin(level)}>{L('Main lagi', 'Play again')}</button>
      {level < 3 && <button type="button" className="pn-btn pn-go" onClick={() => begin((level + 1) as PasarLevel)}>{L(`Cuba Tahap ${level + 1}`, `Try Level ${level + 1}`)}</button>}
      <Link href={matematikPath} className="pn-btn pn-soft" style={{ display: 'grid', placeItems: 'center', textDecoration: 'none', maxWidth: 340, width: '100%', marginTop: 12 }}>{L('Kembali ke peta', 'Back to the map')}</Link>
    </div>
  </div>;

  if (!round) return null;
  const mark = (value: string, answer: string) => (right && value === answer ? ' pn-yes' : wrong.includes(value) ? ' pn-wrong' : '');
  const paying = round.kind === 'bayar' || round.kind === 'tukar';
  const add = (p: Piece) => { if (!right && paid.length < COUNTER) setPaid([...paid, p].sort((a, b) => b - a)); };
  const take = (i: number) => { if (!right) setPaid(paid.filter((_, n) => n !== i)); };
  const sideName = { left: 'Aina', right: 'Daniel' } as const;

  return <div className="pn pn-shell pn-game" data-game-phase="playing" data-round={round.kind} data-target={paying ? round.answer : undefined} lang={lang}>
    <div className="pn-top"><strong>{L(`Pasar Malam · Tahap ${level}`, `Night Market · Level ${level}`)}</strong><span className="pn-chip">{index + 1}/{visit.length}</span></div>
    <div className="pn-shop pn-night">
      <div className="pn-bulbs" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div>
      <div className="pn-counter">
        {round.kind === 'kenal' && <div className="pn-cash">{round.options.map((p) => <button key={p} type="button" className={`pn-piece${mark(String(p), String(round.piece))}`} aria-label={pieceName(p)} disabled={right || wrong.includes(String(p))} onClick={() => choose(p, round.piece)}><MoneyArt value={p} /></button>)}</div>}
        {round.kind === 'kira' && <div className="pn-cash">{round.shown.map((p, i) => <span key={i} className="pn-piece" role="img" aria-label={pieceName(p)}><MoneyArt value={p} /></span>)}</div>}
        {paying && <>
          {round.kind === 'bayar'
            ? <div className="pn-tag"><GoodsArt id={round.item} /><span>{goodsName(round.item)[lang]}</span><b>{money(round.answer, round.unit)}</b></div>
            : <div className="pn-tag"><span className="pn-piece" role="img" aria-label={pieceName(round.piece)}><MoneyArt value={round.piece} /></span><b aria-hidden="true">=</b></div>}
          <div className="pn-cash pn-mat">{paid.length ? paid.map((p, i) => <button key={i} type="button" className="pn-piece" aria-label={L(`Ambil balik ${pieceName(p)}`, `Take back ${pieceName(p)}`)} disabled={right} onClick={() => take(i)}><MoneyArt value={p} /></button>) : <p>{L('Letak wang di sini.', 'Put the money here.')}</p>}</div>
        </>}
        {round.kind === 'banding' && <div className="pn-purses">{(['left', 'right'] as const).map((side) => <button key={side} type="button" className={`pn-purse${mark(side, round.answer)}${right && round.answer === 'same' ? ' pn-yes' : ''}`} aria-label={`${sideName[side]}: ${round[side].map(pieceName).join(', ')}`} disabled={right || wrong.includes(side)} onClick={() => choose(side, round.answer)}>
          <b>{sideName[side]}</b><span className="pn-cash">{round[side].map((p, i) => <span key={i} className="pn-piece"><MoneyArt value={p} /></span>)}</span>{right && <em>{money(total(round[side]), round.unit)}</em>}
        </button>)}</div>}
      </div>
    </div>
    <div className="pn-panel">
      <div className="pn-guide"><Guide /><div className="pn-say" aria-live="polite">{slips > 0 && !right && <span style={{ display: 'block' }}>{pasarPrompt(round)[lang]}</span>}{say[lang]}</div></div>
      {!right && paying && <>
        <div className="pn-wallet" role="group" aria-label={L('Dompet', 'Purse')}>{purse(round).map((p) => <button key={p} type="button" className="pn-btn" aria-label={L(`Tambah ${pieceName(p)}`, `Add ${pieceName(p)}`)} disabled={paid.length >= COUNTER} onClick={() => add(p)}><MoneyArt value={p} /></button>)}</div>
        <button type="button" className="pn-btn pn-go" disabled={!paid.length} onClick={() => (total(paid) === round.answer ? win() : slip())}>{L('Siap', 'Done')}</button>
      </>}
      {!right && round.kind === 'kira' && <div className="pn-choices">{round.choices.map((n) => <button key={n} type="button" className={`pn-btn${mark(String(n), String(round.answer))}`} disabled={wrong.includes(String(n))} onClick={() => choose(n, round.answer)}>{money(n, round.unit)}</button>)}</div>}
      {!right && round.kind === 'banding' && <button type="button" className={`pn-btn pn-same${mark('same', round.answer)}`} disabled={wrong.includes('same')} onClick={() => choose('same', round.answer)}>{L('Sama nilai', 'The same value')}</button>}
      {right && <>
        <div className="pn-sum pn-longsum">{pasarFact(round, paid)[lang]}</div>
        <button ref={forward} type="button" className="pn-btn pn-go" onClick={next}>{index < visit.length - 1 ? L('Seterusnya', 'Next') : L('Lihat bintang', 'See my stars')}</button>
      </>}
      <div className="pn-progress" aria-hidden="true">{visit.map((_, i) => <i key={i} className={i < index ? 'pn-ok' : i === index ? 'pn-on' : ''} />)}</div>
    </div>
  </div>;
}
