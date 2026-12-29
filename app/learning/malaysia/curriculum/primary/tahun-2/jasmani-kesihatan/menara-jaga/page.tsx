import { NinjaPlacePage } from '@/components/learning/kem-ninja/ninja-pages';
import { gameMetadata } from '@/components/learning/tahun-2/game-page';
import { ninjaPath } from '@/lib/learning/tahun-2';

export const metadata = gameMetadata('jaga', ninjaPath + '/menara-jaga');
export default function Page() { return <NinjaPlacePage id="jaga" />; }
