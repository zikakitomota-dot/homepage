import { LogicGamePage } from '@/components/games/logic-game-page';
import { TangleFreeGame } from '@/components/games/tangle-free-game';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/logic/tangle-free';
export const metadata = createEducationalMetadata({ title: 'Tangle-Free | Free Join-the-Pairs Puzzle for Kids', description: 'Join each picture to its twin without crossing the strings. 24 free path puzzles from easy to hard, with hints and no timer.', path });

export default function TangleFreePage() {
  return <LogicGamePage title="Tangle-Free" path={path} kind="Path puzzle" intro="Join each picture to its twin. Don’t let the strings cross!"
    teaches={['Spatial reasoning', 'Planning ahead', 'Trying another way', 'Persistence']}
    help={[['Draw a string', 'Drag from a picture to its twin, or tap one square at a time. With a keyboard, use the arrow keys and Enter.'], ['Go round', 'The short way is not always the best way. Leave room for the other strings.'], ['Change your mind', 'Tap a string to cut it back, or tap its picture to start it again.']]}
    note="There are eight boards in each level, and every board can be solved. Some have more than one answer, and any answer without a crossing counts. Squares may be left empty. No hints earns three stars.">
    <TangleFreeGame />
  </LogicGamePage>;
}
