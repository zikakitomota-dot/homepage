import { TamanPlacePage } from '@/components/learning/taman-rama-rama/garden-pages';
import { gameMetadata } from '@/components/learning/tahun-2/game-page';
import { tamanPath } from '@/lib/learning/tahun-2';

export const metadata = gameMetadata('piknik', tamanPath + '/piknik-taman');
export default function Page() { return <TamanPlacePage id="piknik" />; }
