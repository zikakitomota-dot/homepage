'use client';

// Hands-on boards shared by the Tahun 2 Moral and PE/Health worlds.
import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import type { GiveRound, JarRound, PackRound, SpotRound, StoryRound, WipeRound } from '@/lib/learning/act-rounds';
import { Icon } from './icons';
import { useCarry, type Play } from './play';
import { Choose } from './shared-boards';

export type Mood = 'biasa' | 'gembira' | 'sedih';
export type Face = (who: string, mood: Mood) => ReactNode;

/** A small story: pick what to do, and watch the face change with what happens next. */
export function StoryBoard({ p, face, pose }: { p: Play<StoryRound>; face: Face; pose?: (id: string) => ReactNode }) {
  const { round: r, lang, done, misses } = p;
  const mood: Mood = done ? 'gembira' : misses ? 'sedih' : 'biasa';
  const text = (id: string) => r.options.find((o) => o.id === id)!;
  return <>
    <div className="t2-tale" data-mood={mood}><div>{r.pose && pose ? pose(r.pose) : face(r.who, mood)}</div><div><p>{r.story[lang]}</p>{r.show && <span>{r.show.map((x, i) => <Icon key={i} id={x} />)}</span>}</div></div>
    <Choose list={r.options.map((o) => o.id)} right={r.answer} done={done} className="t2-says" face={(id) => text(id).text[lang]} onRight={() => p.win(r.fact)} onWrong={(id) => p.slip(text(id).after)} />
  </>;
}

/** Tap every thing that belongs to the question. */
export function SpotBoard({ p }: { p: Play<SpotRound> }) {
  const { round: r, lang, L, done } = p, [found, setFound] = useState<string[]>([]);
  const all = r.items.filter((x) => x.hit).length;
  const tap = (id: string) => {
    const x = r.items.find((i) => i.id === id)!;
    if (!x.hit) { p.slip(r.miss); return; }
    const now = [...found, id]; setFound(now);
    if (now.length === all) p.win(r.fact); else p.say(null);
  };
  return <div className={`t2-spots t2-${r.look}`} data-n={r.items.length} data-done={done || undefined}>
    {r.items.map((x) => { const got = found.includes(x.id); return <button key={x.id} type="button" data-spot={x.id} data-loud={(r.look === 'senyap' && x.hit && !got) || undefined} aria-pressed={got} disabled={got || done} onClick={() => tap(x.id)}><Icon id={x.icon} /><span>{x.name[lang]}</span>{got && <i aria-hidden="true">{r.look === 'senyap' ? 'zzz' : '!'}</i>}</button>; })}
    <output>{L(`Jumpa ${found.length} daripada ${all}`, `Found ${found.length} of ${all}`)}</output>
  </div>;
}

/** Fill a bag or basket that only holds three things. */
export function PackBoard({ p }: { p: Play<PackRound> }) {
  const { round: r, lang, L, done } = p, [bag, setBag] = useState<string[]>([]), room = r.need.length;
  const add = (id: string) => { if (done || bag.includes(id) || bag.length === room) return; p.say(null); setBag([...bag, id]); };
  const { item } = useCarry((id, zone) => { if (zone === 'beg') add(id); }, { onTap: add });
  const thing = (id: string) => r.shelf.find((x) => x.id === id)!;
  const go = () => { const odd = bag.find((id) => !r.need.includes(id)); if (odd) p.slip({ ms: `Perlukah ${thing(odd).name.ms} sekarang? Baca cerita semula.`, en: `Is the ${thing(odd).name.en} needed now? Read the story again.` }); else p.win(r.fact); };
  return <>
    <p className="t2-note">{r.story[lang]}</p>
    <div className="t2-tray t2-three">{r.shelf.filter((x) => !bag.includes(x.id)).map((x) => <button key={x.id} {...item(x.id)} disabled={bag.length === room}><Icon id={x.icon} /><span>{x.name[lang]}</span></button>)}</div>
    <div className={`t2-bag t2-${r.look}`} data-zone="beg" role="group" aria-label={L('Barang yang dipilih', 'Things you picked')}>{Array.from({ length: room }, (_, i) => bag[i] ? <button key={bag[i]} type="button" data-out={bag[i]} disabled={done} aria-label={L(`Keluarkan ${thing(bag[i]).name.ms}`, `Take out the ${thing(bag[i]).name.en}`)} onClick={() => { p.say(null); setBag(bag.filter((x) => x !== bag[i])); }}><Icon id={thing(bag[i]).icon} /><span>{thing(bag[i]).name[lang]}</span></button> : <i key={i} />)}</div>
    {!done && <button type="button" className="kc-go" disabled={bag.length < room} onClick={go}>{r.look === 'bakul' ? L('Bayar', 'Pay') : L('Zip beg', 'Zip the bag')}</button>}
  </>;
}

