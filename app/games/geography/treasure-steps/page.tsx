import { TreasureStepsGame } from '@/components/games/treasure-steps-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/geography/treasure-steps';
export const metadata = createEducationalMetadata({ title: 'Treasure Steps | Free Compass Directions Game for Kids', description: 'Follow north, south, east and west across a treasure map and dig in the right square. A free map game for kids with three levels, no timer.', path });

export default function TreasureStepsPage() {
  return <LevelGamePage area="geography" title="Treasure Steps" path={path} kind="Map puzzle" intro="Read the clue, count the squares and dig up the treasure."
    teaches={['North, south, east and west', 'Following directions', 'Counting squares on a map', 'Checking a route']}
    help={[['Find the start', 'Look for the square with the red edge.'], ['Count', 'Go the way the clue says, one square at a time.'], ['Dig', 'Tap the square where the clue ends.']]}
    note="Each game has three new maps. North is at the top. Easy uses only north and east, Medium uses all four ways, and Hard has three-part clues. If a hole is empty, the game says where that square is, so the next dig can be closer. Real maps can be turned, so look for the N on the compass. One empty hole or hint still earns three stars.">
    <TreasureStepsGame />
  </LevelGamePage>;
}
