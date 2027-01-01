import { PaintPotGame } from '@/components/games/paint-pot-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/art-music/paint-pot';
export const metadata = createEducationalMetadata({ title: 'Paint Pot | Free Colour Mixing Game for Kids', description: 'Drag red, yellow, blue and white paint into the pot and stir to make new colours. A free colour mixing game for kids with three levels.', path });

export default function PaintPotPage() {
  return <LevelGamePage area="art-music" title="Paint Pot" path={path} kind="Colour mixing game" intro="Put paint in the pot and stir. Which new colour can you make?"
    teaches={['Mixing primary colours', 'Lighter colours with white', 'Comparing amounts']}
    help={[['Add', 'Drag paint into the pot, or tap it.'], ['Stir', 'Press Stir to see what colour it makes.'], ['Fix', 'Read what is missing, or empty the pot and start again.']]}
    note="Colours here mix like paint, so yellow and blue make green. Easy mixes two colours, Medium makes lighter colours with white, and Hard needs more of one colour than another, such as 2 yellow and 1 blue for lime green. Real paints differ a little, so the same mix at home may look slightly different. One wrong try or hint still earns three stars.">
    <PaintPotGame />
  </LevelGamePage>;
}
