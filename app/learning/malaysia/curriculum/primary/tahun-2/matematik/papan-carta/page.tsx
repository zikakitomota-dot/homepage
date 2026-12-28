import { RoomPage } from '@/components/learning/kilang-coklat/kilang-pages';
import { gameMetadata } from '@/components/learning/tahun-2/game-page';
import { kilangPath } from '@/lib/learning/tahun-2';

export const metadata = gameMetadata('carta', kilangPath + '/papan-carta');
export default function Page() { return <RoomPage id="carta" />; }
