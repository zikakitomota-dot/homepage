import { FlagFlashGame } from '@/components/games/flag-flash-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/geography/flag-flash';
export const metadata = createEducationalMetadata({ title: 'Flag Flash | Free World Flag Memory Game for Kids', description: 'Look at the flags, hide them, then remember where each one was. A free flag memory game for kids with three levels and no timer.', path });

export default function FlagFlashPage() {
  return <LevelGamePage area="geography" title="Flag Flash" path={path} kind="Memory puzzle" intro="Look at the flags, then hide them. Can you remember where each one was?"
    teaches={['Recognising national flags', 'Country names', 'Visual memory', 'Attention']}
    help={[['Look', 'Take as long as you like. Say the names out loud.'], ['Hide', 'All the cards turn over.'], ['Find', 'Tap the card with the flag you are asked for.']]}
    note="Each game has three boards with 4, 6 or 9 flags. Easy uses bold, simple flags. Medium and Hard use all 54 flags from Flag Detective. Flags that look alike, such as Indonesia and Singapore, are never on the same board. Peeking is fine. One wrong card or peek still earns three stars.">
    <FlagFlashGame />
  </LevelGamePage>;
}
