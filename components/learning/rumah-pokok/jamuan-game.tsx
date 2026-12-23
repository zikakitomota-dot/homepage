'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { KUIH, LANTERNS, checkPolite, createFeast, feastStars, freshTally, guests, isFair, parts, pokokPath, recordFeast, stepName, steps, type EffectQ, type Feast, type GuestId, type PartId, type SceneQ, type StepId } from '@/lib/learning/rumah-pokok';
import { GuestArt, Kelip, KuihArt, Lantern, SceneArt, Stars, StepArt } from './art';
import { usePokokProgress } from './tree-map';
import './rumah-pokok.css';

type Stage = 'intro' | 'order' | 'spot' | 'share' | 'table' | 'tableEffect' | 'family' | 'familyEffect' | 'results';
const partName = (n: number) => parts[n - 1].name.ms;

/** Jamuan Kelip: a feast in the tree house (SP 5.1.3 and SP 5.1.4). Malay only, no recitation and no voice. */
export function JamuanGame() {
  const mine = usePokokProgress();
  const [stage, setStage] = useState<Stage>('intro');
  const [feast, setFeast] = useState<Feast | null>(null);
  const [i, setI] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [missed, setMissed] = useState(false);
  const [order, setOrder] = useState<StepId[]>([]);
  const [picked, setPicked] = useState<GuestId[]>([]);
  const [plates, setPlates] = useState<number[]>([0, 0, 0]);
  const [tally, setTally] = useState(freshTally);
  const [mistakes, setMistakes] = useState(0);
  const [stars, setStars] = useState(0);
  const [lit, setLit] = useState(0);
  const [say, setSay] = useState('');
  const [turn, setTurn] = useState(0);
  const sayRef = useRef<HTMLParagraphElement>(null);

  // Each new question starts at its instruction, so keyboard and screen-reader players are not left on a removed button.
  useEffect(() => {
    const say = sayRef.current;
    if (!turn || !say) return;
    say.focus({ preventScroll: true });
    const { top, bottom } = say.getBoundingClientRect();
    if (top < 80 || bottom > window.innerHeight) say.closest('.rp-shell')?.scrollIntoView({ block: 'start' });
  }, [turn]);
  // A button that vanishes once the answer is right (Semak, Kongsi semula) must not drop the keyboard focus.
  useEffect(() => { if (solved && document.activeElement === document.body) sayRef.current?.focus({ preventScroll: true }); }, [solved]);

  const go = (to: Stage, at: number, words: string) => { setWrong([]); setSolved(false); setMissed(false); setI(at); setStage(to); setSay(words); setTurn((n) => n + 1); };
  const win = (part: PartId, firstTry: boolean, words: string) => {
    setTally((t) => ({ ...t, [part]: { correct: t[part].correct + (firstTry ? 1 : 0), tries: t[part].tries + 1 } }));
    setSolved(true); setLit((n) => n + 1); setSay(words);
  };
  const slip = (words: string) => { setMistakes((n) => n + 1); setMissed(true); setSay(words); };
  const begin = () => {
    setFeast(createFeast()); setOrder([]); setPicked([]); setPlates([0, 0, 0]); setTally(freshTally()); setMistakes(0); setLit(0);
    go('order', 0, 'Jom sedia untuk jamuan! Tekan gambar mengikut urutan.');
  };
  const finish = () => { const s = feastStars(mistakes); setStars(s); recordFeast({ stars: s, parts: tally }); go('results', 0, 'Semua pelita menyala. Terima kasih, kawan!'); };

  const top = <div className="rp-top"><Kelip size={42} /><strong>Jamuan Kelip</strong><Link href={pokokPath} className="rp-chip">Rumah Pokok</Link></div>;
  const speech = <div className="rp-talk"><Kelip size={56} /><p className="rp-say" ref={sayRef} tabIndex={-1} aria-live="polite">{say}</p></div>;
  const shell = (part: PartId | undefined, body: ReactNode) => <div className="rp rp-shell" lang="ms" data-stage={stage} data-part={part}>{top}<div className="rp-body">{body}</div></div>;
  const head = (n: number) => <>
    <div className="rp-string" role="img" aria-label={`${lit} daripada ${LANTERNS} pelita menyala`}>{Array.from({ length: LANTERNS }, (_, k) => <Lantern key={k} on={k < lit} size={22} />)}</div>
    <p className="rp-part">Bahagian {n}/3 · {partName(n)}</p>{speech}
  </>;
  const next = (after: () => void, label = 'Seterusnya') => solved && <button type="button" className="rp-go" onClick={after}>{label}</button>;

  if (stage === 'intro' || !feast) return shell(undefined, <>
    <div className="rp-talk"><Kelip size={56} /><p className="rp-say">Hai, saya Kelip! Kawan-kawan datang makan malam ini. Tolong saya nyalakan semua pelita!</p></div>
    <div className="rp-crowd">{(Object.keys(guests) as GuestId[]).map((g) => <GuestArt key={g} id={g} size={96} />)}</div>
    <ol className="rp-plan">{parts.map((p, n) => <li key={p.id}><span>{n + 1}</span><strong>{p.name.ms}</strong></li>)}</ol>
    {!!mine?.feasts && <p className="rp-muted">Bintang terbaik: {mine.bestStars}</p>}
    <button type="button" className="rp-go" onClick={begin}>Mula jamuan</button>
  </>);

  if (stage === 'order') {
    const tap = (id: StepId) => {
      if (solved || order.includes(id)) return;
      if (steps[order.length].id !== id) { slip(order.length ? `Hampir! Apa selepas “${stepName(order[order.length - 1])}”?` : 'Hampir! Mula dengan tangan yang bersih.'); return; }
      const now = [...order, id]; setOrder(now);
      if (now.length === steps.length) win('sedia', !missed, 'Hebat! Kita sudah bersedia.'); else setSay(`${stepName(id)}. Kemudian?`);
    };
    return shell('sedia', <>{head(1)}
      <div className="rp-tiles rp-four">{feast.stepTiles.map((id) => { const at = order.indexOf(id); return <button key={id} type="button" className={`rp-tile ${at >= 0 ? 'rp-on' : ''}`} aria-pressed={at >= 0} onClick={() => tap(id)}>{at >= 0 && <b className="rp-order">{at + 1}</b>}<StepArt id={id} /><span>{stepName(id)}</span></button>; })}</div>
      {next(() => go('spot', 0, 'Tetamu sudah sampai! Siapa yang sopan? Pilih semua, kemudian tekan Semak.'))}
    </>);
  }

  if (stage === 'spot') {
    const toggle = (id: GuestId) => { if (!solved) setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])); };
    const check = () => {
      const r = checkPolite(picked);
      if (!r.missing.length && !r.extra.length) win('sedia', !missed, 'Betul! Gajah dan Kera kata, “Maaf, kami cuba lagi.”');
      else slip(r.extra.length ? 'Hampir! Ada tetamu yang membuat meja bersepah.' : 'Hampir! Ada lagi tetamu yang sopan.');
    };
    return shell('sedia', <>{head(1)}
      <div className="rp-tiles rp-five">{feast.spotTiles.map((id) => <button key={id} type="button" className={`rp-tile ${picked.includes(id) ? 'rp-on' : ''}`} aria-pressed={picked.includes(id)} onClick={() => toggle(id)}><GuestArt id={id} act /><span>{guests[id].doing}</span></button>)}</div>
      {!solved && <button type="button" className="rp-go" disabled={!picked.length} onClick={check}>Semak</button>}
      {next(() => go('share', 0, `Ada ${KUIH} kuih. Tekan tetamu untuk beri kuih. Kongsi sama banyak!`))}
    </>);
  }

  if (stage === 'share') {
    const left = KUIH - plates.reduce((a, b) => a + b, 0);
    const give = (n: number) => {
      if (solved || !left) return;
      const now = plates.map((k, at) => (at === n ? k + 1 : k)); setPlates(now);
      if (left > 1) return;
      if (isFair(now)) win('jamuan', !missed, 'Sama banyak! Semua tetamu gembira.'); else slip('Hampir! Ada yang dapat sedikit. Tekan Kongsi semula.');
    };
    return shell('jamuan', <>{head(2)}
      <div className="rp-tray" role="img" aria-label={`${left} kuih di dulang`}>{left ? Array.from({ length: left }, (_, k) => <KuihArt key={k} size={40} />) : <span>Dulang kosong</span>}</div>
      <div className="rp-tiles">{feast.sharers.map((g, n) => <button key={g} type="button" className={`rp-tile ${solved ? 'rp-on' : ''}`} aria-label={`Beri kuih kepada ${guests[g].name}. Sekarang ada ${plates[n]}.`} onClick={() => give(n)}><GuestArt id={g} /><span>{guests[g].name}</span><span className="rp-plate">{Array.from({ length: plates[n] }, (_, k) => <KuihArt key={k} size={22} />)}</span></button>)}</div>
      {!solved && <button type="button" className="rp-ghost" disabled={left === KUIH} onClick={() => { setPlates([0, 0, 0]); setSay('Kuih kembali ke dulang. Kongsi sama banyak!'); }}>Kongsi semula</button>}
      {next(() => go('table', 0, 'Alamak! Apa patut kita buat?'))}
    </>);
  }

  /** A question with one right answer; wrong picks stay marked and the child tries again. */
  const choices = (part: PartId, list: string[], answer: string, after: string, hint: string) => <div className="rp-choices">{list.map((c) => {
    const isWrong = wrong.includes(c), isRight = solved && c === answer;
    return <button key={c} type="button" className={`rp-btn ${isRight ? 'rp-right' : isWrong ? 'rp-wrong' : ''}`} aria-disabled={isWrong || solved} onClick={() => {
      if (solved || isWrong) return;
      if (c === answer) win(part, !missed, after); else { setWrong((w) => [...w, c]); slip(hint); }
    }}><i aria-hidden="true">{isRight ? '✓' : isWrong ? '✗' : ''}</i>{c}{isWrong && <span className="rp-sr"> (cuba yang lain)</span>}</button>;
  })}</div>;
  const scene = (part: PartId, n: number, q: SceneQ) => <>{head(n)}
    <div className="rp-card"><SceneArt id={q.scene.id} /><p>{q.scene.text}</p></div>
    {choices(part, q.choices, q.scene.answer, q.scene.after, 'Hampir! Fikir, apa yang membuat orang lain selesa?')}
  </>;
  const effect = (part: PartId, n: number, q: EffectQ) => <>{head(n)}
    <div className="rp-card"><p>{q.effect.ask}</p></div>
    {choices(part, q.choices, q.effect.answer, 'Betul! Satu lagi pelita menyala.', 'Hampir! Bayangkan apa yang akan berlaku.')}
  </>;

  if (stage === 'table') return shell('jamuan', <>{scene('jamuan', 2, feast.table[i])}{next(() => (i < feast.table.length - 1 ? go('table', i + 1, 'Eh, apa pula sekarang?') : go('tableEffect', 0, 'Kelip mahu tahu…')))}</>);
  if (stage === 'tableEffect') return shell('jamuan', <>{effect('jamuan', 2, feast.tableEffect)}{next(() => go('family', 0, 'Sekarang di rumah kamu. Apa patut kamu buat?'))}</>);
  if (stage === 'family') return shell('keluarga', <>{scene('keluarga', 3, feast.family[i])}{next(() => (i < feast.family.length - 1 ? go('family', i + 1, 'Siapa lagi yang perlukan kamu?') : go('familyEffect', 0, 'Pelita terakhir!')))}</>);
  if (stage === 'familyEffect') return shell('keluarga', <>{effect('keluarga', 3, feast.familyEffect)}{next(finish, 'Lihat pelita')}</>);

  return shell(undefined, <div className="rp-end">
    <div className="rp-string" aria-hidden="true">{Array.from({ length: LANTERNS }, (_, k) => <Lantern key={k} on size={26} />)}</div>
    <h2>Dapur Kelip sudah terang!</h2>
    <Stars stars={stars} />
    <div className="rp-crowd rp-party">{(Object.keys(guests) as GuestId[]).map((g) => <GuestArt key={g} id={g} size={96} />)}</div>
    {speech}
    <p className="rp-muted">Cuba malam ini: bantu kemas meja selepas makan.</p>
    <div className="rp-row"><button type="button" className="rp-go" onClick={begin}>Jamuan lagi</button><Link href={pokokPath} className="rp-ghost">Kembali ke rumah pokok</Link></div>
  </div>);
}
