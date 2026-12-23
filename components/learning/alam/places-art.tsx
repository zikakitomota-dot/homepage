import type { ReactNode } from 'react';
import type { KinId, OrganId, PartId, SizeId } from '@/lib/learning/rumah-saya';
import { parts } from '@/lib/learning/rumah-saya';
import type { ScreenId, TeamId } from '@/lib/learning/balai-keselamatan';
import type { CraftId, GlowId, LostId, MarkId } from '@/lib/learning/menara-tinjau';
import type { ProblemId, ShowId } from '@/lib/learning/markas-adiwira';

// Pictures for Rumah Saya, Balai Keselamatan, Menara Tinjau and Markas Adiwira. Every one is drawn here, landmarks included.
const ink = '#1a1a1a', skin = '#c68a5e', hair = '#2b1d14';
const S = { stroke: ink, strokeWidth: 2.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const Art = ({ size, w = 100, h = 100, children }: { size?: number; w?: number; h?: number; children: ReactNode }) => <svg viewBox={`0 0 ${w} ${h}`} width={size ?? '100%'} height={size ? (size * h) / w : undefined} aria-hidden="true" className="ka-art">{children}</svg>;
function Limb({ d, c, w = 8 }: { d: string; c: string; w?: number }) {
  const line = { d, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return <><path {...line} stroke={ink} strokeWidth={w + 4} /><path {...line} stroke={c} strokeWidth={w} /></>;
}

// ---- Rumah Saya
/** One body part, drawn around (0, 0). flip mirrors it for the other side. */
function Part({ id, flip }: { id: PartId; flip: boolean }) {
  const art = (() => {
    switch (id) {
      case 'mata': return <><circle r="13" fill="#ffffff" {...S} /><circle cx="2" cy="2" r="6" fill={ink} /><circle cx="4" cy="-1" r="2" fill="#ffffff" /></>;
      case 'telinga': return <><path d="M8-16q-22-6-24 12 0 18 16 22 8-2 8-10z" fill={skin} {...S} /><path d="M0-6q-9 0-8 8 1 6 6 8" fill="none" {...S} strokeWidth="2" /></>;
      case 'hidung': return <><path d="M0-14q-4 10-11 18 0 8 11 7 11 1 11-7Q4-4 0-14z" fill="#b5764a" {...S} /><path d="M-4 6h.1M4 6h.1" stroke={ink} strokeWidth="4" strokeLinecap="round" /></>;
      case 'mulut': return <path d="M-20-6q20 8 40 0-4 20-20 20T-20-6z" fill="#9b2c1d" {...S} />;
      case 'tangan': return <path d="M-10-14h18q4 14 2 22l-4 8h-4l-2-6-2 8h-5l-1-8-4 6h-4l-1-12-7-4q-2-6 5-6l7 3z" fill={skin} {...S} />;
      case 'kaki': return <path d="M-8-14h16v14q14 2 14 12h-30z" fill={skin} {...S} />;
    }
  })();
  return <g transform={flip ? 'scale(-1 1)' : undefined}>{art}</g>;
}
export const PartArt = ({ id, size = 56 }: { id: PartId; size?: number }) => <svg viewBox="-26 -24 52 48" width={size} height={size} aria-hidden="true"><Part id={id} flip={false} /></svg>;
/** The figure in Adi's mirror. on says which part sits at which place, so a nose can land where the ears go. */
export function MirrorBody({ on }: { on: Partial<Record<PartId, PartId>> }) {
  return <svg viewBox="0 0 220 310" className="ka-mirror-svg" aria-hidden="true">
    <path d="M78 176h64l10 66H68z" fill="#2f7fc1" {...S} strokeWidth="3" />
    <Limb d="M76 186L40 212" c="#2f7fc1" w={16} /><Limb d="M144 186L180 212" c="#2f7fc1" w={16} />
    <Limb d="M90 246V274" c="#1f4f8a" w={18} /><Limb d="M130 246V274" c="#1f4f8a" w={18} />
    <circle cx="110" cy="92" r="76" fill={skin} {...S} strokeWidth="3" />
    <path d="M36 78Q38 14 110 14t74 64q-20-34-74-34T36 78z" fill={hair} />
    {(Object.keys(on) as PartId[]).map((place) => parts[place].at.map(([x, y], n) => <g key={`${place}${n}`} transform={`translate(${x} ${y})`}><Part id={on[place]!} flip={n === 1} /></g>))}
  </svg>;
}

export function OrganArt({ id, size = 60 }: { id: OrganId; size?: number }) {
  if (id === 'mata' || id === 'telinga' || id === 'hidung') return <PartArt id={id} size={size} />;
  return <Art size={size}>{id === 'lidah'
    ? <><path d="M10 34q40 14 80 0-6 34-40 34T10 34z" fill="#9b2c1d" {...S} /><path d="M32 52q18-10 36 0v18q0 20-18 20T32 70z" fill="#f28a9a" {...S} /><path d="M50 56v18" {...S} strokeWidth="2" /></>
    : <><path d="M34 94V60L20 44q-2-8 6-8l12 10V18q0-6 6-6t6 6v22V12q0-6 6-6t6 6v28V18q0-6 6-6t6 6v28V30q0-5 5-5t5 5v34q0 16-12 30z" fill={skin} {...S} /></>}</Art>;
}
/** What was behind the curtain, or the curtain itself. */
export function MysteryArt({ id, open }: { id: OrganId; open: boolean }) {
  const thing = (() => {
    switch (id) {
      case 'mata': return <><ellipse cx="100" cy="60" rx="30" ry="36" fill="#d9341f" {...S} /><path d="M94 96l6 6 6-6z" fill="#d9341f" {...S} /><path d="M100 102q-10 18 0 36" fill="none" {...S} strokeWidth="2" /></>;
      case 'telinga': return <><path d="M72 138q-8-42 28-46 36 4 28 46z" fill="#f0a35e" {...S} /><circle cx="100" cy="68" r="28" fill="#f0a35e" {...S} /><path d="M76 52l2-24 16 14M124 52l-2-24-16 14" fill="#f0a35e" {...S} /><circle cx="90" cy="66" r="3.5" fill={ink} /><circle cx="110" cy="66" r="3.5" fill={ink} /><ellipse cx="100" cy="80" rx="7" ry="6" fill="#9b2c1d" stroke={ink} strokeWidth="2" /><path d="M146 44q10 10 0 22M158 36q18 18 0 38" fill="none" {...S} /></>;
      case 'hidung': return <><path d="M52 72h96v40q0 24-24 24H76q-24 0-24-24z" fill="#7a8791" {...S} /><ellipse cx="100" cy="72" rx="48" ry="12" fill="#d9822b" {...S} /><circle cx="84" cy="70" r="6" fill="#f0c04a" /><circle cx="114" cy="73" r="6" fill="#7a3f12" /><path d="M76 46q-8-10 0-20M100 44q-8-10 0-20M124 46q-8-10 0-20" fill="none" stroke="#8a8a8a" strokeWidth="4" strokeLinecap="round" /></>;
      case 'lidah': return <><path d="M66 92q-10-44 36-52 40 6 34 48-10 42-40 42-26-4-30-38z" fill="#ffb02e" {...S} /><path d="M102 40q2-14 18-18" fill="none" {...S} strokeWidth="4" /><path d="M120 22q18-6 24 8-16 8-24-8z" fill="#5fa84f" {...S} /></>;
      case 'kulit': return <><circle cx="100" cy="104" r="32" fill="#c48a52" {...S} /><circle cx="100" cy="62" r="24" fill="#c48a52" {...S} /><circle cx="80" cy="44" r="10" fill="#c48a52" {...S} /><circle cx="120" cy="44" r="10" fill="#c48a52" {...S} /><circle cx="92" cy="60" r="3" fill={ink} /><circle cx="108" cy="60" r="3" fill={ink} /><ellipse cx="100" cy="70" rx="7" ry="5" fill="#6b4423" /></>;
    }
  })();
  const hidden = id === 'kulit' ? <><rect x="46" y="40" width="108" height="98" rx="6" fill="#8a5a33" {...S} /><ellipse cx="100" cy="86" rx="26" ry="20" fill="#241811" {...S} /></>
    : id === 'hidung' ? <><path d="M52 72h96v40q0 24-24 24H76q-24 0-24-24z" fill="#7a8791" {...S} /><path d="M48 72q6-32 52-32t52 32z" fill="#9fb0ba" {...S} /><circle cx="100" cy="36" r="7" fill={ink} /></>
      : id === 'lidah' ? <>{thing}<circle cx="100" cy="86" r="17" fill="#fff" {...S} /><text x="100" y="94" textAnchor="middle" fontSize="24" fontWeight="800" fill={ink}>?</text></>
        : <><path d="M40 24h120v112H40z" fill="#8f3fa8" {...S} /><path d="M60 26v108M80 26v108M100 26v108M120 26v108M140 26v108" stroke="#6b2580" strokeWidth="4" /><path d="M30 22h140" {...S} strokeWidth="6" /></>;
  return <svg viewBox="0 0 200 150" className="ka-scene" aria-hidden="true"><rect x="3" y="3" width="194" height="144" rx="16" fill="#e6f3fb" {...S} />{open ? thing : hidden}</svg>;
}

const bodyAt: Record<SizeId, { s: number; colour: string }> = { s: { s: 0.5, colour: '#f2b134' }, m: { s: 0.74, colour: '#e2664f' }, l: { s: 1, colour: '#2f7fc1' } };
export const ShirtArt = ({ id, size = 76 }: { id: SizeId; size?: number }) => <Art size={size}><path d="M50 8v10" {...S} fill="none" /><g transform={`translate(50 ${18 + 32 * bodyAt[id].s}) scale(${bodyAt[id].s * 1.05})`}><Shirt colour={bodyAt[id].colour} /></g></Art>;
const Shirt = ({ colour }: { colour: string }) => <path d="M-14-30Q0-20 14-30L40-16 32 4 22-1V32H-22V-1L-32 4-40-16z" fill={colour} {...S} />;
/** One child at three ages, on a height wall. shirts[age] is the shirt being worn, right or wrong. */
export function GrowWall({ shirts, now }: { shirts: Partial<Record<SizeId, SizeId>>; now: SizeId | null }) {
  const x: Record<SizeId, number> = { s: 56, m: 146, l: 250 };
  return <svg viewBox="0 0 320 210" className="ka-scene" aria-hidden="true">
    <rect x="3" y="3" width="314" height="204" rx="16" fill="#fff6d6" {...S} />
    {[0, 1, 2, 3, 4, 5].map((n) => <path key={n} d={`M8 ${190 - n * 30}h${n % 2 ? 12 : 20}`} stroke="#8a6d1c" strokeWidth="3" />)}
    <path d="M6 190h308" {...S} />
    {(['s', 'm', 'l'] as SizeId[]).map((id) => { const { s } = bodyAt[id], shirt = shirts[id]; return <g key={id}>
      {now === id && <path d={`M${x[id] - 8} ${190 - 160 * s - 20}h16l-8 11z`} fill="#c2412d" stroke={ink} strokeWidth="2" />}
      <g transform={`translate(${x[id]} 190) scale(${s})`}>
        <Limb d="M-10-34V-6" c="#1f4f8a" w={12} /><Limb d="M10-34V-6" c="#1f4f8a" w={12} />
        <path d="M-22-92h44v56h-44z" fill="#ffffff" {...S} /><Limb d="M-22-84L-38-56" c={skin} w={7} /><Limb d="M22-84L38-56" c={skin} w={7} />
        {shirt && <g transform={`translate(0 -66) scale(${(bodyAt[shirt].s / s) * 1.08})`}><Shirt colour={bodyAt[shirt].colour} /></g>}
        <circle cy="-122" r="30" fill={skin} {...S} />
        {id === 's' ? <path d="M-4-150q8-8 6 6" fill="none" {...S} strokeWidth="4" /> : <path d="M-30-124q0-30 30-30t30 30q-12-12-30-12t-30 12z" fill={hair} />}
        <circle cx="-10" cy="-120" r="3.4" fill={ink} /><circle cx="10" cy="-120" r="3.4" fill={ink} /><path d="M-8-108q8 7 16 0" fill="none" {...S} />
      </g>
    </g>; })}
  </svg>;
}

type Look = { skin?: string; hair?: string; scarf?: string; glasses?: boolean; tash?: boolean; long?: boolean; tail?: boolean; small?: boolean };
/** A friendly face. sad is only used for lonely Grandma. */
const Face = ({ skin: sk = skin, hair: hr = hair, scarf, glasses, tash, long, tail, small, sad }: Look & { sad?: boolean }) => <g transform={small ? 'translate(9 14) scale(.82)' : undefined}>
  <path d="M18 98q2-26 32-26t32 26z" fill={scarf ?? '#5c8fc4'} {...S} />
  {scarf && <path d="M50 10q34 0 34 38 0 26-16 34H32Q16 74 16 48q0-38 34-38z" fill={scarf} {...S} />}
  {long && <path d="M22 44v34h12V40zM78 44v34H66V40z" fill={hr} {...S} />}
  {tail && <><circle cx="18" cy="36" r="10" fill={hr} {...S} /><circle cx="82" cy="36" r="10" fill={hr} {...S} /></>}
  <circle cx="50" cy="48" r={scarf ? 24 : 27} fill={sk} {...S} />
  {!scarf && <path d="M23 46q0-28 27-28t27 28q-10-13-27-13T23 46z" fill={hr} {...S} strokeWidth="1.5" />}
  <circle cx="41" cy="48" r="2.8" fill={ink} /><circle cx="59" cy="48" r="2.8" fill={ink} />
  {glasses && <><circle cx="41" cy="48" r="8" fill="none" {...S} strokeWidth="2" /><circle cx="59" cy="48" r="8" fill="none" {...S} strokeWidth="2" /><path d="M49 48h2" {...S} strokeWidth="2" /></>}
  {tash && <path d="M40 58q10-6 20 0-10 4-20 0z" fill={hr} />}
  <path d={sad ? 'M43 65q7-6 14 0' : 'M42 61q8 7 16 0'} fill="none" {...S} />
</g>;
const looks: Record<KinId, Look> = {
  ibu: { scarf: '#c96a8d' }, bapa: { tash: true }, adik: { small: true, tail: true, skin: '#e0ae82' }, abang: { skin: '#a86f45' },
  kakak: { long: true, skin: '#e8bf98' }, datuk: { hair: '#dcdcdc', glasses: true, tash: true }, nenek: { hair: '#dcdcdc', glasses: true, long: true, skin: '#e0ae82' }, penjaga: { scarf: '#4f9a8a', glasses: true, skin: '#8a5a3a' },
};
export const KinArt = ({ id, size = 68 }: { id: KinId; size?: number }) => <Art size={size}><Face {...looks[id]} /></Art>;

// ---- Balai Keselamatan
/** A small full figure standing on (x, y). */
function Kid({ x, y, s = 1, c = '#2f7fc1', pose = 'stand', hr = hair }: { x: number; y: number; s?: number; c?: string; pose?: 'stand' | 'run' | 'sit'; hr?: string }) {
  const legs = { stand: ['M-5-22V-3', 'M5-22V-3'], run: ['M-3-22L-16-6', 'M3-22L14-12 20-3'], sit: ['M-4-14H16', 'M4-14H22'] }[pose];
  const lift = pose === 'sit' ? 8 : 0;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {legs.map((d) => <Limb key={d} d={d} c="#1f4f8a" w={6} />)}
    <g transform={`translate(0 ${lift})`}><Limb d={pose === 'run' ? 'M0-40L16-48' : 'M-8-40L-16-26'} c={skin} w={4} /><Limb d={pose === 'run' ? 'M0-40L-16-30' : 'M8-40L16-26'} c={skin} w={4} />
      <path d="M-9-46h18v24H-9z" fill={c} {...S} /><circle cy="-58" r="13" fill={skin} {...S} /><path d="M-13-59q0-13 13-13t13 13q-5-6-13-6t-13 6z" fill={hr} /><circle cx="-4" cy="-57" r="1.7" fill={ink} /><circle cx="5" cy="-57" r="1.7" fill={ink} /><path d="M-3-51q4 3 7 0" fill="none" {...S} strokeWidth="1.6" /></g>
  </g>;
}
const Stairs = () => <path d="M10 104h36V84h34V64h34V44h36v60z" fill="#d9c3a3" {...S} />;
const Ball = ({ x, y }: { x: number; y: number }) => <g><circle cx={x} cy={y} r="8" fill="#ffce00" {...S} /><path d={`M${x - 8} ${y}h16`} stroke={ink} strokeWidth="1.5" /></g>;
/** One patrol screen. fixed shows the danger made safe. */
export function ScreenArt({ id, fixed }: { id: ScreenId; fixed: boolean }) {
  const room = (wall: string, floor: string) => <><rect width="160" height="110" fill={wall} /><rect y="86" width="160" height="24" fill={floor} /></>;
  const art = (() => {
    switch (id) {
      case 'gunting': return <>{room('#fbe9d2', '#c9a27a')}<Kid x={52} y={100} />{fixed ? <><rect x="98" y="50" width="44" height="44" fill="#8a5a33" {...S} /><path d="M98 66h44M116 58h8M116 80h8" {...S} /></> : <g transform="translate(94 66) rotate(-20)"><circle cx="-6" cy="12" r="7" fill="none" stroke="#c2412d" strokeWidth="5" /><circle cx="10" cy="12" r="7" fill="none" stroke="#c2412d" strokeWidth="5" /><path d="M-3 6L16-26M7 6L-10-26" stroke="#5f6a72" strokeWidth="5" strokeLinecap="round" /></g>}</>;
      case 'mancis': return <>{room('#fbe9d2', '#c9a27a')}<Kid x={fixed ? 44 : 60} y={100} c="#e2664f" />{fixed ? <Kid x={112} y={102} s={1.25} c="#1d6b3c" /> : <><path d="M92 74l18-12" stroke="#b5793f" strokeWidth="4" strokeLinecap="round" /><path d="M112 62q-10-10 0-24 12 14 0 24z" fill="#f08c3a" {...S} /></>}<g transform={fixed ? 'translate(74 62)' : 'translate(116 82)'}><rect width="20" height="12" fill="#e2664f" {...S} strokeWidth="2" /></g></>;
      case 'tv': return <>{room('#e6eefb', '#b9a5cf')}<rect x="98" y="34" width="54" height="38" rx="4" fill="#333" {...S} /><rect x="103" y="39" width="44" height="28" fill="#9fd3f0" /><path d="M125 72v14" {...S} /><rect x="8" y="66" width="78" height="30" rx="8" fill="#c96a8d" {...S} /><Kid x={28} y={92} pose="sit" c="#1d6b3c" /><Kid x={56} y={92} pose="sit" s={0.85} /></>;
      case 'tangga': return <>{room('#e6f3fb', '#cfcfcf')}<Stairs /><path d="M30 60L132 6" stroke="#8a5a33" strokeWidth="4" /><Kid x={98} y={64} s={0.8} pose={fixed ? 'stand' : 'run'} />{!fixed && <path d="M62 34h14M58 44h14" {...S} />}</>;
      case 'padang': return <><rect width="160" height="110" fill="#bfe6fa" /><rect y="60" width="160" height="50" fill="#7cc36b" /><path d="M112 66V34h40v32" fill="none" stroke="#fff" strokeWidth="4" /><Kid x={70} y={100} pose="run" s={0.85} /><Ball x={98} y={98} /><Kid x={28} y={100} s={1.2} c="#c96a8d" /></>;
      case 'baca': return <>{room('#f3ead8', '#b98d5f')}<path d="M10 14h140v40H10zM10 34h140" fill="#a8703d" {...S} />{[18, 32, 46, 74, 92, 118, 134].map((x, n) => <rect key={x} x={x} y={18 + (n % 2) * 20} width="8" height="14" fill={['#c2412d', '#1f4f8a', '#ffce00'][n % 3]} stroke={ink} />)}<Kid x={72} y={104} pose="sit" c="#6b2fb3" /><path d="M78 72l14 5 14-5v14l-14 5-14-5z" fill="#fff" {...S} strokeWidth="2" /></>;
      case 'gelap': return <><rect width="160" height="110" fill={fixed ? '#56648f' : '#27304f'} /><rect y="86" width="160" height="24" fill="#3b3f4a" /><path d="M126 86V30M126 30h-16" stroke="#9aa3aa" strokeWidth="5" fill="none" />{fixed && <path d="M108 32L84 98h50z" fill="#ffe27a" opacity=".55" />}<circle cx="28" cy="22" r="8" fill="#ffe27a" /><Kid x={fixed ? 96 : 62} y={102} s={0.85} c="#f2b134" />{fixed && <Kid x={64} y={103} s={1.2} c="#1d6b3c" />}</>;
      case 'jalan': return <><rect width="160" height="110" fill="#bfe6fa" /><rect y="44" width="160" height="26" fill="#7cc36b" /><rect y="66" width="160" height="44" fill="#6a7077" /><path d="M0 90h160" stroke="#fff" strokeWidth="3" strokeDasharray="14 10" />{fixed ? <><Kid x={26} y={66} s={0.75} /><Kid x={58} y={67} c="#1d6b3c" /><Ball x={78} y={58} /></> : <><Kid x={42} y={92} s={0.85} pose="run" /><Ball x={74} y={92} /></>}<g transform="translate(120 82)"><path d="M-22 10V-4l8-14h26l8 14h4v14z" fill="#c2412d" {...S} /><path d="M-10-13h18l5 9h-28z" fill="#cfeef5" stroke={ink} /><circle cx="-12" cy="12" r="6" fill="#333" {...S} /><circle cx="14" cy="12" r="6" fill="#333" {...S} /></g></>;
      case 'lintasan': return <><rect width="160" height="110" fill="#bfe6fa" /><rect y="40" width="160" height="70" fill="#6a7077" />{[14, 38, 62, 86, 110, 134].map((x) => <rect key={x} x={x} y="58" width="13" height="50" fill="#fff" />)}<Kid x={64} y={98} s={1.15} c="#c96a8d" /><Kid x={94} y={98} s={0.85} /></>;
    }
  })();
  return <svg viewBox="0 0 160 110" className="ka-scene" aria-hidden="true">{art}</svg>;
}
export function TeamArt({ id }: { id: TeamId }) {
  const body = { polis: '#1f4f8a', bomba: '#c2412d', tentera: '#55703a', ambulans: '#ffffff' }[id];
  return <svg viewBox="0 0 160 100" className="ka-scene ka-plain" aria-hidden="true">
    {id === 'polis' ? <><path d="M10 74V54l22-6 16-22h48l22 22h26q8 4 6 26z" fill={body} {...S} strokeWidth="3" /><path d="M52 32h18v16H40zM76 32h18l14 16H76z" fill="#cfeef5" {...S} /><path d="M30 58h110" stroke="#fff" strokeWidth="6" /></>
      : <><rect x="8" y="24" width="98" height="50" rx="4" fill={body} {...S} strokeWidth="3" /><path d="M106 36h24l18 20v18h-42z" fill={body} {...S} strokeWidth="3" /><path d="M114 42h13l11 13h-24z" fill="#cfeef5" {...S} /></>}
    {id !== 'tentera' && <path d={id === 'polis' ? 'M62 26v-9h20v9z' : 'M112 36v-9h16v9z'} fill={id === 'polis' ? '#4aa8d8' : '#ffce00'} {...S} />}
    {id === 'bomba' && <><path d="M12 14h90M12 24h90M24 14v10M42 14v10M60 14v10M78 14v10" {...S} /><circle cx="42" cy="50" r="13" fill="#ffce00" {...S} /><circle cx="42" cy="50" r="5" fill="#fff" stroke={ink} strokeWidth="2" /></>}
    {id === 'tentera' && <><path d="M8 34q0-20 20-20h58q20 0 20 20z" fill="#7a9156" {...S} /><g fill="#3e5429"><ellipse cx="30" cy="52" rx="12" ry="6" /><ellipse cx="66" cy="44" rx="14" ry="6" /><ellipse cx="84" cy="62" rx="12" ry="5" /></g></>}
    {id === 'ambulans' && <><path d="M8 62h138" stroke="#c2412d" strokeWidth="6" /><path d="M56 56q-20-12-10-22 7-5 10 4 3-9 10-4 10 10-10 22z" fill="#c2412d" {...S} /></>}
    <circle cx="38" cy="78" r="12" fill="#333" {...S} /><circle cx="122" cy="78" r="12" fill="#333" {...S} /><circle cx="38" cy="78" r="4" fill="#ccc" /><circle cx="122" cy="78" r="4" fill="#ccc" />
  </svg>;
}
/** What the caller sees. */
export function CallArt({ id }: { id: TeamId }) {
  return <svg viewBox="0 0 200 110" className="ka-scene" aria-hidden="true"><rect width="200" height="110" fill="#dcedf7" /><rect y="88" width="200" height="22" fill="#9ccb86" />{(() => {
    switch (id) {
      case 'bomba': return <><path d="M56 92V48l44-30 44 30v44z" fill="#fff3dc" {...S} /><rect x="88" y="62" width="24" height="30" fill="#8a5a33" {...S} /><path d="M118 60q-10-18 4-34 0 10 8 12 2-10 10-14-2 12 8 22 6 14-12 20-12 2-18-6zM58 52q-8-14 4-26 2 10 10 12 6 12-2 18z" fill="#f08c3a" {...S} /></>;
      case 'polis': return <><rect x="24" y="30" width="96" height="62" fill="#f6d9a8" {...S} /><path d="M18 30h108l-6 14H24z" fill="#c2412d" {...S} /><rect x="38" y="54" width="34" height="38" fill="#4b3a2c" {...S} /><Kid x={158} y={96} pose="run" c="#444444" /><path d="M146 40h26v8h-26z" fill={ink} /><path d="M130 62q-14 4-12 18 12 8 22-2 0-12-10-16z" fill="#b5793f" {...S} /></>;
      case 'ambulans': return <><g transform="translate(58 92) rotate(-90)"><Kid x={0} y={0} s={1.3} hr="#dcdcdc" c="#1d6b3c" /></g><path d="M160 100q-8-22 2-30 8 4 6 14 10 2 14 14z" fill="#ffce00" {...S} /></>;
      case 'tentera': return <><path d="M96 92V16" {...S} strokeWidth="5" /><path d="M98 18h62v36H98z" fill="#fff" {...S} />{[0, 1, 2, 3].map((n) => <path key={n} d={`M99 ${20 + n * 9}h60`} stroke="#c2412d" strokeWidth="4" />)}<rect x="98" y="18" width="28" height="20" fill="#1f3f8a" /><path d="M112 22a6 6 0 1 0 4 10 7 7 0 0 1-4-10z" fill="#ffce00" /><circle cx="119" cy="28" r="2.5" fill="#ffce00" /><path d="M20 92q24-34 54 0z" fill="#5fa84f" {...S} /></>;
    }
  })()}</svg>;
}
/** The nosy fox who asks too much, and the safe door that shuts on the question. */
export const NosyFox = ({ shut }: { shut: boolean }) => <svg viewBox="0 0 220 130" className="ka-scene" aria-hidden="true"><rect width="220" height="130" fill="#efe4fb" />
  <path d="M60 130q0-34 40-34t40 34z" fill="#6b2fb3" {...S} /><path d="M62 46L58 14l26 16M138 46l4-32-26 16" fill="#e07a35" {...S} /><path d="M58 52q0-28 42-28t42 28q0 20-28 36-14 12-28 0-28-16-28-36z" fill="#e07a35" {...S} /><path d="M78 72q22-14 44 0-6 14-14 18-8 6-16 0-8-4-14-18z" fill="#fff" /><circle cx="82" cy="52" r="5" fill={ink} /><circle cx="118" cy="52" r="5" fill={ink} /><circle cx="100" cy="84" r="6" fill={ink} />
  <path d="M58 26h84v-6h-14V4H72v16H58z" fill="#333" {...S} />
  {shut && <g><rect x="26" y="6" width="168" height="118" rx="12" fill="#8f9ba3" {...S} strokeWidth="4" /><circle cx="110" cy="65" r="30" fill="#c9d2d8" {...S} strokeWidth="4" /><path d="M110 40v50M85 65h50" {...S} strokeWidth="6" /><circle cx="110" cy="65" r="8" fill="#ffce00" {...S} /></g>}
</svg>;

// ---- Menara Tinjau
export function GlowArt({ id, size = 72 }: { id: GlowId; size?: number }) {
  const flame = (x: number, y: number, k = 1) => <path transform={`translate(${x} ${y}) scale(${k})`} d="M0 0q-12-10 0-28 12 18 0 28z" fill="#ffb02e" {...S} />;
  return <Art size={size}>{(() => {
    switch (id) {
      case 'matahari': return <><circle cx="50" cy="50" r="22" fill="#ffce00" {...S} />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} transform={`rotate(${a} 50 50)`} d="M50 18V8" stroke="#d99a00" strokeWidth="6" strokeLinecap="round" />)}</>;
      case 'lilin': return <><rect x="38" y="42" width="24" height="46" rx="3" fill="#f7e7c8" {...S} />{flame(50, 40, 1.1)}</>;
      case 'api': return <>{flame(34, 76, 1.3)}{flame(66, 76, 1.3)}{flame(50, 78, 2)}<path d="M18 88l64-12M18 76l64 12" stroke={ink} strokeWidth="12" strokeLinecap="round" /><path d="M18 88l64-12M18 76l64 12" stroke="#8a5a33" strokeWidth="7" strokeLinecap="round" /></>;
      case 'suluh': return <><path d="M52 34L92 18v52L52 54z" fill="#fff2a8" /><rect x="8" y="36" width="34" height="16" rx="4" fill="#c2412d" {...S} /><path d="M42 34l14-8v36l-14-8z" fill="#7a8791" {...S} /></>;
      case 'bantal': return <><path d="M14 30q36 10 72 0-8 20 0 42-36-10-72 0 8-22 0-42z" fill="#cfe0f7" {...S} /><path d="M34 50q4 4 8 0M58 50q4 4 8 0" fill="none" {...S} /></>;
      case 'sudu': return <g transform="rotate(35 50 50)"><path d="M50 46v44" {...S} strokeWidth="8" /><path d="M50 46v44" stroke="#c9d2d8" strokeWidth="4" strokeLinecap="round" /><ellipse cx="50" cy="28" rx="14" ry="20" fill="#c9d2d8" {...S} /></g>;
      case 'kasut': return <><path d="M14 40h28q6 16 36 20 10 4 8 16H14z" fill="#1d6b3c" {...S} /><path d="M12 76h76v8H12z" fill="#fff" {...S} /><path d="M46 52l8-6M54 58l8-6" stroke="#fff" strokeWidth="3" /></>;
    }
  })()}</Art>;
}
export function LostArt({ id }: { id: LostId }) {
  return <Art>{id === 'kunci' ? <><circle cx="30" cy="50" r="17" fill="#ffce00" {...S} strokeWidth="4" /><circle cx="30" cy="50" r="6" fill="#fff" {...S} /><path d="M47 50h40v14M72 50v11" fill="none" {...S} strokeWidth="8" /></>
    : id === 'buku' ? <><path d="M50 28q-18-10-38-4v52q20-6 38 4 18-10 38-4V24q-20-6-38 4z" fill="#fff" {...S} strokeWidth="3" /><path d="M50 28v52M22 38h18M22 50h18M60 38h18M60 50h18" {...S} /></>
      : <><path d="M28 88q-6-30 22-34 28 4 22 34z" fill="#f0a35e" {...S} /><circle cx="50" cy="40" r="20" fill="#f0a35e" {...S} /><path d="M33 28l2-16 10 10M67 28l-2-16-10 10" fill="#f0a35e" {...S} /><circle cx="43" cy="40" r="2.5" fill={ink} /><circle cx="57" cy="40" r="2.5" fill={ink} /><path d="M46 47q4 3 8 0" fill="none" {...S} /></>}</Art>;
}
/** The tower, brighter with every light found (0 to 4). */
export const TowerArt = ({ lit }: { lit: number }) => <svg viewBox="0 0 320 130" className="ka-scene" aria-hidden="true"><rect width="320" height="130" fill={['#1d2440', '#2c3a63', '#4a6297', '#7fa6d0', '#bfe6fa'][lit]} />
  {lit > 0 && <path d={`M160 34L${160 - 46 * lit} 130H${160 + 46 * lit}z`} fill="#fff6b0" opacity=".6" />}
  <path d="M0 112q80-24 160-8t160-6v32H0z" fill={lit > 2 ? '#7cc36b' : '#34543d'} /><path d="M142 122l8-76h20l8 76z" fill="#fff" {...S} /><path d="M148 74h25M145 98h31" stroke="#c2412d" strokeWidth="9" /><rect x="144" y="24" width="32" height="22" rx="4" fill={lit ? '#ffce00' : '#6d757b'} {...S} /><path d="M140 24l20-14 20 14z" fill="#1f4f8a" {...S} />
