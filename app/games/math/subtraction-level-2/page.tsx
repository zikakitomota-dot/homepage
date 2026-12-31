import { SubtractionLevelTwoGame } from '@/components/games/subtraction-level-2-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/math/subtraction-level-2';
export const metadata = createEducationalMetadata({ title: 'Subtraction Level 2 | Free Two-Digit Take Away Game', description: 'Take away two-digit numbers with blocks and open a ten when the ones run out. A free tens and ones game for kids with three levels.', path });

export default function SubtractionLevelTwoPage() {
  return <LevelGamePage area="maths" title="Subtraction Level 2" path={path} kind="Tens and ones" intro="Take bigger numbers away with blocks. Not enough ones? Open a ten!"
    teaches={['Taking away two-digit numbers', 'Tens and ones', 'Opening a ten into ten ones', 'Checking what is left']}
    help={[['Take', 'Drag or tap blocks to put them in the box.'], ['Open', 'Not enough ones? Drag a ten to the ones side to open it.'], ['Answer', 'Count what is left and pick the answer.']]}
    note="Each game has three sums. Easy takes away a small number, Medium takes away tens and ones, and Hard starts from more than 100. Opening a ten is what schools call borrowing or regrouping. The blocks show that the amount stays the same when a ten opens. Ask “Are there enough ones?” first. One wrong answer or hint still earns three stars.">
    <SubtractionLevelTwoGame />
  </LevelGamePage>;
}
