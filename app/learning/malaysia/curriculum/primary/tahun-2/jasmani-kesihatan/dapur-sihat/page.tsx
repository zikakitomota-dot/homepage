import { NinjaPlacePage } from '@/components/learning/kem-ninja/ninja-pages';
import { gameMetadata } from '@/components/learning/tahun-2/game-page';
import { ninjaPath } from '@/lib/learning/tahun-2';

export const metadata = gameMetadata('sihat', ninjaPath + '/dapur-sihat');
export default function Page() { return <NinjaPlacePage id="sihat" />; }
