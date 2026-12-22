// The Wobbly Hotel's drawings. Fixed colours, so the site themes never recolour the hotel, its guests or the tray.
import type { Colour, GuestId, Item, ItemKind, Storey } from '@/lib/learning/wobbly-hotel';

export const INK = '#16233a', YELLOW = '#ffd23f', RED = '#d6402b', BLUE = '#1f4f8a', GREEN = '#3d8b4f';
const fills: Record<Colour, string> = { red: RED, blue: BLUE, yellow: YELLOW, green: GREEN };
/** The hotel's outline: thick, dark and round. */
const ln = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** Lit when the room is open, shuttered when it is not. */
function Win({ x, y, w, h, open }: { x: number; y: number; w: number; h: number; open: boolean }) {
  return open ? <>
    <rect x={x} y={y} width={w} height={h} rx="6" fill="#fff3b0" {...ln} />
    <path d={`M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`} fill="none" {...ln} />
  </> : <>
    <rect x={x} y={y} width={w} height={h} rx="6" fill="#5c6b80" {...ln} />
    <path d={`M${x + 5} ${y + h * 0.3}H${x + w - 5}M${x + 5} ${y + h * 0.55}H${x + w - 5}M${x + 5} ${y + h * 0.8}H${x + w - 5}`} fill="none" stroke={INK} strokeWidth="3" />
  </>;
}

/** One storey in a 280 x 150 box, standing on y = 150. */
export function StoreyArt({ id, open }: { id: Storey; open: boolean }) {
  switch (id) {
    case 'suitcase': return <>
      <path d="M110 22V8Q110 2 118 2H162Q170 2 170 8V22" fill="none" {...ln} strokeWidth="7"/>
      <rect x="8" y="20" width="264" height="128" rx="16" fill="#9a5a2b" {...ln}/>
      <path d="M52 20V148M228 20V148" stroke="#f0c27a" strokeWidth="14"/>
      <path d="M52 20V148M228 20V148" stroke={INK}/>
      <rect x="116" y="66" width="48" height="82" rx="24" fill={BLUE} {...ln}/>
      <circle cx="154" cy="112" r="4" fill={YELLOW}/>
      <Win x={72} y={54} w={32} h={34} open={open} />
      <Win x={176} y={54} w={32} h={34} open={open} />
      <circle cx="28" cy="122" r="10" fill={RED}/>
      <rect x="244" y="44" width="18" height="18" fill="#ffffff" transform="rotate(12 253 53)"/>
    </>;
    case 'teapot': return <>
      <path d="M214 52Q276 34 272 84Q268 122 210 116" fill="none" stroke={INK} strokeWidth="24"/>
      <path d="M214 52Q276 34 272 84Q268 122 210 116" fill="none" stroke={RED} strokeWidth="16"/>
      <path d="M70 118Q34 112 28 74Q26 56 4 48L26 34Q54 44 62 72Z" fill={RED} {...ln}/>
      <path d="M80 148Q40 118 54 72Q66 24 140 24T226 72Q240 118 200 148Z" fill={RED} {...ln}/>
      <path d="M80 26Q86 4 140 4T200 26Z" fill="#b5301e" {...ln}/>
      <Win x={84} y={60} w={42} h={44} open={open} />
      <Win x={154} y={60} w={42} h={44} open={open} />
      <path d="M62 124H218" stroke="#fff" strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round"/>
    </>;
    case 'drum': return <>
      <rect x="34" y="22" width="212" height="112" fill="#ffffff" {...ln}/>
      <path d="M34 40L64 118 94 40 124 118 154 40 184 118 214 40 246 118" fill="none" stroke={BLUE} strokeWidth="6" strokeLinejoin="round"/>
      <rect x="24" y="8" width="232" height="24" rx="10" fill={BLUE} {...ln}/>
      <rect x="24" y="124" width="232" height="24" rx="10" fill={BLUE} {...ln}/>
      <Win x={70} y={60} w={40} h={40} open={open} />
      <Win x={170} y={60} w={40} h={40} open={open} />
    </>;
    case 'postbox': return <>
      <rect x="24" y="24" width="232" height="124" rx="8" fill={BLUE} {...ln}/>
      <path d="M14 26Q20 2 60 2H220Q260 2 266 26Z" fill="#17407a" {...ln}/>
      <rect x="86" y="42" width="108" height="16" rx="8" fill={INK}/>
      <path d="M118 50L160 30 178 48" fill="#ffffff" {...ln}/>
      <rect x="118" y="78" width="44" height="70" rx="6" fill={YELLOW} {...ln}/>
      <circle cx="152" cy="114" r="4" fill={INK}/>
      <Win x={48} y={82} w={40} h={38} open={open} />
      <Win x={192} y={82} w={40} h={38} open={open} />
    </>;
    case 'boot': return <>
      <path d="M96 4H222V148H40Q20 148 20 124Q20 96 60 90Q96 84 96 60Z" fill={GREEN} {...ln}/>
      <path d="M16 136H226V150H26Q16 150 16 136Z" fill={INK}/>
      <rect x="88" y="2" width="142" height="22" rx="8" fill="#ffffff" {...ln}/>
      <Win x={116} y={42} w={34} h={40} open={open} />
      <Win x={170} y={42} w={34} h={40} open={open} />
      <rect x="142" y="96" width="38" height="40" rx="6" fill={RED} {...ln}/>
    </>;
    case 'toaster': return <>
      <g transform="translate(74 -34) rotate(-7)">
      <path d="M0 14Q-6 0 12 0H44Q62 0 56 14V62H0Z" fill="#e9b264" {...ln}/>
      <text x="28" y="40" textAnchor="middle" fontFamily="var(--z-font-body), sans-serif" fontWeight="800" fontSize="32" fill={INK}>a</text>
      </g>
      <g transform="translate(152 -46) rotate(6)">
      <path d="M0 14Q-6 0 12 0H44Q62 0 56 14V72H0Z" fill="#e9b264" {...ln}/>
      <text x="28" y="42" textAnchor="middle" fontFamily="var(--z-font-body), sans-serif" fontWeight="800" fontSize="32" fill={INK}>t</text>
      </g>
      <rect x="26" y="20" width="228" height="120" rx="30" fill="#cbd6dd" {...ln}/>
      <path d="M46 140V150M234 140V150" {...ln} strokeWidth="10"/>
      <rect x="250" y="58" width="20" height="16" rx="5" fill={RED} {...ln}/>
      <Win x={66} y={58} w={42} h={42} open={open} />
      <Win x={172} y={58} w={42} h={42} open={open} />
      <path d="M124 140V92Q124 76 140 76T156 92V140" fill={BLUE} {...ln}/>
    </>;
  }
}

