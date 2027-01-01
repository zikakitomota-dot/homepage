import { CrossTheRoadGame } from '@/components/games/cross-the-road-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/life-skills/cross-the-road';
export const metadata = createEducationalMetadata({ title: 'Cross the Road | Free Road Safety Game for Kids', description: 'Stop, look both ways, wait, then walk. A free road safety game for kids with zebra crossings, the green man and choosing a safe place to cross.', path });

export default function CrossTheRoadPage() {
  return <LevelGamePage area="life-skills" title="Cross the Road" path={path} kind="Road safety game" intro="Stop, look both ways and wait. Then walk across together."
    teaches={['Stopping at the kerb', 'Looking both ways', 'Waiting for the green man', 'Choosing a safe place to cross']}
    help={[['Look', 'Tap the left side and the right side to look for cars.'], ['Wait', 'Press Wait when a car is coming. Then look both ways again.'], ['Walk', 'When both sides are safe, drag the two people across, or press Walk across.']]}
    note="This game practises the order of the steps. It cannot teach a child to judge real traffic, so please keep holding hands and practise on real streets together. Cars here drive on the left, as in Malaysia and the UK. In other countries the nearest cars come from the other side, so looking both ways matters everywhere. Nobody is ever hurt in the game: the grown-up just holds on. Easy has a zebra crossing, Medium has lights, and Hard asks for the safest place first. One slip still earns three stars.">
    <CrossTheRoadGame />
  </LevelGamePage>;
}
