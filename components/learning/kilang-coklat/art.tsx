// Drawings for Kilang Coklat: the nine rooms (240 x 130 each), the roof and Koko the tapir. Our own art.
import type { ReactNode } from 'react';
import type { RoomId } from '@/lib/learning/kilang-coklat';

function Choc({ x, y, w = 16, h = 12 }: { x: number; y: number; w?: number; h?: number }) {
  return <><rect x={x} y={y} width={w} height={h} rx="3" fill="#6e3a22" /><path d={`M${x + 3} ${y + 3}h${w - 6}`} stroke="#a8694a" strokeWidth="2.5" strokeLinecap="round" /></>;
}
function Grid({ x, y, cols, rows, w = 16, h = 12, gap = 3 }: { x: number; y: number; cols: number; rows: number; w?: number; h?: number; gap?: number }) {
  return <>{Array.from({ length: cols * rows }, (_, i) => <Choc key={i} x={x + (i % cols) * (w + gap)} y={y + Math.floor(i / cols) * (h + gap)} w={w} h={h} />)}</>;
}
function Box({ x, y, s, front, side, top, label }: { x: number; y: number; s: number; front: string; side: string; top: string; label?: string }) {
  const r = (v: number) => Math.round(v * 10) / 10, dx = r(s * 0.28), dy = r(s * 0.22), h = r(s * 0.8);
  return <><path d={`M${x} ${y}h${s}v${h}h${-s}z`} fill={front} /><path d={`M${x + s} ${y}l${dx} ${-dy}v${h}l${-dx} ${dy}z`} fill={side} /><path d={`M${x} ${y}l${dx} ${-dy}h${s}l${-dx} ${dy}z`} fill={top} />{label && <text x={x + s / 2} y={r(y + s * 0.53)} textAnchor="middle" className="kc-num" fontSize={r(s * 0.36)} fill="#3b1d12">{label}</text>}</>;
}
const scenes: Record<RoomId, readonly [string, ReactNode]> = {
  gudang: ['#9fdcc4', <><Box x={26} y={62} s={52} front="#ffd45c" side="#d79a1c" top="#ffe9a3" label="100" /><Box x={94} y={62} s={52} front="#ffd45c" side="#d79a1c" top="#ffe9a3" label="100" /><Box x={60} y={22} s={50} front="#ffd45c" side="#d79a1c" top="#ffe9a3" label="100" /><Grid x={172} y={50} cols={1} rows={4} w={46} h={10} /></>],
  tong: ['#ffb39f', <><g><path d="M24 36H88V88Q56 116 24 88Z" fill="#dfe9ea"/><path d="M72 36H88V88Q80 96 72 99Z" fill="#aeb9bd"/><path d="M24 56H88V88Q56 116 24 88Z" fill="#6e3a22"/><path d="M152 36H216V88Q184 116 152 88Z" fill="#dfe9ea"/><path d="M200 36H216V88Q208 96 200 99Z" fill="#aeb9bd"/><path d="M152 74H216V88Q184 116 152 88Z" fill="#f47c98"/><path d="M88 46H152" stroke="#aeb9bd" strokeWidth="10"/><circle cx="120" cy="46" r="19" fill="#fff6e2"/><path d="M110 46h20M120 36v20" stroke="#c2325a" strokeWidth="6" strokeLinecap="round"/></g></>],
  dulang: ['#f7a6b8', <><rect x="54" y="20" width="134" height="76" rx="9" fill="#aeb9bd"/><rect x="54" y="88" width="134" height="8" rx="4" fill="#7e8b90"/><Grid x={64} y={29} cols={6} rows={4} w={16} h={11} gap={4} /></>],
  meja: ['#ffd45c', <><Grid x={28} y={46} cols={4} rows={3} w={22} h={15} gap={2} /><g transform="translate(20 0)"><Grid x={116} y={46} cols={2} rows={3} w={22} h={15} gap={2} /></g><path d="M128 32V104" stroke="#c2325a" strokeWidth="4" strokeDasharray="7 6"/><g transform="rotate(24 200 50)"><path d="M192 20H208V74Q194 70 192 56Z" fill="#dfe9ea"/><rect x="193" y="0" width="14" height="22" rx="5" fill="#5a3020"/></g></>],
  jam: ['#8fcfe6', <><circle cx="120" cy="54" r="44" fill="#c2325a"/><circle cx="120" cy="54" r="36" fill="#fff6e2"/><g stroke="#3b1d12" strokeWidth="3.5" strokeLinecap="round"><path d="M120 24v5M120 79v5M90 54h5M145 54h5"/></g><path d="M120 54L106 38M120 54L141 66" stroke="#3b1d12" strokeWidth="6" strokeLinecap="round"/><circle cx="120" cy="54" r="5" fill="#c2325a"/><Choc x={22} y={88} w={26} h={16} /><Choc x={192} y={88} w={26} h={16} /></>],
  dapur: ['#c9e39a', <><path d="M22 28H74V96Q74 104 66 104H30Q22 104 22 96Z" fill="#eef6f7"/><path d="M22 58H74V96Q74 104 66 104H30Q22 104 22 96Z" fill="#6e3a22"/><path d="M60 42h14M60 58h14M60 74h14M60 90h14" stroke="#c2325a" strokeWidth="3"/><path d="M106 76H214L204 104H116Z" fill="#c2325a"/><path d="M98 68H222V78H98Z" fill="#fff6e2"/><circle cx="160" cy="91" r="10" fill="#fff6e2"/><path d="M160 91l5-6" stroke="#3b1d12" strokeWidth="3"/><Grid x={128} y={38} cols={3} rows={2} w={20} h={13} gap={2} /></>],
  kotak: ['#f3c58b', <><g fill="#f47c98" stroke="#fff6e2" strokeWidth="2.5"><path d="M46 20h24v24H46zM46 44h24v24H46zM22 44h24v24H22zM70 44h24v24H70zM46 68h24v24H46z"/></g><Box x={124} y={58} s={50} front="#f47c98" side="#c2325a" top="#ffc6d3" /><path d="M206 44L226 104H186Z" fill="#38b09c"/><path d="M206 44L226 104H212Z" fill="#23887a"/></>],
  carta: ['#b9d9f2', <><rect x="44" y="14" width="152" height="86" rx="8" fill="#fff6e2"/><path d="M60 24V88H184" fill="none" stroke="#3b1d12" strokeWidth="4" strokeLinecap="round"/><rect x="72" y="58" width="20" height="28" fill="#6e3a22"/><rect x="100" y="36" width="20" height="50" fill="#f47c98"/><rect x="128" y="48" width="20" height="38" fill="#ffb636"/><rect x="156" y="68" width="20" height="18" fill="#38b09c"/></>],
  kedai: ['#ffb39f', <><path d="M20 22H220V40Q207 54 195 40Q182 54 170 40Q157 54 145 40Q132 54 120 40Q107 54 95 40Q82 54 70 40Q57 54 45 40Q32 54 20 40Z" fill="#c2325a"/><path d="M28 74H212V104H28Z" fill="#fff6e2"/><path d="M28 74H212V81H28Z" fill="#d9ccab"/><Grid x={44} y={60} cols={3} rows={1} w={20} h={13} /><rect x="150" y="52" width="40" height="22" rx="5" fill="#38b09c"/><text x="86" y="98" textAnchor="middle" className="kc-num" fontSize="15" fill="#c2325a">RM</text><circle cx="172" cy="92" r="8" fill="#ffd45c"/></>],
};
export function RoomArt({ id }: { id: RoomId }) {
  const [wall, inner] = scenes[id];
  return <svg viewBox="0 0 240 130" aria-hidden="true"><rect width="240" height="130" fill={wall} /><path d="M0 104H240V130H0Z" fill="#5a3020" /><path d="M0 104H240V110H0Z" fill="#8a4a2b" />{inner}</svg>;
}
export function Roof() { return <svg className="kc-roof" viewBox="0 0 1000 170" aria-hidden="true"><g fill="#fff6e2"><circle cx="196" cy="42" r="26"/><circle cx="228" cy="30" r="32"/><circle cx="264" cy="44" r="24"/><circle cx="800" cy="36" r="22"/><circle cx="826" cy="26" r="26"/><circle cx="854" cy="38" r="20"/></g><path d="M150 60H206V170H150ZM752 52H802V170H752Z" fill="#5a3020"/><path d="M188 60H206V170H188ZM786 52H802V170H786Z" fill="#3b1d12"/><path d="M144 56H212V72H144ZM746 48H808V64H746Z" fill="#f47c98"/><path d="M0 170V128L166 84V128L333 84V128L500 84V128L666 84V128L833 84V128L1000 84V170Z" fill="#8f1f40"/><g fill="#ffd45c"><path d="M130 112L156 105V126L130 133ZM296 112L322 105V126L296 133ZM463 112L489 105V126L463 133ZM629 112L655 105V126L629 133ZM796 112L822 105V126L796 133ZM962 112L988 105V126L962 133Z"/></g><path d="M0 148H1000V170H0Z" fill="#c2325a"/></svg>; }
/** Koko the tapir, the factory's chocolate chef. */
export function Koko() { return <svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="kc-koko"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clipPath="url(#kc-koko)"><rect width="100" height="100" fill="#f7a6b8"/><path d="M-6 104Q-6 66 26 62L52 74Q60 88 56 104Z" fill="#3a3231"/><path d="M-8 104Q-8 80 14 74Q30 84 30 104Z" fill="#fff6e2"/><path d="M14 52Q14 28 40 27Q58 27 68 41Q80 46 88 56Q95 66 89 78Q86 85 80 81Q77 78 78 72Q70 77 60 76Q50 86 34 82Q14 76 14 52Z" fill="#3a3231"/><path d="M68 41Q80 46 88 56Q95 66 89 78Q86 85 80 81Q77 78 78 72Q80 58 68 41Z" fill="#5b4c4d"/><circle cx="86" cy="76" r="1.8" fill="#1a1a1a"/><path d="M52 68Q60 74 70 70" fill="none" stroke="#fff6e2" strokeWidth="2.6" strokeLinecap="round"/><ellipse cx="19" cy="38" rx="9" ry="11" fill="#2b2524" transform="rotate(-24 19 38)"/><path d="M10 33Q14 24 22 28Q16 29 13 36Z" fill="#fff6e2"/><circle cx="54" cy="49" r="7" fill="#fff"/><circle cx="56" cy="50" r="3.8" fill="#1a1a1a"/><circle cx="57.5" cy="48" r="1.3" fill="#fff"/><path d="M27 29Q15 14 30 11Q34 1 45 6Q57 1 60 13Q71 18 60 31Z" fill="#fff"/><path d="M27 26Q44 20 61 28V35Q44 27 27 33Z" fill="#d9ccab"/></g></svg>; }
export function Star({ on = true }: { on?: boolean }) { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8Z" fill={on ? '#ffb636' : '#e4cfae'} stroke="#5a3020" strokeWidth="1.2" /></svg>; }

const customers = [
  { fur: '#f59a3c', ear: '#ffd9a8', ears: <path d="M14 30L16 6 34 18ZM66 30L64 6 46 18Z" /> }, // cat
  { fur: '#a4582f', ear: '#f0b98d', ears: <><circle cx="11" cy="42" r="9" /><circle cx="69" cy="42" r="9" /></> }, // orangutan
  { fur: '#d9d3e8', ear: '#f7a6b8', ears: <><ellipse cx="28" cy="14" rx="7" ry="15" /><ellipse cx="52" cy="14" rx="7" ry="15" /></> }, // rabbit
  { fur: '#6fb65a', ear: '#d8efb0', ears: <><circle cx="25" cy="18" r="11" /><circle cx="55" cy="18" r="11" /></> }, // frog
  { fur: '#8f9aa8', ear: '#dfe5ec', ears: <><circle cx="12" cy="36" r="15" /><circle cx="68" cy="36" r="15" /></> }, // elephant
] as const;
/** The animal waiting for this order. It cheers when the tray is right. */
export function Customer({ who, mood }: { who: number; mood: 'wait' | 'hmm' | 'happy' }) {
  const c = customers[who % customers.length];
  return <svg className={`kc-customer kc-${mood}`} viewBox="0 0 80 80" aria-hidden="true">
    <g fill={c.fur}>{c.ears}<circle cx="40" cy="44" r="29" /></g>
    <ellipse cx="40" cy="55" rx="17" ry="13" fill={c.ear} />
    <g fill="#3b1d12">{mood === 'happy'
      ? <path d="M23 40Q29 32 35 40M45 40Q51 32 57 40" fill="none" stroke="#3b1d12" strokeWidth="3.5" strokeLinecap="round" />
      : <><circle cx="29" cy="38" r="4" /><circle cx="51" cy="38" r="4" /></>}<ellipse cx="40" cy="49" rx="4" ry="3" /></g>
    {mood === 'happy' ? <path d="M31 55Q40 68 49 55Z" fill="#a3214a" /> : <path d={mood === 'hmm' ? 'M34 60Q40 55 46 60' : 'M34 58Q40 62 46 58'} fill="none" stroke="#3b1d12" strokeWidth="3" strokeLinecap="round" />}
  </svg>;
}
