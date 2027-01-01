// Drawings for Cross the Road: the street, the cars, the two people crossing and the places to choose from.
import type { ReactNode } from 'react';
import type { PlaceId } from '@/lib/games/cross-the-road';

const ink = '#1b2a3a';
/** A car driving to the right. Flip it for the other lane. */
export function Car({ colour }: { colour: string }) {
  return <svg viewBox="0 0 110 60" aria-hidden="true" focusable="false"><g stroke={ink} strokeWidth="3" strokeLinejoin="round"><path d="M5 44V31c0-4 4-6 10-7l13-16c2-2 4-3 7-3h31c3 0 5 1 7 3l14 15c12 2 18 6 18 12v9z" fill={colour} /><path d="m33 23 9-11h10v11zM58 12h9l10 11H58z" fill="#cfe9f4" /><circle cx="28" cy="45" r="10" fill="#374a5c" /><circle cx="82" cy="45" r="10" fill="#374a5c" /></g><circle cx="28" cy="45" r="3.5" fill="#fff" /><circle cx="82" cy="45" r="3.5" fill="#fff" /><path d="M100 29h6v6h-6z" fill="#ffe27a" /></svg>;
}

/** A grown-up and a child holding hands, seen from behind as they face the road. */
export function Walkers() {
  return <svg viewBox="0 0 80 84" aria-hidden="true" focusable="false"><g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
    <path d="M18 54v24M30 54v24" stroke="#374a5c" strokeWidth="8" /><path d="M10 28c0-7 28-7 28 0v28H10z" fill="#9b51e0" /><path d="M36 32 46 52" stroke="#9b51e0" strokeWidth="7" /><circle cx="24" cy="14" r="11" fill="#3a2b20" />
    <path d="M56 64v14M66 64v14" stroke="#374a5c" strokeWidth="7" /><path d="M49 46c0-6 24-6 24 0v20H49z" fill="#f4b63f" /><path d="M50 50 46 53" stroke="#c98b5a" strokeWidth="5" /><rect x="53" y="46" width="16" height="17" rx="5" fill="#2f80ed" /><circle cx="61" cy="33" r="10" fill="#5b3a22" />
  </g></svg>;
}

/** The red and green men are told apart by standing or walking, and by their place, not only by colour. */
function Lights({ green }: { green: boolean }) {
  return <g><path d="M322 62v58" stroke="#374a5c" strokeWidth="7" /><rect x="304" y="6" width="36" height="66" rx="8" fill={ink} stroke="#fff" strokeWidth="2" />
    <g fill={green ? '#4b5661' : '#ff6b57'} stroke={green ? '#4b5661' : '#ff6b57'} strokeWidth="5" strokeLinecap="round"><circle cx="322" cy="16" r="3" /><path d="M322 23v8M319 33v3M325 33v3" /></g>
    <g fill={green ? '#5ff08a' : '#4b5661'} stroke={green ? '#5ff08a' : '#4b5661'} strokeWidth="5" strokeLinecap="round"><circle cx="322" cy="46" r="3" /><path d="M322 52v5M320 59l-5 7M323 59l6 6" /></g></g>;
}

const goals = [
  <g key="school"><rect x="130" y="34" width="150" height="66" fill="#f4b63f" /><path d="M120 38h170l-20-26H140z" fill="#3f5f1f" /><rect x="192" y="58" width="28" height="42" fill="#3f5f1f" /><rect x="146" y="52" width="26" height="24" fill="#cfe9f4" /><rect x="240" y="52" width="26" height="24" fill="#cfe9f4" /></g>,
  <g key="park"><circle cx="160" cy="44" r="32" fill="#4f9a40" /><circle cx="256" cy="40" r="34" fill="#3c8d5a" /><path d="M160 60v40M256 60v40" stroke="#7d531c" strokeWidth="10" /><path d="M186 98V56h40v42M196 56v28M216 56v28M190 86h32" stroke="#c23c27" strokeWidth="5" fill="none" strokeLinecap="round" /></g>,
  <g key="library"><rect x="126" y="36" width="160" height="64" fill="#e6cdb2" /><path d="M116 38 206 6l90 32z" fill="#8a5a2b" /><path d="M146 44v52M172 44v52M240 44v52M266 44v52" stroke="#fff" strokeWidth="9" /><rect x="192" y="58" width="28" height="42" fill="#1f6f8b" /></g>,
];

