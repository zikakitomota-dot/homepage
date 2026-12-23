'use client';

import Link from 'next/link';
import { useState } from 'react';
import { alamPath, klinikSegments, missionStars, recordKlinikMission, type KlinikSegmentId, type Tally } from '@/lib/learning/alam-manusia';
import { care, checkCare, createKlinikMission, dishes, habits, klinikScored, meals, postures, washSteps, type CareId, type DishId, type HabitId, type KlinikMission, type MealId, type WashId } from '@/lib/learning/klinik-ceria';
import type { Bi } from '@/lib/learning/lang';
import { useLang } from '../lang';
import { Adi, Badge, Stars } from './art';
import { useAlamProgress } from './kampung-map';
import { CareArt, DishArt, HabitArt, PostureArt, SkyArt, WashArt } from './klinik-art';
import './alam.css';

type Stage = 'intro' | 'care' | 'habit' | 'wash' | 'meal' | 'dish' | 'mealwhy' | 'posture' | 'sleep' | 'results';
const freshTally = (): Record<KlinikSegmentId, Tally> => ({ bersih: { correct: 0, tries: 0 }, makan: { correct: 0, tries: 0 }, postur: { correct: 0, tries: 0 } });
const STEPS = Object.values(klinikScored).reduce((a, b) => a + b, 0) + meals.length; // every scored answer, plus one dish per meal
const mealOf = (id: MealId) => meals.find((x) => x.id === id)!;
const washName = (id: WashId) => washSteps.find((s) => s.id === id)!.name;
const RIGHT: Bi = { ms: 'Betul!', en: 'Right!' };

