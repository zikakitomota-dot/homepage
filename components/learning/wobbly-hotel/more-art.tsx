// Pictures for the Music Room and Lost and Found, in the hotel's thick round outline and fixed colours.
import type { Feeling, Move, StoryPage, StoryThing } from '@/lib/learning/music-room';
import type { ThingId } from '@/lib/learning/breakfast-room';
import { BLUE, Guest, INK, ItemArt, LampArt, RED, WindowArt, YELLOW } from './art';
import { PlateArt } from './breakfast-art';
import { PropArt } from './desk-art';

const ln = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** Tuppy with arms and legs. The arms, legs and head move by class, see rooms.css. */
export function Dancer({ move, beat }: { move: Move | null; beat: number }) {
  return <svg key={beat} viewBox="0 0 200 240" className={move ? `wh-dancer wh-do-${move}` : 'wh-dancer'} aria-hidden="true"><g className="wh-all">
    <g className="wh-leg-l"><path d="M84 184V222H68" fill="none" {...ln} strokeWidth={16} /></g><g className="wh-leg-r"><path d="M116 184V222H132" fill="none" {...ln} strokeWidth={16} /></g>
    <path d="M58 192Q56 122 100 122T142 192Z" fill={BLUE} {...ln} /><path d="M100 128V190" {...ln} strokeWidth={3} /><circle cx="88" cy="148" r="4" fill={YELLOW} /><circle cx="112" cy="148" r="4" fill={YELLOW} /><circle cx="88" cy="168" r="4" fill={YELLOW} /><circle cx="112" cy="168" r="4" fill={YELLOW} />
    <g className="wh-arm-l"><path d="M64 140L38 172" {...ln} strokeWidth={20} /><path d="M64 140L38 172" stroke={BLUE} strokeWidth="12" strokeLinecap="round" /><circle cx="36" cy="175" r="10" fill="#30343f" {...ln} /></g>
    <g className="wh-arm-r"><path d="M136 140L162 172" {...ln} strokeWidth={20} /><path d="M136 140L162 172" stroke={BLUE} strokeWidth="12" strokeLinecap="round" /><circle cx="164" cy="175" r="10" fill="#30343f" {...ln} /></g>
    <g className="wh-head"><path d="M64 44Q50 20 68 22T84 42ZM136 44Q150 20 132 22T116 42Z" fill="#30343f" {...ln} />
      <path d="M58 74Q58 36 100 36T142 74Q142 98 122 104Q120 126 100 126T78 104Q58 98 58 74Z" fill="#30343f" {...ln} /><path d="M84 88Q84 122 100 122T116 88Q100 78 84 88Z" fill="#6b7080" />
      <circle cx="94" cy="112" r="3" fill={INK} /><circle cx="106" cy="112" r="3" fill={INK} /><circle cx="80" cy="72" r="9" fill="#fff" /><circle cx="120" cy="72" r="9" fill="#fff" /><circle cx="82" cy="73" r="4.5" fill={INK} /><circle cx="118" cy="73" r="4.5" fill={INK} />
      <path d="M76 38V18Q100 10 124 18V38Q100 30 76 38Z" fill={RED} {...ln} /><path d="M76 34Q100 26 124 34" stroke={YELLOW} strokeWidth="5" fill="none" /></g>
  </g></svg>;
}

