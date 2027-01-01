import { MirrorPictureGame } from '@/components/games/mirror-picture-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/art-music/mirror-picture';
export const metadata = createEducationalMetadata({ title: 'Mirror Picture | Free Symmetry Painting Game for Kids', description: 'Half the picture is painted. Paint the other half so both sides match, then fold it to check. A free symmetry art game for kids.', path });

export default function MirrorPicturePage() {
  return <LevelGamePage area="art-music" title="Mirror Picture" path={path} kind="Painting game" intro="Paint the empty half so both sides match, like a mirror."
    teaches={['Symmetry', 'Colours and patterns', 'Counting squares from a line']}
    help={[['Pick', 'Choose a colour.'], ['Paint', 'Tap the empty squares, or slide across them. Tap again to rub out.'], ['Fold', 'Press Fold it to see if both sides match.']]}
    note="A picture is symmetrical when both halves match along a fold. The trick is to count how far each square is from the fold line. Easy uses small pictures, Medium adds more squares and colours, and Hard has the biggest pictures. One wrong try or hint still earns three stars.">
    <MirrorPictureGame />
  </LevelGamePage>;
}
