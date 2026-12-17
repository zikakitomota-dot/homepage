import { characters, type CharacterId, type Feeling, type Panel, type Prop } from '@/lib/learning/pentas-konsert';

const ink = '#1d2b36';
const line = { stroke: ink, strokeWidth: 2.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };

/** Eyes, brows and mouth for a feeling, drawn around a face centred at (0, 0) with radius 20. */
function Expression({ feeling }: { feeling: Feeling }) {
  switch (feeling) {
    case 'gembira': return <><path d="M-10 -3q3-4 6 0M4 -3q3-4 6 0" {...line} /><path d="M-8 6q8 9 16 0z" fill="#9b2c1d" stroke={ink} strokeWidth="2" strokeLinejoin="round" /><circle cx="-13" cy="5" r="3" fill="#f08c7a" opacity=".6" /><circle cx="13" cy="5" r="3" fill="#f08c7a" opacity=".6" /></>;
    case 'sedih': return <><path d="M-12 -9l6 3M12 -9l-6 3" {...line} /><circle cx="-7" cy="-1" r="2.2" fill={ink} /><circle cx="7" cy="-1" r="2.2" fill={ink} /><path d="M-7 11q7-6 14 0" {...line} /><path d="M-8 3q-1 4 0 6q1-2 0-6z" fill="#5fb3e8" /></>;
    case 'terkejut': return <><path d="M-11 -11q4-3 8 0M3 -11q4-3 8 0" {...line} /><circle cx="-7" cy="-2" r="3" fill="#fff" stroke={ink} strokeWidth="2" /><circle cx="7" cy="-2" r="3" fill="#fff" stroke={ink} strokeWidth="2" /><ellipse cx="0" cy="9" rx="4" ry="5" fill="#9b2c1d" stroke={ink} strokeWidth="2" /></>;
    case 'takut': return <><path d="M-12 -7l6-3M12 -7l-6-3" {...line} /><circle cx="-7" cy="-1" r="2.6" fill={ink} /><circle cx="7" cy="-1" r="2.6" fill={ink} /><path d="M-8 10q2-3 4 0t4 0t4 0t4 0" {...line} /></>;
  }
}

export function Person({ who, feeling, x = 50, scale = 1 }: { who: CharacterId; feeling: Feeling; x?: number; scale?: number }) {
  const c = characters[who];
  return <g transform={`translate(${x} 58) scale(${scale})`}>
    <path d="M-16 62v-30q0-12 16-12t16 12v30z" fill={c.shirt} stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
    {c.long && <path d="M-21 -2q-2 22 6 26h30q8-4 6-26z" fill={c.hair} />}
    <circle r="20" fill={c.skin} stroke={ink} strokeWidth="2.5" />
    <path d={c.long ? 'M-21 -2q1-22 21-22t21 22q-6-12-21-12t-21 12z' : 'M-20 -6q2-18 20-18t20 18q-8-8-20-8t-20 8z'} fill={c.hair} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
    <Expression feeling={feeling} />
  </g>;
}

export function FeelingFace({ feeling, size = 56 }: { feeling: Feeling; size?: number }) {
  return <svg viewBox="-24 -24 48 48" width={size} height={size} aria-hidden="true"><circle r="20" fill="#ffd66b" stroke={ink} strokeWidth="2.5" /><Expression feeling={feeling} /></svg>;
}

function PropArt({ prop, x }: { prop: Prop; x: number }) {
  switch (prop) {
    case 'bola': return <g transform={`translate(${x} 108)`}><circle r="11" fill="#ffce00" stroke={ink} strokeWidth="2.5" /><path d="M-11 0h22M0 -11c-5 6-5 16 0 22M0 -11c5 6 5 16 0 22" {...line} strokeWidth="2" /></g>;
    case 'semak': return <g transform={`translate(${x} 100)`}><path d="M-30 20q-6-16 8-20q0-16 16-12q8-12 20-2q16-4 16 12q12 6 4 22z" fill="#5fa84f" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" /><circle cx="6" cy="12" r="5" fill="#ffce00" stroke={ink} strokeWidth="1.5" opacity=".9" /></g>;
    case 'pokok-layu': return <g transform={`translate(${x} 78)`}><path d="M0 42v-30" {...line} strokeWidth="3" /><path d="M0 18q-12 2-14 14q10 0 14-8M0 14q12 2 14 14q-10 0-14-8" fill="#b8b05a" stroke={ink} strokeWidth="2" strokeLinejoin="round" /><path d="M-12 42h24l-3 10h-18z" fill="#b5793f" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" /></g>;
    case 'pokok': return <g transform={`translate(${x} 70)`}><path d="M0 50v-36" {...line} strokeWidth="3" /><path d="M0 22q-16-2-18-16q14-2 18 10M0 16q16-4 20-16q-14-2-20 10" fill="#5fa84f" stroke={ink} strokeWidth="2" strokeLinejoin="round" /><path d="M-12 50h24l-3 10h-18z" fill="#b5793f" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" /></g>;
    case 'pokok-bunga': return <g transform={`translate(${x} 62)`}><path d="M0 58v-46" {...line} strokeWidth="3" /><path d="M0 34q-18-2-20-16q16-2 20 10M0 26q18-4 22-16q-16-2-22 10" fill="#5fa84f" stroke={ink} strokeWidth="2" strokeLinejoin="round" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 7} cy={4 + Math.sin((a * Math.PI) / 180) * 7} r="5.5" fill="#f06e9a" stroke={ink} strokeWidth="1.5" />)}<circle cx="0" cy="4" r="4" fill="#ffce00" stroke={ink} strokeWidth="1.5" /><path d="M-12 58h24l-3 10h-18z" fill="#b5793f" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" /></g>;
    case 'penyiram': return <g transform={`translate(${x} 74)`}><path d="M-12 0h20v20h-20z" fill="#4aa8d8" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" /><path d="M8 4l14-10M-12 4q-8 0-8 8t8 6" {...line} /><path d="M24 -4l3 6M28 -2l2 7M20 -2l1 6" stroke="#4aa8d8" strokeWidth="2" strokeLinecap="round" /></g>;
    case 'rumput': return <g transform={`translate(${x} 112)`}>{[-18, -6, 6, 18].map((dx) => <path key={dx} d={`M${dx - 5} 8l2-14l3 10l3-12l2 16z`} fill="#7cc36b" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />)}</g>;
  }
}

/** One story picture: up to two children and their props, on a 200 x 130 stage. */
export function StoryPanel({ panel, label }: { panel: Panel; label?: string }) {
  const two = panel.people.length > 1;
  const propX = (i: number) => (two ? 100 : 140 + i * -40 * (panel.props.length > 1 ? 1 : 0));
  return <svg viewBox="0 0 200 130" className="pk-panel" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
    <rect x="1" y="1" width="198" height="128" rx="10" fill={panel.bg} stroke={ink} strokeWidth="2" />
    <path d="M1 112h198v8a10 10 0 0 1-10 10H11A10 10 0 0 1 1 120z" fill="#cfe5c2" />
    {panel.props.map((p, i) => <PropArt key={p} prop={p} x={two ? (i ? 160 : 100) : panel.props.length > 1 ? (i ? 160 : 118) : propX(i)} />)}
    {panel.people.map((p, i) => <Person key={p.who} who={p.who} feeling={p.feeling} x={two ? (i ? 150 : 50) : 62} scale={0.9} />)}
  </svg>;
}