/** Tuppy the tapir, the hotel's bellhop, in a 140 x 176 box. */
export function Tuppy() {
  return <>
      <path d="M22 172Q22 112 70 112T118 172Z" fill={BLUE} {...ln}/>
      <path d="M70 116V172" stroke={INK} strokeWidth="3"/>
      <g fill={YELLOW}>
      <circle cx="58" cy="132" r="4"/>
      <circle cx="82" cy="132" r="4"/>
      <circle cx="58" cy="152" r="4"/>
      <circle cx="82" cy="152" r="4"/>
      </g>
      <path d="M34 44Q20 20 38 22T54 42ZM106 44Q120 20 102 22T86 42Z" fill="#30343f" {...ln}/>
      <path d="M34 26l8 0M98 26l8 0" stroke="#fff" strokeWidth="5" strokeLinecap="round"/>
      <path d="M28 74Q28 36 70 36T112 74Q112 98 92 104Q90 126 70 126T48 104Q28 98 28 74Z" fill="#30343f" {...ln}/>
      <path d="M54 88Q54 122 70 122T86 88Q70 78 54 88Z" fill="#6b7080"/>
      <circle cx="64" cy="112" r="3" fill={INK}/>
      <circle cx="76" cy="112" r="3" fill={INK}/>
      <circle cx="50" cy="72" r="9" fill="#fff"/>
      <circle cx="90" cy="72" r="9" fill="#fff"/>
      <circle cx="52" cy="73" r="4.5" fill={INK}/>
      <circle cx="88" cy="73" r="4.5" fill={INK}/>
      <path d="M46 38V18Q70 10 94 18V38Q70 30 46 38Z" fill={RED} {...ln}/>
      <path d="M46 34Q70 26 94 34" stroke={YELLOW} strokeWidth="5" fill="none"/>
  </>;
}

