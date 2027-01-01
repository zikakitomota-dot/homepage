import { CopyTheBeatGame } from '@/components/games/copy-the-beat-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/art-music/copy-the-beat';
export const metadata = createEducationalMetadata({ title: 'Copy the Beat | Free Rhythm and Drum Game for Kids', description: 'Listen to a short drum beat, then put the boom, click and quiet beats in the right places. A free music and rhythm game for kids.', path });

export default function CopyTheBeatPage() {
  return <LevelGamePage area="art-music" title="Copy the Beat" path={path} kind="Rhythm game" intro="Listen to the beat. Can you make the same one?"
    teaches={['Keeping a steady beat', 'Copying a rhythm', 'Listening for quiet beats']}
    help={[['Listen', 'Press Listen. The dots count the beats and the drums bounce.'], ['Build', 'Drag a sound onto a beat, or tap a beat to change it.'], ['Check', 'Press Mine to hear yours, then Check.']]}
    note="Quiet beats matter as much as the loud ones, and clapping along helps. Easy has four beats with one drum, Medium adds sticks, and Hard has eight beats. The drums bounce as they sound, so the game can be played with the sound off. One wrong try or hint still earns three stars.">
    <CopyTheBeatGame />
  </LevelGamePage>;
}
