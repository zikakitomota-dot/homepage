// Pekan Gebu's drawings: wool, felt and stitches. Fixed colours, so the site themes never recolour the town.
import type { FeelingId, PersonId, PlaceId, SignId } from '@/lib/learning/pekan-gebu';

export const INK = '#35204f', PURPLE = '#6b2fb3', CORAL = '#ee6c7d', MINT = '#7fd1b9', CREAM = '#fff8ef', LILAC = '#cdb8f2', BLUE = '#4a8fd6', PEACH = '#f7a968';
const ln = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const thin = { ...ln, strokeWidth: 3 } as const;
/** A running stitch, the town's trademark. */
const stitch = { fill: 'none', stroke: '#ffffff', strokeWidth: 3, strokeDasharray: '8 7', strokeLinecap: 'round' } as const;

/** A woolly edge: small arcs all the way round an ellipse. */
export function wool(cx: number, cy: number, rx: number, ry: number, n: number): string {
  const at = (i: number) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
  const f = (v: number) => v.toFixed(1);
  let d = '';
  for (let i = 0; i <= n; i++) {
    const [x, y] = at(i);
    if (!i) { d = `M${f(x)} ${f(y)}`; continue; }
    const [px, py] = at(i - 1), r = Math.hypot(x - px, y - py) * 0.58;
    d += `A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y)}`;
  }
  return d + 'Z';
}
const Pom = ({ x, y, r, c }: { x: number; y: number; r: number; c: string }) => <path d={wool(x, y, r, r, 11)} fill={c} {...thin} />;

// ---- The people of the town, in a 140 x 160 box, feet on y = 156.
export type Who = 'moli' | 'kiki' | 'tam' | 'wawa' | 'ibu' | 'ayah' | 'kakak' | 'adik' | 'nenek' | PersonId;
export type Mood = 'senang' | 'terkejut' | 'pening' | 'tenang';
const coat: Record<Who, string> = { moli: '#a57be0', kiki: PEACH, tam: MINT, wawa: '#8fbdf0', ibu: '#c79df0', ayah: '#8b6fd1', kakak: '#f0a3c8', adik: '#d9c3fa', nenek: '#d8d3e4', pengawal: '#9fd68a', pembersih: '#f5a3bd', kebun: '#f3d06b', masak: '#f1c7a4' };

