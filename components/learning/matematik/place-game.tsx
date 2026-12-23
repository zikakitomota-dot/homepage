'use client';

// The frame shared by the newer Pulau Nombor places: pick a level, play five rounds, see the stars.
// Each place brings its own scene, and the frame keeps score, speaks through the guide and saves progress.
import Link from 'next/link';
import { useEffect, useRef, useState, type ComponentType, type ReactElement, type ReactNode } from 'react';
import { matematikPath, readMatematikProgress, recordTrip, starsFor, type BusLevel, type MatematikProgress, type PlaceId } from '@/lib/learning/matematik';
import { bi, type Bi, type Lang } from '@/lib/learning/lang';
import { Guide, Star } from './art';
import { useLang } from '../lang';
import './pulau-nombor.css';
import './place-games.css';

export type RoundBase = { kind: string; code: string };
export type SceneProps<R extends RoundBase> = {
  round: R; lang: Lang; L: (ms: string, en: string) => string;
  /** The round has been answered. */ right: boolean;
  /** Wrong tries so far in this round. */ slips: number;
  win: () => void; slip: (hint: Bi, key?: string | number) => void;
  /** Answer by picking one thing. A thing that was already wrong does nothing. */
  choose: (key: string | number, ok: boolean, hint: Bi) => void;
  /** Class for a picked thing: right, wrong or nothing. */
  mark: (key: string | number, ok: boolean) => string;
  /** Lays out the picture and, under the guide, the controls. */
  frame: (scene: ReactNode, controls?: ReactNode) => ReactElement;
};
type Level = { level: BusLevel; name: Bi; detail: Bi; standards: string[] };
type Props<R extends RoundBase> = {
  place: PlaceId; name: Bi; hello: Bi; done: Bi; levels: readonly Level[]; look: string;
  visit: (level: BusLevel) => R[]; prompt: (r: R) => Bi; fact: (r: R) => Bi;
  Scene: ComponentType<SceneProps<R>>; Sticker: ComponentType;
};
const PRAISE = bi('Betul!', 'Correct!');

