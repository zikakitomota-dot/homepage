import type { ReactNode } from 'react';
import type { CareId, DishId, HabitId, MealId, PostureId, WashId } from '@/lib/learning/klinik-ceria';

// Pictures for Klinik Ceria, all drawn here. No red cross anywhere: the clinic's sign is a heart.
const ink = '#1a1a1a', skin = '#c68a5e', hair = '#2b1d14', shirt = '#2f7fc1', trousers = '#1f4f8a';
const S = { stroke: ink, strokeWidth: 2.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const Art = ({ size, box = 100, children }: { size: number; box?: number; children: ReactNode }) => <svg viewBox={`0 0 ${box} ${box}`} width={size} height={size} aria-hidden="true">{children}</svg>;

/** An outlined arm, leg or body: a thick coloured line on a slightly thicker dark one. */
function Limb({ d, c, w = 9 }: { d: string; c: string; w?: number }) {
  const line = { d, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return <><path {...line} stroke={ink} strokeWidth={w + 5} /><path {...line} stroke={c} strokeWidth={w} /></>;
}
/** A head in side view, facing right. The face is the same in good and bad posture, so it gives nothing away. */
const Head = ({ x, y, tilt = 0, sing }: { x: number; y: number; tilt?: number; sing?: boolean }) => <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
  <circle r="13" fill={skin} {...S} />
  <path d="M-13 2q-3-17 13-16 11 0 13 9-9 3-16-1-3 6-10 8z" fill={hair} />
  <circle cx="6" cy="0" r="1.9" fill={ink} />
  {sing ? <ellipse cx="8" cy="7" rx="2.6" ry="3.2" fill="#9b2c1d" stroke={ink} strokeWidth="1.2" /> : <path d="M4 7q3 2 6 0" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />}
</g>;
const Note = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y})`}><ellipse cx="0" cy="12" rx="4.5" ry="3.5" fill={ink} /><path d="M4 12V-3l8 3" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></g>;

export function PostureArt({ id, good, size = 150 }: { id: PostureId; good: boolean; size?: number }) {
  const art = (() => {
    switch (id) {
      case 'tulis': return <g>
        <path d="M24 38v68M24 82h30v24" fill="none" stroke="#8a5a33" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <Limb d="M40 74H64V104H71" c={trousers} />
        <Limb d={good ? 'M40 72V48' : 'M38 72Q28 50 52 46'} c={shirt} w={14} />
        <path d="M70 66h44M108 68v38" fill="none" stroke="#b5793f" strokeWidth="6" strokeLinecap="round" />
        <rect x="80" y="59" width="22" height="4" fill="#ffffff" stroke={ink} strokeWidth="1.5" />
        <Limb d={good ? 'M41 50L56 63 78 57' : 'M54 48L64 62 82 57'} c={skin} w={6} />
        <path d="M80 58l6-10" stroke="#e0a400" strokeWidth="3.5" strokeLinecap="round" />
        {good ? <Head x={42} y={26} /> : <Head x={70} y={36} tilt={38} />}
      </g>;
      case 'negaraku': return <g>
        <Limb d={good ? 'M58 74V106H65' : 'M50 76L58 92 52 106H59'} c={trousers} />
        <Limb d={good ? 'M58 72V46' : 'M50 74Q42 52 62 46'} c={shirt} w={14} />
        <Limb d={good ? 'M58 48V74' : 'M64 50L70 76'} c={skin} w={6} />
        {good ? <Head x={58} y={25} sing /> : <Head x={78} y={36} tilt={34} sing />}
        <Note x={92} y={14} /><Note x={104} y={34} />
      </g>;
      case 'angkat': return <g>
        <path d="M10 111h100" stroke="#8f8f8f" strokeWidth="3" strokeLinecap="round" />
        {good ? <><Limb d="M36 84L62 78 54 104H61" c={trousers} /><Limb d="M38 80L46 52" c={shirt} w={14} /></> : <><Limb d="M38 62V104H45" c={trousers} /><Limb d="M40 60Q46 36 70 52" c={shirt} w={14} /></>}
        <rect x="80" y="98" width="22" height="9" rx="2" fill="#e2664f" {...S} strokeWidth="2" />
        <Limb d={good ? 'M48 56L68 72 86 94' : 'M72 56L82 74 88 94'} c={skin} w={6} />
        {good ? <Head x={52} y={32} /> : <Head x={88} y={60} tilt={52} />}
      </g>;
    }
  })();
  return <Art size={size} box={120}>{art}</Art>;
}

const Bubbles = ({ at }: { at: [number, number, number][] }) => <>{at.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#ffffff" stroke="#4aa8d8" strokeWidth="2" />)}</>;
const Moon = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M6-14a15 15 0 1 0 8 22A13 13 0 0 1 6-14z" fill="#ffe27a" {...S} strokeWidth={2 / s} />;

export function CareArt({ id, size = 72 }: { id: CareId; size?: number }) {
  const art = (() => {
    switch (id) {
      case 'senam': return <g><Limb d="M50 62L32 90M50 62L68 90" c={trousers} w={8} /><Limb d="M50 44L26 24M50 44L74 24" c={skin} w={6} /><Limb d="M50 60V44" c={shirt} w={14} /><circle cx="50" cy="22" r="12" fill={skin} {...S} /><path d="M38 20q2-11 12-11t12 11q-6-4-12-4t-12 4z" fill={hair} /><circle cx="46" cy="23" r="1.8" fill={ink} /><circle cx="54" cy="23" r="1.8" fill={ink} /><path d="M46 28q4 3 8 0" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" /></g>;
      case 'seimbang': return <g><circle cx="50" cy="50" r="38" fill="#ffffff" {...S} /><path d="M50 50V22a28 28 0 0 1 0 56z" fill="#7cc36b" /><path d="M50 50V22a28 28 0 0 0-28 28z" fill="#f0c98a" /><path d="M50 50H22a28 28 0 0 0 28 28z" fill="#e2664f" /><path d="M50 22v56M22 50h28" stroke="#ffffff" strokeWidth="4" /><circle cx="50" cy="50" r="28" fill="none" stroke={ink} strokeWidth="1.5" /></g>;
      case 'bersih': return <g><rect x="18" y="46" width="64" height="36" rx="14" fill="#f7a8c4" {...S} /><path d="M34 64h32" stroke="#c96a8d" strokeWidth="4" strokeLinecap="round" /><Bubbles at={[[30, 34, 9], [52, 26, 12], [72, 36, 7], [70, 18, 5]]} /></g>;
      case 'langkau': return <g><ellipse cx="50" cy="54" rx="28" ry="28" fill="#ffffff" {...S} /><circle cx="50" cy="54" r="17" fill="none" stroke="#c4c4c4" strokeWidth="2.5" /><path d="M10 34v12q0 6 5 6t5-6V34M15 34v48" fill="none" {...S} /><path d="M86 82V54" {...S} /><ellipse cx="86" cy="43" rx="6" ry="10" fill="#e9eef2" {...S} /></g>;
      case 'lewat': return <g><circle cx="44" cy="58" r="28" fill={skin} {...S} /><path d="M16 54q2-26 28-26t28 26q-12-10-28-10t-28 10z" fill={hair} /><path d="M29 60h11M49 60h11" {...S} strokeWidth="3" /><path d="M30 66q5 3 9 0M50 66q5 3 9 0" fill="none" stroke="#8a5a3a" strokeWidth="2" strokeLinecap="round" /><ellipse cx="44" cy="76" rx="5" ry="6" fill="#9b2c1d" stroke={ink} strokeWidth="2" /><Moon x={82} y={22} /></g>;
    }
  })();
  return <Art size={size}>{art}</Art>;
}

export function HabitArt({ id, size = 130 }: { id: HabitId; size?: number }) {
  const art = (() => {
    switch (id) {
      case 'gigi': return <g><path d="M30 44q-6-24 14-20 6 3 12 0 20-4 14 20-4 14-6 28-2 8-7 0l-4-14q-3-6-6 0l-4 14q-5 8-7 0-2-14-6-28z" fill="#ffffff" {...S} /><path d="M10 88L66 88" stroke={ink} strokeWidth="12" strokeLinecap="round" /><path d="M10 88L66 88" stroke="#4aa8d8" strokeWidth="7" strokeLinecap="round" /><rect x="62" y="72" width="26" height="12" rx="2" fill="#ffffff" {...S} strokeWidth="2" /><path d="M69 73v10M75 73v10M81 73v10" stroke="#9fd3f0" strokeWidth="2" /><path d="M62 88h26" stroke={ink} strokeWidth="9" strokeLinecap="round" /><path d="M62 88h26" stroke="#4aa8d8" strokeWidth="5" strokeLinecap="round" /><Bubbles at={[[80, 60, 5], [90, 50, 4]]} /></g>;
      case 'kuku': return <g><path d="M34 96V36q0-18 16-18t16 18v60z" fill={skin} {...S} /><path d="M39 42V30q0-10 11-10t11 10v12q-11 6-22 0z" fill="#fbe3da" stroke={ink} strokeWidth="2" /><path d="M40 62q10 4 20 0M40 68q10 4 20 0" fill="none" stroke="#8a5a3a" strokeWidth="2" strokeLinecap="round" /><path d="M64 14l26 14M64 22l28 8" {...S} strokeWidth="6" /><path d="M64 14l26 14M64 22l28 8" stroke="#c9d2d8" strokeWidth="3" strokeLinecap="round" /></g>;
      case 'mandi': return <g><path d="M18 92V20q0-8 8-8h20q8 0 8 8v4" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" /><path d="M18 92V20q0-8 8-8h20q8 0 8 8v4" fill="none" stroke="#c9d2d8" strokeWidth="4" strokeLinecap="round" /><path d="M36 36q2-12 18-12t18 12z" fill="#c9d2d8" {...S} /><path d="M40 44v7M54 44v7M68 44v7" stroke="#4aa8d8" strokeWidth="4" strokeLinecap="round" /><path d="M32 96q0-14 22-14t22 14z" fill={skin} {...S} /><circle cx="54" cy="70" r="14" fill={skin} {...S} /><path d="M40 67q2-13 14-13t14 13q-6-5-14-5t-14 5z" fill={hair} /><circle cx="49" cy="71" r="1.9" fill={ink} /><circle cx="59" cy="71" r="1.9" fill={ink} /><path d="M49 76q5 4 10 0" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" /><Bubbles at={[[80, 78, 6], [88, 64, 4], [31, 78, 5]]} /></g>;
    }
  })();
  return <Art size={size}>{art}</Art>;
}

/** A hand held out flat, palm up, fingers to the right. */
const Hand = ({ x, y, flip }: { x: number; y: number; flip?: boolean }) => <g transform={`translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}`}><path d="M-34 0q8-10 24-8l30 1q7 1 7 6t-7 6h-10l-14 6q-16 4-30 1z" fill={skin} {...S} /><path d="M-8-7q4-9 11-6 4 3-2 8" fill={skin} {...S} strokeWidth="2" /></g>;
const Tap = () => <><path d="M16 26h30q14 0 14 14v4" fill="none" stroke={ink} strokeWidth="15" strokeLinejoin="round" /><path d="M14 26h32q14 0 14 14v6" fill="none" stroke="#c9d2d8" strokeWidth="10" strokeLinejoin="round" /><path d="M34 18V10M24 10h20" {...S} strokeWidth="5" /></>;

export function WashArt({ id, size = 72 }: { id: WashId; size?: number }) {
  const water = <path d="M55 50v22M60 50v24M65 50v22" stroke="#4aa8d8" strokeWidth="3.5" strokeLinecap="round" />;
  const art = (() => {
    switch (id) {
      case 'basah': return <g><Tap />{water}<Hand x={52} y={82} /></g>;
      case 'sabun': return <g><rect x="50" y="34" width="30" height="42" rx="6" fill="#f7a8c4" {...S} /><path d="M65 34V20M65 20H46v6" fill="none" {...S} strokeWidth="5" /><circle cx="65" cy="56" r="7" fill="#ffffff" /><path d="M46 32v8" stroke="#c96a8d" strokeWidth="5" strokeLinecap="round" /><Hand x={44} y={84} /></g>;
      case 'gosok': return <g><g transform="rotate(18 50 50)"><Hand x={42} y={52} /></g><g transform="rotate(-18 50 50)"><Hand x={60} y={60} flip /></g><Bubbles at={[[34, 30, 8], [52, 24, 10], [70, 32, 7], [84, 46, 5], [18, 42, 5], [50, 84, 6]]} /></g>;
      case 'bilas': return <g><Tap />{water}<Hand x={52} y={80} /><Bubbles at={[[30, 92, 5], [46, 95, 4], [64, 92, 6], [84, 86, 5]]} /></g>;
      case 'lap': return <g><path d="M22 14h56v58q-14 8-28 0t-28 0z" fill="#9fd3f0" {...S} /><path d="M22 28h56M22 36h56" stroke="#ffffff" strokeWidth="4" /><path d="M22 14h56v58q-14 8-28 0t-28 0z" fill="none" {...S} /><Hand x={52} y={76} /></g>;
    }
  })();
  return <Art size={size}>{art}</Art>;
}

/** The sky at each main meal: sunrise, a high sun, the moon. */
export function SkyArt({ id, size = 130 }: { id: MealId; size?: number }) {
  const rays = (x: number, y: number) => [0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const c = Math.round(Math.cos((a * Math.PI) / 180) * 100) / 100, s = Math.round(Math.sin((a * Math.PI) / 180) * 100) / 100; return <path key={a} d={`M${x + c * 19} ${y + s * 19}L${x + c * 26} ${y + s * 26}`} stroke="#e0a400" strokeWidth="4" strokeLinecap="round" />; });
  const sky = { sarapan: '#ffd9b0', tengahari: '#bfe6fa', malam: '#27365e' }[id];
  return <Art size={size}>
    <rect x="4" y="4" width="92" height="92" rx="18" fill={sky} />
    {id === 'sarapan' && <>{rays(50, 62)}<circle cx="50" cy="62" r="14" fill="#ffb02e" {...S} /></>}
    {id === 'tengahari' && <>{rays(50, 36)}<circle cx="50" cy="36" r="14" fill="#ffce00" {...S} /></>}
    {id === 'malam' && <><Moon x={52} y={36} s={1.2} /><g fill="#ffe27a"><circle cx="22" cy="24" r="2.5" /><circle cx="80" cy="20" r="2.5" /><circle cx="26" cy="52" r="2" /><circle cx="82" cy="50" r="2.5" /></g></>}
    <path d="M4 72q22-14 46-4t46-4v14a18 18 0 0 1-18 18H22A18 18 0 0 1 4 78z" fill={id === 'malam' ? '#2f5a3c' : '#7cc36b'} />
    <rect x="4" y="4" width="92" height="92" rx="18" fill="none" {...S} />
  </Art>;
}

const Plate = () => <><circle cx="50" cy="50" r="42" fill="#ffffff" {...S} /><circle cx="50" cy="50" r="33" fill="none" stroke="#d9d9d9" strokeWidth="2" /></>;
const Bowl = ({ c }: { c: string }) => <><circle cx="50" cy="50" r="42" fill="#5c8fc4" {...S} /><circle cx="50" cy="50" r="34" fill={c} stroke={ink} strokeWidth="1.5" /></>;
const Rice = ({ x = 40, y = 44, r = 19 }: { x?: number; y?: number; r?: number }) => <g><circle cx={x} cy={y} r={r} fill="#fffdf4" stroke={ink} strokeWidth="2" /><path d={`M${x - 9} ${y - 5}l4 2M${x + 2} ${y - 9}l4-2M${x - 3} ${y + 3}l4 2M${x + 7} ${y + 3}l3-3M${x - 9} ${y + 9}l4-1M${x + 2} ${y + 11}l4 1`} stroke="#cfc6a8" strokeWidth="2.5" strokeLinecap="round" /></g>;
const Egg = ({ x, y }: { x: number; y: number }) => <><ellipse cx={x} cy={y} rx="10" ry="8" fill="#ffffff" stroke={ink} strokeWidth="2" /><circle cx={x} cy={y} r="4.5" fill="#ffb02e" /></>;
const Dip = ({ x, y, c, r = 12 }: { x: number; y: number; c: string; r?: number }) => <><circle cx={x} cy={y} r={r} fill="#ffffff" stroke={ink} strokeWidth="2" /><circle cx={x} cy={y} r={r - 4} fill={c} /></>;
const Cucumber = ({ at }: { at: [number, number][] }) => <>{at.map(([x, y]) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="6" fill="#d9f0c4" stroke="#4f9a40" strokeWidth="2.5" /></g>)}</>;
const Noodles = () => <path d="M26 42q8-8 16 0t16 0 16 0M24 52q8-8 17 0t17 0 17 0M28 62q8-8 15 0t15 0 14 0" fill="none" stroke="#fff0b8" strokeWidth="4.5" strokeLinecap="round" />;

export function DishArt({ id, size = 84 }: { id: DishId; size?: number }) {
  const art = (() => {
    switch (id) {
      case 'nasilemak': return <><Plate /><path d="M20 52Q30 20 74 28 84 62 52 80 26 78 20 52z" fill="#5fa84f" stroke={ink} strokeWidth="2" /><Rice x={43} y={44} r={16} /><ellipse cx="64" cy="42" rx="9" ry="7" fill="#b8321c" stroke={ink} strokeWidth="2" /><Egg x={60} y={60} /><Cucumber at={[[38, 67]]} /></>;
      case 'roticanai': return <><Plate /><circle cx="42" cy="46" r="23" fill="#e9b872" stroke={ink} strokeWidth="2" /><path d="M42 46q4-6 8 0t-6 8-12-8 12-14 16 14" fill="none" stroke="#b27a35" strokeWidth="2.5" strokeLinecap="round" /><Dip x={69} y={64} c="#e0962a" /></>;
      case 'tosai': return <><Plate /><path d="M18 56L68 26q8 0 10 10L30 70q-10-2-12-14z" fill="#e9b872" stroke={ink} strokeWidth="2" /><path d="M28 58l40-25M34 62l38-25" stroke="#b27a35" strokeWidth="2" strokeLinecap="round" /><Dip x={66} y={64} c="#e2664f" r={11} /><Dip x={48} y={76} c="#cfe6b8" r={9} /></>;
      case 'rotitelur': return <><Plate /><path d="M22 34q0-9 11-9h12q11 0 11 9 0 5-4 6v22H26V40q-4-1-4-6z" fill="#f2d3a0" stroke="#a86a2c" strokeWidth="3.5" strokeLinejoin="round" /><path d="M50 58q2-14 16-12 14 2 12 14-2 14-16 12-14 0-12-14z" fill="#ffffff" stroke={ink} strokeWidth="2" /><circle cx="64" cy="59" r="6.5" fill="#ffb02e" stroke={ink} strokeWidth="1.5" /></>;
      case 'nasiayam': return <><Plate /><Rice />{[0, 9, 18].map((n) => <rect key={n} x={57} y={36 + n} width="22" height="9" rx="4" fill="#d58a45" stroke={ink} strokeWidth="1.8" />)}<Cucumber at={[[38, 71], [51, 74]]} /></>;
      case 'nasiikan': return <><Plate /><Rice y={40} x={46} r={17} /><path d="M24 68q18-16 38 0-20 14-38 0z" fill="#8fb6c9" {...S} strokeWidth="2" /><path d="M60 68l14-9v18z" fill="#8fb6c9" {...S} strokeWidth="2" /><circle cx="33" cy="66" r="2" fill={ink} /><path d="M42 63q3 5 0 9M49 63q3 5 0 9" fill="none" stroke={ink} strokeWidth="1.5" /></>;
      case 'misup': return <><Bowl c="#f3dfa6" /><Noodles /><path d="M54 32q10-8 14 2-8 6-14-2zM30 68q8-6 14 2-8 6-14-2z" fill="#5fa84f" stroke={ink} strokeWidth="1.5" /></>;
      case 'laksa': return <><Bowl c="#e07a35" /><Noodles /><Egg x={62} y={36} /><path d="M32 68q8-6 14 2-8 6-14-2z" fill="#5fa84f" stroke={ink} strokeWidth="1.5" /></>;
      case 'bubur': return <><Bowl c="#fbf6e6" /><path d="M34 48q8-6 16 0t16 0M38 62q6-5 12 0t12 0" fill="none" stroke="#ddd2b4" strokeWidth="3" strokeLinecap="round" /><g stroke="#4f9a40" strokeWidth="3.5" strokeLinecap="round"><path d="M44 36l4 3M56 36l-3 4M50 52l4-2M36 56l3 3M64 58l-4 2" /></g></>;
      case 'capati': return <><Plate /><circle cx="38" cy="42" r="20" fill="#e6c08a" stroke={ink} strokeWidth="2" /><circle cx="48" cy="50" r="20" fill="#efcf9f" stroke={ink} strokeWidth="2" /><g fill="#b27a35"><circle cx="42" cy="46" r="2.5" /><circle cx="54" cy="44" r="2" /><circle cx="46" cy="58" r="2.5" /></g><Dip x={70} y={64} c="#c9662a" /></>;
      case 'nasisup': return <><Plate /><Rice x={38} y={42} r={18} /><Dip x={64} y={62} c="#f0cf7c" r={17} /><path d="M58 62l4-3M66 66l4-2" stroke="#4f9a40" strokeWidth="3.5" strokeLinecap="round" /></>;
      case 'nasisayur': return <><Plate /><Rice /><path d="M58 40q14-12 20 4-10 12-20-4zM56 56q16-8 20 6-12 8-20-6z" fill="#5fa84f" stroke={ink} strokeWidth="1.8" /><g fill="#f08c3a" stroke={ink} strokeWidth="1.5"><circle cx="44" cy="72" r="5.5" /><circle cx="57" cy="73" r="5.5" /></g></>;
    }
  })();
  return <Art size={size}>{art}</Art>;
}
