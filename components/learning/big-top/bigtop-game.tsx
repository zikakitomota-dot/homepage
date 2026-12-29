'use client';

import { actsLevels, actsVisit, blendLevels, blendVisit, caravanLevels, caravanVisit, diaryLevels, diaryVisit, drumsLevels, drumsVisit, posterLevels, posterVisit, ringLevels, ringVisit, soundsLevels, soundsVisit, tourLevels, tourVisit, trunkLevels, trunkVisit, tents, type TentId } from '@/lib/learning/big-top';
import { bi } from '@/lib/learning/lang';
import type { LevelInfo } from '@/lib/learning/play-rounds';
import type { Rand } from '@/lib/learning/rand';
import { sarkasPath, type Level } from '@/lib/learning/tahun-2';
import { pageWords } from '@/lib/learning/tahun-2-pages';
import { Hugo } from '../tahun-2/helpers';
import { GameFrame } from '../tahun-2/play';
import { WordBoard, wordAsk, type LanguageRound } from '../tahun-2/word-boards';

const games: Record<TentId, { levels: readonly LevelInfo[]; visit: (level: Level, rand: Rand) => LanguageRound[] }> = {
  sounds: { levels: soundsLevels, visit: soundsVisit },
  blend: { levels: blendLevels, visit: blendVisit },
  ring: { levels: ringLevels, visit: ringVisit },
  trunk: { levels: trunkLevels, visit: trunkVisit },
  acts: { levels: actsLevels, visit: actsVisit },
  caravan: { levels: caravanLevels, visit: caravanVisit },
  tour: { levels: tourLevels, visit: tourVisit },
  diary: { levels: diaryLevels, visit: diaryVisit },
  poster: { levels: posterLevels, visit: posterVisit },
  drums: { levels: drumsLevels, visit: drumsVisit },
};
/** One of the ten places in The Big Top. The activity itself is always in the language being learned. */
export function BigTopGame({ id }: { id: TentId }) {
  return <GameFrame<LanguageRound> game={id} name={tents.find((x) => x.id === id)!.name} look="sarkas" speak="en" home={sarkasPath} homeName={bi('Sarkas', 'Circus')} helper={<Hugo />} intro={pageWords[id].intro} levels={games[id].levels} visit={games[id].visit} ask={wordAsk} Board={WordBoard} />;
}
