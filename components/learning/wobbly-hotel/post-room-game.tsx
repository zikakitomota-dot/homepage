'use client';

import { useEffect, useRef, useState } from 'react';
import { emptyPostTally, postSegments, recordPost } from '@/lib/learning/wobbly-hotel';
import { aboutMe, createPostDay, envelopeLines, FAR, isCapital, letters, roundClip, segmentOfRound, strips, trace, typedSentence, type LetterId, type Point, type PostRound } from '@/lib/learning/post-room';
import { steadyTouch } from '@/lib/steady-touch';
import { INK, ItemArt, RED, Tuppy, YELLOW } from './art';
import { RoomShell, type RoundTools } from './room-shell';

type Of<K extends PostRound['kind']> = Extract<PostRound, { kind: K }>;
type P<K extends PostRound['kind']> = { round: Of<K>; tools: RoundTools };

/** Post Room: the fourth Wobbly Hotel room (4.0 Writing Skill). */
export function PostRoomGame() {
  return <RoomShell name="Post Room" intro="Write, stamp and post!" label="Post jobs" segments={postSegments} empty={emptyPostTally} create={() => createPostDay()} segmentOf={segmentOfRound} record={recordPost}>
    {(round, tools) => round.kind === 'letters' ? <Letters round={round} tools={tools} />
      : round.kind === 'names' ? <Names round={round} tools={tools} />
        : round.kind === 'spelling' ? <Spelling round={round} tools={tools} />
          : round.kind === 'messages' ? <Messages round={round} tools={tools} /> : <AboutMe tools={tools} />}
  </RoomShell>;
}

/** Points along a stroke, close enough together for the ink to follow a finger. */
function points(d: string): Point[] {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  const long = path.getTotalLength(), n = Math.max(4, Math.round(long / 4));
  return Array.from({ length: n + 1 }, (_, i) => { const { x, y } = path.getPointAtLength((long * i) / n); return { x, y }; });
}

