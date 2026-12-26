import { HorseHopGame } from '@/components/games/horse-hop-game';
import { LogicGamePage } from '@/components/games/logic-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/logic/horse-hop';
export const metadata = createEducationalMetadata({ title: 'Horse Hop | Free Knight’s Move Puzzle for Kids', description: 'Hop the horse in an L and eat every carrot, using each square once. 24 free planning puzzles from easy to hard, with hints and no timer.', path });

export default function HorseHopPage() {
  return <LogicGamePage title="Horse Hop" path={path} kind="Planning puzzle" intro="Hop in an L and eat every carrot. Use each square once!"
    teaches={['Planning ahead', 'Spatial reasoning', 'Problem solving', 'Persistence']}
    help={[['Hop in an L', 'Go two squares, then one to the side. Squares with a white edge show where the horse can go.'], ['Look ahead', 'Corners are hard to reach. Eat those carrots while you can.'], ['Stuck?', 'Undo takes back one hop. Hint shows a good square, or tells you how far to go back.']]}
    note="The horse moves like a knight in chess, so this is a gentle first step towards the game. There are eight boards in each level, from 5 carrots up to 24, and every board can be finished. No hints earns three stars.">
    <HorseHopGame />
  </LogicGamePage>;
}
