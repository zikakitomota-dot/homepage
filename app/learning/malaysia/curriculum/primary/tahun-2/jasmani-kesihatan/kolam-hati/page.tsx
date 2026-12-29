import { NinjaPlacePage } from '@/components/learning/kem-ninja/ninja-pages';
import { gameMetadata } from '@/components/learning/tahun-2/game-page';
import { ninjaPath } from '@/lib/learning/tahun-2';

export const metadata = gameMetadata('hati', ninjaPath + '/kolam-hati');
export default function Page() { return <NinjaPlacePage id="hati" />; }
