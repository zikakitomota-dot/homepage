'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Microscope, PawPrint, RotateCcw, Settings2, X } from 'lucide-react';
import { Frog } from '@/components/games/kit/art';
import { Chip, GameFrame, Stars, TopBar } from '@/components/games/kit/kit';
import { NotebookCover, SpecimenCard } from '@/components/games/field-notebook';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { trackEvent } from '@/lib/analytics';
import { generateHabitatRound, type Habitat, type HabitatDifficulty, type HabitatQuestion } from '@/lib/games/animal-habitats';
import { useLearningSession } from '@/hooks/use-learning-session';

type Phase = 'intro' | 'playing' | 'results';

const difficulties = ['easy', 'medium', 'hard'] as const satisfies readonly HabitatDifficulty[];
const details: Record<HabitatDifficulty, { label: string; description: string; note: string }> = {
  easy: { label: 'Easy', description: '2 habitat choices', note: 'Best for beginners' },
  medium: { label: 'Medium', description: '3 habitat choices', note: 'More animals' },
  hard: { label: 'Hard', description: '4 habitats + clues', note: 'For confident explorers' },
};
const positiveMessages = ['Great job!', 'You got it!', 'That’s right!'];
// Set to true only after the final WebP files listed in the artwork READMEs are supplied.
const USE_FINAL_ARTWORK = false;
const notebookChip = <Link href="/games/science" className="gk-chip"><Microscope aria-hidden="true" />Notebook</Link>;

function Artwork({ src, alt, emoji, habitat = false }: { src: string; alt: string; emoji: string; habitat?: boolean }) {
  const [missing, setMissing] = useState(false);
  useEffect(() => setMissing(false), [src]);

  return <div data-artwork-kind={habitat ? 'habitat' : 'animal'} className={`relative flex w-full items-center justify-center overflow-hidden ${habitat ? 'aspect-[4/3]' : 'h-44 px-2 sm:h-52 sm:px-3'}`}>
    {USE_FINAL_ARTWORK && !missing && <img src={src} alt={alt} decoding="async" draggable={false} onError={() => setMissing(true)} className={`absolute inset-0 h-full w-full ${habitat ? 'object-cover' : 'object-contain'}`} />}
    {(!USE_FINAL_ARTWORK || missing) && <span className={habitat ? 'text-5xl' : 'text-7xl sm:text-8xl'} aria-hidden="true">{emoji}</span>}
  </div>;
}

