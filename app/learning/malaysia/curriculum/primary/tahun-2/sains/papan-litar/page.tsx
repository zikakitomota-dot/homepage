import { StationPage } from '@/components/learning/makmal-cipta/makmal-pages';
import { gameMetadata } from '@/components/learning/tahun-2/game-page';
import { makmalPath } from '@/lib/learning/tahun-2';

export const metadata = gameMetadata('litar', makmalPath + '/papan-litar');
export default function Page() { return <StationPage id="litar" />; }