// ---- The tray: every thing in a 100 x 100 box.
function Thing({ kind, colour }: { kind: ItemKind; colour: Colour }) {
  const c = fills[colour];
  switch (kind) {
    case 'apple': return <><path d="M50 30C36 18 12 26 14 54C16 80 36 94 50 86C64 94 84 80 86 54C88 26 64 18 50 30Z" fill={c} {...ln} /><path d="M50 30Q50 16 58 8" fill="none" {...ln} /><path d="M58 18Q70 6 82 14Q74 26 58 18Z" fill={GREEN} {...ln} /></>;
    case 'banana': return <g transform="translate(-4 6)"><path d="M22 18Q24 74 84 76Q90 78 88 66Q48 62 36 14Z" fill={c} {...ln} /><path d="M22 18L24 8 34 8 36 14Z" fill="#6b4a1e" {...ln} /></g>;
    case 'egg': return <path d="M50 14C69 14 78 50 78 64A28 28 0 0 1 22 64C22 50 31 14 50 14Z" fill="#ffffff" {...ln} />;
    case 'fish': return <><path d="M68 50L92 28V72Z" fill={c} {...ln} /><ellipse cx="42" cy="50" rx="34" ry="24" fill={c} {...ln} /><path d="M44 34Q54 50 44 66" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" /><circle cx="24" cy="44" r="6" fill="#ffffff" /><circle cx="23" cy="44" r="3" fill={INK} /></>;
    case 'umbrella': return <><path d="M50 48V84Q50 94 60 94T70 84" fill="none" {...ln} strokeWidth={6} /><path d="M8 50Q14 10 50 10T92 50Q80 40 71 50Q60 40 50 50Q40 40 29 50Q20 40 8 50Z" fill={c} {...ln} /></>;
    case 'hat': return <><path d="M24 64Q22 22 50 22T76 64Z" fill={c} {...ln} /><rect x="16" y="58" width="68" height="20" rx="9" fill="#ffffff" {...ln} /><circle cx="50" cy="17" r="10" fill="#ffffff" {...ln} /></>;
    case 'cup': return <><path d="M70 38Q94 34 90 54T66 70" fill="none" {...ln} strokeWidth={8} /><path d="M16 24H74V66Q74 86 54 86H36Q16 86 16 66Z" fill={c} {...ln} /><path d="M17 42H73" stroke="#ffffff" strokeWidth="6" /></>;
    case 'book': return <><path d="M22 14H80V78H28Q18 78 18 84V20Q18 14 22 14Z" fill={c} {...ln} /><path d="M80 78V90H28Q18 90 18 84T28 78Z" fill="#ffffff" {...ln} /><rect x="36" y="28" width="30" height="16" rx="3" fill="#ffffff" /></>;
    case 'ball': return <><circle cx="50" cy="50" r="36" fill={c} {...ln} /><path d="M20 32Q50 52 80 32M20 68Q50 48 80 68" fill="none" stroke="#ffffff" strokeWidth="6" /><circle cx="50" cy="50" r="36" fill="none" {...ln} /></>;
    case 'sock': return <><path d="M36 10H68V52L88 70Q92 88 72 90Q58 90 36 66Z" fill={c} {...ln} /><path d="M37 25H67" stroke="#ffffff" strokeWidth="9" /></>;
  }
}
/** Where one to four of a thing sit in the box: x, y and size. */
const spots: Record<Item['count'], [number, number, number][]> = {
  1: [[0, 0, 1]], 2: [[0, 24, 0.52], [48, 24, 0.52]], 3: [[25, 0, 0.5], [0, 50, 0.5], [50, 50, 0.5]], 4: [[0, 0, 0.5], [50, 0, 0.5], [0, 50, 0.5], [50, 50, 0.5]],
};
export function ItemArt({ item, size }: { item: Item; size?: number }) {
  return <svg viewBox="0 0 100 100" width={size} height={size} className="wh-item" aria-hidden="true">{spots[item.count].map(([x, y, s]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}><Thing kind={item.kind} colour={item.colour} /></g>)}</svg>;
}

