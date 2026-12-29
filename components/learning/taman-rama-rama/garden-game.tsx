'use client';

import { bi } from '@/lib/learning/lang';
import type { LevelInfo } from '@/lib/learning/play-rounds';
import type { Rand } from '@/lib/learning/rand';
import { tamanPath, type Level } from '@/lib/learning/tahun-2';
import { pageWords } from '@/lib/learning/tahun-2-pages';
import { bangkuLevels, bangkuVisit, beds, denaiLevels, denaiVisit, piknikLevels, piknikVisit, sayapLevels, sayapVisit, sediaLevels, sediaVisit, titipLevels, titipVisit, ulatLevels, ulatVisit, type BedId } from '@/lib/learning/taman-rama-rama';
import { GameFrame } from '../tahun-2/play';
import { Riri } from './garden-art';
import { tamanAsk, TamanBoard, type TamanRound } from './garden-boards';

const play: Record<BedId, { levels: readonly LevelInfo[]; visit: (level: Level, rand: Rand) => TamanRound[] }> = {
  piknik: { levels: piknikLevels, visit: piknikVisit }, bangku: { levels: bangkuLevels, visit: bangkuVisit }, titip: { levels: titipLevels, visit: titipVisit }, sedia: { levels: sediaLevels, visit: sediaVisit },
  ulat: { levels: ulatLevels, visit: ulatVisit }, sayap: { levels: sayapLevels, visit: sayapVisit }, denai: { levels: denaiLevels, visit: denaiVisit },
};
/** One of the seven beds of Taman Rama-rama. */
export function TamanGame({ id }: { id: BedId }) {
  return <GameFrame game={id} name={beds.find((x) => x.id === id)!.name} look="taman" home={tamanPath} homeName={bi('Taman', 'Garden')} helper={<Riri />} intro={pageWords[id].intro} {...play[id]} ask={tamanAsk} Board={TamanBoard} />;
}
