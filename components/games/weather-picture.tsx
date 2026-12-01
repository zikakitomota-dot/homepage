import type { WeatherVisual } from '@/lib/games/weather-explorer';

// Original inline vector drawings; the written clue carries equivalent evidence.
export function WeatherPicture({kind,className='h-28 w-28'}:{kind:WeatherVisual;className?:string}){
  const sun=<g><circle cx="48" cy="43" r="17" fill="#f4da8c"/><path d="M48 16v-8m0 62v8M21 43h-9m72 0h-9M29 24l-6-6m44 44 6 6M29 62l-6 6m44-44 6-6"/></g>;
  const cloud=<path d="M26 66c-18 0-18-26 0-27 1-21 31-25 39-7 18-8 33 6 27 20-2 9-9 14-20 14Z" fill="#e4ece7"/>;
  let drawing:React.ReactNode;
  switch(kind){
    case 'sunny':drawing=sun;break;
    case 'partly-cloudy':drawing=<>{sun}{cloud}</>;break;
    case 'cloudy':drawing=cloud;break;
    case 'rainy':drawing=<>{cloud}<path d="m33 77-5 10m26-10-5 10m26-10-5 10"/></>;break;
    case 'windy':drawing=<><path d="M12 39h66c20 0 16-24 2-18M10 53h82M21 68h48c22 0 19 24 3 18"/><path d="m16 20 9 5-8 5M92 77l-7-4 1 9"/></>;break;
    case 'foggy':drawing=<>{cloud}<path d="M9 75h80M22 85h79M6 95h80M30 57h70" strokeDasharray="15 6"/></>;break;
    case 'snowy':drawing=<>{cloud}{[33,60,85].map(x=><g key={x} transform={'translate('+x+' 85)'}><path d="M0-9V9m-8-14L8 5M-8 5 8-5"/></g>)}</>;break;
    case 'thunderstorm':drawing=<>{cloud}<path d="M53 68 41 86h14l-7 20 28-29H60l7-9" fill="#f4da8c"/></>;break;
    case 'hot':case 'cold':drawing=<><path d="M45 74V24a10 10 0 0 1 20 0v50a18 18 0 1 1-20 0Z" fill="#fff"/><path d={'M55 86V'+(kind==='hot'?'30':'65')} strokeWidth="8"/><circle cx="55" cy="87" r="8" fill="currentColor"/><path d="M77 30h12m-12 18h8m-8 18h12"/><text x="12" y="22" stroke="none" fill="currentColor" fontSize="16">{kind==='hot'?'HIGH':'LOW'}</text></>;break;
    case 'raincoat':case 'jacket':case 'shirt':drawing=<><path d="m36 24-22 20 14 17 9-8v46h43V53l10 8 14-17-24-20-22 10Z" fill={kind==='raincoat'?'#f4da8c':'#e4ece7'}/>{kind!=='shirt'&&<path d="M58 35v63m-12-75q12-26 24 0M43 75h8m15 0h8"/>}</>;break;
    case 'umbrella':drawing=<><path d="M10 53a48 42 0 0 1 96 0q-12-12-24 0-12-12-24 0-12-12-24 0-12-12-24 0Z" fill="#e4ece7"/><path d="M58 13v76q0 18-14 11"/></>;break;
    case 'boots':drawing=<><path d="M19 28h25v41l14 7v17H13V77l6-8ZM65 28h24v41l16 7v17H61V77l4-8Z" fill="#e4ece7"/><path d="M18 39h25m22 0h23M13 86h45m3 0h44"/></>;break;
    case 'sunhat':drawing=<><path d="M32 63 40 32h36l9 31" fill="#f4da8c"/><ellipse cx="58" cy="68" rx="49" ry="13" fill="#f4da8c"/><path d="M37 48h43"/></>;break;
    case 'water':drawing=<><path d="M44 13h28v14H44Z"/><path d="M44 27 34 39v62h48V39L72 27Z" fill="#e4ece7"/><path d="M35 58h46M35 88h46M52 65c-15 17 10 20 0 0Z"/></>;break;
    case 'gloves':drawing=<><path d="M24 99V63L12 49q-2-10 8-8l9 11V25q6-12 12 0v23-31q7-10 12 0v32-26q8-9 12 1v29-21q9-8 12 3v37l-8 27Z" fill="#e4ece7"/><path d="M25 86h46"/></>;break;
    case 'scarf':drawing=<><path d="M27 23h61v25H67v54H43V48H27Z" fill="#e4ece7"/><path d="M30 35h55M48 54h14M48 68h14M48 82h14m-17 20v8m9-8v8m9-8v8"/></>;break;
    case 'sandals':drawing=<><ellipse cx="58" cy="62" rx="24" ry="43" fill="#f4da8c"/><path d="m38 37 20 29 20-29M58 66v15"/></>;break;
    case 'shelter':drawing=<><path d="m13 44 45-29 45 29v59H13Z" fill="#e4ece7"/><path d="M45 103V65h25v38M25 47h16v12H25m49-12h16v12H74"/></>;break;
  }
  return <svg viewBox="0 0 116 116" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawing}</svg>;
}
