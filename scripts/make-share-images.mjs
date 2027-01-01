// Makes the 1200x630 share images (the picture shown when a link is posted on WhatsApp, Facebook,
// Telegram ...). One per site section, in the Paper Cut-outs look, using real screenshots or a
// drawn icon. Needs Chrome. Run: node scripts/make-share-images.mjs (add a name, like games-math, to make only that one)
// Output: public/images/share/<section>.png. lib/share-images.ts maps each page to its section's image.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';

const root = resolve('.');
const fileUrl = (p) => pathToFileURL(resolve(root, p)).href;
const fonts = {
  display: fileUrl('health/node_modules/@fontsource/dynapuff/files/dynapuff-latin-700-normal.woff2'),
  body: fileUrl('health/node_modules/@fontsource/work-sans/files/work-sans-latin-500-normal.woff2'),
};

// Lucide icon paths, read from the installed package so the icons match the ones on the site.
function icon(name) {
  const src = readFileSync(resolve(root, `node_modules/lucide-react/dist/esm/icons/${name}.js`), 'utf8');
  const start = src.indexOf('createLucideIcon(');
  const arr = src.slice(src.indexOf(',', start) + 1, src.lastIndexOf(');'));
  const nodes = Function(`return ${arr}`)();
  const inner = nodes.map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).filter(([k]) => k !== 'key').map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('');
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

const cards = [
  { out: 'public/images/share/site.png', title: 'Games for kids.<br>Tools for <em style="white-space:nowrap">grown-ups.</em>', size: 58, sub: 'Free learning games, printables and everyday calculators', shot: 'public/images/previews/memory-match.webp', alt: 'Zalea Studio: free learning games for kids and everyday tools for grown-ups' },
  { out: 'public/images/share/games.png', title: 'Free learning games for kids', sub: 'English, Maths, Science, Geography, Logic and Life Skills', shot: 'public/images/previews/memory-match.webp', alt: 'Free learning games for kids from Zalea Studio' },
  { out: 'public/images/share/games-math.png', title: 'Free Maths games for kids', sub: 'Adding, taking away, number sense and shapes', icon: 'shapes', color: '#c2185b', alt: 'Free Maths games for kids from Zalea Studio' },
  { out: 'public/images/share/games-science.png', title: 'Free Science games for kids', sub: 'Habitats, living things, the five senses and weather', icon: 'leaf', color: '#2f6b4f', alt: 'Free Science games for kids from Zalea Studio' },
  { out: 'public/images/share/games-geography.png', title: 'Free Geography games for kids', sub: 'Continents, oceans, flags and famous landmarks', icon: 'globe', color: '#0369a1', alt: 'Free Geography games for kids from Zalea Studio' },
  { out: 'public/images/share/games-logic.png', title: 'Free logic and brain games', sub: 'Spot the pattern and find the matching pairs', icon: 'puzzle', color: '#6b21a8', alt: 'Free logic and brain games for kids from Zalea Studio' },
  { out: 'public/images/share/games-life-skills.png', title: 'Free life skills games', sub: 'Count money and read the time', icon: 'coins', color: '#b45309', alt: 'Free life skills games for kids from Zalea Studio' },
  { out: 'public/images/share/games-art-music.png', title: 'Free art and music games', sub: 'Mix colours, paint pictures and copy a beat', icon: 'palette', color: '#a3184a', alt: 'Free art and music games for kids from Zalea Studio' },
  { out: 'public/images/share/finance.png', title: 'Everyday money calculators', sub: 'Unit price, discounts, split bills, savings goals and fuel', shot: 'public/images/previews/unit-price-calculator.webp', alt: 'Free everyday money calculators from Zalea Studio' },
  { out: 'public/images/share/work-time.png', title: 'Work &amp; time calculators', sub: 'Work hours, overtime, business days and pay', shot: 'public/images/previews/work-hours-calculator.webp', alt: 'Free work and time calculators from Zalea Studio' },
  { out: 'public/images/share/education.png', title: 'Grade calculators', sub: 'Test grades, weighted grades, final exam targets and GPA', shot: 'public/images/previews/grade-calculator.webp', alt: 'Free grade calculators from Zalea Studio' },
  { out: 'public/images/share/math.png', title: 'Maths calculators that show the working', sub: 'Percentages, fractions, ratios, averages and more', shot: 'public/images/previews/percentage-calculator.webp', alt: 'Free maths calculators from Zalea Studio' },
  { out: 'public/images/share/freebies.png', title: 'Free printables &amp; downloads', sub: 'Planners, trackers and early-learning packs, A4 and US Letter', fan: ['study-planner', 'numbers-1-10-activity-pack', 'savings-goal-tracker'], alt: 'Free printables and downloads from Zalea Studio' },
  { out: 'public/images/share/worksheets.png', title: 'Make a worksheet in a minute', sub: 'Maths and English, printed with an answer key', shot: 'public/images/previews/worksheet.webp', alt: 'Zalea Studio Worksheet Studio' },
  { out: 'public/images/share/guides.png', title: 'Practical guides', sub: 'Savings goals, fair bill splits, percentages and early writing', icon: 'book-open', color: '#a3361a', alt: 'Practical guides from Zalea Studio' },
  { out: 'public/images/share/resources.png', title: 'Find a game, worksheet or calculator', sub: 'Search everything free on Zalea Studio', icon: 'search', color: '#1d6e6a', alt: 'Zalea Studio Resource Finder' },
  { out: 'public/images/share/learning.png', title: 'Bahasa Melayu Tahun 1', sub: 'Aktiviti mendengar dan bertutur, percuma dan tanpa akaun', icon: 'ear', color: '#a3361a', lang: 'ms', alt: 'Aktiviti Bahasa Melayu Tahun 1 daripada Zalea Studio' },
  { out: 'public/images/share/learning-matematik.png', title: 'Matematik Tahun 1', sub: 'Pulau Nombor: tambah dan tolak hingga 30 sambil bermain, percuma', icon: 'bus', color: '#e0a400', lang: 'ms', alt: 'Pulau Nombor: Matematik Tahun 1 daripada Zalea Studio' },
  { out: 'public/images/share/health.png', title: 'Health &amp; fitness calculators', sub: 'BMI, BMR, TDEE and more, worked out on your device', shot: 'public/images/previews/bmi-calculator.webp', alt: null },
];

