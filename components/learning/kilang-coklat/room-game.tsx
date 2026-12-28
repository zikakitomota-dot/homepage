'use client';

import { cartaLevels, cartaVisit, dapurLevels, dapurVisit, gudangLevels, gudangVisit, jamLevels, jamVisit, kedaiLevels, kedaiVisit, kotakLevels, kotakVisit, mejaLevels, mejaVisit, tongLevels, tongVisit } from '@/lib/learning/kilang-rooms';
import { rooms, type RoomId } from '@/lib/learning/kilang-coklat';
import { bi } from '@/lib/learning/lang';
import { kilangPath } from '@/lib/learning/tahun-2';
import { pageWords } from '@/lib/learning/tahun-2-pages';
import { GameFrame } from '../tahun-2/play';
import { Koko } from './art';
import { cartaAsk, CartaBoard, dapurAsk, DapurBoard, gudangAsk, GudangBoard, jamAsk, JamBoard, kedaiAsk, KedaiBoard, kotakAsk, KotakBoard, mejaAsk, MejaBoard, tongAsk, TongBoard } from './room-games';

export type NewRoom = Exclude<RoomId, 'dulang'>;
/** One of the eight newer rooms of the factory. */
export function RoomGame({ id }: { id: NewRoom }) {
  const all = { game: id, name: rooms.find((r) => r.id === id)!.name, look: 'kilang' as const, home: kilangPath, homeName: bi('Kilang', 'Factory'), helper: <Koko />, intro: pageWords[id].intro };
  switch (id) {
    case 'gudang': return <GameFrame {...all} levels={gudangLevels} visit={gudangVisit} ask={gudangAsk} Board={GudangBoard} />;
    case 'tong': return <GameFrame {...all} levels={tongLevels} visit={tongVisit} ask={tongAsk} Board={TongBoard} />;
    case 'meja': return <GameFrame {...all} levels={mejaLevels} visit={mejaVisit} ask={mejaAsk} Board={MejaBoard} />;
    case 'jam': return <GameFrame {...all} levels={jamLevels} visit={jamVisit} ask={jamAsk} Board={JamBoard} />;
    case 'dapur': return <GameFrame {...all} levels={dapurLevels} visit={dapurVisit} ask={dapurAsk} Board={DapurBoard} />;
    case 'kotak': return <GameFrame {...all} levels={kotakLevels} visit={kotakVisit} ask={kotakAsk} Board={KotakBoard} />;
    case 'carta': return <GameFrame {...all} levels={cartaLevels} visit={cartaVisit} ask={cartaAsk} Board={CartaBoard} />;
    case 'kedai': return <GameFrame {...all} levels={kedaiLevels} visit={kedaiVisit} ask={kedaiAsk} Board={KedaiBoard} />;
  }
}
