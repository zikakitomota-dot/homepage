'use client';

import { useRef, useState } from 'react';
import { emptyLostTally, lostSegments, recordLost, type ItemKind } from '@/lib/learning/wobbly-hotel';
import { clash, createTidyUp, make, owners, places, roundClip, segmentOfRound, spots, spotWords, tagText, type Furniture, type LostRound, type Made, type OwnerId, type Place, type Spot } from '@/lib/learning/lost-and-found';
import { BoxArt, Guest, ItemArt, Tuppy } from './art';
import { BedArt, TableArt, TallBox } from './more-art';
import { RoomShell, type RoundTools } from './room-shell';

type P<K extends LostRound['kind']> = { round: Extract<LostRound, { kind: K }>; tools: RoundTools };
const looks = { apple: 'red', banana: 'yellow', egg: 'yellow', fish: 'blue', umbrella: 'red', hat: 'blue', cup: 'green', book: 'red', ball: 'yellow', sock: 'blue' } as const;
const Thing = ({ kind }: { kind: ItemKind }) => <ItemArt item={{ kind, colour: looks[kind], count: 1 }} />;
// Tags are for reading first, so their voice comes later.
const heard = (r: LostRound): string[] => (r.kind === 'tag' ? [] : [roundClip(r)]);

/** Lost and Found: the sixth Wobbly Hotel room (Language Awareness). */
export function LostAndFoundGame() {
  return <RoomShell name="Lost and Found" intro="Find it, tag it, give it back!" label="Lost things" segments={lostSegments} empty={emptyLostTally} create={() => createTidyUp()} segmentOf={segmentOfRound} opening={heard} record={recordLost}>
    {(round, tools) => round.kind === 'find' ? <Find round={round} tools={tools} /> : round.kind === 'where' ? <Where round={round} tools={tools} /> : round.kind === 'tag' ? <Tag round={round} tools={tools} /> : <Owner round={round} tools={tools} />}
  </RoomShell>;
}

/** The store room: a bed, a table and a box, with whatever has been found in, on or under them. */
function Store({ shown, tap, dark, off = [], win }: { shown: Partial<Record<Spot, ItemKind>>; tap?: (s: Spot) => void; dark?: boolean; off?: readonly Spot[]; win?: Spot }) {
  const room = useRef<HTMLDivElement>(null);
  const shine = (x: number, y: number) => { const el = room.current; if (!el) return; const box = el.getBoundingClientRect(); el.style.setProperty('--x', `${x - box.left}px`); el.style.setProperty('--y', `${y - box.top}px`); };
  const art: Record<Furniture, React.ReactNode> = { bed: <BedArt />, table: <TableArt />, box: <TallBox open={!!shown['in-box']} /> };
  return <div ref={room} className={dark ? 'wh-store wh-lit' : 'wh-store'} onPointerMove={(e) => shine(e.clientX, e.clientY)} onPointerDown={(e) => shine(e.clientX, e.clientY)}>
    {(['bed', 'table', 'box'] as const).map((f) => <div key={f} className={`wh-furn wh-furn-${f}`}>
      {/* A thing in the box is drawn first, so the box hides its lower half. */}
      {shown[`in-${f}`] && <span className="wh-spot wh-in"><Thing kind={shown[`in-${f}`]!} /></span>}
      {art[f]}
      {(['on', 'under'] as const).map((p) => { const kind = shown[`${p}-${f}`]; return kind && <span key={p} className={`wh-spot wh-${p}${win === `${p}-${f}` ? ' wh-hop' : ''}`}><Thing kind={kind} /></span>; })}
      {tap && spots.filter((s) => s.endsWith(f)).map((s) => <button key={s} type="button" className={`wh-look wh-look-${s.split('-')[0]}`} aria-label={`Look ${spotWords(s)}`} disabled={off.includes(s)} onFocus={(e) => { const b = e.currentTarget.getBoundingClientRect(); shine(b.left + b.width / 2, b.top + b.height / 2); }} onClick={() => tap(s)} />)}
    </div>)}
  </div>;
}

function Find({ round, tools }: P<'find'>) {
  const { right, slip, win, line, done } = tools;
  const { find, silly } = round;
  const [open, setOpen] = useState<Spot[]>([]);
  const tap = (s: Spot) => { if (right || open.includes(s)) return; setOpen([...open, s]); if (s === find.spot) win(); else slip(); };
  const last = open[open.length - 1];
  const shown = Object.fromEntries(open.map((s) => [s, s === find.spot ? find.thing : silly[s]])) as Partial<Record<Spot, ItemKind>>;
  const article = last && !right ? ('aeiou'.includes(silly[last][0]) ? 'an' : 'a') : '';
  return <>
    <div className="wh-kitchen wh-attic">{line(find.text, heard(round))}<Store shown={shown} tap={right ? undefined : tap} dark={!right} off={open} win={right ? find.spot : undefined} /></div>
    <div className="wh-tray">{right ? done('Found it!') : <p className="wh-hint">{last ? `Ha ha! That is ${article} ${silly[last]}. Look again.` : 'Shine the torch. Tap a place to look.'}</p>}</div>
  </>;
}

function Where({ round, tools }: P<'where'>) {
  const { right, slip, win, line, done } = tools;
  const [place, on] = round.spot.split('-') as [Place, Furniture];
  const [wrong, setWrong] = useState<Place[]>([]);
  const tap = (p: Place) => { if (right || wrong.includes(p)) return; if (p === place) win(); else { setWrong([...wrong, p]); slip(); } };
  return <>
    <div className="wh-kitchen wh-attic">{line(right ? `It is ${spotWords(round.spot)}.` : round.where.text, right ? [] : heard(round))}<Store shown={{ [round.spot]: round.where.thing }} win={right ? round.spot : undefined} /></div>
    <div className="wh-tray">{right ? done('Yes! Thank you!') : <><p className="wh-hint">{wrong.length ? 'Nearly! Look again. ' : ''}It is … the {on}.</p><div className="wh-answers">{places.map((p) => <button key={p} type="button" disabled={wrong.includes(p)} onClick={() => tap(p)}>{p}</button>)}</div></>}</div>
  </>;
}

