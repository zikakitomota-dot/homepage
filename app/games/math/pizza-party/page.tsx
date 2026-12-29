import { PizzaPartyGame } from '@/components/games/pizza-party-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/math/pizza-party';
export const metadata = createEducationalMetadata({ title: 'Pizza Party | Free Fractions and Sharing Game for Kids', description: 'Cut a pizza into fair shares, then fill orders for halves, thirds and quarters. A free fractions game for kids with three levels and no timer.', path });

export default function PizzaPartyPage() {
  return <LevelGamePage area="maths" title="Pizza Party" path={path} kind="Sharing and fractions" intro="Cut the pizza so everyone gets the same, then fill the orders."
    teaches={['Sharing equally', 'Halves, thirds and quarters', 'Equal fractions', 'Counting parts']}
    help={[['Cut', 'On Easy, tap the pizza to cut it into more slices.'], ['Fill', 'On Medium and Hard, tap slices to move them to a plate.'], ['Serve', 'Press Serve to check. If it is not right, change it and serve again.']]}
    note="Each game has three pizzas. On Easy, any cut that shares fairly is right, so 4 friends can have 1 slice of 4 or 2 slices of 8. Medium asks for one part of the pizza, and Hard has two orders at once. Ask “How do you know it is half?” because the slices can be anywhere. One extra try or hint still earns three stars.">
    <PizzaPartyGame />
  </LevelGamePage>;
}
