// Zoo Gerak-Geri's drawings: flat cut-paper shapes with no outlines. Fixed colours, so the site themes never recolour them.
import { bones, type Answer } from '@/lib/learning/bangun-zoo';
import type { Pose, Pt, View } from '@/lib/learning/bangun-zoo';
import type { AnimalId, CornerId } from '@/lib/learning/zoo-gerak-geri';

export const PLUM = '#2f1b4d', FUR = '#d95f1e', FUR2 = '#b0440f', FACE = '#ffd2a3', CREAM = '#fff6e6';
const line = (pts: readonly Pt[]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');

/** Jojo the orang utan, drawn from a pose in a 300 x 300 picture with the floor near y = 292. */
export function Jojo({ pose, view = 'front', elbow, stool, pincer }: { pose: Pose; view?: View; elbow?: Pt; stool?: boolean; pincer?: boolean }) {
  const b = bones(pose, view, elbow), side = view === 'side', turn = side ? Math.min(22, pose.neck * 0.35) : pose.neck * 0.7;
  const limb = (pts: readonly Pt[], colour: string, w: number) => <path d={line(pts)} fill="none" stroke={colour} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
  const arm = (i: number, far = false) => <g key={'a' + i}>{limb(b.arms[i], far ? FUR2 : i || side ? FUR : FUR, 21)}
    {pincer ? <path d={`M${b.arms[i][2][0] - 9} ${b.arms[i][2][1] - 17}L${b.arms[i][2][0]} ${b.arms[i][2][1]}L${b.arms[i][2][0] + 9} ${b.arms[i][2][1] - 17}`} fill="none" stroke={FACE} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /> : <circle cx={b.arms[i][2][0]} cy={b.arms[i][2][1]} r="13" fill={FACE} />}</g>;
  const leg = (i: number, far = false) => { const f = b.legs[i][2]; return <g key={'l' + i}>{limb(b.legs[i], far ? FUR2 : FUR, 23)}<ellipse cx={f[0] + (side ? 7 : i ? 5 : -5)} cy={f[1] + 1} rx="17" ry="9" fill={FACE} /></g>; };
  const chest: Pt = [(pose.hip[0] * 0.55 + b.shoulder[0] * 0.45) + (side ? 9 : 0), pose.hip[1] * 0.55 + b.shoulder[1] * 0.45 + (side ? 4 : 2)];
  const face = side ? 10 : 0;
  return <g>
    {stool && <g fill={PLUM}><rect x={pose.hip[0] - 52} y="256" width="104" height="13" rx="6" /><path d={`M${pose.hip[0] - 42} 266L${pose.hip[0] - 50} 295M${pose.hip[0] + 42} 266L${pose.hip[0] + 50} 295`} stroke={PLUM} strokeWidth="9" strokeLinecap="round" /></g>}
    {side && <>{arm(0, true)}{leg(0, true)}</>}
    {!side && <>{leg(0)}{leg(1)}</>}
    {limb([pose.hip, b.shoulder], FUR2, 74)}
    <ellipse cx={chest[0]} cy={chest[1]} rx="25" ry="33" fill="#f08a45" transform={`rotate(${pose.tilt} ${chest[0]} ${chest[1]})`} />
    {side && leg(1)}
    {!side && <>{arm(0)}{arm(1)}</>}
    <g transform={`translate(${b.head[0]} ${b.head[1]}) rotate(${turn})`}>
      <circle cx="-37" cy="2" r="9" fill={FACE} />{!side && <circle cx="37" cy="2" r="9" fill={FACE} />}
      <circle r="38" fill={FUR} />
      <path d="M-14 -34Q-12 -54 2 -56Q-2 -48 6 -46Q14 -52 20 -48Q12 -42 14 -34Z" fill={FUR} />
      <g transform={`translate(${face} 0)`}>
        <path d="M0 -20C-10 -30 -28 -24 -27 -6C-26 4 -30 8 -28 18C-24 34 24 34 28 18C30 8 26 4 27 -6C28 -24 10 -30 0 -20Z" fill={FACE} />
        <circle cx="-11" cy="-7" r="4.6" fill={PLUM} /><circle cx="11" cy="-7" r="4.6" fill={PLUM} />
        <circle cx="-9.4" cy="-8.6" r="1.5" fill="#fff" /><circle cx="12.6" cy="-8.6" r="1.5" fill="#fff" />
        <path d="M-3 4H-2M2 4H3" stroke={PLUM} strokeWidth="3" strokeLinecap="round" />
        <path d="M-13 13Q0 26 13 13Z" fill={PLUM} />
      </g>
    </g>
    {side && arm(1)}
  </g>;
}

type Sleep = { asleep?: boolean };
/** An eye: open, or a sleepy curve. */
function Eye({ x, y, r = 4, asleep, dark = PLUM }: { x: number; y: number; r?: number; dark?: string } & Sleep) {
  return asleep ? <path d={`M${x - r - 1} ${y}Q${x} ${y + r + 2} ${x + r + 1} ${y}`} fill="none" stroke={dark} strokeWidth="2.6" strokeLinecap="round" />
    : <><circle cx={x} cy={y} r={r} fill={dark} /><circle cx={x + r * 0.35} cy={y - r * 0.35} r={r * 0.35} fill="#fff" /></>;
}

/** One animal in a 120 x 120 box, standing on y = 112. */
export function AnimalArt({ id, asleep }: { id: AnimalId } & Sleep) {
  const body = () => {
    switch (id) {
      case 'bangau': return <>
        <path d="M52 78V112M66 78V96L56 100" fill="none" stroke="#e39a1c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 74Q26 42 60 48Q86 52 78 72Q66 90 36 82Z" fill="#e6dff3" /><path d="M14 80Q30 56 62 62Q50 82 14 80Z" fill="#b9addb" />
        <path d="M70 62Q92 52 76 38Q70 28 82 22" fill="none" stroke="#e6dff3" strokeWidth="12" strokeLinecap="round" />
        <circle cx="84" cy="23" r="10" fill="#e6dff3" /><path d="M92 18L118 27L92 29Z" fill="#e39a1c" /><Eye x={86} y={21} r={2.8} asleep={asleep} /></>;
      case 'beruang': return <>
        <ellipse cx="60" cy="84" rx="36" ry="28" fill="#4a3038" /><ellipse cx="34" cy="106" rx="14" ry="8" fill="#5e3f45" /><ellipse cx="86" cy="106" rx="14" ry="8" fill="#5e3f45" />
        <path d="M42 70Q60 92 78 70Q74 84 60 86Q46 84 42 70Z" fill="#f4b73f" />
        <circle cx="34" cy="22" r="10" fill="#4a3038" /><circle cx="86" cy="22" r="10" fill="#4a3038" /><circle cx="60" cy="42" r="31" fill="#5e3f45" />
        <ellipse cx="60" cy="53" rx="17" ry="13" fill="#e8c39e" /><ellipse cx="60" cy="47" rx="6" ry="4.4" fill={PLUM} />
        <Eye x={45} y={38} dark={asleep ? '#ffffff' : '#1d0f2e'} asleep={asleep} /><Eye x={75} y={38} dark={asleep ? '#ffffff' : '#1d0f2e'} asleep={asleep} /></>;
      case 'zirafah': return <>
        <path d="M34 82V110M46 84V110M66 84V110M78 80V110" stroke="#d99a2b" strokeWidth="8" strokeLinecap="round" />
        <rect x="26" y="62" width="60" height="28" rx="14" fill="#ffc83d" /><path d="M70 74L84 22L98 24L88 74Z" fill="#ffc83d" />
        <path d="M84 8V18M94 8V18" stroke="#8a4a1c" strokeWidth="4" strokeLinecap="round" /><path d="M78 16Q90 10 98 18L116 28Q116 38 104 36L82 34Z" fill="#ffc83d" />
        <g fill="#b0641f"><circle cx="40" cy="74" r="6" /><circle cx="58" cy="70" r="5" /><circle cx="60" cy="83" r="4" /><circle cx="80" cy="66" r="5" /><circle cx="86" cy="48" r="4.5" /></g>
        <path d="M27 72Q18 80 20 92" fill="none" stroke="#b0641f" strokeWidth="4" strokeLinecap="round" /><Eye x={95} y={24} r={3} asleep={asleep} /></>;
      case 'katak': return <>
        <ellipse cx="26" cy="96" rx="20" ry="15" fill="#2f8f4e" /><ellipse cx="94" cy="96" rx="20" ry="15" fill="#2f8f4e" />
        <ellipse cx="60" cy="82" rx="42" ry="30" fill="#4db868" /><ellipse cx="60" cy="96" rx="26" ry="16" fill="#c9efb0" />
        <circle cx="38" cy="50" r="15" fill="#4db868" /><circle cx="82" cy="50" r="15" fill="#4db868" />
        {!asleep && <><circle cx="38" cy="49" r="9" fill="#fff" /><circle cx="82" cy="49" r="9" fill="#fff" /></>}<Eye x={38} y={50} r={5} asleep={asleep} /><Eye x={82} y={50} r={5} asleep={asleep} />
        <path d="M38 74Q60 90 82 74" fill="none" stroke={PLUM} strokeWidth="3.6" strokeLinecap="round" /><path d="M42 111H50M70 111H78" stroke="#2f8f4e" strokeWidth="6" strokeLinecap="round" /></>;
      case 'gajah': return <>
        <path d="M30 84V108M46 88V108M66 88V108M78 84V108" stroke="#6d7fa6" strokeWidth="13" strokeLinecap="round" />
        <ellipse cx="50" cy="68" rx="38" ry="29" fill="#8b9cc4" /><path d="M13 62Q4 72 8 86" fill="none" stroke="#6d7fa6" strokeWidth="4" strokeLinecap="round" />
        <circle cx="82" cy="50" r="25" fill="#8b9cc4" /><path d="M98 56Q112 76 102 98Q98 106 108 108" fill="none" stroke="#8b9cc4" strokeWidth="12" strokeLinecap="round" />
        <path d="M66 28Q42 30 46 56Q52 76 68 68Q76 48 66 28Z" fill="#6d7fa6" /><path d="M92 70Q100 74 104 70" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><Eye x={88} y={46} asleep={asleep} /></>;
      case 'rama-rama': return <>
        <path d="M58 58Q30 8 10 28Q-2 52 54 66Z" fill="#e0508f" /><path d="M62 58Q90 8 110 28Q122 52 66 66Z" fill="#e0508f" /><path d="M56 66Q14 70 22 96Q38 112 58 76Z" fill="#ff9d3c" /><path d="M64 66Q106 70 98 96Q82 112 62 76Z" fill="#ff9d3c" />
        <circle cx="28" cy="38" r="8" fill="#ffe3a1" /><circle cx="92" cy="38" r="8" fill="#ffe3a1" /><circle cx="38" cy="86" r="6" fill="#fff" /><circle cx="82" cy="86" r="6" fill="#fff" />
        <path d="M56 40Q50 24 42 22M64 40Q70 24 78 22" fill="none" stroke={PLUM} strokeWidth="3" strokeLinecap="round" /><rect x="53" y="52" width="14" height="48" rx="7" fill={PLUM} /><circle cx="60" cy="48" r="13" fill="#5b3a86" />
        <Eye x={55} y={47} r={2.6} asleep={asleep} dark="#fff" /><Eye x={65} y={47} r={2.6} asleep={asleep} dark="#fff" /></>;
      case 'kura-kura': return <>
        <ellipse cx="30" cy="104" rx="11" ry="8" fill="#7fae3b" /><ellipse cx="74" cy="104" rx="11" ry="8" fill="#7fae3b" /><path d="M84 88Q98 90 98 70" fill="none" stroke="#7fae3b" strokeWidth="15" strokeLinecap="round" /><ellipse cx="102" cy="62" rx="15" ry="13" fill="#7fae3b" />
        <path d="M8 98Q8 48 52 48T96 98Z" fill="#8a5a2b" /><path d="M52 58L68 70 62 88H42L36 70Z" fill="#d29a4f" /><path d="M20 92Q18 76 28 68L34 86ZM84 92Q86 76 76 68L70 86Z" fill="#d29a4f" /><Eye x={106} y={60} r={3} asleep={asleep} /></>;
      case 'ketam': return <>
        <path d="M30 92L12 100M32 100L18 111M90 92L108 100M88 100L102 111" stroke="#b72c22" strokeWidth="6" strokeLinecap="round" /><path d="M30 76Q12 72 16 52M90 76Q108 72 104 52" fill="none" stroke="#b72c22" strokeWidth="8" strokeLinecap="round" />
        <path d="M16 54Q-4 40 10 18Q12 32 18 34Q20 24 30 22Q36 44 16 54Z" fill="#e2483a" /><path d="M104 54Q124 40 110 18Q108 32 102 34Q100 24 90 22Q84 44 104 54Z" fill="#e2483a" />
        <path d="M46 64V48M74 64V48" stroke="#b72c22" strokeWidth="5" /><ellipse cx="60" cy="84" rx="37" ry="25" fill="#e2483a" />
        <circle cx="46" cy="46" r="11" fill="#b72c22" /><circle cx="46" cy="46" r="8" fill="#fff" /><circle cx="74" cy="46" r="11" fill="#b72c22" /><circle cx="74" cy="46" r="8" fill="#fff" /><Eye x={46} y={46} asleep={asleep} /><Eye x={74} y={46} asleep={asleep} /><path d="M48 90Q60 100 72 90" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></>;
    }
  };
  return <svg viewBox="0 0 120 120" className="zg-animal" aria-hidden="true">{body()}</svg>;
}

/** The six corners' own animals: asleep until the child has played there. */
export function SleeperArt({ id, awake }: { id: CornerId; awake?: boolean }) {
  const w = CREAM;
  const art = () => {
    switch (id) {
      case 'ular': return <><path d="M20 98H92Q108 98 108 86T92 74H36Q22 74 22 63T36 52H70" fill="none" stroke="#5fb87a" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" /><ellipse cx="78" cy="50" rx="21" ry="15" fill="#5fb87a" /><path d="M40 98H48M62 98H70M84 98H90M52 74H60M74 74H82" stroke="#ffe08a" strokeWidth="7" strokeLinecap="round" /><Eye x={84} y={46} asleep={!awake} /></>;
      case 'monyet': return <><circle cx="24" cy="66" r="13" fill="#c98f63" /><circle cx="96" cy="66" r="13" fill="#c98f63" /><circle cx="60" cy="64" r="37" fill="#8d5a3b" /><path d="M60 46C48 34 30 44 34 62C28 90 48 98 60 98S92 90 86 62C90 44 72 34 60 46Z" fill="#f3cfa6" /><Eye x={47} y={62} asleep={!awake} /><Eye x={73} y={62} asleep={!awake} /><path d="M50 82Q60 88 70 82" fill="none" stroke={PLUM} strokeWidth="3" strokeLinecap="round" /></>;
      case 'cicak': return <><path d="M84 94Q112 96 104 66" fill="none" stroke="#c47a24" strokeWidth="9" strokeLinecap="round" /><path d="M40 60L22 48M50 72L32 86M64 56L74 38M78 74L70 94" stroke="#c47a24" strokeWidth="8" strokeLinecap="round" /><path d="M34 44L88 92" stroke="#c47a24" strokeWidth="25" strokeLinecap="round" /><ellipse cx="30" cy="38" rx="21" ry="17" fill="#c47a24" transform="rotate(38 30 38)" /><Eye x={24} y={42} asleep={!awake} /><Eye x={38} y={30} asleep={!awake} /></>;
      case 'anjing-laut': return <><path d="M14 102Q20 74 52 72Q66 40 84 44Q106 48 100 68Q96 104 60 106H20Q8 108 14 102Z" fill="#7f93b8" /><path d="M54 92Q46 112 66 110Q74 100 70 90Z" fill="#5f7399" /><ellipse cx="97" cy="62" rx="11" ry="8" fill="#c9d4ea" /><circle cx="104" cy="58" r="4" fill={PLUM} /><Eye x={83} y={57} asleep={!awake} /><circle cx="32" cy="50" r="17" fill="#e2483a" /><path d="M16 46Q32 56 48 46" fill="none" stroke={w} strokeWidth="6" /></>;
      case 'harimau': return <><circle cx="30" cy="34" r="12" fill="#f19a34" /><circle cx="90" cy="34" r="12" fill="#f19a34" /><circle cx="60" cy="66" r="40" fill="#f19a34" /><path d="M60 28V44M46 30L50 44M74 30L70 44M21 62H34M22 76L34 74M99 62H86M98 76L86 74" stroke={PLUM} strokeWidth="6" strokeLinecap="round" /><ellipse cx="60" cy="82" rx="21" ry="16" fill={w} /><path d="M53 72H67L60 80Z" fill={PLUM} /><path d="M50 86Q60 92 70 86" fill="none" stroke={PLUM} strokeWidth="3" strokeLinecap="round" /><Eye x={44} y={62} asleep={!awake} /><Eye x={76} y={62} asleep={!awake} /></>;
      default: return <><path d="M40 38Q24 28 22 10Q44 14 52 34ZM80 38Q96 28 98 10Q76 14 68 34Z" fill="#c9a06b" /><path d="M36 54L12 60Q18 74 38 68ZM84 54L108 60Q102 74 82 68Z" fill="#d8d1e6" /><path d="M34 50Q34 28 60 28T86 50Q86 92 60 98Q34 92 34 50Z" fill={w} /><path d="M50 96Q60 118 70 96Z" fill="#d8d1e6" /><path d="M53 78H67L60 86Z" fill="#d88a8a" /><Eye x={48} y={60} asleep={!awake} /><Eye x={72} y={60} asleep={!awake} /></>;
    }
  };
  return <svg viewBox="0 0 120 120" className="zg-animal" aria-hidden="true"><g transform="translate(-2 14) scale(.9)">{art()}</g>{!awake && <g fill="none" stroke={CREAM} strokeLinejoin="round" strokeLinecap="round"><path d="M100 12H112L100 24H112" strokeWidth="4" /><path d="M84 4H92L84 12H92" strokeWidth="3" /></g>}</svg>;
}

export function StarArt({ on }: { on: boolean }) {
  return <svg viewBox="0 0 60 60" width="60" height="60" aria-hidden="true"><path d="M30 5L37 22 55 23 41 35 46 53 30 43 14 53 19 35 5 23 23 22Z" fill={on ? '#f28a12' : '#fff'} stroke={PLUM} strokeWidth="4" strokeLinejoin="round" /></svg>;
}

/** A small picture beside each riddle answer, for children who are still learning to read. */
export function AnswerArt({ id }: { id: Answer }) {
  const s = { fill: 'none', stroke: PLUM, strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const paw = (x: number) => <ellipse key={x} cx={x} cy="40" rx="8" ry="14" fill={FUR2} />;
  const art = () => {
    switch (id) {
      case '1': return paw(40);
      case '2': return [28, 52].map(paw);
      case '4': return [10, 30, 50, 70].map(paw);
      case 'tinggi': return <><path d="M8 72H72" {...s} /><path d="M40 60V12M24 28L40 12 56 28" {...s} stroke={FUR2} /></>;
      case 'rendah': return <><path d="M8 72H72" {...s} /><path d="M40 12V56M24 42L40 58 56 42" {...s} stroke={FUR2} /></>;
      case 'ringan': return <><path d="M16 66Q18 20 66 12Q66 56 26 58Z" fill="#6fb7d6" /><path d="M14 70L52 28" {...s} strokeWidth={4} /></>;
      case 'berat': return <><path d="M28 28Q28 14 40 14T52 28" {...s} /><path d="M22 28H58L68 70H12Z" fill="#6b6480" /></>;
      case 'laju': return <path d="M46 6L18 44H38L32 74 62 34H42Z" fill="#f0a018" />;
      case 'perlahan': return <><path d="M8 66H62Q74 66 72 46" {...s} stroke="#a9713c" strokeWidth={10} /><circle cx="36" cy="42" r="21" fill="#d29a4f" /><path d="M36 42Q42 36 36 32Q26 32 26 43Q28 55 41 53" {...s} strokeWidth={4} /></>;
      case 'depan': return <><path d="M40 10V64M20 46L40 66 60 46" {...s} stroke={FUR2} /></>;
      default: return <path d="M8 40H72M22 24L8 40 22 56M58 24L72 40 58 56" {...s} stroke={FUR2} />;
    }
  };
  return <svg viewBox="0 0 80 80" className="zg-icon" aria-hidden="true">{art()}</svg>;
}
