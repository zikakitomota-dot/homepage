import { HiddenBlocksGame } from '@/components/games/hidden-blocks-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/math/hidden-blocks';
export const metadata = createEducationalMetadata({ title: 'Hidden Blocks | Free 3D Counting Game for Kids', description: 'Count every block in the pile, even the hidden ones. A free counting game for kids with easy, medium and hard piles and no timer.', path });

export default function HiddenBlocksPage() {
  return <LevelGamePage area="maths" title="Hidden Blocks" path={path} kind="Counting puzzle" intro="How many blocks are in the pile? Some are hiding!"
    teaches={['Counting', 'Adding small numbers', 'Spatial thinking', 'Reasoning about hidden parts']}
    help={[['Look', 'Nothing floats. A block up high always has blocks under it.'], ['Count', 'Count the blocks you see and the ones you cannot.'], ['Tap', 'Pick the number. A hint shows how tall each stack is.']]}
    note="Each game has five new piles. Every pile hides at least one block, but the top of every stack can always be seen, so nothing is a guess. If a child gets stuck, build the same pile with real blocks or cubes. One slip or hint still earns three stars.">
    <HiddenBlocksGame />
  </LevelGamePage>;
}
