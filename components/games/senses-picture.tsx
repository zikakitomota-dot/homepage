import type { SensesVisual } from '@/lib/games/five-senses';

// Locally authored outlines. Pictures decorate a written observation; none is a hidden test.
export function SensesPicture({kind,className='h-28 w-28',label}:{kind:SensesVisual;className?:string;label?:string}) {
  return <svg viewBox="0 0 120 120" className={className} role={label?'img':undefined} aria-label={label} aria-hidden={label?undefined:true} focusable="false" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    {kind==='sight'&&<><path d="M12 60Q60 9 108 60Q60 111 12 60Z" /><circle cx="60" cy="60" r="17" /><circle cx="60" cy="60" r="5" fill="currentColor" /></>}
    {kind==='hearing'&&<><path d="M31 44C30 10 89 8 90 46C92 68 70 72 65 91C61 111 34 108 35 88" /><path d="M46 45C44 26 74 25 75 45C77 58 59 59 58 75M43 62Q56 52 63 63" /></>}
    {kind==='smell'&&<><path d="M62 15L41 70Q26 91 48 91Q59 103 73 90Q92 89 81 74" /><path d="M45 84Q48 74 56 85M66 85Q74 74 79 85" /></>}
    {kind==='taste'&&<><path d="M19 41Q60 19 101 41Q89 62 60 64Q32 61 19 41Z" /><path d="M41 51V83Q60 113 80 83V51M60 63V83" fill="#fce7dc" /></>}
    {kind==='touch'&&<path d="M36 101L17 69Q12 56 24 56L40 72V30Q40 16 49 22V56V16Q49 7 58 14V55V20Q60 11 68 20V57V32Q70 20 78 31V70L91 56Q104 52 97 68L80 101Z" />}
    {kind==='kite'&&<><path d="M60 12L96 46L60 83L24 46Z" fill="#edf3e7" /><path d="M60 12V83M24 46H96M60 83Q42 97 64 107M50 96L40 91L43 102" /></>}
    {kind==='bell'&&<><path d="M28 83H92L83 66V45Q60 12 37 45V66Z" fill="#edf3e7" /><path d="M51 94Q60 104 69 94M60 20V13M16 42L9 35M104 42L111 35" /></>}
    {kind==='flower'&&<><path d="M60 65V108M60 87Q34 85 29 69Q55 69 60 87" /><g fill="#edf3e7"><ellipse cx="60" cy="29" rx="12" ry="20" /><ellipse cx="81" cy="48" rx="20" ry="12" /><ellipse cx="72" cy="69" rx="12" ry="17" /><ellipse cx="46" cy="69" rx="12" ry="17" /><ellipse cx="38" cy="48" rx="20" ry="12" /></g><circle cx="60" cy="48" r="12" fill="white" /></>}
    {kind==='lemon'&&<><path d="M20 70Q18 30 65 27L84 20L91 36Q111 82 61 95L39 100L32 86Z" fill="#fff5d6" /><path d="M78 25Q76 9 103 11Q103 28 87 31M35 59l2-3M51 76l2-3M69 46l2-3M79 67l2-3" /></>}
    {kind==='drum'&&<><ellipse cx="60" cy="45" rx="38" ry="14" fill="#edf3e7" /><path d="M22 45V90Q60 116 98 90V45M30 60L45 99L60 62L76 99L92 60M28 10L66 39M92 10L54 39" /></>}
    {kind==='rock'&&<><path d="M14 82L25 48L47 35L74 29L101 60L107 85L73 100L38 99Z" fill="#edf3e7" /><path d="M32 72l8-10 8 4M62 46l10-5 8 9M66 82l12-10M30 88h12" /></>}
    {kind==='fabric'&&<><path d="M22 20L100 28L94 99L15 88Z" fill="#edf3e7" /><path d="M28 36Q42 23 56 38T89 42M25 53Q40 40 55 55T88 59M22 71Q40 57 56 72T86 76M18 89L15 99M31 91L29 103M47 93L45 105M65 96L63 108M81 98L79 110" /></>}
    {kind==='cloud'&&<><path d="M27 72Q3 61 23 42Q23 18 48 26Q73 5 86 31Q113 29 111 55Q110 74 88 74Z" fill="#edf3e7" /><path d="M46 85L34 102M70 85L58 105M93 84L83 102" /></>}
    {kind==='bottle'&&<><path d="M44 15H76V34L90 49V103H30V49L44 34Z" fill="#edf3e7" /><path d="M44 25H76M51 58Q61 47 70 58Q75 69 61 75V81M61 91h.01" /></>}
    {kind==='tray'&&<><path d="M15 61H105L93 99H27Z" fill="#edf3e7" /><path d="M27 75H93M37 45Q25 34 38 19M62 45Q50 34 63 19M87 45Q75 34 88 19" /></>}
    {kind==='bird'&&<><path d="M20 83L30 45L49 63Q63 26 87 40L105 50L90 56Q91 86 64 88Z" fill="#edf3e7" /><path d="M42 72Q61 51 70 65M62 88V104M75 88V104M78 46h.01" /></>}
    {kind==='rain'&&<><path d="M17 38L60 12L103 38M28 38V77H92V38M46 77V49H73V77" /><path d="M19 91l-6 14M43 91l-6 14M67 91l-6 14M91 91l-6 14M112 91l-6 14" /></>}
    {kind==='book'&&<><path d="M60 30Q36 13 13 25V93Q37 82 60 101Q83 82 107 93V25Q83 13 60 30Z" fill="#edf3e7" /><path d="M60 30V101M25 41l22 4M25 55l22 4M73 46l22-4M73 61l22-4" /></>}
    {kind==='ball'&&<><circle cx="60" cy="60" r="44" fill="#edf3e7" /><path d="M30 28Q62 55 30 91M50 17Q85 56 50 103M75 19Q110 59 75 101" /></>}
  </svg>;
}