/** `fluff` 0 to 4: the more good things done today, the fluffier. */
export function Fluff({ who = 'moli', mood = 'senang', fluff = 2, wave = false, coat: own }: { who?: Who; mood?: Mood; fluff?: number; wave?: boolean; coat?: string }) {
  const g = fluff * 2.2, c = own ?? coat[who];
  return <>
    {who === 'kiki' && <><Pom x={38} y={38} r={14} c={c} /><Pom x={102} y={38} r={14} c={c} /></>}
    {who === 'moli' && <><path d="M54 40Q44 22 36 18M86 40Q96 22 104 18" fill="none" {...ln} /><Pom x={34} y={16} r={9} c={CORAL} /><Pom x={106} y={16} r={9} c={CORAL} /></>}
    {who === 'tam' && <path d="M58 40Q52 16 66 24Q70 6 78 24Q92 16 84 40Z" fill={c} {...ln} />}
    <path d={wave ? 'M108 92Q128 78 128 54' : 'M112 98Q128 106 124 120'} fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
    <path d={wave ? 'M108 92Q128 78 128 54' : 'M112 98Q128 106 124 120'} fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" />
    <path d="M28 98Q12 106 16 120" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" /><path d="M28 98Q12 106 16 120" fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="52" cy="148" rx="15" ry="8" fill={INK} /><ellipse cx="88" cy="148" rx="15" ry="8" fill={INK} />
    <path d={wool(70, 92, 42 + g, 46 + g, 18)} fill={c} {...ln} />
    <circle cx="54" cy="82" r="11" fill="#fff" {...thin} /><circle cx="86" cy="82" r="11" fill="#fff" {...thin} />
    {mood === 'pening' ? <path d="M49 77l10 10M59 77l-10 10M81 77l10 10M91 77l-10 10" {...thin} />
      : mood === 'tenang' ? <><circle cx="54" cy="82" r="12" fill={c} /><circle cx="86" cy="82" r="12" fill={c} /><path d="M45 82q9 8 18 0M77 82q9 8 18 0" fill="none" {...ln} /></>
        : <><circle cx="56" cy="83" r={mood === 'terkejut' ? 3.5 : 5.5} fill={INK} /><circle cx="84" cy="83" r={mood === 'terkejut' ? 3.5 : 5.5} fill={INK} /></>}
    {mood === 'terkejut' ? <ellipse cx="70" cy="106" rx="7" ry="9" fill={INK} /> : mood === 'pening' ? <path d="M56 108q5-7 10 0t10 0 8-2" fill="none" {...ln} /> : <path d="M54 101Q70 120 86 101Z" fill={INK} {...thin} />}
    <circle cx="40" cy="98" r="5" fill={CORAL} opacity=".7" /><circle cx="100" cy="98" r="5" fill={CORAL} opacity=".7" />
    {who === 'moli' && <><path d="M32 120Q70 140 108 120L110 132Q70 152 30 132Z" fill={CORAL} {...thin} /><path d="M92 132l4 22 14-3-5-24z" fill={CORAL} {...thin} /></>}
    {who === 'wawa' && <><circle cx="54" cy="82" r="16" fill="none" {...ln} /><circle cx="86" cy="82" r="16" fill="none" {...ln} /><path d="M68 80h4" {...ln} /><path d="M46 42L70 32l24 10-24 10z" fill={PURPLE} {...thin} /></>}
    {who === 'ibu' && <g transform="translate(98 50)">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy="-9" rx="6" ry="8" transform={`rotate(${a})`} fill="#fff" {...thin} />)}<circle r="6" fill="#ffd84d" {...thin} /></g>}
    {who === 'ayah' && <path d="M70 96Q60 88 50 97 60 102 70 98 80 102 90 97 80 88 70 96Z" fill="#fff" {...thin} />}
    {who === 'kakak' && <path d="M70 44L46 32V56ZM70 44L94 32V56Z" fill={PURPLE} {...thin} />}
    {who === 'adik' && <path d="M70 48Q60 30 74 26T84 34" fill="none" {...ln} />}
    {who === 'nenek' && <><Pom x={70} y={36} r={17} c="#fff" /><circle cx="54" cy="82" r="16" fill="none" {...thin} /><circle cx="86" cy="82" r="16" fill="none" {...thin} /><path d="M68 80h4" {...thin} /></>}
    {who === 'pengawal' && <><path d="M36 56Q36 28 70 28T104 56Z" fill={BLUE} {...ln} /><path d="M30 56H110" stroke={INK} strokeWidth="9" strokeLinecap="round" /><circle cx="70" cy="42" r="6" fill={CREAM} {...thin} /></>}
    {who === 'pembersih' && <><path d="M16 50V148" stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d="M16 50V148" stroke={PEACH} strokeWidth="4" /><path d="M4 128H28L32 154H0Z" fill={MINT} {...thin} /></>}
    {who === 'kebun' && <><ellipse cx="70" cy="50" rx="50" ry="10" fill="#d8a052" {...ln} /><path d="M44 48Q46 22 70 22T96 48Z" fill="#d8a052" {...ln} /><path d="M45 42Q70 50 95 42" fill="none" stroke={CORAL} strokeWidth="5" /></>}
    {who === 'masak' && <><path d="M44 54V38Q30 34 36 22T58 16Q70 4 84 16T106 24Q110 36 96 40V54Z" fill="#fff" {...ln} /></>}
  </>;
}
export const FluffSvg = (p: Parameters<typeof Fluff>[0] & { className?: string }) => <svg viewBox="-6 -4 152 166" className={p.className} aria-hidden="true"><Fluff {...p} /></svg>;
/** Someone standing in a scene: x is the middle, y the floor, s the size. */
const At = ({ x, y, s = 1, turn = 0, ...p }: { x: number; y: number; s?: number; turn?: number } & Parameters<typeof Fluff>[0]) => <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s}) translate(-70 -156)`}><Fluff {...p} /></g>;

// ---- The town: five woolly buildings in a 200 x 190 box, standing on y = 186.
export function PlaceArt({ id }: { id: PlaceId }) {
  switch (id) {
    case 'cermin': return <>
      <path d="M60 186L74 150H126L140 186Z" fill={PURPLE} {...ln} />
      <path d={wool(100, 84, 62, 74, 24)} fill={PEACH} {...ln} />
      <ellipse cx="100" cy="84" rx="44" ry="56" fill="#dff3fb" {...ln} /><path d="M78 100L112 46M92 112L124 62" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
    </>;
    case 'rumah': return <>
      <path d="M52 150V70Q52 14 96 14T140 70V84Q150 56 172 66T170 112L140 150Z" fill={CORAL} {...ln} />
      <path d="M62 140V72Q62 26 96 26T130 72V96" {...stitch} />
      <rect x="42" y="146" width="108" height="40" rx="10" fill={CREAM} {...ln} /><path d="M62 150V182M130 150V182" {...thin} />
      <path d="M80 186V120Q80 102 96 102T112 120V186Z" fill={PURPLE} {...ln} /><circle cx="105" cy="148" r="3" fill="#fff" />
      <circle cx="96" cy="66" r="15" fill="#fff3c4" {...ln} /><path d="M96 51V81M81 66H111" {...thin} />
    </>;
    case 'sekolah': return <>
      <Pom x={100} y={22} r={20} c="#fff" />
      <path d="M22 142Q18 36 100 36T178 142Z" fill={PURPLE} {...ln} />
      <path d="M30 108L52 88 74 108 100 84 126 108 148 88 170 108" fill="none" stroke={CORAL} strokeWidth="9" strokeLinejoin="round" /><path d="M34 126H166" {...stitch} />
      <circle cx="68" cy="68" r="13" fill="#fff3c4" {...ln} /><circle cx="132" cy="68" r="13" fill="#fff3c4" {...ln} />
      <rect x="10" y="138" width="180" height="48" rx="14" fill={LILAC} {...ln} /><path d="M34 142V182M56 142V182M144 142V182M166 142V182" {...thin} />
      <path d="M76 186V150Q76 126 100 126T124 150V186Z" fill={CORAL} {...ln} /><path d="M100 130V186" {...thin} /><circle cx="93" cy="162" r="3" fill="#fff" /><circle cx="107" cy="162" r="3" fill="#fff" />
    </>;
    case 'taman': return <>
      <path d="M58 186V112M142 186V120M100 186V84" stroke={INK} strokeWidth="13" strokeLinecap="round" /><path d="M58 184V112M142 184V120M100 184V84" stroke="#b97a4e" strokeWidth="6" />
      <path d={wool(100, 52, 42, 40, 15)} fill="#5fbf9f" {...ln} /><path d={wool(50, 98, 34, 32, 13)} fill={CORAL} {...ln} /><path d={wool(150, 104, 36, 33, 13)} fill={PEACH} {...ln} />
      <path d="M78 186Q80 164 100 164T122 186Z" fill={LILAC} {...ln} /><circle cx="118" cy="164" r="9" fill={LILAC} {...thin} /><circle cx="121" cy="162" r="2" fill={INK} /><path d="M112 156l-3-12M118 155l2-12" {...ln} />
    </>;
    case 'dataran': { const c = [CORAL, MINT, PEACH, LILAC, BLUE, CREAM]; return <>
      <path d="M20 186V44M180 186V44" {...ln} strokeWidth="9" />
      <path d="M20 46Q100 76 180 46V150Q100 176 20 150Z" fill={CREAM} {...ln} />
      {[0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4].map((k) => { const sag = [8, 15, 17, 15, 8][k]; return <g key={`${r}${k}`}><rect x={24 + k * 31} y={42 + sag + r * 33} width="29" height="31" rx="4" fill={c[(r * 2 + k) % 6]} {...thin} /><path d={`M${29 + k * 31} ${47 + sag + r * 33}h19v21h-19z`} {...stitch} strokeWidth="2" strokeDasharray="4 4" /></g>; }))}
      <Pom x={20} y={38} r={11} c={CORAL} /><Pom x={180} y={38} r={11} c={MINT} />
    </>; }
  }
}
export function ButtonArt({ on }: { on: boolean }) {
  return <svg viewBox="0 0 40 40" className="pg-button" aria-hidden="true"><circle cx="20" cy="20" r="16" fill={on ? CORAL : '#fff'} stroke={INK} strokeWidth="3" strokeDasharray={on ? undefined : '5 5'} />{on && <><circle cx="20" cy="20" r="11" fill="none" stroke="#fff" strokeWidth="2" /><g fill={INK}><circle cx="16" cy="16" r="2.4" /><circle cx="24" cy="16" r="2.4" /><circle cx="16" cy="24" r="2.4" /><circle cx="24" cy="24" r="2.4" /></g></>}</svg>;
}
export function StarArt({ on }: { on: boolean }) {
  return <svg viewBox="0 0 60 60" width="60" height="60" aria-hidden="true"><path d="M30 5l8 16 17 2-13 12 4 18-16-9-16 9 4-18L5 23l17-2z" fill={on ? '#ffc94d' : '#fff'} {...thin} /></svg>;
}

// ---- What happens at each situation. `now` is 'mula' before a choice, then the choice's id. 600 x 320, floor at y = 280.
const Bin = ({ x }: { x: number }) => <g transform={`translate(${x} 190)`}><path d="M0 14H70L62 94H8Z" fill={MINT} {...ln} /><path d="M20 28L24 82M50 28L46 82" {...thin} /><rect x="-6" y="0" width="82" height="16" rx="8" fill={MINT} {...ln} /></g>;
const Peel = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0Q-6-24 2-30Q12-24 8-6Q26-14 34 2Q20 2 12 6Q14 16 4 18Q0 10-4 6Q-20 14-28 2Q-14-8 0 0Z" fill="#ffd84d" {...thin} />;
const Bang = ({ x, y, r = 34, c = '#ffd84d' }: { x: number; y: number; r?: number; c?: string }) => <path d={Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, q = i % 2 ? r * 0.55 : r; return `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }).join('') + 'Z'} fill={c} {...thin} />;
const Heart = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 10C-4-6-26-4-22 12-19 24 0 34 0 34S19 24 22 12C26-4 4-6 0 10Z" fill={CORAL} {...thin} />;
const Drop = ({ x, y }: { x: number; y: number }) => <path transform={`translate(${x} ${y})`} d="M0-14Q12 2 0 8T0-14Z" fill="#6fb9ee" {...thin} />;
const Mark = ({ x, y, t }: { x: number; y: number; t: string }) => <text x={x} y={y} textAnchor="middle" fontFamily="var(--z-font-display), sans-serif" fontWeight="800" fontSize="54" fill={INK}>{t}</text>;
const Book = ({ x, y, turn = 0, s = 1 }: { x: number; y: number; turn?: number; s?: number }) => <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}><path d="M-38-24Q-18-34 0-22Q18-34 38-24V18Q18 8 0 20Q-18 8-38 18Z" fill="#fff" {...ln} /><path d="M0-22V20" {...thin} /><path d="M-28-12q10-4 18 0M-28-2q10-4 18 0M10-12q8-4 18 0M10-2q8-4 18 0" fill="none" stroke={LILAC} strokeWidth="3" /></g>;
const Chair = ({ x, broken }: { x: number; broken?: boolean }) => <g transform={`translate(${x} 280) rotate(${broken ? 9 : 0})`}><path d="M-34 0V-120M34 0V-54" {...ln} strokeWidth="11" />{broken && <path d="M-34 0V-22" stroke={LILAC} strokeWidth="13" />}<rect x="-42" y="-64" width="84" height="15" rx="6" fill={PEACH} {...ln} /><rect x="-44" y="-126" width="20" height="50" rx="7" fill={PEACH} {...ln} />{broken && <path d="M-58-3l30-8" {...ln} strokeWidth="11" />}</g>;
const Table = ({ x }: { x: number }) => <g transform={`translate(${x} 280)`}><path d="M-96 0V-84M96 0V-84" {...ln} strokeWidth="11" /><rect x="-120" y="-100" width="240" height="20" rx="8" fill={PEACH} {...ln} /></g>;
const Counter = () => <><rect x="410" y="170" width="190" height="112" fill={CORAL} {...ln} /><rect x="396" y="154" width="210" height="20" rx="8" fill={CREAM} {...ln} /><path d="M426 196H590M426 260H590" {...stitch} /></>;
const Bowl = ({ x, y, turn = 0 }: { x: number; y: number; turn?: number }) => <g transform={`translate(${x} ${y}) rotate(${turn})`}><path d="M-32-14H32Q30 16 0 16T-32-14Z" fill="#fff" {...ln} /><ellipse cx="0" cy="-14" rx="32" ry="7" fill={PEACH} {...thin} />{!turn && <path d="M-10-28q-6-8 0-16M8-28q-6-8 0-16" fill="none" {...thin} />}</g>;
const Door = ({ x }: { x: number }) => <g transform={`translate(${x} 280)`}><path d="M0 0V-160Q0-176 16-176H84Q100-176 100-160V0Z" fill={CORAL} {...ln} /><circle cx="50" cy="-124" r="22" fill="#fff3c4" {...ln} /><circle cx="84" cy="-76" r="5" fill="#fff" {...thin} /></g>;

