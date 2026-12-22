import type { Feeling, NeedId, PlaceId, ThingId } from '@/lib/learning/alam-manusia';

const ink = '#1a1a1a';
const S = { stroke: ink, strokeWidth: 2.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

/** Adi, the little superhero guide. */
export function Adi({ size = 72 }: { size?: number }) {
  return <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
    <path d="M18 30 6 58h52L46 30z" fill="#c2412d" {...S} />
    <circle cx="32" cy="24" r="14" fill="#c68a5e" {...S} />
    <path d="M18 20q2-12 14-12t14 12q-6-5-14-5t-14 5z" fill="#2b1d14" />
    <path d="M19 22h26v6q-6 3-13 0t-13 0z" fill="#1f4f8a" />
    <circle cx="26" cy="24" r="2.2" fill="#ffffff" /><circle cx="38" cy="24" r="2.2" fill="#ffffff" />
    <path d="M27 32q5 4 10 0" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
    <path d="M24 44l8-6 8 6-8 6z" fill="#ffce00" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
  </svg>;
}

/** The six village buildings, drawn around their base point (0, 0). */
export function Building({ id }: { id: PlaceId }) {
  switch (id) {
    case 'rumah': return <g><path d="M-40 0V-46L0-80 40-46V0z" fill="#fff3dc" {...S} strokeWidth="3" /><path d="M-50-42 0-90 50-42" fill="none" stroke="#a3361a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /><rect x="-10" y="-30" width="20" height="30" fill="#b5793f" stroke={ink} strokeWidth="2" /><rect x="-32" y="-40" width="16" height="14" fill="#cfeef5" stroke={ink} strokeWidth="2" /><rect x="16" y="-40" width="16" height="14" fill="#cfeef5" stroke={ink} strokeWidth="2" /></g>;
    case 'klinik': return <g><rect x="-50" y="-70" width="100" height="70" rx="4" fill="#ffffff" {...S} strokeWidth="3" /><path d="M0-30c-6-10-22-6-18 6 3 8 18 16 18 16s15-8 18-16c4-12-12-16-18-6z" fill="#e2664f" stroke={ink} strokeWidth="2" /><rect x="-40" y="-62" width="80" height="12" rx="3" fill="#7cc36b" /></g>;
    case 'balai': return <g><rect x="-55" y="-66" width="110" height="66" rx="4" fill="#f6d9a8" {...S} strokeWidth="3" /><rect x="-42" y="-40" width="36" height="40" fill="#c2412d" stroke={ink} strokeWidth="2" /><rect x="6" y="-40" width="36" height="40" fill="#1f4f8a" stroke={ink} strokeWidth="2" /><rect x="-8" y="-82" width="16" height="16" rx="5" fill="#ffce00" stroke={ink} strokeWidth="2" /></g>;
    case 'taman': return <g><circle cx="-30" cy="-40" r="26" fill="#5fa84f" {...S} /><path d="M-30-16v26" stroke="#6b4423" strokeWidth="6" /><circle cx="24" cy="-30" r="20" fill="#7cc36b" {...S} /><path d="M24-12v22" stroke="#6b4423" strokeWidth="5" /><ellipse cx="-4" cy="22" rx="34" ry="10" fill="#7cc0e8" stroke={ink} strokeWidth="2" /><path d="M40 0q6-8 10 0q6-8 10 0" fill="none" stroke="#e2664f" strokeWidth="3" strokeLinecap="round" /></g>;
    case 'menara': return <g><path d="M-14 0-8-110h16l6 110z" fill="#ffffff" {...S} strokeWidth="3" /><path d="M-11-40h22M-10-75h20" stroke="#c2412d" strokeWidth="8" /><rect x="-14" y="-128" width="28" height="20" rx="4" fill="#ffe27a" stroke={ink} strokeWidth="2.5" /><path d="M14-122l60-20v28z" fill="#fff6b0" opacity=".8" /></g>;
    case 'markas': return <g><rect x="-60" y="-70" width="120" height="70" rx="8" fill="#6b2fb3" {...S} strokeWidth="3" /><path d="M0-56l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#ffce00" stroke={ink} strokeWidth="1.5" /><path d="M-50-70v-44" stroke={ink} strokeWidth="3" /><path d="M-50-114h30l-8 9 8 9h-30z" fill="#c2412d" stroke={ink} strokeWidth="2" strokeLinejoin="round" /></g>;
  }
}

/** One thing to sort, in a 100 x 100 box. */
export function Thing({ id, size = 96 }: { id: ThingId; size?: number }) {
  const art = (() => {
    switch (id) {
      case 'kucing': return <g><path d="M28 86q-6-30 22-34 28 4 22 34z" fill="#f0a35e" {...S} /><circle cx="50" cy="40" r="20" fill="#f0a35e" {...S} /><path d="M33 28l2-16 10 10M67 28l-2-16-10 10" fill="#f0a35e" {...S} /><circle cx="43" cy="40" r="2.5" fill={ink} /><circle cx="57" cy="40" r="2.5" fill={ink} /><path d="M46 47q4 3 8 0M30 44h-10M70 44h10" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" /><path d="M72 80q16-4 12-20" fill="none" {...S} strokeWidth="5" /></g>;
      case 'pokok': return <g><path d="M46 92V56h8v36z" fill="#8a5a33" {...S} /><circle cx="50" cy="38" r="28" fill="#5fa84f" {...S} /><circle cx="36" cy="46" r="14" fill="#7cc36b" {...S} /><circle cx="64" cy="46" r="14" fill="#7cc36b" {...S} /></g>;
      case 'ikan': return <g><path d="M18 50q22-26 50 0-28 26-50 0z" fill="#4aa8d8" {...S} /><path d="M66 50l18-14v28z" fill="#4aa8d8" {...S} /><circle cx="32" cy="46" r="3" fill={ink} /><path d="M44 40q6 10 0 20" fill="none" stroke={ink} strokeWidth="2" /></g>;
      case 'burung': return <g><ellipse cx="50" cy="56" rx="24" ry="20" fill="#ffce00" {...S} /><circle cx="66" cy="38" r="12" fill="#ffce00" {...S} /><path d="M77 38l10 3-10 4z" fill="#e2664f" {...S} strokeWidth="2" /><circle cx="68" cy="35" r="2.2" fill={ink} /><path d="M38 52q10 16 22 0" fill="#f0b400" {...S} strokeWidth="2" /><path d="M44 76v10M56 76v10" {...S} /></g>;
      case 'bunga': return <g><path d="M50 92V48" {...S} strokeWidth="4" fill="none" /><path d="M50 74q-16-2-18-14 14-2 18 10" fill="#5fa84f" {...S} strokeWidth="2" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={50 + Math.cos((a * Math.PI) / 180) * 13} cy={34 + Math.sin((a * Math.PI) / 180) * 13} r="10" fill="#f06e9a" stroke={ink} strokeWidth="2" />)}<circle cx="50" cy="34" r="8" fill="#ffce00" stroke={ink} strokeWidth="2" /></g>;
      case 'kupu': return <g><path d="M50 50q-30-34-34-6 0 18 34 6zM50 50q30-34 34-6 0 18-34 6zM50 52q-22 26-26 10 4-10 26-10zM50 52q22 26 26 10-4-10-26-10z" fill="#f08c3a" {...S} strokeWidth="2" /><path d="M50 34v36" {...S} strokeWidth="4" /><path d="M50 34l-6-12M50 34l6-12" {...S} strokeWidth="2" fill="none" /></g>;
      case 'budak': return <g><path d="M30 92V66q0-12 20-12t20 12v26z" fill="#2f7fc1" {...S} /><circle cx="50" cy="36" r="18" fill="#c68a5e" {...S} /><path d="M32 32q2-16 18-16t18 16q-6-7-18-7t-18 7z" fill="#2b1d14" /><circle cx="44" cy="37" r="2.2" fill={ink} /><circle cx="56" cy="37" r="2.2" fill={ink} /><path d="M44 44q6 5 12 0" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" /></g>;
      case 'kipas': return <g><path d="M50 50v34M34 90h32" {...S} strokeWidth="4" /><circle cx="50" cy="42" r="30" fill="#e9eef2" {...S} /><path d="M50 42q-4-20 8-22 4 12-8 22zM50 42q20-4 22 8-12 4-22-8zM50 42q4 20-8 22-4-12 8-22zM50 42q-20 4-22-8 12-4 22 8z" fill="#4aa8d8" stroke={ink} strokeWidth="1.5" /><circle cx="50" cy="42" r="4" fill={ink} /></g>;
      case 'belon': return <g><ellipse cx="50" cy="38" rx="22" ry="27" fill="#e2664f" {...S} /><path d="M46 65l4 5 4-5z" fill="#e2664f" {...S} strokeWidth="2" /><path d="M50 70q-8 10 0 24" fill="none" stroke={ink} strokeWidth="2" /><path d="M40 24q4-6 10-6" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" /></g>;
      case 'meja': return <g><rect x="14" y="40" width="72" height="12" rx="3" fill="#b5793f" {...S} /><path d="M22 52v36M78 52v36" {...S} strokeWidth="6" /></g>;
      case 'batu': return <g><path d="M18 78q-4-26 18-36 12-16 32-6 20 8 16 32 0 12-12 14H28q-10 0-10-4z" fill="#9aa3aa" {...S} /><path d="M40 52q8-4 14 2" fill="none" stroke="#6d757b" strokeWidth="3" strokeLinecap="round" /></g>;
      case 'bola': return <g><circle cx="50" cy="52" r="30" fill="#ffffff" /><path d="M50 22a30 30 0 0 0-26 45l26-15z" fill="#e2664f" /><path d="M50 22a30 30 0 0 1 26 45L50 52z" fill="#ffce00" /><path d="M24 67a30 30 0 0 0 52 0L50 52z" fill="#4aa8d8" /><circle cx="50" cy="52" r="7" fill="#ffffff" stroke={ink} strokeWidth="2" /><circle cx="50" cy="52" r="30" fill="none" {...S} /></g>;
      case 'kereta': return <g><path d="M14 68V54l14-16h36l14 16h8v14z" fill="#2f8a3b" {...S} /><path d="M32 42h12v12H24zM50 42h12l8 12H50z" fill="#cfeef5" stroke={ink} strokeWidth="2" /><circle cx="30" cy="70" r="9" fill="#333" {...S} /><circle cx="70" cy="70" r="9" fill="#333" {...S} /></g>;
      case 'cawan': return <g><path d="M24 34h44l-6 50H30z" fill="#4aa8d8" {...S} /><path d="M67 44q16 0 14 14-2 10-16 10" fill="none" {...S} strokeWidth="4" /></g>;
    }
  })();
  return <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">{art}</svg>;
}

