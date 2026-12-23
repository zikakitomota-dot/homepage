'use client';

import { useState } from 'react';
import { actHour, acts, actTime, CALENDAR_YEAR, days, dayShort, daysIn, eventName, fullDate, jamFact, jamHint, jamLevels, jamPrompt, jamVisit, months, onClock, partName, parts, weekday, type ActId, type EventId, type JamRound, type Part } from '@/lib/learning/menara-jam';
import { bi } from '@/lib/learning/lang';
import { Choices, PlaceGame, type SceneProps } from './place-game';
import { INK, letters, ln } from './place-art';

const spot = (n: number, r: number) => { const a = (n * Math.PI) / 6; return [Math.round((100 + r * Math.sin(a)) * 100) / 100, Math.round((100 - r * Math.cos(a)) * 100) / 100]; };
/** turn: hours moved in all, so the long hand sweeps a full circle for every hour and never jumps back past 12. */
function Clock({ turn }: { turn: number }) {
  return <svg className="pn-clock" viewBox="0 0 200 200" aria-hidden="true">
    <circle cx="100" cy="100" r="97" fill="#fff" stroke={INK} strokeWidth="5" />
    {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M100 ${i % 5 ? 11 : 9}V${i % 5 ? 14 : 18}`} stroke={INK} strokeWidth={i % 5 ? 1.2 : 3} transform={`rotate(${i * 6} 100 100)`} />)}
    {Array.from({ length: 12 }, (_, i) => { const [x, y] = spot(i + 1, 70); return <text key={i} x={x} y={y + 7} fontSize="21" {...letters}>{i + 1}</text>; })}
    <g className="pn-hand" style={{ transform: `rotate(${turn * 360}deg)` }}><path d="M100 108V32" stroke="#1c4f8c" strokeWidth="5" strokeLinecap="round" /></g>
    <g className="pn-hand" style={{ transform: `rotate(${turn * 30}deg)` }}><path d="M100 108V60" stroke="#c8402b" strokeWidth="10" strokeLinecap="round" /></g>
    <circle cx="100" cy="100" r="7" fill={INK} />
  </svg>;
}
/** The gecko who lives in the tower. */
const Gecko = ({ awake }: { awake: boolean }) => <svg viewBox="0 0 84 60" aria-hidden="true"><path d="M48 46Q74 58 78 38Q80 26 70 28" fill="none" stroke="#4f9a40" strokeWidth="8" strokeLinecap="round" /><ellipse cx="40" cy="42" rx="22" ry="12" fill="#7cc36b" {...ln} /><path d="M6 32Q6 14 24 14T42 32Q42 46 24 46T6 32Z" fill="#7cc36b" {...ln} />
  {awake ? <><circle cx="16" cy="24" r="6" fill="#fff" {...ln} /><circle cx="32" cy="24" r="6" fill="#fff" {...ln} /><circle cx="16" cy="25" r="2.4" fill={INK} /><circle cx="32" cy="25" r="2.4" fill={INK} /><path d="M14 35q10 9 20 0" fill="none" {...ln} /></> : <><path d="M10 25q6 5 11 0M27 25q6 5 11 0M20 36h8" fill="none" {...ln} /><text x="58" y="18" fontSize="16" {...letters}>zzz</text></>}</svg>;

function Turn(props: SceneProps<JamRound> & { round: Extract<JamRound, { kind: 'putar' }> }) {
  const { round, L, right, win, slip, frame } = props;
  const [turn, setTurn] = useState(round.start);
  const hour = onClock(turn);
  const go = (n: number) => { if (!right) setTurn(turn + ((((n - hour) % 12) + 18) % 12) - 6); };
  return frame(<div className="pn-tower"><span className="pn-gecko"><Gecko awake={right} /></span>
    <div className="pn-face" role="group" aria-label={L(`Jam menunjukkan pukul ${hour}`, `The clock shows ${hour} o’clock`)}><Clock turn={turn} />
      {Array.from({ length: 12 }, (_, i) => { const [x, y] = spot(i + 1, 70); return <button key={i} type="button" className="pn-hour" style={{ left: `${x / 2}%`, top: `${y / 2}%` }} aria-label={L(`Pukul ${i + 1}`, `${i + 1} o’clock`)} aria-pressed={hour === i + 1} onClick={() => go(i + 1)} />; })}
    </div></div>,
  <><div className="pn-add"><button type="button" className="pn-btn" onClick={() => setTurn(turn - 1)}>{L('↺ Undur 1 jam', '↺ Back 1 hour')}</button><button type="button" className="pn-btn" onClick={() => setTurn(turn + 1)}>{L('↻ Maju 1 jam', '↻ On 1 hour')}</button></div>
    <button type="button" className="pn-btn pn-go" onClick={() => (hour === round.answer ? win() : slip(jamHint(round, hour)))}>{L('Bunyikan loceng!', 'Ring the bell!')}</button></>);
}

const bed = <><path d="M8 26V62M72 44V62M8 52H72" {...ln} strokeWidth={5} /><rect x="12" y="36" width="58" height="16" rx="7" fill="#7a9be0" {...ln} /></>;
function ActArt({ id }: { id: ActId }) {
  const art = {
    bangun: <>{bed}<circle cx="24" cy="26" r="11" fill="#e0a57a" {...ln} /><circle cx="20" cy="25" r="1.8" fill={INK} /><circle cx="28" cy="25" r="1.8" fill={INK} /><path d="M20 30q4 4 8 0" fill="none" {...ln} strokeWidth={2} /><circle cx="60" cy="16" r="9" fill="#ffc727" /><path d="M60 1V4M60 28V31M45 16H48M72 16H75M50 6L52 8M70 6L68 8" stroke="#e0a400" strokeWidth="3" strokeLinecap="round" /></>,
    sarapan: <><ellipse cx="40" cy="46" rx="33" ry="16" fill="#e6f7fa" {...ln} /><path d="M22 44Q20 32 34 33Q46 26 54 36Q64 46 48 52Q28 56 22 44Z" fill="#fff" {...ln} strokeWidth={2} /><circle cx="40" cy="42" r="7" fill="#ffc727" /><path d="M56 10H72V24Q72 30 64 30T56 24Z" fill="#c8402b" {...ln} /></>,
    sekolah: <><path d="M28 18Q28 6 40 6T52 18" fill="none" {...ln} strokeWidth={4} /><rect x="16" y="16" width="48" height="54" rx="12" fill="#2f80ed" {...ln} /><rect x="24" y="42" width="32" height="20" rx="5" fill="#ffc727" {...ln} /><path d="M26 30H54" {...ln} strokeWidth={3} /></>,
    makan: <><path d="M10 40H70Q68 68 40 68T10 40Z" fill="#c8402b" {...ln} /><path d="M12 40Q16 18 40 18T68 40Z" fill="#fff" {...ln} /><path d="M28 30l3 3M40 25l3 3M50 32l3 2" stroke="#b9c5cf" strokeWidth="3" strokeLinecap="round" /><circle cx="60" cy="12" r="8" fill="#ffc727" /></>,
    kebun: <><path d="M22 28H54V62H22Z" fill="#1aa6b7" {...ln} /><path d="M54 40L70 24M22 36Q8 36 8 46T22 56" fill="none" {...ln} strokeWidth={5} /><path d="M72 32v6M77 28v6M68 38v6" stroke="#2f80ed" strokeWidth="3" strokeLinecap="round" /><path d="M66 66Q66 52 74 52Q74 62 66 66Q58 62 58 56Q66 56 66 66Z" fill="#4f9a40" /></>,
    bola: <><circle cx="40" cy="40" r="29" fill="#fff" {...ln} /><path d="M40 28L51 36L47 49H33L29 36Z" fill={INK} /><path d="M40 28V12M51 36L67 31M47 49L56 63M33 49L24 63M29 36L13 31" {...ln} /></>,
    malam: <><ellipse cx="36" cy="48" rx="28" ry="17" fill="#e6f7fa" {...ln} /><path d="M18 46Q28 32 44 44L54 38V54L44 48Q28 58 18 46Z" fill="#f2994a" {...ln} strokeWidth={2} /><path d="M66 6A12 12 0 1 0 76 24A14 14 0 0 1 66 6Z" fill="#ffd766" {...ln} strokeWidth={2} /></>,
    tidur: <>{bed}<circle cx="24" cy="28" r="11" fill="#e0a57a" {...ln} /><path d="M17 28q3 3 6 0M26 28q3 3 6 0" fill="none" {...ln} strokeWidth={2} /><path d="M58 4A11 11 0 1 0 68 22A13 13 0 0 1 58 4Z" fill="#ffd766" {...ln} strokeWidth={2} /></>,
  }[id];
  return <svg viewBox="0 0 80 74" aria-hidden="true">{art}</svg>;
}
const sun: Record<Part, [number, number]> = { pagi: [14, 62], tengah: [50, 16], petang: [82, 52], malam: [50, 30] };
function Sky({ part }: { part: Part | null }) {
  const [x, y] = part ? sun[part] : [4, 80];
  return <div className={`pn-sky${part ? ` pn-sky-${part}` : ''}`} aria-hidden="true"><i style={{ left: `${x}%`, top: `${y}%` }} /></div>;
}

function Order(props: SceneProps<JamRound> & { round: Extract<JamRound, { kind: 'susun' }> }) {
  const { round, L, lang, right, win, slip, frame } = props;
  const [placed, setPlaced] = useState(0);
  const card = (id: ActId) => <><ActArt id={id} /><b>{acts[id].name[lang]}</b><span>{actTime(id)[lang]}</span></>;
  const tap = (id: ActId) => { if (right) return; if (id !== round.order[placed]) { slip(jamHint(round)); return; } setPlaced(placed + 1); if (placed + 1 === round.order.length) win(); };
  return frame(<><Sky part={placed ? acts[round.order[placed - 1]].part : null} />
    <ol className="pn-daybar">{round.order.map((id, i) => <li key={id} className={i < placed ? 'pn-hop' : ''}>{i < placed ? <><ActArt id={id} /><span>{actTime(id)[lang]}</span></> : i + 1}</li>)}</ol>
    {!right && <div className={`pn-cards pn-cards-${round.cards.length}`}>{round.cards.map((id) => <button key={id} type="button" className="pn-card" style={{ visibility: round.order.indexOf(id) < placed ? 'hidden' : undefined }} aria-label={L(`${acts[id].name.ms}, ${actTime(id).ms}`, `${acts[id].name.en}, ${actTime(id).en}`)} onClick={() => tap(id)}>{card(id)}</button>)}</div>}</>);
}

const eventArt: Record<EventId, JSX.Element> = {
  lahir: <><path d="M4 14H28V26H4Z" fill="#f6b8cd" {...ln} strokeWidth={2} /><path d="M16 14V7" {...ln} strokeWidth={3} /><circle cx="16" cy="4.5" r="2.6" fill="#f2994a" /></>,
  kelah: <><path d="M4 14H28L25 27H7Z" fill="#c98a4b" {...ln} strokeWidth={2} /><path d="M8 14Q8 4 16 4T24 14" fill="none" {...ln} strokeWidth={2} /></>,
  sukan: <><path d="M8 4H24V13Q24 20 16 20T8 13Z" fill="#ffc727" {...ln} strokeWidth={2} /><path d="M16 20V25M10 27H22" {...ln} strokeWidth={3} /></>,
  kucing: <><path d="M5 5L10 11H22L27 5L28 18Q26 27 16 27T4 18Z" fill="#e8823e" {...ln} strokeWidth={2} /><circle cx="12" cy="17" r="1.7" fill={INK} /><circle cx="20" cy="17" r="1.7" fill={INK} /></>,
};
function Calendar({ round, ...p }: SceneProps<JamRound> & { round: Extract<JamRound, { code: '5.2.1' }> }) {
  const { lang, right, choose, mark } = p, { month, events } = round.page;
  const tapping = round.kind === 'tarikh' || round.kind === 'pertama';
  const inColumn = (d: number) => right && ((round.kind === 'bilang' && weekday(month, d) === round.day) || (round.kind === 'acara' && events.some((e) => e.id === round.event && e.date === d)));
  return <div className="pn-cal"><h3>{months[month][lang]} {CALENDAR_YEAR}</h3>
    <div className="pn-month">{days.map((d, i) => <b key={d.ms} role="img" aria-label={d[lang]}>{dayShort[lang][i]}</b>)}
      {Array.from({ length: weekday(month, 1) }, (_, i) => <span key={`e${i}`} />)}
      {Array.from({ length: daysIn(month) }, (_, i) => {
        const d = i + 1, event = events.find((e) => e.date === d), art = event && <svg viewBox="0 0 32 30" role="img" aria-label={eventName[event.id][lang]}>{eventArt[event.id]}</svg>;
        return tapping ? <button key={d} type="button" className={`pn-day${mark(d, d === round.answer)}`} aria-label={fullDate(month, d)[lang] + (event ? `, ${eventName[event.id][lang]}` : '')} onClick={() => choose(d, d === round.answer, jamHint(round, d))}>{d}{art}</button>
          : <span key={d} className={`pn-day${inColumn(d) ? ' pn-yes' : ''}`}>{d}{art}</span>;
      })}</div>
    <p className="pn-legend">{events.map((e) => <span key={e.id}><svg viewBox="0 0 32 30" aria-hidden="true">{eventArt[e.id]}</svg>{eventName[e.id][lang].replace(/^the /, '')}</span>)}</p>
  </div>;
}

function Scene(props: SceneProps<JamRound>) {
  const { round, L, lang, right, frame } = props;
  switch (round.kind) {
    case 'putar': return <Turn {...props} round={round} />;
    case 'susun': return <Order {...props} round={round} />;
    case 'baca': return frame(<div className="pn-tower"><span className="pn-gecko"><Gecko awake={right} /></span><div className="pn-face" role="img" aria-label={L(`Jarum pendek pada ${round.hour}, jarum panjang pada 12`, `Short hand on ${round.hour}, long hand on 12`)}><Clock turn={round.hour} /></div></div>,
      <Choices scene={props} answer={round.hour} hint={jamHint(round)} items={round.choices.map((h) => ({ key: h, label: L(`Pukul ${h}`, `${h} o’clock`) }))} />);
    case 'waktu': return frame(<><Sky part={right ? round.answer : null} /><div className="pn-counter pn-now-act"><ActArt id={round.act} /><Clock turn={actHour(round.act)} /></div></>,
      <Choices wide scene={props} answer={round.answer} hint={jamHint(round)} items={parts.map((p) => ({ key: p, label: partName[p][lang][0].toUpperCase() + partName[p][lang].slice(1) }))} />);
    default: {
      const label = (n: number) => (round.kind === 'acara' ? days[n][lang] : round.kind === 'bulan' ? months[n][lang] : String(n));
      return frame(<Calendar {...props} round={round} />, 'choices' in round ? <Choices scene={props} answer={round.answer} hint={jamHint(round)} items={round.choices.map((n) => ({ key: n, label: label(n) }))} /> : undefined);
    }
  }
}
const Sticker = () => <svg className="pn-sticker" viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="70" fill="#dff3f7" stroke="#1c4f8c" strokeWidth="6" strokeDasharray="10 6" /><path d="M75 18L106 46H44Z" fill="#c8402b" {...ln} strokeWidth={4} /><rect x="48" y="46" width="54" height="78" fill="#f7e3b0" {...ln} strokeWidth={4} /><circle cx="75" cy="74" r="20" fill="#fff" {...ln} strokeWidth={4} /><path d="M75 74V60M75 74L85 80" {...ln} strokeWidth={4} /></svg>;

/** Menara Jam: wake the gecko at the right hour, move the sun through the day, then read the tower calendar. */
export function MenaraJamGame() {
  return <PlaceGame place="jam" name={bi('Menara Jam', 'Clock Tower')} hello={bi('Shh, cicak sedang tidur di menara. Pilih tahap.', 'Shh, a gecko is asleep in the tower. Pick a level.')} done={bi('Cicak sudah segar!', 'The gecko is wide awake!')} levels={jamLevels} look="pn-tall" visit={jamVisit} prompt={jamPrompt} fact={jamFact} Scene={Scene} Sticker={Sticker} />;
}