</svg>;
export function CraftArt({ id, lit, size = 100 }: { id: CraftId; lit: boolean; size?: number }) {
  return <Art size={size}><rect width="100" height="100" rx="12" fill={lit ? '#3a2f5c' : '#e9e4f5'} />{(() => {
    switch (id) {
      case 'wayang': return <><rect x="12" y="14" width="76" height="62" fill={lit ? '#ffe9a8' : '#cfc8dd'} {...S} /><Puppet x={50} y={70} k={0.5} /><path d="M8 82h84" {...S} strokeWidth="7" /></>;
      case 'tanglung': return <>{lit && <circle cx="50" cy="52" r="44" fill="#ff9d5c" opacity=".45" />}<path d="M50 6v14" stroke={lit ? '#fff' : ink} strokeWidth="3" /><rect x="36" y="18" width="28" height="7" fill="#8a5a33" {...S} /><path d="M36 25q-28 26 0 52h28q28-26 0-52z" fill={lit ? '#ff6a3d' : '#b3533c'} {...S} /><path d="M50 25v52M40 25q-12 26 0 52M60 25q12 26 0 52" fill="none" {...S} strokeWidth="1.8" /><path d="M50 77v16" stroke="#ffce00" strokeWidth="5" /></>;
      case 'pelita': return <>{lit && <circle cx="66" cy="36" r="30" fill="#ffd66b" opacity=".45" />}<path d="M14 56q32 12 66-4-4 30-34 30T14 56z" fill="#b5653a" {...S} /><ellipse cx="44" cy="56" rx="26" ry="6" fill="#e0b13a" stroke={ink} strokeWidth="1.5" /><path d="M30 82h34l6 8H24z" fill="#8f4b28" {...S} />{lit && <path d="M72 50q-12-12 0-30 12 18 0 30z" fill="#ffce00" {...S} />}</>;
    }
  })()}</Art>;
}
/** A shadow puppet of our own: a mousedeer on a stick, standing on (x, y). */
function Puppet({ x, y, k }: { x: number; y: number; k: number }) {
  return <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M0 0V-30" stroke={ink} strokeWidth="4" /><path d="M-34-30q-6-22 14-26 22-4 34 0 8-10 8-22l-4-10 10 4 14 12q4 6-4 8-8 0-10 4-2 18-12 26l2 26h-6l-6-22h-22l-8 22h-6z" fill={ink} /><circle cx="29" cy="-78" r="2.4" fill="#ffe9a8" /></g>;
}
export const ShadowStage = ({ at, scale, goal }: { at: number; scale: number; goal: number }) => <svg viewBox="0 0 320 170" className="ka-scene" aria-hidden="true"><rect width="320" height="170" fill="#3a2f5c" />
  <rect x="14" y="14" width="170" height="142" fill="#ffe9a8" {...S} strokeWidth="4" />
  <path d={`M52 150h100V${150 - 88 * goal * 0.72}H52z`} fill="none" stroke="#a3361a" strokeWidth="3" strokeDasharray="7 6" />
  <Puppet x={92} y={150} k={scale * 0.72} />
  <path d="M296 96L190 30v112z" fill="#fff6b0" opacity=".25" /><Puppet x={196 + at * 13} y={150} k={0.62} />
  <rect x="284" y="84" width="24" height="30" rx="5" fill="#ffce00" {...S} /><path d="M296 114v36M280 152h32" stroke="#e6e6e6" strokeWidth="5" strokeLinecap="round" />