function Letters({ round, tools }: P<'letters'>) {
  const { right, slips, slip, win, line, done } = tools;
  const strokes = letters[round.letter as LetterId];
  const [paths] = useState(() => strokes.map(points));
  const [stroke, setStroke] = useState(0);
  const [at, setAt] = useState(-1);
  const [blot, setBlot] = useState<Point | null>(null);
  const [helped, setHelped] = useState(false);
  const last = useRef<Point | null>(null);
  // Fingers move faster than the page redraws, so the point reached is also kept here.
  const reached = useRef(-1);
  const sheet = useRef<SVGSVGElement>(null);
  const path = paths[stroke];

  const finishStroke = (wasHelped = helped) => {
    last.current = null; reached.current = -1;
    if (stroke + 1 < paths.length) { setStroke(stroke + 1); setAt(-1); return; }
    setAt(path.length - 1);
    win({ counted: !wasHelped });
  };
  const place = (e: { clientX: number; clientY: number }): Point => {
    const box = sheet.current!.getBoundingClientRect();
    return { x: ((e.clientX - box.left) / box.width) * 100, y: ((e.clientY - box.top) / box.height) * 124 };
  };
  const draw = (from: Point, to: Point) => {
    const now = trace(path, reached.current, from, to);
    if (now.at >= path.length - 1) { finishStroke(); return; }
    reached.current = now.at; setAt(now.at);
    if (now.blot) { last.current = null; setBlot(to); slip(true); return; }
    last.current = to;
  };
  const down = (e: React.PointerEvent) => {
    steadyTouch(e);
    if (right) return;
    const p = place(e), start = path[Math.min(reached.current + 1, path.length - 1)];
    // Drawing starts at the pencil. A tap anywhere else does nothing.
    if (Math.hypot(p.x - start.x, p.y - start.y) > FAR) return;
    sheet.current?.setPointerCapture(e.pointerId);
    setBlot(null);
    draw(p, p);
  };
  // Browsers bundle quick moves into one event. Every point counts, or a fast curve would be cut short.
  const move = (e: React.PointerEvent) => {
    const all = e.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const p of all.length ? all : [e]) if (last.current && !right) draw(last.current, place(p));
  };
  const up = () => { last.current = null; };

  const pen = path[Math.max(0, at)], ahead = path[Math.min(Math.max(0, at) + 4, path.length - 1)];
  const lean = (Math.atan2(ahead.y - pen.y, ahead.x - pen.x) * 180) / Math.PI;
  const name = `${isCapital(round.letter) ? 'big' : 'small'} ${round.letter}`;
  return <>
    <div className="wh-kitchen">
      {line(right ? `You made a ${name}!` : blot ? 'Splat! Go back to the yellow dot.' : at < 0 && !stroke ? `Trace the ${name}. Start at the yellow dot.` : 'Follow the arrow.')}
      <svg ref={sheet} viewBox="0 0 100 124" className="wh-sheet" role="img" aria-label={`The letter ${name}. ${right ? 'Done' : `Line ${stroke + 1} of ${paths.length}`}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <path d="M4 15H96M4 90H96" stroke="#7fa6c9" strokeWidth="1.2" /><path d="M4 46H96" stroke="#7fa6c9" strokeWidth="1.2" strokeDasharray="4 4" />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {strokes.map((d, n) => <path key={`g${n}`} d={d} stroke="#d5deea" strokeWidth="13" />)}
          {strokes.map((d, n) => <path key={`d${n}`} d={d} stroke="#66738a" strokeWidth="1.6" strokeDasharray="1 5" />)}
          {paths.map((ps, n) => { const reach = right || n < stroke ? ps.length - 1 : n === stroke ? at : -1; return reach > 0 && <polyline key={`i${n}`} points={ps.slice(0, reach + 1).map((p) => `${p.x},${p.y}`).join(' ')} stroke={INK} strokeWidth="10" />; })}
        </g>
        {blot && <path transform={`translate(${blot.x} ${blot.y})`} d="M0-9Q4-12 6-6T12-2Q14 4 7 5T2 11Q-5 13-6 6T-12 1Q-13-6-6-6T0-9Z" fill={RED} />}
        {!right && <g transform={`translate(${pen.x} ${pen.y})`}><circle r="7" fill={YELLOW} stroke={INK} strokeWidth="2" /><path transform={`rotate(${lean})`} d="M-3 0H3M1-3L4 0 1 3" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></g>}
      </svg>
    </div>
    <div className="wh-tray">{right ? done('Lovely letter!')
      : <div className="wh-thanks"><p className="wh-hint">{slips > 1 ? 'Slow and steady!' : 'Use your finger.'}</p><button type="button" className="wh-ghost" onClick={() => { setHelped(true); setBlot(null); finishStroke(true); }}>Draw this line for me</button></div>}</div>
  </>;
}

function Names({ round, tools }: P<'names'>) {
  const { right, slip, win, line, done } = tools;
  const [big, setBig] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const lines = envelopeLines(round.envelope), all = lines.flatMap((l) => l.words.flat());
  const tap = (key: string, capital: boolean) => {
    if (right || big.includes(key) || wrong.includes(key)) return;
    if (!capital) { setWrong([...wrong, key]); slip(); return; }
    const now = [...big, key]; setBig(now);
    if (now.length === all.filter((s) => s.capital).length) win();
  };
  return <>
    <div className="wh-kitchen">
      {line(right ? 'Now the post can go!' : wrong.length ? 'Boing! That letter stays small.' : 'Names start with a big letter. Tap to fix them.')}
      <div className="wh-envelope">
        <span className="wh-stamp" aria-hidden="true"><svg viewBox="0 0 140 130"><Tuppy /></svg></span>
        {right && <svg viewBox="0 0 100 60" className="wh-postmark" aria-hidden="true"><circle cx="30" cy="30" r="24" fill="none" stroke={RED} strokeWidth="4" /><path d="M54 18Q64 10 74 18T94 18M54 30Q64 22 74 30T94 30M54 42Q64 34 74 42T94 42" fill="none" stroke={RED} strokeWidth="4" /></svg>}
        {lines.map((l) => <div key={l.label} className="wh-address"><b>{l.label}:</b><span>{l.words.map((w, n) => <span key={n} className="wh-word">{w.map((s) => {
          const up = big.includes(s.key);
          return <button key={s.key} type="button" className={up ? 'wh-letter wh-letter-up' : wrong.includes(s.key) ? 'wh-letter wh-letter-no' : 'wh-letter'} aria-label={up ? `big ${s.letter.toUpperCase()}` : `small ${s.letter}`} aria-disabled={right || up || wrong.includes(s.key)} onClick={() => tap(s.key, s.capital)}>{up ? s.letter.toUpperCase() : s.letter}</button>;
        })}</span>)}</span></div>)}
      </div>
    </div>
    <div className="wh-tray">{right ? done('Stamped!') : <p className="wh-hint">{all.filter((s) => s.capital).length - big.length} big {all.filter((s) => s.capital).length - big.length === 1 ? 'letter' : 'letters'} to go</p>}</div>
  </>;
}

function Spelling({ round, tools }: P<'spelling'>) {
  const { right, slips, slip, win, line, done } = tools;
  const { word, before, after } = round.typed;
  const [covered, setCovered] = useState(false);
  const [typed, setTyped] = useState('');
  const [bad, setBad] = useState<string[]>([]);
  const hit = (k: string) => {
    if (right || !covered || bad.includes(k)) return;
    if (k !== word[typed.length]) { setBad([...bad, k]); slip(); return; }
    const now = typed + k; setTyped(now); setBad([]);
    if (now === word) win({ say: [roundClip(round)] });
  };
  // A real keyboard works too.
  const press = useRef(hit);
  useEffect(() => { press.current = hit; });
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.ctrlKey || e.metaKey || e.altKey || !/^[a-z]$/i.test(e.key)) return; press.current(e.key.toLowerCase()); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  const said = roundClip(round);
  return <>
    <div className="wh-kitchen">
      {line(right ? typedSentence(round.typed) : !covered ? 'Look at the word. Then cover it.' : bad.length ? 'Ding! Not that key.' : 'Now type it.', right && said ? [said] : [])}
      <div className="wh-typer">
        <div className="wh-paper">
          <p className="wh-sentence">{before} <b className="wh-blank" role="img" aria-label={right || !covered ? word : `${typed.length} of ${word.length} letters typed`}>{right || !covered ? word : word.split('').map((_, n) => typed[n] ?? '_').join(' ')}</b> {after}</p>
        </div>
        <div className="wh-roller" aria-hidden="true" />
      </div>
    </div>
    <div className="wh-tray">{right ? done('Yes!')
      : !covered ? <div className="wh-thanks"><button type="button" className="wh-go" onClick={() => setCovered(true)}>Cover it</button></div>
        : <><div className="wh-keys">{round.keys.map((k) => <button key={k} type="button" className={slips > 1 && k === word[typed.length] ? 'wh-keycap wh-glow' : 'wh-keycap'} disabled={bad.includes(k)} aria-label={`Letter ${k}`} onClick={() => hit(k)}>{k}</button>)}</div>
          <button type="button" className="wh-ghost wh-again" onClick={() => setCovered(false)}>Look again</button></>}</div>
  </>;
}

function Messages({ round, tools }: P<'messages'>) {
  const { right, slip, win, line, done } = tools;
  const want = strips(round.message), said = roundClip(round);
  const [placed, setPlaced] = useState<string[]>([]);
  const [bad, setBad] = useState<string[]>([]);
  const tap = (w: string) => {
    if (right || bad.includes(w)) return;
    if (w !== want[placed.length]) { setBad([...bad, w]); slip(); return; }
    const now = [...placed, w]; setPlaced(now); setBad([]);
    if (now.length === want.length) win({ say: [said] });
  };
  return <>
    <div className="wh-kitchen">
      {line(right ? round.message.text : bad.length ? 'Oops, it fell off! Try another word.' : placed.length ? 'What comes next?' : 'Make the message. Start with a big letter.', right && said ? [said] : [])}
      <div className="wh-postcard"><span className="wh-stamp" aria-hidden="true"><svg viewBox="0 0 140 130"><Tuppy /></svg></span>
        <ol className="wh-slots" aria-label="Your message">{want.map((w, n) => <li key={n} className={placed[n] ? 'wh-strip' : 'wh-slot'}>{placed[n] ?? <span className="sr-only">gap</span>}</li>)}</ol></div>
    </div>
    <div className="wh-tray">{right ? done('Good message!')
      : <div className="wh-letters">{round.strips.map((w) => <button key={w} type="button" className="wh-strip" disabled={placed.includes(w) || bad.includes(w)} onClick={() => tap(w)}>{w}</button>)}</div>}</div>
  </>;
}

const pictures = { fish: ['fish', 'blue'], bananas: ['banana', 'yellow'], books: ['book', 'red'], hats: ['hat', 'blue'] } as const;
/** The child's own postcard: every choice is right, nothing is saved, and the real writing happens on paper. */
function AboutMe({ tools }: { tools: RoundTools }) {
  const { right, win, line, done } = tools;
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const ready = aboutMe.every((a) => chosen[a.id]);
  const liked = pictures[chosen.like as keyof typeof pictures];
  const sentence = (a: (typeof aboutMe)[number]) => (a.end === '.' ? `${a.start} ${chosen[a.id] ? `${chosen[a.id]}.` : '…'}` : `${a.start} ${chosen[a.id] ?? '…'} ${a.end}`);
  return <>
    <div className="wh-kitchen">
      {line(right ? 'Posted! Now write it with a pencil on paper.' : 'Make a postcard about you.')}
      <div className={right ? 'wh-postcard wh-mine wh-hop' : 'wh-postcard wh-mine'}>
        <span className="wh-stamp" aria-hidden="true">{liked ? <ItemArt item={{ kind: liked[0], colour: liked[1], count: 1 }} /> : <svg viewBox="0 0 140 130"><Tuppy /></svg>}</span>
        <p>Hello!</p>{aboutMe.map((a) => <p key={a.id}>{sentence(a)}</p>)}{right && <p>My name is ________</p>}
      </div>
    </div>
    <div className="wh-tray">{right ? done('Copy each line. Add your name!')
      : <>{aboutMe.map((a) => <div key={a.id} className="wh-pick" role="group" aria-label={`${a.start} … ${a.end}`}><b>{a.start} …</b><span>{a.choices.map((c) => <button key={c} type="button" className={chosen[a.id] === c ? 'wh-chip wh-chip-on' : 'wh-chip'} aria-pressed={chosen[a.id] === c} onClick={() => setChosen({ ...chosen, [a.id]: c })}>{c}</button>)}</span></div>)}
        <button type="button" className="wh-go wh-again" disabled={!ready} onClick={() => win({ counted: false })}>Post it!</button></>}</div>
  </>;
}
