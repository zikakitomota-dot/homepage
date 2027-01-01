import { FloatOrSinkGame } from '@/components/games/float-or-sink-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/science/float-or-sink';
export const metadata = createEducationalMetadata({ title: 'Float or Sink | Free Science Game for Kids', description: 'Guess what floats and what sinks, then test it in the water. A free science game for kids with everyday things, surprises and a boat to load.', path });

export default function FloatOrSinkPage() {
  return <LevelGamePage area="science" title="Float or Sink" path={path} kind="Testing game" intro="Guess first, then drop everything in the water and see."
    teaches={['Making a prediction', 'Testing an idea', 'Floating and sinking', 'Comparing materials']}
    help={[['Guess', 'Drag each thing to the top if it floats, or the bottom if it sinks. You can also tap it, then tap where it goes.'], ['Test', 'Press Test them and watch. Tap a thing to hear why.'], ['Load', 'On Hard, put crates on the boat until the water touches the red line.']]}
    note="Things float when they are light for their size, so a big log floats and a small coin sinks. Shape and trapped air matter too. The everyday things here behave this way in fresh water. Real ones can surprise you: an old egg may float, and so may some fruit that is usually a sinker. Try it in a bowl of water together, and stay close by. One wrong guess or hint still earns three stars.">
    <FloatOrSinkGame />
  </LevelGamePage>;
}
