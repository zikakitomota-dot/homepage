'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import type { Bi } from '@/lib/learning/lang';
import { ROOM, SHADOW, crafts, createMenaraMission, glows, lost, lostIds, marks, menaraScored, shadowScale, type CraftId, type GlowId, type LostId, type MarkId, type MenaraMission } from '@/lib/learning/menara-tinjau';
import { Ask, Intro, Next, Play, Results, useMission } from './mission';
import { CraftArt, GlowArt, LostArt, MarkArt, ShadowStage, TowerArt } from './places-art';

type Stage = 'intro' | 'glow' | 'torch' | 'light' | 'craft' | 'shadow' | 'scope' | 'results';
const STEPS = menaraScored.cahaya + lostIds.length + menaraScored.kraf + 1 + menaraScored.mercu; // plus the lost things and the shadow
const LIGHTS = 4;

/** Menara Tinjau: relight the tower, search with a torch, make a giant shadow, then take photos through the telescope. */
export function MenaraTinjauGame() {
  const m = useMission('menara', STEPS);
  const { L, tx } = m;
  const [stage, setStage] = useState<Stage>('intro');
  const [mission, setMission] = useState<MenaraMission | null>(null);
  const [i, setI] = useState(0);
  const [lit, setLit] = useState<GlowId[]>([]);
  const [dull, setDull] = useState<GlowId | null>(null);
  const [beam, setBeam] = useState(0);
  const [found, setFound] = useState<LostId[]>([]);
  const [lamps, setLamps] = useState<CraftId[]>([]);
  const [at, setAt] = useState<number>(SHADOW.start);
  const [tour, setTour] = useState(0);
  const [view, setView] = useState(0);
  const [snapped, setSnapped] = useState(false);
  const [album, setAlbum] = useState<MarkId[]>([]);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (to: Stage, words: Bi, n = 0) => { setStage(to); setI(n); setSnapped(false); m.setSay(words); };
  const find = (id: MarkId): Bi => ({ ms: `Cari ${marks[id].name.ms} di ${marks[id].place.ms}. Pusing teropong!`, en: `Find ${marks[id].name.en} in ${marks[id].place.en}. Turn the telescope!` });
  const begin = () => {
    setMission(createMenaraMission()); setLit([]); setDull(null); setBeam(0); setFound([]); setLamps([]); setAt(SHADOW.start); setTour(0); setView(0); setAlbum([]); setSnapped(false); setI(0);
    m.begin({ ms: 'Alamak, menara gelap! Cari empat benda yang memberi cahaya.', en: 'Oh no, the tower is dark! Find four things that give light.' }); setStage('glow');
  };

  if (stage === 'intro' || !mission) return <Intro m={m} id="menara" onStart={begin} words={{ ms: 'Selamat datang ke Menara Tinjau! Dari sini, kita boleh lihat dunia.', en: 'Welcome to the Lookout Tower! From here, we can see the world.' }} />;

  if (stage === 'glow') {
    const tap = (id: GlowId) => {
      if (lit.includes(id) || lit.length === LIGHTS) return;
      if (glows[id].light) { setDull(null); setLit((x) => [...x, id]); m.hit('cahaya', lit.length + 1 === LIGHTS ? { ms: 'Menara menyala terang!', en: 'The tower is shining bright!' } : glows[id].say); } else { setDull(id); m.miss(glows[id].say); }
    };
    return <Play m={m} id="menara" seg="cahaya">
      <TowerArt lit={lit.length} />
      <div className="ka-tiles ka-four">{mission.glowTiles.map((id) => <button key={id} type="button" className={`ka-tile ${lit.includes(id) ? 'ka-on' : ''} ${dull === id ? 'ka-dull' : ''}`} aria-pressed={lit.includes(id)} onClick={() => tap(id)}><GlowArt id={id} /><span>{tx(glows[id].name)}</span></button>)}</div>
      {lit.length === LIGHTS && <Next m={m} onClick={() => go('torch', { ms: 'Stor ini gelap. Suluh setiap petak. Cari kunci, buku dan kucing!', en: 'The store room is dark. Shine on the squares. Find the key, the book and the cat!' })} />}
    </Play>;
  }

  if (stage === 'torch') {
    const all = found.length === lostIds.length;
    const shine = (n: number) => {
      if (all) return;
      setBeam(n);
      const id = lostIds.find((x) => mission.lostAt[x] === n);
      if (!id || found.includes(id)) return;
      setFound((f) => [...f, id]); m.step();
      m.setSay(found.length + 1 === lostIds.length ? { ms: 'Semua jumpa! Hidupkan lampu.', en: 'Found them all! Lights on.' } : id === 'kucing' ? { ms: 'Meow! Kucing buat muka terkejut.', en: 'Meow! The cat makes a surprised face.' } : { ms: `Jumpa ${lost[id].ms}! Cari lagi.`, en: `Found the ${lost[id].en}! Keep looking.` });
    };
    const keys = (e: KeyboardEvent) => {
      const x = beam % ROOM.cols, y = Math.floor(beam / ROOM.cols);
      const to = { ArrowLeft: [x - 1, y], ArrowRight: [x + 1, y], ArrowUp: [x, y - 1], ArrowDown: [x, y + 1] }[e.key];
      if (!to) return;
      e.preventDefault();
      if (to[0] < 0 || to[0] >= ROOM.cols || to[1] < 0 || to[1] >= ROOM.rows) return;
      const n = to[1] * ROOM.cols + to[0]; shine(n); cells.current[n]?.focus();
    };
    return <Play m={m} id="menara" seg="cahaya" label={{ ms: 'Stor Gelap', en: 'The Dark Store Room' }}>
      <div className={`ka-dark ${all ? 'ka-bright' : ''}`} role="group" aria-label={L('Stor gelap. Guna anak panah untuk menggerakkan lampu suluh.', 'Dark store room. Use the arrow keys to move the torch.')} onKeyDown={keys}>
        {Array.from({ length: ROOM.cols * ROOM.rows }, (_, n) => { const id = lostIds.find((x) => mission.lostAt[x] === n), seen = !!id && found.includes(id); return <button key={n} ref={(el) => { cells.current[n] = el; }} type="button" tabIndex={n === beam ? 0 : -1} className={`${n === beam ? 'ka-beam' : ''} ${seen ? 'ka-seen' : ''}`} aria-label={`${L('Petak', 'Square')} ${n + 1}${seen ? `: ${tx(lost[id])}` : ''}`} onClick={() => shine(n)}>{seen && <LostArt id={id} />}</button>; })}
      </div>
      <p className="ka-muted">{lostIds.map((id) => `${found.includes(id) ? '✓' : '○'} ${tx(lost[id])}`).join('   ')}</p>
      {all && <Next m={m} onClick={() => go('light', { ms: 'Senang atau susah cari dalam gelap?', en: 'Was it easy or hard to look in the dark?' })} />}
    </Play>;
  }

  if (stage === 'light') {
    const { q, choices } = mission.lightQs[i], last = i === mission.lightQs.length - 1;
    return <Play m={m} id="menara" seg="cahaya">
      <TowerArt lit={LIGHTS} />
      <Ask key={i} m={m} seg="cahaya" ask={q.ask} choices={choices} answer={q.answer} right={{ ms: 'Betul! Cahaya membantu kita melihat.', en: 'Right! Light helps us see.' }} silly={() => q.silly}
        onDone={() => (last ? go('craft', crafts[mission.crafts[0]].clue) : go('light', { ms: 'Satu lagi soalan bercahaya.', en: 'One more bright question.' }, i + 1))} />
    </Play>;
  }

  if (stage === 'craft') {
    const id = mission.crafts[i], on = lamps.includes(id), last = i === mission.crafts.length - 1;
    return <Play m={m} id="menara" seg="kraf">
      <p className="ka-q">{L('Kraf yang mana? Nyalakan!', 'Which craft is it? Light it up!')}</p>
      <div className="ka-tiles ka-crafts">{mission.craftTiles.map((c) => <button key={c} type="button" className={`ka-tile ${lamps.includes(c) ? 'ka-on' : ''}`} aria-pressed={lamps.includes(c)} onClick={() => { if (on || lamps.includes(c)) return; if (c === id) { setLamps((x) => [...x, c]); m.hit('kraf', crafts[c].found); } else m.miss(crafts[c].silly); }}><CraftArt id={c} lit={lamps.includes(c)} /><span>{tx(crafts[c].name)}</span></button>)}</div>
      {on && <Next m={m} onClick={() => (last ? go('shadow', { ms: 'Bayang sang kancil kecil sangat! Besarkan sampai penuh kotak.', en: 'The mousedeer’s shadow is so small! Grow it to fill the box.' }) : go('craft', crafts[mission.crafts[i + 1]].clue, i + 1))} />}
    </Play>;
  }

  if (stage === 'shadow') {
    const big = at >= SHADOW.goal;
    const move = (d: 1 | -1) => {
      const to = Math.max(SHADOW.near, Math.min(SHADOW.far, at + d)); setAt(to);
      if (to >= SHADOW.goal) { m.step(); m.setSay({ ms: 'Raksasa! Dekat dengan lampu, bayang jadi besar.', en: 'A giant! Close to the lamp, the shadow gets big.' }); } else m.setSay(d > 0 ? { ms: 'Bayang makin besar!', en: 'The shadow is growing!' } : { ms: 'Bayang makin kecil. Comelnya!', en: 'The shadow is shrinking. So cute!' });
    };
    return <Play m={m} id="menara" seg="kraf" label={{ ms: 'Bayang Raksasa', en: 'Giant Shadow' }}>
      <ShadowStage at={at} scale={shadowScale(at)} goal={shadowScale(SHADOW.goal)} />
      {!big && <div className="ka-two"><button type="button" className="ka-btn ka-big" onClick={() => move(-1)}>{L('Dekat layar', 'Nearer the screen')}</button><button type="button" className="ka-btn ka-big" onClick={() => move(1)}>{L('Dekat lampu', 'Nearer the lamp')}</button></div>}
      {big && <Next m={m} onClick={() => go('scope', find(mission.tours[0].ask[0]))} />}
    </Play>;
  }

  const cards = <ul className="ka-album" aria-label={L('Album foto', 'Photo album')}>{album.map((id) => <li key={id}><svg viewBox="0 0 240 160" aria-hidden="true"><MarkArt id={id} /></svg><b>{tx(marks[id].name)}</b><small>{tx(marks[id].place)}</small></li>)}</ul>;

  if (stage === 'scope') {
    const t = mission.tours[tour], want = t.ask[i], seen = t.view[view], lastHere = i === t.ask.length - 1, lastAll = lastHere && tour === mission.tours.length - 1;
    const turn = (d: number) => { if (!snapped) setView((v) => (v + d + t.view.length) % t.view.length); };
    const snap = () => {
      if (snapped) return;
      if (seen === want) { setSnapped(true); setAlbum((a) => [...a, seen]); m.hit('mercu', marks[seen].fact); return; }
      m.miss({ ms: `Klik! Eh, itu ${marks[seen].name.ms}. ${marks[want].hint.ms}`, en: `Click! Oops, that’s ${marks[seen].name.en}. ${marks[want].hint.en}` });
    };
    const next = () => {
      if (lastAll) { m.finish(); setStage('results'); return; }
      if (lastHere) { setTour(tour + 1); setView(0); go('scope', find(mission.tours[tour + 1].ask[0])); return; }
      go('scope', find(t.ask[i + 1]), i + 1);
    };
    return <Play m={m} id="menara" seg="mercu" label={t.malaysia ? { ms: 'Teropong: Malaysia', en: 'Telescope: Malaysia' } : { ms: 'Teropong: Luar Negara', en: 'Telescope: Around the World' }}>
      <div className="ka-scope">
        <button type="button" className="ka-turn" onClick={() => turn(-1)} disabled={snapped} aria-label={L('Pusing ke kiri', 'Turn left')}>◀</button>
        <svg viewBox="0 0 240 160" role="img" aria-label={`${L('Pemandangan', 'View')} ${view + 1}: ${tx(marks[seen].fact)}`}><defs><clipPath id="ka-lens"><ellipse cx="120" cy="80" rx="116" ry="77" /></clipPath></defs><g clipPath="url(#ka-lens)"><MarkArt id={seen} /></g><ellipse cx="120" cy="80" rx="116" ry="77" fill="none" stroke="#1a1a1a" strokeWidth="6" /></svg>
        <button type="button" className="ka-turn" onClick={() => turn(1)} disabled={snapped} aria-label={L('Pusing ke kanan', 'Turn right')}>▶</button>
      </div>
      {snapped ? <><p className="ka-q">{tx(marks[want].name)}, {tx(marks[want].place)}</p><Next m={m} onClick={next} last={lastAll} /></> : <button type="button" className="ka-go" onClick={snap}>{L('Klik! Ambil foto', 'Click! Take a photo')}</button>}
      {cards}
    </Play>;
  }

  return <Results m={m} id="menara" again={begin} tryIt={{ ms: 'Cuba di luar skrin: buat bayang haiwan dengan tangan dan lampu suluh. Kemudian, cari satu mercu tanda dekat rumah kamu.', en: 'Try it off screen: make animal shadows with your hands and a torch. Then find a landmark near your home.' }}>{cards}</Results>;
}