const css = `
@font-face { font-family: Display; src: url(${fonts.display}); font-weight: 700; }
@font-face { font-family: Body; src: url(${fonts.body}); font-weight: 500; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; background: #f6e9d7; font-family: Body; color: #1b2a3a; position: relative; }
.blob { position: absolute; border-radius: 58% 42% 55% 45% / 48% 60% 40% 52%; }
.b1 { left: -90px; top: -70px; width: 330px; height: 290px; background: #f4b63f; opacity: .8; }
.b2 { right: -80px; bottom: -110px; width: 360px; height: 300px; background: #e2552d; opacity: .5; border-radius: 45% 55% 60% 40% / 55% 45% 55% 45%; }
.text { position: absolute; left: 72px; top: 0; bottom: 0; width: 560px; display: flex; flex-direction: column; justify-content: center; }
h1 { font-family: Display; font-weight: 700; font-size: 66px; line-height: 1.04; }
h1 em { font-style: normal; color: #a3361a; }
p { margin-top: 22px; font-size: 28px; line-height: 1.35; color: #45505c; }
.brand { position: absolute; left: 72px; bottom: 44px; font-family: Display; font-size: 30px; }
.brand span { font-family: Body; font-size: 22px; color: #45505c; margin-left: 12px; }
.art { position: absolute; right: 56px; top: 50%; transform: translateY(-50%); width: 500px; }
.shot { padding: 12px; background: #fff; border-radius: 18px 22px 16px 24px; box-shadow: 10px 12px 0 rgba(27,42,58,.14); transform: rotate(2.5deg); }
.shot img { display: block; width: 100%; max-height: 400px; object-fit: cover; object-position: top left; border-radius: 10px; }
.tape { position: absolute; top: -14px; left: 50%; width: 110px; height: 30px; transform: translateX(-50%) rotate(-3deg); background: #f4b63f; opacity: .9; border-radius: 3px; z-index: 1; }
.icon { width: 360px; height: 330px; margin-left: 90px; display: flex; align-items: center; justify-content: center; border-radius: 46% 54% 42% 58% / 55% 45% 55% 45%; color: #fff; box-shadow: 12px 14px 0 rgba(27,42,58,.14); }
.icon svg { width: 190px; height: 190px; }
.fan { position: relative; height: 470px; }
.fan img { position: absolute; width: 230px; padding: 6px; background: #fff; border-radius: 6px; box-shadow: 8px 10px 0 rgba(27,42,58,.14); }
.fan img:nth-child(1) { left: 0; top: 40px; transform: rotate(-9deg); }
.fan img:nth-child(2) { left: 135px; top: 0; transform: rotate(-1deg); z-index: 1; }
.fan img:nth-child(3) { left: 270px; top: 50px; transform: rotate(8deg); }
`;