export function PlaceGame<R extends RoundBase>({ place, name, hello, done, levels, look, visit: makeVisit, prompt, fact, Scene, Sticker }: Props<R>) {
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const [stage, setStage] = useState<'pick' | 'play' | 'done'>('pick');
  const [level, setLevel] = useState<BusLevel>(1);
  const [visit, setVisit] = useState<R[]>([]);
  const [game, setGame] = useState(0);
  const [index, setIndex] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [slips, setSlips] = useState(0);
  const [right, setRight] = useState(false);
  const [hint, setHint] = useState<Bi | null>(null);
  const [answers, setAnswers] = useState<{ code: string; correct: boolean }[]>([]);
  const [stars, setStars] = useState(0);
  const [progress, setProgress] = useState<MatematikProgress | null>(null);
  const shell = useRef<HTMLDivElement>(null), bubble = useRef<HTMLDivElement>(null), forward = useRef<HTMLButtonElement>(null), heading = useRef<HTMLHeadingElement>(null);
  const round = visit[index];

  useEffect(() => { setProgress(readMatematikProgress()); }, [stage]);
  // The button a child has just used is gone, so move focus to what comes next and bring the new picture into view.
  useEffect(() => {
    if (stage === 'pick') return;
    (stage === 'done' ? heading : bubble).current?.focus({ preventScroll: true });
    if ((shell.current?.getBoundingClientRect().top ?? 0) < 0) shell.current?.scrollIntoView({ block: 'start' });
  }, [stage, index, visit]);
  useEffect(() => { if (right) forward.current?.focus({ preventScroll: true }); }, [right]);

  const load = (i: number) => { setIndex(i); setWrong([]); setSlips(0); setRight(false); setHint(null); };
  const begin = (l: BusLevel) => { setLevel(l); setGame((n) => n + 1); setVisit(makeVisit(l)); setAnswers([]); setStage('play'); load(0); };
  const slip = (text: Bi, key?: string | number) => { if (right) return; setSlips((n) => n + 1); setAnswers((a) => [...a, { code: round.code, correct: false }]); if (key !== undefined) setWrong((w) => [...w, String(key)]); setHint(text); };
  const win = () => { if (right) return; setAnswers((a) => [...a, { code: round.code, correct: true }]); setRight(true); };
  const choose = (key: string | number, ok: boolean, text: Bi) => { if (right || wrong.includes(String(key))) return; if (ok) win(); else slip(text, key); };
  const mark = (key: string | number, ok: boolean) => (right && ok ? ' pn-yes' : wrong.includes(String(key)) ? ' pn-wrong' : '');
  const next = () => {
    if (index < visit.length - 1) { load(index + 1); return; }
    const s = starsFor(answers.filter((a) => !a.correct).length);
    recordTrip(place, level, s, answers); setStars(s); setStage('done');
  };
  const starRow = (n: number, className: string) => <span className={className} role="img" aria-label={L(`${n} bintang`, `${n} ${n === 1 ? 'star' : 'stars'}`)}>{[1, 2, 3].map((s) => <Star key={s} on={s <= n} />)}</span>;

  if (stage === 'pick') return <div className="pn pn-shell pn-game" data-game-phase="intro" lang={lang}>
    <div className="pn-top"><strong>{name[lang]}</strong><Link href={matematikPath} className="pn-chip pn-home">{L('Peta pulau', 'Island map')}</Link></div>
    <div className="pn-panel"><div className="pn-guide"><Guide /><div className="pn-say">{hello[lang]}</div></div></div>
    <div className="pn-levels">{levels.map((l) => <button key={l.level} type="button" className="pn-level" onClick={() => begin(l.level)}>
      <span className="pn-num">{l.level}</span><span><strong>{l.name[lang]}</strong><span>{l.detail[lang]}</span></span>{starRow(progress?.stars[place]?.[l.level] ?? 0, 'pn-stars')}
    </button>)}</div>
  </div>;

  if (stage === 'done') return <div ref={shell} className="pn pn-shell pn-game" data-game-phase="results" lang={lang}>
    <div className="pn-center">
      {starRow(stars, 'pn-bigstars')}
      <h2 ref={heading} tabIndex={-1}>{done[lang]}</h2>
      <p className="pn-muted">{stars === 3 ? L('Tiada kesilapan langsung. Hebat!', 'No mistakes at all. Brilliant!') : L('Bagus! Main lagi untuk dapat lebih banyak bintang.', 'Well done! Play again to earn more stars.')}</p>
      <Sticker />
      <button type="button" className="pn-btn pn-go" onClick={() => begin(level)}>{L('Main lagi', 'Play again')}</button>
      {level < 3 && <button type="button" className="pn-btn pn-go" onClick={() => begin((level + 1) as BusLevel)}>{L(`Cuba Tahap ${level + 1}`, `Try Level ${level + 1}`)}</button>}
      <Link href={matematikPath} className="pn-btn pn-soft pn-back">{L('Kembali ke peta', 'Back to the map')}</Link>
    </div>
  </div>;

  if (!round) return null;
  const frame = (scene: ReactNode, controls?: ReactNode) => <>
    <div className={`pn-shop pn-place ${look}`}>{scene}</div>
    <div className="pn-panel">
      <div className="pn-guide"><Guide /><div ref={bubble} tabIndex={-1} className="pn-say" aria-live="polite">{right ? PRAISE[lang] : <><span className="pn-ask">{prompt(round)[lang]}</span>{hint && <span className="pn-hint">{hint[lang]}</span>}</>}</div></div>
      {!right && controls}
      {right && <>
        <div className="pn-sum pn-longsum">{fact(round)[lang]}</div>
        <button ref={forward} type="button" className="pn-btn pn-go" onClick={next}>{index < visit.length - 1 ? L('Seterusnya', 'Next') : L('Lihat bintang', 'See my stars')}</button>
      </>}
      <div className="pn-progress" aria-hidden="true">{visit.map((_, i) => <i key={i} className={i < index ? 'pn-ok' : i === index ? 'pn-on' : ''} />)}</div>
    </div>
  </>;
  return <div ref={shell} className="pn pn-shell pn-game" data-game-phase="playing" data-round={round.kind} lang={lang}>
    <div className="pn-top"><strong>{name[lang]} · {L('Tahap', 'Level')} {level}</strong><span className="pn-chip">{index + 1}/{visit.length}</span></div>
    <Scene key={`${game}-${index}`} {...{ round, lang, L, right, slips, win, slip, choose, mark, frame }} />
  </div>;
}

/** Answer buttons in the panel. */
export function Choices<R extends RoundBase>({ items, answer, hint, scene, wide }: { items: { key: string | number; label: string }[]; answer: string | number; hint: Bi; scene: SceneProps<R>; wide?: boolean }) {
  return <div className={`pn-choices${wide ? ' pn-two' : ''}`}>{items.map((c) => <button key={c.key} type="button" className={`pn-btn${c.label.length > 7 ? ' pn-long' : ''}${scene.mark(c.key, c.key === answer)}`} aria-disabled={scene.mark(c.key, c.key === answer) === ' pn-wrong' || undefined} onClick={() => scene.choose(c.key, c.key === answer, hint)}>{c.label}</button>)}</div>;
}
