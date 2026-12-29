import { PustakaPlacePage } from '@/components/learning/perpustakaan/pustaka-pages';
import { gameMetadata } from '@/components/learning/tahun-2/game-page';
import { pustakaPath } from '@/lib/learning/tahun-2';

export const metadata = gameMetadata('imbuhan', pustakaPath + '/mesin-imbuhan');
export default function Page() { return <PustakaPlacePage id="imbuhan" />; }