const hand = 'M30 84V52Q30 44 36 44T42 52V22Q42 15 48 15T54 22V18Q54 11 60 11T66 18V26Q66 20 72 20T78 26V64Q78 90 54 90Q38 90 30 84Z';
/** One picture per move, 100 x 100. */
export function MoveArt({ id }: { id: Move }) {
  return <svg viewBox="0 0 100 100" className="wh-item" aria-hidden="true">{{
    clap: <><g transform="translate(-14 4) rotate(12 50 50)"><path d={hand} fill="#f0c27a" {...ln} /></g><g transform="translate(114 4) scale(-1 1) rotate(12 50 50)"><path d={hand} fill={YELLOW} {...ln} /></g></>,
    stomp: <><path d="M30 8H60V50Q88 52 88 72H30Z" fill={RED} {...ln} /><path d="M26 72H92V82H26Z" fill={INK} {...ln} /><path d="M12 60L4 54M12 76H4M14 92L8 98M94 92L98 98" {...ln} /></>,
    turn: <><path d="M82 50A32 32 0 1 1 66 22" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" /><path d="M82 50A32 32 0 1 1 66 22" fill="none" stroke={BLUE} strokeWidth="8" strokeLinecap="round" /><path d="M60 4L90 24 58 40Z" fill={BLUE} {...ln} /></>,
    hop: <><path d="M50 6L74 32H60V52H40V32H26Z" fill="#3d8b4f" {...ln} /><path d="M26 62H74L30 72H74L30 82H74L26 92" fill="none" {...ln} strokeWidth={5} /></>,
    stretch: <><circle cx="50" cy="38" r="13" fill={YELLOW} {...ln} /><path d="M50 52V74M50 74L36 96M50 74L64 96M50 58L22 12M50 58L78 12" fill="none" {...ln} strokeWidth={7} /></>,
    wave: <><path d={hand} fill={YELLOW} {...ln} /><path d="M14 22Q6 34 12 46M88 22Q96 34 90 46" fill="none" {...ln} strokeWidth={5} /></>,
    nod: <><circle cx="44" cy="50" r="30" fill={YELLOW} {...ln} /><path d="M32 44v4M56 44v4M34 62Q44 70 54 62" {...ln} fill="none" /><path d="M88 22V78M80 32L88 20 96 32M80 68L88 80 96 68" fill="none" {...ln} strokeWidth={5} /></>,
    sit: <><path d="M26 10V94M26 58H76V94" fill="none" {...ln} strokeWidth={10} /><circle cx="52" cy="16" r="11" fill={YELLOW} {...ln} /><path d="M50 30V50H80V74" fill="none" stroke={BLUE} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" /></>,
  }[id]}</svg>;
}

export function FaceArt({ id }: { id: Feeling }) {
  return <svg viewBox="0 0 100 100" className="wh-item" aria-hidden="true"><circle cx="50" cy="50" r="40" fill={id === 'angry' ? '#ff9d86' : id === 'sad' ? '#a8d5ea' : id === 'sleepy' ? '#d8cdf0' : YELLOW} {...ln} />{{
    happy: <><circle cx="36" cy="42" r="5" fill={INK} /><circle cx="64" cy="42" r="5" fill={INK} /><path d="M30 56Q50 84 70 56Z" fill={RED} {...ln} /></>,
    sad: <><circle cx="36" cy="44" r="5" fill={INK} /><circle cx="64" cy="44" r="5" fill={INK} /><path d="M34 72Q50 56 66 72" fill="none" {...ln} /><path d="M66 52Q74 64 66 66T66 52Z" fill={BLUE} /></>,
    angry: <><path d="M26 32L44 42M74 32L56 42" {...ln} strokeWidth={6} /><circle cx="37" cy="48" r="5" fill={INK} /><circle cx="63" cy="48" r="5" fill={INK} /><path d="M34 70Q50 60 66 70" fill="none" {...ln} /></>,
    sleepy: <><path d="M28 44Q36 50 44 44M56 44Q64 50 72 44" fill="none" {...ln} /><ellipse cx="50" cy="66" rx="8" ry="10" fill={INK} /><path d="M74 14H88L74 28H88" fill="none" {...ln} strokeWidth={3} /></>,
  }[id]}</svg>;
}

