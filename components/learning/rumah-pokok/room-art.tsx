// Small drawings for Tangga Salam and Meja Jawi: animals and everyday things only.
import { Noto_Naskh_Arabic } from 'next/font/google';
import { GuestArt } from './art';

/** Served with the site, so every Jawi letter looks the same on every device. */
const naskh = Noto_Naskh_Arabic({ subsets: ['arabic'], weight: '600', display: 'swap', preload: false });
/** Arabic-script letters or a word, read from right to left. */
export function Glyph({ children, className = '' }: { children: string; className?: string }) {
  return <span lang={children.length > 1 ? 'ms-Arab' : 'ar'} dir="rtl" className={`${naskh.className} rp-glyph ${className}`}>{children}</span>;
}

const K = '#1a1a1a';
const l = { stroke: K, strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const face = (mouth: React.ReactNode, c = '#ffce00') => <><circle cx="40" cy="42" r="26" fill={c} {...l} /><circle cx="31" cy="37" r="3.4" fill={K} /><circle cx="49" cy="37" r="3.4" fill={K} />{mouth}</>;
const smile = <path d="M28 48Q40 60 52 48" fill="none" {...l} />;
export const roomPics: Record<string, React.ReactNode> = {
  salam: <>{face(smile)}<path d="M58 8H76V24H70L64 30V24H58Z" fill="#fff" {...l} strokeWidth={2.5} /><path d="M67 20Q60 15 63 12 66 11 67 14 68 11 71 12 74 15 67 20Z" fill="#d43d2a" /></>,
  jawab: <>{face(smile, '#7cc36b')}<path d="M4 8H24V24H18L12 30V24H4Z" fill="#fff" {...l} strokeWidth={2.5} /><path d="M9 16H19" {...l} strokeWidth={2.5} /></>,
  diam: face(<path d="M31 51H49" {...l} />, '#c9ced1'),
  lari: <><path d="M10 30H28M4 42H24M10 54H28" {...l} fill="none" stroke="#1f4f8a" /><circle cx="54" cy="18" r="9" fill="#e8622c" {...l} /><path d="M52 28L44 46 58 54 54 70M44 46L32 58M52 30L68 40" fill="none" {...l} strokeWidth={6} /></>,
  sorok: <><path d="M8 34H72V42H8Z" fill="#8a5a2b" {...l} /><path d="M16 42V70M64 42V70" {...l} strokeWidth={6} /><circle cx="40" cy="60" r="11" fill="#ffce00" {...l} /><circle cx="36" cy="58" r="2" fill={K} /><circle cx="44" cy="58" r="2" fill={K} /></>,
  main: <><rect x="8" y="42" width="26" height="26" rx="3" fill="#d43d2a" {...l} /><rect x="36" y="42" width="26" height="26" rx="3" fill="#1f8a8a" {...l} /><rect x="22" y="14" width="26" height="26" rx="3" fill="#ffce00" {...l} /></>,
  jerit: <>{face(<ellipse cx="40" cy="52" rx="9" ry="8" fill={K} />, '#e8622c')}<path d="M4 20L12 26M76 20L68 26M2 46H8M78 46H72" {...l} /></>,
  hentak: <><path d="M24 6H44V40L64 48V60H24Z" fill="#1f4f8a" {...l} /><path d="M12 70H72M10 52L4 46M16 60L8 60" {...l} /></>,
  mesra: <><path d="M40 66C6 44 14 18 28 17 37 17 40 26 40 26S43 17 52 17C66 18 74 44 40 66Z" fill="#d43d2a" {...l} /></>,
  sedih: <>{face(<path d="M29 55Q40 44 51 55" fill="none" {...l} />, '#8fbdf0')}<path d="M54 44Q60 52 54 56 48 52 54 44Z" fill="#1f4f8a" /></>,
  tutup: <><path d="M12 48Q12 30 40 30T68 48L56 54 50 44H30L24 54Z" fill="#c9ced1" {...l} /><path d="M20 64L60 10" stroke="#d43d2a" strokeWidth="7" strokeLinecap="round" /></>,
  ketuk: <><rect x="34" y="8" width="38" height="62" rx="3" fill="#8a5a2b" {...l} /><circle cx="64" cy="42" r="3" fill="#ffce00" /><path d="M4 46H20Q30 46 30 38T20 30H4Z" fill="#e9b98a" {...l} /><path d="M38 22L30 16M42 18V10" {...l} strokeWidth={2.5} /></>,
  tunggu: <><circle cx="40" cy="42" r="28" fill="#fff" {...l} /><path d="M40 24V42L52 50" fill="none" {...l} /><path d="M32 6H48" {...l} /></>,
  masuk: <><path d="M34 8H70V70H34Z" fill="#ffe27a" {...l} /><path d="M70 8L56 16V76L70 70Z" fill="#8a5a2b" {...l} /><path d="M4 42H42M30 30L42 42 30 54" fill="none" {...l} strokeWidth={5} stroke="#0f6b5c" /></>,
  gandeng: <><circle cx="22" cy="24" r="11" fill="#ffce00" {...l} /><circle cx="58" cy="24" r="11" fill="#7cc36b" {...l} /><path d="M22 36V66M58 36V66M22 46L40 54 58 46" fill="none" {...l} strokeWidth={5} /></>,
  sendiri: <><circle cx="40" cy="22" r="12" fill="#ffce00" {...l} /><path d="M40 35V68M24 48H56" fill="none" {...l} strokeWidth={5} /></>,
  susu: <><path d="M22 14H58L54 70H26Z" fill="#fff" {...l} /><path d="M24 30H56L54 68H27Z" fill="#dfe9f5" /><path d="M22 14H58L54 70H26Z" fill="none" {...l} /></>,
  kaki: <><path d="M26 6H46V44L64 54Q70 58 68 68H26Z" fill="#e9b98a" {...l} /><path d="M58 60V66M50 60V66" {...l} strokeWidth={2.5} /></>,
  gula: <><path d="M14 34H66L60 70H20Z" fill="#1f8a8a" {...l} /><path d="M16 34Q24 12 40 14T64 34Z" fill="#fff" {...l} /><path d="M32 26H33M44 22H45M50 29H51M38 31H39" {...l} strokeWidth={3} /></>,
  bola: <><circle cx="40" cy="40" r="28" fill="#fff" {...l} /><path d="M40 28L51 36 47 49H33L29 36Z" fill={K} /><path d="M40 28V13M51 36L66 32M47 49L55 62M33 49L25 62M29 36L14 32" {...l} strokeWidth={2.5} /></>,
  satu: <><rect x="10" y="10" width="60" height="60" rx="12" fill="#ffce00" {...l} /><path d="M32 28L42 20V60M32 60H52" fill="none" {...l} strokeWidth={7} /></>,
  koko: <><path d="M12 26H56V56Q56 70 42 70H26Q12 70 12 56Z" fill="#d43d2a" {...l} /><path d="M56 34H64Q72 34 72 43T64 52H56" fill="none" {...l} /><ellipse cx="34" cy="26" rx="22" ry="6" fill="#5e3416" {...l} /><path d="M26 14Q22 9 26 4M40 14Q36 9 40 4" fill="none" {...l} strokeWidth={2.5} /></>,
};
export const RoomPic = ({ id }: { id: string }) => <svg viewBox="0 0 80 80" width="72" height="72" aria-hidden="true">{roomPics[id]}</svg>;

/** Who the greeting is about, on the landing of the stairs. */
export const sceneNames = ['kawan', 'nenek', 'kelas', 'tidur', 'telefon'] as const;
export function StairScene({ scene, happy }: { scene: string; happy: boolean }) {
  const back = scene === 'kelas' ? <><rect x="60" y="14" width="150" height="70" rx="6" fill="#2b6b45" {...l} /><path d="M84 40H150M84 58H128" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></>
    : scene === 'nenek' ? <><path d="M196 20H252V132H196Z" fill="#8a5a2b" {...l} /><circle cx="240" cy="78" r="4" fill="#ffce00" /></>
    : scene === 'tidur' ? <><path d="M180 126V84M180 108H276V126" fill="none" {...l} /><path d="M196 90Q236 78 274 108H196Z" fill="#8fbdf0" {...l} /><circle cx="196" cy="94" r="14" fill="#f5a33c" {...l} /><path d="M190 95Q193 98 196 95M200 95Q203 98 206 95" fill="none" {...l} strokeWidth={2} /><path d="M226 50H238L226 64H238M246 34H256L246 46H256" fill="none" {...l} strokeWidth={2.5} /></>
    : scene === 'telefon' ? <><path d="M196 96Q196 62 226 62T256 96L242 100 238 86H214L210 100Z" fill="#d43d2a" {...l} /><path d="M190 50Q196 40 206 38M262 50Q256 40 246 38" fill="none" {...l} /></>
    : <><path d="M250 132V84" {...l} strokeWidth={9} stroke="#7a4a1e" /><circle cx="250" cy="62" r="34" fill="#7cc36b" {...l} /></>;
  const other = scene === 'nenek' ? 'gajah' : scene === 'kelas' ? 'kancil' : scene === 'kawan' ? 'kucing' : null;
  return <svg viewBox="0 0 300 150" className="rp-scene" aria-hidden="true"><rect width="300" height="150" rx="18" fill="#dff3ee" />{back}<path d="M0 132H300V150H0Z" fill="#c98a4b" />
    <svg x="26" y="38" width="96" height="100"><GuestArt id="arnab" size={96} /></svg>{other && <svg x="152" y="38" width="96" height="100"><GuestArt id={other} size={96} /></svg>}
    {scene === 'nenek' && <><circle cx="190" cy="78" r="9" fill="none" {...l} /><circle cx="210" cy="78" r="9" fill="none" {...l} /></>}
    {happy && <g transform="translate(118 12) scale(.6)">{roomPics.mesra}</g>}</svg>;
}
