'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, RotateCcw, Sparkles, X } from 'lucide-react';
import { Chip, GameFrame, Stars, TopBar } from '@/components/games/kit/kit';
import { BoltSays, WorkshopBuilt, WorkshopSign } from '@/components/games/workshop';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { createSessionId } from '@/lib/games/learning-journey';
import {
  GEOMETRY_GAME_ID,
  generateGeometrySession,
  geometryMechanicLabels,
  objectLabels,
  shapeFacts,
  type GeometryChallenge,
  type GeometryChoice,
  type GeometryObject,
  type GeometryShape,
  type SymmetryFigure,
  type SymmetryMark,
} from '@/lib/games/shapes-and-geometry';

const focusClass = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2';
const eventDimensions = { game: GEOMETRY_GAME_ID, subject: 'mathematics', level: '1' };

export function ShapesAndGeometryGame() {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'results'>('intro');
  const [questions, setQuestions] = useState<GeometryChallenge[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [newToy, setNewToy] = useState(false);
  const running = useRef(false);
  const finished = useRef(false);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const resultsHeading = useRef<HTMLHeadingElement>(null);
  const { startLearningSession, completeLearningSession } = useLearningSession(GEOMETRY_GAME_ID, { trackAchievementEvents: false });
  const question = questions[index];
  const selected = answers[index] ?? null;
  const score = answers.reduce((total, answer, position) => total + Number(answer === questions[position].correctChoiceId), 0);

  useEffect(() => {
    const target = phase === 'results' ? resultsHeading.current : phase === 'playing' ? selected ? nextButton.current : questionHeading.current : null;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [phase, index, selected]);

  const start = () => {
    if (running.current) return;
    running.current = true;
    finished.current = false;
    setQuestions(generateGeometrySession(createSessionId()));
    setIndex(0);
    setAnswers([]);
    startLearningSession();
    setPhase('playing');
    trackEvent('game_started', eventDimensions);
  };

  const choose = (id: string) => {
    if (selected || !question.choices.some(choice => choice.id === id)) return;
    setAnswers(current => [...current, id]);
  };

  const next = () => {
    if (!selected || finished.current) return;
    if (index === 9) {
      finished.current = true;
      running.current = false;
      completeLearningSession(score, 10);
      setNewToy(recordSticker('maths', GEOMETRY_GAME_ID, starsForScore(score, 10)).isNew);
      setPhase('results');
      trackEvent('game_completed', eventDimensions);
    } else setIndex(current => current + 1);
  };

  const shelfChip = <Link href="/games/math" className="gk-chip">← Workshop</Link>;

  if (phase === 'intro') return <GameFrame world="workshop" phase="intro" labelledBy="geometry-welcome" attrs={{ 'data-geometry-phase': 'intro' }}>
    <TopBar title="Shapes & Geometry">{shelfChip}</TopBar>
    <div className="ws-intro">
      <WorkshopSign slug={GEOMETRY_GAME_ID} title="Ready to explore shapes?" titleId="geometry-welcome" detail="Build a shape sorter · 10 questions · no timer" />
      <BoltSays><p>Let&apos;s build a shape sorter! Name familiar 2D shapes, count straight sides and corners, match objects to their main outlines, and find figures with matching halves. There is no timer or penalty.</p></BoltSays>
      <div className="ws-grid ws-grid-4 ws-panel" aria-hidden="true">{(['circle', 'triangle', 'square', 'heart'] as const).map(shape => <ShapePicture key={shape} shape={shape} decorative compact />)}</div>
      <ol className="ws-panel" style={{ margin: 0, paddingLeft: 36, lineHeight: 1.6 }}><li>Look at the outline or everyday object.</li><li>Choose one answer using touch, mouse or keyboard.</li><li>Read the short explanation before continuing.</li></ol>
      <button type="button" onClick={start} className="gk-btn gk-go ws-start">Start geometry session<ArrowRight aria-hidden="true" /></button>
      <p className="ws-small">Use Tab to reach every answer and Enter or Space to choose. Your completed score stays in My Learning Journey on this browser.</p>
    </div>
  </GameFrame>;

  if (phase === 'results') return <GameFrame world="workshop" phase="results" labelledBy="geometry-results" attrs={{ 'data-geometry-phase': 'results' }}>
    <TopBar title="Shapes & Geometry">{shelfChip}</TopBar>
    <div className="gk-center">
      <h2 id="geometry-results" ref={resultsHeading} tabIndex={-1} className="ws-heading-results">You built a shape sorter!</h2>
      <p className="ws-score">You solved <strong>{score}</strong> of 10 shape challenges.</p>
      <Stars count={starsForScore(score, 10)} big />
      <WorkshopBuilt slug={GEOMETRY_GAME_ID} isNew={newToy} />
      <BoltSays><p>Each outline, object and symmetry clue is useful practice. The score records this session; it is not a formal assessment.</p></BoltSays>
      <h3 className="ws-legend" style={{ margin: 0 }}>Skills you practised</h3>
      <ul className="ws-skills">{Object.values(geometryMechanicLabels).map(label => <li key={label}>{label}</li>)}</ul>
      <div className="ws-actions"><button type="button" onClick={start} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Play a new session</button><Link href="/games/my-learning-journey" className="gk-btn gk-soft">My Learning Journey</Link></div>
      <nav aria-label="Continue learning" className="ws-links"><Link href="/games/math" className={`ws-link min-h-12 ${focusClass}`}>Back to the workshop</Link><Link href="/games/math/addition-level-1" className={`ws-link min-h-12 ${focusClass}`}>Play Addition Level 1</Link><Link href="/games/math/subtraction-level-1" className={`ws-link min-h-12 ${focusClass}`}>Play Subtraction Adventure</Link></nav>
    </div>
  </GameFrame>;

  const correct = selected === question.correctChoiceId;
  const correctChoice = question.choices.find(choice => choice.id === question.correctChoiceId)!;
  const results = answers.map((answer, position) => answer === questions[position].correctChoiceId);
  return <GameFrame world="workshop" phase="playing" labelledBy="geometry-question" attrs={{ 'data-geometry-phase': 'playing', 'data-challenge-id': question.id, 'data-mechanic': question.mechanic }}>
    <TopBar title="Shapes & Geometry"><Chip label={`Question ${index + 1} of 10`}>{index + 1}/10</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="ws-play">
      <div className="gk-progress" role="progressbar" aria-label={`Question ${index + 1} of 10`} aria-valuemin={0} aria-valuemax={10} aria-valuenow={index + 1}>{Array.from({ length: 10 }, (_, i) => <i key={i} className={`motion-safe:transition-colors ${i < results.length ? (results[i] ? 'gk-ok' : 'gk-miss') : i === index ? 'gk-on' : ''}`} />)}</div>
      <div className="ws-panel ws-bench">
        <p className="ws-kind">{geometryMechanicLabels[question.mechanic]}</p>
        <h2 id="geometry-question" ref={questionHeading} tabIndex={-1} className="ws-heading">{question.prompt}</h2>
        <p id="geometry-instruction" className="ws-text">{question.instruction}</p>
        <QuestionVisual question={question} />
      </div>
      <fieldset className="ws-fieldset" aria-describedby="geometry-instruction"><legend className="sr-only">Choose one answer</legend><div className={`ws-grid ${question.mechanic === 'symmetry' ? '' : 'ws-grid-4'}`}>{question.choices.map((choice, choiceIndex) => {
        const right = selected !== null && choice.id === question.correctChoiceId;
        const wrong = selected === choice.id && !right;
        return <button key={choice.id} type="button" data-choice-id={choice.id} disabled={selected !== null} aria-pressed={selected === choice.id} aria-label={choice.figure ? `${choice.label}. ${describeSymmetryFigure(choice.figure)}` : `Choose ${choice.label}`} onClick={() => choose(choice.id)} className={`ws-choice min-h-20 ${right ? 'ws-right' : wrong ? 'ws-wrong' : ''}`}>
          <ChoicePicture choice={choice} index={choiceIndex} /><span className="text-lg font-bold">{choice.label}</span>{right && <span className="ws-tag"><Check aria-hidden="true" />Correct answer</span>}{wrong && <span className="ws-tag"><X aria-hidden="true" />Your choice</span>}
        </button>;
      })}</div></fieldset>
      <div role="status" aria-live="polite" aria-atomic="true">{selected && <BoltSays><p>{correct ? 'That geometry clue matches!' : `Good try. The matching answer is ${correctChoice.label}.`}</p><p>{question.explanation}</p></BoltSays>}</div>
      {selected && <button type="button" ref={nextButton} onClick={next} className="gk-btn gk-go ws-next" style={{ scrollMarginTop: 96 }}>{index === 9 ? 'See results' : 'Next question'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}

function QuestionVisual({ question }: { question: GeometryChallenge }) {
  if (question.visual.kind === 'shape') return <div className="ws-shape-card"><ShapePicture shape={question.visual.shape} label={question.mechanic === 'name' ? shapeFacts[question.visual.shape].description : `A ${question.visual.shape} outline`} /></div>;
  if (question.visual.kind === 'object') return <div className="ws-shape-card"><ObjectPicture object={question.visual.object} /></div>;
  return <div className="ws-shape-card" style={{ textAlign: 'center' }}><Sparkles className="mx-auto h-8 w-8" aria-hidden="true" /><p className="ws-text" style={{ marginTop: 8, fontWeight: 700 }}>Compare both sides of the dotted line in each answer.</p></div>;
}

function ChoicePicture({ choice, index }: { choice: GeometryChoice; index: number }) {
  if (choice.figure) return <SymmetryPicture figure={choice.figure} label={`Figure ${index + 1}`} />;
  if (choice.shape) return <ShapePicture shape={choice.shape} decorative compact />;
  return null;
}

export function ShapePicture({ shape, label, decorative = false, compact = false }: { shape: GeometryShape; label?: string; decorative?: boolean; compact?: boolean }) {
  const common = { fill: '#dbeafe', stroke: '#1e3a8a', strokeWidth: 5, strokeLinejoin: 'round' as const };
  return <svg viewBox="0 0 160 140" className={`mx-auto block w-full ${compact ? 'max-w-24' : 'max-w-56'}`} role={decorative ? undefined : 'img'} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : label} focusable="false">
    {shape === 'circle' && <circle cx="80" cy="70" r="48" {...common} />}
    {shape === 'triangle' && <path d="M80 15 L142 122 L18 122 Z" {...common} />}
    {shape === 'square' && <rect x="28" y="18" width="104" height="104" rx="2" {...common} />}
    {shape === 'rectangle' && <rect x="15" y="34" width="130" height="72" rx="2" {...common} />}
    {shape === 'oval' && <ellipse cx="80" cy="70" rx="62" ry="42" {...common} />}
    {shape === 'star' && <path d="M80 10 L94 50 L137 50 L102 75 L115 118 L80 93 L45 118 L58 75 L23 50 L66 50 Z" {...common} />}
    {shape === 'heart' && <path d="M80 122 C62 105 25 82 25 49 C25 20 62 14 80 41 C98 14 135 20 135 49 C135 82 98 105 80 122 Z" {...common} />}
    {shape === 'diamond' && <path d="M80 10 L143 70 L80 130 L17 70 Z" {...common} />}
    {shape === 'pentagon' && <path d="M80 10 L143 56 L119 130 L41 130 L17 56 Z" {...common} />}
    {shape === 'hexagon' && <path d="M45 12 L115 12 L150 70 L115 128 L45 128 L10 70 Z" {...common} />}
  </svg>;
}

function ObjectPicture({ object }: { object: GeometryObject }) {
  const shape = ({ clock: 'circle', plate: 'circle', 'pizza-slice': 'triangle', pennant: 'triangle', window: 'rectangle', door: 'rectangle', tile: 'square', 'sticky-note': 'square', egg: 'oval', mirror: 'oval', 'heart-card': 'heart', 'heart-balloon': 'heart', kite: 'diamond', 'road-sign': 'diamond', 'star-badge': 'star' } as const)[object];
  return <div role="img" aria-label={`A simple illustration of a ${objectLabels[object]}`}><svg viewBox="0 0 180 160" className="mx-auto block w-full max-w-60" aria-hidden="true" focusable="false"><g transform="translate(10 10)"><ShapePictureSvg shape={shape} />{object === 'clock' && <><line x1="80" y1="70" x2="80" y2="37" stroke="#1e3a8a" strokeWidth="5" strokeLinecap="round" /><line x1="80" y1="70" x2="108" y2="83" stroke="#1e3a8a" strokeWidth="5" strokeLinecap="round" /><circle cx="80" cy="70" r="5" fill="#1e3a8a" /></>}{object === 'window' && <><line x1="80" y1="35" x2="80" y2="105" stroke="#1e3a8a" strokeWidth="4" /><line x1="20" y1="70" x2="140" y2="70" stroke="#1e3a8a" strokeWidth="4" /></>}{object === 'door' && <circle cx="119" cy="72" r="5" fill="#1e3a8a" />}{object === 'pizza-slice' && <><circle cx="80" cy="70" r="6" fill="#dc2626" /><circle cx="95" cy="92" r="6" fill="#dc2626" /></>}{object === 'sticky-note' && <path d="M100 122 L132 90 L132 122 Z" fill="#bfdbfe" stroke="#1e3a8a" strokeWidth="3" />}{object === 'kite' && <path d="M80 130 C95 140 55 145 80 155" fill="none" stroke="#1e3a8a" strokeWidth="3" />}{object === 'heart-balloon' && <path d="M80 122 C95 138 65 143 80 155" fill="none" stroke="#1e3a8a" strokeWidth="3" />}{object === 'road-sign' && <><line x1="80" y1="130" x2="80" y2="157" stroke="#475569" strokeWidth="6" /><line x1="56" y1="157" x2="104" y2="157" stroke="#475569" strokeWidth="6" /></>}</g></svg></div>;
}

function ShapePictureSvg({ shape }: { shape: GeometryShape }) {
  const common = { fill: '#dbeafe', stroke: '#1e3a8a', strokeWidth: 5, strokeLinejoin: 'round' as const };
  if (shape === 'circle') return <circle cx="80" cy="70" r="48" {...common} />;
  if (shape === 'triangle') return <path d="M80 15 L142 122 L18 122 Z" {...common} />;
  if (shape === 'square') return <rect x="28" y="18" width="104" height="104" rx="2" {...common} />;
  if (shape === 'rectangle') return <rect x="15" y="34" width="130" height="72" rx="2" {...common} />;
  if (shape === 'oval') return <ellipse cx="80" cy="70" rx="62" ry="42" {...common} />;
  if (shape === 'heart') return <path d="M80 122 C62 105 25 82 25 49 C25 20 62 14 80 41 C98 14 135 20 135 49 C135 82 98 105 80 122 Z" {...common} />;
  if (shape === 'diamond') return <path d="M80 10 L143 70 L80 130 L17 70 Z" {...common} />;
  return <path d="M80 10 L94 50 L137 50 L102 75 L115 118 L80 93 L45 118 L58 75 L23 50 L66 50 Z" {...common} />;
}

function describeSymmetryFigure(figure: SymmetryFigure) {
  const left = figure.marks.filter(mark => mark.side === 'left').length;
  const right = figure.marks.filter(mark => mark.side === 'right').length;
  return `${left} marks on the left and ${right} marks on the right of a vertical dotted line. Compare their shapes, sizes and heights.`;
}

function markPath(mark: SymmetryMark) {
  const x = mark.side === 'left' ? 34 : 86;
  const size = mark.size;
  if (mark.shape === 'circle') return <circle cx={x} cy={mark.y} r={size} />;
  if (mark.shape === 'square') return <rect x={x - size} y={mark.y - size} width={size * 2} height={size * 2} rx="1" />;
  if (mark.shape === 'triangle') return <path d={`M${x} ${mark.y - size} L${x + size} ${mark.y + size} L${x - size} ${mark.y + size} Z`} />;
  return <path d={`M${x} ${mark.y - size} L${x + size} ${mark.y} L${x} ${mark.y + size} L${x - size} ${mark.y} Z`} />;
}

function SymmetryPicture({ figure, label }: { figure: SymmetryFigure; label: string }) {
  return <svg viewBox="0 0 120 110" className="mx-auto block w-full max-w-44" role="img" aria-label={`${label}. ${describeSymmetryFigure(figure)}`} focusable="false"><line x1="60" y1="8" x2="60" y2="102" stroke="#64748b" strokeWidth="2" strokeDasharray="5 4" /><g fill="#dbeafe" stroke="#1e3a8a" strokeWidth="3" strokeLinejoin="round">{figure.marks.map((mark, index) => <g key={`${mark.side}-${index}`}>{markPath(mark)}</g>)}</g></svg>;
}
