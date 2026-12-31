import { PatternDetectiveLevelTwoGame } from '@/components/games/pattern-detective-level-2-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/logic/pattern-detective-level-2';
export const metadata = createEducationalMetadata({ title: 'Pattern Detective Level 2 | Free Pattern Game for Kids', description: 'Find the rule and drag the missing pieces back into patterns and grids. A free logic game for kids with three levels and no timer.', path });

export default function PatternDetectiveLevelTwoPage() {
  return <LevelGamePage area="logic" title="Pattern Detective Level 2" path={path} kind="Pattern puzzle" intro="Pieces fell out of the patterns. Find the rule and put them back."
    teaches={['Finding the repeating part', 'Following two rules at once', 'Reading rows and columns', 'Explaining a rule']}
    help={[['Look', 'Say the pattern out loud from the start.'], ['Fill', 'Drag or tap pieces to fill the gaps.'], ['Check', 'Pieces that do not fit come back with a clue.']]}
    note="Each game has three patterns. Easy repeats a group of three. Medium has one pattern for the shapes and another for the colours. Hard is a grid with a shape for each row and a colour for each column. If two rules feel hard, say only the shapes first, then only the colours. One wrong try or hint still earns three stars.">
    <PatternDetectiveLevelTwoGame />
  </LevelGamePage>;
}