export function AnimalHabitatsGame() {
  const { startLearningSession, completeLearningSession } = useLearningSession('animal-habitats');
  const [phase, setPhase] = useState<Phase>('intro');
  const [difficulty, setDifficulty] = useState<HabitatDifficulty>('easy');
  const [questions, setQuestions] = useState<HabitatQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [attempts, setAttempts] = useState<string[]>([]);
  const [resolved, setResolved] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [firstAttemptCorrect, setFirstAttemptCorrect] = useState(0);
  const [newSpecimen, setNewSpecimen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (phase !== 'intro') headingRef.current?.focus({ preventScroll: true });
  }, [phase, questionIndex]);

  useEffect(() => {
    if (!USE_FINAL_ARTWORK || questions.length === 0) return;
    const sources = new Set([
      ...questions.map(({ animal }) => animal.imagePath),
      ...questions.flatMap(({ choices }) => choices.map(({ imagePath }) => imagePath)),
    ]);
    sources.forEach((src) => {
      const image = new window.Image();
      image.decoding = 'async';
      image.src = src;
    });
  }, [questions]);

  const chooseDifficulty = (mode: HabitatDifficulty) => {
    setDifficulty(mode);
    trackEvent('difficulty_selected', { game: 'animal_habitats', difficulty: mode });
  };

  const startGame = (eventName: 'game_started' | 'play_again' = 'game_started') => {
    const round = generateHabitatRound(difficulty);
    setQuestions(round);
    setQuestionIndex(0);
    setAttempts([]);
    setResolved(false);
    setRevealed(false);
    setCorrectAnswers(0);
    setFirstAttemptCorrect(0);
    setPhase('playing');
    startLearningSession();
    trackEvent(eventName, { game: 'animal_habitats', difficulty, questions: String(round.length) });
  };

  const submitAnswer = (habitat: Habitat) => {
    if (resolved || attempts.includes(habitat.id)) return;
    const question = questions[questionIndex];
    const nextAttempts = [...attempts, habitat.id];
    const correct = habitat.id === question.animal.habitat;
    setAttempts(nextAttempts);
    trackEvent('answer_submitted', { game: 'animal_habitats', difficulty, animal: question.animal.id, correct: String(correct), attempt: String(nextAttempts.length) });

    if (correct) {
      setCorrectAnswers((score) => score + 1);
      if (nextAttempts.length === 1) setFirstAttemptCorrect((score) => score + 1);
      setResolved(true);
      return;
    }

    if (difficulty === 'hard' && nextAttempts.length === 2) {
      setRevealed(true);
      setResolved(true);
    }
  };

  const nextQuestion = () => {
    if (questionIndex === questions.length - 1) {
      completeLearningSession(correctAnswers, questions.length);
      setPhase('results');
      setNewSpecimen(recordSticker('science', 'animal-habitats', starsForScore(firstAttemptCorrect, questions.length)).isNew);
      trackEvent('game_completed', { game: 'animal_habitats', difficulty, correct: String(correctAnswers), first_attempt_correct: String(firstAttemptCorrect), questions: String(questions.length) });
      return;
    }
    setQuestionIndex((index) => index + 1);
    setAttempts([]);
    setResolved(false);
    setRevealed(false);
  };

  if (phase === 'intro') return <Intro difficulty={difficulty} chooseDifficulty={chooseDifficulty} startGame={() => startGame()} />;
  if (phase === 'results') return <Results difficulty={difficulty} score={correctAnswers} firstTry={firstAttemptCorrect} total={questions.length} isNew={newSpecimen} headingRef={headingRef} playAgain={() => startGame('play_again')} changeDifficulty={() => setPhase('intro')} />;

  const question = questions[questionIndex];
  const answerWasCorrect = resolved && !revealed && attempts.at(-1) === question.animal.habitat;

  return <GameFrame world="notebook" phase="playing" labelledBy="habitat-question">
    <TopBar title="Where Do I Live?"><Chip label={`Question ${questionIndex + 1} of ${questions.length}`}>{questionIndex + 1}/{questions.length}</Chip><Chip>{details[difficulty].label} · {correctAnswers} correct</Chip></TopBar>
    <div className="nb-play">
      <div className="gk-progress" role="progressbar" aria-label="Game progress" aria-valuemin={1} aria-valuemax={questions.length} aria-valuenow={questionIndex + 1}>{Array.from({ length: questions.length }, (_, i) => <i key={i} className={i <= questionIndex ? 'gk-on' : ''} />)}</div>
      <div className="nb-page">
        <p className="nb-kind">Animal Habitats</p>
        <h2 id="habitat-question" ref={headingRef} tabIndex={-1} className="nb-heading">{question.useClue ? 'Which habitat matches this clue?' : 'Where does this animal live?'}</h2>
        {question.useClue && <p className="nb-quote">“{question.animal.clue}”</p>}
        <div className="nb-photo"><Artwork src={question.animal.imagePath} alt={`${question.animal.name} illustration`} emoji={question.animal.emoji} /><strong>{question.animal.name}</strong></div>
      </div>

      <div className={`nb-grid ${question.choices.length === 3 ? 'nb-grid-3' : question.choices.length === 4 ? 'nb-grid-4' : ''}`} role="group" aria-label="Habitat choices">
        {question.choices.map((habitat) => {
          const tried = attempts.includes(habitat.id);
          const isCorrect = resolved && habitat.id === question.animal.habitat;
          return <button key={habitat.id} type="button" disabled={resolved || tried} onClick={() => submitAnswer(habitat)} aria-label={`Choose ${habitat.name}${tried ? ', already tried' : ''}`} className={`nb-choice motion-safe:transition-shadow ${isCorrect ? 'nb-right' : tried ? 'nb-wrong' : ''}`}>
            <span className={`block w-full overflow-hidden rounded-lg border-2 ${habitat.palette}`}><Artwork src={habitat.imagePath} alt={`${habitat.name} habitat`} emoji={habitat.emoji} habitat /></span>
            <span className="flex items-center justify-center gap-1.5 text-base sm:text-lg">{isCorrect && <Check className="h-5 w-5" aria-hidden="true" />}{tried && !isCorrect && <X className="h-5 w-5" aria-hidden="true" />}{habitat.name}</span>
          </button>;
        })}
      </div>

      <div role="status" aria-live="polite" aria-atomic="true">
        {attempts.length > 0 && !resolved && <div className="gk-guide"><Frog /><div className="gk-say"><p>Try again!</p><p>Choose another habitat.</p></div></div>}
        {resolved && <div className="gk-guide"><Frog /><div className="gk-say"><p>{answerWasCorrect ? `✓ ${positiveMessages[questionIndex % positiveMessages.length]}` : `The answer is ${question.choices.find((item) => item.id === question.animal.habitat)?.name}.`}</p><p>{question.animal.fact}</p></div></div>}
      </div>
      {resolved && <button type="button" onClick={nextQuestion} className="gk-btn gk-go">{questionIndex === questions.length - 1 ? 'See Results' : 'Next'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}

function Intro({ difficulty, chooseDifficulty, startGame }: { difficulty: HabitatDifficulty; chooseDifficulty: (mode: HabitatDifficulty) => void; startGame: () => void }) {
  return <GameFrame world="notebook" phase="intro" labelledBy="habitat-welcome">
    <TopBar title="Where Do I Live?">{notebookChip}</TopBar>
    <div className="nb-intro">
      <NotebookCover icon={<PawPrint aria-hidden="true" />} title="Where Do I Live?" titleId="habitat-welcome" detail="Animal expedition · no timer" />
      <div className="gk-guide"><Frog /><div className="gk-say"><p>Match each animal to its habitat. Every habitat gives its animals food, shelter and the right conditions.</p></div></div>
      <fieldset className="nb-fieldset"><legend>Choose difficulty</legend><div className="nb-grid nb-grid-3">
        {difficulties.map((mode) => <button key={mode} type="button" aria-pressed={difficulty === mode} onClick={() => chooseDifficulty(mode)} className="nb-choice"><span className="text-lg">{details[mode].label}</span><small>{details[mode].description}</small><small>{details[mode].note}</small></button>)}
      </div></fieldset>
      <button type="button" onClick={startGame} className="gk-btn gk-go nb-start">Start Game<ArrowRight aria-hidden="true" /></button>
    </div>
  </GameFrame>;
}

function Results({ difficulty, score, firstTry, total, isNew, headingRef, playAgain, changeDifficulty }: { difficulty: HabitatDifficulty; score: number; firstTry: number; total: number; isNew: boolean; headingRef: React.Ref<HTMLHeadingElement>; playAgain: () => void; changeDifficulty: () => void }) {
  const percentage = Math.round((score / total) * 100);
  const message = percentage >= 90 ? 'Habitat Expert!' : percentage >= 70 ? 'Great Exploring!' : 'Nice Try — Let’s Explore Again!';
  return <GameFrame world="notebook" phase="results" labelledBy="habitat-results">
    <TopBar title="Where Do I Live?">{notebookChip}</TopBar>
    <div className="gk-center">
      <SpecimenCard slug="animal-habitats" isNew={isNew} />
      <h2 id="habitat-results" ref={headingRef} tabIndex={-1} className="nb-heading">{message}</h2>
      <Stars count={starsForScore(firstTry, total)} big label={`${starsForScore(firstTry, total)} of 3 stars for first-try answers`} />
      <p className="nb-score">Animals matched: <strong>{score}</strong> of {total}</p>
      <ul className="nb-chips"><li>{details[difficulty].label}</li><li>First try: {firstTry}/{total}</li></ul>
      <p className="nb-message">You completed every question. Stars count the animals you matched on the first try.</p>
      <p className="nb-small">Each round mixes the animals and habitats again.</p>
      <div className="nb-actions"><button type="button" onClick={playAgain} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Play Again</button><button type="button" onClick={changeDifficulty} className="gk-btn gk-soft"><Settings2 aria-hidden="true" />Change Difficulty</button></div>
      <nav aria-label="Continue learning" className="nb-links"><Link href="/games/science" className="nb-link">Science games</Link><Link href="/games/my-learning-journey" className="nb-link">My Learning Journey</Link></nav>
    </div>
  </GameFrame>;
}
