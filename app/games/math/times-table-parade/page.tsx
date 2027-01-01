import { TimesTableParadeGame } from '@/components/games/times-table-parade-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/math/times-table-parade';
export const metadata = createEducationalMetadata({ title: 'Times Table Parade | Free Multiplication Game for Kids', description: 'March toy robots out in rows and see what 4 × 3 really means. A free times tables game for kids, from counting in twos to splitting 7 × 8.', path });

export default function TimesTableParadePage() {
  return <LevelGamePage area="maths" title="Times Table Parade" path={path} kind="Times tables game" intro="March the robots out in rows, then say how many there are."
    teaches={['Multiplication as equal rows', 'Counting in twos, fives and tens', 'Times tables', 'Splitting a hard sum into easier parts']}
    help={[['March', 'Drag rows out of the garage, or tap them.'], ['Split', 'On Hard, drag the rope or tap a row to cut the parade into two easier parts.'], ['Answer', 'Choose how many robots there are altogether.']]}
    note="Here 4 × 3 is read as 4 rows of 3. Some schools read it as 3 rows of 4, and both make 12. Easy uses the 2, 5 and 10 times tables, with the count shown at the end of each row. Medium uses 3, 4 and 6, and asks for the right length of row. Hard uses 6 to 9 and teaches splitting: 7 × 8 is 5 × 8 and 2 × 8 together. One wrong try or hint still earns three stars.">
    <TimesTableParadeGame />
  </LevelGamePage>;
}
