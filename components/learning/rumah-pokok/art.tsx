import type { GuestId, RoomId, SceneId, StepId } from '@/lib/learning/rumah-pokok';

// Rumah Pokok Kelip's own drawings. Only animals, everyday people and things: no prophets or sacred figures.
const K = '#1a1a1a';
const line = { stroke: K, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** Kelip the firefly, who hosts the tree house. */
export function Kelip({ size = 72 }: { size?: number }) {
  return <svg viewBox="0 0 90 90" width={size} height={size} aria-hidden="true">
    <circle cx="45" cy="66" r="22" fill="#ffe27a" opacity=".55" />
    <g {...line}>
      <ellipse cx="22" cy="44" rx="16" ry="9" fill="#d9f1f7" transform="rotate(24 22 44)" />
      <ellipse cx="68" cy="44" rx="16" ry="9" fill="#d9f1f7" transform="rotate(-24 68 44)" />
      <ellipse cx="45" cy="62" rx="14" ry="19" fill="#ffce00" />
      <path d="M33 56H57" fill="none" />
      <path d="M38 16Q32 4 24 8M52 16Q58 4 66 8" fill="none" />
      <circle cx="45" cy="30" r="18" fill="#0f6b5c" />
    </g>
    <circle cx="38" cy="29" r="5" fill="#fff" /><circle cx="52" cy="29" r="5" fill="#fff" /><circle cx="39" cy="30" r="2.4" fill={K} /><circle cx="51" cy="30" r="2.4" fill={K} />
    <path d="M39 38Q45 43 51 38" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
  </svg>;
}

export function Lantern({ on, size = 30 }: { on: boolean; size?: number }) {
  return <svg viewBox="0 0 30 40" width={size} height={size * 1.33} aria-hidden="true">
    {on && <circle cx="15" cy="23" r="15" fill="#ffe27a" opacity=".6" />}
    <g stroke={K} strokeWidth="2" strokeLinejoin="round"><path d="M10 9Q15 0 20 9" fill="none" /><rect x="8" y="9" width="14" height="4" rx="1.5" fill="#8a5a2b" /><path d="M8 13H22L25 31H5Z" fill={on ? '#ffce00' : '#c9ced1'} /><rect x="6" y="31" width="18" height="4" rx="1.5" fill="#8a5a2b" /></g>
    {on && <path d="M15 17Q20 23 15 28Q10 23 15 17Z" fill="#e8622c" />}
  </svg>;
}

/** A hut on the tree; (0, 0) is the middle of its floor. */
export function Hut({ id, on }: { id: RoomId; on: boolean }) {
  const roof: Record<RoomId, string> = { quran: '#7a4fa3', hadis: '#c2541d', akidah: '#1f4f8a', fiqah: '#2a8ea3', akhlak: '#d43d2a', sirah: '#a36a12', jawi: '#3f7d3a' };
  const s = on ? 1.35 : 1;
  return <g transform={`scale(${s})`} stroke={K} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
    <rect x="-50" y="-6" width="100" height="9" rx="3" fill="#8a5a2b" />
    <rect x="-36" y="-52" width="72" height="46" fill="#f3d9a8" />
    <path d="M-48 -50L0 -90L48 -50Z" fill={roof[id]} />
    {id === 'fiqah' ? <><path d="M-18 -6V-24H18V-6Z" fill="#a9b4b8" /><path d="M-14 -24V-40H14V-24M0 -40V-28" fill="none" /><rect x="-5" y="-29" width="10" height="8" fill="#5cc3e0" /></>
      : id === 'akidah' ? <><rect x="-22" y="-44" width="44" height="28" rx="3" fill="#1d2b53" /><path d="M-10 -34H-6M6 -28H10M8 -38H11" stroke="#ffe27a" /></>
      : id === 'hadis' ? <><rect x="-12" y="-42" width="24" height="36" fill="#7a4a1e" /><path d="M20 -6H34V-14H27V-22H34" fill="#8a5a2b" /></>
      : id === 'sirah' ? <><path d="M-22 -40Q-11 -46 0 -38Q11 -46 22 -40V-16Q11 -22 0 -14Q-11 -22 -22 -16Z" fill="#fff" /><path d="M0 -38V-14" /></>
      : id === 'jawi' ? <><rect x="-24" y="-22" width="48" height="6" fill="#8a5a2b" /><path d="M-18 -16V-6M18 -16V-6" /><path d="M-6 -24L10 -42L14 -38L-2 -22Z" fill="#ffce00" /></>
      : id === 'quran' ? <><rect x="-14" y="-42" width="28" height="36" rx="14" fill="#7a4a1e" /><path d="M-36 -16H-18M18 -16H36M-30 -16V-6M30 -16V-6" /></>
      : <><rect x="-24" y="-42" width="48" height="24" rx="3" fill="#ffe27a" /><ellipse cx="0" cy="-22" rx="16" ry="5" fill="#fff" /><circle cx="-6" cy="-27" r="5" fill="#7cc36b" /><circle cx="6" cy="-27" r="5" fill="#f2a0b5" /><path d="M-4 -36Q0 -40 -4 -44" fill="none" strokeWidth="2" /></>}
  </g>;
}

const Eyes = ({ y = 42 }: { y?: number }) => <><circle cx="40" cy={y} r="3.2" fill={K} /><circle cx="60" cy={y} r="3.2" fill={K} /></>;
const Kuih = ({ x, y, c = '#7cc36b' }: { x: number; y: number; c?: string }) => <rect x={x} y={y} width="16" height="11" rx="3" fill={c} {...line} strokeWidth={2} />;
export function KuihArt({ size = 22 }: { size?: number }) { return <svg viewBox="0 0 24 20" width={size} height={size * 0.83} aria-hidden="true"><Kuih x={4} y={4} /><path d="M5 9H19" stroke="#fff" strokeWidth="2.5" /></svg>; }

/** One feast guest. `act` shows what the guest is doing in the "Siapa sopan?" round. */
export function GuestArt({ id, act = false, size = 92 }: { id: GuestId; act?: boolean; size?: number }) {
  const smile = <path d="M43 56Q50 62 57 56" fill="none" {...line} />;
  const body = (c: string) => <path d="M26 100Q26 70 50 70T74 100Z" fill={c} {...line} />;
  const art = () => {
    switch (id) {
      case 'arnab': return <>{body('#1f8a8a')}<g fill="#fff" {...line}><ellipse cx="38" cy="16" rx="8" ry="18" /><ellipse cx="62" cy="16" rx="8" ry="18" /><circle cx="50" cy="46" r="24" /></g><path d="M38 24V10M62 24V10" stroke="#f2a0b5" strokeWidth="5" strokeLinecap="round" /><Eyes /><path d="M47 49H53L50 53Z" fill="#f2a0b5" />{smile}{act && <><path d="M72 84L92 78" {...line} /><Kuih x={84} y={66} /><Kuih x={14} y={84} c="#f2a0b5" /></>}</>;
      case 'kancil': return <>{body('#ffce00')}<g {...line}><ellipse cx="24" cy="28" rx="7" ry="13" fill="#b87333" transform="rotate(-35 24 28)" /><ellipse cx="76" cy="28" rx="7" ry="13" fill="#b87333" transform="rotate(35 76 28)" /><path d="M50 20Q76 20 72 46Q68 68 50 68T28 46Q24 20 50 20Z" fill="#c98a4b" /></g><ellipse cx="50" cy="58" rx="12" ry="8" fill="#f6e3c5" /><Eyes /><ellipse cx="50" cy="54" rx="4" ry="3" fill={K} /><path d="M45 61Q50 65 55 61" fill="none" {...line} strokeWidth={2} />{act && <path d="M12 98V62H20M12 84H26M88 98V62H80M88 84H74" fill="none" stroke="#7a4a1e" strokeWidth="5" strokeLinecap="round" />}</>;
      case 'kucing': return <>{body('#7a4fa3')}<g fill="#f5a33c" {...line}><path d="M28 36L26 12L44 24ZM72 36L74 12L56 24Z" /><circle cx="50" cy="44" r="25" /></g><path d="M50 20V30M42 22L44 30M58 22L56 30" stroke="#c2701a" strokeWidth="3" strokeLinecap="round" /><Eyes /><path d="M47 49H53L50 53Z" fill="#d43d2a" />{smile}<path d="M30 50L14 47M30 55L15 58M70 50L86 47M70 55L85 58" stroke={K} strokeWidth="2" />{act && <><ellipse cx="50" cy="92" rx="26" ry="6" fill="#fff" {...line} strokeWidth={2} /><Kuih x={42} y={80} /></>}</>;
      case 'gajah': return <>{body('#e8622c')}<g fill="#a9b8c4" {...line}><circle cx="22" cy="42" r="19" /><circle cx="78" cy="42" r="19" /><circle cx="50" cy="42" r="25" /><path d={act ? 'M43 52Q44 74 62 72Q74 70 72 56L82 54Q86 82 62 84Q36 84 35 54Z' : 'M43 52V74Q44 84 56 82V74Q53 74 57 52Z'} /></g><Eyes y={38} />{act && <g fill="#5cc3e0" stroke="#1f4f8a" strokeWidth="1.5"><circle cx="76" cy="44" r="5" /><circle cx="88" cy="34" r="6" /><circle cx="70" cy="30" r="4" /><circle cx="82" cy="18" r="5" /><circle cx="94" cy="50" r="4" /></g>}</>;
      case 'kera': return <>{body('#1f4f8a')}<g {...line}><circle cx="24" cy="44" r="10" fill="#e9b98a" /><circle cx="76" cy="44" r="10" fill="#e9b98a" /><circle cx="50" cy="42" r="26" fill="#7a4a1e" /></g><path d="M50 32Q70 24 68 46Q66 64 50 64T32 46Q30 24 50 32Z" fill="#e9b98a" /><Eyes /><path d="M40 53Q50 63 60 53Z" fill="#fff" {...line} strokeWidth={2} />{act && <><path d="M72 84L88 64" stroke="#7a4a1e" strokeWidth="8" strokeLinecap="round" /><path d="M74 12Q88 26 96 8Q90 34 72 20Z" fill="#ffce00" {...line} strokeWidth={2} /><path d="M66 26L60 32M72 30L68 38" {...line} strokeWidth={2} /></>}</>;
    }
  };
  return <svg viewBox="0 -5 100 105" width={size} height={size} aria-hidden="true">{art()}</svg>;
}

export function StepArt({ id, size = 84 }: { id: StepId; size?: number }) {
  const art = () => {
    switch (id) {
      case 'cuci': return <><path d="M20 18H50Q62 18 62 32V38H50V32H20Z" fill="#c3ccd1" {...line} /><path d="M56 44V60" stroke="#5cc3e0" strokeWidth="8" strokeLinecap="round" /><path d="M22 72Q40 58 56 66Q74 58 84 70Q74 88 52 86Q32 88 22 72Z" fill="#e9b98a" {...line} /><circle cx="34" cy="62" r="6" fill="#fff" {...line} strokeWidth={2} /><circle cx="74" cy="60" r="8" fill="#fff" {...line} strokeWidth={2} /></>;
      case 'duduk': return <><path d="M30 14V88M30 60H72V88" fill="none" stroke="#7a4a1e" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /><g {...line}><circle cx="50" cy="22" r="12" fill="#e9b98a" /><path d="M40 36H58V58H78V84H68V68H40Z" fill="#1f8a8a" /></g></>;
      case 'makan': return <><ellipse cx="50" cy="66" rx="40" ry="16" fill="#fff" {...line} /><path d="M28 62Q50 30 72 62Z" fill="#fff6d6" {...line} /><circle cx="42" cy="54" r="5" fill="#7cc36b" /><circle cx="56" cy="50" r="5" fill="#e8622c" /><path d="M36 30Q30 24 36 16M50 28Q44 20 50 12M64 30Q58 24 64 16" fill="none" stroke="#6b7a80" strokeWidth="3" strokeLinecap="round" /></>;
      case 'kemas': return <><g fill="#fff" {...line}><ellipse cx="50" cy="78" rx="36" ry="9" /><ellipse cx="50" cy="66" rx="36" ry="9" /><ellipse cx="50" cy="54" rx="36" ry="9" /></g><path d="M24 14L28 24L38 28L28 32L24 42L20 32L10 28L20 24ZM74 10L77 18L85 21L77 24L74 32L71 24L63 21L71 18Z" fill="#ffce00" stroke={K} strokeWidth="2" /></>;
    }
  };
  return <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">{art()}</svg>;
}

const Person = ({ x, skirt, scarf, dad = false, small = false }: { x: number; skirt: string; scarf?: string; dad?: boolean; small?: boolean }) => <g transform={`translate(${x} ${small ? 48 : 14}) scale(${small ? 0.7 : 1})`} {...line}>
  {dad ? <><path d="M-14 66H14V92H3V74H-3V92H-14Z" fill="#1f4f8a" /><path d="M-20 70V54Q-18 42 0 42T20 54V70Z" fill={skirt} /></> : <path d="M-20 92Q-20 46 0 46T20 92Z" fill={skirt} />}
  {scarf ? <path d="M-20 24Q-20 0 0 0T20 24Q26 54 0 58T-20 24Z" fill={scarf} /> : <path d="M-16 24Q-18 4 0 5T16 24Z" fill="#3b2a20" />}
  <circle cx="0" cy="26" r="14" fill="#e9b98a" />
  <circle cx="-5" cy="25" r="1" /><circle cx="5" cy="25" r="1" /><path d="M-4 33Q0 36 4 33" fill="none" strokeWidth="2" />{dad && <path d="M-6 30Q0 26 6 30" fill="none" stroke="#3b2a20" />}{!scarf && <path d="M-13 18Q0 10 13 18" fill="none" stroke="#3b2a20" strokeWidth="6" />}
</g>;

/** One picture per situation, 200 x 110. */
export function SceneArt({ id }: { id: SceneId }) {
  const at = (g: GuestId, x: number, y = 8) => <svg x={x} y={y} width="92" height="92" viewBox="0 0 100 100"><GuestArt id={g} size={100} /></svg>;
  const table = <rect x="6" y="92" width="188" height="12" rx="4" fill="#8a5a2b" {...line} />;
  const art = () => {
    switch (id) {
      case 'tumpah': return <>{at('arnab', 8, 2)}{table}<path d="M120 92Q134 78 150 86T190 92Z" fill="#5cc3e0" {...line} /><path d="M112 70L138 62L144 82L118 90Z" fill="#fff" {...line} /></>;
      case 'satu': return <>{at('kucing', 8, 2)}{table}<ellipse cx="148" cy="86" rx="34" ry="8" fill="#fff" {...line} /><Kuih x={140} y={72} /></>;
      case 'panas': return <>{table}<path d="M62 56H138Q136 92 100 92T62 56Z" fill="#d43d2a" {...line} /><ellipse cx="100" cy="56" rx="38" ry="8" fill="#ffce00" {...line} /><path d="M82 42Q74 32 82 20M100 40Q92 28 100 14M118 42Q110 32 118 20" fill="none" stroke="#6b7a80" strokeWidth="4" strokeLinecap="round" /></>;
      case 'taksuka': return <>{at('kancil', 8, 2)}{table}<path d="M92 80L118 66" {...line} /><ellipse cx="138" cy="66" rx="26" ry="7" fill="#fff" {...line} /><Kuih x={122} y={52} /><Kuih x={140} y={52} c="#f2a0b5" /></>;
      case 'penuh': return <>{at('gajah', 100, 2)}{table}<g {...line}><circle cx="50" cy="52" r="30" fill="#e9b98a" /><path d="M20 48Q22 18 50 20T80 48Q64 34 50 34T20 48Z" fill="#3b2a20" /><circle cx="30" cy="62" r="9" fill="#f2b58a" /><circle cx="70" cy="62" r="9" fill="#f2b58a" /></g><circle cx="40" cy="50" r="3" /><circle cx="60" cy="50" r="3" /><path d="M44 66H56" {...line} /></>;
      case 'pinggan': return <><Person x={70} skirt="#7a4fa3" scarf="#f2a0b5" /><g fill="#fff" {...line}>{[84, 76, 68, 60, 52, 44].map((y, i) => <ellipse key={y} cx={118 + (i % 2) * 5} cy={y} rx="26" ry="6" />)}</g><path d="M88 80L100 86" {...line} /></>;
      case 'mainan': return <><Person x={60} skirt="#ffce00" small /><path d="M50 82V88M70 82V88" stroke="#1f8ac0" strokeWidth="3" /><g {...line}><rect x="120" y="58" width="60" height="42" fill="#8a5a2b" /><path d="M112 58H188" /><circle cx="150" cy="78" r="3" fill="#ffce00" /></g><path d="M100 30Q100 16 112 18T112 36V42" fill="none" {...line} strokeWidth={5} /><circle cx="112" cy="52" r="3.5" /></>;
      case 'nenek': return <><path d="M34 104V40Q34 20 62 20T90 40V104Z" fill="#c2541d" {...line} /><svg x="22" y="8" width="80" height="96" viewBox="-40 0 80 110"><Person x={0} skirt="#1f8a8a" scarf="#fff6d6" /></svg><g fontFamily="sans-serif" fontWeight="800" fill="#1f4f8a"><text x="116" y="62" fontSize="22">z</text><text x="136" y="46" fontSize="30">z</text><text x="162" y="30" fontSize="38">z</text></g></>;
      case 'sapu': return <><Person x={56} skirt="#1d7a43" dad /><path d="M78 40L118 84" stroke="#7a4a1e" strokeWidth="5" strokeLinecap="round" /><path d="M110 78L126 76L146 100H112Z" fill="#ffce00" {...line} /><g fill="#a9b4b8" stroke={K} strokeWidth="2"><circle cx="158" cy="98" r="5" /><circle cx="172" cy="94" r="6" /><circle cx="184" cy="99" r="4" /></g></>;
      case 'sepah': return <g {...line}><circle cx="40" cy="78" r="20" fill="#d43d2a" /><path d="M22 72Q40 84 58 72" fill="none" stroke="#fff" /><rect x="74" y="72" width="28" height="28" fill="#ffce00" /><rect x="84" y="44" width="28" height="28" fill="#1f8ac0" transform="rotate(14 98 58)" /><path d="M124 84H136L144 70H166L174 84H188V96H124Z" fill="#7cc36b" /><circle cx="140" cy="98" r="7" fill="#555" /><circle cx="172" cy="98" r="7" fill="#555" /></g>;
    }
  };
  return <svg viewBox="0 0 200 112" className="rp-scene" aria-hidden="true">{art()}</svg>;
}

export function Stars({ stars }: { stars: number }) {
  return <div className="rp-stars" role="img" aria-label={`${stars} daripada 3 bintang`}>{[1, 2, 3].map((n) => <svg key={n} viewBox="0 0 40 40" width="46" height="46" aria-hidden="true"><path d="M20 3L25 15L38 16L28 25L31 37L20 30L9 37L12 25L2 16L15 15Z" fill={n <= stars ? '#ffce00' : '#e3e6e4'} stroke={K} strokeWidth="2.5" strokeLinejoin="round" /></svg>)}</div>;
}
