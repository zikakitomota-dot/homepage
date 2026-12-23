'use client';

import { useEffect, useRef, useState } from 'react';
import { emptyMusicTally, musicSegments, recordMusic } from '@/lib/learning/wobbly-hotel';
import { clipFor, createShow, inOrder, labelClip, likeQuestion, segmentOfRound, type Feeling, type Move, type MusicRound, type StoryThing } from '@/lib/learning/music-room';
import { Dancer, FaceArt, MoveArt, StoryScene } from './more-art';
import { RoomShell, type RoundTools } from './room-shell';
import { useBeat } from './use-beat';

type P<K extends MusicRound['kind']> = { round: Extract<MusicRound, { kind: K }>; tools: RoundTools };
const pitch: Record<Move, number> = { clap: 520, stomp: 130, turn: 330, hop: 400, stretch: 460, wave: 370, nod: 260, sit: 180 };
const heard = (r: MusicRound): string[] => (r.kind === 'chant' ? [clipFor(r.line.id)] : r.kind === 'things' ? [clipFor(r.page.id)] : r.kind === 'feelings' ? [clipFor(r.page.id), clipFor(r.story.feel.id)] : r.kind === 'like' ? [clipFor(likeQuestion.id)] : []);

/** Music Room: the fifth Wobbly Hotel room (Language Arts). */
export function MusicRoomGame() {
  return <RoomShell name="Music Room" intro="Clap, stomp and tell a story!" label="Show" segments={musicSegments} empty={emptyMusicTally} create={(last: MusicRound[] | null) => createShow(Math.random, last)} segmentOf={segmentOfRound} opening={heard} record={recordMusic}>
    {(round, tools) => { switch (round.kind) {
      case 'chant': return <Chant round={round} tools={tools} />;
      case 'perform': return <Perform round={round} tools={tools} />;
      case 'things': return <Things round={round} tools={tools} />;
      case 'feelings': return <Feelings round={round} tools={tools} />;
      case 'order': return <Order round={round} tools={tools} />;
      case 'like': return <Like round={round} tools={tools} />;
    } }}
  </RoomShell>;
}

function Chant({ round, tools }: P<'chant'>) {
  const { right, slip, win, line, done } = tools;
  const { move, beats, text } = round.line;
  const beat = useBeat();
  const [doing, setDoing] = useState<Move | null>(null);
  const [taps, setTaps] = useState(0);
  const [hits, setHits] = useState(0);
  const [wrong, setWrong] = useState<Move[]>([]);
  const tap = (m: Move) => {
    if (right || wrong.includes(m)) return;
    beat(pitch[m]); setDoing(m); setTaps(taps + 1);
    if (m !== move) { setWrong([...wrong, m]); slip(); return; }
    setHits(hits + 1);
    if (hits + 1 === beats) win();
  };
  return <>
    <div className="wh-kitchen">
      {line(text, heard(round))}
      <Dancer move={doing} beat={taps} />
      <div className="wh-beats" role="img" aria-label={`${hits} of ${beats} beats`}>{Array.from({ length: beats }, (_, n) => <span key={n} className={n < hits ? 'wh-beat wh-beat-on' : 'wh-beat'} />)}</div>
    </div>
    <div className="wh-tray">{right ? done('Good beat!')
      : <><p className="wh-hint">{doing && wrong.includes(doing) ? `Oops! That is “${doing}”. Read it again.` : `Find the move. Tap it ${beats} times.`}</p>
        <div className="wh-items">{round.pads.map((m) => <button key={m} type="button" disabled={wrong.includes(m)} onClick={() => tap(m)}><MoveArt id={m} /><b>{m}</b></button>)}</div></>}</div>
  </>;
}

const LINE_MS = 3600, BEAT_MS = 600;
/** The whole chant. Nothing is checked: this part is for moving, best with a grown-up. */
function Perform({ round, tools }: P<'perform'>) {
  const { right, win, play, line, done } = tools;
  const beat = useBeat();
  const [now, setNow] = useState(-1);
  const [count, setCount] = useState(0);
  const timer = useRef(0);
  useEffect(() => () => window.clearInterval(timer.current), []);
  const { lines } = round.chant;
  const go = () => {
    window.clearInterval(timer.current);
    let n = 0;
    const step = () => {
      const at = Math.floor((n * BEAT_MS) / LINE_MS);
      if (at >= lines.length) { window.clearInterval(timer.current); setNow(-1); win({ counted: false }); return; }
      if (n % (LINE_MS / BEAT_MS) === 0) { setNow(at); play([clipFor(lines[at].id)]); }
      beat(n % 2 ? 180 : 130); setCount(n); n += 1;
    };
    step();
    timer.current = window.setInterval(step, BEAT_MS);
  };
  return <>
    <div className="wh-kitchen">
      {line(now >= 0 ? lines[now].text : right ? 'What a show!' : 'Stand up! Do it with Tuppy.')}
      <Dancer move={now >= 0 ? lines[now].move : null} beat={now >= 0 ? count : 0} />
      <h3 className="wh-title">{round.chant.title}</h3>
    </div>
    <div className="wh-tray">{now >= 0 ? <ol className="wh-lyrics">{lines.map((l, n) => <li key={l.id} className={n === now ? 'wh-found' : ''}>{l.text}</li>)}</ol>
      : right ? done('Hooray!', <button type="button" className="wh-ghost" onClick={go}>Do it again</button>)
        : <div className="wh-thanks"><button type="button" className="wh-go" onClick={go}>Start the beat</button></div>}</div>
  </>;
}