/** The street seen from the near pavement: far pavement and building at the top, two lanes, then the near kerb. */
export function RoadArt({ goal, lights, green }: { goal: number; lights: boolean; green: boolean }) {
  return <svg viewBox="0 0 420 360" aria-hidden="true" focusable="false">
    <rect width="420" height="110" fill="#cfe9f4" /><path d="M0 84c60-18 100-14 150 0s180 10 270-6v32H0z" fill="#9fcf8a" />{goals[goal]}
    <rect y="98" width="420" height="22" fill="#d8cdbb" /><rect y="118" width="420" height="6" fill="#a99c86" />
    <rect y="124" width="420" height="140" fill="#6b727a" /><path d="M0 194h155M265 194h155" stroke="#fff" strokeWidth="4" strokeDasharray="20 14" />
    {lights ? <path d="M152 124v140M268 124v140" stroke="#fff" strokeWidth="6" strokeDasharray="12 8" /> : [0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x="158" y={128 + i * 19.5} width="104" height="11" fill="#fff" />)}
    <rect y="264" width="420" height="6" fill="#a99c86" /><rect y="270" width="420" height="90" fill="#e4dac8" /><path d="M0 312h420M70 270v42M210 312v48M350 270v42M140 312v48M280 312v48" stroke="#cbbfa8" strokeWidth="3" />
    {lights && <Lights green={green} />}
  </svg>;
}

const road = <><rect width="120" height="80" fill="#9fcf8a" /><path d="M0 24h120v36H0z" fill="#6b727a" /></>;
const mini = (x: number, y: number, colour: string) => <svg x={x} y={y} width="40" height="22"><Car colour={colour} /></svg>;
const placeArt: Record<PlaceId, ReactNode> = {
  zebra: <>{road}{[0, 1, 2, 3, 4].map((i) => <rect key={i} x="44" y={26 + i * 7} width="32" height="4" fill="#fff" />)}<path d="M36 24V6M84 24V6" stroke={ink} strokeWidth="3" /><circle cx="36" cy="7" r="5" fill="#ffc727" stroke={ink} strokeWidth="1.5" /><circle cx="84" cy="7" r="5" fill="#ffc727" stroke={ink} strokeWidth="1.5" /></>,
  lights: <>{road}<path d="M44 24v36M76 24v36" stroke="#fff" strokeWidth="3" strokeDasharray="6 4" /><path d="M88 26V14" stroke={ink} strokeWidth="3" /><rect x="80" y="2" width="16" height="22" rx="3" fill={ink} /><circle cx="88" cy="8" r="3.5" fill="#4b5661" /><circle cx="88" cy="17" r="4" fill="#5ff08a" /></>,
  parked: <>{road}{mini(2, 42, '#e8503a')}{mini(43, 42, '#2f80ed')}{mini(80, 42, '#27ae60')}<path d="M0 62h120" stroke="#d8cdbb" strokeWidth="5" /></>,
  bend: <><rect width="120" height="80" fill="#9fcf8a" /><path d="M8 90C8 30 40 22 126 26" fill="none" stroke="#6b727a" strokeWidth="32" /><path d="M8 90C8 30 40 22 126 26" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="9 7" /><circle cx="62" cy="62" r="15" fill="#3c8d5a" /><circle cx="84" cy="66" r="13" fill="#4f9a40" /><circle cx="48" cy="70" r="10" fill="#4f9a40" /></>,
  bus: <>{road}<g stroke={ink} strokeWidth="2"><rect x="16" y="22" width="76" height="34" rx="6" fill="#f4b63f" /><path d="M23 28h14v12H23zM42 28h14v12H42zM61 28h14v12H61z" fill="#cfe9f4" /><circle cx="33" cy="57" r="6" fill="#374a5c" /><circle cx="76" cy="57" r="6" fill="#374a5c" /></g></>,
  hill: <><rect width="120" height="80" fill="#cfe9f4" /><path d="M0 80C20 76 34 24 60 24s40 52 60 56z" fill="#9fcf8a" /><path d="M36 80 54 27c4-3 8-3 12 0l18 53z" fill="#6b727a" /><path d="M60 32v44" stroke="#fff" strokeWidth="3" strokeDasharray="7 6" /></>,
};
export function PlaceArt({ id }: { id: PlaceId }) {
  return <svg viewBox="0 0 120 80" aria-hidden="true" focusable="false">{placeArt[id]}</svg>;
}