/** The bed stands on tall legs, so there is room to look under it. */
export function BedArt({ blanket }: { blanket?: boolean }) {
  return <svg viewBox="0 0 160 150" aria-hidden="true"><path d="M12 30V146M148 52V146" {...ln} strokeWidth={12} /><rect x="12" y="62" width="136" height="24" rx="6" fill={RED} {...ln} /><rect x="18" y="46" width="42" height="20" rx="8" fill="#fff" {...ln} />{blanket && <><path d="M20 70H140V136Q130 128 120 136T100 136 80 136 60 136 40 136 20 136Z" fill={BLUE} {...ln} /><path d="M22 90H138" stroke={YELLOW} strokeWidth="8" /></>}</svg>;
}
export function TableArt() {
  return <svg viewBox="0 0 140 150" aria-hidden="true"><path d="M24 64V146M116 64V146" {...ln} strokeWidth={11} /><rect x="6" y="52" width="128" height="16" rx="6" fill="#c98a4b" {...ln} /></svg>;
}
export function TallBox({ open }: { open: boolean }) {
  return <svg viewBox="0 0 120 150" aria-hidden="true">{open ? <path d="M14 84L2 62M106 84L118 62" {...ln} strokeWidth={8} /> : <path d="M6 70H114V86H6Z" fill="#cf9a5e" {...ln} />}<rect x="14" y="84" width="92" height="62" fill="#b98046" {...ln} /><rect x="50" y="104" width="20" height="16" rx="3" fill={YELLOW} {...ln} /></svg>;
}

export function ThingArt({ id }: { id: StoryThing }) {
  if (id === 'lamp') return <LampArt on={false} />;
  if (id === 'window') return <WindowArt open={false} />;
  if (id === 'bed') return <BedArt blanket />;
  if (id === 'sun') return <PropArt id="sun" />;
  if (id === 'book') return <ItemArt item={{ kind: 'book', colour: 'red', count: 1 }} />;
  return <PlateArt id={id as ThingId} />;
}
type Box = [left: number, bottom: number, width: number];
/** Where everyone and everything stands, in per cent of the picture. */
const sets: Record<string, { who: Box[]; things: Partial<Record<StoryThing, Box>> }> = {
  'drum-1': { who: [[36, 25, 27]], things: { bed: [22, 2, 52], lamp: [5, 8, 14], window: [77, 34, 20] } },
  'drum-2': { who: [[36, 0, 32]], things: { drum: [40, 2, 24], book: [9, 6, 16], window: [77, 34, 20] } },
  'drum-3': { who: [[32, 25, 27]], things: { bed: [18, 2, 52], drum: [76, 6, 20] } },
  'drum-4': { who: [[21, 24, 25], [70, 0, 28]], things: { bed: [8, 2, 50], cup: [57, 4, 15], window: [56, 52, 17] } },
  'bag-1': { who: [[36, 25, 27]], things: { bed: [22, 2, 52], sun: [78, 58, 18], lamp: [5, 8, 14] } },
  'bag-2': { who: [[35, 8, 31]], things: { jam: [12, 3, 19], cup: [42, 3, 17], bun: [70, 3, 19] } },
  'bag-3': { who: [[35, 0, 32]], things: { window: [76, 34, 20], hat: [8, 5, 18] } },
  'bag-4': { who: [[6, 0, 31], [62, 0, 31]], things: { bag: [40, 4, 20], flag: [40, 52, 18], sun: [4, 66, 14] } },
};
/** One page of a story. Things are buttons only while there is a word to put on them. */
export function StoryScene({ page, tap, off = [], tag }: { page: StoryPage; tap?: (thing: StoryThing) => void; off?: readonly StoryThing[]; tag?: StoryThing }) {
  const set = sets[page.id], at = ([left, bottom, width]: Box) => ({ left: `${left}%`, bottom: `${bottom}%`, width: `${width}%` });
  const sad = page.id.endsWith('-3');
  return <span className={page.night ? 'wh-story wh-night' : 'wh-story'}>
    {page.who.map((g, i) => <span key={g} className="wh-put" style={at(set.who[i])}><Guest id={g} mood={sad ? 'puzzled' : 'happy'} /></span>)}
    {page.things.map((t) => { const inside = <><ThingArt id={t} />{tag === t && <b className="wh-sticker">{t}</b>}</>; return tap ? <button key={t} type="button" className="wh-put wh-find" style={at(set.things[t]!)} aria-label={t} disabled={off.includes(t)} onClick={() => tap(t)}>{inside}</button> : <span key={t} className="wh-put" style={at(set.things[t]!)}>{inside}</span>; })}
  </span>;
}
