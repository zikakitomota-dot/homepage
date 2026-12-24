// Drawings for the six other corners: small answer pictures, the scenes, the snake's trail and the congkak board.
import { HOUSES, STORE, type Dir, type TrailShape } from '@/lib/learning/zoo-days';
import type { Pt } from '@/lib/learning/bangun-zoo';
import { SleeperArt, CREAM, FACE, FUR2, PLUM } from './art';

const s = { fill: 'none', stroke: PLUM, strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const RED = '#e2483a', BLUE = '#3f86c9', GREEN = '#3f9c63', GOLD = '#f0a018', SKIN = '#e8b184';
const Ball = ({ x = 40, y = 40, r = 26 }: { x?: number; y?: number; r?: number }) => <><circle cx={x} cy={y} r={r} fill={RED} /><path d={`M${x - r * 0.9} ${y - r * 0.2}Q${x} ${y + r * 0.45} ${x + r * 0.9} ${y - r * 0.2}`} fill="none" stroke={CREAM} strokeWidth={r * 0.22} /></>;
const turn: Record<Dir, number> = { kanan: 0, 'bawah-kanan': 45, bawah: 90, 'bawah-kiri': 135, kiri: 180, 'atas-kiri': 225, atas: 270, 'atas-kanan': 315 };
export const DirArt = ({ dir }: { dir: Dir }) => <svg viewBox="0 0 80 80" className="zg-icon" aria-hidden="true"><g transform={`rotate(${turn[dir]} 40 40)`}><path {...s} d="M12 40H66M44 18L66 40 44 62" stroke={FUR2} strokeWidth={10} /></g></svg>;
const shapePath: Record<TrailShape, string> = { lurus: 'M8 40H72', zigzag: 'M6 58L22 22 38 58 54 22 72 58', lengkok: 'M6 40C14 8 28 8 40 40S66 72 74 40', lingkar: 'M40 42C44 36 52 42 46 50 36 58 24 48 28 34 34 18 58 18 64 38 68 62 44 74 26 68' };
export const ShapeArt = ({ shape }: { shape: TrailShape }) => <svg viewBox="0 0 80 80" className="zg-icon" aria-hidden="true"><path {...s} d={shapePath[shape]} stroke={GREEN} strokeWidth={9} /></svg>;

const foot = (x: number, y: number, fill = PLUM) => <g key={`${x}-${y}`} fill={fill}><ellipse cx={x} cy={y} rx="8" ry="13" /><circle cx={x - 6} cy={y - 18} r="3.2" /><circle cx={x} cy={y - 20} r="3.6" /><circle cx={x + 7} cy={y - 18} r="3.2" /></g>;
const shoe = (x: number, y: number) => <path d={`M${x} ${y}h16q2 12 22 14 6 2 6 10H${x}Z`} fill={BLUE} />;
const heart = <path d="M40 68C6 44 14 16 28 15 37 15 40 24 40 24S43 15 52 15C66 16 74 44 40 68Z" fill={RED} />;
const glass = (x: number, k = 1) => <g key={x} transform={`translate(${x} ${40 - 30 * k}) scale(${k})`}><path d="M0 0H30L26 58H4Z" fill="#fff" /><path d="M2 18H28L25 56H5Z" fill="#6fb7d6" /><path d="M0 0H30L26 58H4Z" {...s} strokeWidth={4} /></g>;
const eye = (dx: number, dy: number) => <><ellipse cx="40" cy="40" rx="32" ry="21" fill="#fff" stroke={PLUM} strokeWidth="5" /><circle cx={40 + dx} cy={40 + dy} r="11" fill={PLUM} /></>;
const palm = (x: number, flip = 1) => <g transform={`translate(${x} 44) scale(${flip} 1)`}><path d="M-12 26V2Q-20 -6 -14 -9 -10 -10 -7 -3V-22M-7 0V-24Q-3 -29 0 -24V-3 -27Q4 -31 7 -26V-3 -21Q12 -25 14 -19V10Q12 22 8 26Z" fill={SKIN} stroke={PLUM} strokeWidth="4" strokeLinejoin="round" /></g>;

export const zooIcons: Record<string, React.ReactNode> = {
  tapak: <>{foot(24, 60)}{foot(54, 38)}</>,
  pin: <><ellipse cx="40" cy="68" rx="24" ry="7" fill="#cdbfe4" /><path d="M40 66Q16 38 18 26 22 8 40 8T62 26Q64 38 40 66Z" fill={RED} /><circle cx="40" cy="28" r="9" fill="#fff" /></>,
  'ke-kiri': <path {...s} d="M68 40H14M36 18L14 40 36 62" stroke={FUR2} strokeWidth={10} />, 'ke-kanan': <path {...s} d="M12 40H66M44 18L66 40 44 62" stroke={FUR2} strokeWidth={10} />,
  'ke-atas': <path {...s} d="M40 68V14M18 36L40 14 62 36" stroke={FUR2} strokeWidth={10} />, 'ke-bawah': <path {...s} d="M40 12V66M18 44L40 66 62 44" stroke={FUR2} strokeWidth={10} />,
  'ke-tepi': <path {...s} d="M8 40H72M24 22L8 40 24 58M56 22L72 40 56 58" stroke={FUR2} strokeWidth={8} />,
  lari: <><circle cx="50" cy="14" r="8" fill={FUR2} /><path {...s} d="M46 28L36 46 52 54 48 72M36 46L20 60M46 28L62 38M46 28L28 28" stroke={FUR2} strokeWidth={8} /><path {...s} d="M4 34H14M2 46H12" strokeWidth={4} /></>,
  'pandang-depan': <>{eye(12, 0)}</>, 'pandang-atas': <>{eye(0, -9)}</>, 'pandang-belakang': <>{eye(-14, 0)}</>,
  siput: <><path {...s} d="M8 66H62Q74 66 72 46" stroke="#a9713c" strokeWidth={10} /><circle cx="36" cy="42" r="21" fill="#d29a4f" /><path {...s} d="M36 42Q42 36 36 32Q26 32 26 43Q28 55 41 53" strokeWidth={4} /></>,
  kilat: <path d="M46 6L18 44H38L32 74 62 34H42Z" fill={GOLD} />,
  'bola-atas': <><Ball y={46} /><circle cx="40" cy="22" r="9" fill="#fff" stroke={PLUM} strokeWidth="5" /></>, 'bola-tengah': <><Ball y={42} /><circle cx="40" cy="42" r="9" fill="#fff" stroke={PLUM} strokeWidth="5" /></>, 'bola-bawah': <><Ball y={36} /><circle cx="40" cy="60" r="9" fill="#fff" stroke={PLUM} strokeWidth="5" /></>,
  'tangan-buka': <>{palm(22, -1)}{palm(58)}</>, 'tangan-genggam': <>{[22, 58].map((x) => <g key={x}><rect x={x - 14} y="26" width="28" height="28" rx="11" fill={SKIN} stroke={PLUM} strokeWidth="4" /><path d={`M${x - 5} 28V40M${x + 4} 28V40`} {...s} strokeWidth={3} /></g>)}</>,
  'tangan-belakang': <><path {...s} d="M20 30L8 48 28 58M60 30L72 48 52 58" stroke={SKIN} strokeWidth={10} /><circle cx="40" cy="16" r="11" fill={SKIN} /><rect x="22" y="28" width="36" height="42" rx="13" fill={BLUE} /></>,
  'tangan-luas': <><circle cx="40" cy="16" r="11" fill={SKIN} /><path {...s} d="M28 36L6 26M52 36L74 26" stroke={SKIN} strokeWidth={9} /><rect x="24" y="28" width="32" height="42" rx="13" fill={BLUE} /></>,
  'bola-peluk': <><circle cx="40" cy="14" r="11" fill={SKIN} /><rect x="22" y="26" width="36" height="46" rx="13" fill={BLUE} /><Ball y={48} r={15} /><path {...s} d="M22 38Q14 56 32 58M58 38Q66 56 48 58" stroke={SKIN} strokeWidth={8} /></>,
  baldi: <><path {...s} d="M16 26Q40 -4 64 26" strokeWidth={4} /><path d="M12 26H68L60 70H20Z" fill={GOLD} /><ellipse cx="40" cy="26" rx="28" ry="7" fill="#b06a08" /></>,
  kasut: shoe(18, 30), awan: <path d="M20 58Q4 56 8 42 12 32 24 35 28 16 46 22 58 26 58 36 74 36 72 50 70 58 60 58Z" fill="#9cc7e6" />,
  bola: <Ball />, burung: <><path d="M12 44Q14 22 36 24 52 26 54 40L72 38 56 54Q40 68 24 60 12 56 12 44Z" fill={BLUE} /><circle cx="44" cy="36" r="4" fill="#fff" /><path d="M54 40L72 38 58 48Z" fill={GOLD} /></>,
  'kaki-tepi': <><Ball x={58} y={48} r={18} />{shoe(4, 42)}</>, 'kaki-atas': <><Ball x={42} y={52} r={20} />{shoe(20, 8)}</>, 'kaki-jauh': <><Ball x={68} y={56} r={10} /><path {...s} d="M38 58H52" strokeWidth={4} strokeDasharray="2 9" /><g transform="translate(0 20) scale(.75)">{shoe(2, 34)}</g></>,
  duduk: <><circle cx="34" cy="18" r="9" fill={FUR2} /><path {...s} d="M34 32V52H54V68M22 58H50" stroke={FUR2} strokeWidth={8} /></>,
  dekat: <><g transform="translate(26 4) scale(.45)"><circle cx="60" cy="66" r="40" fill="#f19a34" /><path d="M60 28V44M46 30L50 44M74 30L70 44" stroke={PLUM} strokeWidth="7" strokeLinecap="round" /><circle cx="44" cy="62" r="5" fill={PLUM} /><circle cx="76" cy="62" r="5" fill={PLUM} /><path d="M46 80Q60 96 74 80Z" fill={PLUM} /></g><path {...s} d="M4 62H26M18 54L26 62 18 70" stroke={FUR2} /></>,
  mangkuk: <><path d="M10 38H70Q68 68 40 68T10 38Z" fill={BLUE} /><path d="M18 38Q22 20 40 20T62 38Z" fill="#fff" /></>,
  jam2: <><circle cx="40" cy="40" r="30" fill="#fff" stroke={PLUM} strokeWidth="6" /><path {...s} d="M40 40V20M40 40L54 32" strokeWidth={5} /></>,
  api: <><path d="M40 6Q62 28 60 48 56 72 40 72T20 48Q20 38 28 30 32 38 36 36 32 20 40 6Z" fill="#e2682a" /><path d="M40 40Q52 52 48 62 44 70 40 70T30 58Q32 50 40 40Z" fill="#ffd05e" /></>,
  kipas: <><path {...s} d="M6 26H48Q60 26 58 16 52 8 46 16M6 42H64M6 58H42Q54 58 52 68" stroke={BLUE} strokeWidth={7} /></>,
  bukit: <><path d="M4 70L32 20 50 48 58 36 78 70Z" fill={GREEN} /><path {...s} d="M32 20V6L46 11 32 16" stroke={RED} strokeWidth={4} /></>,
  'jantung-laju': <>{heart}<path {...s} d="M4 20L10 26M76 20L70 26M2 40H8M78 40H72" strokeWidth={5} /><path {...s} d="M18 40H30L36 28 44 54 50 40H62" stroke="#fff" strokeWidth={4} /></>, 'jantung-tenang': <>{heart}<path {...s} d="M24 40H34L40 34 46 40H56" stroke="#fff" strokeWidth={4} /></>,
  bulan: <path d="M52 8Q22 12 22 40T54 70Q36 60 36 38T52 8Z" fill={GOLD} />,
  air1: glass(25), air3: [4, 27, 50].map((x) => glass(x, 0.86)),
  perut: <path d="M30 6V20Q30 28 20 34 6 44 16 60 30 76 52 66 70 54 62 34 54 22 42 28V6Z" fill="#e88f86" />, tulang: <><path d="M22 58L58 22" stroke="#cbbfa6" strokeWidth="13" /><g fill="#cbbfa6"><circle cx="17" cy="53" r="9" /><circle cx="27" cy="64" r="9" /><circle cx="53" cy="17" r="9" /><circle cx="63" cy="28" r="9" /></g></>,
};
export const ZooIcon = ({ id }: { id: string }) => <svg viewBox="0 0 80 80" className="zg-icon" aria-hidden="true">{zooIcons[id]}</svg>;

const cloud = <path d="M20 58Q4 56 8 42 12 32 24 35 28 16 46 22 58 26 58 36 74 36 72 50 70 58 60 58Z" fill="#fff" opacity=".8" />;
const At = ({ x, y, k, children }: { x: number; y: number; k: number; children: React.ReactNode }) => <g transform={`translate(${x} ${y}) scale(${k})`}>{children}</g>;
const Beast = ({ id, x, y, w, awake }: { id: 'anjing-laut' | 'harimau' | 'kambing'; x: number; y: number; w: number; awake: boolean }) => <svg x={x} y={y} width={w} height={w} viewBox="0 0 120 120"><SleeperArt id={id} awake={awake} /></svg>;
/** What the question is about, and how it ends once the child finds the answer. */
export const sceneIds = ['laut-datang', 'laut-baldi', 'laut-tinggi', 'laut-tendang', 'laut-golek', 'laut-naik', 'harimau-lapar', 'kambing-lari', 'kambing-rehat', 'kambing-air'] as const;
export function ZooScene({ id, done }: { id: string; done: boolean }) {
  const inside = () => {
    if (id === 'harimau-lapar') return <><Beast id="harimau" x={20} y={56} w={200} awake /><At x={done ? 300 : 206} y={120} k={1.5}>{zooIcons[done ? 'lari' : 'mangkuk']}</At>{done && <path d="M388 30V250" stroke="#fff" strokeWidth="8" strokeDasharray="18 12" />}</>;
    if (id.startsWith('kambing')) return <><Beast id="kambing" x={60} y={50} w={206} awake={id !== 'kambing-rehat' || done} /><At x={278} y={id === 'kambing-rehat' ? 120 : 96} k={1.35}>{zooIcons[id === 'kambing-air' ? (done ? 'air3' : 'air1') : id === 'kambing-rehat' ? 'kipas' : 'api']}</At></>;
    // The seal, with the ball on its way: it lands where the right answer sends it.
    const spot: Record<string, [Pt, Pt]> = { 'laut-datang': [[330, 70], [216, 146]], 'laut-baldi': [[214, 120], [336, 178]], 'laut-tinggi': [[214, 120], [336, 46]], 'laut-tendang': [[236, 226], [356, 226]], 'laut-golek': [[236, 226], [356, 226]], 'laut-naik': [[236, 226], [300, 50]] };
    const [from, to] = spot[id] ?? spot['laut-datang'], [x, y] = done ? to : from;
    return <>{(id === 'laut-baldi' || id === 'laut-tinggi') && <At x={280} y={id === 'laut-tinggi' ? 44 : 160} k={1.4}>{zooIcons.baldi}</At>}<Beast id="anjing-laut" x={16} y={50} w={210} awake />
      {done && id !== 'laut-datang' && <path d={`M${from[0] + 26} ${from[1] - 6}Q${(from[0] + to[0]) / 2} ${Math.min(from[1], to[1]) - (id === 'laut-golek' || id === 'laut-tendang' ? 0 : 60)} ${to[0] - 26} ${to[1]}`} {...s} stroke="#fff" strokeWidth={5} strokeDasharray="2 14" />}<Ball x={x} y={y} r={24} /></>;
  };
  return <svg viewBox="0 0 420 262" className="zg-jojo" aria-hidden="true"><At x={286} y={-8} k={0.9}>{cloud}</At>{inside()}</svg>;
}

const CELL = 60, at = (p: Pt): Pt => [30 + p[0] * CELL, 30 + p[1] * CELL];
/** The trail as a path: sharp corners for straight and zig-zag trails, round ones for bends and spirals. */
function trailPath(points: readonly Pt[], round: boolean) {
  const q = points.map(at);
  if (!round) return 'M' + q.map((p) => p.join(' ')).join('L');
  let d = `M${q[0].join(' ')}`;
  for (let i = 1; i < q.length - 1; i++) {
    const [a, b, c] = [q[i - 1], q[i], q[i + 1]], cut = (m: Pt, n: Pt): Pt => { const l = Math.hypot(m[0] - n[0], m[1] - n[1]), r = Math.min(34, l / 2) / l; return [n[0] + (m[0] - n[0]) * r, n[1] + (m[1] - n[1]) * r]; };
    d += `L${cut(a, b).join(' ')}Q${b.join(' ')} ${cut(c, b).join(' ')}`;
  }
  return d + `L${q[q.length - 1].join(' ')}`;
}
export function TrailBoard({ points, shape, step }: { points: readonly Pt[]; shape: TrailShape; step: number }) {
  const round = shape === 'lengkok' || shape === 'lingkar', here = at(points[step]), end = at(points[points.length - 1]), next = points[step + 1];
  return <svg viewBox="0 0 360 300" className="zg-jojo zg-trail" aria-hidden="true"><rect width="360" height="300" rx="24" fill="#cfe8b4" />
    <path d={trailPath(points, round)} {...s} stroke="#fff6e6" strokeWidth={30} /><path d={trailPath(points, round)} {...s} stroke="#b58a56" strokeWidth={5} strokeDasharray="1 13" />
    {step > 0 && <path d={trailPath(points.slice(0, step + 1), round)} {...s} stroke={GREEN} strokeWidth={20} />}
    {points.slice(step + 1, -1).map((p) => { const [x, y] = at(p); return <circle key={`${p}`} cx={x} cy={y} r="7" fill="#b58a56" />; })}
    {next && <circle cx={at(next)[0]} cy={at(next)[1]} r="21" fill="none" stroke={RED} strokeWidth="5" />}
    <g transform={`translate(${end[0]} ${end[1]})`}><circle cy="2" r="13" fill={RED} /><path d="M0 -10Q2 -18 9 -19" {...s} strokeWidth={4} stroke={GREEN} /></g>
    <g transform={`translate(${here[0]} ${here[1]})`}><circle r="20" fill={GREEN} /><circle cx="-7" cy="-5" r="5.5" fill="#fff" /><circle cx="7" cy="-5" r="5.5" fill="#fff" /><circle cx="-7" cy="-5" r="2.6" fill={PLUM} /><circle cx="7" cy="-5" r="2.6" fill={PLUM} /><path d="M-6 7Q0 12 6 7" {...s} strokeWidth={3} /></g>
  </svg>;
}

/** Where each congkak house sits, as a share of the board: 0 to 4 along the bottom, the store, then 6 to 10 back. */
export const housePlace = (i: number): { left: string; top: string } => (i === STORE ? { left: '92%', top: '50%' } : i < STORE ? { left: `${9 + i * 17}%`, top: '74%' } : { left: `${9 + (HOUSES - 1 - i) * 17}%`, top: '26%' });
export const Seeds = ({ n }: { n: number }) => <svg viewBox="0 0 60 60" aria-hidden="true">{Array.from({ length: Math.min(n, 7) }, (_, i) => { const a = (i * 2 * Math.PI) / 6, r = i === 6 || n === 1 ? 0 : 15; return <ellipse key={i} cx={30 + Math.cos(a) * r} cy={30 + Math.sin(a) * r} rx="7.5" ry="6" fill={FACE} stroke={PLUM} strokeWidth="2" transform={`rotate(${i * 40} ${30 + Math.cos(a) * r} ${30 + Math.sin(a) * r})`} />; })}</svg>;
/** The tiger's field: his back is turned, a clock says the hour, and the steps so far show as footprints. */
export function StepField({ hour, steps }: { hour: number; steps: number }) {
  const a = ((hour * 30 - 90) * Math.PI) / 180;
  return <svg viewBox="0 0 420 262" className="zg-jojo" aria-hidden="true"><Beast id="harimau" x={276} y={64} w={140} awake={false} />
    <circle cx="66" cy="64" r="46" fill="#fff" stroke={PLUM} strokeWidth="7" />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={66 + Math.cos((i * Math.PI) / 6) * 36} cy={64 + Math.sin((i * Math.PI) / 6) * 36} r="2.6" fill={PLUM} />)}<path d={`M66 64V34M66 64L${(66 + Math.cos(a) * 20).toFixed(1)} ${(64 + Math.sin(a) * 20).toFixed(1)}`} {...s} />
    <path d="M22 140V250" stroke="#fff" strokeWidth="8" />{Array.from({ length: steps }, (_, i) => <g key={i} transform={`translate(${44 + i * 32} ${i % 2 ? 176 : 206}) rotate(90) scale(.8)`}>{foot(0, 0)}</g>)}</svg>;
}