export function SituationArt({ id, now }: { id: string; now: string }) {
  const art = (() => {
    switch (id) {
      case 'paip': return <>
        <g transform="translate(400 0)"><path d="M40 60V96" {...ln} strokeWidth="16" /><path d="M40 84H-18V112" fill="none" stroke={INK} strokeWidth="22" strokeLinejoin="round" /><path d="M40 84H-18V110" fill="none" stroke="#c9d3df" strokeWidth="13" strokeLinejoin="round" /><path d={now === 'tutup' ? 'M0 66H28' : 'M14 52V80'} stroke={CORAL} strokeWidth="11" strokeLinecap="round" />
          <path d="M-74 178H64L50 222H-60Z" fill="#fff" {...ln} /><path d="M-18 222V280" {...ln} strokeWidth="16" />{now !== 'tutup' && <path d="M-18 114V180" stroke="#6fb9ee" strokeWidth="13" />}</g>
        {now === 'biar' ? <><path d="M326 178V282M450 178V282" stroke="#6fb9ee" strokeWidth="11" /><g transform="translate(190 34)"><At x={0} y={190} s={0.95} mood="terkejut" /><path d="M-56 132H56L44 214H-44Z" fill={PEACH} {...ln} /></g><path d="M0 226q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0V320H0Z" fill="#6fb9ee" opacity=".88" /><path d="M0 226q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" {...ln} /></>
          : now === 'percik' ? <><At x={190} y={284} s={1.15} fluff={0} mood="pening" /><Drop x={90} y={90} /><Drop x={270} y={70} /><Drop x={300} y={140} /><Drop x={120} y={190} /><Drop x={210} y={50} /><Drop x={520} y={120} /><ellipse cx="250" cy="292" rx="150" ry="13" fill="#6fb9ee" {...thin} /></>
            : <At x={190} y={284} s={1.2} mood={now === 'tutup' ? 'senang' : 'terkejut'} wave={now === 'tutup'} />}
      </>;
      case 'kerusi': return now === 'beritahu' ? <><Chair x={410} broken /><At x={170} y={284} s={1.1} /><At x={520} y={284} s={1.25} who="wawa" wave /></>
        : now === 'duduk' ? <><Bang x={300} y={250} r={76} /><At x={300} y={292} s={1.15} mood="pening" turn={-10} /><path d="M140 276l60-10M420 270l52 8M452 236l24 36" {...ln} strokeWidth="11" /></>
          : now === 'sorok' ? <><At x={300} y={284} s={1.2} who="kiki" mood="terkejut" /><Mark x={400} y={130} t="?" /><Mark x={206} y={120} t="?" /><path d="M470 280V150Q520 130 580 150V280Z" fill={LILAC} {...ln} /><path d="M470 176Q500 200 500 280M580 176Q548 200 548 280" fill="none" {...thin} /></>
            : <><Chair x={400} broken /><At x={200} y={284} s={1.2} mood="terkejut" /></>;
      case 'pisang': return <>
        <Bin x={490} />
        {now === 'buang' ? <><At x={360} y={284} s={1.2} wave /><Heart x={250} y={90} s={0.9} /><path d="M120 120l8 18 18 8-18 8-8 18-8-18-18-8 18-8zM200 200l6 12 12 6-12 6-6 12-6-12-12-6 12-6z" fill="#fff" {...thin} /></>
          : now === 'langkah' ? <><Peel x={330} y={270} /><path d="M330 220Q300 160 240 130" {...stitch} stroke={INK} /><At x={330} y={210} s={1.1} who="tam" mood="terkejut" turn={-62} /></>
            : now === 'tepi' ? <><Peel x={90} y={266} s={1.2} /><At x={400} y={284} s={1.15} mood="terkejut" />{[140, 172, 204, 236, 268, 300].map((x, i) => <g key={x} transform={`translate(${x} ${270 + (i % 2) * 14})`} fill={INK}><circle r="6" /><circle cx="10" r="5" /><circle cx="-9" r="5" /><path d="M-6 0l-5 9M2 0v10M8 0l5 9" stroke={INK} strokeWidth="2" /></g>)}</>
              : <><Peel x={320} y={266} s={1.2} /><At x={150} y={284} s={1.2} mood="terkejut" /></>}
      </>;
      case 'cat': return <>
        {now === 'tinggal' && <At x={390} y={250} s={1.25} who="kiki" mood="terkejut" />}
        {now === 'lap' && <At x={400} y={246} s={1.2} who="kiki" />}
        <Table x={390} />
        {now === 'lap' ? <path d="M330 150l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" fill="#fff" {...thin} /> : now !== 'tutup' && <path d="M320 184Q300 168 330 164Q350 148 380 162Q420 150 440 166Q470 172 450 186L446 206Q440 216 436 204V188H352V218Q346 228 340 216V188Z" fill={BLUE} {...thin} />}
        {now === 'tinggal' && <path d="M350 138q-14 14 4 26 16 2 14-16-4-14-18-10zM420 132q16 8 8 26-16 6-18-10-2-14 10-16z" fill={BLUE} {...thin} />}
        {now === 'tutup' && <><path d="M352 184L346 132M382 184V130M412 184L420 134" stroke={BLUE} strokeWidth="11" /><Book x={384} y={118} turn={-6} s={1.3} /></>}
        <At x={150} y={284} s={1.2} mood={now === 'mula' ? 'terkejut' : now === 'lap' ? 'senang' : 'pening'} wave={now === 'lap' || now === 'tutup'} />
      </>;
      case 'tanya': return <>
        <At x={440} y={284} s={1.4} who="wawa" mood={now === 'jerit' ? 'pening' : now === 'tarik' ? 'terkejut' : 'senang'} />
        {now === 'tarik' ? <Book x={300} y={262} turn={24} s={1.1} /> : <Book x={430} y={240} s={1.1} />}
        <At x={170} y={284} s={1.1} mood={now === 'jerit' ? 'terkejut' : now === 'tarik' ? 'pening' : 'senang'} wave={now === 'angkat'} />
        {now === 'jerit' && <path d="M250 150l28-20-6 26 32-14-8 30 34-4-22 26 30 12-34 12" fill="none" stroke={CORAL} strokeWidth="9" strokeLinejoin="round" />}
        {(now === 'mula' || now === 'angkat') && <><circle cx="238" cy="108" r="30" fill="#fff" {...thin} /><text x="238" y="122" textAnchor="middle" fontFamily="var(--z-font-display), sans-serif" fontWeight="800" fontSize="40" fill={PURPLE}>?</text></>}
      </>;
      case 'kantin': return <>
        <At x={500} y={206} s={1.2} who="masak" mood={now === 'rampas' ? 'terkejut' : 'senang'} /><Counter />
        {now === 'rampas' ? <><Bowl x={320} y={110} turn={140} /><path d="M300 130q-30 30-10 44t20-30zM350 140q30 20 20 44t-34-14zM400 150q20-10 40 6-10 16-30 10z" fill={PEACH} {...thin} /><At x={190} y={284} s={1.2} mood="pening" /></>
          : <><Bowl x={now === 'mula' ? 440 : 306} y={now === 'mula' ? 138 : 210} /><At x={200} y={284} s={1.2} wave={now === 'terima'} />{now !== 'mula' && <><Heart x={330} y={70} /><Heart x={390} y={40} s={0.6} /></>}</>}
      </>;
      case 'beratur': return <>
        <Counter />
        {now === 'potong' ? <><At x={352} y={284} s={0.9} who="tam" mood="terkejut" turn={8} /><At x={76} y={284} s={0.9} who="kiki" mood="terkejut" turn={-9} /><At x={218} y={284} s={1} /><Mark x={136} y={110} t="!" /><Mark x={300} y={110} t="!" /></>
          : now === 'tolak' ? <><At x={330} y={290} s={0.9} who="tam" mood="pening" turn={52} /><At x={224} y={288} s={0.9} who="kiki" mood="pening" turn={38} /><At x={90} y={284} s={1} mood="terkejut" /></>
            : now === 'belakang' ? <><At x={350} y={284} s={0.9} who="tam" /><At x={226} y={284} s={0.9} who="kiki" /><At x={94} y={284} s={1} wave /></>
              : <><At x={350} y={284} s={0.9} who="tam" /><At x={236} y={284} s={0.9} who="kiki" /><At x={72} y={284} s={1} /></>}
      </>;
      case 'loceng': return now === 'main' ? <><path d="M0 210Q150 170 300 206T600 196V320H0Z" fill="#9adbb0" {...ln} /><At x={300} y={284} s={1.1} mood="terkejut" /><circle cx="420" cy="266" r="22" fill={CORAL} {...ln} /><path d="M400 262q20 10 40 0" fill="none" stroke="#fff" strokeWidth="4" /><path d="M90 110q14-14 28 0q14-14 28 0" fill="none" {...thin} /></> : <>
        <Door x={478} /><g transform="translate(300 40)"><path d="M-30 44Q-30-6 0-6T30 44H38V54H-38V44Z" fill="#ffd84d" {...ln} /><circle cy="62" r="8" fill={INK} />{now === 'mula' && <path d="M-58 12q-10 18 0 36M58 12q10 18 0 36" fill="none" {...ln} />}</g>
        {now === 'jalan' ? <At x={416} y={284} s={1.15} wave /> : now === 'lari' ? <><Bang x={300} y={210} r={74} /><At x={212} y={288} s={1.1} mood="pening" turn={-18} /><At x={392} y={288} s={1.1} who="tam" mood="pening" turn={18} /></> : <At x={150} y={284} s={1.2} mood="terkejut" />}
      </>;
      default: return null;
    }
  })();
  return <svg viewBox="0 0 600 320" className="pg-pic" aria-hidden="true"><rect width="600" height="282" fill="#e9defc" /><path d="M0 34H600" stroke="#fff" strokeWidth="4" strokeDasharray="12 10" /><rect y="280" width="600" height="40" fill="#d9a877" /><path d="M0 281H600" {...ln} />{art}</svg>;
}

