import { AdditionLevelTwoGame } from '@/components/games/addition-level-2-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/math/addition-level-2';
export const metadata = createEducationalMetadata({ title: 'Addition Level 2 | Free Two-Digit Adding Game for Kids', description: 'Add two-digit numbers with blocks and swap ten ones for one ten. A free tens and ones game for kids with three levels and no timer.', path });

export default function AdditionLevelTwoPage() {
  return <LevelGamePage area="maths" title="Addition Level 2" path={path} kind="Tens and ones" intro="Add bigger numbers with blocks. Ten ones make one ten!"
    teaches={['Adding two-digit numbers', 'Tens and ones', 'Swapping ten ones for a ten', 'Checking by counting']}
    help={[['Add', 'Drag or tap blocks from the tray to the mat.'], ['Swap', 'Ten ones? Tap Swap to change them for one ten.'], ['Answer', 'Count the tens, then the ones, and pick the answer.']]}
    note="Each game has three sums. Easy adds a small number, Medium adds two bigger numbers, and Hard goes past 100. The answers appear only when all the blocks are together. This swap is what schools call carrying or regrouping. Ask “Will there be enough ones for a ten?” before the blocks move. One wrong answer or hint still earns three stars.">
    <AdditionLevelTwoGame />
  </LevelGamePage>;
}
