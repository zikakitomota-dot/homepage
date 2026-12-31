import { MoneyMatchLevelTwoGame } from '@/components/games/money-match-level-2-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/life-skills/money-match-level-2';
export const metadata = createEducationalMetadata({ title: 'Money Match Level 2 | Free Shop and Change Game for Kids', description: 'Run a toy shop: add two prices and give the right change in ringgit or US dollars. A free money game for kids with three levels.', path });

export default function MoneyMatchLevelTwoPage() {
  return <LevelGamePage area="life-skills" title="Money Match Level 2" path={path} kind="Shop game" intro="Run the toy shop. Add the prices and give the right change."
    teaches={['Adding two prices', 'Giving change', 'Counting up', 'Choosing coins and notes']}
    help={[['Look', 'See the prices and how much the customer pays.'], ['Count', 'Drag or tap money onto the counter. Tap it to take it back.'], ['Give it', 'Press the button to check.']]}
    note="Each game has three customers. Easy adds two prices, Medium gives change, and Hard does both. The bar shows how shopkeepers count up: first to the next whole ringgit or dollar, then to the note. Any coins that make the right amount are correct. These are learning pictures, not real money. One wrong try or hint still earns three stars.">
    <MoneyMatchLevelTwoGame />
  </LevelGamePage>;
}