// ---- Small pictures on the choices, in a 60 x 60 box.
const i = { fill: 'none', stroke: INK, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const face = <><circle cx="30" cy="30" r="22" {...i} fill="#ffd84d" /><circle cx="22" cy="26" r="3" fill={INK} /><circle cx="38" cy="26" r="3" fill={INK} /></>;
export function ChoiceIcon({ id }: { id: string }) {
  const art = (() => {
    switch (id) {
      case 'paip-tutup': return <><path d="M52 14H26V34M38 14V6" {...i} strokeWidth="8" /><path d="M14 46l24 0" {...i} stroke={CORAL} /></>;
      case 'paip-biar': case 'cat-tinggal': return <><path d="M8 34h30M28 22l12 12-12 12" {...i} /><path d="M50 12v36" {...i} strokeDasharray="4 8" /></>;
      case 'paip-percik': return <><path d="M30 8q12 16 0 20-12-4 0-20zM14 28q10 14 0 18-10-4 0-18zM46 28q10 14 0 18-10-4 0-18z" {...i} fill="#6fb9ee" /></>;
      case 'kerusi-beritahu': return <><path d="M8 10h44v28H28L16 50V38H8z" {...i} fill="#fff" /><path d="M30 17v9M30 32v0" {...i} strokeWidth="5" /></>;
      case 'kerusi-duduk': return <><path d="M16 6v46M16 32h28v20" {...i} strokeWidth="6" /><path d="M34 6v14M27 15l7 7 7-7" {...i} stroke={CORAL} /></>;
      case 'kerusi-sorok': return <><path d="M8 10h44v42H8z" {...i} fill={LILAC} /><path d="M20 10q4 22-8 40M40 10q-4 22 8 40" {...i} /></>;
      case 'pisang-buang': return <><path d="M14 24h32l-4 28H18z" {...i} fill={MINT} /><path d="M10 24h40M30 4v12M24 11l6 6 6-6" {...i} /></>;
      case 'pisang-langkah': return <><path d="M8 48q6-34 24-34t20 34" {...i} strokeDasharray="6 7" /><path d="M44 42l8 8 5-10" {...i} /><path d="M22 50h14" {...i} stroke="#d49a00" strokeWidth="6" /></>;
      case 'pisang-tepi': return <><path d="M52 30H14M26 18L14 30l12 12M6 12v36" {...i} /></>;
      case 'cat-lap': return <><path d="M10 20q20-12 40 0l-6 18q-14 8-28 0z" {...i} fill={MINT} /><path d="M10 52h40" {...i} /></>;
      case 'cat-tutup': return <><path d="M8 14q12-6 22 2 10-8 22-2v32q-12-6-22 2-10-8-22-2zM30 16v32" {...i} fill="#fff" /></>;
      case 'tanya-angkat': return <><path d="M20 54V30q-8-10-4-12 4 0 8 8V10q4-5 7 0V8q4-4 7 0v4q4-3 6 1v23q0 8-6 18z" {...i} fill="#fff" /></>;
      case 'tanya-jerit': return <><path d="M8 24h12L40 10v40L20 36H8z" {...i} fill={CORAL} /><path d="M48 20q6 10 0 20" {...i} /></>;
      case 'tanya-tarik': return <><path d="M24 12h28v36H24z" {...i} fill="#fff" /><path d="M36 30H8M17 21l-9 9 9 9" {...i} stroke={CORAL} /></>;
      case 'kantin-terima': return <><path d="M6 8h48v32H30L18 52V40H6z" {...i} fill="#fff" /><path d="M30 20c-3-8-14-5-11 3 2 5 11 10 11 10s9-5 11-10c3-8-8-11-11-3z" fill={CORAL} /></>;
      case 'kantin-senyum': return <>{face}<path d="M19 35q11 12 22 0" {...i} /></>;
      case 'kantin-rampas': return <><path d="M10 26h28q0 18-14 18T10 26z" {...i} fill="#fff" /><path d="M40 14l14-6M42 24h13M40 34l12 6" {...i} stroke={CORAL} /></>;
      case 'beratur-belakang': return <><circle cx="50" cy="26" r="6" {...i} fill={PEACH} /><circle cx="32" cy="26" r="6" {...i} fill={MINT} /><circle cx="12" cy="26" r="6" {...i} fill="#a57be0" /><path d="M6 46h48" {...i} strokeDasharray="6 7" /></>;
      case 'beratur-potong': return <><circle cx="48" cy="40" r="7" {...i} fill={PEACH} /><circle cx="12" cy="40" r="7" {...i} fill={MINT} /><path d="M30 6v32M21 29l9 10 9-10" {...i} stroke={CORAL} /></>;
      case 'beratur-tolak': return <><path d="M6 18v24M16 30h22M29 21l9 9-9 9" {...i} stroke={CORAL} /><path d="M46 50l8-34" {...i} strokeWidth="7" /></>;
      case 'loceng-jalan': return <><path d="M12 14q12-6 12 6t-6 14-8-6zM36 28q12-6 12 6t-6 14-8-6z" {...i} fill="#a57be0" /></>;
      case 'loceng-lari': return <><path d="M34 12L18 32h14l-6 18 20-24H32z" {...i} fill="#ffd84d" /><path d="M4 18h12M2 30h8M4 42h10" {...i} /></>;
      case 'loceng-main': return <><circle cx="30" cy="30" r="21" {...i} fill={CORAL} /><path d="M10 26q20 12 40 0" {...i} stroke="#fff" /></>;
      case 'senyum': return <>{face}<path d="M19 35q11 12 22 0" {...i} /></>;
      case 'lambai': return <><path d="M20 54V32q-9-9-5-12 4 0 8 7V12q4-5 7 0V9q4-4 7 0v4q4-3 6 1v22q0 9-6 18z" {...i} fill="#fff" /><path d="M50 8q6 6 5 14M8 8q-5 6-4 13" {...i} stroke={CORAL} /></>;
      case 'sapa': return <><path d="M6 8h48v32H30L18 52V40H6z" {...i} fill="#fff" /><circle cx="30" cy="25" r="6" {...i} fill="#ffc94d" strokeWidth="3" /><path d="M30 13v2M30 35v2M18 25h2M40 25h2" {...i} /></>;
      default: return null;
    }
  })();
  return <svg viewBox="0 0 60 60" className="pg-icon" aria-hidden="true">{art}</svg>;
}
export function FeelingArt({ id }: { id: FeelingId }) {
  return <svg viewBox="0 0 60 60" className="pg-icon" aria-hidden="true">
    <path d={wool(30, 30, 23, 23, 14)} fill={{ gembira: '#ffd84d', bangga: PEACH, tenang: MINT, biasa: LILAC }[id]} {...thin} />
    {id === 'tenang' ? <path d="M16 27q5 5 10 0M34 27q5 5 10 0" {...i} strokeWidth="3" /> : id === 'bangga' ? <path d="M17 26l5-5 5 5M33 26l5-5 5 5" {...i} strokeWidth="3" /> : <><circle cx="22" cy="26" r="3.2" fill={INK} /><circle cx="38" cy="26" r="3.2" fill={INK} /></>}
    <path d={{ gembira: 'M18 35Q30 50 42 35Z', bangga: 'M20 36q10 9 20 0', tenang: 'M23 38q7 5 14 0', biasa: 'M22 39h16' }[id]} fill={id === 'gembira' ? INK : 'none'} stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

// ---- Things to tap in the classroom and the yard, in a 100 x 100 box.
export function SpotArt({ id, done }: { id: string; done: boolean }) {
  const art = (() => {
    switch (id) {
      case 'lampu': return <>{!done && <path d="M50 60m-44 0a44 36 0 0 0 88 0z" fill="#fff3a8" opacity=".9" />}<path d="M50 0V24" {...ln} /><path d="M20 58Q22 24 50 24T80 58Z" fill={CORAL} {...ln} /><circle cx="50" cy="64" r="11" fill={done ? '#8a7a9e' : '#ffe14d'} {...ln} /></>;
      case 'kipas': return <><path d="M50 0V42" {...ln} strokeWidth="7" /><g className={done ? undefined : 'pg-spin'}><path d="M50 46Q14 22 6 44T50 54ZM50 46Q86 22 94 44T50 54Z" fill={MINT} {...ln} /></g><circle cx="50" cy="48" r="10" fill="#fff" {...ln} />{!done && <path d="M12 72q8 8 18 6M88 72q-8 8-18 6" fill="none" {...thin} />}</>;
      case 'buku': return done ? <><path d="M16 84V30H36V84ZM36 84V22H58V84ZM58 84V34H80V84Z" fill={CORAL} {...ln} /><path d="M36 84V22H58V84Z" fill={MINT} {...ln} /></> : <><path d="M8 78L44 62 60 78 24 94Z" fill={CORAL} {...ln} /><path d="M40 54Q58 42 68 54Q80 42 94 52L90 78Q78 68 66 80Q56 68 42 78Z" fill="#fff" {...ln} /><path d="M68 54L66 80" {...thin} /></>;
      case 'pili': return <><path d="M88 22H40V44" fill="none" stroke={INK} strokeWidth="22" strokeLinejoin="round" /><path d="M88 22H40V42" fill="none" stroke="#c9d3df" strokeWidth="13" strokeLinejoin="round" /><path d={done ? 'M52 6H76' : 'M64-2V14'} stroke={CORAL} strokeWidth="9" strokeLinecap="round" />{!done && <path d="M40 48V74" stroke="#6fb9ee" strokeWidth="13" />}<path d="M8 72H88L78 98H18Z" fill="#fff" {...ln} /></>;
      case 'jam': return <><circle cx="50" cy="50" r="38" fill="#fff" {...ln} /><path d="M50 26V50L66 60" fill="none" {...ln} /><path d="M50 14v4M50 82v4M14 50h4M82 50h4" {...ln} /></>;
      case 'pokok': return <><path d="M50 62V30" {...ln} /><path d="M50 46Q22 48 20 22Q46 20 50 46ZM50 36Q56 8 82 14Q82 40 50 36Z" fill="#5fbf9f" {...ln} /><path d="M26 60H74L66 96H34Z" fill={PEACH} {...ln} /></>;
      case 'kotak': return <><path d="M28 34H68V90H28Z" fill={MINT} {...ln} transform="rotate(-14 48 60)" /><path d="M44 28L50 6 64 4" fill="none" {...ln} /><circle cx="50" cy="62" r="11" fill={CORAL} {...thin} /></>;
      case 'kertas': return <path d="M20 60L26 36 44 40 54 22 72 34 82 52 74 74 58 82 36 82ZM26 36L48 56 82 52M48 56L58 82M48 56L20 60" fill="#fff" {...ln} />;
      case 'botol': return <g transform="rotate(68 50 54)"><path d="M40 8H60V24Q72 32 72 44V92H28V44Q28 32 40 24Z" fill="#a9d8f5" {...ln} /><path d="M28 52H72V72H28Z" fill={CORAL} {...ln} /></g>;
      case 'plastik': return <><path d="M22 32L78 26 82 74 26 80Z" fill={PEACH} {...ln} /><path d="M22 32L10 24 14 44ZM82 74L92 82 90 62Z" fill={PEACH} {...ln} /><circle cx="52" cy="53" r="12" fill="#fff" {...thin} /></>;
      case 'bunga': return <><path d="M50 98V56" {...ln} /><path d="M50 84Q28 84 26 66Q46 66 50 84Z" fill="#5fbf9f" {...ln} /><path d={wool(50, 36, 25, 25, 7)} fill={CORAL} {...ln} /><circle cx="50" cy="36" r="9" fill="#ffd84d" {...thin} /></>;
      case 'bola': return <><circle cx="50" cy="56" r="34" fill={BLUE} {...ln} /><path d="M18 48Q50 70 82 48M50 22V90" fill="none" stroke="#fff" strokeWidth="5" /><circle cx="50" cy="56" r="34" fill="none" {...ln} /></>;
      default: return null;
    }
  })();
  return <svg viewBox="-4 -6 108 110" aria-hidden="true">{art}</svg>;
}
export function RoomArt({ id }: { id: 'jaga' | 'bersih' }) {
  return <svg viewBox="0 0 600 400" preserveAspectRatio="none" className="pg-roomart" aria-hidden="true">{id === 'jaga'
    ? <><rect width="600" height="300" fill="#e9defc" /><rect x="216" y="112" width="180" height="104" rx="8" fill="#3f7f6c" {...ln} /><path d="M0 268H600" stroke="#fff" strokeWidth="4" strokeDasharray="12 10" /><rect y="300" width="600" height="100" fill="#d9a877" /><path d="M0 300H600" {...ln} /></>
    : <><rect width="600" height="400" fill="#cfe9fb" /><path d="M0 96Q150 50 300 90T600 74V400H0Z" fill="#9adbb0" {...ln} /><path d="M0 240Q220 200 600 250V400H0Z" fill="#7fcb9c" /></>}</svg>;
}

// ---- Notice boards for the places at school.
export function SignArt({ id }: { id: SignId }) {
  return <svg viewBox="0 0 60 60" className="pg-icon" aria-hidden="true">{id === 'jalan' ? <path d="M12 14q12-6 12 6t-6 14-8-6zM36 28q12-6 12 6t-6 14-8-6z" {...i} fill="#a57be0" />
    : id === 'barisan' ? <><circle cx="11" cy="24" r="6" {...i} fill="#a57be0" /><circle cx="30" cy="24" r="6" {...i} fill={MINT} /><circle cx="49" cy="24" r="6" {...i} fill={PEACH} /><path d="M6 44h48M46 36l8 8-8 8" {...i} /></>
      : <><circle cx="30" cy="30" r="22" {...i} fill="#ffd84d" /><circle cx="22" cy="24" r="3" fill={INK} /><circle cx="38" cy="24" r="3" fill={INK} /><path d="M30 30v18M24 38h12" {...i} strokeWidth="5" /></>}</svg>;
}
export function BoardArt({ place, up }: { place: SignId; up: boolean }) {
  return <svg viewBox="0 0 600 320" className="pg-pic" aria-hidden="true"><rect width="600" height="282" fill="#e9defc" /><rect y="280" width="600" height="40" fill="#d9a877" /><path d="M0 281H600" {...ln} />
    {place === 'jalan' ? <><Door x={30} /><Door x={476} />{up ? <><At x={220} y={284} /><At x={390} y={284} who="tam" /></> : <><At x={220} y={284} who="kiki" mood="terkejut" turn={16} /><At x={390} y={284} who="tam" mood="terkejut" turn={-16} /><path d="M130 200h30M120 230h34M462 200h-20M464 230h-24" {...ln} /></>}</>
      : place === 'barisan' ? <><At x={510} y={206} who="masak" mood={up ? 'senang' : 'terkejut'} /><Counter />{up ? <><At x={90} y={284} s={0.9} /><At x={210} y={284} s={0.9} who="kiki" /><At x={330} y={284} s={0.9} who="tam" /></> : <><At x={250} y={284} s={0.9} mood="terkejut" turn={-8} /><At x={350} y={270} s={0.9} who="kiki" mood="terkejut" turn={10} /><At x={302} y={292} s={0.9} who="tam" mood="pening" /></>}</>
        : <><rect x="20" y="70" width="170" height="210" fill={PEACH} {...ln} />{[0, 1, 2].map((r) => <g key={r}><path d={`M20 ${140 + r * 70}H190`} {...ln} />{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={30 + k * 31} y={88 + r * 70 + (k % 2) * 8} width="22" height={52 - (k % 2) * 8} fill={[CORAL, MINT, LILAC, BLUE, CREAM][(k + r) % 5]} {...thin} />)}</g>)}<At x={300} y={284} who="kiki" mood={up ? 'tenang' : 'pening'} /><Book x={300} y={248} s={0.8} /><At x={480} y={284} mood={up ? 'tenang' : 'terkejut'} />{up ? <Book x={480} y={248} s={0.8} /> : <path d="M420 90l-26-18 6 26-30-8 12 26-28 6" fill="none" stroke={CORAL} strokeWidth="8" strokeLinejoin="round" />}</>}
  </svg>;
}
