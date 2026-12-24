// Drawings for Pekan Gebu's days out: one small picture per thing (60 x 60), and a scene built from them.
import type { DayChoice, DaySituation } from '@/lib/learning/gebu-days';
import type { DayPlaceId } from '@/lib/learning/pekan-gebu';
import { BLUE, CORAL, CREAM, Fluff, INK, LILAC, MINT, PEACH, PURPLE, wool, type Who } from './art';

const i = { fill: 'none', stroke: INK, strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const YEL = '#ffd84d', WATER = '#6fb9ee', WOOD = '#d8a052', LEAF = '#5fbf9f', GREY = '#c9d3df';
const people: readonly Who[] = ['moli', 'kiki', 'tam', 'wawa', 'ibu', 'ayah', 'kakak', 'adik', 'nenek'];
export const isWho = (id: string): id is Who => (people as readonly string[]).includes(id);
const bubble = <path {...i} d="M8 10H52V40H30L18 52V40H8Z" fill="#fff" />;
const head = <><circle {...i} cx="30" cy="30" r="22" fill={YEL} /><circle cx="22" cy="25" r="3" fill={INK} /><circle cx="38" cy="25" r="3" fill={INK} /></>;
const patch = (c: string, inner: React.ReactNode) => <><rect {...i} x="8" y="8" width="44" height="44" rx="6" fill={c} /><rect x="13" y="13" width="34" height="34" rx="4" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="5 4" />{inner}</>;
const house = <path {...i} d="M10 54V30H50V54Z" fill={CREAM} />;
const door = <path {...i} d="M25 54V44Q25 38 30 38T35 44V54Z" fill={PURPLE} />;

function draw(id: string): React.ReactNode {
  switch (id) {
    // Talking, feeling, moving
    case 'bual': return <>{bubble}<path {...i} d="M18 22H42M18 30H34" /></>;
    case 'nama': return <><rect {...i} x="6" y="14" width="48" height="36" rx="6" fill={CORAL} /><rect x="11" y="25" width="38" height="20" rx="3" fill="#fff" /><path {...i} d="M17 36Q20 28 23 36T30 34 37 36 43 33" /><path {...i} d="M24 14V8H36V14" /></>;
    case 'maaf': return <>{bubble}<path {...i} d="M30 36C18 28 18 18 24 17 28 16 30 21 30 21S32 16 36 17C42 18 42 28 30 36Z" strokeWidth="2.5" fill={CORAL} /></>;
    case 'peluk': return <path {...i} d="M30 52C4 34 8 12 20 11 27 10 30 19 30 19S33 10 40 11C52 12 56 34 30 52Z" fill={CORAL} />;
    case 'jerit': return <><path {...i} d="M8 24H18L38 10V46L18 34H8Z" fill={CORAL} /><path {...i} d="M46 20L54 14M47 28H56M46 36L54 42" /></>;
    case 'telinga': return <><path {...i} d="M18 26Q18 8 34 8T48 26Q48 34 40 40 38 52 28 52T20 44" fill={PEACH} /><path {...i} d="M27 26Q27 17 34 17T40 26Q38 32 32 33" /></>;
    case 'senyum': return <>{head}<path {...i} d="M19 34Q30 48 41 34Z" fill={INK} /></>;
    case 'ketawa': return <><circle {...i} cx="30" cy="30" r="22" fill={YEL} /><path {...i} d="M16 26L23 22M37 22L44 26M17 32H43Q40 47 30 47T17 32Z" fill="#fff" /></>;
    case 'mulut': return <>{head}<path {...i} d="M20 34H40V41Q30 46 20 41Z" fill="#fff" /><path {...i} d="M26 34V43M33 34V43" strokeWidth="2.5" stroke={LEAF} /></>;
    case 'mata': return <><path {...i} d="M6 30Q30 4 54 30 30 56 6 30Z" fill="#fff" /><circle {...i} cx="30" cy="30" r="10" fill={BLUE} /><circle cx="33" cy="27" r="3" fill="#fff" /></>;
    case 'tangan': return <path {...i} d="M18 52V34Q10 26 12 22 16 20 20 28V12Q23 8 26 12V9Q29 5 32 9V12Q35 8 38 13V17Q41 14 44 18V38Q44 46 38 52Z" fill={PEACH} />;
    case 'tepuk': return <><path {...i} d="M12 48L26 20Q30 14 32 20L28 34 38 40 26 54Z" fill={PEACH} /><path {...i} d="M48 44L36 20Q33 14 30 20L33 34 24 42 34 54Z" fill={PEACH} /><path {...i} d="M12 14L18 19M30 5V11M48 14L42 19" stroke={CORAL} /></>;
    case 'tenang': return <><path {...i} d={wool(30, 32, 22, 20, 14)} fill={MINT} /><path {...i} d="M17 30Q22 35 27 30M33 30Q38 35 43 30M25 40Q30 43 35 40" /></>;
    case 'kawan': return <><circle {...i} cx="20" cy="30" r="14" fill={LILAC} /><circle {...i} cx="42" cy="32" r="13" fill={PEACH} /><path {...i} d="M14 34Q20 40 26 34M37 36Q42 41 47 36" /><path {...i} d="M16 27V28M24 27V28M38 29V30M46 29V30" strokeWidth="4.5" /></>;
    case 'jalan': return <path {...i} d="M8 30H48M34 14L50 30 34 46" strokeWidth="6" />;
    case 'lompat': return <><path {...i} d="M10 50Q14 14 30 14T50 44" strokeDasharray="6 7" /><path {...i} d="M42 38L50 48 56 36" /></>;
    case 'tarik': return <path {...i} d="M22 18L8 30 22 42M38 18L52 30 38 42M10 30H50" strokeWidth="5" stroke={CORAL} />;
    case 'salin': return <><rect {...i} x="8" y="8" width="30" height="36" rx="4" fill="#fff" /><rect {...i} x="22" y="18" width="30" height="36" rx="4" fill="#fff" /><path {...i} d="M29 28H45M29 36H45" stroke={PURPLE} /></>;
    case 'hilang': return <><circle {...i} cx="30" cy="30" r="22" fill="#fff" strokeDasharray="7 6" /><path {...i} d="M23 24Q23 16 30 16T37 23Q37 29 30 32V36" /><circle cx="30" cy="43" r="2.6" fill={INK} /></>;
    case 'titik': return <><path {...i} d="M30 8Q46 30 42 40 38 52 30 52T18 40Q14 30 30 8Z" fill={WATER} /><path {...i} d="M25 38Q26 45 32 45" stroke="#fff" /></>;
    case 'bintang': return <path {...i} d="M30 6L37 23 55 24 41 36 46 54 30 44 14 54 19 36 5 24 23 23Z" fill={YEL} />;
    // Washing and tidying
    case 'sabun': return <><rect {...i} x="10" y="28" width="38" height="22" rx="9" fill="#f5a3bd" /><circle {...i} cx="20" cy="17" r="6" fill="#dff3fb" /><circle {...i} cx="36" cy="13" r="8" fill="#dff3fb" /><circle {...i} cx="48" cy="24" r="4" fill="#dff3fb" /></>;
    case 'gigi': return <><path {...i} d="M8 40H52" strokeWidth="11" /><path d="M8 40H52" stroke={MINT} strokeWidth="5" strokeLinecap="round" /><path {...i} d="M34 34V22H52V34M40 22V33M46 22V33" strokeWidth="3" fill="#fff" /><path d="M32 18Q36 10 43 14T54 16" fill="none" stroke={WATER} strokeWidth="5" strokeLinecap="round" /></>;
    case 'sikat': return <><path {...i} d="M8 14H52V26H8Z" fill={CORAL} /><path {...i} d="M13 26V46M21 26V46M29 26V46M37 26V46M46 26V46" /></>;
    case 'kusut': return <><circle {...i} cx="30" cy="34" r="19" fill={LILAC} /><path {...i} d="M12 22Q4 8 18 12 22 0 30 11 42 0 42 13 58 8 48 24M18 20Q30 34 40 18" /></>;
    case 'kaki': return <><path {...i} d="M20 8H36V36L52 44V52H20Z" fill={PEACH} /><path {...i} d="M20 40Q28 34 36 41T54 46V53H20Z" fill="#8a5a3a" /></>;
    case 'baju': return <path {...i} d="M20 10Q30 18 40 10L56 20 49 31 44 28V52H16V28L11 31 4 20Z" fill={MINT} />;
    case 'bajukotor': return <><path {...i} d="M20 10Q30 18 40 10L56 20 49 31 44 28V52H16V28L11 31 4 20Z" fill="#fff" /><path d={wool(31, 34, 8, 7, 7)} fill="#8a5a3a" /></>;
    case 'sofa': return <><path {...i} d="M12 34V16Q12 10 20 10H40Q48 10 48 16V34" fill={LILAC} /><path {...i} d="M6 28Q12 24 14 32V36H46V32Q48 24 54 28V48H6Z" fill={LILAC} /><path d="M20 26Q30 18 40 26 36 33 28 31Z" fill="#8a5a3a" /></>;
    case 'langsir': return <><path {...i} d="M6 10H54" strokeWidth="6" /><path {...i} d="M10 12Q14 32 8 52H26Q24 32 26 12ZM34 12Q36 32 34 52H52Q46 32 50 12Z" fill={CORAL} /><path d={wool(17, 40, 6, 6, 7)} fill="#8a5a3a" /></>;
    case 'sapu': return <><path {...i} d="M44 6L28 32" strokeWidth="6" /><path {...i} d="M20 28L36 38 28 54 6 44Z" fill={YEL} /><path {...i} d="M18 36L12 47M26 40L20 50" strokeWidth="2.5" /></>;
    case 'siram': return <><path {...i} d="M20 24H44V50H20ZM20 34L8 22M44 28Q56 30 44 44" fill={BLUE} /><path {...i} d="M5 26Q3 32 4 36M10 29Q9 34 10 38" stroke={WATER} /></>;
    case 'sorok': return <><path {...i} d="M8 26H52V52H8Z" fill={PEACH} /><path {...i} d="M8 26L16 12H44L52 26M24 26V36H36V26" fill={CREAM} /></>;
    // Day and night, school, play
    case 'matahari': return <><circle {...i} cx="30" cy="30" r="13" fill={YEL} /><path {...i} d="M30 5V10M30 50V55M5 30H10M50 30H55M13 13L16 16M44 44L47 47M47 13L44 16M16 44L13 47" /></>;
    case 'bulan': return <><circle cx="30" cy="30" r="25" fill="#3c2a6b" /><path {...i} d="M36 12Q18 14 18 31T38 48Q28 40 28 30T36 12Z" fill={YEL} /></>;
    case 'tidur': return <><path {...i} d="M6 20V50M6 42H54V50M54 42V34Q54 28 46 28H22V42" fill={LILAC} /><rect {...i} x="9" y="30" width="13" height="10" rx="4" fill="#fff" /><path {...i} d="M36 8H46L36 18H46" strokeWidth="3" /></>;
    case 'sekolah': return <><path {...i} d="M8 54V28H52V54Z" fill={CREAM} /><path {...i} d="M4 28L30 10 56 28Z" fill={CORAL} /><path {...i} d="M25 54V42H35V54" fill={PURPLE} /><path {...i} d="M14 36H19M41 36H46" strokeWidth="6" stroke={BLUE} /></>;
    case 'rumah': return <><path {...i} d="M12 28V54H48V28" fill={CREAM} /><path {...i} d="M6 32L30 8 54 32Z" fill={CORAL} />{door}</>;
    case 'tulis': return <><path {...i} d="M10 8H42V52H10Z" fill="#fff" /><path {...i} d="M17 20H34M17 29H30" stroke={LILAC} /><path {...i} d="M52 20L32 44 26 47 28 40 47 16Z" fill={YEL} /></>;
    case 'buku': return <><path {...i} d="M6 14Q18 8 30 16 42 8 54 14V46Q42 40 30 48 18 40 6 46Z" fill="#fff" /><path {...i} d="M30 16V48M13 22Q19 20 24 23M36 23Q41 20 47 22" stroke={PURPLE} /></>;
    case 'lukis': return <><rect {...i} x="6" y="8" width="48" height="38" rx="4" fill="#fff" /><path d="M12 40L22 26 30 36 38 22 48 40Z" fill={LEAF} /><circle cx="17" cy="18" r="4" fill={CORAL} /><path {...i} d="M20 46L14 55M40 46L46 55" /></>;
    case 'bola': return <><circle {...i} cx="30" cy="30" r="22" fill={CORAL} /><path {...i} d="M10 22Q30 34 50 22M10 40Q30 28 50 40" stroke="#fff" /></>;
    case 'blok': return <><rect {...i} x="8" y="32" width="20" height="20" rx="3" fill={MINT} /><rect {...i} x="32" y="32" width="20" height="20" rx="3" fill={CORAL} /><rect {...i} x="20" y="10" width="20" height="20" rx="3" fill={YEL} /></>;
    case 'mainan': return <><rect {...i} x="14" y="20" width="32" height="24" rx="5" fill={BLUE} /><path {...i} d="M30 20V10M16 44V52M44 44V52M14 28H6M46 28H54" /><circle {...i} cx="30" cy="8" r="4" fill={CORAL} /><circle cx="23" cy="30" r="3.5" fill="#fff" /><circle cx="37" cy="30" r="3.5" fill="#fff" /><path {...i} d="M23 38H37" stroke="#fff" /></>;
    case 'belon': return <><path {...i} d="M30 42Q12 32 14 20 18 6 30 6T46 20Q48 32 30 42ZM30 42Q24 48 31 56" fill="none" /><path {...i} d="M30 41Q13 32 15 20 19 7 30 7T45 20Q47 32 30 41Z" fill={CORAL} /></>;
    case 'dram': return <><path {...i} d="M10 26V44Q30 56 50 44V26" fill={CORAL} /><ellipse {...i} cx="30" cy="26" rx="20" ry="8" fill={CREAM} /><path {...i} d="M14 8L28 24M46 8L32 24" strokeWidth="4.5" /></>;
    case 'buaian': return <><path {...i} d="M8 54L16 6H44L52 54M22 6V40M38 6V40" /><rect {...i} x="17" y="38" width="26" height="7" rx="3" fill={CORAL} /></>;
    case 'tablet': return <><rect {...i} x="10" y="6" width="40" height="48" rx="6" fill={PURPLE} /><rect x="15" y="12" width="30" height="34" rx="2" fill="#dff3fb" /><path {...i} d="M26 22L38 29 26 36Z" fill={CORAL} strokeWidth="2.5" /></>;
    case 'jam': return <><circle {...i} cx="30" cy="32" r="20" fill="#fff" /><path {...i} d="M30 20V32L39 37M14 10L8 17M46 10L52 17" /></>;
    // Food and money
    case 'makanan': return <><path {...i} d="M8 30H52Q50 52 30 52T8 30Z" fill={BLUE} /><path {...i} d="M12 30Q14 14 30 14T48 30Z" fill="#fff" /><circle cx="26" cy="22" r="4" fill={CORAL} /><circle cx="37" cy="24" r="3.5" fill={LEAF} /></>;
    case 'air': return <><path {...i} d="M14 10H46L42 52H18Z" fill="#fff" /><path d="M16.5 24Q24 19 30 24T43.5 24L41 50H19Z" fill={WATER} /><path {...i} d="M14 10H46L42 52H18Z" /></>;
    case 'gula': return <><circle {...i} cx="30" cy="30" r="13" fill={CORAL} /><path {...i} d="M18 24L6 14V30ZM42 36L54 46V30Z" fill={YEL} /><path {...i} d="M24 24Q34 28 32 40" stroke="#fff" /></>;
    case 'semut': return <><ellipse cx="16" cy="34" rx="9" ry="7" fill={INK} /><circle cx="29" cy="33" r="6" fill={INK} /><circle cx="42" cy="30" r="8" fill={INK} /><path {...i} d="M26 38L20 50M31 38L33 50M36 36L44 48M24 28L18 18M31 27L32 16M46 23L52 14M41 22L42 12" strokeWidth="3" /><circle cx="45" cy="29" r="2" fill="#fff" /></>;
    case 'duit': return <><circle {...i} cx="24" cy="32" r="17" fill={YEL} /><circle cx="24" cy="32" r="11" fill="none" stroke={WOOD} strokeWidth="3" /><path {...i} d="M36 14Q54 18 48 40" /></>;
    case 'tabung': return <><path {...i} d="M16 18H44V46Q44 54 36 54H24Q16 54 16 46Z" fill="#dff3fb" /><rect {...i} x="13" y="10" width="34" height="9" rx="3" fill={CORAL} /><path {...i} d="M25 14.5H35" /><circle {...i} cx="25" cy="44" r="6" strokeWidth="2.5" fill={YEL} /><circle {...i} cx="35" cy="40" r="6" strokeWidth="2.5" fill={YEL} /></>;
    case 'pinggan': return <><circle {...i} cx="30" cy="30" r="17" fill="#fff" /><circle {...i} cx="30" cy="30" r="9" strokeWidth="2.5" stroke={LILAC} /><path {...i} d="M6 12V24M6 24V50M54 12V50" /></>;
    case 'periuk': return <><path {...i} d="M10 26H50V46Q50 52 42 52H18Q10 52 10 46Z" fill={CORAL} /><path {...i} d="M6 26H54M4 34H10M50 34H56M22 18Q18 12 22 6M36 18Q32 12 36 6" /></>;
    case 'sup': return <><path {...i} d="M8 28H52Q50 50 30 50T8 28Z" fill={CORAL} /><ellipse {...i} cx="30" cy="28" rx="22" ry="6" fill={YEL} /><path {...i} d="M22 16Q18 11 22 6M36 16Q32 11 36 6" /></>;
    case 'lobak': return <><path {...i} d="M40 22Q46 32 32 42L10 54Q14 40 22 28T40 22Z" fill={PEACH} /><path {...i} d="M38 22Q34 10 40 6M41 22Q46 10 52 10M43 25Q52 22 56 26" stroke={LEAF} strokeWidth="5" /></>;
    case 'kuih': return <><path {...i} d="M14 20H46V48Q46 54 40 54H20Q14 54 14 48Z" fill="#dff3fb" /><rect {...i} x="12" y="8" width="36" height="12" rx="4" fill={CORAL} /><g fill={WOOD} stroke={INK} strokeWidth="2.5"><circle cx="24" cy="44" r="6" /><circle cx="37" cy="44" r="6" /><circle cx="30" cy="33" r="6" /></g></>;
    case 'aiskrim': return <><path {...i} d="M18 30L30 56 42 30Z" fill={WOOD} /><path {...i} d={wool(30, 20, 15, 13, 9)} fill="#f5a3bd" /></>;
    // At home and in the park
    case 'pintu': return <><rect {...i} x="14" y="6" width="32" height="48" rx="4" fill={CORAL} /><circle cx="39" cy="31" r="3" fill="#fff" /><path {...i} d="M20 13H40V24H20Z" strokeWidth="2.5" fill={CREAM} /></>;
    case 'selimut': return <><path {...i} d="M8 18Q30 6 52 18V50Q30 40 8 50Z" fill={LILAC} /><path {...i} d="M22 13V44M38 13V44M8 34Q30 24 52 34" strokeWidth="2.5" stroke="#fff" /></>;
    case 'kasut': return <><path {...i} d="M8 26H26Q30 36 44 38 54 40 54 48H8Z" fill={BLUE} /><path {...i} d="M6 49H55" strokeWidth="6" /><path {...i} d="M26 32L32 27M32 36L38 31" stroke="#fff" /></>;
    case 'kucing': return <><path {...i} d="M12 24L14 6 25 15H35L46 6 48 24Q52 50 30 50T12 24Z" fill={PEACH} /><path {...i} d="M18 29Q22 33 26 29M34 29Q38 33 42 29M27 37H33L30 40ZM30 40V43M6 34L15 36M54 34L45 36" strokeWidth="2.5" /></>;
    case 'arnab': return <><ellipse {...i} cx="22" cy="15" rx="6" ry="13" fill="#fff" /><ellipse {...i} cx="38" cy="15" rx="6" ry="13" fill="#fff" /><circle {...i} cx="30" cy="38" r="17" fill="#fff" /><circle cx="24" cy="35" r="2.6" fill={INK} /><circle cx="36" cy="35" r="2.6" fill={INK} /><path {...i} d="M27 42H33M30 42V46" strokeWidth="2.5" stroke={CORAL} /></>;
    case 'beruang': return <><circle {...i} cx="14" cy="15" r="7" fill={WOOD} /><circle {...i} cx="46" cy="15" r="7" fill={WOOD} /><circle {...i} cx="30" cy="31" r="22" fill={WOOD} /><ellipse cx="30" cy="38" rx="9" ry="7" fill={CREAM} /><circle cx="22" cy="27" r="3" fill={INK} /><circle cx="38" cy="27" r="3" fill={INK} /><ellipse cx="30" cy="36" rx="3.5" ry="2.5" fill={INK} /></>;
    case 'gajah': return <><path {...i} d="M16 18Q2 16 4 34 8 44 18 38M44 18Q58 16 56 34 52 44 42 38" fill="#8fbdf0" /><circle {...i} cx="30" cy="26" r="17" fill="#8fbdf0" /><path {...i} d="M30 32V44Q30 54 40 52" strokeWidth="12" /><path d="M30 32V44Q30 53 39 52" fill="none" stroke="#8fbdf0" strokeWidth="6" strokeLinecap="round" /><circle cx="23" cy="24" r="2.8" fill={INK} /><circle cx="37" cy="24" r="2.8" fill={INK} /></>;
    case 'kurakura': return <><circle {...i} cx="50" cy="32" r="7" fill={MINT} /><path {...i} d="M14 46V52M38 46V52" strokeWidth="7" /><path {...i} d="M6 44Q8 14 26 14T46 44Z" fill={LEAF} /><path {...i} d="M18 26L26 20 34 26V36H18Z" strokeWidth="2.5" /><circle cx="52" cy="30" r="1.8" fill={INK} /></>;
    case 'burung': return <><path {...i} d="M12 34Q12 16 30 16T48 30L56 28 50 38Q46 50 30 50T12 34Z" fill={YEL} /><path {...i} d="M20 34Q28 46 38 34Z" fill={PEACH} /><circle cx="40" cy="26" r="2.8" fill={INK} /><path {...i} d="M12 34L4 28" /></>;
    case 'sarang': return <><path {...i} d="M2 52Q30 44 58 54" strokeWidth="6" stroke="#8a5a3a" /><path {...i} d="M8 30H52Q50 48 30 48T8 30Z" fill={WOOD} /><g {...i} fill="#dff3fb"><ellipse cx="20" cy="27" rx="7" ry="9" /><ellipse cx="40" cy="27" rx="7" ry="9" /><ellipse cx="30" cy="25" rx="7" ry="9" /></g><path {...i} d="M12 36L48 42M14 43L46 35" strokeWidth="2.5" /></>;
    case 'telur': return <ellipse {...i} cx="30" cy="31" rx="17" ry="22" fill="#dff3fb" />;
    case 'teduh': return <><path {...i} d="M30 54V34" strokeWidth="9" /><path {...i} d={wool(30, 22, 23, 17, 11)} fill={LEAF} /></>;
    case 'angin': return <path {...i} d="M6 22H38Q48 22 46 13 40 8 36 14M6 32H50M6 42H34Q42 42 40 50 35 54 32 49" stroke={BLUE} strokeWidth="5" />;
    case 'reben': return <><path {...i} d="M12 52L24 30" strokeWidth="5" /><path {...i} d="M24 30Q30 8 38 20T52 14M24 30Q38 24 42 36T56 38" stroke={CORAL} strokeWidth="6" /></>;
    // Malaysia
    case 'wau': return <><path {...i} d="M30 4L36 14Q56 16 56 26 44 26 32 30V38H28V30Q16 26 4 26 4 16 24 14Z" fill={CORAL} /><path {...i} d="M12 36Q30 60 48 36 44 56 30 56T12 36Z" fill={YEL} /><circle cx="30" cy="21" r="4" fill="#fff" /></>;
    case 'sape': return <><path {...i} d="M26 28L30 4 36 28Z" fill={WOOD} /><path {...i} d="M18 26H42Q40 40 44 54H16Q20 40 18 26Z" fill={WOOD} /><path {...i} d="M27 12V48M32 12V48" strokeWidth="1.8" stroke="#fff" /><path {...i} d="M36 34Q42 38 38 46M24 34Q18 38 22 46" strokeWidth="2.5" stroke={CORAL} /></>;
    case 'singa': return <><path {...i} d={wool(30, 30, 25, 24, 14)} fill={CORAL} /><circle {...i} cx="30" cy="31" r="16" fill={YEL} /><circle {...i} cx="22" cy="26" r="5" fill="#fff" /><circle {...i} cx="38" cy="26" r="5" fill="#fff" /><circle cx="22" cy="26" r="2" fill={INK} /><circle cx="38" cy="26" r="2" fill={INK} /><path {...i} d="M20 36H40Q38 46 30 46T20 36Z" fill="#fff" /><circle {...i} cx="30" cy="10" r="5" fill={MINT} /></>;
    case 'kolam': return <><circle {...i} cx="30" cy="30" r="25" fill="#fff" />{[0, 60, 120, 180, 240, 300].map((a, n) => <path {...i} key={a} d="M30 30Q20 18 30 8 40 18 30 30Z" transform={`rotate(${a} 30 30)`} strokeWidth="2.5" fill={[CORAL, YEL, MINT, PURPLE, PEACH, BLUE][n]} />)}<circle {...i} cx="30" cy="30" r="4" fill="#fff" strokeWidth="2.5" /></>;
    case 'masjid': return <>{house}<path {...i} d="M18 30Q18 14 30 11 42 14 42 30Z" fill={LEAF} /><path {...i} d="M30 11V6M6 54V20L9 14 12 20V54M48 54V20L51 14 54 20V54" fill={CREAM} />{door}</>;
    case 'tokong': return <>{house}<path {...i} d="M4 32Q12 28 14 20H46Q48 28 56 32ZM12 20Q18 16 20 9H40Q42 16 48 20Z" fill={CORAL} />{door}</>;
    case 'kuil': return <>{house}<path {...i} d="M14 30L20 8H40L46 30Z" fill={PEACH} /><path {...i} d="M17 22H43M19 15H41M30 8V4" />{door}</>;
    case 'gereja': return <>{house}<path {...i} d="M6 32L30 16 54 32Z" fill={BLUE} /><path {...i} d="M30 16V3M25 7H35" />{door}</>;
    case 'gurdwara': return <>{house}<path {...i} d="M20 30Q14 20 30 10 46 20 40 30Z" fill={YEL} /><path {...i} d="M8 30Q6 24 13 20 20 24 18 30ZM42 30Q40 24 47 20 54 24 52 30ZM30 10V5" fill={YEL} />{door}</>;
    case 'perca1': return patch(CORAL, <path d="M30 18L42 30 30 42 18 30Z" fill="#fff" />);
    case 'perca2': return patch(YEL, <circle cx="30" cy="30" r="10" fill={PURPLE} />);
    case 'perca3': return patch(BLUE, <path d="M20 38Q20 20 30 20T40 38Z" fill={YEL} />);
    case 'perca4': return patch(LEAF, <path {...i} d="M18 24L24 34 30 24 36 34 42 24M18 34L24 44" stroke="#fff" />);
    case 'perca5': return patch(PURPLE, <path {...i} d="M30 18V42M18 30H42M22 22L38 38M38 22L22 38" stroke={YEL} />);
    case 'perca6': return patch(PEACH, <path {...i} d="M20 40V20L30 30 40 20V40" stroke={PURPLE} />);
    default: return null;
  }
}
/** Every thing the data may name; the tests check that each has a drawing. */
export function Thing({ id, className = 'pg-icon' }: { id: string; className?: string }) {
  if (isWho(id)) return <svg viewBox="-6 -4 152 166" className={className} aria-hidden="true"><Fluff who={id} /></svg>;
  return <svg viewBox="0 0 60 60" className={className} aria-hidden="true">{draw(id)}</svg>;
}
const InScene = ({ id, x, y, s, turn = 0 }: { id: string; x: number; y: number; s: number; turn?: number }) => <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>{isWho(id) ? <g transform="scale(.42) translate(-70 -82)"><Fluff who={id} /></g> : <g transform="translate(-30 -30)">{draw(id)}</g>}</g>;
const At = ({ x, s = 1.1, ...p }: { x: number; s?: number } & Parameters<typeof Fluff>[0]) => <g transform={`translate(${x} 286) scale(${s}) translate(-70 -156)`}><Fluff {...p} /></g>;

const wall: Record<DayPlaceId, { sky: string; floor: string; extra: React.ReactNode }> = {
  cermin: { sky: '#fde3cf', floor: '#c99a78', extra: <><ellipse {...i} cx="60" cy="70" rx="34" ry="46" fill="#dff3fb" /><path d="M46 84L70 46" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><ellipse {...i} cx="545" cy="64" rx="26" ry="36" fill="#dff3fb" /></> },
  rumah: { sky: '#fbd9dc', floor: '#d9a877', extra: <><rect {...i} x="28" y="34" width="84" height="74" rx="8" fill="#dff3fb" /><path {...i} d="M70 34V108M28 71H112" /><path d="M0 14H600" stroke="#fff" strokeWidth="4" strokeDasharray="12 10" /></> },
  taman: { sky: '#cfeafa', floor: '#8ad0ae', extra: <><path d={wool(80, 56, 44, 20, 13)} fill="#fff" /><path d={wool(520, 44, 38, 17, 12)} fill="#fff" /><path d="M0 284Q150 214 320 262T600 250V320H0Z" fill="#a9dfc6" /></> },
  dataran: { sky: '#e9defc', floor: '#d8b98f', extra: <><path {...i} d="M0 26Q150 62 300 26T600 26" />{[40, 110, 180, 250, 330, 400, 470, 545].map((x, n) => <path {...i} key={x} d={`M${x} ${n % 4 === 0 || n % 4 === 3 ? 34 : 42}h30l-15 26z`} fill={[CORAL, YEL, MINT, BLUE][n % 4]} strokeWidth="2.5" />)}</> },
};
/** Moli, a friend and one thing between them. What the child picks changes the thing, the faces and what flies about. */
export function DayScene({ place, situation, now }: { place: DayPlaceId; situation: DaySituation; now?: DayChoice }) {
  const { sky, floor, extra } = wall[place], bad = !!now && !now.good, mid = now?.show ?? situation.pic;
  return <svg viewBox="0 0 600 320" className="pg-pic" data-now={now?.id ?? 'mula'} aria-hidden="true">
    <rect width="600" height="282" fill={sky} />{extra}<rect y="280" width="600" height="40" fill={floor} /><path {...i} d="M0 281H600" strokeWidth="4" />
    <At x={situation.friend ? 130 : 170} mood={!now ? 'tenang' : bad ? 'pening' : 'senang'} wave={!!now?.good} fluff={now?.good ? 4 : 2} />
    {situation.friend && <At x={478} who={situation.friend as Who} mood={now?.good ? 'senang' : bad ? 'terkejut' : situation.mood ?? 'senang'} wave={!!now?.good} />}
    {now?.good && <circle cx={situation.friend ? 304 : 390} cy="176" r="92" fill="#fff" opacity=".6" />}
    <InScene id={mid} x={situation.friend ? 304 : 390} y={now?.good ? 176 : 196} s={2.5} turn={bad ? -11 : 0} />
    {now?.good && <>{[[214, 96], [398, 92], [306, 56]].map(([x, y]) => <InScene key={x} id="bintang" x={situation.friend ? x : x + 86} y={y} s={0.55} />)}</>}
    {bad && <path {...i} d={situation.friend ? 'M224 96l-16-18M304 88V62M386 96l16-18' : 'M310 96l-16-18M390 88V62M472 96l16-18'} strokeWidth="6" stroke={CORAL} />}
  </svg>;
}
/** The shop's mirror, holding the child's own colour and favourite thing. */
export function MirrorArt({ coat, like }: { coat?: string; like?: string }) {
  return <svg viewBox="0 0 300 260" className="pg-pic pg-mirror" aria-hidden="true"><rect width="300" height="260" fill="#fde3cf" /><path {...i} d="M96 250L112 214H188L204 250Z" fill={PURPLE} /><path {...i} d={wool(150, 118, 118, 108, 30)} fill={PEACH} /><ellipse {...i} cx="150" cy="118" rx="96" ry="88" fill="#dff3fb" />
    <g transform="translate(150 194) scale(.92) translate(-70 -156)"><Fluff coat={coat} fluff={coat && like ? 3 : 1} wave={!!like} /></g>
    {like && <InScene id={like} x={216} y={80} s={0.95} />}</svg>;
}
