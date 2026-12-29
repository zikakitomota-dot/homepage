import { PustakaPlacePage } from '@/components/learning/perpustakaan/pustaka-pages';
import { gameMetadata } from '@/components/learning/tahun-2/game-page';
import { pustakaPath } from '@/lib/learning/tahun-2';

export const metadata = gameMetadata('sifat', pustakaPath + '/cermin-kata');
export default function Page() { return <PustakaPlacePage id="sifat" />; }
