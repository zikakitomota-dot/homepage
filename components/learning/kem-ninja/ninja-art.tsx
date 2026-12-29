// The pangolin ninjas of Kem Ninja: a face with three moods, and a whole figure in many poses. Our own art.
import type { NinjaId, PoseId } from '@/lib/learning/kem-ninja';
import type { Mood } from '../bot-memerang/otters';
import { c, g, ink, l, o, p, r } from '../tahun-2/draw';

const BAND: Record<NinjaId, string> = { tengi: '#c8402c', jojo: '#2f6fc0', mimi: '#8a4fb0' };
/** The face on its own, to place inside a bigger drawing. */
export function NinjaFace({ who = 'tengi', mood = 'biasa' }: { who?: NinjaId; mood?: Mood }) {
  const eyes = mood === 'gembira' ? l('M14 26q3-5 6 0M28 26q3-5 6 0', ink, 2.6) : g(c(17, 25, 2.8, ink), c(31, 25, 2.8, ink), c(18, 24, 0.9, '#fff'), c(32, 24, 0.9, '#fff'));
  const mouth = mood === 'gembira' ? p('M19 36q5 6 10 0z', '#8f2f22') : mood === 'sedih' ? g(l('M19 39q5-5 10 0', ink, 2.2), p('M36 28q4 5 0 7.500-4-2.500 0-7.500z', '#4f9fd8')) : l('M20 37q4 3 8 0', ink, 2.2);
  return g(p('M8 48q2-9 16-9t16 9z', '#29375c'), l('M41 18l6 5M41 20l4 8', BAND[who], 4), p('M24 3Q42 3 42 24 41 42 24 43 7 42 6 24 6 3 24 3z', '#7d5a3c'), ...[[14, 9], [24, 7], [34, 9]].map(([x, y]) => <path key={x} d={`M${x - 5} ${y - 2}h10q0 7-5 8-5-1-5-8z`} fill="#a27a52" stroke="#5f422a" strokeWidth="1.2" />), p('M24 18q14 0 13 11-3 13-13 13t-13-13q-1-11 13-11z', '#ecd0a6'), r(5.5, 14, 37, 6.500, BAND[who], 2), c(24, 17.200, 2.6, '#fff'), eyes, o(24, 31.500, 3, 2.2, ink), mouth);
}
export const Ninja = ({ className, ...face }: { who?: NinjaId; mood?: Mood; className?: string }) => <svg viewBox="0 0 48 48" className={className} aria-hidden="true"><NinjaFace {...face} /></svg>;

