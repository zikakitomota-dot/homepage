'use client';

// English storybook: every English game is a picture book. Each question is a page with a sentence
// and a gap; children drag (or tap) a word card into the gap, then turn the page. Scores, progress
// and learning sessions are recorded exactly as before.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, RotateCcw, Undo2, X } from 'lucide-react';
import { AcademyResultsCta } from '@/components/games/academy-cta';
import { GameIcon } from '@/components/games/game-icon';
import { Kid, Owl } from '@/components/games/kit/art';
import { Chip, GameFrame, Progress, Say, Stars, Sticker, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { getDifficultyProgress, readPreferredDifficulty, readProgress, recordGameResult, writePreferredDifficulty } from '@/lib/games/progress';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { fitWord, gapWords, hasLongChoices, stickerColour, storyLine } from '@/lib/games/storybook';
import { gameDifficulties, type EnglishGame, type GameDifficulty, type GameQuestion } from '@/lib/games/types';
import { useLearningSession } from '@/hooks/use-learning-session';
import './storybook.css';

type Phase = 'intro' | 'playing' | 'results';
const difficultyLabels: Record<GameDifficulty, string> = { easy: 'Easy', normal: 'Medium', challenge: 'Hard' };

function shuffled<T>(items: readonly T[]) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
}

/** The picture at the top of each page: a little outdoor scene, one or two children and the question's prop. */
function Scene({ question, page, seed }: { question: GameQuestion; page: number; seed: number }) {
  const first = seed + page * 3, two = page % 3 !== 1;
  return <div className="sb-scene" role={question.illustration ? 'img' : undefined} aria-label={question.illustration ? (question.illustrationLabel ?? 'Picture for this page') : undefined} aria-hidden={question.illustration ? undefined : true}>
    <svg className="sb-backdrop" viewBox="0 0 320 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx={page % 2 ? 54 : 270} cy="30" r="16" fill="#ffe08a" />
      <path d="M0 140V92Q70 58 150 86T320 80V140Z" fill="#bfe3b4" />
      <path d="M0 140V112Q100 88 200 110T320 104V140Z" fill="#9fd49a" />
      <g transform={`translate(${page % 2 ? 250 : 34} 0)`}><rect x="-5" y="70" width="10" height="44" fill="#8a6a40" /><circle cy="62" r="24" fill="#5ea84d" /></g>
    </svg>
    <div className="sb-cast">
      <span className="sb-kid"><Kid n={first} /></span>
      {question.illustration && <span className="sb-prop" aria-hidden="true">{question.illustration}</span>}
      {two && <span className="sb-kid sb-kid-2"><Kid n={first + 4} /></span>}
    </div>
  </div>;
}

