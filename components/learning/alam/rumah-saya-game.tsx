'use client';

import { useState } from 'react';
import type { Bi } from '@/lib/learning/lang';
import { LOVES_TO_FIND, ages, createRumahMission, fit, fitSilly, growQ, kin, kinIds, loves, mysteries, organs, partIds, parts, rumahScored, shirtNames, type KinId, type LoveId, type PartId, type RumahMission, type SizeId } from '@/lib/learning/rumah-saya';
import { Ask, Intro, Next, Play, Results, useMission } from './mission';
import { GrowWall, KinArt, MirrorBody, MysteryArt, OrganArt, PartArt, ShirtArt } from './places-art';

const single = (id: PartId) => parts[id].at.length === 1; // one nose, one mouth: 'goes', not 'go'
type Stage = 'intro' | 'mirror' | 'sense' | 'grow' | 'growwhy' | 'family' | 'love' | 'results';
const STEPS = rumahScored.tubuh + rumahScored.besar + rumahScored.kasih + 1; // plus the family frame

/** Rumah Saya: fix Adi's muddled mirror, peep behind curtains, dress three ages, then fill a family frame with love. */
export function RumahSayaGame() {
  const m = useMission('rumah', STEPS);
  const { L, tx } = m;
  const [stage, setStage] = useState<Stage>('intro');
  const [mission, setMission] = useState<RumahMission | null>(null);
  const [i, setI] = useState(0);
  const [held, setHeld] = useState<PartId | null>(null);
  const [placed, setPlaced] = useState<PartId[]>([]);
  const [oops, setOops] = useState<{ part: PartId; place: PartId } | null>(null);
  const [open, setOpen] = useState(false);
  const [shirts, setShirts] = useState<Partial<Record<SizeId, SizeId>>>({});
  const [family, setFamily] = useState<KinId[]>([]);
  const [sent, setSent] = useState<LoveId[]>([]);
  const [silly, setSilly] = useState<LoveId[]>([]);

  const go = (to: Stage, words: Bi, at = 0) => { setStage(to); setI(at); setOpen(false); m.setSay(words); };
  const begin = () => {
    setMission(createRumahMission()); setHeld(null); setPlaced([]); setOops(null); setShirts({}); setFamily([]); setSent([]); setSilly([]);
    m.begin({ ms: 'Cermin ini nakal! Pilih satu bahagian, kemudian tekan tempatnya.', en: 'This mirror is cheeky! Pick a part, then tap where it goes.' });
    setStage('mirror'); setI(0); setOpen(false);
  };

  if (stage === 'intro' || !mission) return <Intro m={m} id="rumah" onStart={begin} words={{ ms: 'Selamat datang ke Rumah Saya! Cermin ajaib sudah mencampuradukkan badan saya. Tolong!', en: 'Welcome to My House! The magic mirror has muddled me up. Help!' }} />;

  if (stage === 'mirror') {
    const all = placed.length === partIds.length;
    const drop = (place: PartId) => {
      if (!held) { m.setSay({ ms: 'Pilih satu bahagian dahulu.', en: 'Pick a part first.' }); return; }
      if (held !== place) { setOops({ part: held, place }); m.miss(parts[held].silly); return; }
      const n = parts[held].name;
      setPlaced((p) => [...p, held]); setHeld(null); setOops(null);
      m.hit('tubuh', placed.length + 1 === partIds.length ? { ms: 'Siap! Itu barulah saya!', en: 'Done! Now that’s me!' } : { ms: `Ya, itu tempat ${n.ms}! Pilih lagi.`, en: `Yes, that’s where the ${n.en} go${single(held) ? 'es' : ''}! Pick another.` });
    };
    const on: Partial<Record<PartId, PartId>> = Object.fromEntries(placed.map((id) => [id, id]));
    if (oops) on[oops.place] = oops.part;
    return <Play m={m} id="rumah" seg="tubuh" label={{ ms: 'Cermin Ajaib', en: 'The Magic Mirror' }}>
      <div className="ka-mirror-row">
        <div className="ka-mirror"><MirrorBody on={on} />
          {partIds.filter((id) => !placed.includes(id)).map((id) => <button key={id} type="button" className={`ka-spot ${held ? 'ka-hot' : ''} ${oops?.place === id ? 'ka-filled' : ''}`} style={{ left: `${(parts[id].tap[0] / 220) * 100}%`, top: `${(parts[id].tap[1] / 310) * 100}%` }} aria-label={L(`Letak di ${parts[id].where.ms}`, `Put it at the ${parts[id].where.en}`)} onClick={() => drop(id)}>{oops?.place === id ? '' : '?'}</button>)}
        </div>
        {!all && <div className="ka-tray" role="group" aria-label={L('Bahagian tubuh', 'Body parts')}>{mission.tray.filter((id) => !placed.includes(id)).map((id) => <button key={id} type="button" className={`ka-tile ${held === id ? 'ka-on' : ''}`} aria-pressed={held === id} onClick={() => { setHeld(id); setOops(null); m.setSay({ ms: `Di mana tempat ${parts[id].name.ms}?`, en: `Where do${single(id) ? 'es' : ''} the ${parts[id].name.en} go?` }); }}><PartArt id={id} /><span>{tx(parts[id].name)}</span></button>)}</div>}
      </div>
      {all && <Next m={m} onClick={() => go('sense', mysteries[mission.senses[0]].clue)} />}
    </Play>;
  }

  if (stage === 'sense') {
    const id = mission.senses[i], last = i === mission.senses.length - 1;
    return <Play m={m} id="rumah" seg="tubuh" label={{ ms: 'Apa di Sebalik Itu?', en: 'What’s Hiding There?' }}>
      <MysteryArt id={id} open={open} />
      <p className="ka-q">{open ? `${tx(organs[id].name)}: ${tx(organs[id].sense)}` : L('Guna bahagian tubuh yang mana?', 'Which part of the body will you use?')}</p>
      {!open && <div className="ka-tiles ka-five">{(Object.keys(organs) as (keyof typeof organs)[]).map((o) => <button key={o} type="button" className="ka-tile" onClick={() => { if (o === id) { setOpen(true); m.hit('tubuh', mysteries[id].found); } else m.miss(organs[o].silly); }}><OrganArt id={o} /><span>{tx(organs[o].name)}</span></button>)}</div>}
      {open && <Next m={m} onClick={() => (last ? go('grow', { ms: 'Almari lama! Baju mana muat masa bayi?', en: 'The old cupboard! Which shirt fits the baby me?' }) : go('sense', mysteries[mission.senses[i + 1]].clue, i + 1))} />}
    </Play>;
  }

  if (stage === 'grow') {
    const age = ages[i], fits = age && shirts[age.id] === age.id;
    const wear = (id: SizeId) => {
      setShirts((s) => ({ ...s, [age.id]: id }));
      const f = fit(id, age.id);
      if (f !== 0) { m.miss(fitSilly[f]); return; }
      m.hit('besar', i === ages.length - 1 ? { ms: 'Semua muat! Tengok, saya makin besar dan tinggi.', en: 'They all fit! Look, I got bigger and taller.' } : { ms: 'Muat! Kemas betul.', en: 'It fits! Very smart.' });
    };
    return <Play m={m} id="rumah" seg="besar">
      <GrowWall shirts={shirts} now={age.id} />
      <p className="ka-q">{L(`Baju untuk saya ${age.name.ms}`, `A shirt for me ${age.name.en}`)}</p>
      {!fits && <div className="ka-tiles ka-shirts">{mission.shirts.map((id) => <button key={id} type="button" className="ka-tile" onClick={() => wear(id)}><ShirtArt id={id} /><span>{tx(shirtNames[id])}</span></button>)}</div>}
      {fits && <Next m={m} onClick={() => (i < ages.length - 1 ? go('grow', { ms: `Baju mana muat ${ages[i + 1].name.ms}?`, en: `Which shirt fits me ${ages[i + 1].name.en}?` }, i + 1) : go('growwhy', { ms: 'Fikir dahulu, kemudian pilih.', en: 'Think first, then choose.' }))} />}
    </Play>;
  }

  if (stage === 'growwhy') return <Play m={m} id="rumah" seg="besar">
    <GrowWall shirts={{ s: 's', m: 'm', l: 'l' }} now={null} />
    <Ask m={m} seg="besar" ask={growQ.ask} choices={mission.growChoices} answer={growQ.answer} right={{ ms: 'Betul! Setiap orang membesar ikut cara sendiri.', en: 'Right! Everyone grows in their own way.' }} silly={(c) => (c.ms === growQ.wrong[0].ms ? { ms: 'Adi periksa belakang… tiada ekor!', en: 'Adi checks behind him… no tail!' } : { ms: 'Kalau begitu, kita muat dalam cawan!', en: 'Then we’d fit inside a cup!' })} onDone={() => go('family', { ms: 'Siapa dalam keluarga kamu? Pilih sesiapa sahaja.', en: 'Who is in your family? Pick anyone you like.' })} />
  </Play>;

  const frame = <div className="ka-frame" role="group" aria-label={L('Bingkai keluarga', 'Family frame')}>
    {family.length ? family.map((id) => <figure key={id}><KinArt id={id} size={64} /><figcaption>{tx(kin[id])}</figcaption></figure>) : <p>{L('Bingkai ini kosong.', 'This frame is empty.')}</p>}
    {stage === 'love' && <p className="ka-hearts" role="img" aria-label={L(`${sent.length} hati`, `${sent.length} hearts`)}>{Array.from({ length: LOVES_TO_FIND }, (_, n) => <svg key={n} viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 21C2 14 1 9 4 5q4-4 8 1 4-5 8-1c3 4 2 9-8 16z" fill={n < sent.length ? '#d9341f' : '#ffffff'} stroke="#1a1a1a" strokeWidth="2" /></svg>)}</p>}
  </div>;

  if (stage === 'family') {
    const toggle = (id: KinId) => { setFamily((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])); m.setSay({ ms: 'Setiap keluarga berbeza, dan semuanya istimewa.', en: 'Every family is different, and every one is special.' }); };
    return <Play m={m} id="rumah" seg="kasih">
      {frame}
      <div className="ka-tiles ka-four">{kinIds.map((id) => <button key={id} type="button" className={`ka-tile ${family.includes(id) ? 'ka-on' : ''}`} aria-pressed={family.includes(id)} onClick={() => toggle(id)}><KinArt id={id} /><span>{tx(kin[id])}</span></button>)}</div>
      <button type="button" className="ka-go" disabled={!family.length} onClick={() => { m.step(); go('love', { ms: 'Isi empat hati! Cari cara menunjukkan kasih sayang.', en: 'Fill four hearts! Find ways to show love.' }); }}>{L('Bingkai siap', 'Frame it')}</button>
    </Play>;
  }

  if (stage === 'love') {
    const full = sent.length === LOVES_TO_FIND;
    const tap = (id: LoveId) => {
      if (sent.includes(id) || silly.includes(id) || full) return;
      if (loves[id].love) { setSent((s) => [...s, id]); m.hit('kasih', loves[id].say); } else { setSilly((s) => [...s, id]); m.miss(loves[id].say); }
    };
    return <Play m={m} id="rumah" seg="kasih">
      {frame}
      <div className="ka-choices ka-pair">{mission.loveTiles.map((id) => <button key={id} type="button" className={`ka-btn ${sent.includes(id) ? 'ka-right' : silly.includes(id) ? 'ka-wrong' : ''}`} aria-pressed={sent.includes(id)} onClick={() => tap(id)}>{tx(loves[id].name)}</button>)}</div>
      {full && <Next m={m} last onClick={() => { m.finish(); setStage('results'); }} />}
    </Play>;
  }

  return <Results m={m} id="rumah" again={begin} tryIt={{ ms: 'Cuba di luar skrin: tutup mata, sentuh tiga benda dan teka. Mana yang lembut? Mana yang kasar?', en: 'Try it off screen: close your eyes, touch three things and guess. Which is soft? Which is rough?' }}>{frame}</Results>;
}
