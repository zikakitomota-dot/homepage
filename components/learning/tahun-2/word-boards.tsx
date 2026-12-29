'use client';

// Hands-on boards shared by the two Tahun 2 language worlds: cards to drag or tap, a scene to arrange,
// a book to read, a sentence to mend, a word machine, verses and a clown to dress.
import { useEffect, useState, type ReactNode } from 'react';
import type { OrderRound, SortRound } from '@/lib/learning/play-rounds';
import { range } from '@/lib/learning/rand';
import type { ChainRound, DressRound, FixRound, GapRound, JoinRound, MakeRound, Outfit, PickRound, ReadRound, SceneRound, Slot, VerseRound, Voice, WordRound } from '@/lib/learning/word-rounds';
import { slotOf } from '@/lib/learning/big-top';
import { useBeat } from '../wobbly-hotel/use-beat';
import { useClips } from '../wobbly-hotel/use-clips';
import { ClothArt, Doll } from './doll';
import { Icon } from './icons';
import { useCarry, type Play } from './play';
import { Choose, OrderBoard, SortBoard } from './shared-boards';

export type LanguageRound = WordRound | SortRound | OrderRound;

/** Plays the clip when the round opens, and again on a tap. The words appear after a mistake, or if there is no sound. */
function Say({ say, p, secret = false }: { say: Voice; p: Play<never>; secret?: boolean }) {
  const { sound, play } = useClips();
  useEffect(() => { const t = setTimeout(() => play([say.src]), 350); return () => clearTimeout(t); }, [play, say.src]);
  const show = sound === 'error' || (!secret && (p.misses > 0 || p.done));
  return <div className="t2-say">
    <button type="button" onClick={() => play([say.src])} data-playing={sound === 'playing' || undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor" /><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>{p.L('Dengar', 'Listen')}</button>
    {show && <p>“{say.text}”</p>}
  </div>;
}

function PickBoard({ p }: { p: Play<PickRound> }) {
  const { round: r, done } = p, s = r.show, [icon, n] = s?.icon?.split('*') ?? [];
  const pics = r.options.every((x) => x.icon), long = r.options.some((x) => (x.text?.length ?? 0) > 13);
  const find = (id: string) => r.options.find((x) => x.id === id)!;
  return <>
    {r.say && <Say say={r.say} p={p as unknown as Play<never>} />}
    {s?.doll && <div className="t2-look"><Doll on={s.doll} /></div>}
    {icon && <div className="t2-look">{range(1, +(n ?? 1)).map((i) => <Icon key={i} id={icon} />)}</div>}
    {s?.text && <p className="t2-paper">{s.text}</p>}
    <Choose list={r.options.map((x) => x.id)} right={r.answer} done={done} className={pics ? 't2-pics' : long ? 't2-long' : 't2-wordy'} label={(id) => find(id).text ?? id} face={(id) => <>{find(id).icon && <Icon id={find(id).icon!} />}{find(id).text && <span>{find(id).text}</span>}</>} onRight={() => p.win(r.fact)} onWrong={() => p.slip(r.clue)} />
  </>;
}

/** Cards that act at once: a tap or a drop on the target tries the card. */
function useTry(p: Play<{ answer: string; clue: PickRound['clue']; fact: PickRound['fact'] } & { kind: string }>) {
  const [wrong, setWrong] = useState<string[]>([]), r = p.round;
  const put = (id: string) => { if (p.done || wrong.includes(id)) return; if (id === r.answer) p.win(r.fact); else { setWrong([...wrong, id]); p.slip(r.clue); } };
  const { item } = useCarry(put, { onTap: put });
  const cards = (options: readonly string[], className = '', face?: (x: string) => ReactNode) => !p.done && <div className={`t2-cards ${className}`}>{options.map((x) => <button key={x} {...item(x, wrong.includes(x) ? 'kc-wrong' : '')} disabled={wrong.includes(x)}>{face?.(x) ?? x}</button>)}</div>;
  return cards;
}

function GapBoard({ p }: { p: Play<GapRound> }) {
  const { round: r, done, L } = p, cards = useTry(p), split = r.answer.includes('-') && r.glue;
  const tail = /^[.,?!]/.test(r.after) || r.glue ? '' : ' ';
  return <>
    {r.say && <Say say={r.say} p={p as unknown as Play<never>} secret />}
    {r.icon && <div className="t2-look" data-many={(r.count ?? 1) > 3 || undefined}>{range(1, r.count ?? 1).map((i) => <Icon key={i} id={r.icon!} />)}</div>}
    <p className={`t2-gap${r.glue && r.say ? ' t2-bigword' : ''}`} data-zone="gap">{r.before}{r.before && !r.glue ? ' ' : ''}<b className={done ? 't2-filled' : undefined}>{done ? (split ? r.answer[0] : r.answer) : <span className="sr-only">{L('kosong', 'blank')}</span>}</b>{tail}{r.after}{split && <b className={done ? 't2-filled' : undefined}>{done ? 'e' : ''}</b>}</p>
    {cards(r.options, 't2-few')}
  </>;
}

function ChainBoard({ p }: { p: Play<ChainRound> }) {
  const { round: r, done } = p, [placed, setPlaced] = useState<number[]>([]);
  const put = (id: string) => {
    const i = +id; if (done || placed.includes(i)) return;
    if (r.mixed[i] !== r.words[placed.length]) { p.slip(r.clue); return; }
    const now = [...placed, i]; setPlaced(now);
    if (now.length === r.words.length) p.win(r.fact); else if (p.misses) p.say(null);
  };
  const { item } = useCarry(put, { onTap: put });
  return <>
    {r.say && <Say say={r.say} p={p as unknown as Play<never>} secret />}
    {r.doll ? <div className="t2-look"><Doll on={r.doll} /></div> : r.icon && <div className="t2-look"><Icon id={r.icon} /></div>}
    {r.show && <p className="t2-paper">{r.show}</p>}
    <div className={`t2-chain${r.glue ? ' t2-glue' : ''}`} data-zone="chain" data-done={done || undefined}>{r.words.map((w, i) => <span key={i} className={i < placed.length ? 't2-link' : i === placed.length ? 't2-next-link' : undefined}>{i < placed.length ? w : ''}</span>)}{r.end && <em>{r.end}</em>}</div>
    {!done && <div className={`t2-cards${r.glue ? ' t2-few' : ''}`}>{r.mixed.map((w, i) => !placed.includes(i) && <button key={i} {...item(String(i))}>{w}</button>)}</div>}
  </>;
}

const ZONES = ['on', 'in', 'under', 'left', 'right'] as const;
function SceneBoard({ p }: { p: Play<SceneRound> }) {
  const { round: r, L, done } = p, [at, setAt] = useState<Record<string, string>>({});
  const where = { on: L('atas kotak', 'on the box'), in: L('dalam kotak', 'in the box'), under: L('bawah meja', 'under the table'), left: L('kiri meja', 'left of the table'), right: L('kanan meja', 'right of the table') };
  const { item, here, held } = useCarry((thing, zone) => {
    if (done || at[thing]) return;
    const move = r.moves.find((m) => m.thing === thing);
    if (!move || (move.spot === 'next' ? zone !== 'left' && zone !== 'right' : zone !== move.spot)) { p.slip(r.clue); return; }
    const now = { ...at, [thing]: zone }; setAt(now);
    if (Object.keys(now).length === r.moves.length) p.win(r.fact); else p.say(null);
  });
  return <>
    {r.say && <Say say={r.say} p={p as unknown as Play<never>} />}
    <div className="t2-scene" data-held={held !== null || undefined}>
      <svg viewBox="0 0 300 200" aria-hidden="true"><path d="M0 168h300v32H0z" className="t2-floor" /><path d="M84 112h12v72H84zM204 112h12v72h-12z" fill="#7a4a22" /><rect x="70" y="102" width="160" height="13" rx="5" fill="#a8642f" /><path d="M112 52h76v50h-76z" fill="#e2b77c" /><path d="M118 58h64v44h-64z" fill="#a87a45" /><path d="M112 52l-10-9h20zM188 52l10-9h-20z" fill="#cf9f60" /></svg>
      {ZONES.map((z) => <div key={z} className={`t2-spot t2-spot-${z}`} data-zone={z}>{Object.keys(at).filter((t) => at[t] === z).map((t) => <Icon key={t} id={t} />)}{here(z, where[z])}</div>)}
    </div>
    {!done && <div className="t2-tray">{r.things.filter((t) => !at[t]).map((t) => <button key={t} {...item(t)}><Icon id={t} /><span>{t}</span></button>)}</div>}
  </>;
}

function ReadBoard({ p }: { p: Play<ReadRound> }) {
  const { round: r, done } = p, [wrong, setWrong] = useState<number[]>([]);
  return <>
    <article className="t2-book"><h3>{r.title}</h3>{r.lines.map((line, i) => r.line === undefined ? <p key={i}>{line}</p> : <button key={i} type="button" disabled={done || wrong.includes(i)} className={done && i === r.line ? 't2-found' : wrong.includes(i) ? 't2-dim' : undefined} onClick={() => { if (i === r.line) p.win(r.fact); else { setWrong([...wrong, i]); p.slip(r.clue); } }}>{line}</button>)}</article>
    {r.options && <Choose list={r.options} right={r.answer!} done={done} className="t2-long" face={(x) => x} onRight={() => p.win(r.fact)} onWrong={() => p.slip(r.clue)} />}
  </>;
}

function FixBoard({ p }: { p: Play<FixRound> }) {
  const { round: r, done, L } = p, [found, setFound] = useState(false), cards = useTry(p);
  return <>
    <p className="t2-fix" data-zone="fix">{r.parts.map((x, i) => i === r.bad && (found || done) ? <b key={i} className={done ? 't2-filled' : 't2-bad'}>{done ? r.answer : x}</b> : /^[.?!]$/.test(x) ? <span key={i}>{x}</span> : <button key={i} type="button" disabled={found || done} onClick={() => { if (i === r.bad) { setFound(true); p.say({ ms: 'Jumpa! Sekarang pilih yang betul.', en: 'You found it! Now pick the right one.' }); } else p.slip(r.clue); }}>{x}</button>)}</p>
    {found ? cards(r.options, 't2-few') : <p className="t2-tip">{L('Ketik satu bahagian.', 'Tap one part.')}</p>}
  </>;
}

function JoinBoard({ p }: { p: Play<JoinRound> }) {
  const { round: r, done, L } = p, cards = useTry(p), bare = (s: string) => s.replace('-', '');
  const socket = <b className={done ? 't2-filled' : undefined}>{done ? bare(r.answer) : '?'}</b>;
  return <>
    {r.icon && <div className="t2-look"><Icon id={r.icon} /></div>}
    {r.line.some(Boolean) && <p className="t2-paper">{r.line[0]} <u>{done ? r.result : '…'}</u>{/^[.,]/.test(r.line[1]) ? '' : ' '}{r.line[1]}</p>}
    <div className="t2-engine" data-zone="engine" data-done={done || undefined}><div>{r.side === 'pre' && socket}<i>{r.root}</i>{r.side === 'post' && socket}</div><output aria-label={L('Kata baharu', 'New word')}>{done ? <span className="t2-pop">{r.result}</span> : '…'}</output></div>
    {cards(r.options, 't2-few')}
  </>;
}

function VerseBoard({ p }: { p: Play<VerseRound> }) {
  const { round: r, done, L } = p, cards = useTry({ ...p, round: { ...r, answer: r.lines[r.gap] } });
  const line = (s: string) => { const cut = s.lastIndexOf(' ') + 1; return <>{s.slice(0, cut)}<mark>{s.slice(cut)}</mark></>; };
  return <>
    <ol className="t2-verse">{r.lines.map((s, i) => <li key={i} data-rhyme={r.rhyme[i]} data-zone={i === r.gap ? 'gap' : undefined} className={i === r.gap ? (done ? 't2-found' : 't2-hole') : undefined}><span>{i === r.gap && !done ? <span className="sr-only">{L('Baris yang hilang', 'The missing line')}</span> : line(s)}</span><i aria-hidden="true">{'ab'[r.rhyme[i]]}</i></li>)}</ol>
    {cards(r.options, 't2-lines')}
  </>;
}

function MakeBoard({ p }: { p: Play<MakeRound> }) {
  const { round: r, L, done } = p, beat = useBeat(), [got, setGot] = useState<(string | undefined)[]>(r.slots.map(() => undefined)), [open, setOpen] = useState<number>(0), [on, setOn] = useState(-1);
  const full = got.every(Boolean);
  // One beat for every word of the finished chant.
  const words = r.lines.map((parts) => parts.map((x) => (typeof x === 'number' ? got[x] ?? '' : x)).join(' ').split(' '));
  const total = words.flat().length;
  useEffect(() => { if (on < 0) return; const t = setTimeout(() => { if (on + 1 >= total) { setOn(-1); return; } beat(on % 4 === 3 ? 260 : 170); setOn(on + 1); }, 380); return () => clearTimeout(t); }, [on, total, beat]);
  return <>
    <div className="t2-book t2-own"><h3>{r.title}</h3>{r.lines.map((parts, i) => { const from = words.slice(0, i).flat().length; return <p key={i}>{on >= 0 ? words[i].map((w, k) => <span key={k} className={from + k === on ? 't2-beat' : undefined}>{w} </span>) : parts.map((x, k) => typeof x === 'string' ? <span key={k}>{x} </span> : <button key={k} type="button" disabled={done} className={got[x] ? 't2-set' : 't2-unset'} aria-pressed={open === x} aria-label={got[x] ?? L(`Pilihan ${x + 1}`, `Choice ${x + 1}`)} onClick={() => setOpen(x)}>{got[x] ?? '…'}</button>)}</p>; })}</div>
    {!done && <div className="t2-cards" key={open}>{r.slots[open].map((x) => <button key={x} type="button" className={`t2-item${got[open] === x ? ' t2-held' : ''}`} onClick={() => { const now = got.map((g, k) => (k === open ? x : g)); setGot(now); const next = now.findIndex((g) => !g); if (next >= 0) setOpen(next); }}>{x}</button>)}</div>}
    {!done && <button type="button" className="kc-go" disabled={!full} onClick={() => p.win(r.fact)}>{L('Siap!', 'It’s ready!')}</button>}
    {done && r.beat && <button type="button" className="kc-soft" disabled={on >= 0} onClick={() => { beat(170); setOn(0); }}>{L('Main dram', 'Play the drum')}</button>}
  </>;
}

const SLOTS: readonly Slot[] = ['head', 'body', 'legs', 'feet'];
function DressBoard({ p }: { p: Play<DressRound> }) {
  const { round: r, done } = p, [on, setOn] = useState<Outfit>({});
  const put = (id: string) => {
    if (done) return; const s = slotOf(id);
    if (r.wants[s] !== id) { p.slip(r.clue); return; }
    const now = { ...on, [s]: id }; setOn(now);
    if (SLOTS.every((k) => now[k] === r.wants[k])) p.win(r.fact); else if (p.misses) p.say(null);
  };
  const { item } = useCarry(put, { onTap: put });
  return <div className="t2-dressing">
    <div className="t2-look" data-zone="doll"><Doll on={on} /></div>
    <div className="t2-rail">{r.rail.filter((id) => on[slotOf(id)] !== id).map((id) => <button key={id} {...item(id)} aria-label={id} disabled={done}><ClothArt id={id} /></button>)}</div>
  </div>;
}

/** The right board for any round of the two language worlds. */
export function WordBoard({ p }: { p: Play<LanguageRound> }) {
  const as = <R,>() => p as unknown as Play<R>;
  switch (p.round.kind) {
    case 'sort': return <SortBoard p={as<SortRound>()} />;
    case 'order': return <OrderBoard p={as<OrderRound>()} />;
    case 'pick': return <PickBoard p={as<PickRound>()} />;
    case 'gap': return <GapBoard p={as<GapRound>()} />;
    case 'chain': return <ChainBoard p={as<ChainRound>()} />;
    case 'scene': return <SceneBoard p={as<SceneRound>()} />;
    case 'read': return <ReadBoard p={as<ReadRound>()} />;
    case 'fix': return <FixBoard p={as<FixRound>()} />;
    case 'join': return <JoinBoard p={as<JoinRound>()} />;
    case 'verse': return <VerseBoard p={as<VerseRound>()} />;
    case 'make': return <MakeBoard p={as<MakeRound>()} />;
    case 'dress': return <DressBoard p={as<DressRound>()} />;
  }
}
export const wordAsk = (r: LanguageRound) => r.ask;
