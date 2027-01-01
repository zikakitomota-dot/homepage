// Food Chains: put a plant, the animal that eats it and the animal that eats that one in order. Any true chain is
// right, so the list of who eats what is generous. Hard also asks who goes hungry when one link is gone.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const CHAIN_ID = 'food-chains';
export const CHAIN_STARS_KEY = 'zalea-food-chains-v1';
export const CHAINS_PER_GAME = 3;

/** `many` starts a sentence about all of them. A plant has no `eats`. */
const list = {
  grass: { name: 'grass', many: 'grass', fact: 'Grass makes its own food from sunlight.' },
  cabbage: { name: 'cabbage', many: 'cabbages', fact: 'A cabbage plant makes its own food from sunlight.' },
  rice: { name: 'rice plant', many: 'rice plants', fact: 'A rice plant makes its own food from sunlight.' },
  seaplants: { name: 'tiny sea plants', many: 'tiny sea plants', fact: 'Tiny sea plants make their own food from sunlight.' },
  rabbit: { name: 'rabbit', many: 'rabbits', fact: 'Rabbits eat only plants.', eats: ['grass', 'cabbage', 'rice'] },
  caterpillar: { name: 'caterpillar', many: 'caterpillars', fact: 'Caterpillars munch leaves.', eats: ['cabbage', 'grass', 'rice'] },
  snail: { name: 'snail', many: 'snails', fact: 'Snails nibble plants.', eats: ['cabbage', 'grass', 'rice'] },
  grasshopper: { name: 'grasshopper', many: 'grasshoppers', fact: 'Grasshoppers munch plants.', eats: ['grass', 'rice', 'cabbage'] },
  mouse: { name: 'mouse', many: 'mice', fact: 'Mice love seeds and grains, like rice.', eats: ['rice', 'grass', 'cabbage', 'grasshopper', 'caterpillar', 'snail'] },
  zebra: { name: 'zebra', many: 'zebras', fact: 'Zebras eat grass.', eats: ['grass'] },
  songbird: { name: 'little bird', many: 'little birds', fact: 'Little birds catch insects and snails.', eats: ['caterpillar', 'grasshopper', 'snail', 'rice'] },
  frog: { name: 'frog', many: 'frogs', fact: 'Frogs catch insects with a sticky tongue.', eats: ['grasshopper', 'caterpillar', 'snail'] },
  snake: { name: 'snake', many: 'snakes', fact: 'Snakes hunt small animals, like frogs and mice.', eats: ['frog', 'mouse', 'songbird', 'rabbit'] },
  fox: { name: 'fox', many: 'foxes', fact: 'Foxes hunt small animals, like rabbits.', eats: ['rabbit', 'mouse', 'songbird', 'frog', 'grasshopper', 'caterpillar', 'snail', 'snake'] },
  owl: { name: 'owl', many: 'owls', fact: 'Owls hunt mice at night.', eats: ['mouse', 'frog', 'songbird', 'rabbit', 'grasshopper', 'snake'] },
  eagle: { name: 'eagle', many: 'eagles', fact: 'Eagles hunt other animals from the sky.', eats: ['snake', 'rabbit', 'mouse', 'songbird', 'frog'] },
  lion: { name: 'lion', many: 'lions', fact: 'Lions hunt big animals, like zebras.', eats: ['zebra', 'rabbit'] },
  shrimp: { name: 'shrimp', many: 'shrimps', fact: 'Shrimps eat tiny sea plants.', eats: ['seaplants'] },
  littlefish: { name: 'little fish', many: 'little fish', fact: 'Little fish eat shrimps.', eats: ['shrimp', 'seaplants'] },
  bigfish: { name: 'big fish', many: 'big fish', fact: 'Big fish eat smaller fish.', eats: ['littlefish', 'shrimp'] },
  seal: { name: 'seal', many: 'seals', fact: 'Seals chase fish.', eats: ['littlefish', 'bigfish', 'shrimp'] },
  shark: { name: 'shark', many: 'sharks', fact: 'Sharks hunt fish and seals.', eats: ['littlefish', 'bigfish', 'seal', 'shrimp'] },
} as const;
export type LivingId = keyof typeof list;
export type Living = { name: string; many: string; fact: string; eats?: readonly LivingId[] };
export const living: Record<LivingId, Living> = list;

export type LandId = 'meadow' | 'garden' | 'paddy' | 'plains' | 'sea';
export const lands: Record<LandId, { name: string; home: readonly LivingId[] }> = {
  meadow: { name: 'In the meadow', home: ['grass', 'rabbit', 'grasshopper', 'frog', 'snake', 'fox', 'eagle'] },
  garden: { name: 'In the garden', home: ['cabbage', 'caterpillar', 'snail', 'songbird', 'frog', 'snake', 'eagle'] },
  paddy: { name: 'In the rice field', home: ['rice', 'mouse', 'grasshopper', 'frog', 'snake', 'owl', 'eagle'] },
  plains: { name: 'On the grassy plain', home: ['grass', 'zebra', 'lion', 'grasshopper', 'songbird'] },
  sea: { name: 'In the sea', home: ['seaplants', 'shrimp', 'littlefish', 'bigfish', 'seal', 'shark'] },
};
type Line = readonly [LandId, ...LivingId[]];
const short: readonly Line[] = [['meadow', 'grass', 'rabbit', 'fox'], ['plains', 'grass', 'zebra', 'lion'], ['garden', 'cabbage', 'caterpillar', 'songbird'], ['paddy', 'rice', 'mouse', 'owl'], ['sea', 'seaplants', 'shrimp', 'littlefish']];
const long: readonly Line[] = [['meadow', 'grass', 'grasshopper', 'frog', 'snake'], ['garden', 'cabbage', 'caterpillar', 'songbird', 'eagle'], ['paddy', 'rice', 'mouse', 'snake', 'eagle'], ['sea', 'seaplants', 'shrimp', 'littlefish', 'seal'], ['sea', 'seaplants', 'shrimp', 'littlefish', 'bigfish'], ['garden', 'cabbage', 'snail', 'frog', 'snake']];

/** `gone` is the place in the chain that empties on Hard, or null. */
export type Chain = { land: LandId; answer: readonly LivingId[]; tray: readonly LivingId[]; gone: number | null };

export function createChains(difficulty: LogicDifficulty, random: () => number = Math.random): Chain[] {
  const chains: Chain[] = [], gone = shuffle([0, 1, 2], random);
  for (const [land, ...answer] of shuffle(difficulty === 'easy' ? short : long, random)) {
    if (chains.length === CHAINS_PER_GAME) break;
    if (chains.some((chain) => chain.land === land)) continue;
    const extra = shuffle(lands[land].home.filter((id) => !answer.includes(id)), random).slice(0, difficulty === 'hard' ? 2 : 1);
    chains.push({ land, answer, tray: shuffle([...answer, ...extra], random), gone: difficulty === 'hard' ? gone[chains.length] : null });
  }
  return chains;
}

export const isPlant = (id: LivingId) => !living[id].eats;
export const eats = (eater: LivingId, food: LivingId) => Boolean(living[eater].eats?.includes(food));
/** The first place that does not fit, or -1 for a true chain. */
export const brokenAt = (chain: readonly LivingId[]) => chain.findIndex((id, i) => i === 0 ? !isPlant(id) : !eats(id, chain[i - 1]));
