'use client';

import { bantuLevels, bantuVisit, beraniLevels, beraniVisit, decks, gilirLevels, gilirVisit, heningLevels, heningVisit, jadualLevels, jadualVisit, kataLevels, kataVisit, keluargaLevels, keluargaVisit, kongsiLevels, kongsiVisit, pasarLevels, pasarVisit, tarikLevels, tarikVisit, type DeckId } from '@/lib/learning/bot-memerang';
import { bi } from '@/lib/learning/lang';
import type { LevelInfo } from '@/lib/learning/play-rounds';
import type { Rand } from '@/lib/learning/rand';
import { botPath, type Level } from '@/lib/learning/tahun-2';
import { pageWords } from '@/lib/learning/tahun-2-pages';
import { GameFrame } from '../tahun-2/play';
import { botAsk, BotBoard, type BotRound } from './bot-boards';
import { Memo } from './otters';

const play: Record<DeckId, { levels: readonly LevelInfo[]; visit: (level: Level, rand: Rand) => BotRound[] }> = {
  hening: { levels: heningLevels, visit: heningVisit }, bantu: { levels: bantuLevels, visit: bantuVisit }, jadual: { levels: jadualLevels, visit: jadualVisit }, kata: { levels: kataLevels, visit: kataVisit }, keluarga: { levels: keluargaLevels, visit: keluargaVisit },
  kongsi: { levels: kongsiLevels, visit: kongsiVisit }, berani: { levels: beraniLevels, visit: beraniVisit }, tarik: { levels: tarikLevels, visit: tarikVisit }, pasar: { levels: pasarLevels, visit: pasarVisit }, gilir: { levels: gilirLevels, visit: gilirVisit },
};
/** One of the ten places on Bot Memerang. */
export function BotGame({ id }: { id: DeckId }) {
  return <GameFrame game={id} name={decks.find((x) => x.id === id)!.name} look="bot" home={botPath} homeName={bi('Bot', 'Boat')} helper={<Memo />} intro={pageWords[id].intro} {...play[id]} ask={botAsk} Board={BotBoard} />;
}
