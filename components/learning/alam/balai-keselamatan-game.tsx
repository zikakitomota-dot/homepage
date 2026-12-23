'use client';

import { useState } from 'react';
import type { Bi } from '@/lib/learning/lang';
import { EMERGENCY, balaiScored, calls, createBalaiMission, details, screens, spotPlaces, teams, unsafeIn, type BalaiMission, type ScreenId, type TeamId } from '@/lib/learning/balai-keselamatan';
import { Ask, Intro, Next, Play, Results, useMission } from './mission';
import { CallArt, NosyFox, ScreenArt, TeamArt } from './places-art';

type Stage = 'intro' | 'patrol' | 'dial' | 'call' | 'safe' | 'plight' | 'results';
const STEPS = balaiScored.situasi + balaiScored.pasukan + balaiScored.maklumat;
const CALL_SAY: Bi = { ms: 'Dengar panggilan ini. Hantar pasukan yang betul!', en: 'Listen to this call. Send the right team!' };
const FOX_SAY: Bi = { ms: 'Ini Musang Sibuk. Dia suka bertanya! Yang mana rahsia? Kunci peti!', en: 'This is Nosy Fox. He asks a lot! Which are secrets? Lock the safe!' };

/** Balai Keselamatan: watch the screens, ring 999, send the team, then keep secrets from a nosy fox. */
export function BalaiKeselamatanGame() {
  const m = useMission('balai', STEPS);
  const { L, tx } = m;
  const [stage, setStage] = useState<Stage>('intro');
  const [mission, setMission] = useState<BalaiMission | null>(null);
  const [i, setI] = useState(0);
  const [fixed, setFixed] = useState<ScreenId[]>([]);
  const [alarm, setAlarm] = useState<ScreenId | null>(null);
  const [dialled, setDialled] = useState('');
  const [sentTeam, setSentTeam] = useState<TeamId | null>(null);
  const [reply, setReply] = useState<'lock' | 'tell' | null>(null);

  const go = (to: Stage, words: Bi, at = 0) => { setStage(to); setI(at); setSentTeam(null); setReply(null); setAlarm(null); m.setSay(words); };
  const begin = () => { setMission(createBalaiMission()); setFixed([]); setDialled(''); m.begin({ ms: 'Tekan skrin yang tidak selamat!', en: 'Tap any screen that’s not safe!' }); setStage('patrol'); setI(0); setAlarm(null); setSentTeam(null); setReply(null); };

  if (stage === 'intro' || !mission) return <Intro m={m} id="balai" onStart={begin} words={{ ms: 'Selamat datang ke Balai Keselamatan! Hari ini, kamu ketua balai.', en: 'Welcome to the Safety Station! Today, you are the chief.' }} />;

  if (stage === 'patrol') {
    const wall = mission.walls[i], clear = unsafeIn(wall.place).every((id) => fixed.includes(id));
    const tap = (id: ScreenId) => {
      if (clear || fixed.includes(id)) return;
      if (screens[id].safe) { setAlarm(id); m.miss(screens[id].say); } else { setAlarm(null); setFixed((f) => [...f, id]); m.hit('situasi', screens[id].say); }
    };
    return <Play m={m} id="balai" seg="situasi">
      <p className="ka-q">{tx(spotPlaces.find((p) => p.id === wall.place)!.name)}</p>
      <div className="ka-screens">{wall.tiles.map((id) => <button key={id} type="button" className={`ka-screen ${fixed.includes(id) || (clear && screens[id].safe) ? 'ka-safe' : ''} ${alarm === id ? 'ka-alarm' : ''}`} aria-pressed={fixed.includes(id)} onClick={() => tap(id)}><ScreenArt id={id} fixed={fixed.includes(id)} /><span>{fixed.includes(id) || (clear && screens[id].safe) ? L('Selamat! ', 'Safe! ') : ''}{fixed.includes(id) ? '' : tx(screens[id].name)}</span></button>)}</div>
      {clear && <Next m={m} onClick={() => (i < mission.walls.length - 1 ? go('patrol', { ms: 'Skrin baharu! Mana yang tidak selamat?', en: 'New screens! What’s not safe?' }, i + 1) : go('dial', { ms: 'Kecemasan! Beritahu orang dewasa dahulu. Kemudian, nombor apa yang kita dail?', en: 'Emergency! Tell a grown-up first. Then, which number do we ring?' }))} />}
    </Play>;
  }

  if (stage === 'dial') {
    const through = dialled === EMERGENCY;
    const press = (d: string) => {
      if (through) return;
      if (d !== EMERGENCY[dialled.length]) { setDialled(''); m.miss({ ms: 'Helo? Ini kedai pisang goreng! Cuba nombor kecemasan: tiga angka 9.', en: 'Hello? This is the banana fritter stall! Try the emergency number: three 9s.' }); return; }
      const now = dialled + d; setDialled(now);
      if (now === EMERGENCY) m.hit('pasukan', { ms: '999! Balai sedia. Nombor ini untuk kecemasan sebenar sahaja.', en: '999! The station is ready. This number is only for real emergencies.' });
    };
    return <Play m={m} id="balai" seg="pasukan">
      <div className="ka-phone-toy"><p className="ka-dial" aria-live="polite">{dialled.padEnd(3, '•')}</p>
        <div className="ka-keys">{['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((d) => <button key={d} type="button" onClick={() => press(d)}>{d}</button>)}</div>
        <small>{L('Telefon mainan. Ia tidak membuat panggilan sebenar.', 'A toy phone. It never makes a real call.')}</small></div>
      {through && <Next m={m} onClick={() => go('call', CALL_SAY)} />}
    </Play>;
  }

  if (stage === 'call') {
    const id = mission.calls[i], right = sentTeam === id, last = i === mission.calls.length - 1;
    const send = (t: TeamId) => { if (right) return; setSentTeam(t); if (t === id) m.hit('pasukan', teams[t].job); else m.miss(teams[t].silly); };
    return <Play m={m} id="balai" seg="pasukan" label={{ ms: 'Hantar Pasukan', en: 'Send the Team' }}>
      <CallArt id={id} />
      <p className="ka-q">{tx(calls[id])}</p>
      <div className="ka-two ka-garage">{mission.garage.map((t) => <button key={t} type="button" className={`ka-pose ${sentTeam === t ? (right ? 'ka-right' : 'ka-wrong') : ''}`} aria-pressed={right && sentTeam === t} onClick={() => send(t)}><TeamArt id={t} /><span>{tx(teams[t].name)}</span></button>)}</div>
      {right && <Next m={m} onClick={() => (last ? go('safe', FOX_SAY) : go('call', i + 1 === mission.calls.length - 1 ? { ms: 'Syabas! Satu soalan terakhir di radio.', en: 'Well done! One last question on the radio.' } : CALL_SAY, i + 1))} />}
    </Play>;
  }

  if (stage === 'safe') {
    const d = details[mission.details[i]], right = reply !== null && (reply === 'lock') === d.lock, last = i === mission.details.length - 1;
    const act = (r: 'lock' | 'tell') => {
      if (right) return;
      setReply(r);
      if ((r === 'lock') === d.lock) m.hit('maklumat', d.lock ? { ms: 'Klang! Rahsia selamat. Jangan beri kepada orang yang tidak dikenali.', en: 'Clang! Secret safe. Don’t give it to people you don’t know.' } : { ms: 'Boleh! Ini bukan rahsia.', en: 'Sure! That’s no secret.' });
      else m.miss(d.lock ? { ms: 'Eh, tunggu! Musang sudah keluarkan buku nota. Itu rahsia!', en: 'Wait! The fox has his notebook out. That’s a secret!' } : { ms: 'Klang! Peti penuh dengan soalan lucu. Ini bukan rahsia.', en: 'Clang! The safe is full of silly questions. This one’s no secret.' });
    };
    return <Play m={m} id="balai" seg="maklumat">
      <NosyFox shut={right && d.lock} />
      <p className="ka-q">“{tx(d.ask)}”</p>
      {!right && <div className="ka-two"><button type="button" className="ka-btn ka-big" onClick={() => act('lock')}>{L('Rahsia! Kunci', 'Secret! Lock it')}</button><button type="button" className="ka-btn ka-big" onClick={() => act('tell')}>{L('Boleh jawab', 'OK to answer')}</button></div>}
      {right && <Next m={m} onClick={() => (last ? go('plight', { ms: 'Akhir sekali: kamu buat apa?', en: 'Last of all: what would you do?' }) : go('safe', { ms: 'Musang bertanya lagi! Rahsia atau bukan?', en: 'The fox asks again! Secret or not?' }, i + 1))} />}
      <p className="ka-muted">{i + 1} / {mission.details.length}</p>
    </Play>;
  }

  if (stage === 'plight') {
    const { plight, choices } = mission.plights[i], last = i === mission.plights.length - 1;
    return <Play m={m} id="balai" seg="maklumat" label={{ ms: 'Apa Kamu Buat?', en: 'What Would You Do?' }}>
      <p className="ka-situation">{tx(plight.text)}</p>
      <Ask key={plight.id} m={m} seg="maklumat" ask={{ ms: 'Pilih tindakan yang selamat.', en: 'Choose the safe thing to do.' }} choices={choices} answer={plight.answer} last={last}
        right={{ ms: 'Bijak! Orang dewasa yang dipercayai boleh membantu.', en: 'Smart! A grown-up you trust can help.' }} silly={(c) => plight.wrong.find((w) => w.text.ms === c.ms)!.silly}
        onDone={() => { if (last) { m.finish(); setStage('results'); } else go('plight', { ms: 'Satu lagi. Kamu buat apa?', en: 'One more. What would you do?' }, i + 1); }} />
    </Play>;
  }

  return <Results m={m} id="balai" again={begin} tryIt={{ ms: 'Cuba di luar skrin: bincang dengan keluarga. Siapa tiga orang dewasa yang kamu percayai?', en: 'Try it off screen: talk with your family. Who are three grown-ups you trust?' }} />;
}
