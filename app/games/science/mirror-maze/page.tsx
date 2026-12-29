import { MirrorMazeGame } from '@/components/games/mirror-maze-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/science/mirror-maze';
export const metadata = createEducationalMetadata({ title: 'Mirror Maze | Free Light and Mirrors Game for Kids', description: 'Turn the mirrors to bounce the light to the flower. A free science puzzle for kids about light, with three levels, hints and no timer.', path });

export default function MirrorMazePage() {
  return <LevelGamePage area="science" title="Mirror Maze" path={path} kind="Light puzzle" intro="Turn the mirrors and bounce the light all the way to the flower."
    teaches={['Light travels in straight lines', 'Mirrors bounce light', 'Predicting', 'Testing an idea']}
    help={[['Look', 'Follow the yellow light from the torch.'], ['Turn', 'Tap a mirror to turn it. The light moves straight away.'], ['Light up', 'Bring the light to the flower to open it.']]}
    note="Each game has three new mazes, and every one can be solved. Easy has 2 mirrors, Medium has 4 and Hard has 6, with rocks that block the light. Some mirrors are not needed. Ask “Where will the light go if you turn that one?” before each tap. At home, try a torch and a small mirror on a wall, and never shine a light into anyone’s eyes. One hint still earns three stars.">
    <MirrorMazeGame />
  </LevelGamePage>;
}
