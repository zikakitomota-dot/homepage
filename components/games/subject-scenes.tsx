// The picture on top of each subject card on /games: a peek into that subject's world, with its guide
// waving from inside. Drawn by us in plain SVG. Moving parts are named in subject-scenes.css.
import type { ReactNode } from 'react';
import { CarouselRide } from '@/components/games/carousel-art';
import type { GameWorld } from '@/lib/games/stickers';
import './subject-scenes.css';

const INK = '#1d2b36';
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

/** A capital letter or digit drawn on a toy block, tilted by r degrees. */
function Block({ x, y, r = 0, fill, children }: { x: number; y: number; r?: number; fill: string; children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="-22" y="-22" width="44" height="44" rx="8" fill={fill} /><rect x="-16" y="-16" width="32" height="32" rx="5" fill="#fff8e8" />
    <text y="10" textAnchor="middle" className="sc-type" fontSize="28" fill={INK}>{children}</text>
  </g>;
}

const cloud = 'M0 0c-16 0-16-20 0-20 2-16 28-18 32-4 16-6 26 8 18 16 10 2 8 8 0 8z';

function Library() {
  return <>
    <rect width="480" height="210" fill="#ffd9a0" />
    <circle cx="240" cy="150" r="150" fill="#ffe7c0" /><circle cx="240" cy="150" r="100" fill="#fff3d9" />
    <g fill="#8f4a22"><rect y="58" width="112" height="9" /><rect x="368" y="58" width="112" height="9" /></g>
    <path d="M8 14h14v44H8zM42 20h12v38H42z" fill="#0061ef" /><path d="M24 8h16v50H24zM74 16h16v42H74z" fill="#02873e" /><path d="M56 10h16v48H56z" fill="#d7263d" />
    <path d="M384 12h16v46h-16zM438 18h14v40h-14z" fill="#6c2bd9" /><path d="M402 20h14v38h-14zM454 8h16v50h-16z" fill="#ff7a1a" /><path d="M418 10h18v48h-18z" fill="#13808c" />
    <rect y="190" width="480" height="20" fill="#b5652e" />
    {/* castle growing out of the open book */}
    <g className="sc-rise">
      <path d="M196 162V92h20v14h12V76h28v30h12V92h20v70z" fill="#8a5bd6" /><path d="M190 92l16-26 16 26zM222 76l20-34 20 34zM262 92l16-26 16 26z" fill="#d7263d" />
      <path d="M242 42V24l20 7-20 7" fill="#ffce00" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M230 162v-20c0-16 24-16 24 0v20z" fill="#4a2a86" /><circle cx="242" cy="98" r="6" fill="#ffe38a" />
    </g>
    <path d="M242 186c-28-20-72-22-112-10l12-48c34-10 72-6 100 18 28-24 66-28 100-18l12 48c-40-12-84-10-112 10z" fill="#c98a4a" />
    <path d="M242 178c-26-18-62-20-98-10l10-46c30-8 64-2 88 20 24-22 58-28 88-20l10 46c-36-10-72-8-98 10z" fill="#fffdf6" />
    <path d="M242 142v36M166 134c22-4 42 0 60 12M162 148c22-4 44 0 64 12M318 134c-22-4-42 0-60 12M322 148c-22-4-44 0-64 12" stroke="#d9c7a4" strokeWidth="4" fill="none" strokeLinecap="round" />
    <g className="sc-float"><Block x={146} y={82} r={-12} fill="#d7263d">A</Block></g>
    <g className="sc-float sc-b"><Block x={340} y={76} r={12} fill="#0061ef">B</Block></g>
    {/* the owl on a pile of books */}
    <path d="M22 174h92v16H22z" fill="#02873e" /><path d="M30 158h78v16H30z" fill="#ff7a1a" />
    <g transform={at(22, 72, 2.2)}><g className="sc-bob">
      <path d="M9 31c0-15 5-22 13-22s13 7 13 22c0 6-6 8-13 8S9 37 9 31z" fill="#8a5a3b" /><path d="M14 31c0-5 4-8 8-8s8 3 8 8-4 6-8 6-8-1-8-6z" fill="#f3dcc0" />
      <path d="M11 8l5 5M33 8l-5 5" stroke="#8a5a3b" strokeWidth="4" strokeLinecap="round" />
      <circle cx="17" cy="18" r="5.4" fill="#fff" /><circle cx="27" cy="18" r="5.4" fill="#fff" /><circle cx="18" cy="18.4" r="2.5" fill={INK} /><circle cx="26" cy="18.4" r="2.5" fill={INK} />
      <path d="M20 23l2 3.4 2-3.4z" fill="#f2a900" />
    </g></g>
    <g className="sc-float sc-c"><Block x={420} y={150} r={8} fill="#02873e">C</Block></g>
  </>;
}

function Workshop() {
  return <>
    <rect width="480" height="210" fill="#9fe0dc" />
    <g fill="#7fcfca">{[[40, 40], [104, 24], [404, 34], [452, 84], [352, 20]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" />)}</g>
    <g transform="translate(82 64)"><g className="sc-spin"><path d="M-8-44H8l3 12 9 4 11-7 11 11-7 11 4 9 12 3V8l-12 3-4 9 7 11-11 11-11-7-9 4-3 12H-8l-3-12-9-4-11 7-11-11 7-11-4-9-12-3V-8l12-3 4-9-7-11 11-11 11 7 9-4z" fill="#ff7a1a" /><circle r="14" fill="#9fe0dc" /></g></g>
    <rect y="184" width="480" height="26" fill="#a4602f" /><rect y="184" width="480" height="7" fill="#c98a4a" />
    {/* the robot */}
    <g className="sc-bob">
      <path d="M240 40V20" stroke={INK} strokeWidth="5" /><circle cx="240" cy="16" r="9" fill="#d7263d" />
      <rect x="196" y="38" width="88" height="62" rx="16" fill="#0061ef" /><rect x="206" y="50" width="68" height="36" rx="12" fill="#e9f6ff" />
      <circle cx="224" cy="66" r="7" fill={INK} /><circle cx="256" cy="66" r="7" fill={INK} /><path d="M232 77q8 6 16 0" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <rect x="204" y="104" width="72" height="56" rx="12" fill="#ff5a6e" />
      <path d="M222 132h16M230 124v16M246 128h16M246 138h16" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M206 118l-26 20" stroke="#0061ef" strokeWidth="13" strokeLinecap="round" />
      <g className="sc-wave"><path d="M274 118l28-30" stroke="#0061ef" strokeWidth="13" strokeLinecap="round" /><circle cx="304" cy="86" r="11" fill="#ffce00" /></g>
    </g>
    <path d="M216 158h16v26h-22zM248 158h16l6 26h-22z" fill={INK} />
    <Block x={346} y={162} fill="#d7263d">2</Block><Block x={392} y={162} fill="#6c2bd9">3</Block>
    <g className="sc-hop"><Block x={369} y={116} r={-6} fill="#02873e">5</Block></g>
    <path d="M430 184v-70l44 70z" fill="#ffce00" /><path d="M440 174v-30l19 30z" fill="#9fe0dc" />
    <circle cx="160" cy="164" r="20" fill="#d7263d" /><path d="M142 156q18 10 36 0M142 172q18-10 36 0" stroke="#fff" strokeWidth="4" fill="none" />
    <path d="M32 148h66v36H32z" fill="#6c2bd9" /><path d="M26 136h78v15H26z" fill="#8f57ee" /><path d="M58 136h14v48H58z" fill="#ffce00" /><path d="M65 135c-26 2-28-22-10-18 6 2 9 10 10 18 1-8 4-16 10-18 18-4 16 20-10 18z" fill="none" stroke="#ffce00" strokeWidth="6" strokeLinejoin="round" />
  </>;
}

function Camp() {
  return <>
    <rect width="480" height="210" fill="#a5dcf5" />
    <g className="sc-glow"><circle cx="404" cy="52" r="44" fill="#ffe58a" /></g><circle cx="404" cy="52" r="30" fill="#ffce00" />
    <g fill="none" strokeWidth="10"><path d="M96 190a140 140 0 0 1 280 0" stroke="#e8503a" /><path d="M106 190a130 130 0 0 1 260 0" stroke="#ffce00" /><path d="M116 190a120 120 0 0 1 240 0" stroke="#2f9e5b" /><path d="M126 190a110 110 0 0 1 220 0" stroke="#3b82e0" /></g>
    <g fill="#fff" className="sc-drift"><path d={cloud} transform="translate(54 62)" /></g>
    <path d="M0 160c70-46 140-40 210-10s170 30 270-24v84H0z" fill="#6cc071" /><path d="M0 186c90-26 180-20 260-6s150 4 220-12v42H0z" fill="#3f9a50" />
    <path d="M44 120l24-46 24 46zM40 146l28-48 28 48z" fill="#1f7a45" /><path d="M63 146h10v16H63z" fill="#8a5a3b" />
    {/* the tent */}
    <path d="M296 182l58-92 62 92z" fill="#ff7a1a" /><path d="M354 90l62 92h-34z" fill="#d95a06" /><path d="M334 182l20-56 20 56z" fill="#5a2a10" /><path d="M354 92V74l18 7-18 6" fill="#d7263d" stroke="#5a2a10" strokeWidth="3" strokeLinejoin="round" />
    {/* the frog explorer */}
    <g transform={at(158, 72, 2.9)}><g className="sc-bob">
      <ellipse cx="22" cy="31" rx="14" ry="10" fill="#8ad66f" /><ellipse cx="22" cy="35" rx="8.5" ry="5" fill="#d9f2b8" /><circle cx="14.5" cy="19" r="6" fill="#8ad66f" /><circle cx="29.5" cy="19" r="6" fill="#8ad66f" />
      <circle cx="14.5" cy="19" r="3.8" fill="#fff" /><circle cx="29.5" cy="19" r="3.8" fill="#fff" /><circle cx="15.5" cy="19.4" r="2" fill={INK} /><circle cx="30.5" cy="19.4" r="2" fill={INK} />
      <path d="M15 28c4 4 10 4 14 0" stroke="#1f4a36" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M10 12c1-9 23-9 24 0z" fill="#e9b949" /><path d="M6 12.5h32" stroke="#a87412" strokeWidth="3" strokeLinecap="round" />
      <path d="M35 34l5-6" stroke="#8a4b16" strokeWidth="3" strokeLinecap="round" /><circle cx="42.5" cy="24.5" r="5.5" fill="#e8fbff" stroke="#8a4b16" strokeWidth="2.2" />
    </g></g>
    <g className="sc-float"><g transform="translate(130 88)"><path d="M0 0c-16-20-30-8-20 4-8 10 8 18 20 0zM0 0c16-20 30-8 20 4 8 10-8 18-20 0z" fill="#d7263d" /><path d="M0-8V12" stroke={INK} strokeWidth="4" strokeLinecap="round" /></g></g>
    {[[24, '#ffce00'], [112, '#fff'], [446, '#ff8fb0']].map(([x, c]) => <g key={x} transform={`translate(${x} 188)`}><path d="M0 0v16" stroke="#1f6b38" strokeWidth="4" /><path d="M0-10a6 6 0 0 1 10 6 6 6 0 0 1-5 11h-10a6 6 0 0 1-5-11 6 6 0 0 1 10-6z" fill={c as string} /><circle r="4" cy="-1" fill="#e07b00" /></g>)}
  </>;
}

function World() {
  return <>
    <rect width="480" height="210" fill="#ffe08a" />
    <g fill="#fff6d2" className="sc-drift"><path d={cloud} transform="translate(40 58)" /><path d={cloud} transform="translate(392 104)" /></g>
    {/* the globe */}
    <circle cx="246" cy="110" r="80" fill="#1488d8" />
    <path d="M196 52c18-16 44-22 60-18 8 10-8 14-6 24 14 4 6 18-8 18-8 14-2 20-16 26-16 2-24-12-36-14-8-10-2-26 6-36z" fill="#4cbf62" /><path d="M222 116c18-6 38 4 42 18-2 18-18 24-22 44-8 6-14-2-16-14-2-18-14-30-4-48zM288 44c18 10 32 30 36 50-10 8-18-2-26 4-12-2-16-14-8-24-8-10-10-20-2-30zM300 124c10-4 20 0 22 6-4 14-14 28-26 38-10-10-8-34 4-44z" fill="#4cbf62" />
    <path d="M190 72a68 68 0 0 1 40-28" stroke="#fff" strokeOpacity=".5" strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M150 150C130 60 300-10 372 62" stroke="#fff" strokeWidth="5" strokeDasharray="4 13" fill="none" strokeLinecap="round" />
    <g className="sc-fly"><g transform="translate(378 66) rotate(38)"><path d="M-34-6h50c12 0 20 4 20 8s-8 8-20 8h-46z" fill="#d7263d" /><path d="M-34-6l-10-16h12l12 16z" fill="#a3132a" /><path d="M-6 4l-18 26h14L16 4z" fill="#a3132a" /><path d="M20-1h8" stroke="#dff3ff" strokeWidth="6" strokeLinecap="round" /><path d="M-18 1h26" stroke="#fff" strokeWidth="5" strokeDasharray="5 7" /></g></g>
    <path d="M0 184q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v26H0z" fill="#0f6fc0" />
    {/* the penguin on its little iceberg */}
    <path d="M14 190l16-30h100l18 30z" fill="#f4fbff" /><path d="M14 190l16-30h26l-10 30z" fill="#cfe8f7" />
    <g transform={at(22, 48, 2.75)}><g className="sc-bob">
      <ellipse cx="22" cy="28" rx="12" ry="14" fill="#13293d" /><ellipse cx="22" cy="31" rx="8" ry="10" fill="#fff" />
      <g className="sc-wave"><path d="M33 27l7-8" stroke="#13293d" strokeWidth="5" strokeLinecap="round" /></g><path d="M11 27l-4 7" stroke="#13293d" strokeWidth="5" strokeLinecap="round" />
      <circle cx="18" cy="20" r="3.6" fill="#fff" /><circle cx="26" cy="20" r="3.6" fill="#fff" /><circle cx="18.8" cy="20.4" r="1.9" fill={INK} /><circle cx="25.2" cy="20.4" r="1.9" fill={INK} />
      <path d="M19.5 24l2.5 3.6 2.5-3.6z" fill="#f28c00" /><path d="M12.5 29c4 2.6 15 2.6 19 0l-.8 3.6c-5 2-12.4 2-17.4 0z" fill="#d7263d" />
      <path d="M17 42h4M23 42h4" stroke="#f28c00" strokeWidth="3" strokeLinecap="round" />
    </g></g>
    <g className="sc-bob sc-b"><path d="M376 182h80l-14 20h-52z" fill="#8a4b16" /><path d="M414 178v-56" stroke="#8a4b16" strokeWidth="5" /><path d="M410 126v46h-32zM419 122v50h34z" fill="#fff" /></g>
    <path d="M0 200q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v10H0z" fill="#3b9be6" />
  </>;
}

/** One jigsaw piece, 40 units wide. */
const piece = 'M-20-20h13c-5-13 19-13 14 0h13v13c13-5 13 19 0 14v13H7c5-13-19-13-14 0h-13V7c13 5 13-19 0-14z';

function PuzzleBox() {
  return <>
    <rect width="480" height="210" fill="#ffb8d2" />
    <path d="M240 150L60 0h70zM240 150L190 0h100zM240 150L350 0h70zM240 150L480 40v70zM240 150L0 40v70z" fill="#ffd0e1" />
    <rect y="188" width="480" height="22" fill="#4a1d9e" />
    <g className="sc-float"><path d={piece} transform="translate(104 62) rotate(-18) scale(1.25)" fill="#02873e" /></g>
    <g className="sc-float sc-b"><path d={piece} transform="translate(382 58) rotate(16) scale(1.25)" fill="#ffce00" /></g>
    <g className="sc-float sc-c"><path d={piece} transform="translate(326 34) rotate(-30) scale(.8)" fill="#0061ef" /><path d={piece} transform="translate(164 34) rotate(24) scale(.8)" fill="#ff7a1a" /></g>
    {/* the fox popping out of the box */}
    <g transform={at(174, 14, 3)}><g className="sc-pop">
      <path d="M9 20L8 5l11 8zM35 20L36 5l-11 8z" fill="#e8762b" /><path d="M11.5 15l-.6-6 5 4zM32.5 15l.6-6-5 4z" fill="#ffd9b0" />
      <path d="M12 34h20v20H12z" fill="#e8762b" /><path d="M8 22c0-8 6-12 14-12s14 4 14 12c0 6-7 14-14 14S8 28 8 22z" fill="#e8762b" />
      <path d="M12.5 26c4 0 7 2.4 9.5 6.4 2.5-4 5.5-6.4 9.5-6.4-1.5 5-5 10-9.5 10s-8-5-9.5-10z" fill="#fff4e6" />
      <circle cx="16.5" cy="21.5" r="2.5" fill={INK} /><circle cx="27.5" cy="21.5" r="2.5" fill={INK} /><circle cx="17.3" cy="20.7" r=".8" fill="#fff" /><circle cx="28.3" cy="20.7" r=".8" fill="#fff" /><circle cx="22" cy="32" r="2.2" fill={INK} />
    </g></g>
    <path d="M150 128h180l-12 66H162z" fill="#6c2bd9" /><path d="M150 128h180l-3 16H153z" fill="#4a1d9e" />
    <path d="M150 128l-34-24 14-14 44 38zM330 128l34-24-14-14-44 38z" fill="#8f57ee" />
    <path d="M224 160c0-18 32-18 32-2 0 12-16 10-16 20" stroke="#ffce00" strokeWidth="8" fill="none" strokeLinecap="round" /><circle cx="240" cy="188" r="4.5" fill="#ffce00" />
    {/* a tidy pattern of shapes, one missing */}
    <circle cx="28" cy="172" r="15" fill="#d7263d" /><path d="M48 187l17-30 17 30z" fill="#0061ef" /><circle cx="102" cy="172" r="15" fill="#d7263d" />
    <rect x="352" y="156" width="32" height="32" rx="6" fill="#02873e" /><rect x="392" y="156" width="32" height="32" rx="6" fill="#ffce00" /><rect x="434" y="158" width="28" height="28" rx="6" fill="none" stroke="#4a1d9e" strokeWidth="4" strokeDasharray="7 6" />
  </>;
}

function Town() {
  return <>
    <rect width="480" height="210" fill="#8fd3f4" />
    <g fill="#fff" className="sc-drift"><path d={cloud} transform="translate(34 48)" /><path d={cloud} transform="translate(300 40)" /></g>
    <path d="M0 190V112h44V84h40v40h40v66zM356 190V96h44v26h34V80h46v110z" fill="#6bb8e0" />
    <rect y="186" width="480" height="24" fill="#5b6470" /><path d="M10 199h460" stroke="#ffce00" strokeWidth="4" strokeDasharray="22 18" />
    {/* the clock tower */}
    <path d="M62 186V70h68v116z" fill="#e9573f" /><path d="M54 72l42-46 42 46z" fill="#7a2114" /><path d="M82 186v-28c0-18 28-18 28 0v28z" fill="#7a2114" />
    <circle cx="96" cy="104" r="26" fill="#fff8e8" stroke="#7a2114" strokeWidth="5" /><g transform="translate(96 104)" stroke={INK} strokeWidth="5" strokeLinecap="round"><path d="M0 0l10 6" /><g className="sc-clock"><path d="M0 0v-17" /></g></g>
    {/* the cat's shop */}
    <rect x="156" y="76" width="176" height="110" fill="#fff0cf" /><rect x="170" y="104" width="100" height="64" rx="4" fill="#2c6d8f" /><rect x="282" y="112" width="38" height="74" rx="4" fill="#02873e" /><circle cx="313" cy="150" r="3.5" fill="#ffce00" />
    <g transform={at(169, 84, 2.3)}><g className="sc-bob">
      <path d="M10 10l3 13h18l3-13-8 6h-8z" fill="#f0a04b" /><path d="M12.5 13.5l1.5 6 4-3zM31.5 13.5l-1.5 6-4-3z" fill="#ffd9b0" /><ellipse cx="22" cy="25" rx="12" ry="10" fill="#f0a04b" /><path d="M12 37c0-5 20-5 20 0z" fill="#d7263d" />
      <circle cx="17.5" cy="24" r="2.2" fill={INK} /><circle cx="26.5" cy="24" r="2.2" fill={INK} /><path d="M20.4 27.4h3.2L22 29.4z" fill="#d7263d" /><path d="M22 29.4c-1 1.8-3 1.8-4 .8M22 29.4c1 1.8 3 1.8 4 .8" stroke={INK} strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </g></g>
    <rect x="162" y="164" width="116" height="10" rx="3" fill="#a4602f" /><circle cx="260" cy="154" r="9" fill="#d7263d" /><circle cx="180" cy="155" r="9" fill="#ffce00" />
    <path d="M146 72h196l12 28H134z" fill="#fff" /><path d="M146 72h28l-3 28h-37zM202 72h28v28h-29zM258 72h28l1 28h-29zM314 72h28l12 28h-37z" fill="#d7263d" />
    <path d="M134 100a18 10 0 0 0 37 0zM201 100a14 10 0 0 0 29 0zM258 100a14 10 0 0 0 29 0zM317 100a18 10 0 0 0 37 0z" fill="#d7263d" /><path d="M171 100a15 10 0 0 0 30 0zM230 100a14 10 0 0 0 28 0zM287 100a15 10 0 0 0 30 0z" fill="#fff" />
    {/* a coin and a bus */}
    <g className="sc-float"><circle cx="376" cy="66" r="21" fill="#ffce00" stroke="#d08a00" strokeWidth="5" /><path d="M376 55v22M369 61l7-6" stroke="#8a5600" strokeWidth="5" fill="none" strokeLinecap="round" /></g>
    <g className="sc-bus"><rect x="362" y="126" width="104" height="60" rx="12" fill="#ffce00" /><path d="M374 138h22v20h-22zM402 138h22v20h-22zM430 138h28v20h-28z" fill="#e4f6ff" /><path d="M362 166h104v8H362z" fill="#ff7a1a" /><circle cx="386" cy="188" r="11" fill={INK} /><circle cx="444" cy="188" r="11" fill={INK} /><circle cx="386" cy="188" r="4" fill="#fff" /><circle cx="444" cy="188" r="4" fill="#fff" /></g>
  </>;
}

function Carousel() {
  return <>
    <rect width="480" height="210" fill="#bfe6e2" />
    <g fill="#fff" className="sc-drift"><path d={cloud} transform="translate(16 46)" /><path d={cloud} transform="translate(376 38)" /></g>
    <path d="M0 158q60-34 130-10t150-6 200 2v66H0z" fill="#58ab7b" /><path d="M0 186q120-14 240-4t240-2v30H0z" fill="#3f8f63" />
    <g transform="translate(89 38) scale(.42)"><CarouselRide painted={() => true} move="sc-hop" /></g>
    <g className="sc-float" fill="#a3184a"><path d="M36 96V68l20-5v28" fill="none" stroke="#a3184a" strokeWidth="5" strokeLinejoin="round" /><ellipse cx="30" cy="97" rx="8" ry="6" /><ellipse cx="50" cy="92" rx="8" ry="6" /></g>
    <g className="sc-float sc-b" fill="#0d6468"><path d="M440 108V74l12 10" fill="none" stroke="#0d6468" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><ellipse cx="433" cy="109" rx="9" ry="7" /></g>
  </>;
}

const scenes: Record<GameWorld, () => ReactNode> = { english: Library, maths: Workshop, science: Camp, geography: World, logic: PuzzleBox, 'life-skills': Town, 'art-music': Carousel };

/** Where the near-square crop starts for the small tiles in the Games app, so each keeps its guide or landmark. */
const cropFrom: Record<GameWorld, number> = { english: 98, maths: 156, science: 132, geography: 16, logic: 95, 'life-skills': 56, 'art-music': 95 };

export function SubjectScene({ world, small = false }: { world: GameWorld; small?: boolean }) {
  const Scene = scenes[world];
  return <svg className={small ? 'sc sc-small' : 'sc'} viewBox={small ? `${cropFrom[world]} 0 290 210` : '0 0 480 210'} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><Scene /></svg>;
}
