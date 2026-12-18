'use client';

import Link from 'next/link';
import { useState } from 'react';
import { alamPath, checkNeeds, createTamanMission, feelingNames, needs, readAlamProgress, recordTamanMission, tamanSegments, tamanStars, things, type Creature, type Feeling, type NeedId, type SegmentId, type TamanMission, type Tally } from '@/lib/learning/alam-manusia';
import type { Bi } from '@/lib/learning/lang';
import { useLang } from '../lang';
import { Adi, Badge, FeelingFace, NeedArt, Thing } from './art';
import { useAlamProgress } from './kampung-map';
import './alam.css';

type Stage = 'intro' | 'sort' | 'trait' | 'needs' | 'why' | 'needwant' | 'feel' | 'manage' | 'results';
const freshTally = (): Record<SegmentId, Tally> => ({ isih: { correct: 0, tries: 0 }, keperluan: { correct: 0, tries: 0 }, perasaan: { correct: 0, tries: 0 } });
const creatureName: Record<Creature, Bi> = { budak: { ms: 'budak', en: 'a child' }, kucing: { ms: 'kucing', en: 'a cat' }, pokok: { ms: 'pokok', en: 'a tree' } };
const feelingList: Feeling[] = ['gembira', 'sedih', 'cemas', 'marah'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const STEPS = 6 + 2 + 1 + 1 + 4 + 4; // sort, traits, needs, why, need-or-want, two feelings x (feel + manage)

/** Taman Alam: the first Kampung Adiwira mission (Tema 4.0, tajuk 4.1 Inspirasi Alam). */
export function TamanAlamGame() {
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const tx = (b: Bi) => b[lang];
  const progress = useAlamProgress();
  const [stage, setStage] = useState<Stage>('intro');
  const [m, setM] = useState<TamanMission | null>(null);
  const [i, setI] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [picked, setPicked] = useState<NeedId[]>([]);
  const [needsMissed, setNeedsMissed] = useState(false);
  const [tally, setTally] = useState(freshTally);
  const [mistakes, setMistakes] = useState(0);
  const [stars, setStars] = useState(0);
  const [done, setDone] = useState(0);
  const [say, setSay] = useState<Bi>({ ms: '', en: '' });

  const reset = () => { setWrong([]); setSolved(false); };
  const score = (seg: SegmentId, firstTry: boolean) => setTally((t) => ({ ...t, [seg]: { correct: t[seg].correct + (firstTry ? 1 : 0), tries: t[seg].tries + 1 } }));
  const miss = () => setMistakes((n) => n + 1);
  const next = () => setDone((d) => d + 1);
  const begin = () => {
    const p = readAlamProgress();
    setM(createTamanMission(Math.random, p.lastCreature ?? undefined));
    setI(0); reset(); setPicked([]); setNeedsMissed(false); setTally(freshTally()); setMistakes(0); setDone(0);
    setStage('sort'); setSay({ ms: 'Bahagian 1: Adakah benda ini benda hidup atau benda bukan hidup?', en: 'Part 1: Is this a living thing or a non-living thing?' });
  };
  const top = <div className="ka-top"><Adi size={40} /><strong>Taman Alam</strong><Link href={alamPath} className="ka-chip">Kampung Adiwira</Link></div>;
  const head = (seg: number, label: string) => <>{top}<div className="ka-bar" aria-hidden="true"><span style={{ width: `${(Math.min(done, STEPS) / STEPS) * 100}%` }} /></div><p className="ka-seg">{L(`Bahagian ${seg}/3`, `Part ${seg}/3`)} · {label}</p><p className="ka-say" aria-live="polite">{tx(say)}</p></>;
  const shell = (phase: string, seg: SegmentId | undefined, body: React.ReactNode) => <div className="ka ka-shell" data-game-phase={phase} data-segment={seg} lang={lang}><div className="ka-body">{body}</div></div>;

  /** A one-answer question with Bi choices; `after` runs when the child presses Next. */
  const choose = (seg: SegmentId, choices: Bi[], answer: Bi, right: Bi, hint: Bi, after: () => void, last = false) => <>
    <div className="ka-choices">{choices.map((c) => { const key = c.ms; return <button key={key} type="button" className={`ka-btn ${solved && key === answer.ms ? 'ka-right' : wrong.includes(key) ? 'ka-wrong' : ''}`} aria-pressed={solved && key === answer.ms}
      onClick={() => { if (solved || wrong.includes(key)) return; if (key === answer.ms) { if (!wrong.length) score(seg, true); setSolved(true); setSay(right); next(); } else { if (!wrong.length) score(seg, false); miss(); setWrong((w) => [...w, key]); setSay(hint); } }}>{tx(c)}</button>; })}</div>
    {solved && <button type="button" className="ka-go" onClick={() => { reset(); after(); }}>{last ? L('Tamat misi', 'Finish the mission') : L('Seterusnya', 'Next')}</button>}
  </>;

  if (stage === 'intro' || !m) return shell('intro', undefined, <>
    {top}
    <p className="ka-say">{L('Selamat datang ke Taman Alam! Misi kamu ada tiga bahagian. Siapkan semuanya untuk dapatkan lencana Taman Alam.', 'Welcome to the Nature Park! Your mission has three parts. Finish them all to earn the Nature Park badge.')}</p>
    <ol className="ka-plan">{tamanSegments.map((s, n) => <li key={s.id}><span className="ka-num">{n + 1}</span><span><strong>{tx(s.name)}</strong><small>{s.standards.join(', ')}</small></span></li>)}</ol>
    {progress && progress.missions > 0 && <p className="ka-muted">{L(`Kamu sudah menyiapkan ${progress.missions} misi. Bintang terbaik: ${progress.bestStars}.`, `You have finished ${progress.missions} ${progress.missions === 1 ? 'mission' : 'missions'}. Best stars: ${progress.bestStars}.`)}</p>}
    <button type="button" className="ka-go" onClick={begin}>{L('Mula misi', 'Start the mission')}</button>
  </>);

  if (stage === 'sort') {
    const id = m.sort[i], living = things[id].living;
    const answer = living ? 'hidup' : 'bukan';
    const pickSide = (side: string) => {
      if (solved || wrong.includes(side)) return;
      if (side === answer) { if (!wrong.length) score('isih', true); setSolved(true); next(); setSay(living ? { ms: `Betul! ${cap(things[id].name.ms)} ialah benda hidup. Ia bernafas dan membesar.`, en: `Right! A ${things[id].name.en} is a living thing. It breathes and grows.` } : { ms: `Betul! ${cap(things[id].name.ms)} ialah benda bukan hidup. Ia tidak bernafas dan tidak membesar.`, en: `Right! A ${things[id].name.en} is a non-living thing. It does not breathe or grow.` }); }
      else { if (!wrong.length) score('isih', false); miss(); setWrong([side]); setSay({ ms: 'Hampir! Fikir: adakah ia bernafas, makan dan membesar?', en: 'Nearly! Think: does it breathe, eat and grow?' }); }
    };
    return shell('playing', 'isih', <>{head(1, tx(tamanSegments[0].name))}
      <div className="ka-thing"><Thing id={id} size={150} /><p>{tx(things[id].name)}</p></div>
      <div className="ka-two">
        <button type="button" className={`ka-btn ka-big ${solved && answer === 'hidup' ? 'ka-right' : wrong.includes('hidup') ? 'ka-wrong' : ''}`} onClick={() => pickSide('hidup')}>{L('Benda hidup', 'Living thing')}</button>
        <button type="button" className={`ka-btn ka-big ${solved && answer === 'bukan' ? 'ka-right' : wrong.includes('bukan') ? 'ka-wrong' : ''}`} onClick={() => pickSide('bukan')}>{L('Benda bukan hidup', 'Non-living thing')}</button>
      </div>
      {solved && <button type="button" className="ka-go" onClick={() => { reset(); if (i < m.sort.length - 1) { setI(i + 1); setSay({ ms: 'Benda seterusnya: hidup atau bukan hidup?', en: 'Next thing: living or non-living?' }); } else { setI(0); setStage('trait'); setSay({ ms: 'Sekarang, kenal ciri-cirinya.', en: 'Now, get to know their features.' }); } }}>{L('Seterusnya', 'Next')}</button>}
      <p className="ka-muted">{i + 1} / {m.sort.length}</p>
    </>);
  }

  if (stage === 'trait') {
    const q = m.traitQs[i];
    return shell('playing', 'isih', <>{head(1, L('Ciri benda hidup dan bukan hidup', 'Features of living and non-living things'))}
      <p className="ka-q">{q.living ? L('Yang manakah ciri benda hidup?', 'Which is a feature of a living thing?') : L('Yang manakah ciri benda bukan hidup?', 'Which is a feature of a non-living thing?')}</p>
      {choose('isih', q.choices, q.answer, { ms: 'Betul!', en: 'Right!' }, { ms: 'Hampir! Ingat kucing (hidup) dan batu (bukan hidup).', en: 'Nearly! Think of a cat (living) and a stone (non-living).' }, () => {
        if (i === 0) { setI(1); setSay({ ms: 'Satu lagi.', en: 'One more.' }); }
        else { setI(0); setPicked([]); setNeedsMissed(false); setStage('needs'); setSay({ ms: `Bahagian 2: Apakah keperluan asas ${creatureName[m.creature].ms}? Pilih semua, kemudian tekan Semak.`, en: `Part 2: What are the basic needs of ${creatureName[m.creature].en}? Choose them all, then press Check.` }); }
      })}
    </>);
  }

  if (stage === 'needs') {
    const toggle = (n: NeedId) => { if (solved) return; setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n])); };
    const check = () => {
      const r = checkNeeds(m.creature, picked);
      if (!r.missing.length && !r.extra.length) { score('keperluan', !needsMissed); setSolved(true); next(); setSay(m.creature === 'pokok' ? { ms: 'Betul! Tumbuhan perlukan air, udara dan cahaya matahari.', en: 'Right! Plants need water, air and sunlight.' } : { ms: 'Betul! Manusia dan haiwan perlukan air, udara, makanan dan tempat perlindungan.', en: 'Right! People and animals need water, air, food and shelter.' }); return; }
      if (!needsMissed) miss();
      setNeedsMissed(true);
      setSay(r.extra.some((n) => !needs[n].basic) ? { ms: 'Hampir! Ada benda yang bukan keperluan asas. Ia boleh hidup tanpanya.', en: 'Nearly! Something there is not a basic need. It can live without it.' } : { ms: 'Hampir! Ada keperluan asas yang belum dipilih.', en: 'Nearly! A basic need is still missing.' });
    };
    return shell('playing', 'keperluan', <>{head(2, tx(tamanSegments[1].name))}
      <div className="ka-creature"><Thing id={m.creature} size={110} /><p>{tx(creatureName[m.creature])}</p></div>
      <div className="ka-tiles">{m.needTiles.map((n) => <button key={n} type="button" className={`ka-tile ${picked.includes(n) ? 'ka-on' : ''}`} aria-pressed={picked.includes(n)} onClick={() => toggle(n)}><NeedArt id={n} /><span>{tx(needs[n].name)}</span></button>)}</div>
      {!solved ? <button type="button" className="ka-go" disabled={!picked.length} onClick={check}>{L('Semak', 'Check')}</button>
        : <button type="button" className="ka-go" onClick={() => { reset(); setStage('why'); setSay({ ms: 'Kenapa keperluan ini penting?', en: 'Why does this need matter?' }); }}>{L('Seterusnya', 'Next')}</button>}
    </>);
  }

  if (stage === 'why') return shell('playing', 'keperluan', <>{head(2, L('Kepentingan keperluan asas', 'Why basic needs matter'))}
    <div className="ka-creature"><NeedArt id={m.whyQ.need} size={96} /></div>
    <p className="ka-q">{L(`Kenapa kita perlukan ${needs[m.whyQ.need].name.ms}?`, `Why do we need ${needs[m.whyQ.need].name.en}?`)}</p>
    {choose('keperluan', m.whyQ.choices, m.whyQ.answer, { ms: 'Betul!', en: 'Right!' }, { ms: 'Hampir! Bayangkan jika kita tidak ada benda ini.', en: 'Nearly! Imagine having none of it.' }, () => { setI(0); setStage('needwant'); setSay({ ms: 'Keperluan asas atau kehendak? Keperluan mesti ada untuk hidup. Kehendak ialah benda yang kita mahu.', en: 'Basic need or want? A need is something we must have to live. A want is something we would like.' }); })}
  </>);

  if (stage === 'needwant') {
    const n = m.needOrWant[i], basic = needs[n].basic, answer = basic ? 'need' : 'want';
    const pickSide = (side: string) => {
      if (solved || wrong.includes(side)) return;
      if (side === answer) { if (!wrong.length) score('keperluan', true); setSolved(true); next(); setSay(basic ? { ms: `Betul! Kita mesti ada ${needs[n].name.ms} untuk terus hidup.`, en: `Right! We must have ${needs[n].name.en} to stay alive.` } : { ms: `Betul! ${cap(needs[n].name.ms)} ialah kehendak. Seronok ada, tetapi kita boleh hidup tanpanya.`, en: `Right! ${cap(needs[n].name.en)}: that’s a want. Nice to have, but we can live without it.` }); }
      else { if (!wrong.length) score('keperluan', false); miss(); setWrong([side]); setSay({ ms: 'Hampir! Boleh kita hidup tanpanya?', en: 'Nearly! Could we live without it?' }); }
    };
    return shell('playing', 'keperluan', <>{head(2, L('Keperluan atau kehendak?', 'Need or want?'))}
      <div className="ka-thing"><NeedArt id={n} size={130} /><p>{tx(needs[n].name)}</p></div>
      <div className="ka-two">
        <button type="button" className={`ka-btn ka-big ${solved && answer === 'need' ? 'ka-right' : wrong.includes('need') ? 'ka-wrong' : ''}`} onClick={() => pickSide('need')}>{L('Keperluan asas', 'Basic need')}</button>
        <button type="button" className={`ka-btn ka-big ${solved && answer === 'want' ? 'ka-right' : wrong.includes('want') ? 'ka-wrong' : ''}`} onClick={() => pickSide('want')}>{L('Kehendak', 'Want')}</button>
      </div>
      {solved && <button type="button" className="ka-go" onClick={() => { reset(); if (i < m.needOrWant.length - 1) setI(i + 1); else { setI(0); setStage('feel'); setSay({ ms: 'Bahagian 3: Bayangkan situasi ini. Apakah perasaan kamu?', en: 'Part 3: Imagine this happens. How would you feel?' }); } }}>{L('Seterusnya', 'Next')}</button>}
      <p className="ka-muted">{i + 1} / {m.needOrWant.length}</p>
    </>);
  }

  if (stage === 'feel' || stage === 'manage') {
    const f = m.feelings[i];
    const card = <div className="ka-situation">{tx(f.situation.text)}</div>;
    if (stage === 'feel') return shell('playing', 'perasaan', <>{head(3, tx(tamanSegments[2].name))}
      {card}
      <p className="ka-q">{L('Apakah perasaan kamu?', 'How would you feel?')}</p>
      <div className="ka-feelings">{feelingList.map((fe) => <button key={fe} type="button" className="ka-feel" onClick={() => { next(); setStage('manage'); setSay(fe === f.situation.usual ? { ms: `Ramai rakan pun rasa ${feelingNames[fe].ms}. Apa yang patut kamu buat?`, en: `Lots of children feel ${feelingNames[fe].en} too. What should you do?` } : { ms: `Tidak mengapa rasa ${feelingNames[fe].ms}. Setiap orang boleh rasa berbeza. Ramai rakan rasa ${feelingNames[f.situation.usual].ms}. Apa yang patut kamu buat?`, en: `It’s fine to feel ${feelingNames[fe].en}. People can feel differently. Many children feel ${feelingNames[f.situation.usual].en}. What should you do?` }); }}><FeelingFace feeling={fe} /><span>{tx(feelingNames[fe])}</span></button>)}</div>
    </>);
    const last = i === m.feelings.length - 1;
    return shell('playing', 'perasaan', <>{head(3, L('Cara mengurus perasaan', 'Managing the feeling'))}
      {card}
      <p className="ka-q">{L('Apa yang patut kamu buat?', 'What should you do?')}</p>
      {choose('perasaan', f.choices, f.situation.manage, { ms: 'Betul! Itu cara yang baik.', en: 'Right! That’s a good way.' }, { ms: 'Hampir! Pilih cara yang selamat dan baik untuk semua.', en: 'Nearly! Choose the way that is safe and kind to everyone.' }, () => {
        if (!last) { setI(i + 1); setStage('feel'); setSay({ ms: 'Situasi seterusnya. Apakah perasaan kamu?', en: 'Next situation. How would you feel?' }); return; }
        const s = tamanStars(mistakes); setStars(s);
        recordTamanMission({ stars: s, creature: m.creature, segments: tally });
        setStage('results');
      }, last)}
    </>);
  }

  return shell('results', undefined, <>{top}
    <div className="ka-center">
      <Badge id="taman" on size={84} />
      <h2>{L('Lencana Taman Alam diperoleh!', 'Nature Park badge earned!')}</h2>
      <div className="ka-stars" role="img" aria-label={L(`${stars} bintang`, `${stars} stars`)}>{[1, 2, 3].map((n) => <svg key={n} viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.4 4.6L18.2 22 12 18.1 5.8 22l1.6-7.8L2 9.6 9 9z" fill={n <= stars ? '#ffce00' : '#e2e2e2'} stroke="#1a1a1a" strokeWidth="1.5" strokeLinejoin="round" /></svg>)}</div>
      <ul className="ka-summary">{tamanSegments.map((s) => <li key={s.id}><strong>{tx(s.name)}</strong> {L(`${tally[s.id].correct}/${tally[s.id].tries} betul pada cubaan pertama`, `${tally[s.id].correct}/${tally[s.id].tries} right first time`)}</li>)}</ul>
      <p className="ka-muted">{L('Cuba di luar skrin: jalan-jalan di taman atau halaman, kemudian kira benda hidup dan benda bukan hidup yang kamu nampak.', 'Try it off screen: walk round a park or garden and count the living and non-living things you see.')}</p>
      <div className="ka-row"><button type="button" className="ka-go" onClick={begin}>{L('Misi baharu', 'New mission')}</button><Link href={alamPath} className="ka-ghost">{L('Kembali ke kampung', 'Back to the village')}</Link></div>
    </div>
  </>);
}