</svg>;

/** Seven landmarks, simplified by us, in a 240 x 160 view. */
export function MarkArt({ id }: { id: MarkId }) {
  const sky = <rect width="240" height="160" fill={id === 'giza' ? '#ffe3b0' : '#bfe6fa'} />;
  const art = (() => {
    switch (id) {
      case 'klcc': { const tower = (x: number) => <g key={x}><path d={`M${x} 8v18`} {...S} /><path d={`M${x - 6} 40q6-24 12 0z`} fill="#b9c6d0" {...S} /><path d={`M${x - 11} 60V42h22v18zM${x - 16} 84V60h32v24zM${x - 20} 148V84h40v64z`} fill="#d5dee5" {...S} />{[68, 76, 94, 104, 114, 124, 134].map((y) => <path key={y} d={`M${x - (y < 84 ? 14 : 18)} ${y}h${y < 84 ? 28 : 36}`} stroke="#7a8c99" strokeWidth="2" />)}</g>; return <><rect y="142" width="240" height="18" fill="#7cc36b" />{tower(82)}{tower(158)}<path d="M102 100h36" {...S} strokeWidth="9" /><path d="M102 100h36" stroke="#d5dee5" strokeWidth="4" /><path d="M120 104l-17 24M120 104l17 24" {...S} fill="none" /></>; }
      case 'jambatan': return <><path d="M0 74q30-28 64-10 20-10 40 10z" fill="#7cc36b" /><rect y="74" width="240" height="86" fill="#4aa8d8" />{[20, 50, 80, 110, 140, 170, 200, 230].map((x) => <path key={x} d={`M${x} 104v30`} stroke="#8d979e" strokeWidth="6" />)}<path d="M0 102h240" {...S} strokeWidth="10" /><path d="M0 102h240" stroke="#d5dee5" strokeWidth="5" />{[82, 158].map((x) => <g key={x}><path d={`M${x} 34v98`} {...S} strokeWidth="10" /><path d={`M${x} 34v98`} stroke="#e8edf0" strokeWidth="5" />{[12, 24, 36].map((d, n) => <path key={d} d={`M${x} ${40 + n * 14}L${x - d} 99M${x} ${40 + n * 14}L${x + d} 99`} stroke={ink} strokeWidth="1.8" />)}</g>)}<path d="M20 146q8-6 16 0t16 0M130 150q8-6 16 0t16 0" fill="none" stroke="#fff" strokeWidth="3" /></>;
      case 'kinabalu': return <><path d="M0 130L44 82 70 62l8-14 10 8 10-22 12 16 12-24 10 24 14-10 6 16 12-6 8 18 26 26 28 48z" fill="#8a949c" {...S} strokeWidth="3" /><path d="M78 66l8 22M110 52l4 26M138 54l-6 28M160 66l6 20" stroke="#5f6a72" strokeWidth="3" strokeLinecap="round" /><path d="M20 104q24-12 48 0t48 0 48 0 50 2" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity=".9" /><path d="M0 124q30-18 60-4t60-4 60 2 60-2v44H0z" fill="#3f8a4a" {...S} /></>;
      case 'giza': return <><circle cx="204" cy="30" r="14" fill="#ffce00" {...S} /><rect y="124" width="240" height="36" fill="#e6bd74" />{([[150, 62, 46], [92, 34, 72], [204, 88, 32]] as const).map(([x, top, half]) => <g key={x}><path d={`M${x - half} 130L${x} ${top}L${x + half} 130z`} fill="#dba856" {...S} /><path d={`M${x} ${top}L${x + half * 0.3} 130H${x + half}z`} fill="#b98236" /><path d={`M${x - half} 130L${x} ${top}L${x + half} 130z`} fill="none" {...S} /></g>)}<path d="M70 82h34M56 104h56" stroke="#a8762f" strokeWidth="1.8" /></>;
      case 'eiffel': return <><rect y="140" width="240" height="20" fill="#7cc36b" /><path d="M120 6v14" {...S} strokeWidth="4" /><path d="M116 20h8l4 46 12 36 26 44h-22q-4-26-24-26t-24 26H74l26-44 12-36z" fill="#a8764a" {...S} strokeWidth="3" /><path d="M106 66h28v7h-28zM92 100h56v8H92z" fill="#8a5a33" {...S} /><path d="M115 34l12 10-14 10 14 8M108 78l22 18M132 78l-22 18M92 114l14 14M148 114l-14 14M84 128l10 12M156 128l-10 12" stroke="#fff1dc" strokeWidth="2.5" strokeLinecap="round" /></>;
      case 'tembok': return <><path d="M0 104q50-60 100-20t140-40v116H0z" fill="#7cc36b" /><path d="M0 140q60-50 120-12t120-34v66H0z" fill="#5fa84f" /><path d="M-4 146C40 118 60 88 96 96s52 34 86 14 40-48 62-54" fill="none" stroke={ink} strokeWidth="21" /><path d="M-4 146C40 118 60 88 96 96s52 34 86 14 40-48 62-54" fill="none" stroke="#cdb795" strokeWidth="16" /><path d="M-4 140C40 112 60 82 96 90s52 34 86 14 40-48 62-54" fill="none" stroke="#8a7350" strokeWidth="5" strokeDasharray="6 5" />{([[84, 64], [184, 68]] as const).map(([x, y]) => <g key={x}><rect x={x - 14} y={y} width="28" height="40" fill="#cdb795" {...S} /><path d={`M${x - 17} ${y}v-9h8v4h5v-4h8v4h5v-4h8v9z`} fill="#cdb795" {...S} /><path d={`M${x - 5} ${y + 24}v-9q5-7 10 0v9z`} fill="#4b3a2c" /></g>)}</>;
      case 'fuji': return <><path d="M6 140Q78 104 100 40h40q22 64 94 100z" fill="#5c7fae" {...S} strokeWidth="3" /><path d="M100 40h40q6 20 15 36l-13-7-9 14-13-13-13 13-9-14-13 7q9-16 15-36z" fill="#fff" {...S} /><rect y="138" width="240" height="22" fill="#7cc36b" />{[24, 52, 190, 218].map((x) => <g key={x}><path d={`M${x} 154v-16`} stroke="#6b4423" strokeWidth="5" /><circle cx={x} cy="132" r="13" fill="#f7a8c4" {...S} /></g>)}</>;
    }
  })();
  return <>{sky}{art}</>;
}

