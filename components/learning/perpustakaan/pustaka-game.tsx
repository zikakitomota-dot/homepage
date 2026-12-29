'use client';

import { ayatLevels, ayatVisit, ceritaLevels, ceritaVisit, dengarLevels, dengarVisit, ejaLevels, ejaVisit, imbuhanLevels, imbuhanVisit, namaLevels, namaVisit, pantunLevels, pantunVisit, sifatLevels, sifatVisit, tugasLevels, tugasVisit, tulisLevels, tulisVisit, books, type BookId } from '@/lib/learning/perpustakaan';
import { bi } from '@/lib/learning/lang';
import type { LevelInfo } from '@/lib/learning/play-rounds';
import type { Rand } from '@/lib/learning/rand';
import { pustakaPath, type Level } from '@/lib/learning/tahun-2';
import { pageWords } from '@/lib/learning/tahun-2-pages';
import { Cico } from '../tahun-2/helpers';
import { GameFrame } from '../tahun-2/play';
import { WordBoard, wordAsk, type LanguageRound } from '../tahun-2/word-boards';

const games: Record<BookId, { levels: readonly LevelInfo[]; visit: (level: Level, rand: Rand) => LanguageRound[] }> = {
  dengar: { levels: dengarLevels, visit: dengarVisit },
  eja: { levels: ejaLevels, visit: ejaVisit },
  nama: { levels: namaLevels, visit: namaVisit },
  sifat: { levels: sifatLevels, visit: sifatVisit },
  tugas: { levels: tugasLevels, visit: tugasVisit },
  imbuhan: { levels: imbuhanLevels, visit: imbuhanVisit },
  ayat: { levels: ayatLevels, visit: ayatVisit },
  cerita: { levels: ceritaLevels, visit: ceritaVisit },
  pantun: { levels: pantunLevels, visit: pantunVisit },
  tulis: { levels: tulisLevels, visit: tulisVisit },
};
/** One of the ten places in Magic Library. The activity itself is always in the language being learned. */
export function PustakaGame({ id }: { id: BookId }) {
  return <GameFrame<LanguageRound> game={id} name={books.find((x) => x.id === id)!.name} look="pustaka" speak="ms" home={pustakaPath} homeName={bi('Perpustakaan', 'Library')} helper={<Cico />} intro={pageWords[id].intro} levels={games[id].levels} visit={games[id].visit} ask={wordAsk} Board={WordBoard} />;
}
