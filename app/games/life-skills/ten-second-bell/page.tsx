import { TenSecondBellGame } from '@/components/games/ten-second-bell-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/life-skills/ten-second-bell';
export const metadata = createEducationalMetadata({ title: 'Ten-Second Bell | Free Time Guessing Game for Kids', description: 'How long is ten seconds? Count in your head and ring the bell at the right time. A free time game for kids with three levels.', path });

export default function TenSecondBellPage() {
  return <LevelGamePage area="life-skills" title="Ten-Second Bell" path={path} kind="Time puzzle" intro="How long is ten seconds? Count in your head, then ring the bell."
    teaches={['Feeling how long a second is', 'Steady counting', 'Estimating time', 'Self-control']}
    help={[['Start', 'The clock shows the first seconds, then hides.'], ['Count', 'Keep counting in your head at the same speed.'], ['Ring', 'Press the bell when you think the time is up.']]}
    note="Each game has three goes at 3, 5 or 10 seconds, and only the closest go counts, so there is no rush and no way to lose. Saying “one elephant, two elephant” helps keep a steady beat. Try it away from the screen too: how many seconds does it take to put on your shoes?">
    <TenSecondBellGame />
  </LevelGamePage>;
}