/** A need or a want, in a 100 x 100 box. */
export function NeedArt({ id, size = 64 }: { id: NeedId; size?: number }) {
  const art = (() => {
    switch (id) {
      case 'air': return <path d="M50 12Q76 46 76 62a26 26 0 0 1-52 0q0-16 26-50z" fill="#4aa8d8" {...S} />;
      case 'udara': return <g fill="none" {...S} strokeWidth="6"><path d="M12 38h48a10 10 0 1 0-10-10" /><path d="M12 56h64a10 10 0 1 1-10 10" /><path d="M20 74h24" /></g>;
      case 'makanan': return <g><path d="M14 52h72q-4 30-36 30T14 52z" fill="#ffffff" {...S} /><path d="M22 52q4-20 28-20t28 20z" fill="#fff6e8" {...S} /><circle cx="40" cy="44" r="3" fill="#e0c9a0" /><circle cx="56" cy="42" r="3" fill="#e0c9a0" /></g>;
      case 'perlindungan': return <g><path d="M22 86V50L50 26l28 24v36z" fill="#fff3dc" {...S} /><path d="M14 54 50 20l36 34" fill="none" stroke="#a3361a" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /><rect x="42" y="62" width="16" height="24" fill="#b5793f" stroke={ink} strokeWidth="2" /></g>;
      case 'cahaya': return <g><circle cx="50" cy="50" r="18" fill="#ffce00" {...S} />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d={`M${50 + Math.cos((a * Math.PI) / 180) * 26} ${50 + Math.sin((a * Math.PI) / 180) * 26}L${50 + Math.cos((a * Math.PI) / 180) * 38} ${50 + Math.sin((a * Math.PI) / 180) * 38}`} stroke="#e0a400" strokeWidth="6" strokeLinecap="round" />)}</g>;
      case 'mainan': return <g><circle cx="50" cy="58" r="24" fill="#c48a52" {...S} /><circle cx="50" cy="32" r="16" fill="#c48a52" {...S} /><circle cx="37" cy="20" r="7" fill="#c48a52" {...S} /><circle cx="63" cy="20" r="7" fill="#c48a52" {...S} /><circle cx="44" cy="30" r="2.2" fill={ink} /><circle cx="56" cy="30" r="2.2" fill={ink} /><ellipse cx="50" cy="37" rx="5" ry="3.5" fill="#6b4423" /></g>;
      case 'telefon': return <g><rect x="30" y="12" width="40" height="76" rx="8" fill="#333333" {...S} /><rect x="35" y="20" width="30" height="56" rx="2" fill="#9fd3f0" /><circle cx="50" cy="82" r="3" fill="#cccccc" /></g>;
      case 'basikal': return <g fill="none" {...S} strokeWidth="4"><circle cx="26" cy="64" r="16" /><circle cx="74" cy="64" r="16" /><path d="M26 64l16-26h24l8 26M42 38l14 26 10-26M38 30h10M66 38l-4-10h8" stroke="#c2412d" /></g>;
      case 'televisyen': return <g><rect x="12" y="24" width="76" height="52" rx="6" fill="#333333" {...S} /><rect x="19" y="31" width="62" height="38" rx="2" fill="#9fd3f0" /><path d="M38 86h24M50 76v10" {...S} strokeWidth="4" /></g>;
    }
  })();
  return <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">{art}</svg>;
}

