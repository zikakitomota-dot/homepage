import { ShareItOutGame } from '@/components/games/share-it-out-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/math/share-it-out';
export const metadata = createEducationalMetadata({ title: 'Share It Out | Free Division and Sharing Game for Kids', description: 'Share biscuits and strawberries so every friend gets the same. A free division game for kids with three levels, including some left over.', path });

export default function ShareItOutPage() {
  return <LevelGamePage area="maths" title="Share It Out" path={path} kind="Sharing game" intro="Give every friend the same, then say how many each one got."
    teaches={['Sharing equally', 'First division', 'Left overs', 'Counting in groups']}
    help={[['Share', 'Drag treats onto the plates, or tap them. Tap a plate to take one back.'], ['Check', 'Press Is it fair? when everyone has the same.'], ['Count', 'Choose how many each friend got.']]}
    note="Dividing starts with fair sharing. Easy shares up to 12 treats between 2 or 3 friends, and Medium shares up to 20 between as many as 5. On Hard some are always left over, and the game shows why there are not enough for one more each. The button One each gives every friend one at a time, which is a good way to share real things at home too. One wrong try or hint still earns three stars.">
    <ShareItOutGame />
  </LevelGamePage>;
}