export function GameEngine({ game, nextGame }: { game: EnglishGame; nextGame?: Pick<EnglishGame, 'slug' | 'title'> }) {
  const { startLearningSession, completeLearningSession } = useLearningSession(game.slug);
  const [phase, setPhase] = useState<Phase>('intro');
  const [questions, setQuestions] = useState<GameQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const [bestScores, setBestScores] = useState<Record<GameDifficulty, number>>({ easy: 0, normal: 0, challenge: 0 });
  const [wordOrder, setWordOrder] = useState<number[]>([]);
  const [newSticker, setNewSticker] = useState(false);
  const answered = useRef(false);
  const seed = game.slug.length;
  const isWordOrder = game.interaction === 'wordOrder';

  useEffect(() => {
    const preferred = readPreferredDifficulty();
    const progress = readProgress();
    setDifficulty(preferred);
    setBestScores(Object.fromEntries(gameDifficulties.map((mode) => [mode, getDifficultyProgress(progress, game.slug, mode).bestScore])) as Record<GameDifficulty, number>);
  }, [game.slug]);

  const chooseDifficulty = (nextDifficulty: GameDifficulty) => {
    setDifficulty(nextDifficulty);
    writePreferredDifficulty(nextDifficulty);
  };

  const startGame = () => {
    const pool = game.questions.filter((question) => question.difficulty === difficulty);
    if (pool.length < 10) {
      console.error(`[english-game] ${game.slug} has only ${pool.length} ${difficulty} questions; 10 are required.`);
      return;
    }
    setQuestions(shuffled(pool).slice(0, 10).map((question) => isWordOrder ? question : { ...question, choices: shuffled(question.choices) }));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    answered.current = false;
    setScore(0);
    setResults([]);
    setWordOrder([]);
    setPhase('playing');
    startLearningSession();
  };

  const question = questions[questionIndex];

  const selectAnswer = (answer: string) => {
    if (answered.current || !question) return;
    answered.current = true;
    setSelectedAnswer(answer);
    const right = answer === question.correctAnswer;
    if (right) setScore((current) => current + 1);
    setResults((current) => [...current, right]);
  };

  const addWord = (choiceIndex: number) => {
    if (answered.current || !question) return;
    setWordOrder((current) => current.includes(choiceIndex) || current.length >= question.choices.length ? current : [...current, choiceIndex]);
  };

  const { drag, target, start } = useDragDrop<number>((choiceIndex, landedOn, tapped) => {
    if (!question || (!tapped && landedOn === null)) return;
    if (isWordOrder) addWord(choiceIndex);
    else selectAnswer(question.choices[choiceIndex]);
  });

  const nextQuestion = () => {
    if (questionIndex === questions.length - 1) {
      recordGameResult(game.slug, difficulty, score);
      completeLearningSession(score, questions.length);
      setNewSticker(recordSticker('english', game.slug, starsForScore(score, questions.length)).isNew);
      setBestScores((current) => ({ ...current, [difficulty]: Math.max(current[difficulty], score) }));
      setPhase('results');
      return;
    }
    setQuestionIndex((current) => current + 1);
    setSelectedAnswer(null);
    answered.current = false;
    setWordOrder([]);
  };

  const colour = stickerColour(game.slug);

  if (phase === 'intro') {
    const best = bestScores[difficulty];
    return <GameFrame world="story" phase="intro" label={game.title}>
      <TopBar title={game.title}><Link href="/games/english" className="gk-chip"><BookOpen aria-hidden="true" />Story Book</Link></TopBar>
      <div className="sb-intro">
        <div className="sb-cover sb-cover-shade" style={{ backgroundColor: colour }}>
          <span className="sb-cover-icon"><GameIcon id={game.slug} /></span>
          <h2>{game.title}</h2>
          <p>A story in 10 pages</p>
        </div>
        <Say guide={<Owl />}><p>{game.instructions}</p><p>Drag a word card into the gap, or tap it.</p></Say>
        <fieldset className="sb-ribbons">
          <legend>Choose your book</legend>
          <div role="radiogroup" aria-label="Choose difficulty">
            {gameDifficulties.map((mode) => {
              const got = bestScores[mode];
              return <button key={mode} type="button" role="radio" aria-checked={difficulty === mode} onClick={() => chooseDifficulty(mode)} className="sb-ribbon">
                <span>{difficultyLabels[mode]}</span>
                {got > 0 ? <Stars count={starsForScore(got)} label={`${difficultyLabels[mode]} best: ${got} out of 10`} /> : <small>New</small>}
              </button>;
            })}
          </div>
        </fieldset>
        {best > 0 && <p className="gk-muted">{difficultyLabels[difficulty]} best: {best}/10</p>}
        <button type="button" onClick={startGame} className="gk-btn gk-go sb-open">Open the book<ArrowRight aria-hidden="true" /></button>
      </div>
    </GameFrame>;
  }

  if (phase === 'results') {
    const stars = starsForScore(score, questions.length);
    const message = score === 10 ? 'Amazing! Every sentence is right!' : score >= 8 ? 'Fantastic reading!' : score >= 6 ? 'Great job! Keep practising!' : 'Nice try! Every read makes you stronger.';
    return <GameFrame world="story" phase="results" label={game.title}>
      <TopBar title={game.title}><Link href="/games/english" className="gk-chip"><BookOpen aria-hidden="true" />Story Book</Link></TopBar>
      <div className="gk-center">
        <Sticker colour={colour} size="big" label={`${game.title} sticker`}><GameIcon id={game.slug} /></Sticker>
        <p className="sb-sticker-note">{newSticker ? 'New sticker for your shelf!' : 'Your sticker is on the shelf.'}</p>
        <h2>The End!</h2>
        <Stars count={stars} big />
        <p className="sb-score"><strong>{score}</strong> of {questions.length} sentences right · {difficultyLabels[difficulty]}</p>
        <p className="sb-message">{message}</p>
        <div className="sb-bests" aria-label="Best scores by difficulty">
          {gameDifficulties.map((mode) => <span key={mode}><b>{difficultyLabels[mode]}</b> {bestScores[mode]}/10</span>)}
        </div>
        <div className="sb-actions">
          <button type="button" onClick={startGame} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Read it again</button>
          <Link href="/games/english" className="gk-btn gk-soft"><BookOpen aria-hidden="true" />Story Book</Link>
        </div>
        {nextGame && <Link href={`/games/english/${nextGame.slug}`} className="sb-next">Next story: {nextGame.title}<ArrowRight aria-hidden="true" /></Link>}
        {game.access === 'free' && <AcademyResultsCta gameSlug={game.slug} score={score} />}
      </div>
    </GameFrame>;
  }

  if (!question) return null;
  const line = storyLine(question.prompt, question.choices);
  const gapCount = Math.max(1, line.gaps);
  const right = selectedAnswer !== null && selectedAnswer === question.correctAnswer;
  const long = hasLongChoices(question.choices);
  const dragging = drag?.moved ? drag.item : null;
  const builtSentence = wordOrder.map((index) => question.choices[index]).join(' ');

  // One gap per blank. A two-blank card such as "He; it" fills both gaps; a drop on any gap counts.
  const gapAt = (i: number) => {
    const before = line.gaps ? line.parts[i] : 'answer: '; // an answer line shows words as written
    const want = gapWords(question.correctAnswer, gapCount)[i];
    const chose = selectedAnswer === null ? '' : gapWords(selectedAnswer, gapCount)[i];
    return <span key={i} ref={target(`gap${i}`)} className={`sb-gap${drag?.over?.startsWith('gap') ? ' sb-gap-over' : ''}${selectedAnswer ? (right ? ' sb-gap-right' : ' sb-gap-wrong gk-shake') : ''}${long ? ' sb-gap-long' : ''}`} aria-label={selectedAnswer ? undefined : 'gap'}>
      {selectedAnswer === null ? ' ' : right || chose === want
        ? fitWord(want, before)
        : <><s>{fitWord(chose, before)}</s> <ins>{fitWord(want, before)}</ins></>}
    </span>;
  };

  return <GameFrame world="story" phase="playing" label={game.title}>
    <TopBar title={game.title}><Chip>Page {questionIndex + 1} of {questions.length}</Chip></TopBar>
    <div className="sb-play">
      <Progress results={results} current={questionIndex} total={questions.length} />
      <article className="sb-page" key={questionIndex}>
        <Scene question={question} page={questionIndex} seed={seed} />
        {isWordOrder
          ? <>
            <p className="sb-sentence sb-ask">{question.prompt}</p>
            <div ref={target('line')} className={`sb-line${drag?.over === 'line' ? ' sb-gap-over' : ''}${selectedAnswer ? (right ? ' sb-gap-right' : ' sb-gap-wrong') : ''}`} aria-label="Your sentence">
              {wordOrder.length === 0 ? <span className="sb-hint">Drag or tap the words to build the sentence.</span> : wordOrder.map((index) => <span key={index} className="sb-placed">{question.choices[index]}</span>)}
            </div>
          </>
          : line.gaps
            ? <p className="sb-sentence">{line.parts.map((part, i) => <span key={i}>{part}{i < line.gaps && gapAt(i)}</span>)}</p>
            : <><p className="sb-sentence sb-ask">{line.parts[0]}</p><p className="sb-answer">Answer: {gapAt(0)}</p></>}
      </article>

      {selectedAnswer === null && <div className={`sb-cards${long ? ' sb-cards-long' : ''}`} aria-label={isWordOrder ? 'Available words' : 'Word cards'}>
        {question.choices.map((choice, index) => {
          const used = isWordOrder && wordOrder.includes(index);
          return <button key={`${choice}-${index}`} type="button" disabled={used} className={`sb-card${dragging === index ? ' sb-card-lifted' : ''}`} onPointerDown={start(index)}
            onClick={(e) => { if (e.detail !== 0) return; /* keyboard and screen-reader presses; pointer taps go through the drag hook */ if (isWordOrder) addWord(index); else selectAnswer(choice); }}>{choice}</button>;
        })}
      </div>}

      {isWordOrder && selectedAnswer === null && <div className="sb-tools">
        <button type="button" className="gk-btn gk-soft" disabled={wordOrder.length === 0} onClick={() => setWordOrder((current) => current.slice(0, -1))}><Undo2 aria-hidden="true" />Undo</button>
        <button type="button" className="gk-btn gk-soft" disabled={wordOrder.length === 0} onClick={() => setWordOrder([])}><X aria-hidden="true" />Clear</button>
        <button type="button" className="gk-btn gk-go" disabled={wordOrder.length !== question.choices.length} onClick={() => selectAnswer(builtSentence)}>Check</button>
      </div>}

      {selectedAnswer !== null && <div className="sb-feedback">
        <Say guide={<Owl />} live>
          <p>{right ? 'Great job! That sentence is right.' : <>Not quite! The answer is <b>“{question.correctAnswer}”</b>.</>}</p>
          <p>{question.explanation}</p>
        </Say>
        <button type="button" onClick={nextQuestion} className="gk-btn gk-go sb-turn">{questionIndex === questions.length - 1 ? 'Finish the story' : 'Turn the page'}<ArrowRight aria-hidden="true" /></button>
      </div>}
    </div>
    {dragging !== null && drag && <span className="gk-ghost sb-card" style={{ left: drag.x, top: drag.y }} aria-hidden="true">{question.choices[dragging]}</span>}
  </GameFrame>;
}
