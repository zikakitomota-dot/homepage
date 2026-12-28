// The five things built in Bengkel Binaan, drawn part by part in a 100 box.
import type { ReactNode } from 'react';
import { models, type ModelId, type PartId } from '@/lib/learning/makmal-cipta';

/** For every part: the window to show it in when it lies loose on the bench, and its drawing in place. */
const art: Record<ModelId, Partial<Record<PartId, readonly [string, ReactNode]>>> = {
  kereta: {
    badan: ['4 44 92 34', <path key="a" d="M8 58q0-10 10-10h64q12 0 12 14v10H8z" fill="#ef7d32" />],
    atap: ['22 18 56 34', <path key="a" d="M26 48l9-22q2-4 6-4h22q4 0 6 4l9 22z" fill="#c2325a" />],
    tingkap: ['30 22 40 28', <path key="a" d="M35 46l6-15h7v15zM53 46V31h7l6 15z" fill="#cdeaf5" />],
    roda: ['12 56 76 32', <g key="a"><circle cx="28" cy="73" r="12" fill="#26333a" /><circle cx="73" cy="73" r="12" fill="#26333a" /><circle cx="28" cy="73" r="5" fill="#c9d6dc" /><circle cx="73" cy="73" r="5" fill="#c9d6dc" /></g>],
  },
  robot: {
    kaki: ['28 70 44 30', <g key="a" fill="#7f929b"><path d="M35 74h10v18H35zM55 74h10v18H55z" /><path d="M30 90h17v7H30zM53 90h17v7H53z" fill="#26333a" /></g>],
    badan: ['26 40 48 40', <g key="a"><rect x="30" y="43" width="40" height="33" rx="5" fill="#3f9fd8" /><circle cx="50" cy="59" r="7" fill="#fff" /><circle cx="50" cy="59" r="3" fill="#d8402a" /></g>],
    tangan: ['10 40 80 36', <g key="a"><path d="M27 48q-10 4-10 18M73 48q10 4 10 18" fill="none" stroke="#7f929b" strokeWidth="7" strokeLinecap="round" /><circle cx="17" cy="68" r="5" fill="#ef7d32" /><circle cx="83" cy="68" r="5" fill="#ef7d32" /></g>],
    kepala: ['26 2 48 42', <g key="a"><path d="M50 14V6" stroke="#7f929b" strokeWidth="3" /><circle cx="50" cy="6" r="3.5" fill="#d8402a" /><rect x="31" y="13" width="38" height="28" rx="7" fill="#ffc531" /><path d="M41 34h18" stroke="#26333a" strokeWidth="3" strokeLinecap="round" /></g>],
    mata: ['36 16 28 16', <g key="a"><circle cx="42" cy="24" r="5" fill="#fff" /><circle cx="58" cy="24" r="5" fill="#fff" /><circle cx="42" cy="24" r="2.5" fill="#26333a" /><circle cx="58" cy="24" r="2.5" fill="#26333a" /></g>],
  },
  rumah: {
    badan: ['14 40 72 54', <rect key="a" x="20" y="44" width="60" height="46" fill="#ffd9a8" />],
    pintu: ['38 60 24 32', <g key="a"><path d="M42 90V66h16v24z" fill="#8a5a34" /><circle cx="54" cy="78" r="1.8" fill="#ffd45c" /></g>],
    tingkap: ['22 48 56 20', <g key="a" fill="#cdeaf5" stroke="#3f7f8f" strokeWidth="2"><path d="M26 52h12v11H26zM62 52h12v11H62z" /></g>],
    atap: ['8 12 84 36', <path key="a" d="M12 46L50 14l38 32z" fill="#d8402a" />],
  },
  bot: {
    bot: ['8 66 84 28', <path key="a" d="M12 70h76q-6 20-20 20H32Q18 90 12 70z" fill="#2f6f9f" />],
    tiang: ['40 6 20 66', <path key="a" d="M50 9v61" stroke="#8a5a34" strokeWidth="5" strokeLinecap="round" />],
    layar: ['18 10 64 54', <g key="a"><path d="M54 13q26 20 25 46H54z" fill="#ef7d32" /><path d="M46 20v39H22q4-24 24-39z" fill="#ffc531" /></g>],
  },
  kincir: {
    menara: ['28 34 44 60', <path key="a" d="M40 38h20l8 52H32z" fill="#f3e2c8" stroke="#c9a56a" strokeWidth="2" />],
    pintu: ['38 68 24 24', <path key="a" d="M44 90V79a6 6 0 0 1 12 0v11z" fill="#8a5a34" />],
    bilah: ['14 2 72 72', <g key="a"><path d="M50 38L44 8h9zM50 38l30-6v9zM50 38l6 30h-9zM50 38l-30 6v-9z" fill="#d8402a" /><circle cx="50" cy="38" r="4.5" fill="#26333a" /></g>],
  },
};
export function ModelArt({ id, parts, className }: { id: ModelId; parts: readonly PartId[]; className?: string }) {
  return <svg viewBox="0 0 100 100" className={className} aria-hidden="true">{models[id].parts.filter((p) => parts.includes(p)).map((p) => <g key={p}>{art[id][p]![1]}</g>)}</svg>;
}
/** One loose part. A part that does not belong to this model is drawn as it looks on another one. */
export function PartArt({ id, part }: { id: ModelId; part: PartId }) {
  const [box, node] = art[id][part] ?? Object.values(art).find((m) => m[part])![part]!;
  return <svg viewBox={box} aria-hidden="true">{node}</svg>;
}
