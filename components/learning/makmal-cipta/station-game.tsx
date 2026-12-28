'use client';

import { airLevels, airVisit, alatLevels, alatVisit, anginLevels, anginVisit, bayangLevels, bayangVisit, besarLevels, besarVisit, binaLevels, binaVisit, campurLevels, campurVisit, haiwanLevels, haiwanVisit, kebunLevels, kebunVisit, litarLevels, litarVisit, stations, type StationId } from '@/lib/learning/makmal-cipta';
import { bi } from '@/lib/learning/lang';
import { makmalPath } from '@/lib/learning/tahun-2';
import { pageWords } from '@/lib/learning/tahun-2-pages';
import { Zizi } from '../tahun-2/icons';
import { GameFrame } from '../tahun-2/play';
import { airAsk, AirBoard, alatAsk, AlatBoard, anginAsk, AnginBoard, bayangAsk, BayangBoard, besarAsk, BesarBoard, binaAsk, BinaBoard, campurAsk, CampurBoard, haiwanAsk, HaiwanBoard, kebunAsk, KebunBoard, litarAsk, LitarBoard } from './station-games';

/** One of the ten stations of Makmal Cipta. */
export function StationGame({ id }: { id: StationId }) {
  const all = { game: id, name: stations.find((s) => s.id === id)!.name, look: 'makmal' as const, home: makmalPath, homeName: bi('Makmal', 'Lab'), helper: <Zizi />, intro: pageWords[id].intro };
  switch (id) {
    case 'alat': return <GameFrame {...all} levels={alatLevels} visit={alatVisit} ask={alatAsk} Board={AlatBoard} />;
    case 'besar': return <GameFrame {...all} levels={besarLevels} visit={besarVisit} ask={besarAsk} Board={BesarBoard} />;
    case 'haiwan': return <GameFrame {...all} levels={haiwanLevels} visit={haiwanVisit} ask={haiwanAsk} Board={HaiwanBoard} />;
    case 'kebun': return <GameFrame {...all} levels={kebunLevels} visit={kebunVisit} ask={kebunAsk} Board={KebunBoard} />;
    case 'bayang': return <GameFrame {...all} levels={bayangLevels} visit={bayangVisit} ask={bayangAsk} Board={BayangBoard} />;
    case 'litar': return <GameFrame {...all} levels={litarLevels} visit={litarVisit} ask={litarAsk} Board={LitarBoard} />;
    case 'campur': return <GameFrame {...all} levels={campurLevels} visit={campurVisit} ask={campurAsk} Board={CampurBoard} />;
    case 'air': return <GameFrame {...all} levels={airLevels} visit={airVisit} ask={airAsk} Board={AirBoard} />;
    case 'angin': return <GameFrame {...all} levels={anginLevels} visit={anginVisit} ask={anginAsk} Board={AnginBoard} />;
    case 'bina': return <GameFrame {...all} levels={binaLevels} visit={binaVisit} ask={binaAsk} Board={BinaBoard} />;
  }
}
