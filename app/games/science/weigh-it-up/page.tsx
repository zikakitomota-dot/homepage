import { WeighItUpGame } from '@/components/games/weigh-it-up-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/science/weigh-it-up';
export const metadata = createEducationalMetadata({ title: 'Weigh It Up | Free Balance Scale Game for Kids', description: 'Drag parcels onto a balance scale to find the one with a rock inside. A free science game for kids about fair tests, with no timer.', path });

export default function WeighItUpPage() {
  return <LevelGamePage area="science" title="Weigh It Up" path={path} kind="Fair test puzzle" intro="One parcel has a rock inside. Use the scale to find it!"
    teaches={['Comparing weight', 'Fair testing', 'Using evidence', 'Logical elimination']}
    help={[['Weigh', 'Drag parcels onto both sides. The heavier side goes down.'], ['Think', 'If the scale balances, the rock is somewhere else.'], ['Find it', 'Drag the heavy parcel into the gold box.']]}
    note="Each game has three rocks to find, with 3, 6 or 9 parcels. All the parcels weigh the same except the one with the rock. It is a fair test only when both sides hold the same number. Hard can always be solved in two weighings: try three against three first. Parcels can also be moved by tapping one and choosing a button. One wrong guess or hint still earns three stars.">
    <WeighItUpGame />
  </LevelGamePage>;
}