/** Rub the dirt away. Every spot needs two passes; a key press cleans one spot. */
export function WipeBoard({ p }: { p: Play<WipeRound> }) {
  const { round: r, L, done } = p, [dirt, setDirt] = useState<number[]>(() => Array.from({ length: 12 }, (_, i) => (r.spots.includes(i) ? 2 : 0)));
  const now = useRef(dirt), rub = useRef<{ at: number; x: number; y: number } | null>(null);
  const clean = (i: number, by: number) => {
    if (!now.current[i]) return;
    now.current = now.current.map((n, k) => (k === i ? Math.max(0, n - by) : n)); setDirt(now.current);
    if (!now.current.some(Boolean)) p.win(r.fact);
  };
  const over = (e: PointerEvent) => {
    const el = document.elementsFromPoint(e.clientX, e.clientY).find((x) => x instanceof HTMLElement && x.dataset.wipe) as HTMLElement | undefined, at = el ? +el.dataset.wipe! : -1, was = rub.current;
    if (!was || at < 0) return;
    if (at !== was.at || Math.hypot(e.clientX - was.x, e.clientY - was.y) > 26) { rub.current = { at, x: e.clientX, y: e.clientY }; clean(at, 1); }
  };
  return <div className={`t2-wipe t2-${r.look}`} data-done={done || undefined}
    onPointerDown={(e) => { rub.current = { at: -1, x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); over(e); }} onPointerMove={over} onPointerUp={() => { rub.current = null; }} onPointerCancel={() => { rub.current = null; }}>
    {dirt.map((n, i) => <button key={i} type="button" data-wipe={i} data-dirt={n} tabIndex={n ? 0 : -1} aria-label={n ? L('Gosok di sini', 'Rub here') : L('Sudah bersih', 'Already clean')} onClick={(e) => { if (e.detail === 0) clean(i, 2); }}>{n > 0 && (r.look === 'tangan' ? <Icon id="kuman" /> : <i />)}</button>)}
  </div>;
}

/** Give everyone the one thing they need. */
export function GiveBoard({ p, face }: { p: Play<GiveRound>; face: Face }) {
  const { round: r, lang, L } = p, [given, setGiven] = useState<string[]>([]);
  const { item, here } = useCarry((id, zone) => {
    if (given.includes(zone)) return;
    if (id !== zone) { p.slip(r.clue); return; }
    const now = [...given, id]; setGiven(now);
    if (now.length === r.targets.length) p.win(r.fact); else p.say(null);
  });
  const show = (id: string) => { const x = r.tray.find((t) => t.id === id)!; return <>{x.icon && <Icon id={x.icon} />}<span>{x.name[lang]}</span></>; };
  return <>
    <ul className="t2-asks">{r.targets.map((t) => { const got = given.includes(t.id); return <li key={t.id} data-zone={t.id} data-got={got || undefined}>{t.who && face(t.who, got ? 'gembira' : 'biasa')}<p>{t.text[lang]}</p><div>{got ? <b className="t2-pop">{show(t.id)}</b> : <i aria-hidden="true">?</i>}</div>{!got && here(t.id, L(`Beri kepada: ${t.text.ms}`, `Give to: ${t.text.en}`))}</li>; })}</ul>
    <div className={`t2-tray${r.tray.some((x) => x.icon) ? ' t2-three' : ' t2-words'}`}>{r.tray.filter((x) => !given.includes(x.id)).map((x) => <button key={x.id} {...item(x.id)}>{show(x.id)}</button>)}</div>
  </>;
}

/** Drop the good cards into the jar and watch it fill. */
export function JarBoard({ p }: { p: Play<JarRound> }) {
  const { round: r, lang, L, done } = p, [inside, setInside] = useState<string[]>([]), [no, setNo] = useState<string[]>([]);
  const all = r.cards.filter((c) => c.good).length;
  const put = (id: string) => {
    if (done || inside.includes(id) || no.includes(id)) return;
    if (!r.cards.find((c) => c.id === id)!.good) { setNo([...no, id]); p.slip(r.miss); return; }
    const now = [...inside, id]; setInside(now);
    if (now.length === all) p.win(r.fact); else p.say(null);
  };
  const { item } = useCarry((id, zone) => { if (zone === 'balang') put(id); }, { onTap: put });
  return <div className="t2-jarwrap">
    <div className="t2-jar" data-zone="balang" role="img" aria-label={L(`${inside.length} daripada ${all} dalam balang`, `${inside.length} of ${all} in the jar`)}><u style={{ height: `${(inside.length / all) * 100}%` }} />{inside.map((id) => <Icon key={id} id="hati" className="t2-pop" />)}</div>
    <div className="t2-tray t2-words">{r.cards.filter((c) => !inside.includes(c.id)).map((c) => <button key={c.id} {...item(c.id, no.includes(c.id) ? 'kc-wrong' : '')} disabled={done || no.includes(c.id)}>{c.name[lang]}</button>)}</div>
  </div>;
}