type Pt = readonly [number, number];
/** Joints on a 100 x 100 card; the ground is at y = 94. */
type Joints = { head: Pt; neck: Pt; hip: Pt; el: Pt; hl: Pt; er: Pt; hr: Pt; kl: Pt; fl: Pt; kr: Pt; fr: Pt };
const stand = { head: [50, 16], neck: [50, 31], hip: [50, 56], el: [38, 43], hl: [33, 57], er: [62, 43], hr: [67, 57], kl: [44, 74], fl: [39, 91], kr: [56, 74], fr: [61, 91] } as const satisfies Joints;
export const poses: Record<PoseId, Joints> = {
  tegak: stand,
  rapat: { ...stand, kl: [47, 74], fl: [46, 91], kr: [53, 74], fr: [54, 91] },
  lebar: { ...stand, hip: [50, 60], neck: [50, 36], head: [50, 21], el: [35, 46], hl: [22, 54], er: [65, 46], hr: [78, 54], kl: [34, 74], fl: [24, 91], kr: [66, 74], fr: [76, 91] },
  sebelah: { ...stand, el: [34, 33], hl: [17, 28], er: [66, 33], hr: [83, 28], kl: [49, 74], fl: [47, 91], kr: [69, 62], fr: [66, 78] },
  beruang: { head: [20, 50], neck: [31, 45], hip: [68, 36], el: [27, 67], hl: [20, 91], er: [38, 67], hr: [41, 91], kl: [67, 63], fl: [65, 91], kr: [80, 60], fr: [86, 91] },
  tiga: { head: [20, 52], neck: [31, 47], hip: [66, 40], el: [27, 68], hl: [20, 91], er: [38, 68], hr: [41, 91], kl: [67, 65], fl: [68, 91], kr: [80, 33], fr: [94, 21] },
  v: { head: [25, 42], neck: [32, 56], hip: [48, 88], el: [42, 68], hl: [58, 72], er: [46, 57], hr: [64, 50], kl: [68, 78], fl: [88, 70], kr: [66, 66], fr: [82, 45] },
  sisi: { head: [21, 41], neck: [28, 54], hip: [54, 70], el: [23, 73], hl: [18, 91], er: [36, 38], hr: [40, 20], kl: [66, 81], fl: [76, 91], kr: [74, 78], fr: [93, 90] },
  lari: { head: [60, 17], neck: [56, 32], hip: [48, 56], el: [44, 45], hl: [34, 36], er: [68, 45], hr: [79, 36], kl: [63, 67], fl: [61, 86], kr: [35, 70], fr: [18, 74] },
  sentuh: { head: [73, 72], neck: [66, 59], hip: [48, 44], el: [66, 74], hl: [61, 88], er: [70, 74], hr: [67, 88], kl: [45, 68], fl: [43, 91], kr: [51, 68], fr: [52, 91] },
  condong: { head: [64, 20], neck: [58, 34], hip: [47, 58], el: [54, 14], hl: [74, 7], er: [66, 48], hr: [58, 60], kl: [42, 75], fl: [35, 91], kr: [54, 75], fr: [60, 91] },
  tumit: { ...stand, el: [36, 38], hl: [22, 34], er: [63, 45], hr: [70, 60], kl: [48, 74], fl: [46, 91], kr: [59, 78], fr: [72, 66] },
  tepuk: { ...stand, el: [34, 45], hl: [47, 38], er: [66, 45], hr: [53, 38] },
  loncat: { head: [50, 14], neck: [50, 28], hip: [50, 50], el: [35, 23], hl: [26, 9], er: [65, 23], hr: [74, 9], kl: [37, 63], fl: [39, 80], kr: [63, 63], fr: [61, 80] },
  pusing: { ...stand, el: [36, 40], hl: [50, 46], er: [66, 34], hr: [80, 28], kl: [52, 74], fl: [57, 91], kr: [48, 74], fr: [43, 91] },
  langkah: { ...stand, el: [40, 45], hl: [32, 53], er: [60, 44], hr: [70, 48], kl: [38, 73], fl: [27, 90], kr: [61, 73], fr: [71, 89] },
  cangkung: { head: [55, 33], neck: [52, 47], hip: [43, 73], el: [63, 55], hl: [77, 52], er: [62, 58], hr: [77, 60], kl: [64, 70], fl: [53, 91], kr: [68, 73], fr: [63, 91] },
};
const line = (a: Pt, b: Pt, e: Pt, w: number, stroke: string) => <path d={`M${a.join(' ')}L${b.join(' ')}L${e.join(' ')}`} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
/** A whole ninja in one pose. */
export function Pose({ id, who = 'tengi', ground = false, className }: { id: PoseId; who?: NinjaId; ground?: boolean; className?: string }) {
  const j = poses[id], far = '#46568a', near = '#29375c', skin = '#ecd0a6';
  return <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    {ground && <path d="M2 96h96" stroke="#6f9a3f" strokeWidth="4" strokeLinecap="round" />}
    {line(j.neck, j.er, j.hr, 7, far)}{line(j.hip, j.kr, j.fr, 8.5, far)}{c(j.hr[0], j.hr[1], 4.4, skin)}{o(j.fr[0], j.fr[1], 5.5, 3.6, '#5f422a')}
    <path d={`M${j.neck.join(' ')}L${j.hip.join(' ')}`} stroke={near} strokeWidth="15" strokeLinecap="round" />
    <path d={`M${j.hip[0] - 7} ${j.hip[1] - 5}l14 0`} stroke={BAND[who]} strokeWidth="4.5" strokeLinecap="round" />
    {line(j.hip, j.kl, j.fl, 8.5, near)}{line(j.neck, j.el, j.hl, 7, near)}{c(j.hl[0], j.hl[1], 4.6, skin)}{o(j.fl[0], j.fl[1], 5.5, 3.6, '#5f422a')}
    <g transform={`translate(${j.head[0] - 13} ${j.head[1] - 13}) scale(.54)`}><path d="M41 18l12 3M41 20l10 8" stroke={BAND[who]} strokeWidth="5" strokeLinecap="round" />{p('M24 3Q42 3 42 24 41 42 24 43 7 42 6 24 6 3 24 3z', '#7d5a3c')}{p('M24 18q14 0 13 11-3 13-13 13t-13-13q-1-11 13-11z', skin)}{r(5.5, 13, 37, 8, BAND[who], 2)}{c(17, 27, 3.2, ink)}{c(31, 27, 3.2, ink)}{o(24, 33, 3.4, 2.5, ink)}</g>
    {id === 'pusing' && <path d="M14 66q-6 16 18 20M86 62q8 14-14 22" fill="none" stroke={BAND[who]} strokeWidth="3" strokeLinecap="round" strokeDasharray="6 5" />}
  </svg>;
}
/** Tengi, who runs the camp. */
export const Tengi = () => <Ninja />;
