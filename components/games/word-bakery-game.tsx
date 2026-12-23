'use client';

// Word Bakery: put letter biscuits on the tray to spell the picture, or read the word and find it.
// Listening is always there while spelling. In reading rounds the voice waits until the child has answered.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, RotateCcw, Volume2 } from 'lucide-react';
import { GameIcon } from '@/components/games/game-icon';
import { Owl } from '@/components/games/kit/art';
import { Chip, GameFrame, Progress, Stars, Sticker, TopBar } from '@/components/games/kit/kit';
import { BakeryPicture } from '@/components/games/word-bakery-art';
import { useClips } from '@/components/learning/wobbly-hotel/use-clips';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { stickerColour } from '@/lib/games/storybook';
import { BAKERY_GAME_ID, clipFor, createBatch, sounds, steps, wordSentence, type BakeryRound, type BakeryWord, type Step } from '@/lib/games/word-bakery';
import './storybook.css';
import './word-bakery.css';

const baseEvent = { game: BAKERY_GAME_ID, subject: 'english', level: '1' };
const bookChip = <Link href="/games/english" className="gk-chip"><BookOpen aria-hidden="true" />Book</Link>;

export function WordBakeryGame() {
  const { sound, play, stop, reset } = useClips();
  const [phase, setPhase] = useState<'intro' | 'playing' | 'results'>('intro');
  const [step, setStep] = useState<Step>(1);
  const [batch, setBatch] = useState<BakeryRound[]>([]);
  const [index, setIndex] = useState(0);
  const [added, setAdded] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const [slips, setSlips] = useState(0);
  const [done, setDone] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [isNew, setIsNew] = useState(false);
  const running = useRef(false);
  const first = useRef(true);
  const heading = useRef<HTMLHeadingElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const { startLearningSession, completeLearningSession } = useLearningSession(BAKERY_GAME_ID, { trackAchievementEvents: false });
  const round = batch[index];
  const score = answers.filter(Boolean).length;

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const target = done ? nextButton.current : heading.current;
    target?.focus({ preventScroll: true }); target?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [phase, index, done]);

  const say = (word: BakeryWord) => { const clip = clipFor(word); if (clip) play([clip.path]); };
  const clear = () => { stop(); reset(); setAdded([]); setWrong([]); setSlips(0); setDone(false); };
  const begin = (next: Step) => {
    if (running.current) return;
    running.current = true;
    clear(); setStep(next); setBatch(createBatch(next)); setIndex(0); setAnswers([]); setPhase('playing');
    startLearningSession({ mode: `step-${next}` }); trackEvent('game_started', { ...baseEvent, mode: `step-${next}` });
  };
  const slip = (key: string) => { setSlips((n) => n + 1); setWrong((w) => [...w, key]); };
  const win = (word: BakeryWord) => { setDone(true); setAnswers((a) => [...a, slips === 0]); say(word); };
  const next = () => {
    if (!done) return;
    clear();
    if (index + 1 < batch.length) { setIndex(index + 1); return; }
    running.current = false;
    completeLearningSession(score, batch.length);
    setIsNew(recordSticker('english', BAKERY_GAME_ID, starsForScore(score, batch.length)).isNew);
    trackEvent('game_completed', { ...baseEvent, mode: `step-${step}` });
    setPhase('results');
  };

  const stepButtons = (label: string) => <div className="wb-steps" role="group" aria-label={label}>{steps.map((s) => <button key={s.step} type="button" className="wb-step" data-step={s.step} onClick={() => begin(s.step)}><span className="wb-step-word" aria-hidden="true">{s.example.split(' ').map((x, i) => <i key={i} className={x === '_' ? 'wb-mini wb-mini-gap' : 'wb-mini'}>{x === '_' ? '' : x}</i>)}</span><strong>{s.step}. {s.name}</strong></button>)}</div>;

  if (phase === 'intro') return <GameFrame world="story" phase="intro" labelledBy="bakery-title">
    <TopBar title="Word Bakery">{bookChip}</TopBar>
    <div className="sb-intro">
      <div className="sb-cover sb-cover-shade" style={{ backgroundColor: stickerColour(BAKERY_GAME_ID) }}>
        <span className="sb-cover-icon"><GameIcon id={BAKERY_GAME_ID} /></span>
        <h2 id="bakery-title" ref={heading} tabIndex={-1}>Word Bakery</h2>
        <p>8 words · no timer</p>
      </div>
      <div className="gk-guide"><Owl /><div className="gk-say"><p>Every biscuit has a letter. Bake some words with me!</p></div></div>
      {stepButtons('Pick a step')}
    </div>
  </GameFrame>;

  if (phase === 'results' || !round) return <GameFrame world="story" phase="results" labelledBy="bakery-results">
    <TopBar title="Word Bakery">{bookChip}</TopBar>
    <div className="gk-center">
      <Sticker colour={stickerColour(BAKERY_GAME_ID)} size="big" label="Word Bakery sticker"><GameIcon id={BAKERY_GAME_ID} /></Sticker>
      {isNew && <p className="sb-sticker-note">New sticker for your book!</p>}
      <h2 id="bakery-results" ref={heading} tabIndex={-1}>Fresh words!</h2>
      <Stars count={starsForScore(score, batch.length)} big />
      <p className="sb-score"><strong>{score}</strong> of {batch.length} right the first time.</p>
      <ul className="wb-baked" aria-label="Words you made">{batch.map((r) => <li key={r.word}><button type="button" onClick={() => say(r.word)} aria-label={`Hear ${r.word}`}><BakeryPicture word={r.word} />{r.word}</button></li>)}</ul>
      <h3 className="wb-again">Bake again</h3>
      {stepButtons('Bake again')}
      <Link href="/games/english" className="sb-next">Back to my story book<ArrowRight aria-hidden="true" /></Link>
    </div>
  </GameFrame>;

  const parts = sounds(round.word);
  const listen = <button type="button" className={`wb-listen${sound === 'playing' ? ' wb-on' : ''}`} onClick={() => say(round.word)}><Volume2 aria-hidden="true" />Listen</button>;
  const noSound = sound === 'error' && <p className="wb-note">The sound did not play. Ask a grown-up to say the word.</p>;
  const shell = (title: string, body: React.ReactNode) => <GameFrame world="story" phase="playing" labelledBy="bakery-question" attrs={{ 'data-kind': round.kind, 'data-word': round.word }}>
    <TopBar title="Word Bakery"><Chip label={`Word ${index + 1} of ${batch.length}`}>{index + 1}/{batch.length}</Chip></TopBar>
    <div className="sb-play">
      <Progress results={answers} current={index} total={batch.length} />
      <h2 id="bakery-question" ref={heading} tabIndex={-1} className="wb-ask">{title}</h2>
      {body}
      {noSound}
      {done && <button type="button" ref={nextButton} onClick={next} className="gk-btn gk-go wb-next">{index + 1 < batch.length ? 'Next' : 'See my stars'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;

  if (round.kind === 'read') {
    const choose = (word: BakeryWord) => { if (done || wrong.includes(word)) return; if (word === round.word) win(word); else slip(word); };
    return shell(done ? wordSentence(round.word) : slips ? 'Nearly! Say each sound slowly.' : 'Read the word. Find the picture.', <>
      <div className="wb-tray wb-tray-read" role="img" aria-label={`The word is spelled ${parts.join(', ')}`}>{parts.map((s, i) => <span key={i} className="wb-biscuit">{s}</span>)}</div>
      <div className="wb-pictures">{round.pictures.map((word, i) => <button key={word} type="button" data-picture={word} aria-label={done ? word : `Picture ${i + 1}`} disabled={done || wrong.includes(word)} onClick={() => choose(word)} className={done && word === round.word ? 'wb-pic wb-pic-right' : 'wb-pic'}><BakeryPicture word={word} /></button>)}</div>
      {done && listen}
    </>);
  }

  const wanted = parts[round.gaps[added.length]];
  const shown = parts.map((s, i) => { const place = round.gaps.indexOf(i); return place < 0 ? s : added[place] ?? ''; });
  const tap = (tile: string) => {
    if (done || added.includes(tile) || wrong.includes(tile)) return;
    if (tile !== wanted) { slip(tile); return; }
    const now = [...added, tile]; setAdded(now); setWrong([]);
    if (now.length === round.gaps.length) win(round.word);
  };
  const title = done ? wordSentence(round.word) : slips ? 'Nearly! Listen. Which sound is next?' : round.from ? `Change one letter in “${round.from}”.` : round.gaps.length === 1 ? 'Which sound is missing?' : 'Bake the word.';
  return shell(title, <>
    <div className="wb-order"><span className={`wb-picture${done ? ' wb-hop' : ''}`}><BakeryPicture word={round.word} /></span>{listen}</div>
    <div className="wb-tray" role="img" aria-label={`Tray: ${shown.map((s) => s || 'gap').join(', ')}`}>{shown.map((s, i) => <span key={i} className={s ? 'wb-biscuit' : i === round.gaps[added.length] ? 'wb-biscuit wb-gap wb-here' : 'wb-biscuit wb-gap'}>{s || (round.from && <s>{sounds(round.from)[i]}</s>)}</span>)}</div>
    {!done && <div className="wb-tiles" role="group" aria-label="Biscuits">{round.tiles.map((tile) => <button key={tile} type="button" data-tile={tile} disabled={added.includes(tile) || wrong.includes(tile)} onClick={() => tap(tile)} aria-label={tile.length > 1 ? `Letters ${tile.split('').join(' ')}` : `Letter ${tile}`} className={`wb-biscuit${slips > 1 && tile === wanted ? ' wb-glow' : ''}`}>{tile}</button>)}</div>}
  </>);
}
