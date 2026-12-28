import { KilangCoklatPage } from '@/components/learning/kilang-coklat/kilang-pages';
import { kilangPath } from '@/lib/learning/tahun-2';
import { createEducationalMetadata } from '@/lib/seo';

// Kept out of search until more rooms are open; the game page itself can be found.
export const metadata = { ...createEducationalMetadata({ title: 'Matematik Tahun 2 (KSSR) | Kilang Coklat | Zalea Studio', description: 'Kilang Coklat: belajar Matematik Tahun 2 KSSR (Semakan 2017) sambil bermain, satu bilik bagi setiap tajuk. Percuma dan tanpa akaun.', path: kilangPath }), robots: { index: false, follow: true } };
export default function Page() { return <KilangCoklatPage />; }
