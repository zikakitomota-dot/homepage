import { LetterLadderGame } from '@/components/games/letter-ladder-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/english/letter-ladder';
export const metadata = createEducationalMetadata({ title: 'Letter Ladder | Free Word Ladder Spelling Game for Kids', description: 'Change one letter at a time to turn cat into dog. A free word ladder game for kids with short words, three levels, hints and no timer.', path });

export default function LetterLadderPage() {
  return <LevelGamePage area="english" title="Letter Ladder" path={path} kind="Spelling puzzle" intro="Change one letter at a time to climb from the first word to the last."
    teaches={['Spelling short words', 'Reading short words', 'Letter sounds', 'Planning steps']}
    help={[['Pick', 'Tap the letter you want to change.'], ['Change', 'Tap a new letter. It has to make a real word.'], ['Climb', 'Keep going until you make the word at the top.']]}
    note="Each game has three new ladders, and every one can be climbed with the letters shown. Easy takes 2 changes, Medium takes 3, and Hard uses 4-letter words. Longer ways are fine too. The word book holds common words, so a rare word may not count. Read each new word out loud together, and ask what it means. One hint still earns three stars.">
    <LetterLadderGame />
  </LevelGamePage>;
}