// ---- Guests, in a 200 x 260 box. The head sits in the same place for each, so a sock lands on any of them.
export type Mood = 'calm' | 'puzzled' | 'happy';
function Eyes({ mood, y = 74, on = '#ffffff' }: { mood: Mood; y?: number; on?: string }) {
  if (mood === 'happy') return <path d={`M58 ${y + 4}Q66 ${y - 8} 74 ${y + 4}M126 ${y + 4}Q134 ${y - 8} 142 ${y + 4}`} fill="none" stroke={on} strokeWidth="5" strokeLinecap="round" />;
  const dy = mood === 'puzzled' ? -5 : 1;
  return <><circle cx="66" cy={y} r="11" fill="#ffffff" stroke={INK} strokeWidth="2" /><circle cx="134" cy={y} r="11" fill="#ffffff" stroke={INK} strokeWidth="2" /><circle cx="67" cy={y + dy} r="5" fill={INK} /><circle cx="133" cy={y + dy} r="5" fill={INK} /></>;
}
function Mouth({ mood, y = 118 }: { mood: Mood; y?: number }) {
  if (mood === 'happy') return <path d={`M78 ${y - 2}Q100 ${y + 28} 122 ${y - 2}Z`} fill={RED} {...ln} />;
  return <path d={mood === 'puzzled' ? `M82 ${y + 8}Q92 ${y - 2} 100 ${y + 8}T118 ${y + 6}` : `M84 ${y}Q100 ${y + 12} 116 ${y}`} fill="none" {...ln} />;
}
const pyjamas: Record<GuestId, string> = { bear: RED, turtle: BLUE, bird: GREEN, tiger: BLUE };

export function Guest({ id, mood }: { id: GuestId; mood: Mood }) {
  return <svg viewBox="0 0 200 260" className="wh-guest" aria-hidden="true">
    {id === 'turtle' && <path d="M8 260Q4 150 100 146T192 260Z" fill="#8a5a2b" {...ln} />}
    <path d="M30 260Q24 150 100 150T170 260Z" fill="#ffffff" {...ln} />
    <path d="M58 162V258M84 156V258M116 156V258M142 162V258" stroke={pyjamas[id]} strokeWidth="8" />
    {id === 'bear' && <>
      <path d="M64 158Q100 196 136 158" fill="none" stroke="#f2a93b" strokeWidth="12" strokeLinecap="round" />
      <circle cx="42" cy="44" r="20" fill="#3a2a22" {...ln} /><circle cx="158" cy="44" r="20" fill="#3a2a22" {...ln} />
      <ellipse cx="100" cy="92" rx="78" ry="70" fill="#3a2a22" {...ln} /><ellipse cx="100" cy="112" rx="48" ry="38" fill="#e7bd86" />
      <ellipse cx="100" cy="94" rx="14" ry="9" fill={INK} /><Eyes mood={mood} /><Mouth mood={mood} />
    </>}
    {id === 'turtle' && <>
      <ellipse cx="100" cy="92" rx="70" ry="70" fill="#7fb85a" {...ln} />
      <path d="M62 36Q74 26 84 34M116 30Q130 28 136 40" fill="none" stroke={GREEN} strokeWidth="8" strokeLinecap="round" />
      <circle cx="93" cy="98" r="3" fill={INK} /><circle cx="107" cy="98" r="3" fill={INK} /><Eyes mood={mood} on={INK} /><Mouth mood={mood} />
    </>}
    {id === 'bird' && <>
      <ellipse cx="100" cy="92" rx="72" ry="70" fill="#2d3340" {...ln} />
      <path d="M72 82Q100 70 128 82L112 132Q100 146 88 132Z" fill={YELLOW} {...ln} />
      <path d="M74 80Q74 40 104 40Q132 44 126 80Q100 68 74 80Z" fill="#e8792b" {...ln} />
      {mood === 'happy' ? <path d="M82 108Q100 124 118 108L112 128Q100 138 88 128Z" fill={RED} {...ln} /> : <path d={mood === 'puzzled' ? 'M80 108Q90 100 100 108T120 106' : 'M80 104Q100 116 120 104'} fill="none" {...ln} />}
      <g transform="translate(-10 0)"><Eyes1 mood={mood} x={60} /></g><g transform="translate(10 0)"><Eyes1 mood={mood} x={140} /></g>
    </>}
    {id === 'tiger' && <>
      <circle cx="44" cy="42" r="20" fill="#f08a24" {...ln} /><circle cx="156" cy="42" r="20" fill="#f08a24" {...ln} />
      <circle cx="44" cy="42" r="8" fill="#ffffff" /><circle cx="156" cy="42" r="8" fill="#ffffff" />
      <ellipse cx="100" cy="92" rx="78" ry="70" fill="#f08a24" {...ln} />
      <path d="M100 24V48M82 28V44M118 28V44M26 84H44M26 102H42M174 84H156M174 102H158" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="100" cy="116" rx="46" ry="34" fill="#ffffff" /><path d="M88 90H112L100 102Z" fill={INK} {...ln} /><Eyes mood={mood} on={INK} /><Mouth mood={mood} />
    </>}
  </svg>;
}
/** The bird's eyes sit either side of a big beak, so each is drawn alone. */
function Eyes1({ mood, x }: { mood: Mood; x: number }) {
  if (mood === 'happy') return <path d={`M${x - 8} 80Q${x} 68 ${x + 8} 80`} fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />;
  return <><circle cx={x} cy="76" r="10" fill="#ffffff" /><circle cx={x} cy={mood === 'puzzled' ? 71 : 77} r="5" fill={INK} /></>;
}

