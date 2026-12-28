import { MakeTheNumberGame } from '@/components/games/make-the-number-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/math/make-the-number';
export const metadata = createEducationalMetadata({ title: 'Make the Number | Free Adding and Taking Away Game', description: 'Join number tiles with plus and minus to make the target. A free number puzzle for kids with three levels, undo, hints and no timer.', path });

export default function MakeTheNumberPage() {
  return <LevelGamePage area="maths" title="Make the Number" path={path} kind="Number puzzle" intro="Join the number tiles until you make the target."
    teaches={['Addition', 'Subtraction', 'Number bonds', 'Planning steps']}
    help={[['Pick', 'Tap a number, then a sign, then another number.'], ['Join', 'The two tiles turn into one new number.'], ['Try again', 'Undo takes you back. There may be more than one way.']]}
    note="Each game has three new targets, and every one can be made. Easy uses adding up to 12, Medium goes to 20 and Hard to 30, both with taking away. Answers never go below zero. Ask “How did you get there?” because there is often more than one way. One hint still earns three stars.">
    <MakeTheNumberGame />
  </LevelGamePage>;
}
