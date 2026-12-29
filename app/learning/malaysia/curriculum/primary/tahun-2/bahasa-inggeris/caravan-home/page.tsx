import { BigTopPlacePage } from '@/components/learning/big-top/bigtop-pages';
import { gameMetadata } from '@/components/learning/tahun-2/game-page';
import { sarkasPath } from '@/lib/learning/tahun-2';

export const metadata = gameMetadata('caravan', sarkasPath + '/caravan-home');
export default function Page() { return <BigTopPlacePage id="caravan" />; }