/** Klinik Ceria: the second Kampung Adiwira mission (Tema 2.0, tajuk 2.1 Segar dan Ceria). */
export function KlinikCeriaGame() {
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const tx = (b: Bi) => b[lang];
  const mine = useAlamProgress()?.klinik;
  const [stage, setStage] = useState<Stage>('intro');
  const [m, setM] = useState<KlinikMission | null>(null);
  const [i, setI] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [picked, setPicked] = useState<CareId[]>([]);
  const [washed, setWashed] = useState<WashId[]>([]);
  const [missed, setMissed] = useState(false);
  const [menu, setMenu] = useState<Partial<Record<MealId, DishId>>>({});
  const [tally, setTally] = useState(freshTally);
  const [mistakes, setMistakes] = useState(0);
  const [stars, setStars] = useState(0);
  const [done, setDone] = useState(0);
  const [say, setSay] = useState<Bi>({ ms: '', en: '' });

  const reset = () => { setWrong([]); setSolved(false); setMissed(false); };
  const score = (seg: KlinikSegmentId, firstTry: boolean) => setTally((t) => ({ ...t, [seg]: { correct: t[seg].correct + (firstTry ? 1 : 0), tries: t[seg].tries + 1 } }));
  const next = () => setDone((d) => d + 1);
  const go = (to: Stage, at: number, words: Bi) => { reset(); setI(at); setStage(to); setSay(words); };
  const begin = () => {
    setM(createKlinikMission());
    setPicked([]); setWashed([]); setMenu({}); setTally(freshTally()); setMistakes(0); setDone(0);
    go('care', 0, { ms: 'Bahagian 1: Pilih semua cara menjaga kesihatan diri. Kemudian tekan Semak.', en: 'Part 1: Choose all the ways to stay healthy. Then press Check.' });
  };
  const finish = () => {
    const s = missionStars(mistakes); setStars(s);
    recordKlinikMission({ stars: s, segments: tally });
    setStage('results');
  };

  const top = <div className="ka-top"><Adi size={40} /><strong>{L('Klinik Ceria', 'Cheerful Clinic')}</strong><Link href={alamPath} className="ka-chip">{L('Kampung Adiwira', 'Superhero Village')}</Link></div>;
  const head = (seg: number, label: string) => <>{top}<div className="ka-bar" aria-hidden="true"><span style={{ width: `${(Math.min(done, STEPS) / STEPS) * 100}%` }} /></div><p className="ka-seg">{L(`Bahagian ${seg}/3`, `Part ${seg}/3`)} · {label}</p><p className="ka-say" aria-live="polite">{tx(say)}</p></>;
  const shell = (phase: string, seg: KlinikSegmentId | undefined, body: React.ReactNode) => <div className="ka ka-shell" data-game-phase={phase} data-segment={seg} lang={lang}><div className="ka-body">{body}</div></div>;
  const nextButton = (after: () => void, last = false) => solved && <button type="button" className="ka-go" onClick={after}>{last ? L('Tamat misi', 'Finish the mission') : L('Seterusnya', 'Next')}</button>;
  const mark = (key: string, answer: string) => (solved && key === answer ? 'ka-right' : wrong.includes(key) ? 'ka-wrong' : '');

  /** One try at a question with a single right answer. */
  const answerWith = (seg: KlinikSegmentId, key: string, answer: string, right: Bi, hint: Bi) => {
    if (solved || wrong.includes(key)) return;
    if (!wrong.length) score(seg, key === answer);
    if (key === answer) { setSolved(true); setSay(right); next(); } else { setMistakes((n) => n + 1); setWrong((w) => [...w, key]); setSay(hint); }
  };
  const choices = (seg: KlinikSegmentId, list: { key: string; text: Bi }[], answer: string, right: Bi, hint: Bi) => <div className="ka-choices">{list.map(({ key, text }) => <button key={key} type="button" className={`ka-btn ${mark(key, answer)}`} aria-pressed={solved && key === answer} onClick={() => answerWith(seg, key, answer, right, hint)}>{tx(text)}</button>)}</div>;

  if (stage === 'intro' || !m) return shell('intro', undefined, <>
    {top}
    <p className="ka-say">{L('Selamat datang ke Klinik Ceria! Siapkan tiga bahagian untuk dapatkan lencana.', 'Welcome to the Cheerful Clinic! Finish three parts to earn the badge.')}</p>
    <ol className="ka-plan">{klinikSegments.map((s, n) => <li key={s.id}><span className="ka-num">{n + 1}</span><span><strong>{tx(s.name)}</strong><small>{s.standards.join(', ')}</small></span></li>)}</ol>
    {!!mine?.missions && <p className="ka-muted">{L(`Kamu sudah menyiapkan ${mine.missions} misi. Bintang terbaik: ${mine.bestStars}.`, `You have finished ${mine.missions} ${mine.missions === 1 ? 'mission' : 'missions'}. Best stars: ${mine.bestStars}.`)}</p>}
    <button type="button" className="ka-go" onClick={begin}>{L('Mula misi', 'Start the mission')}</button>
  </>);

  if (stage === 'care') {
    const toggle = (id: CareId) => { if (!solved) setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])); };
    const check = () => {
      const r = checkCare(picked);
      if (!r.missing.length && !r.extra.length) { score('bersih', !missed); setSolved(true); next(); setSay({ ms: 'Betul! Bersenam, makan makanan seimbang dan jaga kebersihan.', en: 'Right! Exercise, eat balanced food and keep clean.' }); return; }
      if (!missed) setMistakes((n) => n + 1);
      setMissed(true);
      setSay(r.extra.length ? { ms: 'Hampir! Ada pilihan yang membuat kita letih.', en: 'Nearly! Something you chose makes us tired.' } : { ms: 'Hampir! Ada lagi cara yang belum dipilih.', en: 'Nearly! There is still another way to choose.' });
    };
    return shell('playing', 'bersih', <>{head(1, tx(klinikSegments[0].name))}
      <div className="ka-tiles">{m.careTiles.map((id) => <button key={id} type="button" className={`ka-tile ${picked.includes(id) ? 'ka-on' : ''}`} aria-pressed={picked.includes(id)} onClick={() => toggle(id)}><CareArt id={id} /><span>{tx(care[id].name)}</span></button>)}</div>
      {!solved && <button type="button" className="ka-go" disabled={!picked.length} onClick={check}>{L('Semak', 'Check')}</button>}
      {nextButton(() => go('habit', 0, { ms: 'Jom jaga kebersihan diri. Pilih sebabnya.', en: 'Let’s keep clean. Choose the reason.' }))}
    </>);
  }

  if (stage === 'habit') {
    const q = m.habitQs[i], h = habits[q.id];
    return shell('playing', 'bersih', <>{head(1, L('Kenapa jaga kebersihan?', 'Why keep clean?'))}
      <div className="ka-thing"><HabitArt id={q.id} /><p>{tx(h.name)}</p></div>
      <p className="ka-q">{tx(h.ask)}</p>
      {choices('bersih', q.choices.map((id: HabitId) => ({ key: id, text: habits[id].reason })), q.id, RIGHT, { ms: 'Hampir! Lihat gambar dan cuba lagi.', en: 'Nearly! Look at the picture and try again.' })}
      {nextButton(() => (i < m.habitQs.length - 1 ? go('habit', i + 1, { ms: 'Pilih sebabnya.', en: 'Choose the reason.' }) : go('wash', 0, { ms: 'Jom cuci tangan! Tekan gambar mengikut urutan.', en: 'Let’s wash our hands! Tap the pictures in order.' })))}
    </>);
  }

  if (stage === 'wash') {
    const tap = (id: WashId) => {
      if (solved || washed.includes(id)) return;
      if (id !== washSteps[washed.length].id) { if (!missed) setMistakes((n) => n + 1); setMissed(true); setSay(washed.length ? { ms: `Hampir! Apa selepas “${washName(washed[washed.length - 1]).ms}”?`, en: `Nearly! What comes after “${washName(washed[washed.length - 1]).en}”?` } : { ms: 'Hampir! Mula dengan air.', en: 'Nearly! Start with water.' }); return; }
      const now = [...washed, id]; setWashed(now);
      if (now.length === washSteps.length) { score('bersih', !missed); setSolved(true); next(); setSay({ ms: 'Tangan sudah bersih! Jom tunjuk cara itu dengan tangan kamu.', en: 'Clean hands! Now show the steps with your own hands.' }); } else setSay({ ms: `${washName(id).ms}. Kemudian?`, en: `${washName(id).en}. What next?` });
    };
    return shell('playing', 'bersih', <>{head(1, L('Cuci tangan', 'Washing hands'))}
      <div className="ka-tiles">{m.washTiles.map((id) => { const at = washed.indexOf(id); return <button key={id} type="button" className={`ka-tile ${at >= 0 ? 'ka-on' : ''}`} aria-pressed={at >= 0} onClick={() => tap(id)}>{at >= 0 && <b className="ka-order">{at + 1}</b>}<WashArt id={id} /><span>{tx(washName(id))}</span></button>; })}</div>
      {nextButton(() => go('meal', 0, { ms: 'Bahagian 2: Ada tiga hidangan makan utama sehari. Yang mana sekarang?', en: 'Part 2: There are three main meals a day. Which one is it now?' }))}
    </>);
  }

  if (stage === 'meal' || stage === 'dish') {
    const q = m.mealQs[i], meal = mealOf(q.id), lastMeal = i === m.mealQs.length - 1;
    if (stage === 'meal') return shell('playing', 'makan', <>{head(2, tx(klinikSegments[1].name))}
      <div className="ka-thing"><SkyArt id={q.id} /><p>{tx(meal.time)}</p></div>
      {choices('makan', q.choices.map((id) => ({ key: id, text: mealOf(id).name })), q.id, { ms: `Betul! Ini masa untuk ${meal.name.ms}.`, en: `Right! It’s time for ${meal.name.en}.` }, { ms: 'Hampir! Lihat langit dalam gambar.', en: 'Nearly! Look at the sky in the picture.' })}
      {nextButton(() => go('dish', i, { ms: `Rancang menu kamu. Pilih satu untuk ${meal.name.ms}.`, en: `Plan your menu. Choose one for ${meal.name.en}.` }))}
    </>);
    const choose = (id: DishId) => {
      setMenu((x) => ({ ...x, [q.id]: id })); next();
      if (lastMeal) go('mealwhy', 0, { ms: 'Menu kamu sudah siap!', en: 'Your menu is ready!' });
      else go('meal', i + 1, { ms: 'Masa berlalu. Hidangan yang mana sekarang?', en: 'Time goes by. Which meal is it now?' });
    };
    return shell('playing', 'makan', <>{head(2, L('Menu saya', 'My menu'))}
      <p className="ka-q">{L(`Kamu mahu makan apa untuk ${meal.name.ms}?`, `What would you like for ${meal.name.en}?`)}</p>
      <div className="ka-tiles ka-dishes">{q.dishes.map((id) => <button key={id} type="button" className="ka-tile" onClick={() => choose(id)}><DishArt id={id} /><span>{tx(dishes[id])}</span></button>)}</div>
    </>);
  }

  const menuCard = <ul className="ka-menu" aria-label={L('Menu saya', 'My menu')}>{meals.map((x) => { const d = menu[x.id]; return d && <li key={x.id}><DishArt id={d} size={60} /><span><small>{tx(x.name)}</small><b>{tx(dishes[d])}</b></span></li>; })}</ul>;

  if (stage === 'mealwhy') return shell('playing', 'makan', <>{head(2, L('Kenapa makan utama penting?', 'Why main meals matter'))}
    {menuCard}
    <p className="ka-q">{tx(m.mealWhyQ.ask)}</p>
    {choices('makan', m.mealWhyQ.choices.map((c) => ({ key: c.ms, text: c })), m.mealWhyQ.answer.ms, { ms: 'Betul! Makan utama memberi kita tenaga sepanjang hari.', en: 'Right! Main meals give us energy all day.' }, { ms: 'Hampir! Apa yang badan kita dapat daripada makanan?', en: 'Nearly! What does our body get from food?' })}
    {nextButton(() => go('posture', 0, { ms: 'Bahagian 3: Pilih postur yang betul.', en: 'Part 3: Choose the good posture.' }))}
  </>);

  if (stage === 'posture') {
    const q = m.postureQs[i], p = postures[q.id];
    return shell('playing', 'postur', <>{head(3, L('Postur yang betul', 'Good posture'))}
      <p className="ka-q">{tx(p.ask)}</p>
      <div className="ka-two">{(q.goodFirst ? ['good', 'bad'] as const : ['bad', 'good'] as const).map((side) => <button key={side} type="button" className={`ka-pose ${mark(side, 'good')}`} aria-pressed={solved && side === 'good'} onClick={() => answerWith('postur', side, 'good', { ms: `Betul! ${p.good.ms}. Cuba buat sekarang.`, en: `Right! ${p.good.en}. Try it now.` }, { ms: 'Hampir! Lihat belakang badan dalam gambar.', en: 'Nearly! Look at the back in the picture.' })}><PostureArt id={q.id} good={side === 'good'} /><span>{tx(p[side])}</span></button>)}</div>
      {nextButton(() => (i < m.postureQs.length - 1 ? go('posture', i + 1, { ms: 'Seterusnya: postur yang mana betul?', en: 'Next: which posture is good?' }) : go('sleep', 0, { ms: 'Hari sudah malam. Masa untuk tidur!', en: 'It’s night now. Time for bed!' })))}
      <p className="ka-muted">{i + 1} / {m.postureQs.length}</p>
    </>);
  }

  if (stage === 'sleep') return shell('playing', 'postur', <>{head(3, L('Tidur dan rehat', 'Sleep and rest'))}
    <div className="ka-creature"><SkyArt id="malam" size={110} /></div>
    <p className="ka-q">{tx(m.sleepQ.ask)}</p>
    {choices('postur', m.sleepQ.choices.map((c) => ({ key: c.ms, text: c })), m.sleepQ.answer.ms, { ms: 'Betul! Tidur dan rehat yang cukup membantu kita kekal segar, bertenaga dan gembira.', en: 'Right! Enough sleep and rest helps us stay fresh, full of energy and happy.' }, { ms: 'Hampir! Bayangkan bangun pagi selepas tidur yang cukup.', en: 'Nearly! Imagine waking up after enough sleep.' })}
    {nextButton(finish, true)}
  </>);

  return shell('results', undefined, <>{top}
    <div className="ka-center">
      <Badge id="klinik" on size={84} />
      <h2>{L('Lencana Klinik Ceria diperoleh!', 'Cheerful Clinic badge earned!')}</h2>
      <Stars stars={stars} label={L(`${stars} bintang`, `${stars} ${stars === 1 ? 'star' : 'stars'}`)} />
      <ul className="ka-summary">{klinikSegments.map((s) => <li key={s.id}><strong>{tx(s.name)}</strong> {L(`${tally[s.id].correct}/${tally[s.id].tries} betul pada cubaan pertama`, `${tally[s.id].correct}/${tally[s.id].tries} right first time`)}</li>)}</ul>
      <h3 className="ka-menu-title">{L('Menu saya', 'My menu')}</h3>
      {menuCard}
      <p className="ka-muted">{L('Cuba di luar skrin: nyanyi satu lagu sambil cuci tangan, atau bina model makanan kegemaran kamu daripada tanah liat.', 'Try it off screen: sing a song while you wash your hands, or make a clay model of your favourite food.')}</p>
      <div className="ka-row"><button type="button" className="ka-go" onClick={begin}>{L('Misi baharu', 'New mission')}</button><Link href={alamPath} className="ka-ghost">{L('Kembali ke kampung', 'Back to the village')}</Link></div>
    </div>
  </>);
}