const same = (a: Made, b: Made) => a.kind === b.kind && a.colour === b.colour && a.size === b.size && a.count === b.count;
const MadeArt = ({ made }: { made: Made }) => <span className={made.size === 'small' && made.count === 1 ? 'wh-made wh-tiny' : 'wh-made'}><ItemArt item={{ kind: made.kind, colour: made.colour, count: made.count }} /></span>;
function Tag({ round, tools }: P<'tag'>) {
  const { right, slips, slip, win, line, done } = tools;
  const { tag } = round;
  const [set, setSet] = useState(() => tag.parts.flatMap((p) => (typeof p === 'string' ? [] : [p[0]])));
  const [out, setOut] = useState<Made | null>(null);
  const [note, setNote] = useState('');
  const said = roundClip(round);
  const turn = (n: number, choices: readonly string[]) => { if (right) return; setSet(set.map((w, i) => (i === n ? choices[(choices.indexOf(w) + 1) % choices.length] : w))); setNote(''); setOut(null); };
  const go = () => {
    if (right || note) return;
    const bad = clash(tag, set), made = make(tag, set);
    if (bad) { setNote(`Cough, cough! “${bad === 'article' ? tagText(tag, set).match(/\ban? \w+/)![0] : set.slice(0, 2).join(' ')}” sounds funny.`); slip(); return; }
    setOut(made);
    if (same(made, tag.want)) win({ say: [said] }); else { setNote('Ha ha! Not the same. Turn a dial.'); slip(); }
  };
  return <>
    <div className="wh-kitchen">
      {line(right ? tagText(tag, set) : note || 'Turn the dials to match the picture.', right || slips > 0 ? [said] : [])}
      <div className="wh-machine">
        <figure><MadeArt made={tag.want} /><figcaption>Lost thing</figcaption></figure>
        <figure className="wh-out">{out ? <MadeArt made={out} /> : <span className="wh-made wh-empty" aria-hidden="true">?</span>}<figcaption>Tag machine</figcaption></figure>
      </div>
    </div>
    <div className="wh-tray">{right ? done('A perfect match!')
      : <><div className="wh-tag">{tag.parts.map((p, i) => { if (typeof p === 'string') return <span key={i}>{p}</span>; const at = tag.parts.slice(0, i).filter((x) => typeof x !== 'string').length; return <button key={i} type="button" className="wh-dial" aria-label={`${set[at]}. Press to change this word`} onClick={() => turn(at, p)}>{set[at]}<svg viewBox="0 0 20 28" aria-hidden="true"><path d="M4 11L10 4 16 11M4 17L10 24 16 17" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>; })}</div>
        <button type="button" className="wh-go wh-again" disabled={!!note} onClick={go}>Make it!</button></>}</div>
  </>;
}

function Owner({ round, tools }: P<'owner'>) {
  const { right, slip, win, line, done } = tools;
  const { owned } = round;
  const [wrong, setWrong] = useState<OwnerId[]>([]);
  const tap = (id: OwnerId) => { if (right || wrong.includes(id)) return; if (id === owned.owner) win(); else { setWrong([...wrong, id]); slip(); } };
  const holder = right ? owned.owner : wrong[wrong.length - 1];
  const thing = owned.thing === 'box' ? <BoxArt open={false} /> : <Thing kind={owned.thing} />;
  const who: Record<OwnerId, React.ReactNode> = {
    tuppy: <svg viewBox="0 0 140 176"><Tuppy /></svg>, bear: <Guest id="bear" mood={holder === 'bear' ? (right ? 'happy' : 'puzzled') : 'calm'} />, bird: <Guest id="bird" mood={holder === 'bird' ? (right ? 'happy' : 'puzzled') : 'calm'} />,
    turtles: <><Guest id="turtle" mood={holder === 'turtles' ? (right ? 'happy' : 'puzzled') : 'calm'} /><Guest id="turtle" mood={holder === 'turtles' ? (right ? 'happy' : 'puzzled') : 'calm'} /></>,
  };
  const not = holder && !right ? owners.find((o) => o.id === holder)! : null;
  return <>
    <div className="wh-kitchen wh-queue">
      {line(owned.text, heard(round))}
      <div className="wh-says-who"><svg viewBox="0 0 140 176" aria-hidden="true"><Tuppy /></svg><span className="wh-held-thing">{!holder && thing}</span></div>
      <div className="wh-owners">{owners.map((o) => <button key={o.id} type="button" aria-label={`${o.name}: ${o.pronoun}`} aria-disabled={right} disabled={!right && wrong.includes(o.id)} className={right && o.id === owned.owner ? 'wh-owner wh-hop' : 'wh-owner'} onClick={() => tap(o.id)}>
        <span className={`wh-who wh-who-${o.id}`} aria-hidden="true">{who[o.id]}{holder === o.id && <span className="wh-got">{thing}</span>}</span><b>{o.pronoun}</b><small>{o.name}</small></button>)}</div>
    </div>
    <div className="wh-tray">{right ? done('Thank you!') : <p className="wh-hint">{not ? `Not me! Not “${not.word}”. Read it again.` : 'Tuppy is talking. Whose is it? Tap who gets it.'}</p>}</div>
  </>;
}
