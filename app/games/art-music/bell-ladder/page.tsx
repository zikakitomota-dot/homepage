import { BellLadderGame } from '@/components/games/bell-ladder-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/art-music/bell-ladder';
export const metadata = createEducationalMetadata({ title: 'Bell Ladder | Free High and Low Sounds Game for Kids', description: 'Ring the bells and hang them in order from the lowest sound to the highest. A free listening and music game for kids with three levels.', path });

export default function BellLadderPage() {
  return <LevelGamePage area="art-music" title="Bell Ladder" path={path} kind="Listening game" intro="Ring the bells, then hang them from low to high."
    teaches={['High and low sounds', 'Careful listening', 'Putting things in order']}
    help={[['Ring', 'Tap a bell to hear it and see its wavy line.'], ['Hang', 'Drag it onto a hook, or tap the bell and then a hook.'], ['Check', 'Press Play to hear them in order, then Check.']]}
    note="How high or low a sound is, is called its pitch. On Easy the big bells sound low and the little bells sound high. On Medium and Hard the bells look the same size, and the sounds get closer together. The wavy line shows each sound: low ones have a few wide waves and high ones have many close waves, so the game can be played with the sound off. One wrong try or hint still earns three stars.">
    <BellLadderGame />
  </LevelGamePage>;
}
