'use client';

// Secret Rule: feed the monster, sort what it eats from what it spits out, then say its rule.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Fox } from '@/components/games/kit/art';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { RULES_PER_GAME, SECRET_RULE_ID, SECRET_RULE_STARS_KEY, TESTS_FIRST, createMonster, eats, foodKey, foodName, ruleWords, tellApart, type Food, type Monster, type Rule } from '@/lib/games/secret-rule';
import { logicStickerColours } from './puzzle-box-hub';
import { FoodArt, MonsterArt } from './secret-rule-art';
import './level-games.css';

const title = 'Secret Rule';
const notes: Record<LogicDifficulty, string> = { easy: 'Colour or shape', medium: 'And size', hard: 'Tricky rules' };
const FIRST = 'Feed the monster. What does it like?';

export function SecretRuleGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(SECRET_RULE_ID, SECRET_RULE_STARS_KEY, 1, heading);
  const { phase } = game; const { difficulty } = game.picked;
  const [monster, setMonster] = useState<Monster | null>(null);
  const [seen, setSeen] = useState<readonly string[]>([]);
  const [fed, setFed] = useState<readonly Food[]>([]);
  const [wrong, setWrong] = useState<readonly string[]>([]);
  const [done, setDone] = useState(false);
  const [number, setNumber] = useState(1);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState(FIRST);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const feed = (food: Food) => {
    if (!monster || done || fed.includes(food)) return;
    const now = [...fed, food]; setFed(now);
    setSay(`${eats(monster.rule, food) ? 'Yum! It ate' : 'Yuck! It spat out'} the ${foodName(food)}.${now.length === TESTS_FIRST ? ' Do you know the rule yet?' : ''}`);
  };
  const { drag, target, start } = useDragDrop<Food>((food, place, tapped) => { if (tapped || place) feed(food); });

  const enter = (level: LogicDifficulty, n: number, before: readonly string[]) => {
    const next = createMonster(level, Math.random, before);
    setMonster(next); setSeen([...before, ruleWords(next.rule)]); setFed([]); setWrong([]); setDone(false); setNumber(n); setSay(FIRST);
  };
  const begin: typeof game.begin = (at) => { enter(at.difficulty, 1, []); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !monster) return <PuzzleIntro game={screens} heading={heading} id={SECRET_RULE_ID} title={title} note={`${RULES_PER_GAME} monsters a game · no timer`} count={1} unit="monster" notes={notes} start="Meet the monster">
    <p>The monster has a secret rule about what it eats.</p>
    <p>Feed it, look at the clues, then work out the rule. Test first, then say!</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={SECRET_RULE_ID} title={title} colour={logicStickerColours[SECRET_RULE_ID]} unit="monster" count={1}
    words="You found every rule!" line={`${RULES_PER_GAME} monsters · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every rule right the first time!' : `${slips} wrong ${slips === 1 ? 'guess' : 'guesses'}. Test a little more before you say it.`} />;

  const { foods, rule, choices } = monster;
  const tell = (choice: Rule) => {
    const words = ruleWords(choice);
    if (done || wrong.includes(words)) return;
    if (fed.length < TESTS_FIRST) { setSay(`Feed it at least ${TESTS_FIRST} things first. Then you will have clues.`); return; }
    if (choice === rule) {
      setDone(true); setSay(`Yes! ${words}.`);
      if (number === RULES_PER_GAME) game.finish(slipStars(slips), 2400);
      return;
    }
    setSlips(slips + 1); setWrong([...wrong, words]);
    const clash = tellApart(choice, rule, fed);
    setSay(clash ? `Look again: it ${eats(rule, clash) ? 'ate' : 'spat out'} the ${foodName(clash)}.` : `Not that one. Feed it the ${foodName(tellApart(choice, rule, foods)!)} and see.`);
  };
  const latest = fed[fed.length - 1];
  const mood = done || drag?.over ? 'happy' : !latest ? 'calm' : eats(rule, latest) ? 'happy' : 'yuck';
  const shelf = (name: string, list: readonly Food[], good: boolean) => <div className={good ? 'lg-clues lg-yum' : 'lg-clues'}>
    <h3>{name}</h3><ul>{list.map((food) => <li key={foodKey(food)}><FoodArt food={food} /><span className="pb-sr">{foodName(food)}</span></li>)}</ul>
  </div>;

  return <GameFrame world="puzzle" phase="playing" labelledBy="secret-rule-ask" attrs={{ 'data-rule': ruleWords(rule) }}>
    <TopBar title={title}><Chip label={`Monster ${number} of ${RULES_PER_GAME}`}>{number}/{RULES_PER_GAME}</Chip></TopBar>
    <div className="pb-play">
      <h2 id="secret-rule-ask" ref={heading} tabIndex={-1} className="pb-board-title">What does the monster eat?</h2>
      <Say guide={<Fox />} live><p>{say}</p></Say>
      <div className="lg-feeding">
        {shelf('It eats', fed.filter((food) => eats(rule, food)), true)}
        <div ref={target('monster')} className={drag?.over ? 'lg-monster lg-hungry' : 'lg-monster'}><MonsterArt n={number} mood={mood} /></div>
        {shelf('It spits out', fed.filter((food) => !eats(rule, food)), false)}
      </div>
      {!done && fed.length < foods.length && <div className="lg-foods" role="group" aria-label="Things to feed it">
        {foods.filter((food) => !fed.includes(food)).map((food) => <button key={foodKey(food)} type="button" className={drag?.item === food && drag.moved ? 'lg-food lg-lifted' : 'lg-food'} aria-label={`Feed it the ${foodName(food)}`}
          onPointerDown={start(food)} onClick={(e) => { if (e.detail === 0) feed(food); /* keyboard and screen readers; pointers are handled by the drag */ }}><FoodArt food={food} /></button>)}
      </div>}
      {done ? number < RULES_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(difficulty, number + 1, seen)}>Next monster<ArrowRight aria-hidden="true" /></button>
        : <fieldset className="lg-rules"><legend>The rule is…</legend><div>
          {choices.map((choice) => <button key={ruleWords(choice)} type="button" className="lg-rule" aria-disabled={wrong.includes(ruleWords(choice))} onClick={() => tell(choice)}>{ruleWords(choice)}</button>)}
        </div></fieldset>}
    </div>
    {drag?.moved && <span className="lg-food lg-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y }}><FoodArt food={drag.item} /></span>}
  </GameFrame>;
}
