import { NinjaPage } from '@/components/learning/kem-ninja/ninja-pages';
import { ninjaPath } from '@/lib/learning/tahun-2';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Pendidikan Jasmani dan Kesihatan Tahun 2 (KSSR) | Kem Ninja | Zalea Studio', description: 'Kem Ninja: sebelas permainan Pendidikan Jasmani dan Pendidikan Kesihatan Tahun 2 KSSR (Semakan 2017). Percuma dan tanpa akaun.', path: ninjaPath });
export default function Page() { return <NinjaPage />; }
