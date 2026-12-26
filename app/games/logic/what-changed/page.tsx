import { LogicGamePage } from '@/components/games/logic-game-page';
import { WhatChangedGame } from '@/components/games/what-changed-game';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/logic/what-changed';
export const metadata = createEducationalMetadata({ title: 'What Changed? | Free Picture Memory Game for Kids', description: 'Look at the room, answer two questions, then spot what changed. A free memory game with three levels, new rooms every time and no timer.', path });

export default function WhatChangedPage() {
  return <LogicGamePage title="What Changed?" path={path} kind="Memory puzzle" intro="Look at the room and remember it. What is different when the curtain opens?"
    teaches={['Visual memory', 'Attention to detail', 'Observation', 'Recall']}
    help={[['Look', 'Take as long as you like before you close the curtain.'], ['Remember', 'Answer two questions about the room while the curtain is closed.'], ['Spot it', 'Tap what is different. It could be a new colour or a new thing.']]}
    note="Each game has three rooms, made fresh every time. Easy has 6 things and 1 change, Medium 9 and 2, Hard 12 and 3. Try saying the things out loud, or grouping them by shelf. A red thing never turns green, and a pink thing never turns white, because those can look alike to colour-blind children. One wrong tap still earns three stars.">
    <WhatChangedGame />
  </LogicGamePage>;
}
