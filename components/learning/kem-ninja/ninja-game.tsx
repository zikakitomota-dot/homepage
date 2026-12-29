'use client';

import { apiLevels, apiVisit, bolaLevels, bolaVisit, hartaLevels, hartaVisit, hatiLevels, hatiVisit, imbangLevels, imbangVisit, jagaLevels, jagaVisit, lompatLevels, lompatVisit, rehatLevels, rehatVisit, rentakLevels, rentakVisit, sihatLevels, sihatVisit, stones, storLevels, storVisit, type StoneId } from '@/lib/learning/kem-ninja';
import { bi } from '@/lib/learning/lang';
import type { LevelInfo } from '@/lib/learning/play-rounds';
import type { Rand } from '@/lib/learning/rand';
import { ninjaPath, type Level } from '@/lib/learning/tahun-2';
import { pageWords } from '@/lib/learning/tahun-2-pages';
import { GameFrame } from '../tahun-2/play';
import { Tengi } from './ninja-art';
import { ninjaAsk, NinjaBoard, type CampRound } from './ninja-boards';

const play: Record<StoneId, { levels: readonly LevelInfo[]; visit: (level: Level, rand: Rand) => CampRound[] }> = {
  stor: { levels: storLevels, visit: storVisit }, api: { levels: apiLevels, visit: apiVisit }, lompat: { levels: lompatLevels, visit: lompatVisit }, imbang: { levels: imbangLevels, visit: imbangVisit }, bola: { levels: bolaLevels, visit: bolaVisit }, rentak: { levels: rentakLevels, visit: rentakVisit },
  harta: { levels: hartaLevels, visit: hartaVisit }, rehat: { levels: rehatLevels, visit: rehatVisit }, hati: { levels: hatiLevels, visit: hatiVisit }, sihat: { levels: sihatLevels, visit: sihatVisit }, jaga: { levels: jagaLevels, visit: jagaVisit },
};
/** One of the eleven stones of Kem Ninja. */
export function NinjaGame({ id }: { id: StoneId }) {
  return <GameFrame game={id} name={stones.find((x) => x.id === id)!.name} look="ninja" home={ninjaPath} homeName={bi('Kem', 'Camp')} helper={<Tengi />} intro={pageWords[id].intro} {...play[id]} ask={ninjaAsk} Board={NinjaBoard} />;
}