// ---- Markas Adiwira
/** The scene of a problem, and the same scene once it is solved. The three tap spots are at x = 50, 150 and 250. */
export function ProblemArt({ id, spot, solved, size = 96 }: { id: ProblemId; spot: number; solved?: boolean; size?: number }) {
  const key = `${id}${spot}`;
  return <Art size={size}>{(() => {
    switch (key) {
      case 'nenek0': return <Face {...looks.nenek} sad={!solved} />;
      case 'nenek1': return <><circle cx="50" cy="50" r="36" fill="#fff" {...S} strokeWidth="4" /><path d="M50 50V28M50 50l16 10" {...S} strokeWidth="4" /></>;
      case 'nenek2': return <><path d="M36 60h28l-4 32H40z" fill="#4aa8d8" {...S} /><path d="M50 60V34M44 60L30 38M56 60l14-22" stroke="#3f8a4a" strokeWidth="4" /><circle cx="50" cy="26" r="11" fill="#ffce00" {...S} /><circle cx="28" cy="34" r="10" fill="#f06e9a" {...S} /><circle cx="72" cy="34" r="10" fill="#f06e9a" {...S} /></>;
      case 'tangan0': return <><g transform="translate(50 52) scale(1.9)"><Part id="tangan" flip={false} /></g>{solved ? <g fill="#fff" stroke="#4aa8d8" strokeWidth="2"><circle cx="20" cy="26" r="8" /><circle cx="80" cy="30" r="10" /><circle cx="78" cy="74" r="6" /></g> : <g fill="#5a3a1c"><circle cx="46" cy="40" r="8" /><circle cx="60" cy="56" r="6" /><circle cx="42" cy="64" r="5" /><circle cx="60" cy="34" r="4" /></g>}</>;
      case 'tangan1': return <><ellipse cx="50" cy="60" rx="42" ry="22" fill="#fff" {...S} /><path d="M26 56q4-26 24-26t24 26q-24 12-48 0z" fill="#fffdf4" {...S} /><path d="M38 46l5 2M50 40l5 2M56 50l5-2" stroke="#cfc6a8" strokeWidth="3" strokeLinecap="round" /></>;
      case 'tangan2': return <><path d="M28 24h44l-6 62H34z" fill="#e6f3fb" {...S} /><path d="M31 46h38l-4 40H35z" fill="#4aa8d8" /></>;
      case 'tangga0': return <><path d="M4 94V74h24V54h24V34h24V14h20v80z" fill="#d9c3a3" {...S} /><path d="M28 74v20M52 54v40M76 34v60" stroke="#b89a70" strokeWidth="2" />{solved ? <><path d="M8 62h16v12H8z" fill="#8a5a33" {...S} /><circle cx="13" cy="59" r="4" fill="#ffce00" {...S} strokeWidth="2" /><path d="M17 55h6v7h-6z" fill="#c2412d" {...S} strokeWidth="2" /></> : <><circle cx="17" cy="66" r="8" fill="#ffce00" {...S} /><rect x="32" y="40" width="14" height="14" fill="#c2412d" {...S} /><path d="M56 34l8-15 8 15z" fill="#6b2fb3" {...S} /></>}</>;
      case 'tangga1': return <><rect x="14" y="20" width="72" height="60" fill="#8a5a33" {...S} /><rect x="22" y="28" width="56" height="44" fill="#ffe9a8" /><circle cx="40" cy="46" r="4" fill={ink} /><circle cx="60" cy="46" r="4" fill={ink} /><path d="M38 56q12 10 24 0" fill="none" {...S} /></>;
      case 'tangga2': return <><rect x="26" y="10" width="48" height="82" fill="#b5793f" {...S} /><rect x="34" y="18" width="32" height="26" fill="none" {...S} /><circle cx="66" cy="56" r="4" fill="#ffce00" {...S} /></>;
      case 'pokok0': return <><path d="M32 62h36l-5 30H37z" fill="#c2653a" {...S} />{solved ? <><path d="M50 62V22" stroke="#3f8a4a" strokeWidth="5" /><path d="M50 44Q24 44 22 22q24 0 28 22zM50 36q24 0 28-22-24 0-28 22z" fill="#5fa84f" {...S} /></> : <><path d="M50 62q0-34 22-30 10 4 10 16" fill="none" stroke="#8a7a2c" strokeWidth="5" /><path d="M82 46q12 10 4 26-12-8-4-26zM62 34q-16 2-20 20 16 0 20-20z" fill="#b59b3a" {...S} /></>}</>;
      case 'pokok1': return <><path d="M12 72q0-28 38-28t38 28q0 12-14 12H26q-14 0-14-12z" fill="#f0a35e" {...S} /><circle cx="28" cy="58" r="17" fill="#f0a35e" {...S} /><path d="M15 48l1-14 10 8M41 48l-1-14-10 8" fill="#f0a35e" {...S} /><path d="M20 58q3 3 6 0M31 58q3 3 6 0" fill="none" {...S} strokeWidth="2" /><text x="60" y="34" fontSize="22" fontWeight="800" fill={ink}>z z</text></>;
      case 'pokok2': return <g transform="translate(50 54) scale(3.6)"><circle r="8" fill="#ffce00" stroke={ink} strokeWidth=".8" /><path d="M-8 0H8M0-8q6 8 0 16" fill="none" stroke={ink} strokeWidth=".6" /></g>;
      case 'selipar0': return <><path d="M6 44h88v14H6z" fill="#c96a8d" {...S} /><path d="M10 58h80v32H10z" fill={solved ? '#fff2a8' : '#161a2b'} {...S} /><path d="M12 58v34M88 58v34" {...S} strokeWidth="6" />{solved ? <><ellipse cx="50" cy="80" rx="20" ry="7" fill="#4aa8d8" {...S} /><path d="M50 74l12 6M50 74l-6 8" {...S} /></> : <text x="50" y="84" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff">?</text>}</>;
      case 'selipar1': return <path d="M14 30q36 10 72 0-8 20 0 42-36-10-72 0 8-22 0-42z" fill="#cfe0f7" {...S} />;
      default: return <><rect x="18" y="10" width="64" height="78" fill="#b5793f" {...S} /><path d="M50 10v78M44 48v8M56 48v8" {...S} /><path d="M24 88v6M76 88v6" {...S} strokeWidth="5" /></>;
    }
  })()}</Art>;
}
/** The idea machine. mood: waiting, coughing up a silly answer, or done. */
export const MachineArt = ({ mood }: { mood: 'wait' | 'oops' | 'done' }) => <svg viewBox="0 0 220 120" className="ka-machine" aria-hidden="true">
  <rect x="40" y="34" width="140" height="70" rx="14" fill="#6b2fb3" {...S} strokeWidth="3" /><path d="M20 108h180" {...S} strokeWidth="6" /><path d="M66 34V16h30v18" fill="#c9d2d8" {...S} /><path d="M180 66h20v24" fill="none" stroke={ink} strokeWidth="12" /><path d="M180 66h20v24" fill="none" stroke="#c9d2d8" strokeWidth="7" />
  <circle cx="88" cy="64" r="12" fill="#fff" {...S} /><circle cx="132" cy="64" r="12" fill="#fff" {...S} /><circle cx={mood === 'oops' ? 84 : 90} cy="64" r="5" fill={ink} /><circle cx={mood === 'oops' ? 136 : 130} cy="64" r="5" fill={ink} />
  {mood === 'done' ? <path d="M90 82q20 16 40 0z" fill="#fff" {...S} /> : mood === 'oops' ? <path d="M94 90q8-10 16 0t16 0" fill="none" {...S} /> : <path d="M98 88h24" {...S} />}
  <circle cx="160" cy="26" r="10" fill={mood === 'done' ? '#7cc36b' : mood === 'oops' ? '#e2664f' : '#ffce00'} {...S} />
  {mood === 'oops' && <g fill="#e2e2e2" stroke={ink} strokeWidth="2"><circle cx="74" cy="8" r="7" /><circle cx="90" cy="6" r="6" /></g>}
</svg>;
export function ShowArt({ id, size = 84 }: { id: ShowId; size?: number }) {
  return <Art size={size}>{(() => {
    switch (id) {
      case 'pameran': return <><rect x="20" y="16" width="26" height="30" fill="#ffce00" {...S} /><rect x="54" y="16" width="26" height="30" fill="#9fd3f0" {...S} /><rect x="10" y="58" width="80" height="10" fill="#b5793f" {...S} /><path d="M18 68v22M82 68v22" {...S} strokeWidth="5" /></>;
      case 'demo': return <><Kid x={36} y={92} c="#1d6b3c" /><path d="M58 24h32v40H58z" fill="#fff" {...S} /><path d="M64 34h20M64 44h20M64 54h12" {...S} /></>;
      case 'lakonan': return <><path d="M12 20q24 8 44 0 2 42-22 46-24-4-22-46z" fill="#ffce00" {...S} /><circle cx="26" cy="38" r="3" fill={ink} /><circle cx="43" cy="38" r="3" fill={ink} /><path d="M26 50q8 8 16 0" fill="none" {...S} /><path d="M46 46q22 8 42 0 2 40-20 44-24-4-22-44z" fill="#9fd3f0" {...S} /><circle cx="60" cy="64" r="3" fill={ink} /><circle cx="76" cy="64" r="3" fill={ink} /><path d="M60 80q8-8 16 0" fill="none" {...S} /></>;
      case 'nyanyian': return <><ellipse cx="30" cy="74" rx="13" ry="10" fill="#6b2fb3" {...S} /><ellipse cx="72" cy="66" rx="13" ry="10" fill="#6b2fb3" {...S} /><path d="M42 74V24l42-8v50" fill="none" {...S} strokeWidth="6" /></>;
    }
  })()}</Art>;
}
