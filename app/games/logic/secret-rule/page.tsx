import { SecretRuleGame } from '@/components/games/secret-rule-game';
import { LevelGamePage } from '@/components/games/level-game-page';
import { createEducationalMetadata } from '@/lib/seo';

const path = '/games/logic/secret-rule';
export const metadata = createEducationalMetadata({ title: 'Secret Rule | Free Logic and Sorting Game for Kids', description: 'Feed the monster, look at what it eats and work out its secret rule. A free logic game for kids with three levels and no timer.', path });

export default function SecretRulePage() {
  return <LevelGamePage area="logic" title="Secret Rule" path={path} kind="Rule puzzle" intro="Feed the monster, look at the clues and work out its secret rule."
    teaches={['Testing ideas', 'Sorting by colour, shape and size', 'Looking for evidence', 'Explaining why']}
    help={[['Feed', 'Drag or tap a thing to feed it to the monster.'], ['Look', 'See what it eats and what it spits out.'], ['Say the rule', 'When you have enough clues, pick the rule.']]}
    note="Each game has three monsters. Easy rules are about colour or shape, Medium adds size, and Hard has rules with two parts and “anything but” rules. Feeding is free, so test as much as you like. The things on the tray can always show which rule is right. Ask “What could you feed it to be sure?” One wrong guess still earns three stars.">
    <SecretRuleGame />
  </LevelGamePage>;
}