// ---- Things in the guest's room.
export function WindowArt({ open }: { open: boolean }) {
  return <svg viewBox="0 0 150 160" aria-hidden="true">
    {open ? <><rect x="10" y="8" width="130" height="136" fill="#fff3b0" {...ln} strokeWidth={6} /><circle cx="92" cy="48" r="20" fill="#f2a93b" /><path d="M13 110Q50 84 90 108T137 100V141H13Z" fill={GREEN} /><path d="M10 8L30 22V132L10 144ZM140 8L120 22V132L140 144Z" fill={GREEN} {...ln} /></>
      : <><rect x="10" y="8" width="130" height="136" fill={GREEN} {...ln} strokeWidth={6} /><path d="M75 8V144M24 36H62M24 60H62M24 84H62M24 108H62M88 36H126M88 60H126M88 84H126M88 108H126" {...ln} /></>}
    <rect x="2" y="142" width="146" height="14" fill="#ffffff" {...ln} />
  </svg>;
}
export function LampArt({ on }: { on: boolean }) {
  return <svg viewBox="0 0 90 190" aria-hidden="true"><path d="M45 66V176M20 182H70" {...ln} strokeWidth={7} /><path d="M24 8H66L84 68H6Z" fill={on ? YELLOW : '#8b95a3'} {...ln} /></svg>;
}
export function BoxArt({ open }: { open: boolean }) {
  return <svg viewBox="0 0 120 120" aria-hidden="true">
    {open && <><circle cx="60" cy="42" r="26" fill={RED} {...ln} /><path d="M38 32Q60 46 82 32" fill="none" stroke="#ffffff" strokeWidth="6" /></>}
    <rect x="14" y="58" width="92" height="56" fill="#b98046" {...ln} />
    {open ? <path d="M14 58L2 40M106 58L118 40" {...ln} strokeWidth={7} /> : <path d="M8 44H112V62H8Z" fill="#cf9a5e" {...ln} />}
    <rect x="50" y="76" width="20" height="16" rx="3" fill={YELLOW} {...ln} />
  </svg>;
}
export function KeyArt({ on }: { on: boolean }) {
  const c = on ? '#a87400' : '#66738a';
  return <svg viewBox="0 0 30 52" className="wh-key" opacity={on ? 1 : 0.55} aria-hidden="true"><circle cx="15" cy="13" r="9" fill="none" stroke={c} strokeWidth="6" /><path d="M15 22V48M15 38H24M15 46H22" stroke={c} strokeWidth="6" fill="none" /></svg>;
}
export function StarArt({ on }: { on: boolean }) {
  return <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden="true"><path d="M24 4l6 13 14 2-10 10 2 15-12-7-12 7 2-15L4 19l14-2z" fill={on ? YELLOW : '#ffffff'} stroke={INK} strokeWidth="3" strokeLinejoin="round" /></svg>;
}
export function SpeakerArt() {
  return <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path d="M4 12H10L18 5V27L10 20H4Z" fill="#ffffff" /><path d="M22 11Q26 16 22 21M25 7Q32 16 25 25" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>;
}
