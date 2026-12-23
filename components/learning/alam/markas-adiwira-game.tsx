'use client';

import { useState } from 'react';
import { places } from '@/lib/learning/alam-manusia';
import type { Bi } from '@/lib/learning/lang';
import { JOBS_TO_PICK, createMarkasMission, jobIds, jobs, markasScored, powerSilly, powers, problems, showIds, shows, type JobId, type MarkasMission, type PowerId, type ShowId } from '@/lib/learning/markas-adiwira';
import { Badge } from './art';
import { Intro, Next, Play, Results, useMission } from './mission';
import { MachineArt, ProblemArt, ShowArt } from './places-art';

type Stage = 'intro' | 'spot' | 'power' | 'plan' | 'solved' | 'show' | 'jobs' | 'results';
const STEPS = markasScored.masalah + markasScored.rancang + 2; // plus choosing the show and its jobs

/** Markas Adiwira: spot the trouble, feed the idea machine, build the plan, then plan a show for the family. */
export function MarkasAdiwiraGame() {
  const m = useMission('markas', STEPS);
  const { L, tx } = m;
  const [stage, setStage] = useState<Stage>('intro');
  const [mission, setMission] = useState<MarkasMission | null>(null);
  const [i, setI] = useState(0);
  const [mood, setMood] = useState<'wait' | 'oops' | 'done'>('wait');
  const [built, setBuilt] = useState(0);
  const [show, setShow] = useState<ShowId | null>(null);
  const [todo, setTodo] = useState<JobId[]>([]);

  const go = (to: Stage, words: Bi, n = i) => { setStage(to); setI(n); setMood('wait'); setBuilt(0); m.setSay(words); };
  const begin = () => { setMission(createMarkasMission()); setShow(null); setTodo([]); setMood('wait'); setBuilt(0); setI(0); m.begin({ ms: 'Loceng markas berbunyi! Cari masalahnya.', en: 'The HQ bell is ringing! Find the problem.' }); setStage('spot'); };

  if (stage === 'intro' || !mission) return <Intro m={m} id="markas" onStart={begin} words={{ ms: 'Selamat datang ke Markas Adiwira! Kampung perlukan idea bijak kamu.', en: 'Welcome to Superhero HQ! The village needs your bright ideas.' }} />;

  const round = mission.rounds[Math.min(i, mission.rounds.length - 1)], p = problems[round.id];
  const count: Bi = { ms: `Masalah ${i + 1} daripada ${mission.rounds.length}`, en: `Problem ${i + 1} of ${mission.rounds.length}` };

  if (stage === 'spot') return <Play m={m} id="markas" seg="masalah" label={count}>
    <p className="ka-q">{tx(p.scene)}</p>
    <div className="ka-tiles ka-scene-row">{round.spots.map((n) => <button key={n} type="button" className="ka-tile" onClick={() => { const silly = p.spots[n].silly; if (silly) m.miss(silly); else { m.hit('masalah', { ms: `${p.problem.ms} Idea mana boleh membantu?`, en: `${p.problem.en} Which idea can help?` }); setStage('power'); } }}><ProblemArt id={round.id} spot={n} /><span>{tx(p.spots[n].name)}</span></button>)}</div>
  </Play>;

  if (stage === 'power') return <Play m={m} id="markas" seg="masalah" label={count}>
    <div className="ka-machine-row"><ProblemArt id={round.id} spot={0} /><MachineArt mood={mood} /></div>
    <div className="ka-powers">{mission.powers.map((id: PowerId) => { const at = places.find((x) => x.id === id)!; return <button key={id} type="button" className="ka-power" onClick={() => { if (id !== p.power) { setMood('oops'); m.miss(powerSilly[id]); return; } m.hit('masalah', { ms: 'Ting! Idea hebat! Tekan langkah mengikut urutan.', en: 'Ting! Great idea! Tap the steps in order.' }); setMood('wait'); setStage('plan'); }}><Badge id={id} on size={40} /><span><b>{tx(powers[id])}</b><small>{L(at.name, at.nameEn)}</small></span></button>; })}</div>
  </Play>;

  if (stage === 'plan') {
    const tap = (n: number) => {
      if (n < built) return;
      if (n !== built) { setMood('oops'); m.miss({ ms: 'Krik, krik… mesin tersedak! Langkah mana dahulu?', en: 'Crick, crick… the machine hiccups! Which step comes first?' }); return; }
      setBuilt(n + 1); setMood('wait');
      if (n + 1 === p.steps.length) { m.hit('rancang', p.solved); setMood('done'); setStage('solved'); } else m.setSay({ ms: 'Klik! Kemudian?', en: 'Click! What next?' });
    };
    return <Play m={m} id="markas" seg="rancang" label={count}>
      <div className="ka-machine-row"><ProblemArt id={round.id} spot={0} /><MachineArt mood={mood} /></div>
      <div className="ka-choices">{round.steps.map((n) => <button key={n} type="button" className={`ka-btn ka-step ${n < built ? 'ka-right' : ''}`} aria-pressed={n < built} onClick={() => tap(n)}><i>{n < built ? n + 1 : '?'}</i>{tx(p.steps[n])}</button>)}</div>
    </Play>;
  }

  if (stage === 'solved') return <Play m={m} id="markas" seg="rancang" label={count}>
    <div className="ka-machine-row"><ProblemArt id={round.id} spot={0} solved size={130} /><MachineArt mood="done" /></div>
    <ol className="ka-planned">{p.steps.map((s) => <li key={s.ms}>{tx(s)}</li>)}</ol>
    <Next m={m} onClick={() => (i < mission.rounds.length - 1 ? go('spot', { ms: 'Ting tong! Satu lagi masalah. Cari!', en: 'Ding dong! Another problem. Find it!' }, i + 1) : go('show', { ms: 'Hebat! Sekarang rancang persembahan untuk keluarga. Kamu suka yang mana?', en: 'Great! Now plan a show for your family. Which do you like?' }))} />
  </Play>;

  if (stage === 'show') return <Play m={m} id="markas" seg="pentas">
    <div className="ka-tiles ka-four">{showIds.map((id) => <button key={id} type="button" className="ka-tile" onClick={() => { setShow(id); m.step(); go('jobs', { ms: `Pilih ${JOBS_TO_PICK} kerja untuk bersedia.`, en: `Pick ${JOBS_TO_PICK} jobs to get ready.` }); }}><ShowArt id={id} /><span>{tx(shows[id].name)}</span></button>)}</div>
  </Play>;

  if (stage === 'jobs') {
    const full = todo.length === JOBS_TO_PICK;
    const toggle = (id: JobId) => setTodo((t) => (t.includes(id) ? t.filter((x) => x !== id) : full ? t : [...t, id]));
    return <Play m={m} id="markas" seg="pentas">
      <p className="ka-q">{L(`${todo.length} daripada ${JOBS_TO_PICK} dipilih`, `${todo.length} of ${JOBS_TO_PICK} picked`)}</p>
      <div className="ka-choices ka-pair">{jobIds.map((id) => <button key={id} type="button" className={`ka-btn ${todo.includes(id) ? 'ka-right' : ''}`} aria-pressed={todo.includes(id)} disabled={full && !todo.includes(id)} onClick={() => toggle(id)}>{tx(jobs[id])}</button>)}</div>
      {full && <Next m={m} last onClick={() => { m.step(); m.finish(); setStage('results'); }} />}
    </Play>;
  }

  return <Results m={m} id="markas" again={begin} tryIt={{ ms: 'Sekarang tutup skrin dan buat persembahan sebenar. Jangan lupa tunduk hormat!', en: 'Now close the screen and put on the real show. Don’t forget to take a bow!' }}>
    {show && <div className="ka-ticket"><ShowArt id={show} /><div><h3>{L('Pentas keluarga', 'Family show')}: {tx(shows[show].name)}</h3><p>{tx(shows[show].how)}</p><ul>{todo.map((id) => <li key={id}>{tx(jobs[id])}</li>)}</ul></div></div>}
  </Results>;
}
