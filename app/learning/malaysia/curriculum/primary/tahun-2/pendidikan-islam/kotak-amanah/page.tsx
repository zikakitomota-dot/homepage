import { TamanPlacePage } from '@/components/learning/taman-rama-rama/garden-pages';
import { gameMetadata } from '@/components/learning/tahun-2/game-page';
import { tamanPath } from '@/lib/learning/tahun-2';

export const metadata = gameMetadata('titip', tamanPath + '/kotak-amanah');
export default function Page() { return <TamanPlacePage id="titip" />; }
