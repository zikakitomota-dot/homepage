import { FoodChainsGame } from '@/components/games/food-chains-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/science/food-chains';
export const metadata = createEducationalMetadata({ title: 'Food Chains | Free Animals and Plants Game for Kids', description: 'Link plants and animals to show who eats what, from the meadow to the sea. A free food chain game for kids with three levels and no timer.', path });

export default function FoodChainsPage() {
  return <LevelGamePage area="science" title="Food Chains" path={path} kind="Nature game" intro="Who eats what? Link the plants and animals in order."
    teaches={['Food chains', 'Plants make food from sunlight', 'Plant eaters and hunters', 'How living things depend on each other']}
    help={[['Start', 'Put a plant in the first place.'], ['Link', 'Drag or tap the animal that eats it, then the one that eats that animal.'], ['Check', 'Press the button. On Hard, work out who goes hungry when one is gone.']]}
    note="The arrow in a food chain means “is food for”, so it points from the food to the animal that eats it. Any true chain is accepted, not only one answer. Real animals eat many different things, so a real food web has many chains joined together. When one living thing disappears, the others may find something else to eat or go hungry. One wrong try or hint still earns three stars.">
    <FoodChainsGame />
  </LevelGamePage>;
}