function html(card) {
  let art = '';
  if (card.shot) art = `<div class="art"><div class="shot"><div class="tape"></div><img src="${fileUrl(card.shot)}"></div></div>`;
  if (card.icon) art = `<div class="art"><div class="icon" style="background:${card.color}">${icon(card.icon)}</div></div>`;
  if (card.fan) art = `<div class="art"><div class="fan">${card.fan.map((s) => `<img src="${fileUrl(`public/images/printables/${s}.webp`)}">`).join('')}</div></div>`;
  return `<!doctype html><html lang="${card.lang ?? 'en'}"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="blob b1"></div><div class="blob b2"></div>
<div class="text"><h1${card.size ? ` style="font-size:${card.size}px"` : ""}>${card.title}</h1><p>${card.sub}</p></div>${art}
<div class="brand">Zalea Studio<span>zaleastudio.com</span></div></body></html>`;
}

const port = 9235;
const profile = mkdtempSync(join(tmpdir(), 'zalea-share-'));
const chrome = spawn(process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--no-first-run', '--allow-file-access-from-files', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 60 && !targets; i += 1) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { await sleep(100); } }
const work = mkdtempSync(join(tmpdir(), 'zalea-share-html-'));
try {
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0; const pending = new Map();
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
  const send = (method, params = {}) => new Promise((r) => { id += 1; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  const only = process.argv[2];
  for (const card of cards.filter(({ out }) => !only || out.endsWith(`/${only}.png`))) {
    const file = join(work, 'card.html');
    writeFileSync(file, html(card));
    await send('Page.navigate', { url: pathToFileURL(file).href });
    await sleep(1200);
    const { result } = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
    mkdirSync(dirname(resolve(root, card.out)), { recursive: true });
    writeFileSync(resolve(root, card.out), Buffer.from(result.data, 'base64'));
    console.log('saved', card.out);
  }
  // English games keep their existing artwork (public/images/english-games-social.png), re-saved
  // through Chrome: the original file had a damaged compressed block that browsers tolerate but
  // the Next.js build and some apps reject.
  if (!only) {
  const file = join(work, 'english.html');
  writeFileSync(file, `<!doctype html><body style="margin:0"><img src="${fileUrl('public/images/english-games-social.png')}" style="display:block;width:1200px;height:630px">`);
  await send('Page.navigate', { url: pathToFileURL(file).href });
  await sleep(1200);
  const { result } = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
  writeFileSync(resolve(root, 'public/images/english-games-social.png'), Buffer.from(result.data, 'base64'));
  console.log('re-saved public/images/english-games-social.png');
  }
  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  try { rmSync(profile, { recursive: true, force: true }); rmSync(work, { recursive: true, force: true }); } catch { /* Chrome may still hold files briefly */ }
}