export function FeelingFace({ feeling, size = 52 }: { feeling: Feeling; size?: number }) {
  const l = { stroke: ink, strokeWidth: 2.5, strokeLinecap: 'round' as const, fill: 'none' };
  const face = (() => {
    switch (feeling) {
      case 'gembira': return <><path d="M-10-3q3-4 6 0M4-3q3-4 6 0" {...l} /><path d="M-8 6q8 9 16 0z" fill="#9b2c1d" stroke={ink} strokeWidth="2" /></>;
      case 'sedih': return <><circle cx="-7" cy="-2" r="2.2" fill={ink} /><circle cx="7" cy="-2" r="2.2" fill={ink} /><path d="M-7 11q7-6 14 0" {...l} /><path d="M-8 3q-1 4 0 6q1-2 0-6z" fill="#5fb3e8" /></>;
      case 'cemas': return <><path d="M-12-8l6-3M12-8l-6-3" {...l} /><circle cx="-7" cy="-1" r="2.6" fill={ink} /><circle cx="7" cy="-1" r="2.6" fill={ink} /><path d="M-8 10q2-3 4 0t4 0t4 0t4 0" {...l} /><path d="M14-14q2 4 0 6" stroke="#5fb3e8" strokeWidth="3" strokeLinecap="round" /></>;
      case 'marah': return <><path d="M-12-10l7 4M12-10l-7 4" {...l} strokeWidth="3" /><circle cx="-7" cy="-1" r="2.4" fill={ink} /><circle cx="7" cy="-1" r="2.4" fill={ink} /><path d="M-7 11q7-5 14 0" {...l} /></>;
    }
  })();
  return <svg viewBox="-24 -24 48 48" width={size} height={size} aria-hidden="true"><circle r="20" fill={feeling === 'marah' ? '#f4a07e' : '#ffd66b'} stroke={ink} strokeWidth="2.5" />{face}</svg>;
}

