'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { alamPath, isAdiwira, laterSegments, missionStars, places, recordPlaceMission, type LaterPlaceId, type Tally } from '@/lib/learning/alam-manusia';
import type { Bi } from '@/lib/learning/lang';
import { useLang } from '../lang';
import { Adi, Badge, Stars } from './art';
import { useAlamProgress } from './kampung-map';
import './alam.css';
import './places.css';

/** What the four places opened last share: talking, scoring, saving and the frame around the game.
 * Each scored answer counts as right first time only if nothing silly happened on the way to it. */
export function useMission(place: LaterPlaceId, steps: number) {
  const lang = useLang();
  const segments = laterSegments[place];
  const fresh = () => Object.fromEntries(segments.map((s) => [s.id, { correct: 0, tries: 0 }])) as Record<string, Tally>;
  const [say, setSay] = useState<Bi>({ ms: '', en: '' });
  const [tally, setTally] = useState(fresh);
  const [mistakes, setMistakes] = useState(0);
  const [missed, setMissed] = useState(false);
  const [done, setDone] = useState(0);
  const [stars, setStars] = useState(0);
  const step = () => setDone((d) => d + 1);
  return {
    lang, segments, say, setSay, tally, done, steps, stars, step,
    L: (ms: string, en: string) => (lang === 'en' ? en : ms),
    tx: (b: Bi) => b[lang],
    begin: (words: Bi) => { setTally(fresh()); setMistakes(0); setMissed(false); setDone(0); setSay(words); },
    miss: (words: Bi) => { if (!missed) setMistakes((n) => n + 1); setMissed(true); setSay(words); },
    hit: (seg: string, words: Bi) => { setTally((t) => ({ ...t, [seg]: { correct: t[seg].correct + (missed ? 0 : 1), tries: t[seg].tries + 1 } })); setMissed(false); step(); setSay(words); },
    finish: () => { const s = missionStars(mistakes); setStars(s); recordPlaceMission(place, { stars: s, segments: tally }); },
  };
}
export type Mission = ReturnType<typeof useMission>;

const placeOf = (id: LaterPlaceId) => places.find((p) => p.id === id)!;
function Frame({ m, id, phase, seg, children }: { m: Mission; id: LaterPlaceId; phase: string; seg?: string; children: ReactNode }) {
  const p = placeOf(id);
  return <div className={`ka ka-shell ka-${id}`} data-game-phase={phase} data-segment={seg} lang={m.lang}><div className="ka-body">
    <div className="ka-top"><Adi size={40} /><strong>{m.L(p.name, p.nameEn)}</strong><Link href={alamPath} className="ka-chip">{m.L('Kampung Adiwira', 'Superhero Village')}</Link></div>
    {children}
  </div></div>;
}

export function Intro({ m, id, words, onStart }: { m: Mission; id: LaterPlaceId; words: Bi; onStart: () => void }) {
  const mine = useAlamProgress()?.[id];
  return <Frame m={m} id={id} phase="intro">
    <p className="ka-say">{m.tx(words)}</p>
    <ol className="ka-plan">{m.segments.map((s, n) => <li key={s.id}><span className="ka-num">{n + 1}</span><span><strong>{m.tx(s.name)}</strong><small>{s.standards.join(', ')}</small></span></li>)}</ol>
    {!!mine?.missions && <p className="ka-muted">{m.L(`Kamu sudah menyiapkan ${mine.missions} misi. Bintang terbaik: ${mine.bestStars}.`, `You have finished ${mine.missions} ${mine.missions === 1 ? 'mission' : 'missions'}. Best stars: ${mine.bestStars}.`)}</p>}
    <button type="button" className="ka-go" onClick={onStart}>{m.L('Mula misi', 'Start the mission')}</button>
  </Frame>;
}

/** One screen of the game: the progress bar, the part's name, what Adi says, then the toy itself. */
export function Play({ m, id, seg, label, children }: { m: Mission; id: LaterPlaceId; seg: string; label?: Bi; children: ReactNode }) {
  const at = m.segments.findIndex((s) => s.id === seg);
  return <Frame m={m} id={id} phase="playing" seg={seg}>
    <div className="ka-bar" aria-hidden="true"><span style={{ width: `${(Math.min(m.done, m.steps) / m.steps) * 100}%` }} /></div>
    <p className="ka-seg">{m.L(`Bahagian ${at + 1}/${m.segments.length}`, `Part ${at + 1}/${m.segments.length}`)} · {m.tx(label ?? m.segments[at].name)}</p>
    <p className="ka-say" aria-live="polite">{m.tx(m.say)}</p>
    {children}
  </Frame>;
}

export const Next = ({ m, onClick, last }: { m: Mission; onClick: () => void; last?: boolean }) => <button type="button" className="ka-go" onClick={onClick}>{last ? m.L('Tamat misi', 'Finish the mission') : m.L('Seterusnya', 'Next')}</button>;

/** A short question. Wrong answers stay marked, so the child can only move closer. Give it a key per question. */
export function Ask({ m, seg, ask, choices, answer, right, silly, onDone, last }: { m: Mission; seg: string; ask: Bi; choices: readonly Bi[]; answer: Bi; right: Bi; silly: (wrong: Bi) => Bi; onDone: () => void; last?: boolean }) {
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const tap = (c: Bi) => {
    if (solved || wrong.includes(c.ms)) return;
    if (c.ms === answer.ms) { setSolved(true); m.hit(seg, right); } else { setWrong((w) => [...w, c.ms]); m.miss(silly(c)); }
  };
  return <><p className="ka-q">{m.tx(ask)}</p>
    <div className="ka-choices">{choices.map((c) => <button key={c.ms} type="button" className={`ka-btn ${solved && c.ms === answer.ms ? 'ka-right' : wrong.includes(c.ms) ? 'ka-wrong' : ''}`} aria-pressed={solved && c.ms === answer.ms} onClick={() => tap(c)}>{m.tx(c)}</button>)}</div>
    {solved && <Next m={m} onClick={onDone} last={last} />}</>;
}

export function Results({ m, id, again, tryIt, children }: { m: Mission; id: LaterPlaceId; again: () => void; tryIt: Bi; children?: ReactNode }) {
  const p = placeOf(id), all = isAdiwira(useAlamProgress());
  return <Frame m={m} id={id} phase="results">
    <div className="ka-center">
      <Badge id={id} on size={84} />
      <h2>{m.L(`Lencana ${p.name} diperoleh!`, `${p.nameEn} badge earned!`)}</h2>
      <Stars stars={m.stars} label={m.L(`${m.stars} bintang`, `${m.stars} ${m.stars === 1 ? 'star' : 'stars'}`)} />
      {all && <p className="ka-hero">{m.L('Enam lencana lengkap. Kamu adiwira cilik!', 'All six badges. You are a little superhero!')}</p>}
      <ul className="ka-summary">{m.segments.filter((s) => !s.free).map((s) => <li key={s.id}><strong>{m.tx(s.name)}</strong> {m.L(`${m.tally[s.id].correct}/${m.tally[s.id].tries} betul pada cubaan pertama`, `${m.tally[s.id].correct}/${m.tally[s.id].tries} right first time`)}</li>)}</ul>
      {children}
      <p className="ka-muted">{m.tx(tryIt)}</p>
      <div className="ka-row"><button type="button" className="ka-go" onClick={again}>{m.L('Misi baharu', 'New mission')}</button><Link href={alamPath} className="ka-ghost">{m.L('Kembali ke kampung', 'Back to the village')}</Link></div>
    </div>
  </Frame>;
}
