import { PackTheSchoolBagGame } from '@/components/games/pack-the-school-bag-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/life-skills/pack-the-school-bag';
export const metadata = createEducationalMetadata({ title: 'Pack the School Bag | Free Getting Ready Game for Kids', description: 'Read the day plan and pack the right things for school. A free life skills game for kids with three levels, from a simple list to planning ahead.', path });

export default function PackTheSchoolBagPage() {
  return <LevelGamePage area="life-skills" title="Pack the School Bag" path={path} kind="Packing game" intro="Look at what today needs. Pack it, and leave the rest at home."
    teaches={['Getting ready for school', 'Following a list', 'Planning ahead', 'Checking your work']}
    help={[['Look', 'Read the list or the plan for today.'], ['Pack', 'Drag or tap things into the bag. Tap them again to take them out.'], ['Zip it up', 'Press the button to check the bag.']]}
    note="Each game has three mornings. Easy gives a picture list. Medium gives the plans for the day, so children work out what each one needs. Hard starts with things from yesterday still in the bag. Every school is different, so try making your own list for tomorrow together. One wrong try or hint still earns three stars.">
    <PackTheSchoolBagGame />
  </LevelGamePage>;
}