/** One to three stars at the end of a mission. */
export function Stars({ stars, label }: { stars: number; label: string }) {
  return <div className="ka-stars" role="img" aria-label={label}>{[1, 2, 3].map((n) => <svg key={n} viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.4 4.6L18.2 22 12 18.1 5.8 22l1.6-7.8L2 9.6 9 9z" fill={n <= stars ? '#ffce00' : '#e2e2e2'} stroke={ink} strokeWidth="1.5" strokeLinejoin="round" /></svg>)}</div>;
}

/** The badge for one place, shown on the cape. */
export function Badge({ id, on, size = 30 }: { id: PlaceId; on: boolean; size?: number }) {
  const colour: Record<PlaceId, string> = { rumah: '#a3361a', klinik: '#e2664f', balai: '#1f4f8a', taman: '#1d6b3c', menara: '#e0a400', markas: '#6b2fb3' };
  return <svg viewBox="0 0 30 30" width={size} height={size} aria-hidden="true">
    {on ? <><circle cx="15" cy="15" r="13" fill={colour[id]} stroke={ink} strokeWidth="2" /><path d="M15 7l2.4 5 5.4.6-4 3.7 1.1 5.4-4.9-2.8-4.9 2.8 1.1-5.4-4-3.7 5.4-.6z" fill="#ffce00" stroke={ink} strokeWidth="1" /></>
      : <circle cx="15" cy="15" r="12" fill="none" stroke="#8f8f8f" strokeWidth="2.5" strokeDasharray="4 3" />}
  </svg>;
}