function Things({ round, tools }: P<'things'>) {
  const { right, slip, win, line, done } = tools;
  const { page } = round;
  const beat = useBeat();
  const [wrong, setWrong] = useState<StoryThing[]>([]);
  const tap = (t: StoryThing) => {
    if (right || wrong.includes(t)) return;
    beat(t === 'drum' ? 110 : 420);
    if (t === page.label) win({ say: [labelClip(page)] }); else { setWrong([...wrong, t]); slip(); }
  };
  return <>
    <div className="wh-kitchen">{line(page.text, heard(round))}<StoryScene page={page} tap={right ? undefined : tap} off={wrong} tag={right ? page.label : undefined} /></div>
    <div className="wh-tray">{right ? done(page.said!)
      : <><p className="wh-hint">{wrong.length ? `Oops! That is the ${wrong[wrong.length - 1]}. Where does this word go?` : 'Tap the picture for this word.'}</p><p className="wh-label">{page.label}</p></>}</div>
  </>;
}

function Feelings({ round, tools }: P<'feelings'>) {
  const { right, slip, win, line, done } = tools;
  const { feel } = round.story;
  const [wrong, setWrong] = useState<Feeling[]>([]);
  const [chosen, setChosen] = useState<Feeling | null>(null);
  const tap = (f: Feeling) => { if (right || wrong.includes(f)) return; if (feel.fits.includes(f)) { setChosen(f); win(); } else { setWrong([...wrong, f]); slip(); } };
  return <>
    <div className="wh-kitchen">{line(round.page.text, heard(round))}<StoryScene page={round.page} /></div>
    <div className="wh-tray">{right ? done(`Yes, ${chosen}. Can you make that face?`)
      : <><p className="wh-hint">{wrong.length ? 'Hmm. Look at the picture again. ' : ''}{feel.text}</p><div className="wh-items wh-three">{feel.choices.map((f) => <button key={f} type="button" disabled={wrong.includes(f)} onClick={() => tap(f)}><FaceArt id={f} /><b>{f}</b></button>)}</div></>}</div>
  </>;
}

const nth = ['first', 'next', 'last'];
function Order({ round, tools }: P<'order'>) {
  const { right, slip, win, line, done } = tools;
  const want = inOrder(round.cards);
  const [placed, setPlaced] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const tap = (id: string) => {
    if (right || placed.includes(id) || wrong.includes(id)) return;
    if (id !== want[placed.length].id) { setWrong([...wrong, id]); slip(); return; }
    const now = [...placed, id]; setPlaced(now); setWrong([]);
    if (now.length === want.length) win({ say: want.map((p) => clipFor(p.id)) });
  };
  return <>
    <div className="wh-kitchen">
      {line(right ? round.story.title : wrong.length ? `Nearly! What happens ${nth[placed.length]}?` : `What happens ${nth[placed.length]}?`, right ? want.map((p) => clipFor(p.id)) : [])}
      <div className="wh-cards">{(right ? want : round.cards).map((p) => { const n = placed.indexOf(p.id); return <button key={p.id} type="button" aria-label={n >= 0 ? `${nth[n]}: ${p.text}` : p.text} aria-disabled={right || n >= 0} disabled={wrong.includes(p.id)} onClick={() => tap(p.id)}><StoryScene page={p} />{n >= 0 && <b className="wh-num">{n + 1}</b>}</button>; })}</div>
    </div>
    <div className="wh-tray">{right ? done('That is the story!') : <p className="wh-hint">Tap the pictures in order.</p>}</div>
  </>;
}

/** Both answers are right, and the answer is not kept. */
function Like({ round, tools }: P<'like'>) {
  const { right, win, line, done } = tools;
  const [yes, setYes] = useState<boolean | null>(null);
  const tap = (v: boolean) => { setYes(v); win({ counted: false }); };
  return <>
    <div className="wh-kitchen">{line(right ? (yes ? 'I like it too!' : 'That is OK! Thank you for telling me.') : likeQuestion.text, right ? [] : heard(round))}<Dancer move={yes ? 'hop' : yes === false ? 'nod' : null} beat={yes === null ? 0 : 1} /><h3 className="wh-title">{round.story.title}</h3></div>
    <div className="wh-tray">{right ? done('Tell a grown-up why.') : <div className="wh-items wh-two"><button type="button" onClick={() => tap(true)}><FaceArt id="happy" /><b>Yes, I like it.</b></button><button type="button" onClick={() => tap(false)}><FaceArt id="sleepy" /><b>No, I don’t like it.</b></button></div>}</div>
  </>;
}
